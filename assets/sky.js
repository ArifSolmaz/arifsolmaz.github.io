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
  const planetPreview = document.getElementById('sky-planet-preview');
  const close = document.getElementById('sky-close');
  const locationButton = document.getElementById('sky-location');

  const ASSET_VERSION = '20261209-2008';
  const LOCAL_DATA = '/assets/stellarium/skydata/';
  const UPSTREAM_DATA = 'https://raw.githubusercontent.com/Stellarium/stellarium-web-engine/master/apps/test-skydata/';
  const LOCAL_SKY_CULTURE = LOCAL_DATA + 'skycultures/western';
  const UPSTREAM_SKY_CULTURE = UPSTREAM_DATA + 'skycultures/western';

  let engine = null;
  let enginePromise = null;
  let dataBase = null;
  let skyCultureBase = null;
  let position = {lat:41.0082,lng:28.9784,label:'Istanbul'};
  let clockBase = 0;
  let clockBaseMJD = 0;
  let clockFrame = 0;
  let timeRate = 0.1;
  let selectedObjectName = null;
  let selectedObject = null;
  const PLANET_PREVIEWS = {
    Mercury:'/assets/stellarium/planet-previews/mercury.png?v=20261209-2008',
    Venus:'/assets/stellarium/planet-previews/venus.png?v=20261209-2008',
    Mars:'/assets/stellarium/planet-previews/obs_mars.jpg?v=20261209-2008',
    Jupiter:'/assets/stellarium/planet-previews/obs_jupiter.jpg?v=20261209-2008',
    Saturn:'/assets/stellarium/planet-previews/obs_saturn.jpg?v=20261209-2008',
    Uranus:'/assets/stellarium/planet-previews/obs_uranus.jpg?v=20261209-2008',
    Neptune:'/assets/stellarium/planet-previews/obs_neptune.jpg?v=20261209-2008'
  };
  const PLANET_PREVIEW_SCALE = {
    Mercury:1.0,
    Venus:1.0,
    Mars:1.0,
    Jupiter:1.08,
    Saturn:2.25,
    Uranus:1.0,
    Neptune:1.0
  };

  function setStatus(message){
    if(status) status.textContent = message;
  }

  function timeRateLabel(){
    if(timeRate === 0) return 'paused';
    if(timeRate === 1) return 'real time';
    return timeRate + '× time';
  }

  function updateSkyStatus(){
    if(!engine) return;
    setStatus((timeRate === 1 ? 'Live sky' : 'Sky') + ' · ' + position.label + ' · ' + timeRateLabel());
  }

  function showOverlay(){
    overlay.hidden = false;
    document.body.style.overflow = 'hidden';
    close.focus();
  }

  function stopClock(){
    if(clockFrame){
      cancelAnimationFrame(clockFrame);
      clockFrame = 0;
    }
  }

  function hidePlanetPreview(){
    selectedObjectName = null;
    selectedObject = null;
    if(planetPreview){
      planetPreview.hidden = true;
      planetPreview.removeAttribute('src');
      planetPreview.alt = '';
    }
  }

  function smoothstep(edge0,edge1,x){
    if(edge0 === edge1) return x < edge0 ? 0 : 1;
    const t = Math.max(0,Math.min(1,(x-edge0)/(edge1-edge0)));
    return t*t*(3-2*t);
  }

  function updatePlanetPreview(){
    if(!planetPreview || !engine || overlay.hidden || !selectedObjectName || !selectedObject){
      if(planetPreview) planetPreview.hidden = true;
      return;
    }

    const src = PLANET_PREVIEWS[selectedObjectName];
    if(!src){
      planetPreview.hidden = true;
      return;
    }

    let fovRad = NaN;
    let angularRadius = NaN;
    try{
      fovRad = Number(engine.core.fov);
      angularRadius = Number(selectedObject.getInfo('radius'));
    }catch(err){}

    if(!Number.isFinite(fovRad) || fovRad <= 0 || !Number.isFinite(angularRadius) || angularRadius <= 0){
      planetPreview.hidden = true;
      return;
    }

    const isSurfaceMap = selectedObjectName === 'Mercury' || selectedObjectName === 'Venus';
    planetPreview.classList.toggle('sky-planet-preview--disk',isSurfaceMap);

    if(!planetPreview.src || !planetPreview.src.includes(src.split('?')[0])){
      planetPreview.src = src;
      planetPreview.alt = selectedObjectName + ' close-up reference image';
    }

    const viewportPx = Math.max(1,canvas.clientHeight || canvas.height || window.innerHeight);
    const trueDiameterPx = (2 * angularRadius / fovRad) * viewportPx;
    const visualDiameterPx = trueDiameterPx * (PLANET_PREVIEW_SCALE[selectedObjectName] || 1);

    const maxDiameterPx = Math.max(120,Math.min(canvas.clientWidth,canvas.clientHeight) * .56);
    const renderedDiameterPx = Math.max(2,Math.min(maxDiameterPx,visualDiameterPx));
    const opacity = smoothstep(4,16,visualDiameterPx);

    planetPreview.style.width = renderedDiameterPx.toFixed(1) + 'px';
    planetPreview.style.opacity = opacity.toFixed(3);
    planetPreview.hidden = opacity <= .001;
  }

  function lockOnObject(obj,{duration=.28} = {}){
    if(!engine || !obj) return;
    selectedObject = obj;
    try{
      if(typeof engine.pointAndLock === 'function'){
        engine.pointAndLock(obj,duration);
      }else{
        engine.core.lock = obj;
        if(typeof obj.update === 'function') obj.update();
      }
    }catch(err){
      try{ engine.core.lock = obj; }catch(lockErr){}
    }
  }

  function zoomAt(factor,x,y){
    if(!engine || !Number.isFinite(factor) || factor <= 0) return;
    let locked = false;
    try{
      const lock = engine.core.lock;
      locked = !!(selectedObject && lock && (!selectedObject.v || !lock.v || selectedObject.v === lock.v));
    }catch(err){}
    const zx = locked ? canvas.clientWidth/2 : x;
    const zy = locked ? canvas.clientHeight/2 : y;
    try{
      if(typeof engine._core_on_zoom === 'function'){
        engine._core_on_zoom(factor,zx,zy);
      }else if(engine.core && typeof engine.core.on_zoom === 'function'){
        engine.core.on_zoom(factor,zx,zy);
      }
      if(locked) lockOnObject(selectedObject,{duration:0});
      requestAnimationFrame(updatePlanetPreview);
    }catch(err){}
  }

  function hideOverlay(){
    overlay.hidden = true;
    document.body.style.overflow = '';
    info.hidden = true;
    loading.hidden = true;
    stopClock();
    if(engine){
      try{engine.core.lock=null}catch(err){}
      try{engine.core.selection=null}catch(err){}
    }
    hidePlanetPreview();
    launch.focus();
  }

  function setPosition(){
    if(!engine) return;
    try{
      engine.observer.latitude = position.lat * engine.D2R;
      engine.observer.longitude = position.lng * engine.D2R;
      updateSkyStatus();
    }catch(err){
      console.warn('Observer position unavailable',err);
    }
  }

  function syncClock(){
    if(!engine) return;
    try{
      clockBase = performance.now();
      clockBaseMJD = engine.date2MJD(new Date());
      engine.observer.utc = clockBaseMJD;
    }catch(err){
      console.warn('Sky clock unavailable',err);
    }
  }

  function animateClock(){
    if(!engine || overlay.hidden){
      clockFrame = 0;
      return;
    }
    try{
      engine.observer.utc = clockBaseMJD + ((performance.now()-clockBase) * timeRate)/86400000;
    }catch(err){}
    updatePlanetPreview();
    clockFrame = requestAnimationFrame(animateClock);
  }

  function startClock({sync=true} = {}){
    stopClock();
    if(sync) syncClock();
    updateSkyStatus();
    if(!overlay.hidden && timeRate > 0) clockFrame = requestAnimationFrame(animateClock);
  }

  function currentSimulatedMJD(){
    if(!engine) return null;
    try{
      return clockBaseMJD + ((performance.now()-clockBase) * timeRate)/86400000;
    }catch(err){
      return null;
    }
  }

  function setTimeRate(nextRate){
    if(!engine){
      timeRate = nextRate;
      return;
    }

    const current = currentSimulatedMJD();
    if(Number.isFinite(current)){
      clockBaseMJD = current;
      engine.observer.utc = current;
    }
    clockBase = performance.now();
    timeRate = nextRate;
    updateSkyStatus();
    startClock({sync:false});
  }

  function addField(label,value){
    if(value === undefined || value === null || value === '') return;
    const dt = document.createElement('dt');
    const dd = document.createElement('dd');
    dt.textContent = label;
    dd.textContent = String(value);
    infoData.append(dt,dd);
  }

  function showObject(obj){
    if(!obj || overlay.hidden) return;
    let name = 'Celestial object';
    try{ name = obj.designations()[0].replace(/^NAME /,'') || name; }catch(err){}
    selectedObjectName = name;
    selectedObject = obj;
    lockOnObject(obj);
    updatePlanetPreview();
    infoTitle.textContent = name;
    infoData.replaceChildren();
    try{
      const v = obj.getInfo('vmag');
      addField('Apparent magnitude',Number.isFinite(v)?v.toFixed(2):'Not available');
    }catch(err){}
    try{
      const phase = obj.getInfo('phase');
      if(Number.isFinite(phase)){
        const illuminated = Math.max(0,Math.min(1,phase));
        addField('Illuminated', (illuminated*100).toFixed(1)+'%');
        if(name === 'Moon'){
          if(illuminated < 0.03) addField('Phase note','New Moon — dark disk expected');
          else if(illuminated > 0.97) addField('Phase note','Near Full Moon');
        }
      }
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
    zoomAt(factor,canvas.clientWidth/2,canvas.clientHeight/2);
  }

  async function baseIsUsable(base){
    const probes = [
      'stars/properties',
      'surveys/milkyway/properties',
      'surveys/sso/moon/properties',
      'surveys/sso/sun/properties'
    ];
    try{
      const responses = await Promise.all(probes.map(path =>
        fetch(base + path,{mode:'cors',cache:'force-cache'})
      ));
      return responses.every(response => response.ok);
    }catch(err){
      return false;
    }
  }

  async function resolveDataBase(){
    if(dataBase) return dataBase;

    if(await baseIsUsable(LOCAL_DATA)){
      dataBase = LOCAL_DATA;
      return dataBase;
    }

    if(await baseIsUsable(UPSTREAM_DATA)){
      dataBase = UPSTREAM_DATA;
      return dataBase;
    }

    throw new Error('Stellarium sky data unavailable');
  }

  async function skyCultureIsUsable(base){
    try{
      const response = await fetch(base + '/index.json',{mode:'cors',cache:'force-cache'});
      return response.ok;
    }catch(err){
      return false;
    }
  }

  async function resolveSkyCulture(){
    if(skyCultureBase) return skyCultureBase;

    if(await skyCultureIsUsable(LOCAL_SKY_CULTURE)){
      skyCultureBase = LOCAL_SKY_CULTURE;
      return skyCultureBase;
    }

    if(await skyCultureIsUsable(UPSTREAM_SKY_CULTURE)){
      skyCultureBase = UPSTREAM_SKY_CULTURE;
      return skyCultureBase;
    }

    return null;
  }

  async function configureSkyData(stel){
    const base = await resolveDataBase();
    const core = stel.core;

    core.stars.addDataSource({url:base+'stars'});
    core.milkyway.addDataSource({url:base+'surveys/milkyway'});
    core.planets.addDataSource({url:base+'surveys/sso/moon',key:'moon'});
    core.planets.addDataSource({url:base+'surveys/sso/sun',key:'sun'});

    const culture = await resolveSkyCulture();
    if(culture){
      try{
        core.skycultures.addDataSource({url:culture,key:'western'});
        core.skycultures.current_id='western';
      }catch(err){
        console.warn('Sky culture unavailable',err);
      }
    }

    return base;
  }

  function loadEngine(){
    if(engine) return Promise.resolve(engine);
    if(enginePromise) return enginePromise;

    enginePromise = new Promise((resolve,reject) => {
      if(!('WebGLRenderingContext' in window)){
        reject(new Error('WebGL unavailable'));
        return;
      }

      const script = document.createElement('script');
      script.src = '/assets/stellarium/stellarium-web-engine.js?v=' + ASSET_VERSION;
      script.async = true;
      script.onerror = () => reject(new Error('Stellarium engine unavailable'));
      script.onload = () => {
        if(typeof StelWebEngine !== 'function'){
          reject(new Error('Stellarium did not initialize'));
          return;
        }

        StelWebEngine({
          wasmFile:'/assets/stellarium/stellarium-web-engine.wasm?v=' + ASSET_VERSION,
          canvas,
          onReady(stel){
            engine = stel;

            try{stel.core.landscapes.visible=false}catch(err){}
            try{stel.core.atmosphere.visible=true}catch(err){}
            try{stel.core.constellations.lines_visible=false}catch(err){}

            setPosition();

            try{
              stel.change((obj,attr) => {
                if(attr === 'selection' || (obj === stel.core && attr === 'selection')){
                  if(stel.core.selection) showObject(stel.core.selection);
                  else hidePlanetPreview();
                }
              });
            }catch(err){}

            configureSkyData(stel).then(base => {
              loading.hidden = true;
              updateSkyStatus();
              startClock();
              if(base === UPSTREAM_DATA){
                console.info('Using upstream Stellarium sky-data fallback');
              }
              resolve(stel);
            }).catch(err => {
              reject(err);
            });
          }
        }).catch(reject);
      };

      document.head.appendChild(script);
    });

    enginePromise = enginePromise.catch(err => {
      enginePromise = null;
      throw err;
    });

    return enginePromise;
  }

  launch.addEventListener('click', async () => {
    showOverlay();

    if(engine){
      loading.hidden = true;
      updateSkyStatus();
      startClock();
      return;
    }

    loading.hidden = false;
    loading.textContent = 'Loading the live sky…';
    setStatus('Starting planetarium');

    try{
      await loadEngine();
      loading.hidden = true;
      updateSkyStatus();
    }catch(err){
      loading.hidden = false;
      loading.textContent = 'The live sky could not be loaded.';
      setStatus('Sky data unavailable');
      console.error(err);
    }
  });

  close.addEventListener('click',hideOverlay);
  document.getElementById('sky-info-close').addEventListener('click',()=>{info.hidden=true});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!overlay.hidden)hideOverlay()});
  document.getElementById('sky-zoom-in').addEventListener('click',()=>zoom(1.3));
  document.getElementById('sky-zoom-out').addEventListener('click',()=>zoom(1/1.3));
  document.getElementById('sky-reset').addEventListener('click',()=>{
    if(engine){
      try{engine.core.lock=null}catch(err){}
      try{engine.core.selection=null}catch(err){}
    }
    info.hidden = true;
    hidePlanetPreview();
  });

  document.getElementById('sky-atmosphere').addEventListener('click',e=>{
    if(!engine) return;
    try{
      const on=!engine.core.atmosphere.visible;
      engine.core.atmosphere.visible=on;
      e.currentTarget.setAttribute('aria-pressed',String(on));
      e.currentTarget.textContent='Atmosphere '+(on?'on':'off');
    }catch(err){}
  });

  document.getElementById('sky-constellations').addEventListener('click',e=>{
    if(!engine) return;
    try{
      const on=!engine.core.constellations.lines_visible;
      if(on) engine.core.skycultures.current_id='western';
      engine.core.constellations.lines_visible=on;
      e.currentTarget.setAttribute('aria-pressed',String(on));
      e.currentTarget.textContent='Constellations '+(on?'on':'off');
    }catch(err){}
  });

  const timeRateSelect=document.getElementById('sky-time-rate');
  if(timeRateSelect){
    timeRateSelect.value=String(timeRate);
    timeRateSelect.addEventListener('change',()=>{
      const nextRate=Number(timeRateSelect.value);
      if(Number.isFinite(nextRate) && nextRate>=0 && nextRate<=1){
        setTimeRate(nextRate);
      }
    });
  }

  canvas.addEventListener('wheel',e=>{
    if(!engine || overlay.hidden) return;
    e.preventDefault();

    const rect = canvas.getBoundingClientRect();
    const rawDelta = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaMode === 2 ? e.deltaY * rect.height : e.deltaY;
    const factor = Math.max(.72,Math.min(1.38,Math.exp(-rawDelta * .0026)));
    if(Math.abs(rawDelta) > .01){
      zoomAt(factor,e.clientX-rect.left,e.clientY-rect.top);
    }
  },{passive:false});

  canvas.addEventListener('mousewheel',e=>{
    e.preventDefault();
    e.stopImmediatePropagation();
  },{passive:false,capture:true});

  canvas.addEventListener('DOMMouseScroll',e=>{
    e.preventDefault();
    e.stopImmediatePropagation();
  },{passive:false,capture:true});

  function forwardTouchToEngine(e,state){
    if(!engine || overlay.hidden) return;

    if(e.cancelable) e.preventDefault();
    e.stopImmediatePropagation();

    const rect = canvas.getBoundingClientRect();
    const touches = e.changedTouches || [];

    for(let i=0;i<touches.length;i++){
      const touch = touches[i];
      const x = touch.clientX - rect.left;
      const y = touch.clientY - rect.top;
      try{
        engine._core_on_mouse(touch.identifier,state,x,y,1);
      }catch(err){
        console.warn('Touch input forwarding failed',err);
      }
    }

    requestAnimationFrame(()=>{
      try{
        const current = engine.core.selection;
        if(current && (!selectedObject || !current.v || !selectedObject.v || current.v !== selectedObject.v)){
          showObject(current);
        }else{
          updatePlanetPreview();
        }
      }catch(err){
        updatePlanetPreview();
      }
    });
  }

  canvas.addEventListener('touchstart',e=>forwardTouchToEngine(e,1),{capture:true,passive:false});
  canvas.addEventListener('touchmove',e=>forwardTouchToEngine(e,-1),{capture:true,passive:false});
  canvas.addEventListener('touchend',e=>forwardTouchToEngine(e,0),{capture:true,passive:false});
  canvas.addEventListener('touchcancel',e=>forwardTouchToEngine(e,0),{capture:true,passive:false});

  canvas.addEventListener('pointerup',()=>requestAnimationFrame(updatePlanetPreview));

  const brightness=document.getElementById('sky-brightness');
  brightness.addEventListener('input',()=>{
    canvas.style.filter='brightness('+(Number(brightness.value)/100)+') contrast(1.06)';
  });

  locationButton.addEventListener('click',()=>{
    if(!navigator.geolocation){
      setStatus('Location unavailable · Istanbul default');
      return;
    }

    locationButton.disabled=true;
    setStatus('Requesting your location…');

    navigator.geolocation.getCurrentPosition(p=>{
      position={lat:p.coords.latitude,lng:p.coords.longitude,label:'Your location'};
      setPosition();
      locationButton.disabled=false;
    },()=>{
      position={lat:41.0082,lng:28.9784,label:'Istanbul'};
      setPosition();
      locationButton.disabled=false;
    },{timeout:10000,maximumAge:300000});
  });

  document.addEventListener('visibilitychange',()=>{
    if(!document.hidden && engine && !overlay.hidden) startClock();
  });
})();