(() => {
  const launch = document.querySelector('[data-sky-launch]');
  const overlay = document.getElementById('sky-overlay');
  if (!launch || !overlay) return;
  const canvas = document.getElementById('sky-canvas');
  const loading = document.getElementById('sky-loading');
  const status = document.getElementById('sky-status');
  const info = document.getElementById('sky-info');
  const infoTitle = document.getElementById('sky-info-title');
  const infoData = document.getElementById('sky-info-data');
  const close = document.getElementById('sky-close');
  const locationButton = document.getElementById('sky-location');
  let engine = null;
  let enginePromise = null;
  let position = {lat:41.0082,lng:28.9784,label:'Istanbul'};
  let clockBase = 0, clockBaseMJD = 0, clockFrame = 0;

  function setStatus(message){ if(status) status.textContent = message; }
  function showOverlay(){
    overlay.hidden = false;
    document.body.style.overflow = 'hidden';
    close.focus();
  }
  function hideOverlay(){
    overlay.hidden = true;
    document.body.style.overflow = '';
    info.hidden = true;
    launch.focus();
  }
  function setPosition(){
    if(!engine) return;
    try{
      engine.observer.latitude = position.lat * engine.D2R;
      engine.observer.longitude = position.lng * engine.D2R;
      setStatus('Live sky · ' + position.label);
    }catch(err){ console.warn('Observer position unavailable',err); }
  }
  function syncClock(){
    if(!engine) return;
    try{
      clockBase = performance.now();
      clockBaseMJD = engine.date2MJD(new Date());
      engine.observer.utc = clockBaseMJD;
    }catch(err){ console.warn('Sky clock unavailable',err); }
  }
  function animateClock(){
    if(!engine) return;
    try{ engine.observer.utc = clockBaseMJD + (performance.now()-clockBase)/86400000; }catch(err){}
    clockFrame = requestAnimationFrame(animateClock);
  }
  function addField(label,value){
    if(value === undefined || value === null || value === '') return;
    const dt = document.createElement('dt');
    const dd = document.createElement('dd');
    dt.textContent = label; dd.textContent = String(value);
    infoData.append(dt,dd);
  }
  function showObject(obj){
    if(!obj || overlay.hidden) return;
    let name = 'Celestial object';
    try{ name = obj.designations()[0].replace(/^NAME /,'') || name; }catch(err){}
    infoTitle.textContent = name;
    infoData.replaceChildren();
    try{
      const v = obj.getInfo('vmag');
      addField('Apparent magnitude',Number.isFinite(v)?v.toFixed(2):'Not available');
    }catch(err){}
    try{
      const obs = engine.core.observer;
      const cirs = engine.convertFrame(obs,'ICRF','CIRS',obj.getInfo('radec'));
      const radec = engine.c2s(cirs);
      const ra = engine.a2tf(engine.anp(radec[0]),1);
      const dec = engine.a2af(engine.anpm(radec[1]),1);
      const pad = n => String(Math.abs(Math.trunc(n))).padStart(2,'0');
      addField('Right ascension',pad(ra.hours)+'h '+pad(ra.minutes)+'m '+pad(ra.seconds)+'s');
      addField('Declination',(dec.sign||'')+pad(dec.degrees)+'° '+pad(dec.arcminutes)+'′ '+pad(dec.arcseconds)+'″');
      const observed = engine.convertFrame(obs,'CIRS','OBSERVED',cirs);
      const azalt = engine.c2s(observed);
      const az = engine.a2af(engine.anp(azalt[0]),1);
      const alt = engine.a2af(engine.anpm(azalt[1]),1);
      addField('Azimuth',pad(az.degrees)+'° '+pad(az.arcminutes)+'′');
      addField('Altitude',(alt.sign||'')+pad(alt.degrees)+'° '+pad(alt.arcminutes)+'′');
    }catch(err){}
    info.hidden = false;
  }
  function zoom(factor){
    if(!engine) return;
    try{
      if(typeof engine._core_on_zoom === 'function') engine._core_on_zoom(factor,canvas.clientWidth/2,canvas.clientHeight/2);
      else if(typeof engine.core.on_zoom === 'function') engine.core.on_zoom(factor,canvas.clientWidth/2,canvas.clientHeight/2);
    }catch(err){}
  }
  function loadEngine(){
    if(enginePromise) return enginePromise;
    enginePromise = new Promise((resolve,reject) => {
      if(!('WebGLRenderingContext' in window)){ reject(new Error('WebGL unavailable')); return; }
      const script = document.createElement('script');
      script.src = '/assets/stellarium/stellarium-web-engine.js';
      script.async = true;
      script.onerror = () => reject(new Error('Stellarium engine unavailable'));
      script.onload = () => {
        if(typeof StelWebEngine !== 'function'){ reject(new Error('Stellarium did not initialize')); return; }
        StelWebEngine({
          wasmFile:'/assets/stellarium/stellarium-web-engine.wasm',
          canvas,
          onReady(stel){
            engine = stel;
            try{stel.core.landscapes.visible=false}catch(err){}
            try{stel.core.atmosphere.visible=true}catch(err){}
            try{stel.core.constellations.lines_visible=false}catch(err){}
            setPosition();
            syncClock();
            clockFrame = requestAnimationFrame(animateClock);
            try{
              stel.change((obj,attr) => {
                if(attr === 'selection' || (obj === stel.core && attr === 'selection')) showObject(stel.core.selection);
              });
            }catch(err){}
            const base = 'https://data.stellarium.org/';
            const stars = base + 'surveys/gaia';
            fetch(stars + '/properties',{mode:'cors'}).then(r => {
              if(!r.ok) throw new Error('Gaia metadata unavailable');
              stel.core.stars.addDataSource({url:stars});
              try{
                stel.core.skycultures.addDataSource({
                  url:'https://raw.githubusercontent.com/Stellarium/stellarium-web-engine/master/apps/test-skydata/skycultures/western',
                  key:'western'
                });
                stel.core.skycultures.current_id='western';
              }catch(err){}
              try{stel.core.planets.addDataSource({url:base+'surveys/moon',key:'moon'})}catch(err){}
              try{stel.core.planets.addDataSource({url:base+'surveys/sun',key:'sun'})}catch(err){}
              try{stel.core.milkyway.addDataSource({url:base+'surveys/milkyway'})}catch(err){}
              for(const body of ['mercury','venus','mars','jupiter','saturn','uranus','neptune']){
                try{stel.core.planets.addDataSource({url:base+'surveys/'+body,key:body})}catch(err){}
              }
              loading.hidden = true;
              setStatus('Live sky · ' + position.label);
            }).catch(err => {
              loading.textContent = 'Sky catalogue unavailable';
              setStatus('Planetarium loaded without star catalogue');
              console.warn(err);
            });
            resolve(stel);
          }
        }).catch(reject);
      };
      document.head.appendChild(script);
    });
    return enginePromise;
  }

  launch.addEventListener('click', async () => {
    showOverlay();
    loading.hidden = false;
    loading.textContent = 'Loading the live sky…';
    setStatus('Starting planetarium');
    try{ await loadEngine(); }
    catch(err){
      loading.textContent = 'The live sky could not be loaded.';
      setStatus('Static site remains available');
      console.error(err);
    }
  });
  close.addEventListener('click',hideOverlay);
  document.getElementById('sky-info-close').addEventListener('click',()=>{info.hidden=true});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!overlay.hidden)hideOverlay()});
  document.getElementById('sky-zoom-in').addEventListener('click',()=>zoom(1.3));
  document.getElementById('sky-zoom-out').addEventListener('click',()=>zoom(1/1.3));
  document.getElementById('sky-reset').addEventListener('click',()=>{if(engine){try{engine.core.lock=null}catch(err){}}});
  document.getElementById('sky-atmosphere').addEventListener('click',e=>{
    if(!engine)return;
    try{
      const on=!engine.core.atmosphere.visible;
      engine.core.atmosphere.visible=on;
      e.currentTarget.setAttribute('aria-pressed',String(on));
      e.currentTarget.textContent='Atmosphere '+(on?'on':'off');
    }catch(err){}
  });
  document.getElementById('sky-constellations').addEventListener('click',e=>{
    if(!engine)return;
    try{
      const on=!engine.core.constellations.lines_visible;
      if(on) engine.core.skycultures.current_id='western';
      engine.core.constellations.lines_visible=on;
      e.currentTarget.setAttribute('aria-pressed',String(on));
      e.currentTarget.textContent='Constellations '+(on?'on':'off');
    }catch(err){}
  });
  const brightness=document.getElementById('sky-brightness');
  brightness.addEventListener('input',()=>{canvas.style.filter='brightness('+(Number(brightness.value)/100)+') contrast(1.06)'});
  locationButton.addEventListener('click',()=>{
    if(!navigator.geolocation){setStatus('Location unavailable · Istanbul default');return}
    locationButton.disabled=true;
    setStatus('Requesting your location…');
    navigator.geolocation.getCurrentPosition(p=>{
      position={lat:p.coords.latitude,lng:p.coords.longitude,label:'Your location'};
      setPosition();locationButton.disabled=false;
    },()=>{
      position={lat:41.0082,lng:28.9784,label:'Istanbul'};
      setPosition();locationButton.disabled=false;
    },{timeout:10000,maximumAge:300000});
  });
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&engine)syncClock()});
})();
