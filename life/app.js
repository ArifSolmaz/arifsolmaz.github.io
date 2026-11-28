const chapters = [{"id":"01","title":"Yaşam Nedir?","category":"life","body":"Astrobiyolojinin en zor sorusu tanım sorusudur. Yaşamı tek bir özelliğe indirgemek yerine metabolizma, kalıtım, evrim, hücresel örgütlenme ve çevreyle madde-enerji alışverişini birlikte düşünmek daha güvenlidir.","related":["02","04","16"]},{"id":"02","title":"Yaşamın Kökeni","category":"life","body":"Kimyadan biyolojiye geçiş tek bir anda değil, enerji akışı, moleküler çoğalma, zar oluşumu ve seçilim gibi süreçlerin birlikte evrilmesiyle düşünülür.","related":["01","03","14"]},{"id":"03","title":"Erken Dünya","category":"worlds","body":"Yaşam arayışının ilk laboratuvarı Dünya’dır. Atmosfer, okyanuslar, volkanizma ve genç Güneş’in koşulları, yaşamın hangi çevrelerde ortaya çıkabildiğini sınar.","related":["02","04","06"]},{"id":"04","title":"Evrim","category":"life","body":"Astrobiyoloji yalnız yaşamın başlamasını değil, başladıktan sonra ne kadar farklılaşabileceğini de sorar. Doğal seçilim, rastlantı ve çevre baskıları biyolojik olasılık uzayını şekillendirir.","related":["01","03","05"]},{"id":"05","title":"Ekstremofiller","category":"life","body":"Dünya’daki yaşam; asit, tuz, yüksek basınç, kuraklık ve radyasyon gibi uç koşullarda beklenenden çok daha dayanıklıdır. Bu, ‘yaşanabilir’ kavramını genişletir ama sınırsızlaştırmaz.","related":["04","06","11"]},{"id":"06","title":"Yaşanabilirlik","category":"worlds","body":"Yaşanabilirlik ‘Dünya’ya benziyor mu?’ sorusu değildir. Enerji kaynağı, çözücü, kimyasal besinler, iklim kararlılığı ve jeolojik çevrimler birlikte değerlendirilmelidir.","related":["03","05","12"]},{"id":"07","title":"Mars","category":"worlds","body":"Mars bugün sert ve kurak olsa da geçmişte nehirler, göller ve daha kalın bir atmosfer barındırdı. Arayışın odağı güncel yaşamdan çok, geçmiş yaşamın izleri ve korunmuş biyoişaretlerdir.","related":["06","16","37"]},{"id":"08","title":"Europa","category":"worlds","body":"Europa’nın buz kabuğunun altında küresel bir okyanus bulunduğuna dair güçlü kanıtlar vardır. En büyük soru, bu okyanusta enerji ve kimyasal dengesizliklerin yaşamı sürdürebilecek ölçüde olup olmadığıdır.","related":["11","16","23"]},{"id":"09","title":"Enceladus","category":"worlds","body":"Enceladus, buz kabuğundan uzaya püsküren su buharı ve parçacıklarla iç okyanusuna doğrudan örnekleme fırsatı sunar. Organik moleküller yaşam değildir; fakat kimyasal bağlamı anlamak için güçlü ipuçlarıdır.","related":["11","14","16"]},{"id":"10","title":"Titan","category":"worlds","body":"Titan, sıvı metan-etandan oluşan gölleri ve yoğun organik kimyasıyla yaşamın yalnız suya bağlı olup olmadığını düşünmek için eşsiz bir doğal laboratuvardır.","related":["06","11","25"]},{"id":"11","title":"Okyanus Dünyaları","category":"worlds","body":"Europa, Enceladus, Titan ve başka buzlu uydular, yaşanabilir çevrelerin yıldız çevresindeki dar bir kuşağa sıkışmadığını gösterir.","related":["08","09","10"]},{"id":"12","title":"Ötegezegenler","category":"worlds","body":"Ötegezegenler bize gezegen sistemlerinin ne kadar çeşitli olduğunu gösterdi. Astrobiyolojide asıl soru artık ‘başka gezegen var mı?’ değil, ‘hangileri yaşam için anlamlı koşullara sahip?’ sorusudur.","related":["06","13","14"]},{"id":"13","title":"Atmosferler","category":"signals","body":"Bir gezegenin atmosferi, yüzeyine doğrudan gidemediğimiz durumlarda temel bilgi kaynağıdır. Moleküllerin varlığı kadar oranları, sıcaklık profili, yıldız etkinliği ve gezegen bağlamı önemlidir.","related":["12","14","15"]},{"id":"14","title":"Biyoişaretler","category":"signals","body":"Bir biyoişaret, yaşamla ilişkili olabilecek gözlenebilir bir özelliktir; yaşamın kanıtı değildir. En güçlü yaklaşım, tek molekül yerine birbiriyle ilişkili çoklu göstergeleri birlikte değerlendirmektir.","related":["02","13","15"]},{"id":"15","title":"Yanlış Pozitifler","category":"signals","body":"Jeoloji, fotokimya veya yıldız etkinliği yaşam varmış gibi görünen sinyaller üretebilir. Bu yüzden astrobiyolojide iyi bilim, heyecan verici sinyal kadar onu açıklayabilecek cansız süreçleri de arar.","related":["13","14","16"]},{"id":"16","title":"Yaşam Tespiti","category":"signals","body":"‘Yaşam bulduk’ demek için gözlem zinciri, alternatif açıklamalar ve bağımsız doğrulama birlikte gerekir. Yaşam tespiti bir haber başlığı değil, aşamalı bir güven inşa sürecidir.","related":["14","15","37"]},{"id":"17","title":"SETI","category":"intelligence","body":"SETI, biyolojik yaşamdan farklı olarak teknolojik uygarlıkların üretebileceği yapay sinyalleri arar. Radyo, optik ve başka yöntemler birbirini tamamlar.","related":["18","19","22"]},{"id":"18","title":"Teknolojik İmzalar","category":"intelligence","body":"Teknolojik imza; radyo yayını, lazer, atmosferik kirletici veya enerji kullanım izi gibi teknolojiyle açıklanabilecek gözlenebilir bir belirtidir.","related":["17","19","20"]},{"id":"19","title":"Fermi Paradoksu","category":"intelligence","body":"Eğer teknolojik yaşam yaygınsa neden açık bir iz görmüyoruz? Fermi Paradoksu bir kanıt değil; varsayımlarımızı sınayan bir soru çerçevesidir.","related":["17","18","20"]},{"id":"20","title":"Drake Denklemi","category":"intelligence","body":"Drake Denklemi uzaylı sayısını ölçmez; bilinmeyenleri parçalarına ayırır. Gücü, sonuçtan çok hangi terimleri gerçekten bildiğimizi göstermesidir.","related":["17","19","21"]},{"id":"21","title":"Yabancı Zekâ","category":"intelligence","body":"Zekâ, insan benzeri teknoloji veya dil ile özdeş değildir. Evrim farklı çevrelerde farklı biliş biçimleri üretebilir; bu nedenle ‘akıllı yaşam’ kavramı dikkatle kullanılmalıdır.","related":["04","20","22"]},{"id":"22","title":"İletişim","category":"intelligence","body":"Başka bir zekâyı bulmak ile onunla anlamlı iletişim kurmak aynı şey değildir. Dil, zaman ölçeği, biyoloji ve kültür farkları iletişimin temel sınırlarını belirleyebilir.","related":["17","21","24"]},{"id":"23","title":"Gezegensel Koruma","category":"society","body":"Gezegensel koruma iki yönlüdür: başka dünyaları Dünya kaynaklı kirlenmeden, Dünya’yı da olası örneklerin risklerinden korumak.","related":["08","16","24"]},{"id":"24","title":"Etik","category":"society","body":"Yaşam bulursak onu inceleme hakkımız, müdahale sınırlarımız ve mesaj gönderme kararlarımız bilimsel olduğu kadar etik sorulardır.","related":["22","23","25"]},{"id":"25","title":"Felsefe","category":"society","body":"Astrobiyoloji ‘yaşam nedir?’, ‘benzersiz miyiz?’ ve ‘zeka ne demektir?’ gibi bilim ile felsefenin kesiştiği soruları yeniden açar.","related":["01","21","26"]},{"id":"26","title":"Din","category":"society","body":"Dünya dışı yaşam olasılığı farklı inanç geleneklerinde farklı biçimlerde yorumlanmıştır. Bilimsel sonuçlarla kültürel anlamları birbirine karıştırmadan konuşmak önemlidir.","related":["25","27","28"]},{"id":"27","title":"Antropoloji","category":"society","body":"Uzaylı tasarımlarımız çoğu zaman insan toplumlarının korkularını, hiyerarşilerini ve umutlarını yansıtır. Bu nedenle ‘uzaylı’ fikri aynı zamanda insanı inceleme aracıdır.","related":["26","29","30"]},{"id":"28","title":"Bilim Tarihi","category":"history","body":"Çoğul dünyalar fikrinden modern ötegezegenlere kadar uzanan tarih, bilimin yalnız keşiflerden değil yanlışlardan, tartışmalardan ve yöntem değişimlerinden de oluştuğunu gösterir.","related":["29","37","45"]},{"id":"29","title":"Edebiyat","category":"culture","body":"Edebiyat, bilimsel olarak ölçemediğimiz temas, yabancılık ve anlam sorunlarını düşünmek için zihinsel laboratuvar sağlar.","related":["27","30","31"]},{"id":"30","title":"Bilimkurgu","category":"culture","body":"İyi bilimkurgu öngörü yarışması değildir; bilimsel varsayımların toplumsal ve psikolojik sonuçlarını büyüterek görünür kılar.","related":["29","31","32"]},{"id":"31","title":"Sinema","category":"culture","body":"Sinemadaki uzaylılar çoğu zaman bilimden çok dönemin korkularını ve umutlarını anlatır. Bu yüzden film örnekleri bilimsel veri değil, kültürel belge olarak kullanılmalıdır.","related":["29","30","34"]},{"id":"32","title":"Sanat","category":"culture","body":"Sanat, gözlenemeyen dünyaları hayal ederken bilimin sınırlarını görünür kılabilir. Sanatçı tasviri ile gözlem verisini açıkça ayırmak temel ilkedir.","related":["30","38","39"]},{"id":"33","title":"Müzik ve Sonifikasyon","category":"culture","body":"Astronomik veriyi sese dönüştürmek, verinin yapısını farklı bir duyusal kanaldan deneyimlemeyi sağlar. Sonifikasyon ‘uzayın gerçek sesi’ değildir.","related":["40","41","42"]},{"id":"34","title":"Kamu Algısı","category":"society","body":"İnsanlar evrende yaşamı yalnız bilimsel merakla değil umut, korku, kimlik ve medyayla birlikte düşünür. Etkili iletişim bu psikolojik katmanı hesaba katar.","related":["31","35","36"]},{"id":"35","title":"UFO / UAP","category":"society","body":"Tanımlanamayan bir gözlem, dünya dışı araç anlamına gelmez. Astrobiyolojik açıdan yapılması gereken; veri kalitesi, alternatif açıklamalar ve kanıt eşiğini açıkça ayırmaktır.","related":["34","36","37"]},{"id":"36","title":"Sözdebilim","category":"society","body":"Astrobiyoloji, belirsizlik nedeniyle sözdebilime açık bir alandır. Güçlü anlatı; heyecanı azaltmadan kanıt standardını görünür kılmalıdır.","related":["34","35","37"]},{"id":"37","title":"Ünlü Yanlış Alarmlar","category":"history","body":"Mars kanalları, ALH84001, arsenik yaşamı, Venüs fosfini ve benzeri örnekler bilimin nasıl kendini düzelttiğini anlatmak için idealdir.","related":["15","16","28"]},{"id":"38","title":"Gerçek Görüntüler","category":"media","body":"Bir fotoğraf ya da teleskop görüntüsü, doğrudan gözlemsel veri zincirinden gelir. Renklerin nasıl üretildiği ve işlemenin ne yaptığı açıklanmalıdır.","related":["32","39","40"]},{"id":"39","title":"Sanatçı Tasvirleri","category":"media","body":"Sanatçı tasvirleri bilimsel verilerden esinlenebilir ama doğrudan gözlem değildir. Slaytta bunu açıkça belirtmek güven yaratır.","related":["32","38","40"]},{"id":"40","title":"Veri Görselleştirme","category":"media","body":"Grafik, harita ve model görselleri ham verinin yorumlanmış temsilidir. Eksen, ölçek ve varsayımlar görünür olmalıdır.","related":["33","38","41"]},{"id":"41","title":"Videolar","category":"media","body":"Animasyon ve görev videoları süreçleri anlatmak için güçlüdür; fakat simülasyon, rekonstrüksiyon ve gerçek kayıt ayrımı korunmalıdır.","related":["33","40","42"]},{"id":"42","title":"Ses","category":"media","body":"Podcast, röportaj ve ses arşivleri yalnız içerik değil anlatım ritmi açısından da değerlidir. İyi bilim iletişimi kulaktan da öğrenilir.","related":["33","41","48"]},{"id":"43","title":"Animasyonlar","category":"media","body":"Yörüngeler, iklim modelleri ve atmosfer süreçleri statik görsellerden daha iyi anlatılabilir; ancak model varsayımları mutlaka belirtilmelidir.","related":["40","41","49"]},{"id":"44","title":"Alıntılar","category":"history","body":"Alıntılar konuşmada güçlüdür ama bağlamından koparıldığında yanıltıcı olabilir. Tarihsel kişilerin sözlerini birincil kaynak üzerinden doğrulamak gerekir.","related":["28","45","48"]},{"id":"45","title":"Tarihsel Birincil Kaynaklar","category":"history","body":"Epicurus, Lucretius, Kepler, Huygens ve Fontenelle gibi metinler, başka dünyalar fikrinin modern bilimden çok önce kültürel dolaşımda olduğunu gösterir.","related":["28","44","46"]},{"id":"46","title":"Makaleler","category":"research","body":"Güncel iddialar için en güvenilir katman hakemli makale ve birincil veri ürünleridir. Konuşmada her yeni bulguyu popüler haberden değil özgün çalışmadan geri izlemek gerekir.","related":["45","47","49"]},{"id":"47","title":"Derlemeler","category":"research","body":"İyi bir review makalesi bir alanın kavramlarını, anlaşmazlıklarını ve açık sorularını tek yerde toplar. Konuşma hazırlarken başlangıç noktası olarak çok değerlidir.","related":["46","48","49"]},{"id":"48","title":"Halka Açık Konuşmalar","category":"research","body":"İyi konuşmacıları izlemek, yalnız içerik değil ritim, analoji, görsel kullanımı ve belirsizlik anlatımını öğrenmenin en hızlı yoludur.","related":["42","44","49"]},{"id":"49","title":"Slayta Hazır İçerik","category":"research","body":"Bu bölüm bir depo değil, süzgeçtir. Buraya yalnız kaynağı, kredisi, bilimsel statüsü ve son doğrulama tarihi belli materyaller girer.","related":["43","46","47"]}];

const chapterDeep = {
"01":{lead:"Yaşamı tanımlamak, onu aramanın ilk problemidir.",know:"Dünya'daki tüm bilinen yaşam; kalıtım, enerji kullanımı, kimyasal örgütlenme ve evrimsel değişim gibi ortak özellikler gösterir. Fakat virüsler, uyku hâlindeki sporlar ve sentetik sistemler basit bir tanımın sınırlarını hemen görünür kılar.",unknown:"Başka bir biyokimyanın hangi özellikleri paylaşması gerektiğini bilmiyoruz. Bu yüzden astrobiyoloji tek bir tanımdan çok, ölçülebilir yaşam özellikleri ve yaşam süreçleriyle çalışır.",take:"Bir görevde 'yaşam' doğrudan ölçülmez; yaşamın üretebileceği yapılar, moleküller, enerji akışları ve çevresel dengesizlikler ölçülür.",sources:[["NASA Astrobiology — Life Detection","https://science.nasa.gov/astrobiology/researchers/life-detection-resources/"]]},
"02":{lead:"Yaşamın kökeni, cansız kimyanın Darwinci evrime girebilen sistemlere nasıl dönüştüğünü sorar.",know:"Prebiyotik kimya; organik yapıtaşlarının oluşumu, yoğunlaşması, bölmelenmesi ve bilgi taşıyan/çoğalan moleküllerin ortaya çıkışı için çok sayıda deneysel yol göstermiştir. RNA-dünyası, metabolizma-önce ve hidrotermal senaryolar birbirini tamamen dışlamak zorunda değildir.",unknown:"Dünya'da gerçekten hangi yolun izlendiğini ve ilk kalıtsal sistemin nerede ortaya çıktığını bilmiyoruz.",take:"Astrobiyolojide köken araştırması, 'ilk hücreyi' aramaktan çok kimyanın hangi koşullarda karmaşıklık, seçilim ve süreklilik kazanabildiğini araştırır.",sources:[["NASA ChemOrigins / Life Detection Resources","https://science.nasa.gov/astrobiology/researchers/life-detection-resources/"]]},
"03":{lead:"Dünya, yaşam bildiğimiz tek gezegen olduğu için hem örneğimiz hem de en büyük seçim yanlılığımızdır.",know:"Erken Dünya'nın atmosferi, okyanusları, volkanizması, çarpışma tarihi ve Güneş'in zamanla değişen parlaklığı yaşamın doğduğu çevreyi belirledi. Jeolojik kayıt parçalı olsa da yaşamın gezegen tarihinin erken dönemlerinde ortaya çıktığını gösteren çok eski izler vardır.",unknown:"İlk yaşamın kesin zamanı, ortamı ve biyokimyasal yolu hâlâ tartışmalıdır.",take:"Dünya'yı 'normal gezegen' kabul etmek yerine, hangi özelliklerinin zorunlu hangilerinin tesadüfi olduğunu sorgulamalıyız.",sources:[["NASA Astrobiology","https://science.nasa.gov/astrobiology/"]]},
"04":{lead:"Yaşam başladıktan sonra gezegenle birlikte evrilir.",know:"Doğal seçilim kalıtsal çeşitlilik üzerinde işler; mutasyon, genetik sürüklenme, yatay gen aktarımı ve çevresel değişim de yaşam tarihini biçimlendirir. Dünya atmosferinin oksijenlenmesi gibi olaylarda biyoloji gezegeni, gezegen de biyolojiyi değiştirmiştir.",unknown:"Evrimin başka dünyalarda benzer çözümlere ne ölçüde yakınsayacağını bilmiyoruz.",take:"Bir uzaylı organizmanın Dünya'daki canlılara benzemesini beklemek yerine, aynı fiziksel problemlere hangi evrimsel çözümlerin mümkün olduğunu sormak daha verimlidir.",sources:[["NASA Astrobiology","https://science.nasa.gov/astrobiology/"]]},
"05":{lead:"Ekstremofiller, 'yaşanabilir' dediğimiz alanın Dünya deneyimimizden daha geniş olduğunu gösterdi.",know:"Mikroorganizmalar yüksek sıcaklık, yüksek tuzluluk, asitlik, basınç, kuraklık ve yoğun radyasyon gibi koşullarda yaşayabilir. Çoğu ekstremofil bütün uç koşullara aynı anda dayanmaz; belirli bir çevreye uyumludur.",unknown:"Dünya yaşamının mutlak fiziksel-kimyasal sınırlarının nerede olduğunu ve başka biyokimyaların bu sınırları aşıp aşamayacağını bilmiyoruz.",take:"Ekstremofil = uzaylı analoğu değildir; ama hangi ölçümlerin yaşamla uyumlu olabileceğini sınamak için doğal laboratuvardır.",sources:[["NASA Astrobiology","https://science.nasa.gov/astrobiology/"]]},
"06":{lead:"Yaşanabilir bölge, yaşanabilirliğin kendisi değildir.",know:"Sıvı su için uygun sıcaklık önemli olsa da atmosfer, basınç, sera etkisi, yıldız etkinliği, iç enerji ve kimyasal kaynaklar da belirleyicidir. Europa ve Enceladus, Güneş'in klasik yaşanabilir bölgesinin dışında olmalarına rağmen yeraltı okyanusları taşır.",unknown:"Bir dünyanın gerçekten yaşanabilir olması için hangi koşulların ne kadar süre birlikte bulunması gerektiğini bilmiyoruz.",take:"'Yaşanabilir gezegen bulundu' ifadesini 'orada yaşam bulundu' diye okumamak gerekir.",sources:[["NASA — What determines if a planet can have life?","https://science.nasa.gov/astrobiology/learning-resources/alp/if-a-planet-can-have-life/"]]},
"07":{lead:"Mars'taki temel soru bugün yüzeyde canlı görmekten çok, geçmişteki yaşanabilir ortamların izlerini okumaktır.",know:"Mars'ta eski nehir vadileri, deltalar, göl çökelleri ve suyla değişime uğramış mineraller bulunur. Gezegen geçmişte bugünkünden daha ıslak çevrelere sahipti.",unknown:"Bu ortamlarda yaşamın gerçekten başlayıp başlamadığını ve varsa izlerinin korunup korunmadığını bilmiyoruz.",take:"Organik molekül, su izi veya yaşanabilir ortam tek başına yaşam kanıtı değildir.",sources:[["NASA Habitable Worlds","https://science.nasa.gov/astrobiology/researchers/funded-research/habworlds/"]]},
"08":{lead:"Europa, buzun altında karanlık ama enerji bakımından ilginç bir okyanus dünyasıdır.",know:"Çok sayıda gözlem Europa'nın buz kabuğu altında tuzlu bir sıvı su okyanusuna işaret eder. Jüpiter'in gelgit kuvvetleri iç ısı sağlayabilir; kaya-su etkileşimleri kimyasal enerji üretebilir.",unknown:"Okyanus tabanındaki enerji akısının, kimyasal gradyanların ve gerekli elementlerin yaşam için yeterli olup olmadığını bilmiyoruz.",take:"Europa'nın cazibesi yüzeyinin Dünya'ya benzemesi değil, su + enerji + kimya üçlüsünü barındırma olasılığıdır.",sources:[["NASA — Habitable environments beyond Earth","https://science.nasa.gov/astrobiology/learning-resources/alp/environments-beyond-earth-habitable/"]]},
"09":{lead:"Enceladus'un büyük avantajı, okyanusundan malzemeyi uzaya kendisinin fırlatmasıdır.",know:"Cassini, güney kutbundaki plümlerden su, tuzlar ve organik bileşiklerle ilişkili parçacıklar ölçtü. Bu, iç okyanusun kimyasını yüzeye inmeden örnekleme fikrini mümkün kılar.",unknown:"Gözlenen kimyanın biyolojik süreç gerektirip gerektirmediğini bilmiyoruz; cansız hidrotermal ve jeokimyasal süreçler mutlaka karşılaştırılmalıdır.",take:"Organik ≠ biyolojik. Asıl soru molekülün varlığı değil, oluşum yollarının tüm çevresel bağlamıdır.",sources:[["NASA Life Detection Resources","https://science.nasa.gov/astrobiology/researchers/life-detection-resources/"]]},
"10":{lead:"Titan, 'yaşam mutlaka Dünya gibi mi olmalı?' sorusunu zorlayan dünyadır.",know:"Yoğun azot atmosferi, karmaşık organik kimyası ve yüzeyde metan/etan gölleri vardır. Su buzu kaya gibi davranır; yüzey sıcaklığı Dünya biyokimyası için son derece düşüktür.",unknown:"Sıvı hidrokarbonlarda kendi kendini sürdüren farklı bir kimyanın yaşam benzeri özellikler kazanıp kazanamayacağını bilmiyoruz.",take:"Titan yaşam bulunduğu için değil, yaşam tanımımızı test ettiği için astrobiyolojinin merkezindedir.",sources:[["NASA — Habitable environments beyond Earth","https://science.nasa.gov/astrobiology/learning-resources/alp/environments-beyond-earth-habitable/"]]},
"11":{lead:"Okyanus dünyaları, yaşanabilirliği yıldızdan uzaklık kavramının ötesine taşır.",know:"Europa ve Enceladus'un buz altında sıvı su okyanusları olduğuna dair güçlü kanıt vardır. Gelgit ısınması, yıldız ışığından bağımsız enerji sağlayabilir.",unknown:"Bu okyanusların kimyasal üretkenliğini, sürekliliğini ve biyolojik potansiyelini doğrudan bilmiyoruz.",take:"Bir gezegenin yüzeyinin donmuş olması, iç kısmının yaşanamaz olduğu anlamına gelmez.",sources:[["NASA — Habitable environments beyond Earth","https://science.nasa.gov/astrobiology/learning-resources/alp/environments-beyond-earth-habitable/"]]},
"12":{lead:"Ötegezegen devrimi, gezegenlerin istisna değil kozmik bir nüfus olduğunu gösterdi.",know:"Transit, radyal hız, mikromercekleme, doğrudan görüntüleme ve zamanlama yöntemleri farklı gezegen popülasyonlarını ortaya çıkarır. NASA Exoplanet Archive 19 Kasım 2026 itibarıyla 6.473 doğrulanmış gezegen listeliyor.",unknown:"Yaşamın ortaya çıkma olasılığı ve Dünya benzeri biyosferlerin sıklığı hâlâ bilinmiyor.",take:"Gezegen sayısını bilmek Drake denkleminin bazı astronomik terimlerini iyileştirir; biyolojik terimleri otomatik olarak çözmez.",sources:[["NASA Exoplanet Archive","https://exoplanetarchive.ipac.caltech.edu/"]]},
"13":{lead:"Uzak bir gezegenin atmosferi, onun yüzeyine dokunmadan okuyabildiğimiz kimyasal bir hikâyedir.",know:"Transit ve tutulma spektroskopisi ile bazı atmosferlerde moleküler soğurma özellikleri ölçülebilir. Spektrum; sıcaklık, bulutlar, yıldız ve gezegen parametreleriyle birlikte modellenir.",unknown:"Küçük, ılıman kayalık gezegenlerde atmosferleri yüksek güvenle karakterize etmek hâlâ çok zordur.",take:"Bir spektrumda bir molekül adı görmek, o molekülün kesin tespiti veya biyolojik kökeni anlamına gelmez.",sources:[["NASA Exoplanet Archive — Spectroscopy","https://exoplanetarchive.ipac.caltech.edu/"]]},
"14":{lead:"Biyoişaret bir 'yaşam molekülü' değil, yaşam hipotezini güçlendirebilecek gözlenebilir kanıttır.",know:"Gazlar, izotop örüntüleri, organik dağılımlar, morfolojiler ve kimyasal dengesizlikler potansiyel biyoişaret olabilir. Değerleri çevreye ve olası abiyotik üretim yollarına bağlıdır.",unknown:"Başka bir dünyada hangi kombinasyonun yaşamı benzersiz biçimde göstereceğini bilmiyoruz.",take:"En güçlü yaklaşım tek bir işarete değil, bağımsız ve birbirini destekleyen çoklu kanıt zincirine dayanır.",sources:[["NASA Life Detection Knowledge Base","https://science.nasa.gov/astrobiology/researchers/life-detection-resources/"]]},
"15":{lead:"İyi bir yaşam arayışı, yaşamı kanıtlamaya çalıştığı kadar yaşam dışı açıklamaları öldürmeye çalışır.",know:"Fotokimya, volkanizma, su-kaya reaksiyonları ve atmosfer kaybı biyolojik sanılabilecek ürünler yaratabilir. Bu nedenle yıldız, atmosfer, yüzey ve jeolojik bağlam birlikte değerlendirilir.",unknown:"Bilinmeyen gezegenlerde henüz düşünmediğimiz abiyotik yollar bulunabilir.",take:"Yanlış pozitif araştırması astrobiyolojinin freni değil, keşfin güvenilirliğini sağlayan mekanizmadır.",sources:[["NASA — Standards of Evidence","https://science.nasa.gov/astrobiology/researchers/life-detection-resources/"]]},
"16":{lead:"'Yaşam bulduk' tek ölçümle söylenebilecek bir cümle değildir.",know:"NASA'nın yaşam tespiti kaynakları; Ladder of Life Detection, Life Detection Knowledge Base ve CoLD gibi çerçevelerle kanıtı aşamalı değerlendirmeyi teşvik eder. Bağımsız doğrulama ve alternatif hipotezler kritik önemdedir.",unknown:"Her olası keşif için evrensel, tek sayılık bir güven eşiği üzerinde uzlaşılmış değildir.",take:"Kamu iletişiminde 'ilginç sinyal', 'potansiyel biyoişaret' ve 'yaşam tespiti' birbirinden ayrılmalıdır.",sources:[["NASA Life Detection Resources","https://science.nasa.gov/astrobiology/researchers/life-detection-resources/"]]},
"17":{lead:"SETI, 'uzaylıları' değil, doğa tarafından açıklanması zor teknolojik izleri arar.",know:"Radyo gözlemleri tarihsel merkez olsa da optik darbeler ve daha geniş teknolojik imza kavramları da araştırılır. Aday sinyaller parazit ve doğal kaynaklara karşı sınanır.",unknown:"Başka teknolojilerin hangi kanalları kullanacağını, ne kadar süre görünür kalacağını veya iletişim kurmak isteyip istemeyeceğini bilmiyoruz.",take:"SETI'nin null sonucu 'kimse yok' demek değildir; yalnızca belirli bir zamanda belirli parametre uzayında tespit olmadığını söyler.",sources:[["SETI Institute","https://www.seti.org/"]]},
"18":{lead:"Teknolojik imza, biyolojiden çok teknolojinin çevresinde bıraktığı ölçülebilir izdir.",know:"Dar bant radyo sinyalleri, kısa optik darbeler ve bazı yapay atmosferik bileşikler gibi fikirler fiziksel olarak aranabilir hedefler sunar.",unknown:"İleri teknolojilerin enerji kullanımı veya haberleşmesinin bizim varsaydığımız biçimlere benzeyip benzemeyeceğini bilmiyoruz.",take:"Teknolojik imza araştırması, 'mega-yapı gördük' gibi sansasyonel yorumlardan önce doğal açıklamaları tüketmelidir.",sources:[["SETI Institute — SETI 101","https://www.seti.org/research/seti-101/"]]},
"19":{lead:"Fermi Paradoksu bir gözlem sonucu değil, beklenti ile sessizlik arasındaki gerilimdir.",know:"Galaksinin yaşı ve büyüklüğü ile teknolojik uygarlıkların yaygın olabileceği varsayımı birlikte düşünüldüğünde 'neredeler?' sorusu doğar.",unknown:"Yaşamın, zekânın, teknolojinin ve uzun ömürlü uygarlıkların gerçek sıklıklarını bilmiyoruz; dolayısıyla paradoksun başlangıç varsayımları belirsizdir.",take:"Büyük Sessizlik, dünya dışı zekânın yokluğunu kanıtlamaz.",sources:[["SETI Institute","https://www.seti.org/"]]},
"20":{lead:"Drake Denklemi cevap makinesi değil, cehaletimizi düzenleyen bir çerçevedir.",know:"1961'de Frank Drake tarafından SETI tartışmasını yapılandırmak için geliştirildi. Yıldız oluşumu, gezegenler, yaşanabilir ortamlar, yaşam, zekâ, tespit edilebilir teknoloji ve görünürlük süresi gibi faktörleri ayırır.",unknown:"Özellikle yaşamın başlaması, zekâ, teknoloji ve uygarlık ömrüyle ilgili terimler büyük ölçüde belirsizdir.",take:"Denklemin asıl gücü N sayısını üretmek değil, hangi bilinmeyenlerin astronomiyle ölçülebilir hâle geldiğini göstermektir.",sources:[["SETI Institute — Drake Equation","https://www.seti.org/research/seti-101/drake-equation/"]]},
"21":{lead:"Zekâyı insan dili, şehir veya radyo ile eşitlemek antropomerkezci bir kısa yoldur.",know:"Dünya'da biliş; farklı sinir sistemleri, sosyal yapılar ve ekolojik baskılar altında birçok kez karmaşık biçimler geliştirmiştir.",unknown:"Teknolojik uygarlığa giden yolun evrimde yaygın mı, son derece nadir mi olduğunu bilmiyoruz.",take:"Astrobiyoloji 'insana benzeyen canlı' değil, gözlenebilir karmaşıklık ve teknoloji sorusunu ayrı ayrı ele almalıdır.",sources:[["SETI Institute","https://www.seti.org/"]]},
"22":{lead:"Bir sinyali tespit etmek, bir konuşma başlatmak değildir.",know:"Yıldızlararası mesafeler ışık hızını temel iletişim sınırı yapar; yakın yıldızlarla bile soru-cevap yıllar sürebilir. Anlamlandırma ayrıca ortak bağlam sorunuyla karşılaşır.",unknown:"Başka bir zekânın matematik, sembol, zaman veya niyet kavramlarını nasıl kodlayacağını bilmiyoruz.",take:"Temas senaryolarını değerlendirirken fiziksel tespit, doğrulama, mesaj çözme ve cevap verme kararlarını ayrı aşamalar olarak düşünmek gerekir.",sources:[["SETI Detection Protocols","https://www.seti.org/research/seti-101/protocols-for-an-eti-signal-detection/"]]},
"23":{lead:"Başka dünyalarda yaşam ararken aradığımız şeyi kendimiz taşımamalıyız.",know:"Gezegensel koruma; ileri kontaminasyonu ve Dünya'ya getirilen örneklerle ilişkili geri kontaminasyon risklerini yönetmeye çalışır.",unknown:"Bilinmeyen bir biyolojinin Dünya biyolojisiyle etkileşimi konusunda doğrudan deneyimimiz yoktur.",take:"Temiz uzay aracı yalnız mühendislik titizliği değil, bilimsel ölçümün güvenilirliği için gereklidir.",sources:[["NASA Astrobiology","https://science.nasa.gov/astrobiology/"]]},
"24":{lead:"Yaşam keşfi yalnız bilimsel değil, karar verme problemidir.",know:"Numune alma, olası ekosistemlere müdahale, aktif mesaj gönderme ve keşfin kamuya açıklanması farklı etik aktörleri ilgilendirir.",unknown:"Dünya dışı yaşamın ahlaki statüsünü veya insanlığın adına kimin karar vermesi gerektiğini belirleyen evrensel bir çerçeve yoktur.",take:"Bilim 'ne var?' sorusunu yanıtlayabilir; 'ne yapmalıyız?' sorusu ayrıca etik ve yönetişim gerektirir.",sources:[["SETI Detection Protocols","https://www.seti.org/research/seti-101/protocols-for-an-eti-signal-detection/"]]},
"25":{lead:"Astrobiyoloji, bilimsel yöntemle felsefi soruların birbirine en çok yaklaştığı alanlardan biridir.",know:"Yaşam tanımı, birey kavramı, amaçlılık, zekâ ve gözlemci seçilimleri bilimsel araştırmanın kavramsal temelini etkiler.",unknown:"Yaşamın evrende zorunlu bir kimyasal sonuç mu yoksa çok özel tarihsel bir olay mı olduğunu bilmiyoruz.",take:"Felsefe burada bilimin alternatifi değil; hangi soruyu sorduğumuzu ve kanıtın ne anlama geldiğini berraklaştıran araçtır.",sources:[["NASA Astrobiology","https://science.nasa.gov/astrobiology/"]]},

"26":{lead:"Dünya dışı yaşam fikri, dinî gelenekleri otomatik olarak çürütmez ya da doğrulamaz; yeni yorum soruları üretir.",know:"Tarih boyunca çoğul dünyalar fikri teoloji ve kozmolojiyle birlikte tartışıldı. Modern astrobiyoloji ise gözlenebilir yaşam belirtilerini araştırır; metafizik önermeleri deneysel olarak sınadığını iddia etmez.",unknown:"Gerçek bir keşfin farklı inanç topluluklarında nasıl yorumlanacağını önceden tek biçimde kestiremeyiz.",take:"Bilimsel bulguyu teolojik sonuçla özdeşleştirme; önce gözlemin ne söylediğini, sonra insanların ona yüklediği anlamı ayır.",sources:[["NASA Astrobiology","https://science.nasa.gov/astrobiology/"]]},
"27":{lead:"Başka bir yaşamı aramak, insanın kendisini evrendeki yerine göre yeniden tarif etmesidir.",know:"Kopernik devrimi, evrim ve uzay çağının her biri insan-merkezci dünya görüşlerini dönüştürdü. Astrobiyoloji de 'benzersiz miyiz?' sorusunu ölçülebilir alt sorulara ayırıyor.",unknown:"Mikrobiyal yaşam keşfi ile teknolojik zekâ keşfinin toplumsal etkilerinin ne kadar farklı olacağını bilmiyoruz.",take:"'İnsan özel mi?' sorusunu tek bir evet/hayır yerine kozmik, biyolojik, bilişsel ve etik anlamlarda ayrı ayrı sor.",sources:[["NASA Astrobiology","https://science.nasa.gov/astrobiology/"]]},
"29":{lead:"Edebiyat, temasın bilimsel ayrıntısından çok 'öteki' ile karşılaşmanın insanı nasıl değiştirdiğini araştırır.",know:"Lucretius'un çoğul dünyalarından Kepler'in Somnium'una; Wells'in istilasından Lem'in Solaris'ine ve Sagan'ın Contact'ına kadar uzaylı, çoğu kez insan toplumunu sınayan bir aynadır.",unknown:"Gerçek bir yabancı biyoloji ya da zekânın insan anlatı kalıplarımıza ne kadar uyacağını bilmiyoruz.",take:"Bir eseri 'uzaylılar gerçekçi mi?' diye değil, hangi bilimsel varsayımı ve hangi insan korkusunu/umudunu sınadığıyla birlikte oku.",sources:[["NASA Astrobiology — History","https://astrobiology.nasa.gov/about/history-of-astrobiology/"]]},
"30":{lead:"Bilimkurgu, henüz deney yapamadığımız temas senaryoları için düşünce laboratuvarı olabilir.",know:"İyi bilimkurgu bir bilimsel varsayımı değiştirip sonuçlarını toplumsal, biyolojik veya felsefi düzeyde izler. Bu onu bilimsel kanıt yapmaz; fakat soru üretme aracı yapar.",unknown:"Bugünün hangi spekülatif fikirlerinin gelecekte teknik olarak mümkün olacağını bilmiyoruz.",take:"Sunumda bilimkurgu kullandığında sınırı işaretle: 'bildiğimiz', 'fiziksel olarak mümkün', 'spekülatif'."},
"31":{lead:"Sinema uzaylıyı çoğu zaman teleskopla değil, insan korkusu ve umuduyla tasarlar.",know:"Contact kanıt ve inancı; Arrival dil ve zamanı; 2001 zekâ ve dönüşümü; Solaris bilinemezliği; Alien biyolojik yabancılığı dramatize eder.",unknown:"Görsel kültürün gerçek bir keşifte kamu beklentisini ne ölçüde biçimlendireceğini bilmiyoruz.",take:"Film klibini bilimsel örnek diye değil, bilimsel soruya açılan kültürel kapı olarak kullan."},
"32":{lead:"Sanat, verinin söylemediğini söyleyebilir; sorun bunu veriymiş gibi göstermektir.",know:"Sanatçı tasvirleri gözlenemeyen yüzeyleri, atmosferleri ve sahneleri fiziksel kısıtlarla hayal edebilir. Bilimsel görselleştirme ise ölçüm veya model verisini görünür forma dönüştürür.",unknown:"Bir tasvirde hangi ayrıntının veri, hangisinin estetik karar olduğunu izleyici çoğu zaman ayırt edemez.",take:"Her görseli açıkça 'gözlem', 'veri görselleştirmesi', 'simülasyon' veya 'sanatçı tasviri' diye etiketle."},
"33":{lead:"Evren sessiz değildir; ama duyduğumuz çoğu 'uzay sesi' doğrudan havadaki ses dalgası değildir.",know:"Radyo, X-ışını veya başka veri dizileri insan işitme aralığına eşlenerek sonifikasyon üretilebilir. Bu, verideki örüntüleri farklı bir duyuyla keşfetmenin yoludur.",unknown:"Sonifikasyonun hangi eşlemelerinin farklı veri türleri için en sezgisel olduğunu tek bir kuralla belirleyemeyiz.",take:"'NASA'nın kaydettiği ses' demeden önce bunun mikrofon kaydı mı, plazma/radyo ölçümü mü, yoksa veri sonifikasyonu mu olduğunu söyle."},
"34":{lead:"Kamuoyu çoğu zaman keşfin kendisini değil, keşfin başlığını görür.",know:"Basın açıklaması, haber, sosyal medya ve özgün makale aynı belirsizlik düzeyini taşımayabilir. 'Potansiyel', 'aday' ve 'uyumlu' gibi bilimsel kelimeler başlıkta kaybolabilir.",unknown:"Bir iddianın hangi medya zincirinde ne kadar bozulacağını önceden ölçmek zordur.",take:"Sansasyonel başlığı tersine izle: haber → kurum açıklaması → makale → veri/yöntem."},
"36":{lead:"Astrobiyolojide en tehlikeli cümlelerden biri 'başka açıklama yok, demek ki yaşam' cümlesidir.",know:"Biyoişaret değerlendirmesi biyolojik üretimi destekleyen kanıt kadar abiyotik üretim, kontaminasyon, ölçüm hatası ve veri işleme alternatiflerini de sınar.",unknown:"Henüz bilmediğimiz kimya ve jeoloji, bugün düşünmediğimiz alternatifler üretebilir.",take:"Olağanüstü iddiayı güçlendiren şey heyecan değil; bağımsız ölçümler ve rakip hipotezlerin sistematik olarak elenmesidir.",sources:[["NASA Life Detection Knowledge Base","https://science.nasa.gov/astrobiology/researchers/life-detection-resources/ldkb/"]]},
"38":{lead:"Uzay fotoğrafı dediğimiz şey çoğu zaman sensör verisinin bilimsel ve estetik kararlarla görünür hâle getirilmiş biçimidir.",know:"Dedektörler insan gözünden farklı dalga boylarını ve yoğunlukları ölçebilir; kalibrasyon, filtre birleştirme ve renk eşleme gerekir.",unknown:"İşleme adımları açıklanmadığında izleyici 'gerçek renk' ile temsilî rengi ayırt edemeyebilir.",take:"Bir görüntünün değerini azaltmadan nasıl üretildiğini anlat; işlenmiş olmak 'sahte' olmak değildir."},
"39":{lead:"Sanatçı tasviri, göremediğimiz şeyi hayal eder; iyi olduğunda bunu fiziksel kısıtlarla yapar.",know:"Ötegezegen yüzeylerinin çoğunu doğrudan görmüyoruz. Boyut, yörünge, yıldız ve bazen atmosfer hakkında ölçümlerimiz varken yüzey ayrıntıları genellikle çıkarımdır.",unknown:"Bulut, okyanus, kıta, bitki rengi gibi ayrıntılar çoğu dünya için bilinmez.",take:"Tasviri kanıt diye sunma; tasvirin hangi ölçümlere dayandığını ve hangi kısmının hayal olduğunu söyle."},
"40":{lead:"Grafik, evreni sadeleştirir; sadeleştirdiği için güçlü, sakladığı için tehlikelidir.",know:"Logaritmik eksen, hata çubuğu, posterior dağılımı ve model eğrisi farklı soruları cevaplar. Görsel ölçek seçimleri algıyı ciddi biçimde değiştirir.",unknown:"Kamu sunumunda hangi teknik ayrıntının gerekli olduğu dinleyiciye göre değişir.",take:"Grafiğe bakmadan önce eksenleri, birimleri, belirsizliği ve verinin mi modelin mi çizildiğini söyle."},
"41":{lead:"Animasyon, milyarlarca yılı veya görünmeyen fiziksel süreçleri birkaç dakikada anlatabilir.",know:"Yörünge dinamiği, atmosfer dolaşımı, gezegen oluşumu ve görev geometrisi simülasyonlarla görselleştirilebilir.",unknown:"Gerçek zaman, gerçek ölçek ve model varsayımları belirtilmezse animasyon sezgiyi yanıltabilir.",take:"Animasyonda üç etiketi görünür kıl: zaman ölçeği, uzamsal ölçek, model/gözlem statüsü."},
"42":{lead:"Sesli anlatı, astrobiyolojiyi sonuç listesinden bilim insanlarının nasıl düşündüğü hikâyesine dönüştürebilir.",know:"Uzun söyleşi formatı yöntem, belirsizlik ve kişisel araştırma sürecine alan açar; kısa haber formatında kaybolan nüansları koruyabilir.",unknown:"Uzman söyleşisi de tek başına bilimsel konsensüs değildir.",take:"Podcast'i fikir ve anlatı kaynağı olarak kullan; kritik bilimsel iddiayı yine makale/veriyle doğrula."},
"43":{lead:"İnteraktif araç, dinleyiciyi pasif izleyiciden modelle oynayan katılımcıya dönüştürür.",know:"Yörünge, gezegen ölçeği, transit geometrisi ve yıldız sistemi mimarisi etkileşimli görselleştirmelerle daha sezgisel öğrenilebilir.",unknown:"Basitleştirilmiş arayüzün hangi fiziksel ayrıntıları gizlediği her zaman açık değildir.",take:"Etkileşimi 'oyuncak' değil deney olarak kur: bir parametreyi değiştir, tahmin yaptır, sonucu gözle."},
"44":{lead:"İyi alıntı, otorite süsü değil düşünceyi tarihsel bağlama yerleştiren bir araçtır.",know:"Sagan, Drake veya başka bir bilim insanına atfedilen sözlerin internette yanlış veya bağlamsız dolaşması yaygındır.",unknown:"Kaynağı bulunamayan popüler bir sözün gerçekten söylenip söylenmediğini güvenle bilemeyiz.",take:"Slayta alıntı koymadan önce birincil konuşma, kitap, makale veya güvenilir arşiv kaynağını bul."},
"45":{lead:"Çoğul dünyalar fikri modern astrobiyolojiden binlerce yıl önce felsefi bir olasılıktı.",know:"Antik atomculuk, erken modern çoğul dünyalar tartışmaları ve teleskopik astronomi, Dünya'nın kozmik statüsünü adım adım değiştirdi.",unknown:"Tarihsel metinleri bugünkü 'ötegezegen' ve 'yaşam' kavramlarıyla birebir okumak anakronizm yaratabilir.",take:"Tarihsel fikri kendi döneminin kavramlarıyla anlat; sonra modern soruyla bağlantısını kur."},
"48":{lead:"Halka açık konuşmanın amacı 49 bilgiyi aktarmak değil, dinleyiciyi tek bir büyük sorunun içinde ilerletmektir.",know:"Güçlü anlatı soru → kanıt → komplikasyon → yeni soru ritmiyle ilerler. Görsel ve kültürel malzeme bilimsel omurgaya hizmet ettiğinde hatırlanabilirliği artırır.",unknown:"Her kitle için aynı teknik derinlik ve tempo çalışmaz.",take:"Her slayt için sor: Bu, hikâyeyi ilerletiyor mu? İlerletmiyorsa ne kadar ilginç olursa olsun çıkar."},

"28":{lead:"Evrende yaşam fikri teleskoptan eskidir; fakat onu sınayabilir hâle gelmemiz yenidir.",know:"Çoğul dünyalar düşüncesi antik atomculardan erken modern astronomiye, Mars tartışmalarından radyo SETI'ye ve ötegezegenlere kadar sürekli biçim değiştirdi.",unknown:"Bugünün hangi güçlü varsayımlarının gelecekte Mars kanalları kadar tarihsel görüneceğini bilmiyoruz.",take:"Bilim tarihi yalnız başarı listesi değil; kanıt standardının nasıl değiştiğini gösteren bir laboratuvardır.",sources:[["NASA Astrobiology","https://science.nasa.gov/astrobiology/"]]},
"35":{lead:"UAP 'tanımlanamayan gözlem' demektir; 'dünya dışı araç' demek değildir.",know:"Bir gözlemin açıklanamaması veri yetersizliği, sensör sınırlaması, atmosferik olaylar, insan yapımı nesneler veya başka nedenlerden kaynaklanabilir.",unknown:"Yetersiz verili tekil olaylarda kesin köken çoğu zaman belirlenemez.",take:"Astrobiyolojik kanıt standardı 'başka açıklama bulamadım' değil, dünya dışı hipotezin pozitif ve bağımsız kanıtıdır.",sources:[["NASA Astrobiology","https://science.nasa.gov/astrobiology/"]]},
"37":{lead:"Yanlış alarmlar bilimin utancı değil, kendini düzeltme mekanizmasını görünür kılan örneklerdir.",know:"Mars kanalları, ALH84001 tartışması ve yakın dönem potansiyel biyoişaret tartışmaları; gözlem, yorum ve medya başlığının birbirinden ayrılması gerektiğini gösterir.",unknown:"Gelecekteki ilk gerçek yaşam sinyalinin de başlangıçta ne kadar belirsiz olacağını bilmiyoruz.",take:"Bir iddianın geri çekilmesi bilimin başarısızlığı değil, kanıt eşiğinin çalışması olabilir.",sources:[["NASA Life Detection Resources","https://science.nasa.gov/astrobiology/researchers/life-detection-resources/"]]},
"46":{lead:"Bu kitabın bilimsel omurgası haberlerden değil, izlenebilir birincil literatürden kurulmalıdır.",know:"Hakemli makale de hatasız değildir; fakat yöntem, veri, belirsizlik ve atıf zincirini denetlenebilir kılar. Veri arşivleri yayınlanmış sonuçları yeniden incelemeyi mümkün kılar.",unknown:"Yeni sonuçların hangilerinin zaman içinde dayanacağını yayımlandığı gün bilemeyiz.",take:"Yeni bir iddiada rota: haber → kurum açıklaması → makale → yöntem/veri → bağımsız çalışmalar.",sources:[["NASA Exoplanet Archive","https://exoplanetarchive.ipac.caltech.edu/"],["NASA Life Detection Resources","https://science.nasa.gov/astrobiology/researchers/life-detection-resources/"]]},
"47":{lead:"Derleme makalesi, bir alanın haritasıdır; son sözü değildir.",know:"İyi review'lar terminolojiyi, temel sonuçları, anlaşmazlıkları ve açık problemleri bir araya getirir; ardından kritik iddialar özgün çalışmalara kadar izlenebilir.",unknown:"Hızlı gelişen alanlarda derlemeler bile kısa sürede güncelliğini yitirebilir.",take:"Konuşma hazırlarken review ile yön bul, kritik cümlelerde birincil kaynağa in.",sources:[["NASA Astrobiology","https://science.nasa.gov/astrobiology/"]]},
"49":{lead:"Slayta girecek her materyalin bilimsel statüsü ve kökeni görünür olmalıdır.",know:"Gözlemsel görüntü, veri görselleştirmesi, model çıktısı ve sanatçı tasviri farklı epistemik statülere sahiptir.",unknown:"İzleyici bu ayrımları otomatik olarak bilmez; sunucu açıkça söylemezse görsel otorite yanlış güven yaratabilir.",take:"Her görsel için dört soru: Ne görüyorum? Gerçek veri mi? Nasıl işlendi? Kaynağı/kredisi ne?",sources:[["NASA Astrobiology","https://science.nasa.gov/astrobiology/"]]}
};
const genericDeep = {
 culture:{lead:"Bu bölüm, evrende yaşam fikrinin kültürde nasıl düşünme aracına dönüştüğünü inceler.",know:"Edebiyat, sinema ve sanat; yabancılık, temas, korku ve insan-merkezcilik gibi temaları bilimsel keşiflerden önce ve sonra sürekli yeniden kurmuştur.",unknown:"Kültürel imgelerin gelecekte gerçek bir keşfi nasıl yorumlayacağımızı ne ölçüde yönlendireceğini bilmiyoruz.",take:"Kültürel eserleri bilimsel kanıt olarak değil, insanlığın olası keşfe verdiği zihinsel cevapların arşivi olarak oku."},
 media:{lead:"Bilimsel bir görselin ne tür bir temsil olduğunu bilmek, gördüğümüz şeyi doğru yorumlamanın parçasıdır.",know:"Ham gözlem, işlenmiş görüntü, veri görselleştirmesi, simülasyon ve sanatçı tasviri farklı üretim zincirlerine sahiptir.",unknown:"Bir görselin bağlamı verilmediğinde izleyicinin hangi çıkarımı yapacağını kontrol etmek zordur.",take:"Görselin güzelliği ile kanıt gücünü birbirine karıştırma; etiketle, kaynakla ve nasıl üretildiğini söyle."},
 society:{lead:"Evrende yaşam sorusu laboratuvarın dışına çıktığında toplum, medya, etik ve kimlikle birleşir.",know:"Belirsiz veya sansasyonel iddialar kamu algısında bilimsel güven düzeyinden çok daha kesin görünebilir.",unknown:"Gerçek bir keşfin toplumlar ve kurumlar üzerinde hangi etkileri yaratacağını öngöremeyiz.",take:"Belirsizliği saklamak yerine anlaşılır biçimde göstermek güvenilir bilim iletişiminin parçasıdır."},
 history:{lead:"Geçmiş, bugün kullandığımız kanıt standartlarının neden gerekli olduğunu gösterir.",know:"Astronomi tarihi güçlü fikirlerin yeni gözlemlerle düzeltilmesi, terk edilmesi veya yeniden kurulmasıyla ilerlemiştir.",unknown:"Bugünkü hangi varsayımların gelecekte değişeceğini bilmiyoruz.",take:"Tarihsel örneği anekdot olarak değil, yöntem ve kanıt dersi olarak kullan."},
 research:{lead:"Bu bölüm, güvenilir bilgiyi bulma, değerlendirme ve halka aktarma araçlarını toplar.",know:"Birincil literatür, veri arşivleri, derlemeler ve kurumsal kaynaklar farklı amaçlara hizmet eder.",unknown:"En yeni iddianın kalıcı olup olmayacağını ilk anda bilmek mümkün değildir.",take:"Kaynağın türünü, tarihini, kanıt seviyesini ve bağımsız doğrulamasını görünür kıl."}
};


const visualCatalog = {
"01":{url:"https://commons.wikimedia.org/wiki/Special:Redirect/file/Animal_cell_structure_en.svg",type:"BİLİMSEL ŞEMA",credit:"LadyofHats / Wikimedia Commons",source:"https://commons.wikimedia.org/wiki/File:Animal_cell_structure_en.svg"},
"02":{url:"https://commons.wikimedia.org/wiki/Special:Redirect/file/Miller-Urey_experiment-en.svg",type:"DENEY ŞEMASI",credit:"Wikimedia Commons",source:"https://commons.wikimedia.org/wiki/File:Miller-Urey_experiment-en.svg"},
"03":{url:"https://images-assets.nasa.gov/image/PIA18033/PIA18033~orig.jpg",type:"GÖZLEM / DÜNYA",credit:"NASA",source:"https://images.nasa.gov/"},
"04":{url:"https://commons.wikimedia.org/wiki/Special:Redirect/file/Phylogenetic_tree.svg",type:"BİLİMSEL ŞEMA",credit:"Wikimedia Commons",source:"https://commons.wikimedia.org/wiki/File:Phylogenetic_tree.svg"},
"05":{url:"https://commons.wikimedia.org/wiki/Special:Redirect/file/Hypsibiusdujardini.jpg",type:"MİKROGRAF",credit:"Wikimedia Commons",source:"https://commons.wikimedia.org/wiki/File:Hypsibiusdujardini.jpg"},
"06":{url:"https://images-assets.nasa.gov/image/PIA18033/PIA18033~orig.jpg",type:"GÖZLEM / DÜNYA",credit:"NASA",source:"https://images.nasa.gov/"},
"07":{url:"https://images-assets.nasa.gov/image/PIA24430/PIA24430~orig.jpg",type:"GERÇEK GÖRÜNTÜ",credit:"NASA/JPL-Caltech",source:"https://images.nasa.gov/details-PIA24430"},
"08":{url:"https://images-assets.nasa.gov/image/PIA19048/PIA19048~orig.jpg",type:"GERÇEK GÖRÜNTÜ",credit:"NASA/JPL-Caltech/SETI Institute",source:"https://images.nasa.gov/details-PIA19048"},
"09":{url:"https://images-assets.nasa.gov/image/PIA07758/PIA07758~orig.jpg",type:"GERÇEK GÖRÜNTÜ",credit:"NASA/JPL/Space Science Institute",source:"https://images.nasa.gov/details-PIA07758"},
"10":{url:"https://images-assets.nasa.gov/image/PIA06230/PIA06230~orig.jpg",type:"GERÇEK GÖRÜNTÜ",credit:"NASA/JPL/Space Science Institute",source:"https://images.nasa.gov/details-PIA06230"},
"11":{url:"https://images-assets.nasa.gov/image/PIA07758/PIA07758~orig.jpg",type:"GERÇEK GÖRÜNTÜ",credit:"NASA/JPL/Space Science Institute",source:"https://images.nasa.gov/details-PIA07758"},
"12":{url:"https://science.nasa.gov/wp-content/uploads/2023/09/exoplanet_types-1.jpg",type:"BİLİMSEL İLLÜSTRASYON",credit:"NASA/JPL-Caltech",source:"https://science.nasa.gov/exoplanets/"},
"13":{url:"https://science.nasa.gov/wp-content/uploads/2023/09/exoplanet_types-1.jpg",type:"BİLİMSEL İLLÜSTRASYON",credit:"NASA/JPL-Caltech",source:"https://science.nasa.gov/exoplanets/"},
"14":{url:"https://science.nasa.gov/wp-content/uploads/2023/09/exoplanet_types-1.jpg",type:"BİLİMSEL İLLÜSTRASYON",credit:"NASA/JPL-Caltech",source:"https://science.nasa.gov/exoplanets/"},
"15":{url:"https://science.nasa.gov/wp-content/uploads/2023/09/exoplanet_types-1.jpg",type:"BİLİMSEL İLLÜSTRASYON",credit:"NASA/JPL-Caltech",source:"https://science.nasa.gov/exoplanets/"},
"16":{url:"https://images-assets.nasa.gov/image/PIA07758/PIA07758~orig.jpg",type:"GÖZLEMSEL BAĞLAM",credit:"NASA/JPL/Space Science Institute",source:"https://images.nasa.gov/details-PIA07758"},
"17":{url:"https://commons.wikimedia.org/wiki/Special:Redirect/file/Green_Bank_Telescope.jpg",type:"GERÇEK GÖRÜNTÜ",credit:"NRAO / Wikimedia Commons",source:"https://commons.wikimedia.org/wiki/File:Green_Bank_Telescope.jpg"},
"18":{url:"https://commons.wikimedia.org/wiki/Special:Redirect/file/Green_Bank_Telescope.jpg",type:"GERÇEK GÖRÜNTÜ",credit:"NRAO / Wikimedia Commons",source:"https://commons.wikimedia.org/wiki/File:Green_Bank_Telescope.jpg"},
"19":{url:"https://commons.wikimedia.org/wiki/Special:Redirect/file/Milky_Way_Arch.jpg",type:"GERÇEK GÖKYÜZÜ",credit:"Wikimedia Commons",source:"https://commons.wikimedia.org/wiki/File:Milky_Way_Arch.jpg"},
"20":{url:"https://commons.wikimedia.org/wiki/Special:Redirect/file/Frank_Drake_2012.jpg",type:"TARİHSEL FOTOĞRAF",credit:"Wikimedia Commons",source:"https://commons.wikimedia.org/wiki/File:Frank_Drake_2012.jpg"},
"21":{url:"https://commons.wikimedia.org/wiki/Special:Redirect/file/Octopus2.jpg",type:"BİYOLOJİK ÖRNEK",credit:"Wikimedia Commons",source:"https://commons.wikimedia.org/wiki/File:Octopus2.jpg"},
"22":{url:"https://commons.wikimedia.org/wiki/Special:Redirect/file/Arecibo_Observatory_Aerial_View.jpg",type:"GERÇEK GÖRÜNTÜ",credit:"Wikimedia Commons",source:"https://commons.wikimedia.org/wiki/File:Arecibo_Observatory_Aerial_View.jpg"},
"23":{url:"https://images-assets.nasa.gov/image/PIA24430/PIA24430~orig.jpg",type:"GÖREV GÖRÜNTÜSÜ",credit:"NASA/JPL-Caltech",source:"https://images.nasa.gov/details-PIA24430"},
"24":{url:"https://commons.wikimedia.org/wiki/Special:Redirect/file/Earth_Western_Hemisphere.jpg",type:"GERÇEK GÖRÜNTÜ",credit:"NASA / Wikimedia Commons",source:"https://commons.wikimedia.org/wiki/File:Earth_Western_Hemisphere.jpg"},
"25":{url:"https://commons.wikimedia.org/wiki/Special:Redirect/file/Earthrise_-_Apollo_8.jpg",type:"TARİHSEL GÖZLEM",credit:"NASA",source:"https://commons.wikimedia.org/wiki/File:Earthrise_-_Apollo_8.jpg"},
"26":{url:"https://commons.wikimedia.org/wiki/Special:Redirect/file/Flammarion_engraving.jpg",type:"TARİHSEL İLLÜSTRASYON",credit:"Wikimedia Commons",source:"https://commons.wikimedia.org/wiki/File:Flammarion_engraving.jpg"},
"27":{url:"https://commons.wikimedia.org/wiki/Special:Redirect/file/Voyager_Golden_Record.jpg",type:"TARİHSEL NESNE",credit:"NASA/JPL",source:"https://commons.wikimedia.org/wiki/File:Voyager_Golden_Record.jpg"},
"28":{url:"https://commons.wikimedia.org/wiki/Special:Redirect/file/Lowell_Mars_channels.jpg",type:"TARİHSEL BELGE",credit:"Public domain / Wikimedia Commons",source:"https://commons.wikimedia.org/wiki/File:Lowell_Mars_channels.jpg"},
"29":{url:"https://commons.wikimedia.org/wiki/Special:Redirect/file/Somnium,_seu_opus_posthumum_de_astronomia_lunari.jpg",type:"TARİHSEL METİN",credit:"Public domain / Wikimedia Commons",source:"https://commons.wikimedia.org/"},
"30":{url:"https://commons.wikimedia.org/wiki/Special:Redirect/file/Amazing_Stories_v01n01.jpg",type:"TARİHSEL KAPAK",credit:"Public domain / Wikimedia Commons",source:"https://commons.wikimedia.org/wiki/File:Amazing_Stories_v01n01.jpg"},
"31":{url:"https://commons.wikimedia.org/wiki/Special:Redirect/file/War-of-the-worlds-tripod.jpg",type:"KÜLTÜREL İLLÜSTRASYON",credit:"Wikimedia Commons",source:"https://commons.wikimedia.org/"},
"32":{url:"https://astrobiology.nasa.gov/uploads/filer_public_thumbnails/filer_public/8d/35/8d35e418-5f87-4b0a-bbab-6dd0dc5df6ce/europa_clipper.jpg__1600x900_q85_crop_subsampling-2.jpg",type:"BİLİMSEL SANAT",credit:"NASA Astrobiology / Aaron Gronstal",source:"https://astrobiology.nasa.gov/resources/backgrounds/"},
"33":{url:"https://commons.wikimedia.org/wiki/Special:Redirect/file/Pulsar_schematic.svg",type:"VERİ / ŞEMA",credit:"Wikimedia Commons",source:"https://commons.wikimedia.org/"},
"34":{url:"https://commons.wikimedia.org/wiki/Special:Redirect/file/Newspaper_Rock_State_Historical_Monument.jpg",type:"KÜLTÜREL BAĞLAM",credit:"Wikimedia Commons",source:"https://commons.wikimedia.org/"},
"35":{url:"https://commons.wikimedia.org/wiki/Special:Redirect/file/Unidentified_flying_object.jpg",type:"TARİHSEL FOTOĞRAF",credit:"Wikimedia Commons",source:"https://commons.wikimedia.org/"},
"36":{url:"https://commons.wikimedia.org/wiki/Special:Redirect/file/Scientific_method.svg",type:"BİLİMSEL ŞEMA",credit:"Wikimedia Commons",source:"https://commons.wikimedia.org/wiki/File:Scientific_method.svg"},
"37":{url:"https://commons.wikimedia.org/wiki/Special:Redirect/file/ALH84001.jpg",type:"GERÇEK NUMUNE",credit:"NASA",source:"https://commons.wikimedia.org/wiki/File:ALH84001.jpg"},
"38":{url:"https://images-assets.nasa.gov/image/PIA07758/PIA07758~orig.jpg",type:"GERÇEK GÖRÜNTÜ",credit:"NASA/JPL/Space Science Institute",source:"https://images.nasa.gov/details-PIA07758"},
"39":{url:"https://science.nasa.gov/wp-content/uploads/2023/09/exoplanet_types-1.jpg",type:"SANATÇI TASVİRİ",credit:"NASA/JPL-Caltech",source:"https://science.nasa.gov/exoplanets/"},
"40":{url:"https://commons.wikimedia.org/wiki/Special:Redirect/file/HRDiagram.png",type:"VERİ GÖRSELLEŞTİRME",credit:"Wikimedia Commons",source:"https://commons.wikimedia.org/"},
"41":{url:"https://images-assets.nasa.gov/image/PIA24430/PIA24430~orig.jpg",type:"GÖREV GÖRÜNTÜSÜ",credit:"NASA/JPL-Caltech",source:"https://images.nasa.gov/details-PIA24430"},
"42":{url:"https://commons.wikimedia.org/wiki/Special:Redirect/file/Radio_telescope_at_Green_Bank.jpg",type:"GERÇEK GÖRÜNTÜ",credit:"Wikimedia Commons",source:"https://commons.wikimedia.org/"},
"43":{url:"https://commons.wikimedia.org/wiki/Special:Redirect/file/Kepler_orbit.svg",type:"BİLİMSEL ANİMASYON BAĞLAMI",credit:"Wikimedia Commons",source:"https://commons.wikimedia.org/"},
"44":{url:"https://commons.wikimedia.org/wiki/Special:Redirect/file/Carl_Sagan_Planetary_Society.JPG",type:"TARİHSEL FOTOĞRAF",credit:"Wikimedia Commons",source:"https://commons.wikimedia.org/"},
"45":{url:"https://commons.wikimedia.org/wiki/Special:Redirect/file/De_rerum_natura_1570.jpg",type:"BİRİNCİL TARİHSEL KAYNAK",credit:"Public domain / Wikimedia Commons",source:"https://commons.wikimedia.org/"},
"46":{url:"https://commons.wikimedia.org/wiki/Special:Redirect/file/Scientific_journal.jpg",type:"ARAŞTIRMA BAĞLAMI",credit:"Wikimedia Commons",source:"https://commons.wikimedia.org/"},
"47":{url:"https://commons.wikimedia.org/wiki/Special:Redirect/file/Bookshelf.jpg",type:"ARAŞTIRMA BAĞLAMI",credit:"Wikimedia Commons",source:"https://commons.wikimedia.org/"},
"48":{url:"https://commons.wikimedia.org/wiki/Special:Redirect/file/Lecture_hall.jpg",type:"KAMU İLETİŞİMİ",credit:"Wikimedia Commons",source:"https://commons.wikimedia.org/"},
"49":{url:"https://commons.wikimedia.org/wiki/Special:Redirect/file/Presentation.svg",type:"SUNUM ŞEMASI",credit:"Wikimedia Commons",source:"https://commons.wikimedia.org/"}
};
const chapterImages = Object.fromEntries(Object.entries(visualCatalog).map(([id,v])=>[id,v.url]));

const byId = Object.fromEntries(chapters.map(c => [c.id,c]));
const categoryLabel = {
 life:"Yaşam", worlds:"Dünyalar", signals:"İşaretler", intelligence:"Zekâ",
 society:"Toplum", history:"Tarih", culture:"Kültür", media:"Medya", research:"Araştırma"
};

const categoryMeta = {
  life:{tone:"cyan",icon:"🧬"},
  worlds:{tone:"blue",icon:"🪐"},
  signals:{tone:"green",icon:"〽"},
  intelligence:{tone:"violet",icon:"◉"},
  society:{tone:"rose",icon:"◎"},
  history:{tone:"amber",icon:"⌛"},
  culture:{tone:"magenta",icon:"✦"},
  media:{tone:"teal",icon:"◫"},
  research:{tone:"gold",icon:"⌁"}
};

const topicTags = {
"01":["tanım","metabolizma"],"02":["prebiyotik kimya","abiogenez"],"03":["erken Dünya","jeokimya"],
"04":["doğal seçilim","yakınsaklık"],"05":["uç yaşam","sınırlar"],"06":["sıvı su","enerji"],
"07":["Mars","eski göller"],"08":["Europa","yeraltı okyanusu"],"09":["Enceladus","plümler"],
"10":["Titan","organik kimya"],"11":["buzlu uydular","gelgit ısınması"],"12":["ötegezegen","gezegen çeşitliliği"],
"13":["spektroskopi","atmosfer"],"14":["biyoişaret","bağlam"],"15":["abiyotik süreç","yanlış pozitif"],
"16":["kanıt standardı","doğrulama"],"17":["SETI","radyo"],"18":["teknosignatür","teknoloji"],
"19":["Büyük Sessizlik","varsayımlar"],"20":["Drake","belirsizlik"],"21":["zekâ","biliş"],
"22":["temas","iletişim"],"23":["kontaminasyon","gezegensel koruma"],"24":["etik","yönetişim"],
"25":["felsefe","yaşam tanımı"],"26":["din","yorum"],"27":["antropoloji","insan-merkezcilik"],
"28":["bilim tarihi","kanıt"],"29":["edebiyat","temas"],"30":["bilimkurgu","düşünce deneyi"],
"31":["sinema","kültür"],"32":["sanat","temsil"],"33":["sonifikasyon","veri"],
"34":["kamu algısı","medya"],"35":["UAP","kanıt"],"36":["sözdebilim","yöntem"],
"37":["yanlış alarm","öz-düzeltme"],"38":["görüntü","işleme"],"39":["artist impression","çıkarım"],
"40":["grafik","belirsizlik"],"41":["video","simülasyon"],"42":["podcast","söyleşi"],
"43":["animasyon","model"],"44":["alıntı","kaynak doğrulama"],"45":["birincil kaynak","tarih"],
"46":["makale","veri"],"47":["review","sentez"],"48":["konuşma","anlatı"],"49":["slayt","kredi"]
};

const grid = document.getElementById("mapGrid");
const toc = document.getElementById("toc");
const view = document.getElementById("chapterView");
const search = document.getElementById("search");
const filters = document.getElementById("filters");
let activeCategory = "all";

const fallbackImage = "https://images-assets.nasa.gov/image/PIA18033/PIA18033~orig.jpg";

function cardImageError(img){
  img.onerror=null;
  img.src=fallbackImage;
  img.closest(".card")?.classList.add("image-fallback");
}

function filterChapters(){
  const q=(search?.value || "").trim().toLocaleLowerCase("tr");
  return chapters.filter(c => {
    const categoryOK = activeCategory==="all" || c.category===activeCategory;
    const text=(c.title+" "+c.body+" "+(topicTags[c.id]||[]).join(" ")).toLocaleLowerCase("tr");
    return categoryOK && (!q || text.includes(q));
  });
}

function renderFilters(){
  if(!filters) return;
  const items=[["all","Tümü"],...Object.entries(categoryLabel)];
  filters.innerHTML=items.map(([id,label]) =>
    `<button class="filter-pill ${activeCategory===id?"active":""}" data-category="${id}">${label}</button>`
  ).join("");
  filters.querySelectorAll("button").forEach(btn=>{
    btn.addEventListener("click",()=>{
      activeCategory=btn.dataset.category;
      renderFilters();
      renderCards(filterChapters());
    });
  });
}

function renderCards(list=chapters){
  if(!grid) return;
  if(!list.length){
    grid.innerHTML=`<div class="no-results"><strong>Sonuç bulunamadı.</strong><span>Arama sözcüğünü veya kategori filtresini değiştir.</span></div>`;
    return;
  }
  grid.innerHTML = list.map(c => {
    const meta = categoryMeta[c.category] || {tone:"blue",icon:"•"};
    const visual = visualCatalog[c.id] || visualCatalog["12"];
    const tags = (topicTags[c.id] || []).map(t => `<span>${t}</span>`).join("");
    return `
    <a class="card tone-${meta.tone}" href="#chapter-${c.id}">
      <img class="card-image" src="${visual.url}" alt="" loading="lazy" referrerpolicy="no-referrer">
      <div class="card-overlay" aria-hidden="true"></div>
      <div class="visual-type">${visual.type}</div>
      <div class="card-content">
        <div class="card-head">
          <div class="num"><b>${c.id}</b><span>${categoryLabel[c.category]}</span></div>
          <div class="card-icon" aria-hidden="true">${meta.icon}</div>
        </div>
        <h3>${c.title}</h3>
        <p>${c.body}</p>
        <div class="tagrow">${tags}</div>
        <div class="card-arrow" aria-hidden="true">→</div>
      </div>
    </a>`;
  }).join("");

  grid.querySelectorAll(".card-image").forEach(img=>img.addEventListener("error",()=>cardImageError(img),{once:true}));
  requestAnimationFrame(()=>grid.querySelectorAll(".card").forEach((el,i)=>setTimeout(()=>el.classList.add("in"),Math.min(i*18,240))));
}

function renderToc(){
  if(!toc) return;
  toc.innerHTML = `
    <div class="toc-title">49 bölüm</div>
    ${chapters.map(c => `<a href="#chapter-${c.id}" data-id="${c.id}"><span>${c.id}</span>${c.title}</a>`).join("")}
  `;
}

function renderOverview(){
  if(!view) return;
  view.innerHTML=`
    <div class="reader-overview">
      <div class="eyebrow">CANLI KİTAP</div>
      <h2>Bir bölüm seç ve derine in.</h2>
      <p>Her bölümde kısa anlatının yanında <strong>ne bildiğimiz</strong>, <strong>ne bilmediğimiz</strong>, kanıtın sınırı, görselin türü ve doğrudan kaynak bağlantıları birlikte gösterilir.</p>
      <div class="overview-actions">
        <a class="button primary" href="#chapter-01">01 · Yaşam Nedir?</a>
        <a class="button" href="#chapter-14">14 · Biyoişaretler</a>
        <a class="button" href="#chapter-37">37 · Yanlış Alarmlar</a>
      </div>
    </div>`;
}

function renderChapter(id){
  const c = byId[id]; if(!c || !view) return;
  const d = chapterDeep[c.id] || genericDeep[c.category] || {
    lead:c.body, know:c.body,
    unknown:"Bu başlıkta belirsizlikleri kaynaklarla birlikte görünür kılmak gerekir.",
    take:"İddiayı kanıt seviyesinden daha güçlü ifade etme."
  };
  const visual=visualCatalog[c.id] || visualCatalog["12"];
  const sourceLinks = (d.sources || []).map(s => `<a href="${s[1]}" target="_blank" rel="noopener"><span>${s[0]}</span><b>↗</b></a>`).join("");
  const index=chapters.findIndex(x=>x.id===id);
  const prev=index>0?chapters[index-1]:null;
  const next=index<chapters.length-1?chapters[index+1]:null;

  view.innerHTML = `
    <div class="chapter-kicker"><span>BÖLÜM ${c.id}</span><span>${categoryLabel[c.category]}</span></div>
    <h2>${c.title}</h2>
    <p class="chapter-lead">${d.lead}</p>
    <figure class="chapter-visual">
      <img src="${visual.url}" alt="${c.title} bölümü için görsel" loading="eager" referrerpolicy="no-referrer">
      <figcaption><span><b>${visual.type}</b> · ${visual.credit}</span><a href="${visual.source}" target="_blank" rel="noopener">Kaynak ↗</a></figcaption>
    </figure>
    <div class="chapter-copy"><p>${c.body}</p></div>
    <div class="evidence-grid">
      <section class="known"><span>NE BİLİYORUZ?</span><p>${d.know}</p></section>
      <section class="unknown"><span>NE BİLMİYORUZ?</span><p>${d.unknown}</p></section>
    </div>
    <div class="takeaway"><span>AKILDA KALSIN</span><p>${d.take}</p></div>
    ${sourceLinks ? `<div class="chapter-sources"><span>SEÇİLMİŞ KAYNAKLAR</span><div>${sourceLinks}</div></div>` : `<div class="source-pending">Bu bölümün ayrıntılı bibliyografyası genişletiliyor.</div>`}
    <div class="crosslinks">
      <div class="eyebrow">BURADAN DEVAM ET</div>
      <div class="chips">${c.related.map(r => `<a class="chip" href="#chapter-${r}">${r} · ${byId[r].title}</a>`).join("")}</div>
    </div>
    <nav class="chapter-nav">
      ${prev?`<a href="#chapter-${prev.id}"><small>← Önceki</small><strong>${prev.id} · ${prev.title}</strong></a>`:"<span></span>"}
      ${next?`<a class="next" href="#chapter-${next.id}"><small>Sonraki →</small><strong>${next.id} · ${next.title}</strong></a>`:""}
    </nav>
  `;
  const img=view.querySelector(".chapter-visual img");
  if(img) img.addEventListener("error",()=>{img.onerror=null;img.src=fallbackImage;},{once:true});
  document.querySelectorAll(".toc a").forEach(a=>a.classList.toggle("active",a.dataset.id===id));
  setTimeout(()=>document.getElementById("reader")?.scrollIntoView({behavior:"smooth",block:"start"}),20);
}

function route(){
  const m = location.hash.match(/^#chapter-(\d{2})$/);
  if(m) renderChapter(m[1]);
  else if(!view?.querySelector(".reader-overview")) renderOverview();
}

search?.addEventListener("input",()=>renderCards(filterChapters()));

document.getElementById("themeBtn")?.addEventListener("click",()=>{
  document.body.classList.toggle("light");
  localStorage.setItem("life-theme",document.body.classList.contains("light")?"light":"dark");
});
if(localStorage.getItem("life-theme")==="light") document.body.classList.add("light");

document.getElementById("year").textContent = new Date().getFullYear();
window.addEventListener("hashchange",route);

renderFilters();
renderCards();
renderToc();
route();
