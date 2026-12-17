(()=>{'use strict';
const $=s=>document.querySelector(s),qsa=s=>[...document.querySelectorAll(s)];
const uiIcon=(name)=>{const paths={
 edit:'<path d="m14.5 5.5 4 4M4 20l4.2-.9L19 8.3a2.1 2.1 0 0 0-3-3L5.2 16.1 4 20Z"/>',
 photo:'<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="8.5" cy="9" r="1.5"/><path d="m4 17 5-5 3 3 3-4 5 6"/>',
 cover:'<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="m4 16 5-5 3 3 3-4 5 6"/>',
 account:'<circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/>',
 theme:'<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17Z"/>',
 language:'<path d="M4 6h10M9 4v2c0 5-2 8-5 10M6 10c1 2 3 4 6 5M15 20l3.5-9 3.5 9M16.2 17h4.6"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>',moon:'<path d="M20.5 14A8.5 8.5 0 0 1 10 3.5 8.5 8.5 0 1 0 20.5 14Z"/>',
 privacy:'<path d="M12 3 19 6v5c0 4.5-3 7.8-7 10-4-2.2-7-5.5-7-10V6l7-3Z"/><path d="m9 12 2 2 4-4"/>',
 notifications:'<path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7h.01"/>',
 report:'<path d="M5 21V4m0 1h13l-2.5 4L18 13H5"/>',
 delete:'<path d="M4 7h16M10 11v6m4-6v6M6 7l1 14h10l1-14M9 7V4h6v3"/>',
 crown:'<path d="m2.5 7 5.2 4 4.3-7 4.3 7 5.2-4-1.5 11H4L2.5 7Z"/><path d="M4 18h16"/>'
};return '<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">'+(paths[name]||paths.info)+'</svg>'};
/* Hide the fixed dock while the iOS keyboard shrinks the visual viewport. */
function syncKeyboardNavigation(){const vv=window.visualViewport;const keyboardOpen=!!vv&&(window.innerHeight-vv.height)>120;document.documentElement.classList.toggle('keyboard-visible',keyboardOpen)}
if(window.visualViewport){window.visualViewport.addEventListener('resize',syncKeyboardNavigation,{passive:true});window.visualViewport.addEventListener('scroll',syncKeyboardNavigation,{passive:true})}window.addEventListener('resize',syncKeyboardNavigation,{passive:true});syncKeyboardNavigation();
const tg=window.Telegram?.WebApp;let reelFullscreenRequested=false,telegramFullscreenAttempted=false;
function lockTelegramVerticalCloseSwipe(){try{if(tg&&typeof tg.disableVerticalSwipes==='function')tg.disableVerticalSwipes()}catch{}}
function ensureTelegramExpanded(){try{if(!tg)return;lockTelegramVerticalCloseSwipe();if(!tg.isExpanded)tg.expand?.()}catch(error){console.warn('1WORLD Telegram expand:',error)}}
function requestTelegramFullscreenOnLaunch(){if(!tg||telegramFullscreenAttempted)return;telegramFullscreenAttempted=true;lockTelegramVerticalCloseSwipe();try{if(tg.isVersionAtLeast?.('8.0')&&typeof tg.requestFullscreen==='function'){if(!tg.isFullscreen)tg.requestFullscreen()}else ensureTelegramExpanded()}catch(error){console.warn('1WORLD Telegram fullscreen request:',error);ensureTelegramExpanded()}}
function syncTelegramViewport(){lockTelegramVerticalCloseSwipe();document.documentElement.classList.toggle('telegram-fullscreen',!!tg?.isFullscreen);document.documentElement.classList.toggle('telegram-expanded',!!tg?.isExpanded||!!tg?.isFullscreen);const h=Number(tg?.viewportStableHeight||tg?.viewportHeight||window.visualViewport?.height||window.innerHeight);if(h>0)document.documentElement.style.setProperty('--oneworld-viewport-height',h+'px');const safe=tg?.safeAreaInset||{},content=tg?.contentSafeAreaInset||{};const top=(Number(safe.top)||0)+(Number(content.top)||0);const bottom=(Number(safe.bottom)||0)+(Number(content.bottom)||0);document.documentElement.style.setProperty('--oneworld-content-safe-top',top+'px');document.documentElement.style.setProperty('--oneworld-content-safe-bottom',bottom+'px')}
function enterReelFullscreen(){lockTelegramVerticalCloseSwipe();try{if(tg?.isVersionAtLeast?.('8.0')&&typeof tg.requestFullscreen==='function'&&!tg.isFullscreen){tg.requestFullscreen();reelFullscreenRequested=true}else tg?.expand?.()}catch{try{tg?.expand?.()}catch{}}}
function exitReelFullscreen(){try{if(reelFullscreenRequested&&tg?.isFullscreen&&typeof tg.exitFullscreen==='function')tg.exitFullscreen()}catch{}reelFullscreenRequested=false}
try{tg?.ready();lockTelegramVerticalCloseSwipe();tg?.setHeaderColor?.('#101518');tg?.setBackgroundColor?.('#101518');syncTelegramViewport();tg?.onEvent?.('viewportChanged',syncTelegramViewport);tg?.onEvent?.('fullscreenChanged',syncTelegramViewport);tg?.onEvent?.('fullscreenFailed',event=>{console.warn('1WORLD Telegram fullscreen unavailable:',event?.error||'unknown');ensureTelegramExpanded();syncTelegramViewport()});tg?.onEvent?.('safeAreaChanged',syncTelegramViewport);tg?.onEvent?.('contentSafeAreaChanged',syncTelegramViewport);tg?.onEvent?.('activated',ensureTelegramExpanded);tg?.requestSafeArea?.();tg?.requestContentSafeArea?.();requestAnimationFrame(()=>{requestTelegramFullscreenOnLaunch();syncTelegramViewport()});window.addEventListener('resize',syncTelegramViewport,{passive:true});window.visualViewport?.addEventListener('resize',syncTelegramViewport,{passive:true});window.addEventListener('pageshow',ensureTelegramExpanded);document.addEventListener('visibilitychange',()=>{if(!document.hidden)ensureTelegramExpanded()});[120,360].forEach(delay=>setTimeout(()=>{ensureTelegramExpanded();syncTelegramViewport()},delay))}catch(error){console.warn('1WORLD Telegram startup:',error)}
const photo=(id)=>'https://images.unsplash.com/'+id+'?auto=format&fit=crop&w=900&q=82';
const creators=[{name:'Maya Kapoor',user:'@mayak',initial:'M',bio:'Design & slow living',photo:'photo-1534528741775-53994a69daeb'},{name:'Arjun Mehta',user:'@arjunm',initial:'A',bio:'Travel photographer',photo:'photo-1500648767791-00dcc994a43e'},{name:'Noor Ali',user:'@noor.a',initial:'N',bio:'Art, culture & stories',photo:'photo-1531123897727-8f129e1688ce'},{name:'Leo Martin',user:'@leom',initial:'L',bio:'Music maker',photo:'photo-1506794778202-cad84cf45f1d'},{name:'Kiara Shah',user:'@kiara.s',initial:'K',bio:'Style & everyday',photo:'photo-1524504388940-b1c1722653e1'}];
let posts=[{id:1,name:'Maya Kapoor',user:'@mayak',initial:'M',photo:creators[0].photo,place:'Mumbai, India',time:'12 min ago',text:'A slower morning, a little sunlight and nowhere else to be. ☀️',image:photo('photo-1490750967868-88aa4486c946'),likes:248,comments:['This feels so peaceful ✨','Love this light.'],liked:false,saved:false},{id:2,name:'Arjun Mehta',user:'@arjunm',initial:'A',photo:creators[1].photo,place:'Jaipur, India',time:'1 hour ago',text:'Found a quiet corner of the city that feels like a different world. 🌿',image:photo('photo-1518005020951-eccb494ad742'),likes:132,comments:['Adding this to my list!'],liked:false,saved:false},{id:3,name:'Noor Ali',user:'@noor.a',initial:'N',photo:creators[2].photo,place:'New Delhi, India',time:'3 hours ago',text:'Somewhere between the clouds and the city. ✨',image:photo('photo-1470770841072-f978cf4d019e'),likes:391,comments:['Beautiful view.','Where is this?'],liked:false,saved:false}];
let chats=[{name:'Maya Kapoor',initial:'M',photo:creators[0].photo,last:'That sunset photo is unreal ✨',time:'2m',unread:true},{name:'Arjun Mehta',initial:'A',photo:creators[1].photo,last:'Are we still on for tomorrow?',time:'18m',unread:true},{name:'Noor Ali',initial:'N',photo:creators[2].photo,last:'Sent you a voice note',time:'1h'},{name:'Design Circle',initial:'D',last:'Kiara: added a new reference',time:'3h'},{name:'Leo Martin',initial:'L',photo:creators[3].photo,last:'Sounds perfect!',time:'1d'}];
let requests=[{name:'Sana Malik',initial:'S',last:'Hey! I loved your recent post.',time:'1h'},{name:'Rohan Verma',initial:'R',last:'Would love to connect.',time:'4h'}];
let following=new Set(),discoverProfiles=[],discoverSearchResults=null,discoverSearchTimer=null,discoverSearchSeq=0,userReels=[],reelSocial={},activeTab='home',feedMode='for-you',inboxMode='primary',profileMode='posts',mediaUrl=null,mediaType='',myName='',myHandle='',myBio='',myPosts=[],liveRooms=[],messages={},cloudConversations=[],activeConversationId=null,activeMessageChannel=null,avatarUrl='',coverUrl='',myStory=null;
const REEL_LIBRARY_KEY='1world-user-reels-v1',REEL_SOCIAL_KEY='1world-reel-social-v1';
try{reelSocial=JSON.parse(localStorage.getItem(REEL_SOCIAL_KEY)||'{}')||{}}catch{reelSocial={}}
let myWebsite='';
const PROFILE_DETAILS_KEY='1world-profile-details-v1';
function saveProfileDetails(){try{localStorage.setItem(PROFILE_DETAILS_KEY,JSON.stringify({name:myName,handle:myHandle,bio:myBio,website:myWebsite}))}catch(error){console.warn('Could not save profile details:',error)}}
function normalizeWebsite(value){let v=value.trim();if(!v)return '';if(!/^https?:\/\//i.test(v))v='https://'+v;try{const u=new URL(v);if(!['http:','https:'].includes(u.protocol)||!u.hostname.includes('.'))return null;return u.href}catch{return null}}

let appTheme='light',appLanguage='en';
const supportedLanguages=['en','hi','ur','ar','bn','es','fr','pt','id','tr'];
const languageNames={en:'English',hi:'हिन्दी',ur:'اردو',ar:'العربية',bn:'বাংলা',es:'Español',fr:'Français',pt:'Português',id:'Bahasa Indonesia',tr:'Türkçe'};
try{const prefs=JSON.parse(localStorage.getItem('1world-app-settings-v1')||'{}');appTheme=prefs.theme==='dark'?'dark':'light';appLanguage=supportedLanguages.includes(prefs.language)?prefs.language:'en'}catch{}
function saveAppSettings(){try{localStorage.setItem('1world-app-settings-v1',JSON.stringify({theme:appTheme,language:appLanguage}))}catch(error){console.warn('Settings save:',error)}}
function applyAppTheme(){document.documentElement.dataset.theme=appTheme;try{tg?.setHeaderColor?.(appTheme==='dark'?'#111315':'#ffffff');tg?.setBackgroundColor?.(appTheme==='dark'?'#111315':'#ffffff')}catch{}}
/* 1WORLD interface translations. Creator names, handles and user-written posts remain unchanged. */
const uiPhrases={
'Home':['Home','होम','ہوم','الرئيسية','হোম','Inicio','Accueil','Início','Beranda','Ana Sayfa'],
'Explore':['Explore','खोजें','دریافت','استكشاف','এক্সপ্লোর','Explorar','Explorer','Explorar','Jelajahi','Keşfet'],
'Reels':['Reels','रील्स','ریلز','ريلز','রিলস','Reels','Reels','Reels','Reels','Reels'],
'Live':['Live','लाइव','لائیو','مباشر','লাইভ','En vivo','En direct','Ao vivo','Siaran langsung','Canlı'],
'Inbox':['Inbox','इनबॉक्स','ان باکس','الوارد','ইনবক্স','Bandeja de entrada','Boîte de réception','Caixa de entrada','Kotak masuk','Gelen kutusu'],
'Stories':['Stories','स्टोरीज़','اسٹوریز','القصص','স্টোরি','Historias','Stories','Stories','Cerita','Hikâyeler'],
'See all':['See all','सभी देखें','سب دیکھیں','عرض الكل','সব দেখুন','Ver todo','Tout voir','Ver tudo','Lihat semua','Tümünü gör'],
'For you':['For you','आपके लिए','آپ کے لیے','لك','আপনার জন্য','Para ti','Pour vous','Para você','Untuk Anda','Senin için'],
'Following':['Following','फ़ॉलो कर रहे हैं','فالو کر رہے ہیں','المتابَعون','অনুসরণ করছেন','Siguiendo','Abonnements','Seguindo','Mengikuti','Takip ediliyor'],
'YOUR WORLD, YOUR WAY':['YOUR WORLD, YOUR WAY','आपकी दुनिया, आपका अंदाज़','آپ کی دنیا، آپ کا انداز','عالمك، بطريقتك','আপনার দুনিয়া, আপনার মতো','TU MUNDO, A TU MANERA','VOTRE MONDE, À VOTRE FAÇON','SEU MUNDO, DO SEU JEITO','DUNIA ANDA, CARA ANDA','DÜNYAN, SENİN TARZIN'],
'Good morning':['Good morning','सुप्रभात','صبح بخیر','صباح الخير','সুপ্রভাত','Buenos días','Bonjour','Bom dia','Selamat pagi','Günaydın'],
'Good afternoon':['Good afternoon','शुभ दोपहर','دوپہر بخیر','مساء الخير','শুভ অপরাহ্ণ','Buenas tardes','Bon après-midi','Boa tarde','Selamat siang','Tünaydın'],
'Good evening':['Good evening','शुभ संध्या','شام بخیر','مساء الخير','শুভ সন্ধ্যা','Buenas noches','Bonsoir','Boa noite','Selamat malam','İyi akşamlar'],
'Here’s what’s happening around you.':['Here’s what’s happening around you.','आपके आसपास क्या हो रहा है, जानें।','آپ کے آس پاس کیا ہو رہا ہے۔','اكتشف ما يحدث من حولك.','আপনার আশেপাশে কী ঘটছে দেখুন।','Esto es lo que pasa a tu alrededor.','Voici ce qui se passe autour de vous.','Veja o que está acontecendo ao seu redor.','Lihat apa yang terjadi di sekitar Anda.','Çevrende neler oluyor, keşfet.'],
'Discover':['Discover','डिस्कवर','دریافت کریں','اكتشف','আবিষ্কার','Descubrir','Découvrir','Descobrir','Temukan','Keşfet'],
'Find people, ideas and moments worth following.':['Find people, ideas and moments worth following.','लोगों, विचारों और खास पलों को खोजें।','لوگ، خیالات اور یادگار لمحات تلاش کریں۔','اعثر على أشخاص وأفكار ولحظات تستحق المتابعة.','অনুসরণ করার মতো মানুষ, ভাবনা ও মুহূর্ত খুঁজুন।','Encuentra personas, ideas y momentos que vale la pena seguir.','Trouvez des personnes, des idées et des moments à suivre.','Encontre pessoas, ideias e momentos para acompanhar.','Temukan orang, ide, dan momen menarik untuk diikuti.','Takip etmeye değer insanları, fikirleri ve anları bul.'],
'Search people, topics, places':['Search people, topics, places','लोग, विषय और जगह खोजें','لوگ، موضوعات اور مقامات تلاش کریں','ابحث عن أشخاص وموضوعات وأماكن','মানুষ, বিষয় ও স্থান খুঁজুন','Buscar personas, temas y lugares','Rechercher des personnes, sujets et lieux','Buscar pessoas, temas e lugares','Cari orang, topik, tempat','Kişi, konu ve yer ara'],
'Trending now':['Trending now','अभी ट्रेंडिंग','ابھی مقبول','الرائج الآن','এখন ট্রেন্ডিং','Tendencias ahora','Tendances du moment','Em alta agora','Sedang tren','Şu an trend'],
'Creators to follow':['Creators to follow','फ़ॉलो करने के क्रिएटर्स','فالو کرنے والے تخلیق کار','مبدعون لمتابعتهم','যাদের অনুসরণ করবেন','Creadores para seguir','Créateurs à suivre','Criadores para seguir','Kreator untuk diikuti','Takip edilecek içerik üreticileri'],
'Refresh':['Refresh','रिफ्रेश','تازہ کریں','تحديث','রিফ্রেশ','Actualizar','Actualiser','Atualizar','Segarkan','Yenile'],
'Explore posts':['Explore posts','पोस्ट देखें','پوسٹس دیکھیں','استكشف المنشورات','পোস্ট ঘুরে দেখুন','Explorar publicaciones','Explorer les publications','Explorar publicações','Jelajahi postingan','Gönderileri keşfet'],
'Made to move':['Made to move','चलने के लिए बना','حرکت کے لیے بنایا','مصمم للحركة','চলমান মুহূর্ত','Hecho para moverse','Fait pour bouger','Feito para se mover','Dibuat untuk bergerak','Hareket için tasarlandı'],
'Short videos. Big inspiration.':['Short videos. Big inspiration.','छोटे वीडियो, बड़ी प्रेरणा।','مختصر ویڈیوز، بڑی ترغیب۔','فيديوهات قصيرة، إلهام كبير.','ছোট ভিডিও, বড় অনুপ্রেরণা।','Videos cortos. Gran inspiración.','Vidéos courtes. Grande inspiration.','Vídeos curtos. Grande inspiração.','Video singkat. Inspirasi besar.','Kısa videolar. Büyük ilham.'],
'Create reel':['Create reel','रील बनाएं','ریل بنائیں','إنشاء ريل','রিল তৈরি করুন','Crear reel','Créer un reel','Criar reel','Buat reel','Reel oluştur'],
'Create a reel':['Create a reel','रील बनाएं','ریل بنائیں','إنشاء ريل','রিল তৈরি করুন','Crear un reel','Créer un reel','Criar um reel','Buat reel','Reel oluştur'],
'Create a post':['Create a post','पोस्ट बनाएं','پوسٹ بنائیں','إنشاء منشور','পোস্ট তৈরি করুন','Crear una publicación','Créer une publication','Criar publicação','Buat postingan','Gönderi oluştur'],
'Happening right now':['Happening right now','अभी हो रहा है','ابھی ہو رہا ہے','يحدث الآن','এই মুহূর্তে ঘটছে','Ocurriendo ahora','En cours maintenant','Acontecendo agora','Sedang berlangsung','Şu anda oluyor'],
'Be there when it happens.':['Be there when it happens.','जब हो, तब मौजूद रहें।','جب ہو رہا ہو تو وہاں ہوں۔','كن حاضرًا وقت حدوثه.','ঘটনার মুহূর্তে থাকুন।','Estate ahí cuando suceda.','Soyez là quand ça arrive.','Esteja lá quando acontecer.','Hadirlah saat itu terjadi.','Olduğu anda orada ol.'],
'Your people.':['Your people.','आपके लोग।','آپ کے لوگ۔','أهلك.','আপনার মানুষ।','Tu gente.','Vos proches.','Sua gente.','Orang-orang Anda.','Senin insanların.'],
'In real time.':['In real time.','रीयल टाइम में।','حقیقی وقت میں۔','في الوقت الفعلي.','সরাসরি।','En tiempo real.','En temps réel.','Em tempo real.','Secara langsung.','Gerçek zamanlı.'],
'Go live, bring your community together and make moments happen.':['Go live, bring your community together and make moments happen.','लाइव आएं, अपनी कम्युनिटी को जोड़ें और यादगार पल बनाएं।','لائیو آئیں، اپنی کمیونٹی کو جوڑیں اور یادگار لمحات بنائیں۔','ابدأ البث المباشر واجمع مجتمعك واصنع لحظات مميزة.','লাইভে আসুন, কমিউনিটিকে এক করুন এবং মুহূর্ত তৈরি করুন।','Transmite en vivo, reúne a tu comunidad y crea momentos.','Passez en direct, rassemblez votre communauté et créez des moments.','Entre ao vivo, reúna sua comunidade e crie momentos.','Mulai siaran langsung, satukan komunitas, dan ciptakan momen.','Canlı yayın aç, topluluğunu bir araya getir ve anlar yarat.'],
'Start a live':['Start a live','लाइव शुरू करें','لائیو شروع کریں','ابدأ البث','লাইভ শুরু করুন','Iniciar en vivo','Démarrer un direct','Começar ao vivo','Mulai siaran langsung','Canlı başlat'],
'Live rooms':['Live rooms','लाइव रूम','لائیو رومز','غرف البث المباشر','লাইভ রুম','Salas en vivo','Salons en direct','Salas ao vivo','Ruang siaran langsung','Canlı odalar'],
'Stay in the loop':['Stay in the loop','अपडेट रहें','باخبر رہیں','ابقَ على اطلاع','খোঁজখবর রাখুন','Mantente al día','Restez informé','Fique por dentro','Tetap terhubung','Gelişmelerden haberdar ol'],
'Your conversations, all in one place.':['Your conversations, all in one place.','आपकी सभी बातचीत एक ही जगह।','آپ کی تمام گفتگو ایک جگہ۔','كل محادثاتك في مكان واحد.','আপনার সব কথোপকথন এক জায়গায়।','Todas tus conversaciones en un solo lugar.','Toutes vos conversations au même endroit.','Todas as suas conversas em um só lugar.','Semua percakapan Anda di satu tempat.','Tüm konuşmaların tek bir yerde.'],
'Search messages':['Search messages','मैसेज खोजें','پیغامات تلاش کریں','ابحث في الرسائل','মেসেজ খুঁজুন','Buscar mensajes','Rechercher des messages','Buscar mensagens','Cari pesan','Mesajları ara'],
'Messages':['Messages','मैसेज','پیغامات','الرسائل','মেসেজ','Mensajes','Messages','Mensagens','Pesan','Mesajlar'],
'Requests':['Requests','अनुरोध','درخواستیں','الطلبات','অনুরোধ','Solicitudes','Demandes','Solicitações','Permintaan','İstekler'],
'Posts':['Posts','पोस्ट','پوسٹس','المنشورات','পোস্ট','Publicaciones','Publications','Publicações','Postingan','Gönderiler'],
'Followers':['Followers','फ़ॉलोअर्स','فالوورز','المتابعون','অনুসরণকারী','Seguidores','Abonnés','Seguidores','Pengikut','Takipçiler'],
'Following':['Following','फ़ॉलोइंग','فالو کر رہے ہیں','يتابع','অনুসরণ করছেন','Siguiendo','Abonnements','Seguindo','Mengikuti','Takip edilenler'],
'Profile photo':['Profile photo','प्रोफ़ाइल फ़ोटो','پروفائل تصویر','صورة الملف الشخصي','প্রোফাইল ছবি','Foto de perfil','Photo de profil','Foto do perfil','Foto profil','Profil fotoğrafı'],
'Settings':['Settings','सेटिंग्स','ترتیبات','الإعدادات','সেটিংস','Configuración','Paramètres','Configurações','Pengaturan','Ayarlar'],
'App theme':['App theme','ऐप थीम','ایپ تھیم','مظهر التطبيق','অ্যাপ থিম','Tema de la app','Thème de l’application','Tema do app','Tema aplikasi','Uygulama teması'],
'Language':['Language','भाषा','زبان','اللغة','ভাষা','Idioma','Langue','Idioma','Bahasa','Dil'],
'Choose language':['Choose language','भाषा चुनें','زبان منتخب کریں','اختر اللغة','ভাষা নির্বাচন করুন','Elegir idioma','Choisir la langue','Escolher idioma','Pilih bahasa','Dil seç'],
'Select your preferred app language':['Select your preferred app language','ऐप की पसंदीदा भाषा चुनें','اپنی پسندیدہ ایپ زبان منتخب کریں','اختر لغة التطبيق المفضلة لديك','আপনার পছন্দের অ্যাপের ভাষা বেছে নিন','Elige el idioma de la aplicación','Choisissez la langue de votre application','Escolha o idioma do aplicativo','Pilih bahasa aplikasi pilihan Anda','Tercih ettiğin uygulama dilini seç'],
'Profile':['Profile','प्रोफ़ाइल','پروفائل','الملف الشخصي','প্রোফাইল','Perfil','Profil','Perfil','Profil','Profil'],
'Edit profile details':['Edit profile details','प्रोफ़ाइल जानकारी बदलें','پروفائل کی تفصیلات میں ترمیم کریں','تعديل تفاصيل الملف الشخصي','প্রোফাইলের তথ্য সম্পাদনা','Editar datos del perfil','Modifier les informations du profil','Editar dados do perfil','Edit detail profil','Profil bilgilerini düzenle'],
'Name':['Name','नाम','نام','الاسم','নাম','Nombre','Nom','Nome','Nama','Ad'],
'Username':['Username','यूज़रनेम','صارف نام','اسم المستخدم','ইউজারনেম','Nombre de usuario','Nom d’utilisateur','Nome de usuário','Nama pengguna','Kullanıcı adı'],
'Bio':['Bio','बायो','تعارف','نبذة','বায়ো','Biografía','Bio','Biografia','Bio','Biyografi'],
'Save changes':['Save changes','बदलाव सेव करें','تبدیلیاں محفوظ کریں','حفظ التغييرات','পরিবর্তন সংরক্ষণ করুন','Guardar cambios','Enregistrer les modifications','Salvar alterações','Simpan perubahan','Değişiklikleri kaydet'],
'Close':['Close','बंद करें','بند کریں','إغلاق','বন্ধ করুন','Cerrar','Fermer','Fechar','Tutup','Kapat'],
'Follow':['Follow','फ़ॉलो करें','فالو کریں','متابعة','অনুসরণ করুন','Seguir','Suivre','Seguir','Ikuti','Takip et'],
'No creators found. Try another search.':['No creators found. Try another search.','कोई क्रिएटर नहीं मिला। दूसरी खोज करें।','کوئی تخلیق کار نہیں ملا۔ دوبارہ تلاش کریں۔','لم يتم العثور على مبدعين. جرّب بحثًا آخر.','কোনো ক্রিয়েটর পাওয়া যায়নি। আবার খুঁজুন।','No se encontraron creadores. Prueba otra búsqueda.','Aucun créateur trouvé. Essayez une autre recherche.','Nenhum criador encontrado. Tente outra busca.','Kreator tidak ditemukan. Coba pencarian lain.','İçerik üreticisi bulunamadı. Başka bir arama dene.'],
'No conversations found.':['No conversations found.','कोई बातचीत नहीं मिली।','کوئی گفتگو نہیں ملی۔','لم يتم العثور على محادثات.','কোনো কথোপকথন পাওয়া যায়নি।','No se encontraron conversaciones.','Aucune conversation trouvée.','Nenhuma conversa encontrada.','Tidak ada percakapan.','Konuşma bulunamadı.'],
'You’re all caught up.':['You’re all caught up.','आप सभी अपडेट देख चुके हैं।','آپ تمام اپ ڈیٹس دیکھ چکے ہیں۔','أنت على اطلاع بكل جديد.','আপনি সব আপডেট দেখে ফেলেছেন।','Estás al día.','Vous êtes à jour.','Você está em dia.','Anda sudah mengikuti semua pembaruan.','Güncelsin.'],
'No creators are live right now.':['No creators are live right now.','अभी कोई क्रिएटर लाइव नहीं है।','ابھی کوئی تخلیق کار لائیو نہیں ہے۔','لا يوجد مبدعون يبثون الآن.','এখন কোনো ক্রিয়েটর লাইভ নেই।','No hay creadores en vivo ahora.','Aucun créateur n’est en direct.','Nenhum criador está ao vivo agora.','Belum ada kreator yang siaran langsung.','Şu anda canlı yayın yapan yok.'],
'Create post':['Create post','पोस्ट बनाएं','پوسٹ بنائیں','إنشاء منشور','পোস্ট তৈরি করুন','Crear publicación','Créer une publication','Criar publicação','Buat postingan','Gönderi oluştur'],
'Share with your world':['Share with your world','अपनी दुनिया के साथ साझा करें','اپنی دنیا کے ساتھ شیئر کریں','شارك عالمك','আপনার দুনিয়ার সঙ্গে শেয়ার করুন','Comparte con tu mundo','Partagez avec votre monde','Compartilhe com seu mundo','Bagikan dengan dunia Anda','Dünyanla paylaş'],
'Write a caption':['Write a caption','कैप्शन लिखें','کیپشن لکھیں','اكتب وصفًا','ক্যাপশন লিখুন','Escribe un texto','Écrire une légende','Escreva uma legenda','Tulis keterangan','Açıklama yaz'],
'What’s on your mind?':['What’s on your mind?','आपके मन में क्या है?','آپ کے ذہن میں کیا ہے؟','بم تفكر؟','আপনার মনে কী চলছে?','¿Qué tienes en mente?','À quoi pensez-vous ?','O que você está pensando?','Apa yang Anda pikirkan?','Aklından ne geçiyor?'],
'Add photo or video':['Add photo or video','फ़ोटो या वीडियो जोड़ें','تصویر یا ویڈیو شامل کریں','أضف صورة أو فيديو','ছবি বা ভিডিও যোগ করুন','Añadir foto o vídeo','Ajouter une photo ou vidéo','Adicionar foto ou vídeo','Tambahkan foto atau video','Fotoğraf veya video ekle'],
'Publish reel':['Publish reel','रील प्रकाशित करें','ریل شائع کریں','انشر الريل','রিল প্রকাশ করুন','Publicar reel','Publier le reel','Publicar reel','Terbitkan reel','Reel yayınla'],
'Comments':['Comments','कमेंट्स','تبصرے','التعليقات','মন্তব্য','Comentarios','Commentaires','Comentários','Komentar','Yorumlar'],
'No comments yet.':['No comments yet.','अभी कोई कमेंट नहीं।','ابھی کوئی تبصرہ نہیں۔','لا توجد تعليقات بعد.','এখনও কোনো মন্তব্য নেই।','Aún no hay comentarios.','Aucun commentaire pour le moment.','Ainda não há comentários.','Belum ada komentar.','Henüz yorum yok.'],
'Start the conversation.':['Start the conversation.','बातचीत शुरू करें।','گفتگو شروع کریں۔','ابدأ المحادثة.','কথোপকথন শুরু করুন।','Inicia la conversación.','Lancez la conversation.','Comece a conversa.','Mulai percakapan.','Sohbeti başlat.'],
'Add a comment…':['Add a comment…','कमेंट लिखें…','تبصرہ لکھیں…','أضف تعليقًا…','মন্তব্য লিখুন…','Añadir un comentario…','Ajouter un commentaire…','Adicionar comentário…','Tambahkan komentar…','Yorum ekle…'],
'Share post':['Share post','पोस्ट शेयर करें','پوسٹ شیئر کریں','مشاركة المنشور','পোস্ট শেয়ার করুন','Compartir publicación','Partager la publication','Compartilhar publicação','Bagikan postingan','Gönderiyi paylaş'],
'Continue':['Continue','जारी रखें','جاری رکھیں','متابعة','চালিয়ে যান','Continuar','Continuer','Continuar','Lanjutkan','Devam et'],
'Edit profile':['Edit profile','प्रोफ़ाइल संपादित करें','پروفائل میں ترمیم کریں','تعديل الملف الشخصي','প্রোফাইল সম্পাদনা','Editar perfil','Modifier le profil','Editar perfil','Edit profil','Profili düzenle'],
'Message':['Message','मैसेज','پیغام','رسالة','বার্তা','Mensaje','Message','Mensagem','Pesan','Mesaj'],
'Send message':['Send message','मैसेज भेजें','پیغام بھیجیں','إرسال رسالة','বার্তা পাঠান','Enviar mensaje','Envoyer un message','Enviar mensagem','Kirim pesan','Mesaj gönder'],
'Start a live':['Start a live','लाइव शुरू करें','لائیو شروع کریں','ابدأ البث','লাইভ শুরু করুন','Iniciar en vivo','Démarrer un direct','Começar ao vivo','Mulai siaran langsung','Canlı başlat'],
'Everyone':['Everyone','सभी','سب','الجميع','সবাই','Todos','Tout le monde','Todos','Semua orang','Herkes'],
'Followers':['Followers','फ़ॉलोअर्स','فالوورز','المتابعون','অনুসরণকারী','Seguidores','Abonnés','Seguidores','Pengikut','Takipçiler'],
'Privacy & safety':['Privacy & safety','प्राइवेसी और सुरक्षा','رازداری اور تحفظ','الخصوصية والأمان','গোপনীয়তা ও নিরাপত্তা','Privacidad y seguridad','Confidentialité et sécurité','Privacidade e segurança','Privasi & keamanan','Gizlilik ve güvenlik'],
'Notifications':['Notifications','नोटिफ़िकेशन','اطلاعات','الإشعارات','নোটিফিকেশন','Notificaciones','Notifications','Notificações','Notifikasi','Bildirimler'],
'Help & support':['Help & support','मदद और सपोर्ट','مدد اور معاونت','المساعدة والدعم','সহায়তা ও সমর্থন','Ayuda y soporte','Aide et assistance','Ajuda e suporte','Bantuan & dukungan','Yardım ve destek'],
'Your story':['Your story','आपकी स्टोरी','آپ کی اسٹوری','قصتك','আপনার স্টোরি','Tu historia','Votre story','Seu story','Cerita Anda','Hikâyen'],
'No conversations found.':['No conversations found.','कोई बातचीत नहीं मिली।','کوئی گفتگو نہیں ملی۔','لم يتم العثور على محادثات.','কোনো কথোপকথন পাওয়া যায়নি।','No se encontraron conversaciones.','Aucune conversation trouvée.','Nenhuma conversa encontrada.','Tidak ada percakapan.','Konuşma bulunamadı.'],
'PERSONAL SPACE':['PERSONAL SPACE','आपकी निजी जगह','ذاتی جگہ','مساحتك الشخصية','ব্যক্তিগত পরিসর','ESPACIO PERSONAL','ESPACE PERSONNEL','ESPAÇO PESSOAL','RUANG PRIBADI','KİŞİSEL ALAN'],
'Make 1WORLD feel right for you.':['Make 1WORLD feel right for you.','1WORLD को अपनी पसंद के अनुसार बनाएं।','1WORLD کو اپنی پسند کے مطابق بنائیں۔','اجعل 1WORLD مناسبًا لك.','1WORLD-কে নিজের মতো সাজান।','Personaliza 1WORLD a tu gusto.','Adaptez 1WORLD à vos préférences.','Deixe o 1WORLD do seu jeito.','Atur 1WORLD sesuai keinginan Anda.','1WORLD’ü kendine göre düzenle.'],
'Preferences':['Preferences','प्राथमिकताएँ','ترجیحات','التفضيلات','পছন্দসমূহ','Preferencias','Préférences','Preferências','Preferensi','Tercihler'],
'More settings':['More settings','और सेटिंग्स','مزید ترتیبات','المزيد من الإعدادات','আরও সেটিংস','Más ajustes','Plus de paramètres','Mais configurações','Pengaturan lainnya','Diğer ayarlar'],
'Update your picture':['Update your picture','अपनी फ़ोटो बदलें','اپنی تصویر تبدیل کریں','حدّث صورتك','আপনার ছবি আপডেট করুন','Actualiza tu foto','Mettez à jour votre photo','Atualize sua foto','Perbarui foto Anda','Fotoğrafını güncelle'],
'Personalise your profile cover':['Personalise your profile cover','अपनी प्रोफ़ाइल कवर को सजाएं','اپنی پروفائل کور کو اپنی مرضی کا بنائیں','خصّص غلاف ملفك الشخصي','প্রোফাইল কভার সাজান','Personaliza la portada de tu perfil','Personnalisez la couverture de votre profil','Personalize a capa do seu perfil','Sesuaikan sampul profil Anda','Profil kapak görselini kişiselleştir'],
'Name, username, bio and website':['Name, username, bio and website','नाम, यूज़रनेम, बायो और वेबसाइट','نام، صارف نام، تعارف اور ویب سائٹ','الاسم واسم المستخدم والنبذة والموقع','নাম, ইউজারনেম, বায়ো ও ওয়েবসাইট','Nombre, usuario, biografía y sitio web','Nom, identifiant, bio et site web','Nome, usuário, bio e site','Nama, nama pengguna, bio, dan situs web','Ad, kullanıcı adı, biyografi ve web sitesi'],
'Choose your appearance':['Choose your appearance','अपना लुक चुनें','اپنی ظاہری شکل منتخب کریں','اختر المظهر','আপনার থিম বেছে নিন','Elige tu apariencia','Choisissez votre apparence','Escolha sua aparência','Pilih tampilan Anda','Görünümünü seç'],
'Choose your app language':['Choose your app language','ऐप की भाषा चुनें','ایپ کی زبان منتخب کریں','اختر لغة التطبيق','অ্যাপের ভাষা বেছে নিন','Elige el idioma de la app','Choisissez la langue de l’application','Escolha o idioma do app','Pilih bahasa aplikasi','Uygulama dilini seç'],
'Available when account services are connected':['Available when account services are connected','अकाउंट सेवाएँ जुड़ने पर उपलब्ध होगा','اکاؤنٹ سروسز منسلک ہونے پر دستیاب ہوگا','متاح عند ربط خدمات الحساب','অ্যাকাউন্ট পরিষেবা সংযুক্ত হলে পাওয়া যাবে','Disponible al conectar los servicios de cuenta','Disponible lorsque les services du compte seront connectés','Disponível quando os serviços da conta estiverem conectados','Tersedia setelah layanan akun terhubung','Hesap hizmetleri bağlandığında kullanılabilir'],
'Manage alerts and updates':['Manage alerts and updates','अलर्ट और अपडेट प्रबंधित करें','الرٹس اور اپ ڈیٹس کا نظم کریں','إدارة التنبيهات والتحديثات','সতর্কতা ও আপডেট পরিচালনা করুন','Gestiona alertas y novedades','Gérez les alertes et mises à jour','Gerencie alertas e atualizações','Kelola peringatan dan pembaruan','Uyarıları ve güncellemeleri yönet'],
'Get help with 1WORLD':['Get help with 1WORLD','1WORLD के लिए मदद पाएं','1WORLD کے لیے مدد حاصل کریں','احصل على مساعدة بشأن 1WORLD','1WORLD-এর সহায়তা নিন','Obtén ayuda con 1WORLD','Obtenez de l’aide avec 1WORLD','Obtenha ajuda com o 1WORLD','Dapatkan bantuan 1WORLD','1WORLD için yardım al'],
'1WORLD · Your world, your way':['1WORLD · Your world, your way','1WORLD · आपकी दुनिया, आपका अंदाज़','1WORLD · آپ کی دنیا، آپ کا انداز','1WORLD · عالمك، بطريقتك','1WORLD · আপনার দুনিয়া, আপনার মতো','1WORLD · Tu mundo, a tu manera','1WORLD · Votre monde, à votre façon','1WORLD · Seu mundo, do seu jeito','1WORLD · Dunia Anda, cara Anda','1WORLD · Dünyan, senin tarzın'],
'Choose a profile photo':['Choose a profile photo','प्रोफ़ाइल फ़ोटो चुनें','پروفائل تصویر منتخب کریں','اختر صورة للملف الشخصي','প্রোফাইল ছবি বেছে নিন','Elige una foto de perfil','Choisir une photo de profil','Escolha uma foto de perfil','Pilih foto profil','Profil fotoğrafı seç'],
'Save profile photo':['Save profile photo','प्रोफ़ाइल फ़ोटो सेव करें','پروفائل تصویر محفوظ کریں','احفظ صورة الملف الشخصي','প্রোফাইল ছবি সংরক্ষণ করুন','Guardar foto de perfil','Enregistrer la photo de profil','Salvar foto do perfil','Simpan foto profil','Profil fotoğrafını kaydet'],
'Change cover':['Change cover','कवर बदलें','کور تبدیل کریں','تغيير الغلاف','কভার পরিবর্তন করুন','Cambiar portada','Changer la couverture','Alterar capa','Ubah sampul','Kapağı değiştir'],
'Choose a cover photo':['Choose a cover photo','कवर फ़ोटो चुनें','کور تصویر منتخب کریں','اختر صورة غلاف','কভার ছবি বেছে নিন','Elige una foto de portada','Choisir une photo de couverture','Escolha uma foto de capa','Pilih foto sampul','Kapak fotoğrafı seç'],
'Apply cover preview':['Apply cover preview','कवर प्रीव्यू लागू करें','کور کا پیش نظارہ لگائیں','تطبيق معاينة الغلاف','কভার প্রিভিউ প্রয়োগ করুন','Aplicar vista previa de portada','Appliquer l’aperçu de couverture','Aplicar prévia da capa','Terapkan pratinjau sampul','Kapak önizlemesini uygula'],
'Your Following feed is ready. Follow creators in Discover to see their posts here.':['Your Following feed is ready. Follow creators in Discover to see their posts here.','आपकी फ़ॉलोइंग फ़ीड तैयार है। पोस्ट देखने के लिए डिस्कवर में क्रिएटर्स को फ़ॉलो करें।','آپ کی فالوئنگ فیڈ تیار ہے۔ پوسٹس دیکھنے کے لیے ڈسکور میں تخلیق کاروں کو فالو کریں۔','خلاصة المتابَعة جاهزة. تابع المبدعين في الاستكشاف لرؤية منشوراتهم هنا.','আপনার ফলোয়িং ফিড প্রস্তুত। পোস্ট দেখতে এক্সপ্লোরে ক্রিয়েটরদের অনুসরণ করুন।','Tu feed de seguidos está lista. Sigue creadores en Explorar para ver sus publicaciones aquí.','Votre fil Abonnements est prêt. Suivez des créateurs dans Explorer pour voir leurs publications ici.','Seu feed Seguindo está pronto. Siga criadores em Explorar para ver publicações aqui.','Feed Mengikuti Anda siap. Ikuti kreator di Jelajahi untuk melihat postingan mereka di sini.','Takip akışın hazır. Gönderilerini burada görmek için Keşfet’te içerik üreticilerini takip et.'],
'Your conversations, all in one place.':['Your conversations, all in one place.','आपकी सभी बातचीत एक ही जगह।','آپ کی تمام گفتگو ایک جگہ۔','كل محادثاتك في مكان واحد.','আপনার সব কথোপকথন এক জায়গায়।','Todas tus conversaciones en un solo lugar.','Toutes vos conversations au même endroit.','Todas as suas conversas em um só lugar.','Semua percakapan Anda di satu tempat.','Tüm konuşmaların tek bir yerde.'],
'You’re all caught up. New message requests will appear here.':['You’re all caught up. New message requests will appear here.','आप सभी अपडेट देख चुके हैं। नए मैसेज अनुरोध यहां दिखेंगे।','آپ تمام اپ ڈیٹس دیکھ چکے ہیں۔ نئے پیغام کی درخواستیں یہاں آئیں گی۔','أنت على اطلاع بكل جديد. ستظهر طلبات الرسائل الجديدة هنا.','আপনি সব আপডেট দেখে ফেলেছেন। নতুন মেসেজ অনুরোধ এখানে দেখাবে।','Estás al día. Aquí aparecerán las nuevas solicitudes de mensajes.','Vous êtes à jour. Les nouvelles demandes de messages apparaîtront ici.','Você está em dia. Novas solicitações de mensagem aparecerão aqui.','Anda sudah mengikuti semua pembaruan. Permintaan pesan baru akan muncul di sini.','Güncelsin. Yeni mesaj istekleri burada görünecek.'],
'Messages are local previews until account and messaging services are connected.':['Messages are local previews until account and messaging services are connected.','अकाउंट और मैसेजिंग सेवाएँ जुड़ने तक मैसेज केवल लोकल प्रीव्यू हैं।','اکاؤنٹ اور پیغام رسانی کی سروسز منسلک ہونے تک پیغامات صرف مقامی پیش نظارہ ہیں۔','الرسائل معاينات محلية حتى ربط خدمات الحساب والمراسلة.','অ্যাকাউন্ট ও মেসেজিং পরিষেবা যুক্ত না হওয়া পর্যন্ত মেসেজ স্থানীয় প্রিভিউ।','Los mensajes son vistas previas locales hasta conectar la cuenta y la mensajería.','Les messages restent des aperçus locaux jusqu’à la connexion des services de compte et de messagerie.','As mensagens são prévias locais até conectar os serviços de conta e mensagens.','Pesan hanya pratinjau lokal sampai layanan akun dan pesan terhubung.','Hesap ve mesajlaşma hizmetleri bağlanana kadar mesajlar yerel önizlemedir.'],
'Messages are local previews until account and messaging services are connected.':['Messages are local previews until account and messaging services are connected.','अकाउंट और मैसेजिंग सेवाएँ जुड़ने तक मैसेज केवल लोकल प्रीव्यू हैं।','اکاؤنٹ اور پیغام رسانی کی سروسز منسلک ہونے تک پیغامات صرف مقامی پیش نظارہ ہیں۔','الرسائل معاينات محلية حتى ربط خدمات الحساب والمراسلة.','অ্যাকাউন্ট ও মেসেজিং পরিষেবা যুক্ত না হওয়া পর্যন্ত মেসেজ স্থানীয় প্রিভিউ।','Los mensajes son vistas previas locales hasta conectar la cuenta y la mensajería.','Les messages restent des aperçus locaux jusqu’à la connexion des services de compte et de messagerie.','As mensagens são prévias locais até conectar os serviços de conta e mensagens.','Pesan hanya pratinjau lokal sampai layanan akun dan pesan terhubung.','Hesap ve mesajlaşma hizmetleri bağlanana kadar mesajlar yerel önizlemedir.'],
'1WORLD':[ '1WORLD','1WORLD','1WORLD','1WORLD','1WORLD','1WORLD','1WORLD','1WORLD','1WORLD','1WORLD'],
'WORLD':[ 'WORLD','WORLD','دنیا','عالم','বিশ্ব','MUNDO','MONDE','MUNDO','DUNIA','DÜNYA'],
'Stories':[ 'Stories','स्टोरीज़','اسٹوریز','القصص','স্টোরিজ','Historias','Stories','Stories','Cerita','Hikâyeler'],
'EXPLORE WHAT YOU LOVE':[ 'EXPLORE WHAT YOU LOVE','अपनी पसंद की दुनिया खोजें','اپنی پسند کی دنیا دریافت کریں','اكتشف ما تحب','আপনার পছন্দের জগৎ খুঁজুন','EXPLORA LO QUE TE GUSTA','EXPLOREZ CE QUE VOUS AIMEZ','EXPLORE O QUE VOCÊ AMA','JELAJAHI YANG ANDA SUKA','SEVDİKLERİNİ KEŞFET'],
'MADE TO MOVE':[ 'MADE TO MOVE','हर पल के लिए','ہر لمحے کے لیے','مصمم للحركة','চলমান মুহূর্তের জন্য','HECHO PARA MOVERSE','FAIT POUR BOUGER','FEITO PARA SE MOVER','DIBUAT UNTUK BERGERAK','HAREKET İÇİN TASARLANDI'],
'HAPPENING RIGHT NOW':[ 'HAPPENING RIGHT NOW','अभी क्या हो रहा है','ابھی کیا ہو رہا ہے','يحدث الآن','এই মুহূর্তে যা ঘটছে','ESTÁ PASANDO AHORA','EN CE MOMENT','ACONTECENDO AGORA','SEDANG BERLANGSUNG','ŞU ANDA OLUYOR'],
'LIVE ON 1WORLD':[ 'LIVE ON 1WORLD','1WORLD पर लाइव','1WORLD پر لائیو','بث مباشر على 1WORLD','1WORLD-এ লাইভ','EN DIRECTO EN 1WORLD','EN DIRECT SUR 1WORLD','AO VIVO NO 1WORLD','LIVE DI 1WORLD','1WORLD\'DE CANLI'],
'STAY IN THE LOOP':[ 'STAY IN THE LOOP','अपडेट रहें','باخبر رہیں','ابقَ على اطلاع','আপডেট থাকুন','MANTENTE AL DÍA','RESTEZ INFORMÉ','FIQUE POR DENTRO','TETAP TERHUBUNG','GÜNDEMDE KAL'],
'0 rooms':[ '0 rooms','0 कमरे','0 کمرے','0 غرف','০টি রুম','0 salas','0 salons','0 salas','0 ruang','0 oda'],
'Creating my own little universe. ✦':[ 'Creating my own little universe. ✦','अपनी छोटी-सी दुनिया बना रहा हूँ। ✦','اپنی چھوٹی سی دنیا بنا رہا ہوں۔ ✦','أصنع عالمي الصغير الخاص. ✦','নিজের ছোট্ট জগৎ তৈরি করছি। ✦','Creando mi pequeño universo. ✦','Je crée mon petit univers. ✦','Criando meu próprio universo. ✦','Menciptakan semesta kecilku. ✦','Kendi küçük evrenimi yaratıyorum. ✦'],
'Cover image':[ 'Cover image','कवर इमेज','کور تصویر','صورة الغلاف','কভার ছবি','Imagen de portada','Image de couverture','Imagem de capa','Gambar sampul','Kapak görseli'],
'Light':[ 'Light','लाइट','لائٹ','فاتح','লাইট','Claro','Clair','Claro','Terang','Açık'],
'Dark':[ 'Dark','डार्क','ڈارک','داكن','ডার্ক','Oscuro','Sombre','Escuro','Gelap','Koyu'],
'Soon':[ 'Soon','जल्द','جلد','قريبًا','শীঘ্রই','Próximamente','Bientôt','Em breve','Segera','Yakında'],
'Choose language':[ 'Choose language','भाषा चुनें','زبان منتخب کریں','اختر اللغة','ভাষা নির্বাচন করুন','Elegir idioma','Choisir la langue','Escolher idioma','Pilih bahasa','Dil seç'],
'Select your preferred app language':[ 'Select your preferred app language','अपनी पसंदीदा ऐप भाषा चुनें','اپنی پسندیدہ ایپ کی زبان منتخب کریں','اختر لغة التطبيق المفضلة','আপনার পছন্দের অ্যাপের ভাষা বেছে নিন','Selecciona el idioma de la app','Choisissez la langue de l’application','Selecione o idioma do app','Pilih bahasa aplikasi','Tercih ettiğin uygulama dilini seç'],
'10 languages · Select to apply instantly':[ '10 languages · Select to apply instantly','10 भाषाएँ · चुनते ही लागू होगी','10 زبانیں · منتخب کرتے ہی لاگو ہوگی','10 لغات · تُطبّق فورًا عند الاختيار','১০টি ভাষা · নির্বাচন করলেই প্রয়োগ হবে','10 idiomas · Se aplica al instante','10 langues · Application immédiate','10 idiomas · Aplicação instantânea','10 bahasa · Langsung diterapkan','10 dil · Anında uygulanır'],
'Edit profile details':[ 'Edit profile details','प्रोफ़ाइल जानकारी संपादित करें','پروفائل کی تفصیلات میں ترمیم کریں','تعديل تفاصيل الملف الشخصي','প্রোফাইলের তথ্য সম্পাদনা করুন','Editar datos del perfil','Modifier les informations du profil','Editar dados do perfil','Edit detail profil','Profil bilgilerini düzenle'],
'Profile photo':[ 'Profile photo','प्रोफ़ाइल फ़ोटो','پروفائل تصویر','الصورة الشخصية','প্রোফাইল ছবি','Foto de perfil','Photo de profil','Foto do perfil','Foto profil','Profil fotoğrafı'],
'App theme':[ 'App theme','ऐप थीम','ایپ تھیم','مظهر التطبيق','অ্যাপের থিম','Tema de la app','Thème de l’application','Tema do app','Tema aplikasi','Uygulama teması'],
'Language':[ 'Language','भाषा','زبان','اللغة','ভাষা','Idioma','Langue','Idioma','Bahasa','Dil'],
'Profile':[ 'Profile','प्रोफ़ाइल','پروفائل','الملف الشخصي','প্রোফাইল','Perfil','Profil','Perfil','Profil','Profil'],
'Preferences':[ 'Preferences','प्राथमिकताएँ','ترجیحات','التفضيلات','পছন্দসমূহ','Preferencias','Préférences','Preferências','Preferensi','Tercihler'],
'More settings':[ 'More settings','और सेटिंग्स','مزید ترتیبات','المزيد من الإعدادات','আরও সেটিংস','Más ajustes','Plus de paramètres','Mais configurações','Pengaturan lainnya','Diğer ayarlar'],
'Update your picture':[ 'Update your picture','अपनी फ़ोटो बदलें','اپنی تصویر تبدیل کریں','حدّث صورتك','আপনার ছবি আপডেট করুন','Actualiza tu foto','Mettez à jour votre photo','Atualize sua foto','Perbarui foto Anda','Fotoğrafını güncelle'],
'Personalise your profile cover':[ 'Personalise your profile cover','अपनी प्रोफ़ाइल कवर को सजाएं','اپنی پروفائل کور کو اپنی مرضی کا بنائیں','خصّص غلاف ملفك الشخصي','প্রোফাইল কভার সাজান','Personaliza la portada de tu perfil','Personnalisez la couverture de votre profil','Personalize a capa do seu perfil','Sesuaikan sampul profil Anda','Profil kapak görselini kişiselleştir'],
'Name, username, bio and website':[ 'Name, username, bio and website','नाम, यूज़रनेम, बायो और वेबसाइट','نام، صارف نام، تعارف اور ویب سائٹ','الاسم واسم المستخدم والنبذة والموقع','নাম, ইউজারনেম, বায়ো ও ওয়েবসাইট','Nombre, usuario, biografía y sitio web','Nom, identifiant, bio et site web','Nome, usuário, bio e site','Nama, nama pengguna, bio, dan situs web','Ad, kullanıcı adı, biyografi ve web sitesi'],
'Choose your appearance':[ 'Choose your appearance','अपना लुक चुनें','اپنی ظاہری شکل منتخب کریں','اختر المظهر','আপনার থিম বেছে নিন','Elige tu apariencia','Choisissez votre apparence','Escolha sua aparência','Pilih tampilan Anda','Görünümünü seç'],
'Choose your app language':[ 'Choose your app language','ऐप की भाषा चुनें','ایپ کی زبان منتخب کریں','اختر لغة التطبيق','অ্যাপের ভাষা বেছে নিন','Elige el idioma de la app','Choisissez la langue de l’application','Escolha o idioma do app','Pilih bahasa aplikasi','Uygulama dilini seç'],
'Available when account services are connected':[ 'Available when account services are connected','अकाउंट सेवाएँ जुड़ने पर उपलब्ध होगा','اکاؤنٹ سروسز منسلک ہونے پر دستیاب ہوگا','متاح عند ربط خدمات الحساب','অ্যাকাউন্ট পরিষেবা সংযুক্ত হলে পাওয়া যাবে','Disponible al conectar los servicios de cuenta','Disponible lorsque les services du compte seront connectés','Disponível quando os serviços da conta estiverem conectados','Tersedia setelah layanan akun terhubung','Hesap hizmetleri bağlandığında kullanılabilir'],
'Manage alerts and updates':[ 'Manage alerts and updates','अलर्ट और अपडेट प्रबंधित करें','الرٹس اور اپ ڈیٹس کا نظم کریں','إدارة التنبيهات والتحديثات','সতর্কতা ও আপডেট পরিচালনা করুন','Gestiona alertas y novedades','Gérez les alertes et mises à jour','Gerencie alertas e atualizações','Kelola peringatan dan pembaruan','Uyarıları ve güncellemeleri yönet'],
'Get help with 1WORLD':[ 'Get help with 1WORLD','1WORLD के लिए मदद पाएं','1WORLD کے لیے مدد حاصل کریں','احصل على مساعدة بشأن 1WORLD','1WORLD-এর সহায়তা নিন','Obtén ayuda con 1WORLD','Obtenez de l’aide avec 1WORLD','Obtenha ajuda com o 1WORLD','Dapatkan bantuan 1WORLD','1WORLD için yardım al'],
'Choose a profile photo':[ 'Choose a profile photo','प्रोफ़ाइल फ़ोटो चुनें','پروفائل تصویر منتخب کریں','اختر صورة للملف الشخصي','প্রোফাইল ছবি বেছে নিন','Elige una foto de perfil','Choisir une photo de profil','Escolha uma foto de perfil','Pilih foto profil','Profil fotoğrafı seç'],
'Save profile photo':[ 'Save profile photo','प्रोफ़ाइल फ़ोटो सेव करें','پروفائل تصویر محفوظ کریں','احفظ صورة الملف الشخصي','প্রোফাইল ছবি সংরক্ষণ করুন','Guardar foto de perfil','Enregistrer la photo de profil','Salvar foto do perfil','Simpan foto profil','Profil fotoğrafını kaydet'],
'Change cover':[ 'Change cover','कवर बदलें','کور تبدیل کریں','تغيير الغلاف','কভার পরিবর্তন করুন','Cambiar portada','Changer la couverture','Alterar capa','Ubah sampul','Kapağı değiştir'],
'Choose a cover photo':[ 'Choose a cover photo','कवर फ़ोटो चुनें','کور تصویر منتخب کریں','اختر صورة غلاف','কভার ছবি বেছে নিন','Elige una foto de portada','Choisir une photo de couverture','Escolha uma foto de capa','Pilih foto sampul','Kapak fotoğrafı seç'],
'Apply cover preview':[ 'Apply cover preview','कवर प्रीव्यू लागू करें','کور کا پیش نظارہ لگائیں','تطبيق معاينة الغلاف','কভার প্রিভিউ প্রয়োগ করুন','Aplicar vista previa de portada','Appliquer l’aperçu de couverture','Aplicar prévia da capa','Terapkan pratinjau sampul','Kapak önizlemesini uygula'],
'Choose an image or video':[ 'Choose an image or video','इमेज या वीडियो चुनें','تصویر یا ویڈیو منتخب کریں','اختر صورة أو فيديو','ছবি বা ভিডিও বেছে নিন','Elige una imagen o video','Choisissez une image ou une vidéo','Escolha uma imagem ou vídeo','Pilih gambar atau video','Bir görsel veya video seç'],
'Choose a photo first':[ 'Choose a photo first','पहले फ़ोटो चुनें','پہلے تصویر منتخب کریں','اختر صورة أولاً','আগে একটি ছবি বেছে নিন','Elige una foto primero','Choisissez d’abord une photo','Escolha uma foto primeiro','Pilih foto terlebih dahulu','Önce bir fotoğraf seç'],
'Please choose an image':[ 'Please choose an image','कृपया एक इमेज चुनें','براہ کرم ایک تصویر منتخب کریں','يرجى اختيار صورة','অনুগ্রহ করে একটি ছবি বেছে নিন','Elige una imagen','Veuillez choisir une image','Escolha uma imagem','Silakan pilih gambar','Lütfen bir görsel seç'],
'Saving…':[ 'Saving…','सेव हो रहा है…','محفوظ ہو رہا ہے…','جارٍ الحفظ…','সংরক্ষণ হচ্ছে…','Guardando…','Enregistrement…','Salvando…','Menyimpan…','Kaydediliyor…'],
'Earlier':[ 'Earlier','पहले','پہلے','سابقًا','আগে','Antes','Précédemment','Anteriormente','Sebelumnya','Daha önce'],
'Where is this?':[ 'Where is this?','यह कहाँ है?','یہ کہاں ہے؟','أين هذا؟','এটি কোথায়?','¿Dónde es esto?','Où est-ce ?','Onde fica?','Di mana ini?','Burası neresi?'],
'Love this light.':[ 'Love this light.','इस रोशनी से प्यार है।','اس روشنی سے محبت ہے۔','أحب هذا الضوء.','এই আলোটা দারুণ।','Me encanta esta luz.','J’adore cette lumière.','Adoro essa luz.','Suka cahaya ini.','Bu ışığa bayıldım.'],
};
const textOriginals=new WeakMap(),attrOriginals=new WeakMap();
function translateValue(value){const raw=String(value??''),match=raw.match(/^(\s*)([\s\S]*?)(\s*)$/),key=match?match[2]:raw,row=uiPhrases[key];if(!row)return value;const index=supportedLanguages.indexOf(appLanguage);return (match?match[1]:'')+(row[index]||key)+(match?match[3]:'')}
function translateNode(node){if(node.nodeType===Node.TEXT_NODE){if(!textOriginals.has(node))textOriginals.set(node,node.nodeValue);const original=textOriginals.get(node);const translated=translateValue(original);if(node.nodeValue!==translated)node.nodeValue=translated;return}
 if(node.nodeType!==Node.ELEMENT_NODE)return;
 const attrs=['placeholder','aria-label','title'];for(const name of attrs){if(node.hasAttribute(name)){let saved=attrOriginals.get(node);if(!saved){saved={};attrOriginals.set(node,saved)}if(!(name in saved))saved[name]=node.getAttribute(name);const translated=translateValue(saved[name]);if(node.getAttribute(name)!==translated)node.setAttribute(name,translated)}}
 for(const child of node.childNodes)translateNode(child);
}
function translatePage(){translateNode(document.body);document.documentElement.lang=appLanguage;document.documentElement.dir=(appLanguage==='ar'||appLanguage==='ur')?'rtl':'ltr'}
let languageObserver=null;
function applyAppLanguage(){translatePage();const strong=$('.settings-language-open>strong');if(strong)strong.textContent=languageNames[appLanguage]||'English';const h=$('#home-hero-title');if(h){const greeting=homeGreeting();h.textContent=greeting;h.insertAdjacentHTML('beforeend','<span class="lime-dot">.</span>')}}
if(!languageObserver&&document.body){languageObserver=new MutationObserver(records=>{for(const record of records){if(record.type==='childList')record.addedNodes.forEach(translateNode);else if(record.type==='characterData')translateNode(record.target)}});languageObserver.observe(document.body,{subtree:true,childList:true,characterData:true})}
function homeGreeting(){const hour=new Date().getHours();const key=hour<12?'Good morning':hour<17?'Good afternoon':'Good evening';return translateValue(key)}
applyAppTheme();applyAppLanguage();
let authUser=null;
let liveNotificationChannel=null;
function stopLiveNotificationRealtime(){if(liveNotificationChannel){authClient()?.removeChannel(liveNotificationChannel);liveNotificationChannel=null}}
function setNotificationBell(hasUnread){const bell=document.querySelector('.notification-button');if(bell)bell.classList.toggle('has-live-notification',!!hasUnread)}
function startLiveNotificationRealtime(user){
 stopLiveNotificationRealtime();
 const sb=authClient();if(!sb||!user?.id)return;
 liveNotificationChannel=sb.channel('1world-live-notifications-'+user.id)
  .on('postgres_changes',{event:'INSERT',schema:'public',table:'notifications',filter:'recipient_id=eq.'+user.id},payload=>{
   const n=payload.new;if(!n)return;
   setNotificationBell(true);
   if(n.type==='new_follower'){
    const d=n.data||{},name=d.actor_display_name||d.actor_username||'Someone';
    showActivityToast(name+' started following you',d.actor_avatar_url||'',d.actor_username||'',d.actor_id||n.actor_id||'');
    haptic('success');
   }else if(n.type==='live_started'){
    toast((n.title||'A creator you follow is live')+' · Tap the bell to watch');
    haptic('success');
   }else if(n.type==='post_like'||n.type==='post_comment'){
    toast(n.title||'New activity on your post');haptic('success');
   }else return;
   const list=document.querySelector('#notification-live-list');
   if(list&&document.querySelector('#modal')?.classList.contains('open'))loadLiveNotifications();
  }).subscribe(status=>{if(status==='CHANNEL_ERROR'||status==='TIMED_OUT')console.warn('1WORLD notifications realtime:',status)});
}
function showActivityToast(title,avatarUrl,username,userId){
 const old=document.querySelector('.oneworld-activity-toast');old?.remove();
 const el=document.createElement('button');el.type='button';el.className='oneworld-activity-toast';
 const avatar=avatarUrl?'<img src="'+esc(avatarUrl)+'" alt="">':'<span>' + esc((username||title||'1').replace(/^@/,'').charAt(0).toUpperCase()) + '</span>';
 el.innerHTML='<span class="oneworld-activity-avatar">'+avatar+'</span><span class="oneworld-activity-copy"><b>'+esc(title)+'</b><small>Tap to view profile</small></span><span class="oneworld-activity-arrow">›</span>';
 el.addEventListener('click',()=>{el.remove();openReelCreatorProfile(username,userId)});
 document.body.appendChild(el);
 requestAnimationFrame(()=>el.classList.add('is-visible'));
 clearTimeout(showActivityToast.timer);showActivityToast.timer=setTimeout(()=>{el.classList.remove('is-visible');setTimeout(()=>el.remove(),360)},5200);
}
async function loadLiveNotifications(){
 const user=authUser,sb=authClient(),list=document.querySelector('#notification-live-list');if(!list)return;
 if(!user||!sb){list.innerHTML='<div class="notification-empty"><b>Sign in to see notifications</b><span>New followers and live activity will appear here.</span></div>';return}
 list.innerHTML='<div class="notification-loading"><span class="notification-spinner"></span>Loading activity…</div>';
 try{
  const result=await sb.from('notifications').select('id,actor_id,type,title,body,related_id,data,read_at,created_at').eq('recipient_id',user.id).in('type',['live_started','new_follower','post_like','post_comment']).order('created_at',{ascending:false}).limit(60);
  if(result.error)throw result.error;
  const rows=result.data||[];
  setNotificationBell(rows.some(n=>!n.read_at));
  if(!rows.length){list.innerHTML='<div class="notification-empty"><b>You’re all caught up</b><span>New followers and live activity will appear here.</span></div>';return}
  list.innerHTML=rows.map(n=>{
   const d=n.data||{},isFollow=n.type==='new_follower',isLive=n.type==='live_started',isPostActivity=n.type==='post_like'||n.type==='post_comment',name=isFollow||isPostActivity?(d.actor_display_name||d.actor_username||'Someone'):(d.host_display_name||d.host_username||'A creator you follow'),username=isFollow||isPostActivity?d.actor_username:d.host_username,actorId=isFollow||isPostActivity?(d.actor_id||n.actor_id):d.host_id,photo=isFollow?d.actor_avatar_url:isLive?d.host_avatar_url:null,avatar=photo?'<img src="'+esc(photo)+'" alt="">':'<span>'+esc((name||'1').charAt(0).toUpperCase())+'</span>';
   const title=n.title||(isFollow?name+' started following you':isPostActivity?name+(n.type==='post_like'?' liked your post':' commented on your post'):name+' is live');
   const action=isPostActivity?'<button type="button" class="notification-join-button" data-notification-post="'+esc(n.related_id||'')+'" data-notification-id="'+esc(n.id)+'">View post</button>':isFollow?'<button type="button" class="notification-join-button" data-notification-profile="'+esc(username||'')+'" data-notification-profile-id="'+esc(actorId||'')+'" data-notification-id="'+esc(n.id)+'">View</button>':'<button type="button" class="notification-join-button" data-notification-join="'+esc(n.related_id||'')+'" data-notification-id="'+esc(n.id)+'">Watch</button>';
   return '<article class="notification-live-card '+(n.read_at?'is-read':'is-unread')+' '+(isFollow?'notification-follow-card':'')+'"><button type="button" class="notification-live-avatar notification-profile-open" data-notification-profile="'+esc(username||'')+'" data-notification-profile-id="'+esc(actorId||'')+'" data-notification-id="'+esc(n.id)+'" aria-label="Open '+esc(name)+' profile">'+avatar+'</button><button type="button" class="notification-live-copy notification-profile-open" data-notification-profile="'+esc(username||'')+'" data-notification-profile-id="'+esc(actorId||'')+'" data-notification-id="'+esc(n.id)+'"><b>'+esc(title)+'</b><span>'+esc(n.body|| (isFollow?'View their profile':'Join their live now'))+'</span><small><i></i> '+(isFollow?'NEW FOLLOWER':isPostActivity?(n.type==='post_like'?'POST LIKE':'COMMENT'):'LIVE')+' · '+esc(notificationTime(n.created_at))+'</small></button>'+action+'</article>';
  }).join('');
 }catch(error){console.error('1WORLD notifications load:',error);list.innerHTML='<div class="notification-empty"><b>Notifications could not load</b><span>'+esc((error.message||'Please try again').slice(0,150))+'</span></div>'}
}
function authClient(){return window.ONEWORLD_SUPABASE||null}

/* Keep profile relationship totals sourced from Supabase and refresh them live. */
let profileSocialChannel=null,profileSocialRefreshTimer=null;
async function refreshProfileRelationshipCounts(userId){
 const sb=authClient();if(!sb||!userId)return null;
 const [followers,following]=await Promise.all([
  sb.from('follows').select('follower_id',{count:'exact',head:true}).eq('following_id',userId),
  sb.from('follows').select('following_id',{count:'exact',head:true}).eq('follower_id',userId)
 ]);
 if(followers.error||following.error){
  console.warn('1WORLD profile relationship counts:',followers.error||following.error);
  return null;
 }
 return {followers:Number(followers.count)||0,following:Number(following.count)||0};
}
async function refreshOwnProfileStats(){
 if(!authUser?.id)return;
 const counts=await refreshProfileRelationshipCounts(authUser.id);if(!counts)return;
 const followers=$('#page-profile .profile-stats [data-action="show-followers"] b');
 const followingNode=$('#page-profile .profile-stats [data-action="show-following"] b');
 if(followers)followers.textContent=counts.followers.toLocaleString();
 if(followingNode)followingNode.textContent=counts.following.toLocaleString();
}
async function refreshVisiblePublicProfileStats(){
 const screen=$('#modal.public-profile-mode .public-profile-screen');
 const userId=screen?.dataset.profileUserId;if(!userId)return;
 const counts=await refreshProfileRelationshipCounts(userId);if(!counts)return;
 const followers=screen.querySelector('[data-profile-followers]');
 const followingNode=screen.querySelector('[data-profile-following]');
 if(followers)followers.textContent=counts.followers.toLocaleString();
 if(followingNode)followingNode.textContent=counts.following.toLocaleString();
}
function stopProfileSocialRealtime(){
 if(profileSocialChannel){authClient()?.removeChannel(profileSocialChannel);profileSocialChannel=null}
 if(profileSocialRefreshTimer){clearTimeout(profileSocialRefreshTimer);profileSocialRefreshTimer=null}
}
function startProfileSocialRealtime(user){
 stopProfileSocialRealtime();
 const sb=authClient();if(!sb||!user?.id)return;
 profileSocialChannel=sb.channel('1world-profile-social-'+user.id)
  .on('postgres_changes',{event:'*',schema:'public',table:'follows'},()=>{
   if(profileSocialRefreshTimer)clearTimeout(profileSocialRefreshTimer);
   profileSocialRefreshTimer=setTimeout(()=>{
    refreshOwnProfileStats();
    refreshVisiblePublicProfileStats();
   },180);
  })
  .subscribe(status=>{if(status==='CHANNEL_ERROR'||status==='TIMED_OUT')console.warn('1WORLD profile realtime:',status)});
}
function openAccount(){
 const email=authUser?.email||'';
 const verified=!!(authUser&&(authUser.email_confirmed_at||authUser.confirmed_at));
 const securityCard=authUser?'<section class="account-security-panel"><div class="account-security-heading"><span class="notification-section-icon security"><svg viewBox="0 0 24 24"><path d="M12 3 19 6v5c0 4.5-3 7.8-7 10-4-2.2-7-5.5-7-10V6l7-3Z"/><path d="m9 12 2 2 4-4"/></svg></span><span><b>Security &amp; Accounts</b><small>Your account security status</small></span></div><div class="notification-account-card"><div class="notification-account-row"><span class="notification-account-label">Email verification</span><span class="notification-status '+(verified?'is-secure':'is-pending')+'"><i></i>'+(verified?'Verified':'Not verified')+'</span></div><div class="notification-account-row"><span class="notification-account-label">Last sign in</span><b>'+esc(notificationTime(authUser.last_sign_in_at))+'</b></div><div class="notification-security-foot"><span class="notification-shield">✓</span><span>'+(verified?'Your email address is verified.':'Verify your email address to help protect your account.')+'</span></div></div></section>':'';
 openModal('<div class="auth-screen"><p class="auth-kicker">1WORLD · ACCOUNT</p><h2 id="modal-title">Your account</h2>'+
 (authUser?'<p class="auth-copy">Signed in as <b>'+esc(email)+'</b></p><button class="modal-primary" id="auth-signout">Sign out</button>'+securityCard:
 '<p class="auth-copy">Sign in or create an account to start connecting on 1WORLD.</p><button class="modal-primary" data-auth-mode="signin">Sign in</button><button class="auth-secondary" data-auth-mode="signup">Create account</button>')+
 '</div>');
 $('#modal').classList.add('auth-mode');
}
async function isUsernameAvailable(username){
 const normalized=String(username||'').trim().toLowerCase();
 if(!/^[a-z0-9._]{3,20}$/.test(normalized))return false;
 const {data,error}=await authClient().from('profiles').select('id').ilike('username',normalized).limit(1);
 if(error)throw error;
 return !data?.length;
}
function usernameMessage(error){
 const message=String(error?.message||'').toLowerCase();
 if(message.includes('profiles_username_lower_unique')||message.includes('profiles_username_key')||message.includes('duplicate key')||message.includes('unique constraint'))return 'This username is already taken. Try a different one.';
 return error?.message||'Something went wrong. Please try again.';
}
function openAuthModal(mode='signup'){
 const signup=mode==='signup';
 openModal('<div class="auth-screen"><p class="auth-kicker">1WORLD · YOUR WORLD, YOUR WAY</p><h2 id="modal-title">'+(signup?'Create your account':'Welcome back')+'</h2><p class="auth-copy">'+(signup?'Create your identity on 1WORLD. We will send a 6-digit verification code to your email.':'Enter your email and we will send a one-time sign-in code.')+'</p>'+
 (signup?'<form id="auth-form" class="auth-form" novalidate><label for="auth-name">Full name</label><input id="auth-name" name="name" autocomplete="name" maxlength="60" placeholder="Your full name" required><label for="auth-username">Username</label><input id="auth-username" name="username" autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="20" placeholder="your.username" required><small id="auth-username-status" class="auth-footnote">3–20 characters · letters, numbers, dots and underscores</small><label for="auth-password">Password</label><input id="auth-password" name="password" type="password" autocomplete="new-password" minlength="8" placeholder="At least 8 characters" required>':'<form id="auth-form" class="auth-form" novalidate>')+
 '<label for="auth-email">Email address</label><input id="auth-email" name="email" type="email" inputmode="email" autocomplete="email" placeholder="you@example.com" required>'+
 '<button class="modal-primary" id="auth-submit" type="submit">'+(signup?'Create account & send OTP':'Send sign-in OTP')+'</button></form>'+
 '<p class="auth-switch">'+(signup?'Already have an account? <button type="button" data-auth-mode="signin">Sign in</button>':'New to 1WORLD? <button type="button" data-auth-mode="signup">Create account</button>')+'</p><p class="auth-footnote">No mobile number required. Your verification code will be sent to your email.</p></div>');
 $('#modal').classList.add('auth-mode');
 const usernameInput=$('#auth-username'),usernameStatus=$('#auth-username-status');
 let usernameTimer=null,usernameCheckSequence=0,usernameAvailable=false;
 if(usernameInput){
  usernameInput.addEventListener('input',()=>{
   const value=usernameInput.value.trim().toLowerCase();usernameInput.value=value;usernameAvailable=false;
   if(usernameTimer)clearTimeout(usernameTimer);
   if(!value){usernameStatus.textContent='3–20 characters · letters, numbers, dots and underscores';usernameStatus.dataset.state='';return}
   if(!/^[a-z0-9._]{3,20}$/.test(value)){usernameStatus.textContent='Use 3–20 letters, numbers, dots or underscores.';usernameStatus.dataset.state='invalid';return}
   usernameStatus.textContent='Checking username…';usernameStatus.dataset.state='checking';
   const sequence=++usernameCheckSequence;
   usernameTimer=setTimeout(async()=>{
    try{
     const available=await isUsernameAvailable(value);
     if(sequence!==usernameCheckSequence||usernameInput.value!==value)return;
     usernameAvailable=available;usernameStatus.textContent=available?'Username available.':'This username is already taken. Try a different one.';
     usernameStatus.dataset.state=available?'available':'taken';
    }catch(error){console.warn('1WORLD username check:',error);if(sequence===usernameCheckSequence)usernameStatus.textContent='Could not check username. Try again.'}
   },350);
  });
 }
 const form=$('#auth-form');
 form.addEventListener('submit',async e=>{
  e.preventDefault();
  const button=$('#auth-submit'),email=$('#auth-email')?.value.trim().toLowerCase(),name=$('#auth-name')?.value.trim()||'',username=usernameInput?.value.trim().toLowerCase()||'',password=$('#auth-password')?.value||'';
  if(!email||!/^\\S+@\\S+\\.\\S+$/.test(email)){toast('Enter a valid email address.');return}
  if(signup&&(!name||name.length>60)){toast('Enter your full name.');return}
  if(signup&&!/^[a-z0-9._]{3,20}$/.test(username)){toast('Username must be 3–20 characters using letters, numbers, dots or underscores.');return}
  if(signup&&password.length<8){toast('Password must be at least 8 characters.');return}
  const sb=authClient();if(!sb){toast('Account service is not available. Refresh and try again.');return}
  button.disabled=true;button.textContent=signup?'Checking username…':'Sending code…';
  try{
   if(signup){
    const available=await isUsernameAvailable(username);
    if(!available){usernameAvailable=false;if(usernameStatus){usernameStatus.textContent='This username is already taken. Try a different one.';usernameStatus.dataset.state='taken'}throw new Error('This username is already taken. Try a different one.')}
    usernameAvailable=true;
    const {data,error}=await sb.auth.signUp({email,password,options:{data:{display_name:name,username}}});
    if(error)throw error;
    if(data?.session){authUser=data.user||data.session.user;await ensureAuthProfile(authUser,name,username);await Promise.all([loadCloudPosts(),loadCloudPeople(),loadCloudStories(),loadCloudConversations()]);closeModal();renderAll();toast('Your 1WORLD account is ready');return}
    openEmailOtpStep({email,name,username,signup:true});
   }else{
    const {error}=await sb.auth.signInWithOtp({email,options:{shouldCreateUser:false}});
    if(error)throw error;
    openEmailOtpStep({email,name:'',username:'',signup:false});
   }
  }catch(error){console.error('1WORLD email OTP:',error);toast(usernameMessage(error));button.disabled=false;button.textContent=signup?'Create account & send OTP':'Send sign-in OTP'}
 });
}
function openEmailOtpStep({email,name,username='',signup}){
 openModal('<div class="auth-screen"><p class="auth-kicker">1WORLD · EMAIL VERIFICATION</p><h2 id="modal-title">Enter your email code</h2><p class="auth-copy">We sent a 6-digit code to <b>'+esc(email)+'</b>. Enter it here to '+(signup?'create your account.':'sign in.')+'</p><form id="auth-otp-form" class="auth-form" novalidate><label for="auth-email-otp">6-digit email code</label><input id="auth-email-otp" name="token" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]{6}" placeholder="000000" required><button class="modal-primary" id="auth-otp-submit" type="submit">Verify and continue</button></form><p class="auth-switch"><button type="button" id="auth-resend-otp">Resend code</button> · <button type="button" data-auth-mode="'+(signup?'signup':'signin')+'">Change details</button></p></div>');
 $('#modal').classList.add('auth-mode');
 const form=$('#auth-otp-form');
 form.addEventListener('submit',async e=>{
  e.preventDefault();const button=$('#auth-otp-submit'),token=$('#auth-email-otp')?.value.trim();
  if(!/^\\d{6}$/.test(token||'')){toast('Enter the 6-digit code from your email.');return}
  const sb=authClient();button.disabled=true;button.textContent='Verifying…';
  try{
   const {data,error}=await sb.auth.verifyOtp({email,token,type:signup?'signup':'email'});if(error)throw error;
   authUser=data.user||data.session?.user||null;
   if(!authUser)throw new Error('Verification succeeded but no account session was returned. Please sign in again.');
   await ensureAuthProfile(authUser,name,username);
   await Promise.all([loadCloudPosts(),loadCloudPeople(),loadCloudStories(),loadCloudConversations()]);
   closeModal();renderAll();toast(signup?'Your 1WORLD account is ready':'Signed in successfully');
  }catch(error){console.error('1WORLD OTP verification:',error);toast(usernameMessage(error));button.disabled=false;button.textContent='Verify and continue'}
 });
 $('#auth-resend-otp')?.addEventListener('click',async()=>{
  const button=$('#auth-resend-otp');button.disabled=true;
  try{
   const result=signup?await authClient().auth.resend({type:'signup',email}):await authClient().auth.signInWithOtp({email,options:{shouldCreateUser:false}});
   if(result.error)throw result.error;toast('A new 6-digit code has been sent to your email.');
  }catch(error){toast(error.message||'Could not resend code.')}finally{button.disabled=false}
 });
}
const signedMediaUrlCache=new Map();
async function signedStorageUrl(rawUrl){
 if(!rawUrl||typeof rawUrl!=='string')return rawUrl||'';
 const sb=authClient();if(!sb)return rawUrl;
 let parsed;try{parsed=new URL(rawUrl,location.href)}catch{return rawUrl}
 // Refresh both stored public URLs and previously issued signed URLs. A signed
 // URL can expire while the app stays open, especially on long-running sessions.
 const match=parsed.pathname.match(/\/storage\/v1\/object\/(?:public|sign)\/(post-media|profile-media)\/(.+)$/);
 if(!match)return rawUrl;
 let path;try{path=decodeURIComponent(match[2])}catch{return rawUrl}
 const bucketName=match[1],cacheKey=bucketName+'/'+path;
 const cached=signedMediaUrlCache.get(cacheKey);
 if(cached&&cached.expiresAt>Date.now()+90000)return cached.url;
 const {data,error}=await sb.storage.from(bucketName).createSignedUrl(path,3600);
 if(error)throw error;
 if(!data?.signedUrl)throw new Error('Could not securely open media. Please refresh and try again.');
 signedMediaUrlCache.set(cacheKey,{url:data.signedUrl,expiresAt:Date.now()+3500000});
 return data.signedUrl;
}
// Media is progressively revealed when decoded. If a signed Storage URL has
// expired, retry it once with a fresh URL instead of leaving a broken tile.
function markOneWorldMediaReady(event){
 const el=event.target;
 if(!(el instanceof HTMLImageElement||el instanceof HTMLVideoElement))return;
 el.classList.remove('media-failed');el.classList.add('media-ready');
 el.parentElement?.classList.remove('media-load-failed');
}
document.addEventListener('load',markOneWorldMediaReady,true);
document.addEventListener('loadeddata',markOneWorldMediaReady,true);
document.addEventListener('loadedmetadata',markOneWorldMediaReady,true);
document.addEventListener('error',event=>{
 const el=event.target;
 if(!(el instanceof HTMLImageElement||el instanceof HTMLVideoElement))return;
 if(el.dataset.oneworldMediaRetry==='1'){
  el.classList.add('media-failed');el.parentElement?.classList.add('media-load-failed');return;
 }
 const source=el.currentSrc||el.getAttribute('src')||'';
 if(!source||source.startsWith('blob:')||source.startsWith('data:'))return;
 el.dataset.oneworldMediaRetry='1';
 const wasPlaying=el instanceof HTMLVideoElement&&!el.paused;
 signedStorageUrl(source).then(fresh=>{
  if(!fresh||fresh===source){el.classList.add('media-failed');el.parentElement?.classList.add('media-load-failed');return}
  el.src=fresh;
  if(el instanceof HTMLVideoElement){el.load();if(wasPlaying)el.play().catch(()=>{})}
 }).catch(error=>{
  console.warn('1WORLD media retry failed:',error);
  el.classList.add('media-failed');el.parentElement?.classList.add('media-load-failed');
 });
},true);
async function ensureAuthProfile(user,preferredName='',preferredUsername=''){
 const sb=authClient();if(!sb||!user)return null;
 const fields='id,username,display_name,bio,avatar_url,cover_url,website_url,is_creator';
 const {data:existing,error:readError}=await sb.from('profiles').select(fields).eq('id',user.id).maybeSingle();
 if(readError)throw readError;
 let profile=existing;
 if(!profile){
  const displayName=preferredName||user.user_metadata?.display_name||user.email?.split('@')[0]||'1WORLD User';
  const raw=(preferredUsername||user.user_metadata?.username||user.email?.split('@')[0]||'user').toLowerCase().replace(/[^a-z0-9._]/g,'').slice(0,20);
  const base=raw.length>=3?raw:'user'+user.id.slice(0,5);
  let username=base;
  const {data:used}=await sb.from('profiles').select('id').ilike('username',username).maybeSingle();
  if(used&&used.id!==user.id)username=(base.slice(0,22)+'_'+user.id.slice(0,5)).slice(0,30);
  const {data:created,error:createError}=await sb.from('profiles').insert({id:user.id,username,display_name:displayName,bio:''}).select(fields).single();
  if(createError)throw createError;profile=created;
 }
 if(profile){
  myName=profile.display_name||user.user_metadata?.display_name||myName;
  myHandle=profile.username||myHandle;myBio=profile.bio||'';
  myWebsite=profile.website_url||'';
  if(profile.avatar_url){try{avatarUrl=await signedStorageUrl(profile.avatar_url);profile.avatar_url=avatarUrl}catch(error){console.warn('1WORLD profile avatar load:',error);avatarUrl=profile.avatar_url}}
  if(profile.cover_url){try{coverUrl=await signedStorageUrl(profile.cover_url);profile.cover_url=coverUrl;applyCoverPhoto(coverUrl)}catch(error){console.warn('1WORLD profile cover load:',error);coverUrl=profile.cover_url;applyCoverPhoto(coverUrl)}}
  saveProfileDetails();
  renderStories();renderProfile();
 }
 return profile;
}
async function uploadProfileMedia(kind,file){
 const sb=authClient(),user=authUser;
 if(!sb||!user)throw new Error('Please sign in before uploading profile media.');
 const allowed=['image/jpeg','image/png','image/webp','image/gif'];
 if(!allowed.includes(file.type))throw new Error('Choose a JPG, PNG, WEBP or GIF image.');
 if(file.size>8*1024*1024)throw new Error('Image must be smaller than 8 MB.');
 const ext=({ 'image/jpeg':'jpg','image/png':'png','image/webp':'webp','image/gif':'gif'})[file.type];
 const path=user.id+'/'+kind+'-'+Date.now()+'.'+ext;
 const bucket=sb.storage.from('profile-media');
 const column=kind==='avatar'?'avatar_url':'cover_url';
 // Read the previous value so we can safely roll back if URL signing fails.
 const {data:previousProfile,error:readError}=await sb.from('profiles').select(column).eq('id',user.id).single();
 if(readError)throw readError;
 const {error:uploadError}=await bucket.upload(path,file,{cacheControl:'3600',upsert:false,contentType:file.type});
 if(uploadError)throw uploadError;
 const {data}=bucket.getPublicUrl(path);
 const storageUrl=data?.publicUrl;
 if(!storageUrl){try{await bucket.remove([path])}catch{}throw new Error('Could not create the profile image URL.')}
 // The bucket is private. Its SELECT policy permits signing only after the
 // object path is referenced by this user's profile row, so update first.
 const {error:updateError}=await sb.from('profiles').update({[column]:storageUrl}).eq('id',user.id);
 if(updateError){try{await bucket.remove([path])}catch{}throw updateError}
 try{
  return await signedStorageUrl(storageUrl);
 }catch(error){
  const {error:rollbackError}=await sb.from('profiles').update({[column]:previousProfile?.[column]??null}).eq('id',user.id);
  if(rollbackError)console.error('1WORLD profile media rollback:',rollbackError);
  try{await bucket.remove([path])}catch(cleanupError){console.warn('1WORLD profile media cleanup:',cleanupError)}
  throw error;
 }
}
async function uploadPostMedia(file){
 const sb=authClient(),user=authUser;
 if(!sb||!user)throw new Error('Please sign in before publishing a cloud post.');
 const types={
  'image/jpeg':'jpg','image/png':'png','image/webp':'webp','image/gif':'gif',
  'video/mp4':'mp4','video/webm':'webm','video/quicktime':'mov'
 };
 const ext=types[file.type];
 if(!ext)throw new Error('Choose a JPG, PNG, WEBP, GIF, MP4 or MOV file.');
 if(file.size>50*1024*1024)throw new Error('Post media must be smaller than 50 MB.');
 const unique=window.crypto?.randomUUID?crypto.randomUUID():Date.now()+'-'+Math.random().toString(36).slice(2,10);
 const path=user.id+'/'+unique+'.'+ext;
 const bucket=sb.storage.from('post-media');
 const {error:uploadError}=await bucket.upload(path,file,{cacheControl:'3600',upsert:false,contentType:file.type});
 if(uploadError)throw uploadError;
 const {data}=bucket.getPublicUrl(path);
 const storageUrl=data?.publicUrl;
 if(!storageUrl){try{await bucket.remove([path])}catch{}throw new Error('Could not create the post media URL.')}
 let url;try{url=await signedStorageUrl(storageUrl)}catch(error){try{await bucket.remove([path])}catch{}throw error}
 return {url,storageUrl,path,bucket};
}

async function loadCloudPosts(){
 const sb=authClient(),user=authUser;
 if(!sb||!user)return;
 const query='id,author_id,body,media_url,media_type,visibility,created_at,author:profiles!posts_author_id_fkey(username,display_name,avatar_url),post_likes(user_id),saved_posts!saved_posts_post_id_fkey(user_id),comments(id,body,created_at,author_id,comment_author:profiles!comments_author_id_fkey(username,display_name))';
 const {data,error}=await sb.from('posts').select(query).order('created_at',{ascending:false}).limit(60);
 if(error)throw error;
 const rows=Array.isArray(data)?data:[];
 await Promise.all(rows.map(async row=>{
  if(row.media_url){
   const raw=row.media_url;
   try{row.media_url=await signedStorageUrl(raw)}
   catch(error){console.warn('1WORLD post media URL:',row.id,error);row.media_url=raw}
  }
  if(row.author?.avatar_url){
   const rawAvatar=row.author.avatar_url;
   try{row.author.avatar_url=await signedStorageUrl(rawAvatar)}
   catch(error){console.warn('1WORLD author avatar URL:',row.id,error);row.author.avatar_url=rawAvatar}
  }
 }));
 const remoteIds=new Set(rows.map(row=>String(row.id)));
 const remoteMine=[],remoteOthers=[];
 rows.forEach(row=>{
  const author=row.author||{};
  const username=author.username||'1world_member';
  const name=author.display_name||username;
  const likes=Array.isArray(row.post_likes)?row.post_likes:[];
  const liked=likes.some(item=>item.user_id===user.id);
  const comments=(Array.isArray(row.comments)?row.comments:[]).map(item=>{
   const person=item.comment_author||{},commentName=person.username||'1world_member';
   return {id:item.id,authorId:item.author_id,text:item.body||'',username:commentName,initial:(person.display_name||commentName).charAt(0).toUpperCase(),createdAt:item.created_at};
  });
  const post={
   id:row.id,authorId:row.author_id,name,user:'@'+username,initial:(name||'1').charAt(0).toUpperCase(),
   photo:author.avatar_url||'',place:'1WORLD',time:'',createdAt:row.created_at,
   text:row.body||'',image:row.media_url||null,
   mediaType:row.media_type==='video'?'video/mp4':row.media_type==='image'?'image/*':'',
   art:row.media_url?'':(row.body||'A NEW MOMENT'),likes:Math.max(0,likes.length-(liked?1:0)),
   comments,liked,saved:(Array.isArray(row.saved_posts)?row.saved_posts:[]).some(item=>item.user_id===user.id),visibility:row.visibility||'public'
  };
  if(row.media_type==='video'){
   const state=reelState(row.id);state.liked=liked;state.likes=likes.length;state.comments=comments;state.saved=post.saved;
  }
  if(row.author_id===user.id)remoteMine.push(post);else remoteOthers.push(post);
 });
 const localMine=myPosts.filter(post=>!remoteIds.has(String(post.id))&&!/^[0-9a-f]{8}-[0-9a-f-]{27,}$/i.test(String(post.id)));
 const localOthers=posts.filter(post=>!remoteIds.has(String(post.id))&&!/^[0-9a-f]{8}-[0-9a-f-]{27,}$/i.test(String(post.id)));
 myPosts=[...remoteMine,...localMine];
 posts=[...remoteOthers,...localOthers];
 try{saveMyPosts()}catch(saveError){console.warn('1WORLD cloud post cache:',saveError)}
 renderAll();
}
function openSettings(){
 const t=translateValue;
 const profilePhoto=avatarUrl?'<img src="'+esc(avatarUrl)+'" alt="">':'<span>'+esc((myName||'1').charAt(0).toUpperCase())+'</span>';
 openModal('<div class="settings-screen settings-v2">'+
 '<div class="settings-v2-heading"><span class="settings-kicker">1WORLD · PERSONAL SPACE</span><h2 id="modal-title">'+t('Settings')+'</h2><p>'+t('Make 1WORLD feel right for you.')+'</p></div>'+
 '<div class="settings-profile-card"><div class="settings-profile-avatar">'+profilePhoto+'</div><div class="settings-profile-copy"><b>'+esc(myName||'Your profile')+'</b><small>@'+esc(myHandle||'your-username')+'</small></div><button type="button" class="settings-profile-edit" data-setting-action="profile">'+t('Edit profile')+' <span>↗</span></button></div>'+
 '<section class="settings-v2-section"><div class="settings-v2-section-head"><span>01</span><h3>'+t('Profile')+'</h3></div><div class="settings-v2-card">'+
 '<button class="settings-row settings-row-v2" data-setting-action="avatar"><span class="settings-row-icon">'+uiIcon('photo')+'</span><span><b>'+t('Profile photo')+'</b><small>'+t('Update your picture')+'</small></span><i>›</i></button>'+
 '<button class="settings-row settings-row-v2" data-setting-action="cover"><span class="settings-row-icon">'+uiIcon('cover')+'</span><span><b>'+t('Cover image')+'</b><small>'+t('Personalise your profile cover')+'</small></span><i>›</i></button>'+
 '<button class="settings-row settings-row-v2" data-setting-action="profile"><span class="settings-row-icon">'+uiIcon('edit')+'</span><span><b>'+t('Edit profile details')+'</b><small>'+t('Name, username, bio and website')+'</small></span><i>›</i></button></div></section>'+
 '<section class="settings-v2-section"><div class="settings-v2-section-head"><span>02</span><h3>'+t('Account')+'</h3></div><div class="settings-v2-card"><button class="settings-row settings-row-v2" data-setting-action="account"><span class="settings-row-icon">'+uiIcon('account')+'</span><span><b>'+t('Sign in / Create account')+'</b><small>'+(authUser?esc(authUser.email||'Signed in'):'Sync your 1WORLD account')+'</small></span><i>›</i></button></div></section>'+
 '<section class="settings-v2-section"><div class="settings-v2-section-head"><span>03</span><h3>'+t('Preferences')+'</h3></div><div class="settings-v2-card"><div class="settings-preference settings-preference-v2"><span class="settings-row-icon">'+uiIcon('theme')+'</span><div><b>'+t('App theme')+'</b><small>'+t('Choose your appearance')+'</small></div><div class="settings-segment"><button type="button" data-theme-choice="light" class="'+(appTheme==='light'?'active':'')+'">'+uiIcon('sun')+' '+t('Light')+'</button><button type="button" data-theme-choice="dark" class="'+(appTheme==='dark'?'active':'')+'">'+uiIcon('moon')+' '+t('Dark')+'</button></div></div>'+
 '<button type="button" class="settings-language settings-language-open settings-language-v2" data-language-open><span class="settings-row-icon">'+uiIcon('language')+'</span><span><b>'+t('Language')+'</b><small>'+t('Choose your app language')+'</small></span><strong>'+(languageNames[appLanguage]||'English')+'</strong><i>›</i></button></div></section>'+
 '<section class="settings-v2-section"><div class="settings-v2-section-head"><span>04</span><h3>Creator &amp; earnings</h3></div><div class="settings-v2-card"><button type="button" class="settings-row settings-row-v2" data-setting-action="subscriptions"><span class="settings-row-icon">'+uiIcon('crown')+'</span><span><b>Creator subscriptions</b><small>Membership plans, Stars payments and earnings</small></span><i>›</i></button></div></section>'+
 '<section class="settings-v2-section"><div class="settings-v2-section-head"><span>05</span><h3>'+t('More settings')+'</h3></div><div class="settings-v2-card">'+
 '<div class="settings-soon settings-soon-v2"><span>'+uiIcon('privacy')+'</span><div><b>'+t('Privacy & safety')+'</b><small>'+t('Available when account services are connected')+'</small></div><em>'+t('Soon')+'</em></div>'+
 '<div class="settings-soon settings-soon-v2"><span>'+uiIcon('notifications')+'</span><div><b>'+t('Notifications')+'</b><small>'+t('Manage alerts and updates')+'</small></div><em>'+t('Soon')+'</em></div>'+
 '<div class="settings-soon settings-soon-v2"><span>'+uiIcon('info')+'</span><div><b>'+t('Help & support')+'</b><small>'+t('Get help with 1WORLD')+'</small></div><em>'+t('Soon')+'</em></div></div></section>'+
 '<p class="settings-footnote">1WORLD · YOUR WORLD, YOUR WAY</p></div>');
 $('#modal').classList.add('settings-mode');
}

const SOCIAL_STATE_KEY='1world-social-state-v1';
function saveSocialState(){try{const state={};[...myPosts,...posts].forEach(p=>{state[String(p.id)]={liked:!!p.liked,comments:Array.isArray(p.comments)?p.comments:[],saved:!!p.saved}});localStorage.setItem(SOCIAL_STATE_KEY,JSON.stringify(state))}catch(error){console.warn('Could not save social state:',error)}}
function restoreSocialState(){try{const state=JSON.parse(localStorage.getItem(SOCIAL_STATE_KEY)||'{}');[...myPosts,...posts].forEach(p=>{const saved=state[String(p.id)];if(saved){p.liked=!!saved.liked;if(Array.isArray(saved.comments))p.comments=saved.comments;p.saved=!!saved.saved}})}catch(error){console.warn('Could not restore social state:',error)}}
async function syncCloudPostLike(post,liked){
 if(!/^[0-9a-f]{8}-[0-9a-f-]{27,}$/i.test(String(post.id)))return;
 const sb=authClient(),user=authUser;
 if(!sb||!user)throw new Error('Sign in is required to sync likes.');
 if(liked){
  const {error}=await sb.from('post_likes').upsert({post_id:post.id,user_id:user.id},{onConflict:'post_id,user_id',ignoreDuplicates:true});
  if(error)throw error;
 }else{
  const {error}=await sb.from('post_likes').delete().eq('post_id',post.id).eq('user_id',user.id);
  if(error)throw error;
 }
}
async function persistPostLikeChange(post,button,previousLiked){
 try{await syncCloudPostLike(post,post.liked)}
 catch(error){
  console.error('1WORLD like sync:',error);
  post.liked=previousLiked;saveSocialState();
  if(button){button.classList.toggle('liked',post.liked);button.setAttribute('aria-pressed',String(post.liked));const count=button.querySelector('span');if(count)count.textContent=post.likes+(post.liked?1:0)}
  toast('Like sync failed: '+(error?.message||'Unknown error').slice(0,110));
 }
}
restoreSocialState();

const saveSvg='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21l-6-3.8L6 21V4.5Z"/></svg>';

async function persistSavedPost(post,button,previousSaved){
 try{
  if(authUser&&/^[0-9a-f]{8}-[0-9a-f-]{27,}$/i.test(String(post.id))){
   const sb=authClient();if(!sb)throw new Error('Account service unavailable.');
   const result=post.saved
    ?await sb.from('saved_posts').upsert({user_id:authUser.id,post_id:post.id},{onConflict:'user_id,post_id',ignoreDuplicates:true})
    :await sb.from('saved_posts').delete().eq('user_id',authUser.id).eq('post_id',post.id);
   if(result.error)throw result.error;
  }
 }catch(error){
  post.saved=previousSaved;saveSocialState();
  if(button){button.classList.toggle('is-saved',post.saved);button.setAttribute('aria-pressed',String(post.saved));button.setAttribute('aria-label',post.saved?'Remove saved post':'Save post')}
  renderProfile();toast('Save could not sync: '+(error?.message||'Please try again').slice(0,100));return false;
 }
 saveSocialState();
 return true;
}

const MY_POSTS_KEY='1world-my-posts-v1';
function saveMyPosts(){
 const records=myPosts.map(p=>({id:p.id,name:p.name,user:p.user,initial:p.initial,place:p.place,time:p.time,createdAt:p.createdAt||'',text:p.text,mediaType:p.mediaType||'',mediaKey:p.mediaKey||'',imageUrl:/^https?:\/\//i.test(p.image||'')?p.image:'',art:p.art||'A NEW MOMENT',likes:p.likes||0}));
 localStorage.setItem(MY_POSTS_KEY,JSON.stringify(records));
}
async function restoreMyPosts(){
 let records=[];
 try{records=JSON.parse(localStorage.getItem(MY_POSTS_KEY)||'[]');if(!Array.isArray(records))records=[]}
 catch(error){console.warn('1WORLD saved posts:',error);return}
 let social={};
 try{social=JSON.parse(localStorage.getItem(SOCIAL_STATE_KEY)||'{}')||{}}catch(error){console.warn('1WORLD post reactions restore:',error)}
 myPosts=await Promise.all(records.map(async record=>{
  let image=record.imageUrl||null;
  if(record.mediaKey){try{const blob=await readPhoto(record.mediaKey);if(blob)image=URL.createObjectURL(blob)}catch(error){console.warn('1WORLD post media restore:',error)}}
  const saved=social[String(record.id)]||{};
  return {...record,image,comments:Array.isArray(saved.comments)?saved.comments:[],liked:!!saved.liked,saved:!!saved.saved};
 }));
}
function saveUserReels(){localStorage.setItem(REEL_LIBRARY_KEY,JSON.stringify(userReels.map(({image,poster,...r})=>r)))}
function makeVideoPoster(blob){return new Promise(resolve=>{let finished=false,url='',timer=0;const video=document.createElement('video');video.muted=true;video.defaultMuted=true;video.playsInline=true;video.setAttribute('playsinline','');video.preload='auto';const cleanup=()=>{clearTimeout(timer);video.onloadedmetadata=video.onloadeddata=video.oncanplay=video.onseeked=video.onerror=null;video.pause();video.removeAttribute('src');video.load();if(url)URL.revokeObjectURL(url)};const finish=value=>{if(finished)return;finished=true;cleanup();resolve(value||null)};const capture=()=>{if(finished)return;if(!video.videoWidth||!video.videoHeight)return finish(null);try{const scale=Math.min(1,900/video.videoWidth),canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(video.videoWidth*scale));canvas.height=Math.max(1,Math.round(video.videoHeight*scale));const ctx=canvas.getContext('2d');if(!ctx)return finish(null);ctx.drawImage(video,0,0,canvas.width,canvas.height);canvas.toBlob(b=>finish(b),'image/jpeg',.88)}catch(error){console.warn('1WORLD thumbnail capture:',error);finish(null)}};const seekToFrame=()=>{if(finished||video.readyState<2)return;try{const duration=Number(video.duration);if(Number.isFinite(duration)&&duration>.15){const target=Math.min(.8,Math.max(.05,duration*.12));if(Math.abs(video.currentTime-target)>.04){video.currentTime=target;return}}capture()}catch{capture()}};video.onloadedmetadata=seekToFrame;video.onloadeddata=seekToFrame;video.oncanplay=seekToFrame;video.onseeked=capture;video.onerror=()=>finish(null);timer=setTimeout(()=>{if(video.readyState>=2)capture();else finish(null)},12000);url=URL.createObjectURL(blob);video.src=url;video.load()})}
async function restoreUserReels(){let records=[];try{records=JSON.parse(localStorage.getItem(REEL_LIBRARY_KEY)||'[]');if(!Array.isArray(records))records=[]}catch(error){console.warn('1WORLD reel library:',error);return}userReels=(await Promise.all(records.map(async r=>{try{const blob=await readPhoto(r.mediaKey);if(!blob)return null;let posterBlob=null;if(r.posterKey){try{posterBlob=await readPhoto(r.posterKey)}catch{}}if(!posterBlob){posterBlob=await makeVideoPoster(blob);if(posterBlob){r.posterKey=r.posterKey||'reel-poster:'+r.id;try{await storePhoto(r.posterKey,posterBlob)}catch(error){console.warn('1WORLD reel poster save:',error)}}}return {...r,image:URL.createObjectURL(blob),poster:posterBlob?URL.createObjectURL(posterBlob):''}}catch(error){console.warn('1WORLD reel restore:',error);return null}}))).filter(Boolean);try{saveUserReels()}catch(error){console.warn('1WORLD reel metadata refresh:',error)}}
function saveReelSocial(){try{localStorage.setItem(REEL_SOCIAL_KEY,JSON.stringify(reelSocial))}catch(error){console.warn('1WORLD reel activity save:',error)}}
function reelState(id){const key=String(id);if(!reelSocial[key])reelSocial[key]={liked:false,likes:0,comments:[],reposted:false,saved:false};if(typeof reelSocial[key].reposted!=='boolean')reelSocial[key].reposted=false;if(typeof reelSocial[key].saved!=='boolean')reelSocial[key].saved=false;if(!Array.isArray(reelSocial[key].comments))reelSocial[key].comments=[];return reelSocial[key]}

const PHOTO_DB='1world-profile-assets',PHOTO_STORE='assets';
let photoDbPromise;
function openPhotoDb(){
 if(!('indexedDB' in window))return Promise.reject(new Error('Persistent photo storage is unavailable'));
 if(!photoDbPromise)photoDbPromise=new Promise((resolve,reject)=>{
  const request=indexedDB.open(PHOTO_DB,1);
  request.onupgradeneeded=()=>{const db=request.result;if(!db.objectStoreNames.contains(PHOTO_STORE))db.createObjectStore(PHOTO_STORE)};
  request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error||new Error('Could not open photo storage'));
 });
 return photoDbPromise;
}
async function storePhoto(key,file){
 const db=await openPhotoDb();
 await new Promise((resolve,reject)=>{const tx=db.transaction(PHOTO_STORE,'readwrite');tx.objectStore(PHOTO_STORE).put(file,key);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error||new Error('Could not save photo'));tx.onabort=()=>reject(tx.error||new Error('Photo save was cancelled'))});
}
async function readPhoto(key){
 const db=await openPhotoDb();
 return new Promise((resolve,reject)=>{const tx=db.transaction(PHOTO_STORE,'readonly'),request=tx.objectStore(PHOTO_STORE).get(key);request.onsuccess=()=>resolve(request.result||null);request.onerror=()=>reject(request.error||new Error('Could not load saved photo'))});
}
function applyCoverPhoto(src){
 const el=$('.cover-decoration'),cover=el?.closest('.profile-cover');if(!el||!cover)return;
 const img=new Image();
 img.onload=()=>{
  const ratio=img.naturalWidth/img.naturalHeight;
  if(Number.isFinite(ratio)&&ratio>0)cover.style.aspectRatio=String(ratio);
  cover.classList.add('has-cover-photo');
 };
 img.onerror=()=>{cover.classList.add('has-cover-photo')};
 img.src=src;
 el.style.backgroundImage='url("'+src+'")';
 el.style.backgroundSize='contain';
 el.style.backgroundRepeat='no-repeat';
 el.style.backgroundPosition='center';
}
async function restoreProfilePhotos(){
 try{const [avatarBlob,coverBlob]=await Promise.all([readPhoto('avatar'),readPhoto('cover')]);
  if(avatarBlob)avatarUrl=URL.createObjectURL(avatarBlob);
  if(coverBlob){coverUrl=URL.createObjectURL(coverBlob);applyCoverPhoto(coverUrl)}
 }catch(error){console.warn('1WORLD photo restore:',error)}
}

function esc(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
/* Personalized time greeting and rotating 1WORLD brand headlines. */
function startHomeHeadline(){
 const title=$('#home-hero-title');if(!title)return;
 const greeting=()=>homeGreeting();
 const taglines={en:['Create More','Share Moments','Stay Connected','Explore Freely','Discover Together'],hi:['कुछ नया बनाएं','पल साझा करें','जुड़े रहें','खुलकर खोजें','साथ बढ़ें'],ur:['نیا بنائیں','لمحات بانٹیں','جڑے رہیں','کھل کر دریافت کریں','ساتھ بڑھیں'],ar:['اصنع المزيد','شارك اللحظات','ابق متصلاً','اكتشف بحرية','اكتشف معًا'],bn:['আরও তৈরি করুন','মুহূর্ত ভাগ করুন','সংযুক্ত থাকুন','নির্বিঘ্নে ঘুরুন','একসাথে আবিষ্কার'],es:['Crea más','Comparte momentos','Sigue conectado','Explora libremente','Descubre juntos'],fr:['Créez plus','Partagez des moments','Restez connecté','Explorez librement','Découvrez ensemble'],pt:['Crie mais','Compartilhe momentos','Fique conectado','Explore livremente','Descubra juntos'],id:['Ciptakan lebih','Bagikan momen','Tetap terhubung','Jelajahi bebas','Temukan bersama'],tr:['Daha fazlasını yarat','Anları paylaş','Bağlantıda kal','Özgürce keşfet','Birlikte keşfet']};
 const headlines=[greeting(),...(taglines[appLanguage]||taglines.en)];
 let index=0;
 const show=()=>{title.classList.remove('hero-headline-enter');title.textContent=headlines[index];void title.offsetWidth;title.classList.add('hero-headline-enter')};
 show();
 if(window.homeHeadlineTimer)clearInterval(window.homeHeadlineTimer);
 window.homeHeadlineTimer=setInterval(()=>{index=(index+1)%headlines.length;if(index===0)headlines[0]=greeting();show()},10000);
}

function avatar(initial,src){return '<span class="avatar">'+(src?'<img src="'+esc(src)+'" alt="">':esc(initial))+'</span>'}
function toast(t){const el=$('#toast');el.textContent=t;el.classList.remove('show');void el.offsetWidth;el.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove('show'),2600)}
let lastHapticAt=0;
function haptic(kind='selection'){
 const now=Date.now();if(now-lastHapticAt<65)return;lastHapticAt=now;
 try{
  const api=tg?.HapticFeedback;if(!api)return;
  if(kind==='success'||kind==='error'||kind==='warning')api.notificationOccurred?.(kind);
  else if(kind==='light'||kind==='medium'||kind==='heavy'||kind==='rigid'||kind==='soft')api.impactOccurred?.(kind);
  else api.selectionChanged?.();
 }catch{}
}
document.addEventListener('click',e=>{
 const control=e.target.closest('button,[role="button"],a');if(!control||control.disabled||control.getAttribute('aria-disabled')==='true')return;
 if(control.matches('[data-tab],.nav-item'))haptic('medium');
 else if(control.matches('[data-like],[data-save],[data-follow],[data-story],.round-create,.lime-button,.modal-primary'))haptic('light');
 else haptic('selection');
},true);
const tabHistory=[];
function scrollHomeToTop(){
 const jump=()=>{
  const shell=$('.app-shell'),main=$('.main-content'),home=$('#page-home');
  try{window.scrollTo({top:0,left:0,behavior:'instant'})}catch(_){window.scrollTo(0,0)}
  document.documentElement.scrollTop=0;
  document.body.scrollTop=0;
  if(shell)shell.scrollTop=0;
  if(main)main.scrollTop=0;
  if(home)home.scrollTop=0;
 };
 jump();
 requestAnimationFrame(()=>{jump();requestAnimationFrame(jump)});
}
function go(tab,fromBack=false){
 const p=$('#page-'+tab);if(!p)return;
 const changed=tab!==activeTab;
 if(!changed){
  qsa('.nav-item').forEach(x=>x.classList.toggle('active',x.dataset.tab===tab));
  if(tab==='home'){scrollHomeToTop();refreshHomeFeed()}
  syncTelegramBackButton();
  return;
 }
 if(!fromBack&&activeTab)tabHistory.push(activeTab);
 activeTab=tab;
 if(tab==='reels'&&authUser){loadCloudPosts().then(()=>{if(activeTab==='reels')renderReels()}).catch(error=>{console.error('1WORLD reels refresh:',error);toast('Could not refresh Reels: '+(error?.message||'Please try again').slice(0,100))})}
 qsa('.page').forEach(x=>x.classList.toggle('active',x===p));
 qsa('.nav-item').forEach(x=>x.classList.toggle('active',x.dataset.tab===tab));
 scrollHomeToTop();
 syncTelegramBackButton();
 // Switching into Home from another tab must not refresh the feed.
 haptic('medium');
}
function navigateBack(){
 if($('#modal')?.classList.contains('open')){closeModal();return}
 const previous=tabHistory.pop()||'home';
 if(previous!==activeTab)go(previous,true);
 syncTelegramBackButton();
}
function syncTelegramBackButton(){
 const button=tg?.BackButton;
 if(!button)return;
 const shouldShow=activeTab!=='home'||!!$('#modal')?.classList.contains('open');
 try{if(shouldShow)button.show?.();else button.hide?.()}catch(error){console.warn('1WORLD Telegram BackButton:',error)}
}
try{tg?.BackButton?.onClick?.(navigateBack)}catch(error){console.warn('1WORLD Telegram BackButton binding:',error)}
if($('#modal')&&typeof MutationObserver!=='undefined'){
 const backButtonObserver=new MutationObserver(syncTelegramBackButton);
 backButtonObserver.observe($('#modal'),{attributes:true,attributeFilter:['class']});
}

function syncModalViewport(){
 const modal=$('#modal');if(!modal)return;
 const edit=modal.classList.contains('edit-profile-mode'),composer=modal.classList.contains('composer-mode');
 if(!edit&&!composer)return;
 const vv=window.visualViewport;
 if(composer){
  /* Do not move a focused textarea when iOS changes the visual viewport.
     The WebView handles keyboard pan; JS only toggles compact layout. */
  if(vv)modal.classList.toggle('keyboard-open',(window.innerHeight-vv.height)>110);
  return;
 }
 if(edit){
  if(vv){modal.style.height=vv.height+'px';modal.style.top=vv.offsetTop+'px'}
  else{modal.style.height='100dvh';modal.style.top='0'}
 }
}
if(window.visualViewport){window.visualViewport.addEventListener('resize',syncModalViewport);window.visualViewport.addEventListener('scroll',syncModalViewport)}
function enhanceFilePickers(root){root.querySelectorAll('input[type="file"]:not([data-picker-ready])').forEach(input=>{input.dataset.pickerReady='true';const wrap=document.createElement('div');wrap.className='file-picker';wrap.dataset.filePicker='';const label=document.createElement('div');label.className='file-picker-control';label.innerHTML='<span class="file-picker-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 16V4m-4 4 4-4 4 4M5 14v5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5"/></svg></span><span class="file-picker-copy"><strong>Choose a file</strong><small class="file-picker-name">No file selected</small></span><span class="file-picker-browse">Browse</span>';input.parentNode.insertBefore(wrap,input);wrap.appendChild(label);wrap.appendChild(input);const hint=document.createElement('div');hint.className='file-picker-hint';hint.textContent=input.accept.includes('video')&&input.accept.includes('image')?'Images and videos supported':input.accept.includes('video')?'Select a video':'Select an image';wrap.appendChild(hint);input.addEventListener('change',()=>{const files=Array.from(input.files||[]);const name=files.length?files.map(f=>f.name).join(', '):'No file selected';label.querySelector('.file-picker-name').textContent=name;wrap.classList.toggle('has-file',files.length>0);wrap.classList.remove('file-picked');void wrap.offsetWidth;if(files.length)wrap.classList.add('file-picked')})})}
let modalReturnScrollY=0,modalReturnShellScroll=0,pendingModalScroll=null,modalCloseTimer=null;
let suspendedProfileViewer=null;
document.addEventListener('pointerdown',e=>{
 const target=e.target.closest('button[data-comment],button[data-post-menu]');
 if(target){
  pendingModalScroll={windowY:window.scrollY||window.pageYOffset||0,shellY:$('.app-shell')?.scrollTop||0};
  /* Do not blur tapped buttons on iOS; blur can jump the nested feed scroll to top. */
 }
},{capture:true,passive:true});
function openModal(content){
 $('#modal').classList.remove('public-profile-mode','creator-subscriptions-mode');
 const keepKeyboardClosed=content.includes('edit-profile-layout')||content.includes('composer-head')||content.includes('ig-comments-top')||content.includes('chat-head');
 const isComments=content.includes('ig-comments-top'),modal=$('#modal'),wasOpen=modal.classList.contains('open');
 if(modalCloseTimer){clearTimeout(modalCloseTimer);modalCloseTimer=null;}
 if(!wasOpen){
  const snap=pendingModalScroll||{windowY:window.scrollY||window.pageYOffset||0,shellY:$('.app-shell')?.scrollTop||0};
  modalReturnScrollY=snap.windowY;modalReturnShellScroll=snap.shellY;pendingModalScroll=null;
  /* Comments use a fixed overlay and must not pin/unpin the document body. */
  if(!isComments){
   document.body.style.top=(-modalReturnScrollY)+'px';
   document.body.style.left='0';document.body.style.right='0';
  }
 }
 if(isComments){
  modal.removeAttribute('data-comment-closing');
  modal.classList.remove('closing-comments','keyboard-open');
  document.body.classList.add('comments-open');
  pendingModalScroll=null;
 }
 modal.classList.remove('reels-viewer-mode');
 if(!$('#modal-panel .modal-close')){
  const close=document.createElement('button');close.className='modal-close';close.dataset.action='close-modal';
  close.setAttribute('aria-label','Close');close.textContent='×';$('#modal-panel').insertBefore(close,$('#modal-content'));
 }
 $('#modal-content').innerHTML=content;enhanceFilePickers($('#modal-content'));
 /* Force the closed-sheet position to be painted before the open class is applied. */
 if(isComments)void $('#modal-panel').offsetHeight;
 modal.classList.add('open');modal.setAttribute('aria-hidden','false');if(!isComments)document.body.classList.add('modal-open');else document.body.classList.remove('modal-open');
 $('#modal-panel')?.scrollTo?.(0,0);
 syncTelegramBackButton();
 requestAnimationFrame(()=>{if(!keepKeyboardClosed)$('#modal-content input,#modal-content textarea')?.focus({preventScroll:true});});
}
window.openCreatorSubscriptionsModal=function(){openModal('<section id="oneworld-subscriptions"><h3>Creator subscriptions</h3><p>Loading your creator and subscription settings…</p></section>');$('#modal').classList.add('creator-subscriptions-mode')};
let modalBackToSettings=false;
function closeModal(){
 const modal=$('#modal');
 if(modal.classList.contains('profile-comments-open')){
  modal.querySelector('.profile-comments-overlay')?.remove();
  modal.classList.remove('profile-comments-open');
  document.body.classList.remove('comments-open');
  document.body.classList.add('modal-open');
  return;
 }
 const closingComments=modal.classList.contains('comments-mode');
 if(closingComments){
  if(modal.dataset.commentClosing==='true')return;
  modal.dataset.commentClosing='true';
  const returnToSettings=modalBackToSettings,restoreScrollY=modalReturnScrollY,restoreShellY=modalReturnShellScroll;
  /* Do not blur the focused control on iOS: it can reset the page scroll. */
  modal.classList.add('closing-comments');
  modal.classList.remove('open');
  document.body.classList.remove('modal-open','comments-open');
  modalCloseTimer=window.setTimeout(()=>{
   modalCloseTimer=null;
   modal.classList.remove('comments-mode','keyboard-open','closing-comments');
   modal.removeAttribute('data-comment-closing');
   modal.setAttribute('aria-hidden','true');
   /* If comments were opened from the profile post viewer, restore that
      viewer in-place instead of dismissing the modal back to the profile. */
   if(suspendedProfileViewer){
    const saved=suspendedProfileViewer;suspendedProfileViewer=null;
    $('#modal-content').innerHTML=saved.html;
    modal.classList.add('profile-posts-mode','open');
    modal.setAttribute('aria-hidden','false');
    document.body.classList.remove('comments-open');
    document.body.classList.add('modal-open');
    requestAnimationFrame(()=>{const viewer=$('#profile-post-viewer');if(viewer)viewer.scrollTop=saved.scrollTop;});
   }else{
    $('#modal-content').innerHTML='';
    if(returnToSettings)openSettings();
   }
  },340);
  return;
 }
 const returnToSettings=modalBackToSettings,restoreScrollY=modalReturnScrollY,restoreShellY=modalReturnShellScroll;
 if(document.activeElement&&document.activeElement!==document.body)document.activeElement.blur();
 if(window.reelViewerObserver){window.reelViewerObserver.disconnect();window.reelViewerObserver=null}
 activeReelViewerId=null;modal.classList.remove('keyboard-open');modal.style.height='';modal.style.top='';
 modalBackToSettings=false;const wasReel=modal.classList.contains('reels-viewer-mode');
 modal.classList.remove('public-profile-mode','creator-membership-mode','open','composer-mode','comments-mode','edit-profile-mode','reels-viewer-mode','settings-mode','language-picker-mode','chat-fullscreen');
 modal.setAttribute('aria-hidden','true');document.body.classList.remove('modal-open','comments-open');
 document.body.style.top='';document.body.style.left='';document.body.style.right='';
 $('#modal-content').innerHTML='';if(wasReel)exitReelFullscreen();
 if(mediaUrl){URL.revokeObjectURL(mediaUrl);mediaUrl=null}
 const shell=$('.app-shell');window.scrollTo({top:restoreScrollY,left:0,behavior:'instant'});if(shell)shell.scrollTop=restoreShellY;
 requestAnimationFrame(()=>{window.scrollTo({top:restoreScrollY,left:0,behavior:'instant'});if(shell)shell.scrollTop=restoreShellY;if(returnToSettings)openSettings();syncTelegramBackButton();});
 syncTelegramBackButton();
}
let cloudStories=[],seenStoryIds=new Set();
async function loadCloudStories(){
 const sb=authClient(),user=authUser;
 if(!sb||!user)return;
 const {data,error}=await sb.from('stories').select('id,author_id,media_url,media_type,caption,expires_at,created_at,author:profiles!stories_author_id_fkey(username,display_name,avatar_url)').gt('expires_at',new Date().toISOString()).order('created_at',{ascending:false}).limit(100);
 if(error)throw error;
 cloudStories=Array.isArray(data)?data:[];
 await Promise.all(cloudStories.map(async row=>{
  if(row.media_url)row.media_url=await signedStorageUrl(row.media_url);
  if(row.author?.avatar_url)row.author.avatar_url=await signedStorageUrl(row.author.avatar_url);
 }));
 seenStoryIds=new Set();
 const ids=cloudStories.filter(row=>row.author_id!==user.id).map(row=>row.id);
 if(ids.length){
  const {data:views,error:viewError}=await sb.from('story_views').select('story_id').in('story_id',ids).eq('viewer_id',user.id);
  if(viewError)throw viewError;
  (views||[]).forEach(view=>seenStoryIds.add(view.story_id));
 }
 const mine=cloudStories.find(row=>row.author_id===user.id);
 myStory=mine?{image:mine.media_url,caption:mine.caption||'',video:mine.media_type==='video',id:mine.id}:null;
 renderStories();
}
async function markStorySeen(storyId){
 const row=cloudStories.find(item=>item.id===storyId);
 if(!row||row.author_id===authUser?.id||seenStoryIds.has(storyId))return;
 const sb=authClient();if(!sb||!authUser)return;
 const {error}=await sb.from('story_views').insert({story_id:storyId,viewer_id:authUser.id});
 if(error&&error.code!=='23505')throw error;
 seenStoryIds.add(storyId);renderStories();
}
function storyGroups(){
 const groups=new Map();
 cloudStories.forEach(row=>{
  if(!groups.has(row.author_id))groups.set(row.author_id,[]);
  groups.get(row.author_id).push(row);
 });
 return [...groups.entries()].map(([authorId,items])=>({authorId,items,author:items[0].author||{}}));
}
let storyPreviewObjectUrl=null;
function openStoryComposer(){
 if(storyPreviewObjectUrl){URL.revokeObjectURL(storyPreviewObjectUrl);storyPreviewObjectUrl=null}
 openModal('<div class="story-composer-head"><span class="story-composer-kicker">1WORLD · STORIES</span><h2 id="modal-title">Create your story</h2><p>Choose a photo or video from your library. Your story stays up for 24 hours.</p></div><label class="story-upload-label" for="story-file">Photo or video</label><input type="file" id="story-file" accept="image/*,video/*" aria-label="Choose a story photo or video"><div id="story-preview-wrap" class="story-preview-wrap"><div class="story-preview-empty"><span>＋</span><b>Your moment starts here</b><small>Photos and videos are both supported</small></div></div><label class="story-upload-label" for="story-caption">Caption <span>Optional</span></label><textarea id="story-caption" maxlength="160" placeholder="Add a caption…"></textarea><button class="modal-primary story-publish-button" id="publish-story">Share story <span>→</span></button>');
 const input=$('#story-file'),preview=$('#story-preview-wrap');
 input?.addEventListener('change',()=>{
  const file=input.files?.[0];if(!file)return;
  if(!file.type.startsWith('image/')&&!file.type.startsWith('video/')){toast('Please choose a photo or video');input.value='';return}
  if(file.size>50*1024*1024){toast('Story media must be smaller than 50 MB');input.value='';return}
  if(storyPreviewObjectUrl)URL.revokeObjectURL(storyPreviewObjectUrl);
  storyPreviewObjectUrl=URL.createObjectURL(file);
  const isVideo=file.type.startsWith('video/');
  preview.innerHTML=(isVideo?'<video class="story-media-preview" src="'+storyPreviewObjectUrl+'" controls muted playsinline webkit-playsinline preload="metadata"></video>':'<img class="story-media-preview" src="'+storyPreviewObjectUrl+'" alt="Story preview">')+'<div class="story-preview-meta"><b>'+(isVideo?'Video ready to share':'Photo ready to share')+'</b><small>'+esc(file.name)+' · '+(file.size/1024/1024).toFixed(1)+' MB</small></div>';
 });
}
function renderStories(){
 const el=$('#stories');if(!el)return;
 const groups=storyGroups(),own=groups.find(group=>group.authorId===authUser?.id),others=groups.filter(group=>group.authorId!==authUser?.id);
 const ownImage=own?.items[0]?.media_url||myStory?.image||avatarUrl;
 const ownButton='<button class="story" data-story="0"><span class="story-ring '+(own?'unseen':'seen')+'"><span class="story-face">'+(ownImage?'<img src="'+esc(ownImage)+'" alt="">':esc(myName[0]||'A'))+'</span><i class="story-add">+</i></span><span class="story-name">Your story</span></button>';
 const otherButtons=others.map(group=>{
  const author=group.author||{},name=author.display_name||author.username||'1WORLD user',unseen=group.items.some(item=>!seenStoryIds.has(item.id));
  const image=author.avatar_url||group.items[0].media_url;
  return '<button class="story" data-story-user="'+esc(group.authorId)+'"><span class="story-ring '+(unseen?'unseen':'seen')+'"><span class="story-face"><img src="'+esc(image)+'" alt=""></span></span><span class="story-name">'+esc(name.split(' ')[0])+'</span></button>';
 }).join('');
 el.innerHTML=ownButton+otherButtons;
}
async function openCloudStory(authorId){
 const group=storyGroups().find(item=>item.authorId===authorId);if(!group)return;
 const story=group.items[0],author=group.author||{},name=author.display_name||author.username||'1WORLD user';
 try{await markStorySeen(story.id)}catch(error){console.error('1WORLD story view:',error);toast('Could not save story view: '+(error.message||'Try again'))}
 const media=story.media_type==='video'?'<video class="media-preview" src="'+esc(story.media_url)+'" controls autoplay playsinline></video>':'<img class="media-preview" src="'+esc(story.media_url)+'" alt="Story">';
 openModal('<h2 id="modal-title">'+esc(name)+'’s story</h2>'+media+(story.caption?'<p>'+esc(story.caption)+'</p>':''));
}
function icon(name){const paths={heart:'<path d="M20.8 8.7c0 5.2-8.8 10-8.8 10s-8.8-4.8-8.8-10A4.7 4.7 0 0 1 12 6.2a4.7 4.7 0 0 1 8.8 2.5Z"/>',comment:'<path d="M20 11.5a7.5 7.5 0 0 1-8 7.5 8.8 8.8 0 0 1-4-.9L4 20l1.2-3.5A7.2 7.2 0 0 1 4 12c0-4.1 3.6-7.5 8-7.5s8 3.1 8 7Z"/>',send:'<path d="M22 2 11 13"/><path d="m22 2-7 20-4-9-9-4 20-7Z"/>',save:'<path d="M6 4h12v17l-6-4-6 4z"/>',repeat:'<path d="m17 2 4 4-4 4"/><path d="M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4"/><path d="M21 13v2a3 3 0 0 1-3 3H3"/>',volume:'<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>',image:'<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',play:'<rect x="3" y="3" width="18" height="18" rx="4"/><path d="m10 8 6 4-6 4z"/>',crown:'<path d="m2 7 5 4 5-7 5 7 5-4-2 13H4L2 7Z"/><path d="M4 20h16"/>'};return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(paths[name]||'')+'</svg>'}
let homeFeedRefreshing=false,homePullStartY=0,homePullTracking=false,homePullClaimed=false;
function resetHomePullIndicator(){
 const indicator=$('#home-refresh-indicator');
 if(!indicator)return;
 indicator.classList.remove('is-pulling','is-refreshing');
 indicator.style.height='0px';
}
async function refreshHomeFeed(){
 if(homeFeedRefreshing||activeTab!=='home')return;
 scrollHomeToTop();
 homeFeedRefreshing=true;
 const button=$('[data-action="refresh-feed"]');
 const indicator=$('#home-refresh-indicator');
 button?.classList.add('is-refreshing');
 indicator?.classList.remove('is-pulling');
 indicator?.classList.add('is-refreshing');
 if(indicator)indicator.style.height='48px';
 try{
  if(authUser)await loadCloudPosts();else await restoreMyPosts();
  restoreSocialState();
  renderFeed();
  renderStories();
  scrollHomeToTop();
  haptic('light');
 }catch(error){console.warn('1WORLD feed refresh:',error)}
 finally{
  window.setTimeout(()=>{homeFeedRefreshing=false;button?.classList.remove('is-refreshing');resetHomePullIndicator()},520);
 }
}
/* Only a deliberate downward pull from the top edge can refresh Home.
   Normal vertical swipes remain native scrolling on Android and iOS. */
document.addEventListener('touchstart',e=>{
 homePullTracking=false;homePullClaimed=false;
 if(activeTab!=='home'||homeFeedRefreshing||$('#modal')?.classList.contains('open')||e.touches.length!==1)return;
 if(e.target.closest('input,textarea,select,button,a,.stories-rail,.horizontal-scroll,[data-tab]'))return;
 const shell=$('.app-shell'),main=$('.main-content'),root=document.scrollingElement;
 /* The real scroll container is .main-content (not window or #app).
    Never classify a normal in-feed swipe as pull-to-refresh. */
 const atTop=(!main||main.scrollTop<=1)&&
  (window.scrollY||window.pageYOffset||0)<=1&&
  (!root||root.scrollTop<=1)&&(!shell||shell.scrollTop<=1);
 if(atTop){homePullStartY=e.touches[0].clientY;homePullTracking=true}
},{passive:true});
document.addEventListener('touchmove',e=>{
 if(!homePullTracking||activeTab!=='home'||!e.touches.length||homeFeedRefreshing)return;
 const distance=e.touches[0].clientY-homePullStartY;
 if(distance<0){homePullTracking=false;resetHomePullIndicator();return}
 if(distance<14)return;
 if(e.cancelable)e.preventDefault();
 homePullClaimed=true;
 const indicator=$('#home-refresh-indicator');
 if(!indicator)return;
 const reveal=Math.min(64,Math.max(0,distance*.48));
 indicator.style.height=reveal+'px';
 indicator.classList.toggle('is-pulling',reveal>5);
},{passive:false});
document.addEventListener('touchend',e=>{
 if(!homePullTracking)return;
 homePullTracking=false;
 if(activeTab!=='home'||!e.changedTouches.length){resetHomePullIndicator();return}
 const distance=e.changedTouches[0].clientY-homePullStartY;
 if(homePullClaimed&&distance>=110)refreshHomeFeed();else resetHomePullIndicator();
 homePullClaimed=false;
},{passive:true});
document.addEventListener('touchcancel',()=>{homePullTracking=false;homePullClaimed=false;if(!homeFeedRefreshing)resetHomePullIndicator()},{passive:true});
function renderFeed(){const all=[...myPosts,...posts].filter(p=>!String(p.mediaType||'').startsWith('video')).sort((a,b)=>(Date.parse(b.createdAt||b.time||'')||0)-(Date.parse(a.createdAt||a.time||'')||0));const list=feedMode==='following'?all.filter(p=>p.user==='@'+myHandle||(p.authorId&&following.has(String(p.authorId)))):all;$('#feed').innerHTML=list.length?list.map(p=>'<article class="post-card" data-post="'+p.id+'"><div class="post-head">'+avatar(p.initial,p.photo)+'<div class="post-author"><strong><button type="button" class="post-author-link" data-post-author="'+esc(p.user||'')+'" data-post-author-id="'+esc(p.authorId||'')+'">'+esc(p.name)+' <span class="verified">✓</span></button></strong><small>'+esc(p.place||'1WORLD')+' · '+esc(postTime(p.createdAt,p.time))+'</small></div><button class="more-button" data-post-menu="'+p.id+'" aria-label="Post options">···</button></div><p class="post-copy">'+esc(p.text)+'</p>'+(p.image?'<img class="post-media" src="'+esc(p.image)+'" alt="Post by '+esc(p.name)+'" loading="lazy">':'<div class="post-art"><span>'+esc(p.art||'A MOMENT TO REMEMBER')+'</span></div>')+'<div class="post-actions"><button class="post-action '+(p.liked?'liked':'')+'" data-like="'+p.id+'" aria-label="Like">'+icon('heart')+'<span>'+(p.likes+(p.liked?1:0))+'</span></button><button class="post-action" data-comment="'+p.id+'" aria-label="Comment">'+icon('comment')+'<span>'+p.comments.length+'</span></button><button class="post-action post-share" data-share="'+p.id+'" aria-label="Share">'+icon('send')+'</button><button class="post-action post-save '+(p.saved?'is-saved':'')+'" data-save="'+esc(p.id)+'" aria-label="'+(p.saved?'Remove saved post':'Save post')+'" aria-pressed="'+String(!!p.saved)+'">'+saveSvg+'</button></div></article>').join(''):'<div class="empty-state">Your Following feed is ready. Follow creators in Discover to see their posts here.</div>'}

function findUserContent(kind,id){
 if(kind==='post')return myPosts.find(p=>String(p.id)===String(id))||null;
 return userReels.find(r=>String(r.id)===String(id))||[...myPosts,...posts].find(p=>String(p.id)===String(id)&&String(p.mediaType||'').startsWith('video')&&authUser&&String(p.authorId||'')===String(authUser.id)?{...p,video:true,cloud:true}:null)||null;
}
function openContentOptions(kind,id){
 const item=findUserContent(kind,id);
 if(!item){
  if(kind==='post')openModal('<h2 id="modal-title">Post options</h2><button type="button" class="modal-secondary" id="report-post" data-id="'+esc(id)+'">Report post</button><p>Help keep 1WORLD welcoming.</p>');
  return;
 }
 const label=kind==='reel'?'reel':'post';
 openModal('<div class="content-options-sheet"><span class="content-options-grip"></span><p class="content-options-kicker">YOUR '+(kind==='reel'?'REEL':'POST')+'</p><h2 id="modal-title">Manage your '+label+'</h2><button type="button" class="content-option-row" data-content-edit="'+kind+'" data-id="'+esc(id)+'"><span class="content-option-icon">'+uiIcon('edit')+'</span><span><b>Edit caption</b><small>Change only the text</small></span><span class="content-option-chevron">›</span></button><button type="button" class="content-option-row danger" data-content-delete="'+kind+'" data-id="'+esc(id)+'"><span class="content-option-icon">'+uiIcon('delete')+'</span><span><b>Delete '+label+'</b><small>Remove it from your profile</small></span><span class="content-option-chevron">›</span></button><button type="button" class="content-options-cancel" data-action="close-modal">Cancel</button></div>');
}
function openReelOptions(id){
 const reel=reelItems().find(item=>String(item.id)===String(id));
 if(!reel){toast('This reel is no longer available');return}
 const owner=!!authUser&&String(reel.authorId||'')===String(authUser.id);
 if(owner){openContentOptions('reel',id);return}
 if(!authUser){toast('Sign in to report a reel');return}
 openModal('<div class="content-options-sheet"><span class="content-options-grip"></span><p class="content-options-kicker">1WORLD · COMMUNITY SAFETY</p><h2 id="modal-title">Reel options</h2><button type="button" class="content-option-row danger" id="report-reel" data-id="'+esc(id)+'"><span class="content-option-icon">'+uiIcon('report')+'</span><span><b>Report reel</b><small>Send this reel to our review team</small></span><span class="content-option-chevron">›</span></button><button type="button" class="content-options-cancel" data-action="close-modal">Cancel</button></div>');
}
function openReelReportForm(id){
 if(!authUser){toast('Sign in to report a reel');return}
 if(!/^[0-9a-f]{8}-[0-9a-f-]{27,}$/i.test(String(id))){toast('Only published 1WORLD reels can be reported');return}
 openModal('<div class="report-form"><p class="content-options-kicker">1WORLD · SAFETY</p><h2 id="modal-title">Report this reel</h2><p>Tell us why this reel should be reviewed. Your report is private.</p><label for="report-reason">Reason</label><select id="report-reason"><option value="">Choose a reason</option><option value="Spam">Spam or misleading content</option><option value="Harassment">Harassment or bullying</option><option value="Hate">Hate or abusive content</option><option value="Nudity">Nudity or sexual content</option><option value="Violence">Violence or dangerous content</option><option value="False information">False information</option><option value="Other">Something else</option></select><label for="report-details">Additional details (optional)</label><textarea id="report-details" maxlength="700" rows="3" placeholder="Add details to help our review team…"></textarea><button type="button" class="modal-primary" id="submit-reel-report" data-id="'+esc(id)+'">Submit report</button></div>');
}
function openPostReportForm(id){
 if(!authUser){toast('Sign in to report a post');return}
 if(!/^[0-9a-f]{8}-[0-9a-f-]{27,}$/i.test(String(id))){toast('Only published 1WORLD posts can be reported');return}
 openModal('<div class="report-form"><p class="content-options-kicker">1WORLD · SAFETY</p><h2 id="modal-title">Report this post</h2><p>Tell us why this post should be reviewed. Your report is private.</p><label for="report-reason">Reason</label><select id="report-reason"><option value="">Choose a reason</option><option value="Spam">Spam or misleading content</option><option value="Harassment">Harassment or bullying</option><option value="Hate">Hate or abusive content</option><option value="Nudity">Nudity or sexual content</option><option value="Violence">Violence or dangerous content</option><option value="False information">False information</option><option value="Other">Something else</option></select><label for="report-details">Additional details (optional)</label><textarea id="report-details" maxlength="700" rows="3" placeholder="Add details to help our review team…"></textarea><button type="button" class="modal-primary" id="submit-post-report" data-id="'+esc(id)+'">Submit report</button></div>');
}
async function submitPostReport(id,button,kind='post'){
 if(!authUser){toast('Sign in to report a '+kind);return}
 const reason=$('#report-reason')?.value||'',details=$('#report-details')?.value.trim()||'';
 if(!reason){toast('Please choose a reason');return}
 if(!/^[0-9a-f]{8}-[0-9a-f-]{27,}$/i.test(String(id))){toast('This '+kind+' cannot be reported');return}
 const sb=authClient();if(!sb){toast('Report service is unavailable. Refresh and try again.');return}
 button.disabled=true;button.textContent='Submitting…';
 try{
  const {error}=await sb.from('reports').insert({reporter_id:authUser.id,target_type:kind==='reel'?'reel':'post',target_id:id,reason:details?(reason+': '+details):reason});
  if(error)throw error;
  closeModal();toast('Report submitted. Thank you for helping keep 1WORLD safe.');haptic('success');
 }catch(error){
  console.error('1WORLD post report:',error);
  button.disabled=false;button.textContent='Submit report';
  toast('Report could not be submitted: '+(error?.message||'Please try again').slice(0,100));
 }
}
function openCaptionEditor(kind,id){
 const item=findUserContent(kind,id);if(!item){toast('This content is no longer available');return}
 const label=kind==='reel'?'reel':'post';
 openModal('<div class="caption-editor"><p class="content-options-kicker">EDIT YOUR '+(kind==='reel'?'REEL':'POST')+'</p><h2 id="modal-title">Edit caption</h2><label for="edit-content-caption">Caption</label><textarea id="edit-content-caption" maxlength="500" placeholder="Write a caption…">'+esc(item.text||'')+'</textarea><div class="caption-editor-footer"><span>Only the caption can be changed</span><span id="edit-caption-count">'+String(item.text||'').length+'/500</span></div><button type="button" class="modal-primary" data-caption-save="'+kind+'" data-id="'+esc(id)+'">Save changes</button></div>');
 const field=$('#edit-content-caption'),count=$('#edit-caption-count');
 field?.addEventListener('input',()=>{count.textContent=field.value.length+'/500'});
}
async function saveEditedCaption(kind,id){
  const item=findUserContent(kind,id),field=$('#edit-content-caption');if(!item||!field)return;
  const caption=field.value.trim(),button=$('[data-caption-save]');
  if(button){button.disabled=true;button.textContent='Saving…'}
  try{
   const cloudContent=!!authUser&&String(item.authorId||'')===String(authUser.id)&&/^[0-9a-f]{8}-[0-9a-f-]{27,}$/i.test(String(id));
   if(cloudContent){
    const sb=authClient();if(!sb)throw new Error('Account service unavailable.');
    const {data,error}=await sb.from('posts').update({body:caption}).eq('id',id).eq('author_id',authUser.id).select('id').maybeSingle();
    if(error)throw error;if(!data)throw new Error('You can only edit your own content.');
    item.text=caption;await loadCloudPosts();
   }else{
    item.text=caption;
    if(kind==='post')saveMyPosts();else saveUserReels();
   }
   closeModal();renderAll();toast('Caption updated');
  }catch(error){console.error('1WORLD caption update:',error);if(button){button.disabled=false;button.textContent='Save changes'}toast('Caption could not be saved: '+String(error?.message||'Please try again').slice(0,90))}
 }
function confirmContentDelete(kind,id){
 const label=kind==='reel'?'reel':'post';
 openModal('<div class="content-delete-confirm"><div class="content-delete-symbol">!</div><h2 id="modal-title">Delete this '+label+'?</h2><p>This will permanently remove it from your 1WORLD profile on this device.</p><button type="button" class="content-delete-action" data-content-delete-confirm="'+kind+'" data-id="'+esc(id)+'">Delete '+label+'</button><button type="button" class="content-options-cancel" data-action="close-modal">Keep it</button></div>');
}
async function deleteStoredMedia(key){
 if(!key)return;
 try{const db=await openPhotoDb();await new Promise((resolve,reject)=>{const tx=db.transaction(PHOTO_STORE,'readwrite');tx.objectStore(PHOTO_STORE).delete(key);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error||new Error('Media delete failed'));tx.onabort=()=>reject(tx.error||new Error('Media delete cancelled'))})}catch(error){console.warn('1WORLD media cleanup:',error)}
}
async function deleteUserContent(kind,id){
  const item=findUserContent(kind,id);if(!item){closeModal();return}
  const button=$('[data-content-delete-confirm]');if(button){button.disabled=true;button.textContent='Deleting…'}
  try{
   const isCloudContent=!!authUser&&String(item.authorId||'')===String(authUser.id)&&/^[0-9a-f]{8}-[0-9a-f-]{27,}$/i.test(String(id));
   if(isCloudContent){
    const sb=authClient();if(!sb)throw new Error('Account service unavailable.');
    const {error}=await sb.from('posts').delete().eq('id',id).eq('author_id',authUser.id);
    if(error)throw error;
    const url=String(item.image||''),match=url.match(/\/storage\/v1\/object\/(?:public|sign)\/post-media\/(.+?)(?:\?|$)/);
    if(match){
     try{const path=decodeURIComponent(match[1]);const {error:mediaError}=await sb.storage.from('post-media').remove([path]);if(mediaError)console.warn('1WORLD media cleanup:',mediaError)}catch(mediaError){console.warn('1WORLD media cleanup:',mediaError)}
    }
    myPosts=myPosts.filter(p=>String(p.id)!==String(id));posts=posts.filter(p=>String(p.id)!==String(id));
    delete reelSocial[String(id)];saveReelSocial();await loadCloudPosts();
   }else if(kind==='post'){
    myPosts=myPosts.filter(p=>String(p.id)!==String(id));
    await deleteStoredMedia(item.mediaKey);
    if(item.image&&String(item.image).startsWith('blob:'))URL.revokeObjectURL(item.image);
    saveMyPosts();
   }else{
    userReels=userReels.filter(r=>String(r.id)!==String(id));
    await deleteStoredMedia(item.mediaKey);await deleteStoredMedia(item.posterKey);
    if(item.image&&String(item.image).startsWith('blob:'))URL.revokeObjectURL(item.image);
    if(item.poster&&String(item.poster).startsWith('blob:'))URL.revokeObjectURL(item.poster);
    delete reelSocial[String(id)];saveReelSocial();saveUserReels();
   }
   closeModal();renderAll();toast(kind==='reel'?'Reel deleted':'Post deleted');
  }catch(error){console.error('1WORLD delete content:',error);if(button){button.disabled=false;button.textContent='Try again'}toast('Could not delete: '+String(error?.message||'Please try again').slice(0,100))}
 }
async function loadCloudPeople(){const sb=authClient(),user=authUser;if(!sb||!user){discoverProfiles=[];following.clear();renderPeople();return}const [{data:profiles,error:profileError},{data:edges,error:followError}]=await Promise.all([sb.from('profiles').select('id,username,display_name,bio,avatar_url').neq('id',user.id).order('created_at',{ascending:false}).limit(60),sb.from('follows').select('following_id').eq('follower_id',user.id)]);if(profileError)throw profileError;if(followError)throw followError;discoverProfiles=Array.isArray(profiles)?profiles:[];await Promise.all(discoverProfiles.map(async p=>{if(p.avatar_url){const raw=p.avatar_url;try{p.avatar_url=await signedStorageUrl(raw)}catch(error){console.warn('1WORLD creator avatar URL:',p.id,error);p.avatar_url=raw}}}));following=new Set((Array.isArray(edges)?edges:[]).map(edge=>String(edge.following_id)));renderPeople()}
async function searchDiscoverPeople(rawQuery,sequence){
 const sb=authClient(),user=authUser,query=String(rawQuery||'').trim();
 if(!sb||!user||!query||sequence!==discoverSearchSeq)return;
 const fields='id,username,display_name,bio,avatar_url',handle=query.replace(/^@+/,'').trim().toLowerCase();
 try{
  const exact=handle?await sb.from('profiles').select(fields).ilike('username',handle).neq('id',user.id).limit(1):{data:[],error:null};
  if(exact.error)throw exact.error;
  let results=Array.isArray(exact.data)?exact.data:[];
  if(!results.length){
   const cleanQuery=query.replace(/^@+/,'');
   const namePattern='%'+cleanQuery+'%',handlePattern='%'+handle+'%';
   const [byName,byHandle]=await Promise.all([
    sb.from('profiles').select(fields).ilike('display_name',namePattern).neq('id',user.id).order('display_name',{ascending:true}).limit(25),
    sb.from('profiles').select(fields).ilike('username',handlePattern).neq('id',user.id).order('username',{ascending:true}).limit(25)
   ]);
   if(byName.error)throw byName.error;if(byHandle.error)throw byHandle.error;
   const unique=new Map();[...(byName.data||[]),...(byHandle.data||[])].forEach(p=>{if(p?.id)unique.set(String(p.id),p)});
   results=[...unique.values()].sort((a,b)=>{
    const score=p=>{const n=String(p.display_name||'').toLowerCase(),h=String(p.username||'').toLowerCase(),q=query.toLowerCase();return h===handle?0:n===q?1:n.startsWith(q)?2:h.startsWith(handle)?3:4};
    return score(a)-score(b)||String(a.display_name||'').localeCompare(String(b.display_name||''));
   }).slice(0,30);
  }
  if(sequence!==discoverSearchSeq)return;
  const ids=results.map(p=>String(p.id));
  const edges=ids.length?await sb.from('follows').select('following_id').eq('follower_id',user.id).in('following_id',ids):{data:[],error:null};
  if(edges.error)throw edges.error;
  if(sequence!==discoverSearchSeq)return;
  results=await Promise.all(results.map(async p=>{if(p.avatar_url){const raw=p.avatar_url;try{p.avatar_url=await signedStorageUrl(raw)}catch(error){console.warn('1WORLD search avatar URL:',p.id,error);p.avatar_url=raw}}return p}));
  if(sequence!==discoverSearchSeq)return;
  discoverSearchResults=results;
  (edges.data||[]).forEach(edge=>following.add(String(edge.following_id)));
  renderPeople();
 }catch(error){if(sequence!==discoverSearchSeq)return;console.error('1WORLD people search:',error);$('#people').innerHTML='<div class="empty-state">Search could not load right now. Please try again.</div>'}
}
function handleDiscoverSearch(){
 const query=$('#discover-search')?.value||'';
 if(discoverSearchTimer)clearTimeout(discoverSearchTimer);
 const sequence=++discoverSearchSeq;
 if(!query.trim()){discoverSearchResults=null;renderPeople();return}
 $('#people').innerHTML='<div class="empty-state">Searching 1WORLD members…</div>';
 discoverSearchTimer=setTimeout(()=>searchDiscoverPeople(query,sequence),260);
}
function renderPeople(){
 const q=($('#discover-search').value||'').trim(),source=discoverSearchResults||discoverProfiles;
 const list=discoverSearchResults?source:source.filter(p=>(String(p.display_name||'')+' '+String(p.username||'')+' '+(p.bio||'')).toLowerCase().includes(q.toLowerCase()));
 $('#people').innerHTML=list.map(p=>'<div class="creator-row"><button type="button" class="creator-avatar-open" data-member-profile="'+esc(p.username)+'" data-member-profile-id="'+esc(p.id)+'" aria-label="Open '+esc(p.username)+' profile">'+(p.avatar_url?'<img class="avatar" src="'+esc(p.avatar_url)+'" alt="">':avatar((p.display_name||p.username||'1').charAt(0).toUpperCase()))+'</button><div class="creator-info"><button type="button" class="member-profile-link" data-member-profile="'+esc(p.username)+'" data-member-profile-id="'+esc(p.id)+'">'+esc(p.display_name||p.username)+'</button><button type="button" class="member-username-link" data-member-profile="'+esc(p.username)+'" data-member-profile-id="'+esc(p.id)+'">@'+esc(p.username)+'</button>'+(p.bio?'<small>'+esc(p.bio)+'</small>':'')+'</div><button class="follow-button '+(following.has(String(p.id))?'following':'')+'" data-follow="'+esc(p.id)+'">'+(following.has(String(p.id))?'Following':'Follow')+'</button></div>').join('')||'<div class="empty-state">'+(q?'No matching 1WORLD profiles found. Try another name or username.':authUser?'No other 1WORLD members found yet.':'Sign in to discover 1WORLD members.')+'</div>';
}
function renderDiscoverPosts(){$('#discover-posts').innerHTML=[...myPosts,...posts].filter(p=>p.image).map(p=>'<button class="discover-tile" data-open-post="'+p.id+'"><img src="'+esc(p.image)+'" loading="lazy" alt="Explore post"></button>').join('')}
function reelItems(){const cloud=[...myPosts,...posts].filter(p=>String(p.mediaType||'').startsWith('video')&&p.image).map(p=>({...p,video:true,cloud:/^[0-9a-f]{8}-[0-9a-f-]{27,}$/i.test(String(p.id)),user:p.user||'@'+myHandle}));const merged=[...cloud,...userReels.filter(r=>!cloud.some(p=>String(p.id)===String(r.id))).map(r=>({...r,user:r.user||'@'+myHandle,authorName:r.authorName||myName}))];return merged.map(r=>({...r,...reelState(r.id)}))}
function reelAuthor(r){const own=!!authUser&&String(r.authorId||'')===String(authUser.id);if(own)return {name:r.authorName||r.name||myName,user:r.user||'@'+myHandle,initial:(r.authorName||r.name||myName||'A').charAt(0).toUpperCase(),photo:avatarUrl||r.photo||'',bio:myBio,own:true};const c=creators.find(x=>x.user===r.user);return c?{...c,photo:photo(c.photo),own:false}:{name:r.name||r.authorName||r.user||'1WORLD creator',user:r.user||'@creator',initial:r.initial||(r.name||'1').charAt(0).toUpperCase(),photo:r.photo||'',bio:'Creator on 1WORLD',own:false}}
async function openReelCreatorProfile(user,userId){
 if(authUser&&userId&&String(userId)===String(authUser.id)){closeModal();go('profile');return}
 if(user==='@'+myHandle){closeModal();go('profile');return}
 const username=String(user||'').replace(/^@/,'').trim();
 if(!username&&!userId){toast('Profile is not available');return}
 const sb=authClient();let c=null;
 if(sb){
  try{
   const fields='id,username,display_name,bio,avatar_url,cover_url,website_url';
   if(userId){const byId=await sb.from('profiles').select(fields).eq('id',userId).maybeSingle();if(byId.error)throw byId.error;c=byId.data}
   if(!c){const byUsername=await sb.from('profiles').select(fields).ilike('username',username).maybeSingle();if(byUsername.error)throw byUsername.error;c=byUsername.data}
  }catch(error){console.warn('1WORLD public profile lookup:',error)}
 }
 if(!c){toast('This member profile could not be found');return}
 const own=!!authUser&&String(c.id||'')===String(authUser.id);
 if(own){closeModal();go('profile');return}
 const isFollowing=!!c.id&&following.has(String(c.id));
 let avatarSrc=c.avatar_url||'',coverSrc='';
 try{
  if(avatarSrc)avatarSrc=await signedStorageUrl(avatarSrc);
  // A public profile may display only the cover uploaded by that same profile owner.
  // No fallback to the signed-in user's cover or a decorative placeholder.
  if(c.cover_url)coverSrc=await signedStorageUrl(c.cover_url);
 }catch(error){console.warn('1WORLD public profile media:',error)}
 let creatorPosts=posts.filter(p=>String(p.authorId||p.author_id||'')===String(c.id));
 let postCount=creatorPosts.length,followersCount=0,followingCount=0;
 if(sb&&c.id){
  const counts=await Promise.all([
   sb.from('posts').select('id',{count:'exact',head:true}).eq('author_id',c.id),
   sb.from('follows').select('follower_id',{count:'exact',head:true}).eq('following_id',c.id),
   sb.from('follows').select('following_id',{count:'exact',head:true}).eq('follower_id',c.id)
  ]);
  if(!counts[0].error&&Number.isFinite(counts[0].count))postCount=counts[0].count;
  if(!counts[1].error)followersCount=counts[1].count||0;
  if(!counts[2].error)followingCount=counts[2].count||0;
 }
 const grid=creatorPosts.length?'<div class="public-profile-grid">'+creatorPosts.map(p=>'<button class="profile-tile" data-creator-post="'+esc(p.id)+'">'+(p.image?'<img src="'+esc(p.image)+'" alt="">':'<span>'+esc(p.text||p.body||'')+'</span>')+'</button>').join('')+'</div>':'<div class="public-profile-empty"><span class="public-profile-empty-icon">'+icon('image')+'</span><strong>No posts yet.</strong><small>When '+esc(c.display_name||c.username)+' shares posts, they’ll appear here.</small></div>';
 const avatarMarkup=avatarSrc?'<img class="public-profile-avatar" src="'+esc(avatarSrc)+'" alt="" draggable="false">':'<div class="public-profile-avatar public-profile-avatar-fallback">'+esc((c.display_name||c.username||'1').charAt(0).toUpperCase())+'</div>';
 const followMarkup='<button type="button" class="follow-button creator-profile-follow '+(isFollowing?'following':'')+'" data-follow="'+esc(c.id||'')+'">'+(isFollowing?'Following':'Follow')+'</button>';
 const membershipMarkup=c.is_creator?'<button type="button" class="follow-button creator-membership-open" data-open-creator-membership="'+esc(c.id)+'" data-creator-username="'+esc(c.username)+'" data-creator-name="'+esc(c.display_name||c.username)+'" data-creator-avatar="'+esc(avatarSrc||'')+'">Subscribe</button>':'';
 openModal('<div class="public-profile-screen" data-profile-scroll data-profile-username="'+esc(c.username)+'" data-profile-user-id="'+esc(c.id||'')+'"><div class="public-profile-refresh-indicator" aria-live="polite"><span class="profile-refresh-spinner"></span><span>Refreshing profile…</span></div><div class="public-profile-topbar"><div class="public-profile-brand" aria-label="1WORLD"><span class="public-profile-brand-mark">1</span><span>WORLD</span></div></div><div class="public-profile-head"><div class="public-profile-overview">'+avatarMarkup+'<div class="public-profile-identity"><div class="public-profile-name"><h2>'+esc(c.display_name||c.username)+'</h2><p>@'+esc(c.username)+'</p></div><div class="public-profile-actions">'+followMarkup+membershipMarkup+'<button type="button" class="public-profile-refresh-button" data-refresh-profile aria-label="Refresh profile" title="Refresh profile">'+icon('repeat')+'</button></div></div></div><div class="public-profile-stats"><div><b>'+postCount+'</b><span>Posts</span></div><div><b data-profile-followers>'+followersCount+'</b><span>Followers</span></div><div><b data-profile-following>'+followingCount+'</b><span>Following</span></div></div>'+(c.bio?'<p class="public-profile-bio">'+esc(c.bio)+'</p>':'')+(c.website_url?'<a class="public-profile-website" href="'+esc(c.website_url)+'" target="_blank" rel="noopener">'+esc(c.website_url)+'</a>':'')+'</div><div class="public-profile-tabs"><button type="button" class="active" aria-label="Posts">'+icon('image')+'</button><button type="button" aria-label="Reels">'+icon('play')+'</button><button type="button" aria-label="Featured">'+icon('crown')+'</button></div><div class="public-profile-content">'+grid+'</div></div>');
 $('#modal').classList.add('public-profile-mode');
}


document.addEventListener('click',e=>{
 const target=e.target instanceof Element?e.target:e.target?.parentElement;
 const button=target?.closest('[data-open-creator-membership]');
 if(!button)return;
 e.preventDefault();e.stopPropagation();
 if(typeof window.openCreatorMembershipPlans==='function')window.openCreatorMembershipPlans(button.dataset.openCreatorMembership,button.dataset.creatorUsername,button.dataset.creatorName,button.dataset.creatorAvatar);
 else toast('Creator memberships are loading. Please try again.');
},true);

let publicProfilePullStartY=0,publicProfilePullTracking=false,publicProfilePullClaimed=false,publicProfilePullScreen=null,publicProfileRefreshing=false;
async function refreshPublicProfile(screen){
 if(publicProfileRefreshing||!screen)return;
 const username=screen.dataset.profileUsername||'';
 const userId=screen.dataset.profileUserId||'';
 if(!username&&!userId){toast('Could not identify this profile to refresh');return}
 publicProfileRefreshing=true;
 screen.classList.add('is-refreshing');
 const button=screen.querySelector('[data-refresh-profile]');
 if(button){button.disabled=true;button.setAttribute('aria-busy','true')}
 try{
  await openReelCreatorProfile('@'+username,userId);
  haptic('light');
 }catch(error){
  console.warn('1WORLD public profile refresh:',error);
  toast('Could not refresh this profile. Try again.');
 }finally{
  publicProfileRefreshing=false;
  const current=document.querySelector('#modal.public-profile-mode .public-profile-screen');
  if(current){current.classList.remove('is-refreshing');current.style.removeProperty('--profile-pull-distance')}
 }
}
document.addEventListener('click',e=>{
 const button=e.target instanceof Element?e.target.closest('[data-refresh-profile]'):null;
 if(!button)return;
 e.preventDefault();e.stopPropagation();
 refreshPublicProfile(button.closest('.public-profile-screen'));
},true);
document.addEventListener('touchstart',e=>{
 const target=e.target instanceof Element?e.target:null;
 const screen=target?.closest('#modal.public-profile-mode .public-profile-screen');
 publicProfilePullTracking=false;publicProfilePullClaimed=false;publicProfilePullScreen=null;
 if(!screen||publicProfileRefreshing||e.touches.length!==1)return;
 if(target.closest('button,a,input,textarea,select,[data-no-profile-refresh]'))return;
 if(screen.scrollTop<=1){
  publicProfilePullStartY=e.touches[0].clientY;
  publicProfilePullScreen=screen;
  publicProfilePullTracking=true;
 }
},{passive:true});
document.addEventListener('touchmove',e=>{
 if(!publicProfilePullTracking||!publicProfilePullScreen||!e.touches.length||publicProfileRefreshing)return;
 const screen=publicProfilePullScreen;
 if(!screen.isConnected||screen.scrollTop>1){publicProfilePullTracking=false;publicProfilePullScreen=null;return}
 const distance=e.touches[0].clientY-publicProfilePullStartY;
 if(distance<=0){publicProfilePullTracking=false;screen.classList.remove('is-pulling');return}
 if(distance<8)return;
 if(e.cancelable)e.preventDefault();
 publicProfilePullClaimed=true;
 screen.style.setProperty('--profile-pull-distance',Math.min(72,distance*.55)+'px');
 screen.classList.add('is-pulling');
},{passive:false});
document.addEventListener('touchend',e=>{
 if(!publicProfilePullTracking)return;
 publicProfilePullTracking=false;
 const screen=publicProfilePullScreen;
 const distance=e.changedTouches[0]?.clientY-publicProfilePullStartY||0;
 if(screen){screen.classList.remove('is-pulling');screen.style.removeProperty('--profile-pull-distance')}
 if(publicProfilePullClaimed&&distance>=68)refreshPublicProfile(screen);
 publicProfilePullClaimed=false;publicProfilePullScreen=null;
},{passive:true});
document.addEventListener('touchcancel',()=>{
 publicProfilePullTracking=false;publicProfilePullClaimed=false;
 if(publicProfilePullScreen){publicProfilePullScreen.classList.remove('is-pulling');publicProfilePullScreen.style.removeProperty('--profile-pull-distance')}
 publicProfilePullScreen=null;
},{passive:true});


function renderReels(){
 const items=reelItems();
 $('#reels-feed').innerHTML=items.map(r=>{
  const own=!!authUser&&String(r.authorId||'')===String(authUser.id);
  return '<article class="reel-card" data-reel-card="'+esc(r.id)+'"><div class="reel-card-open" role="button" tabindex="0" data-reel="'+esc(r.id)+'" aria-label="Open reel by '+esc(r.user)+'">'+(r.video?'<video src="'+esc(r.image)+'" '+(r.poster?'poster="'+esc(r.poster)+'" ':'')+'muted loop playsinline webkit-playsinline preload="metadata"></video>':'<img src="'+esc(r.image)+'" loading="lazy" alt="">')+'<span class="reel-info">'+esc(r.text||'A new moment')+'<small><button type="button" class="reel-grid-author" data-reel-author="'+esc(r.user)+'" data-reel-author-id="'+esc(r.authorId||'')+'">'+esc(r.user)+'</button></small></span>'+(r.video?'<span class="reel-video-indicator" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M9 5.8v12.4L19 12 9 5.8Z"/></svg></span>':'')+'</div>'+'</article>';
 }).join('');
 const cards=qsa('#reels-feed .reel-card');
 if('IntersectionObserver' in window){
  if(window.reelFeedObserver)window.reelFeedObserver.disconnect();
  window.reelFeedObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
   const v=entry.target.querySelector('video');if(!v)return;
   if(entry.isIntersecting&&entry.intersectionRatio>.6){v.play().catch(()=>{})}else v.pause();
  }),{root:$('#reels-feed'),threshold:[0,.6,1]});
  cards.forEach(card=>window.reelFeedObserver.observe(card));
 }else qsa('#reels-feed video').forEach(v=>{v.play().catch(()=>{})});
}
let activeReelViewerId=null;
let reelSwipeLocked=false;
function renderReelViewerSlide(r){
 const state=reelState(r.id),author=reelAuthor(r),rawCaption=String(r.text||'').trim(),captionText=(!rawCaption||rawCaption==='A new reel')?'':rawCaption,captionNeedsMore=captionText.length>48,captionPreview=captionText.slice(0,48).trimEnd();
 const media=r.video?'<video class="reel-viewer-media" data-reel-viewer-video="'+esc(r.id)+'" src="'+esc(r.image)+'" autoplay playsinline webkit-playsinline loop muted preload="metadata"></video><span class="reel-play-indicator" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 5h4v14H7zM14 5h4v14h-4z"/></svg></span>':'<img class="reel-viewer-media" src="'+esc(r.image)+'" alt="Reel by '+esc(r.user)+'">';
 return '<section class="reel-viewer" data-reel-slide="'+esc(r.id)+'"><div class="reel-viewer-stage">'+media+'<div class="reel-viewer-actions"><button class="reel-action '+(state.liked?'liked':'')+'" data-reel-like="'+esc(r.id)+'" aria-label="Like reel" aria-pressed="'+!!state.liked+'"><span class="reel-action-icon">'+icon('heart')+'</span><b data-reel-like-count>'+Number(state.likes||0)+'</b></button><button class="reel-action" data-reel-comment="'+esc(r.id)+'" aria-label="Comments"><span class="reel-action-icon">'+icon('comment')+'</span><b>'+state.comments.length+'</b></button><button class="reel-action" data-reel-share="'+esc(r.id)+'" aria-label="Share reel"><span class="reel-action-icon">'+icon('send')+'</span><b>Share</b></button>'+'<button type="button" class="reel-action reel-save-action '+(state.saved?'is-saved':'')+'" data-reel-save="'+esc(r.id)+'" aria-label="'+(state.saved?'Remove saved reel':'Save reel')+'" aria-pressed="'+String(!!state.saved)+'"><span class="reel-action-icon">'+saveSvg+'</span><b>Save</b></button>'+'<button type="button" class="reel-action reel-owner-menu" data-reel-menu="'+esc(r.id)+'" aria-label="More reel options"><span class="reel-action-icon reel-owner-menu-icon">···</span><b>More</b></button>'+'</div><div class="reel-viewer-caption"><button type="button" class="reel-author-link" data-reel-author="'+esc(author.user)+'" data-reel-author-id="'+esc(r.authorId||'')+'" aria-label="Open '+esc(author.name)+' profile">'+avatar(author.initial,author.photo)+'<b>'+esc(author.user)+'</b></button><div class="reel-caption-copy"><p class="reel-caption-text" data-reel-caption><span class="reel-caption-content" data-caption-preview="'+esc(captionNeedsMore?captionPreview+'…':captionText)+'" data-caption-full="'+esc(captionText)+'">'+(captionText?esc(captionNeedsMore?captionPreview+'…':captionText):'<span class="reel-no-caption">No caption on this reel</span>')+'</span>'+(captionNeedsMore?'<button type="button" class="reel-caption-more" data-reel-caption-toggle aria-expanded="false">See more</button>':'')+'</p></div></div></div></section>';
}
function setupReelViewerPlayback(track){
 if(window.reelViewerObserver)window.reelViewerObserver.disconnect();
 const slides=Array.from(track.querySelectorAll('[data-reel-slide]'));
 const playSlide=slide=>{
  const video=slide.querySelector('video[data-reel-viewer-video]');
  if(!video)return;
  video.muted=true;
  const markPortrait=()=>{if(video.videoWidth&&video.videoHeight&&video.videoWidth/video.videoHeight<1)video.classList.add('is-portrait');else video.classList.remove('is-portrait')};
  if(!video.dataset.metadataBound){video.addEventListener('loadedmetadata',markPortrait);video.dataset.metadataBound='1'}
  markPortrait();video.play().catch(()=>{});
 };
 window.reelViewerObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
   const slide=entry.target,video=slide.querySelector('video[data-reel-viewer-video]');
   if(entry.isIntersecting&&entry.intersectionRatio>=.65){activeReelViewerId=slide.dataset.reelSlide;playSlide(slide)}
   else if(video)video.pause();
  });
 },{root:track,threshold:[0,.25,.65,1]});
 slides.forEach(slide=>window.reelViewerObserver.observe(slide));
}
function openReelViewer(id){
 const items=reelItems(),index=items.findIndex(x=>String(x.id)===String(id));if(index<0)return;
 activeReelViewerId=items[index].id;
 const slides=items.map(renderReelViewerSlide).join('');
 openModal('<div class="reel-viewer-track" id="reel-viewer-track">'+slides+'</div>');
 $('#modal-panel .modal-close')?.remove();
 $('#modal').classList.add('reels-viewer-mode');
 enterReelFullscreen();syncTelegramViewport();
 const track=$('#reel-viewer-track');
 if(!track)return;
 // The stylesheet marks scroll-behavior:smooth!important. Override BOTH
 // snap and behavior while placing the track, or the browser animates from slide 1.
 track.style.setProperty('scroll-behavior','auto','important');
 track.style.setProperty('scroll-snap-type','none','important');
 track.style.setProperty('overflow-y','hidden','important');
 requestAnimationFrame(()=>{
  if(!track.isConnected)return;
  const pageHeight=track.clientHeight||window.innerHeight;
  track.scrollTop=index*pageHeight;
  void track.offsetHeight;
  activeReelViewerId=String(id);
  requestAnimationFrame(()=>{
   if(!track.isConnected)return;
   track.style.removeProperty('overflow-y');
   track.style.setProperty('scroll-snap-type','y mandatory','important');
   track.style.setProperty('scroll-behavior','smooth','important');
   setupReelViewerPlayback(track);
   const target=track.querySelector('[data-reel-slide="'+CSS.escape(String(id))+'"]');
   const video=target?.querySelector('video[data-reel-viewer-video]');
   video?.play?.().catch(()=>{});
  });
 });
}
function toggleReelPlayback(video){if(!video)return;const slide=video.closest('.reel-viewer'),indicator=slide?.querySelector('.reel-play-indicator');if(video.paused){video.play().catch(()=>{});slide?.classList.remove('reel-is-paused');if(indicator){indicator.classList.remove('show');indicator.classList.add('hide')}}else{video.pause();slide?.classList.add('reel-is-paused');if(indicator){indicator.classList.remove('hide');indicator.classList.add('show')}}}
function reelCommentModal(id){const viewer=Array.from(document.querySelectorAll('.reel-viewer')).find(el=>String(el.dataset.reelSlide)===String(id));if(!viewer)return;viewer.querySelector('.reel-comments-overlay')?.remove();const state=reelState(id);const rows=state.comments.map(c=>'<div class="ig-comment-row"><span class="ig-comment-avatar">'+esc(c.initial||'U')+'</span><div class="ig-comment-copy"><div><b>'+esc(c.username||'1world_member')+'</b> '+esc(commentText(c))+'</div><small>'+commentTime(c.createdAt)+'</small></div></div>').join('');const overlay=document.createElement('div');overlay.className='reel-comments-overlay';overlay.innerHTML='<div class="reel-comments-scrim" data-reel-comments-close></div><section class="reel-comments-sheet" role="dialog" aria-modal="true" aria-label="Reel comments"><div class="reel-comments-header"><span class="ig-comments-grip"></span><h2>Comments</h2><span class="ig-comments-total">'+state.comments.length+'</span><button type="button" class="reel-comments-close" data-reel-comments-close aria-label="Close comments">×</button></div><div class="ig-comments-list" id="comment-list">'+(rows||'<div class="ig-comments-empty">No comments yet.<br>Start the conversation.</div>')+'</div><form class="ig-comment-composer" id="comment-form" data-kind="reel" data-id="'+esc(id)+'"><span class="ig-your-avatar">'+esc((myName||'Y').charAt(0).toUpperCase())+'</span><textarea id="comment-input" maxlength="250" rows="1" enterkeyhint="send" placeholder="Add a comment…"></textarea><button class="ig-comment-send" type="submit" aria-label="Post comment"><svg viewBox="0 0 24 24"><path d="m21 3-7.5 18-3.2-7.3L3 10.5 21 3Z"/><path d="m10.3 13.7 4.2-4.2"/></svg></button></form></section>';viewer.appendChild(overlay);viewer.classList.add('has-reel-comments');requestAnimationFrame(()=>overlay.classList.add('visible'));const input=overlay.querySelector('#comment-input');if(input)requestAnimationFrame(()=>input.focus({preventScroll:true}))}
function closeReelComments(){const viewer=Array.from(document.querySelectorAll('.reel-viewer')).find(el=>String(el.dataset.reelSlide)===String(activeReelViewerId));const overlay=document.querySelector('.reel-comments-overlay');if(!overlay)return;overlay.classList.remove('visible');viewer?.classList.remove('has-reel-comments');setTimeout(()=>overlay.remove(),220);const v=viewer?.querySelector('video[data-reel-viewer-video]');if(v)v.play().catch(()=>{})}
function shareReel(id){const url=location.href.split('#')[0]+'#reel-'+encodeURIComponent(id);const data={title:'1WORLD Reel',text:'Watch this reel on 1WORLD',url};if(navigator.share){navigator.share(data).catch(error=>{if(error?.name!=='AbortError')toast('Sharing is unavailable right now')})}else if(navigator.clipboard?.writeText){navigator.clipboard.writeText(url).then(()=>toast('Reel link copied')).catch(()=>toast('Sharing is not available in this browser'))}else toast('Sharing is not available in this browser')}
function renderInbox(){const q=($('#message-search').value||'').toLowerCase();const list=cloudConversations.filter(c=>(c.name+' '+(c.last||'')).toLowerCase().includes(q));$('#conversations').innerHTML=inboxMode==='requests'?'<div class="empty-state">You’re all caught up. New message requests will appear here.</div>':list.length?list.map(c=>'<button class="conversation" data-chat-id="'+esc(c.id)+'">'+(c.avatar?'<img class="avatar" src="'+esc(c.avatar)+'" alt="">':avatar((c.name||'1').charAt(0).toUpperCase()))+'<span class="conversation-copy"><b>'+esc(c.name)+'</b><small>'+esc(c.last||'Start a conversation')+'</small></span><time>'+esc(c.time||'')+'</time></button>').join(''):'<div class="empty-state">'+(authUser?'No conversations yet. Start a new message.':'Sign in to see your messages.')+'</div>';$('.request-count').textContent='0';}
async function loadCloudConversations(){const sb=authClient();if(!sb||!authUser){cloudConversations=[];renderInbox();return}const {data:members,error}=await sb.from('conversation_members').select('conversation_id,user_id,profile:profiles!conversation_members_user_id_fkey(id,username,display_name,avatar_url)').order('joined_at',{ascending:true});if(error)throw error;await Promise.all((members||[]).map(async row=>{if(row.profile?.avatar_url)row.profile.avatar_url=await signedStorageUrl(row.profile.avatar_url)}));const groups=new Map();(members||[]).forEach(row=>{if(!groups.has(row.conversation_id))groups.set(row.conversation_id,[]);groups.get(row.conversation_id).push(row)});const ids=[...groups.keys()];if(!ids.length){cloudConversations=[];renderInbox();return}const [{data:convs,error:convError},{data:msgs,error:msgError}]=await Promise.all([sb.from('conversations').select('id,is_group,title,created_at').in('id',ids).order('created_at',{ascending:false}),sb.from('messages').select('id,conversation_id,sender_id,body,created_at').in('conversation_id',ids).order('created_at',{ascending:false}).limit(200)]);if(convError)throw convError;if(msgError)throw msgError;const latest=new Map();(msgs||[]).forEach(msg=>{if(!latest.has(msg.conversation_id))latest.set(msg.conversation_id,msg)});cloudConversations=(convs||[]).map(conv=>{const other=(groups.get(conv.id)||[]).find(row=>row.user_id!==authUser.id),p=other?.profile||{},last=latest.get(conv.id);return{id:conv.id,name:p.display_name||p.username||conv.title||'1WORLD member',username:p.username||'',avatar:p.avatar_url||'',last:last?.body||'Start a conversation',time:last?commentTime(last.created_at):'',otherUserId:other?.user_id||null}}).filter(c=>c.otherUserId);renderInbox()}
async function openDirectConversation(otherUserId){if(!authUser){toast('Sign in to send messages');return}const sb=authClient();if(!sb)return;try{const {data,error}=await sb.rpc('get_or_create_direct_conversation',{p_other_user:otherUserId});if(error)throw error;await loadCloudConversations();await chatModal(data)}catch(error){console.error('1WORLD open message:',error);toast(error.message||'Could not open conversation')}}
async function loadConversationMessages(conversationId){const sb=authClient();const {data,error}=await sb.from('messages').select('id,conversation_id,sender_id,body,created_at').eq('conversation_id',conversationId).order('created_at',{ascending:true}).limit(300);if(error)throw error;const area=$('#chat-history');if(!area)return;const dateKey=d=>{const p=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(d);const v={};p.forEach(x=>v[x.type]=x.value);return v.year+'-'+v.month+'-'+v.day};const todayKey=dateKey(new Date());const todayParts=todayKey.split('-').map(Number);const yesterdayDate=new Date(Date.UTC(todayParts[0],todayParts[1]-1,todayParts[2])-86400000);const yesterdayKey=yesterdayDate.getUTCFullYear()+'-'+String(yesterdayDate.getUTCMonth()+1).padStart(2,'0')+'-'+String(yesterdayDate.getUTCDate()).padStart(2,'0');let lastDay='';area.innerHTML=(data||[]).map(m=>{const d=new Date(m.created_at);const key=dateKey(d);const label=key===todayKey?'Today':key===yesterdayKey?'Yesterday':new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',day:'numeric',month:'short',year:'numeric'}).format(d);const separator=key!==lastDay?'<div class="chat-date-divider"><span>'+esc(label)+'</span></div>':'';lastDay=key;const time=new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',hour12:true}).format(d);return separator+'<div class="message-bubble '+(m.sender_id===authUser?.id?'mine':'')+'"><span class="message-text">'+esc(m.body)+'</span><time class="message-time">'+esc(time)+'</time></div>'}).join('')||'<p class="chat-empty-state">No messages yet. Say hello and start the conversation.</p>';area.scrollTop=area.scrollHeight}
async function chatModal(conversationId){const conv=cloudConversations.find(c=>c.id===conversationId);if(!conv){toast('Conversation not found');return}activeConversationId=conversationId;if(activeMessageChannel){await authClient()?.removeChannel(activeMessageChannel);activeMessageChannel=null}openModal('<div class="chat-head"><div class="chat-user-avatar">'+avatar((conv.name||'1').charAt(0).toUpperCase(),conv.avatar)+'</div><div class="chat-user-meta"><h2 id="modal-title">'+esc(conv.name)+'</h2><span>Private conversation</span></div></div><div class="chat-history" id="chat-history"><p class="chat-empty-state">Loading messages…</p></div><form id="send-message-form" class="chat-composer"><textarea id="chat-input" maxlength="10000" rows="1" placeholder="Message…" required></textarea><button class="chat-send-button" type="submit" aria-label="Send message"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M12 5l7 7-7 7"/></svg></button></form>');$('#modal').classList.add('chat-fullscreen');try{await loadConversationMessages(conversationId);const sb=authClient();activeMessageChannel=sb.channel('1world-chat-'+conversationId).on('postgres_changes',{event:'INSERT',schema:'public',table:'messages',filter:'conversation_id=eq.'+conversationId},()=>loadConversationMessages(conversationId).catch(err=>console.error('1WORLD realtime messages:',err))).subscribe()}catch(error){console.error('1WORLD load messages:',error);toast(error.message||'Could not load messages')}}

function renderLive(){const count=$('#live-count'),list=$('#live-list');if(!count||!list)return;count.textContent=liveRooms.length+' previews';list.innerHTML=liveRooms.length?liveRooms.map(r=>'<div class="live-room">'+avatar('1')+'<span class="live-room-info"><b>'+esc(r.title)+'</b><small>'+esc(r.access)+' · Local room preview</small></span><span class="live-tag live-tag-preview">PREVIEW</span></div>').join(''):'<div class="empty-state">No creators are live right now.<br>Start a room preview and invite your community.</div>'}
document.addEventListener('1world:open-live-host-profile',e=>{const d=e.detail||{};openReelCreatorProfile(d.username,d.userId).catch(error=>{console.warn('1WORLD live creator profile:',error);toast('Creator profile could not be opened')})});
function openProfileImageViewer(src,title){
 if(!src)return;
 openModal('<div class="profile-image-viewer"><h2 id="modal-title">'+esc(title)+'</h2><img src="'+esc(src)+'" alt="'+esc(title)+'"></div>');
}

function profilePostCard(p){
 const video=String(p.mediaType||'').startsWith('video/');
 const media=p.image?(video?'<video class="profile-post-media" src="'+esc(p.image)+'" controls playsinline preload="metadata"></video>':'<img class="profile-post-media" src="'+esc(p.image)+'" alt="Post by '+esc(p.name||myName)+'">'):'<div class="profile-post-art">'+esc(p.art||'A MOMENT TO REMEMBER')+'</div>';
 const own=p.user==='@'+myHandle;
 return '<article class="profile-post-slide" data-profile-post-slide="'+esc(p.id)+'"><header class="profile-post-head">'+avatar(p.initial||String(p.name||myName).charAt(0),p.photo||avatarUrl)+'<div><b><button type="button" class="post-author-link" data-post-author="'+esc(p.user||'@'+myHandle)+'" data-post-author-id="'+esc(p.authorId||authUser?.id||'')+'">'+esc(p.name||myName)+'</button></b><small>'+esc(p.place||p.user||'1WORLD')+' · '+esc(postTime(p.createdAt,p.time))+'</small></div>'+(own?'<button class="more-button" data-post-menu="'+esc(p.id)+'" aria-label="Post options">···</button>':'')+'</header>'+media+'<div class="profile-post-actions"><button class="post-action '+(p.liked?'liked':'')+'" data-like="'+esc(p.id)+'" aria-label="Like" aria-pressed="'+String(!!p.liked)+'">'+icon('heart')+'<span>'+(Number(p.likes||0)+(p.liked?1:0))+'</span></button><button class="post-action" data-comment="'+esc(p.id)+'" aria-label="Comment">'+icon('comment')+'<span>'+(p.comments||[]).length+'</span></button><button class="post-action post-share" data-share="'+esc(p.id)+'" aria-label="Share">'+icon('send')+'</button><button class="post-action post-save '+(p.saved?'is-saved':'')+'" data-save="'+esc(p.id)+'" aria-label="'+(p.saved?'Remove saved post':'Save post')+'" aria-pressed="'+String(!!p.saved)+'">'+saveSvg+'</button></div><p class="profile-post-caption"><b>'+esc(p.name||myName)+'</b> '+esc(p.text||p.art||'')+'</p></article>';
}
function openProfilePostViewer(items,startId){
 const list=Array.isArray(items)?items.filter(Boolean):[];
 if(!list.length){toast('No posts to show yet');return}
 const start=Math.max(0,list.findIndex(p=>String(p.id)===String(startId)));
 // Preserve the profile's original post order. The tapped post remains in its
 // real position (e.g. post 3 stays last), rather than rotating it to the top.
 openModal('<div class="profile-post-viewer" id="profile-post-viewer">'+list.map(profilePostCard).join('')+'</div>');
 $('#modal').classList.add('profile-posts-mode');
 const viewer=$('#profile-post-viewer');
 if(viewer){
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
   const selected=viewer.querySelector('[data-profile-post-slide="'+CSS.escape(String(startId))+'"]');
   if(selected)viewer.scrollTop=Math.max(0,selected.offsetTop);
  }));
 }
}
function renderProfile(){const own=myPosts.filter(p=>!String(p.mediaType||'').startsWith('video'));const cloudReels=myPosts.filter(p=>String(p.mediaType||'').startsWith('video')).map(p=>({...p,video:true,cloud:true}));const ownReels=[...cloudReels,...userReels.filter(r=>!cloudReels.some(p=>String(p.id)===String(r.id)))];$('.profile-avatar').innerHTML=avatarUrl?'<img src="'+esc(avatarUrl)+'" alt="Profile photo">':esc(myName[0]||'A');$('.mini-avatar').innerHTML=avatarUrl?'<img src="'+esc(avatarUrl)+'" alt="">':esc(myName[0]||'A');$('#profile-title').textContent=myName;$('.profile-handle').textContent='@'+myHandle;$('#profile-bio').textContent=myBio;const websiteEl=$('#profile-website');if(websiteEl){if(myWebsite){websiteEl.href=myWebsite;websiteEl.textContent=myWebsite.replace(/^https?:\/\//,'').replace(/\/$/,'');websiteEl.hidden=false}else{websiteEl.removeAttribute('href');websiteEl.textContent='';websiteEl.hidden=true}}$('#post-count').textContent=own.length;const reelCount=$('#reel-count');if(reelCount)reelCount.textContent=ownReels.length;const arr=profileMode==='posts'?own:profileMode==='saved'?[...myPosts,...posts].filter(p=>p.saved):profileMode==='reels'?ownReels:[];$('#profile-grid').innerHTML=arr.length?arr.map(p=>{const isReel=profileMode==='reels',isVideo=isReel?!!p.video:String(p.mediaType||'').startsWith('video/');const media=isVideo?(p.poster?'<img class="profile-tile-poster" src="'+esc(p.poster)+'" alt="Reel thumbnail" loading="eager">':'<video src="'+esc(p.image||'')+'" muted playsinline webkit-playsinline preload="metadata"></video>'):p.image?'<img src="'+esc(p.image)+'" alt="">':'<span>'+esc(p.art||p.text)+'</span>';return '<button class="profile-tile" '+(isReel?'data-reel="'+esc(p.id)+'"':'data-open-post="'+p.id+'"')+' aria-label="'+(isReel?'Open reel':'Open post')+'">'+media+'</button>'}).join(''):'<div class="empty-state" style="grid-column:1/-1">Your '+profileMode+' will appear here.</div>'}
function renderAll(){renderStories();renderFeed();renderPeople();renderDiscoverPosts();renderReels();renderInbox();renderLive();renderProfile()}
function composer(reel=false){
 if(mediaUrl){URL.revokeObjectURL(mediaUrl);mediaUrl=null}mediaType='';
 openModal('<div class="composer-head"><div><span class="composer-kicker">SHARE A MOMENT</span><h2 id="modal-title">'+(reel?'Create a reel':'Create a post')+'</h2><p>'+(reel?'A short video for your world.':'Share a photo, video or thought with your world.')+'</p></div><button class="composer-dismiss" data-action="close-modal" aria-label="Close">×</button></div><label class="composer-field-label" for="post-caption">Write a caption</label><div class="composer-caption-wrap"><textarea id="post-caption" maxlength="500" placeholder="What’s on your mind?"></textarea><span class="composer-counter" id="composer-counter">0/500</span></div><label class="composer-field-label" for="post-file">'+(reel?'Add video':'Add photo')+'</label><input id="post-file" type="file" accept="'+(reel?'video/*':'image/*')+'"><div id="media-preview-wrap"></div><button class="modal-primary composer-publish" id="publish-post" data-kind="'+(reel?'reel':'post')+'">'+(reel?'Publish reel':'Share with your world')+' <span aria-hidden="true">→</span></button>');
 $('#modal').classList.add('composer-mode');syncModalViewport();
 const caption=$('#post-caption'),counter=$('#composer-counter');
 /* Keep the native iOS textarea caret stable; do not call scrollIntoView on focus. */
 caption.addEventListener('input',()=>{counter.textContent=caption.value.length+'/500'});
 $('#post-file').addEventListener('change',e=>{
  const file=e.target.files[0];if(!file)return;
  const isVideo=file.type.startsWith('video/'),isImage=file.type.startsWith('image/');
  if(reel?!isVideo:!isImage){toast(reel?'Reels support videos only.':'Home posts support photos only. Add videos from Reels.');e.target.value='';return}
  if(mediaUrl)URL.revokeObjectURL(mediaUrl);mediaUrl=URL.createObjectURL(file);mediaType=file.type;
  $('#media-preview-wrap').innerHTML='<div class="composer-preview">'+(isVideo?'<video class="media-preview" controls playsinline src="'+mediaUrl+'"></video>':'<img class="media-preview" src="'+mediaUrl+'" alt="Selected media preview">')+'<span class="composer-file-ready">Ready to share</span></div>';
 });
}
function postTime(value,fallback=''){if(!value)return fallback||'Just now';const d=new Date(value);if(Number.isNaN(d.getTime()))return fallback||'Just now';const sec=Math.max(0,Math.floor((Date.now()-d.getTime())/1000));if(sec<60)return 'Just now';if(sec<3600){const n=Math.floor(sec/60);return n+'m ago'}if(sec<86400){const n=Math.floor(sec/3600);return n+(n===1?' hour ago':' hours ago')}if(sec<604800){const n=Math.floor(sec/86400);return n+(n===1?' day ago':' days ago')}return d.toLocaleDateString(undefined,{month:'short',day:'numeric',...(d.getFullYear()!==new Date().getFullYear()?{year:'numeric'}:{})})}
function commentTime(value){if(!value)return 'Earlier';const date=new Date(value);if(Number.isNaN(date.getTime()))return 'Earlier';const seconds=Math.max(0,Math.floor((Date.now()-date.getTime())/1000));if(seconds<45)return 'Just now';if(seconds<3600)return Math.floor(seconds/60)+'m';if(seconds<86400)return Math.floor(seconds/3600)+'h';const today=new Date(),sameYear=date.getFullYear()===today.getFullYear();if(seconds<172800)return 'Yesterday';return date.toLocaleDateString(undefined,{month:'short',day:'numeric',...(sameYear?{}:{year:'numeric'})})}
function commentText(comment){return typeof comment==='string'?comment:(comment?.text||'')}
function commentRowMarkup(c,i=0,postId=''){const legacy=typeof c==='string',name=legacy?(i===0?'maya.k':'1world_member'):(c.username||myHandle),initial=legacy?(i===0?'M':'W'):(c.initial||name.charAt(0).toUpperCase()),canDelete=!!(authUser&&c?.id&&c.authorId===authUser.id);return '<div class="ig-comment-row"><span class="ig-comment-avatar">'+esc(initial)+'</span><div class="ig-comment-copy"><div><b>'+esc(name)+'</b> '+esc(commentText(c))+'</div><small>'+commentTime(legacy?null:c.createdAt)+'</small></div>'+(canDelete?'<button type="button" class="ig-comment-delete" data-comment-delete="'+esc(c.id)+'" aria-label="Delete comment" data-comment-post="'+esc(postId)+'">Delete</button>':'')+'</div>'}
function commentModal(id){
  const p=posts.find(x=>String(x.id)===String(id))||myPosts.find(x=>String(x.id)===String(id));
  if(!p)return;
  if(!Array.isArray(p.comments))p.comments=[];
  const rows=p.comments.map((c,i)=>commentRowMarkup(c,i,id)).join('');
  const modal=$('#modal');
  /* Keep the profile post viewer underneath the comments sheet. The shared
     modal normally replaces its content, so preserve and restore it explicitly. */
  if(modal.classList.contains('profile-posts-mode')){
   /* Keep the selected post visible and place comments above it, like a native
      social-app bottom sheet. Do not replace the profile viewer's DOM. */
   modal.classList.add('profile-comments-open');
   const overlay=document.createElement('div');
   overlay.className='profile-comments-overlay';
   overlay.innerHTML='<button class="profile-comments-backdrop" data-action="close-modal" aria-label="Close comments"></button><section class="profile-comments-sheet" role="dialog" aria-label="Comments"><div class="profile-comments-grip"></div><button class="profile-comments-close" data-action="close-modal" aria-label="Close comments">×</button>'+ '<div class="ig-comments-top"><h2>Comments</h2><span class="ig-comments-total">'+p.comments.length+'</span></div><div class="ig-comments-list" id="comment-list">'+(rows||'<div class="ig-comments-empty">No comments yet.<br>Start the conversation.</div>')+'</div><form class="ig-comment-composer" id="comment-form" data-id="'+id+'"><span class="ig-your-avatar">'+esc((myName||'Y').charAt(0).toUpperCase())+'</span><textarea id="comment-input" maxlength="250" rows="1" enterkeyhint="send" placeholder="Add a comment…"></textarea><button class="ig-comment-send" type="submit" aria-label="Post comment"><svg viewBox="0 0 24 24"><path d="m21 3-7.5 18-3.2-7.3L3 10.5 21 3Z"/><path d="m10.3 13.7 4.2-4.2"/></svg></button></form></section>';
   $('#modal-panel').appendChild(overlay);
   document.body.classList.add('modal-open','comments-open');
   requestAnimationFrame(()=>$('#comment-input')?.focus({preventScroll:true}));
   return;
  }
  /* Clear stale viewport sizing, then apply comments mode BEFORE opening. */
  modal.style.removeProperty('height');
  modal.style.removeProperty('top');
  modal.classList.add('comments-mode');
  openModal('<div class="ig-comments-top"><span class="ig-comments-grip"></span><h2 id="modal-title">Comments</h2><span class="ig-comments-total">'+p.comments.length+'</span></div><div class="ig-comments-list" id="comment-list">'+(rows||'<div class="ig-comments-empty">No comments yet.<br>Start the conversation.</div>')+'</div><form class="ig-comment-composer" id="comment-form" data-id="'+id+'"><span class="ig-your-avatar">'+esc((myName||'Y').charAt(0).toUpperCase())+'</span><textarea id="comment-input" maxlength="250" rows="1" enterkeyhint="send" placeholder="Add a comment…"></textarea><button class="ig-comment-send" type="submit" aria-label="Post comment"><svg viewBox="0 0 24 24"><path d="m21 3-7.5 18-3.2-7.3L3 10.5 21 3Z"/><path d="m10.3 13.7 4.2-4.2"/></svg></button></form>');
}
function shareModal(id){const list=creators.filter(c=>following.has(c.user));const people=list.length?list.map(c=>'<label class="share-person"><input class="share-person-check" type="checkbox" value="'+esc(c.user)+'"><span class="share-person-avatar">'+(c.photo?'<img src="'+photo(c.photo)+'" alt="">':esc(c.initial))+'</span><span class="share-person-info"><b>'+esc(c.name)+'</b><small>'+esc(c.user)+'</small></span><span class="share-person-checkmark">✓</span></label>').join(''):'<div class="share-empty">Your Following list is empty.<br>Follow creators in Discover to share with them here.</div>';openModal('<div class="share-sheet-head"><span class="share-sheet-grip"></span><h2 id="modal-title">Share post</h2><p>Send this moment to people you follow, or continue to your iPhone share options.</p></div><div class="share-people-list">'+people+'</div><button class="modal-primary share-continue" data-share-next="'+esc(id)+'">Continue <span>→</span></button><p class="share-sheet-footnote">AirDrop, Messages, Mail and Notes appear in the next share sheet when supported by iOS.</p>')}
function editProfile(){openModal('<div class="edit-profile-layout"><div class="edit-profile-fields"><div class="edit-profile-heading"><span class="edit-profile-kicker">1WORLD <i></i> PERSONAL IDENTITY</span><h2 id="modal-title">Edit profile</h2><p>Make your profile feel unmistakably yours.</p></div><div class="edit-profile-form"><label for="edit-name">Name</label><input id="edit-name" maxlength="40" value="'+esc(myName)+'" autocomplete="name"><label for="edit-handle">Username</label><input id="edit-handle" maxlength="24" value="'+esc(myHandle)+'" autocomplete="username"><label for="edit-bio">Bio</label><textarea id="edit-bio" maxlength="160">'+esc(myBio)+'</textarea><label for="edit-website">Website link</label><div class="edit-website-field"><span aria-hidden="true">↗</span><input id="edit-website" type="text" inputmode="url" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="done" maxlength="300" placeholder="https://yourwebsite.com" value="'+esc(myWebsite)+'" autocomplete="url"><button type="button" id="clear-website" aria-label="Clear website link">×</button></div><div class="edit-website-tools"><small class="edit-profile-hint">Add your website, portfolio or social link.</small></div></div></div><div class="edit-profile-actions"><button class="modal-primary" id="save-profile" type="button"><span>Save changes</span><b aria-hidden="true">→</b></button></div></div>');$('#modal').classList.add('edit-profile-mode')}

function liveSetup(){openModal('<h2 id="modal-title">Start a live</h2><p>Set up your room and invite your community.</p><label for="live-title">Room title</label><input id="live-title" maxlength="80" placeholder="What are we talking about?"><label for="live-access">Who can join?</label><select id="live-access"><option>Everyone</option><option>Followers</option></select><button class="modal-primary" id="create-live">Create room preview</button>')}
document.addEventListener('click',function(e){const row=e.target.closest('[data-setting-action="subscriptions"]');if(!row)return;e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();if(typeof window.openCreatorSubscriptionsSettings==='function'){modalBackToSettings=true;window.openCreatorSubscriptionsSettings()}else{toast('Creator subscriptions are loading. Please try again.')}},true);
document.addEventListener('click',async e=>{
 const composerTab=e.target.closest('[data-composer-kind]');if(composerTab){composer(composerTab.dataset.composerKind==='reel');return}
 const profilePhoto=e.target.closest('.profile-avatar');
 if(profilePhoto){e.preventDefault();openProfileImageViewer(avatarUrl,'Profile photo');return}
 const profileCover=e.target.closest('.profile-cover');
 if(profileCover){e.preventDefault();openProfileImageViewer(coverUrl,'Cover photo');return}
 let t=e.target.closest('[data-tab]');if(t){e.preventDefault();go(t.dataset.tab);return}
 const a=e.target.closest('[data-action]')?.dataset.action;if(a){switch(a){case'compose':composer();break;case'compose-reel':composer(true);break;case'search':go('discover');$('#discover-search').focus();break;case'notifications':openNotificationCenter();break;case'notification-open-live':closeModal();go('live');break;case'notification-join-live':{const roomId=t.dataset.notificationJoin,notificationId=t.dataset.notificationId;if(notificationId&&authClient()&&authUser)authClient().from('notifications').update({read_at:new Date().toISOString()}).eq('id',notificationId).eq('recipient_id',authUser.id).then(()=>{});closeModal();window.dispatchEvent(new CustomEvent('1world:join-live',{detail:{roomId}}));break;}case'close-modal':closeModal();break;case'clear-search':$('#discover-search').value='';if(discoverSearchTimer)clearTimeout(discoverSearchTimer);discoverSearchSeq++;discoverSearchResults=null;renderPeople();break;case'clear-message-search':$('#message-search').value='';renderInbox();break;case'all-stories':openModal('<h2 id="modal-title">Stories</h2><p>Share a moment with your followers.</p><button class="modal-primary" id="add-story">Create your story</button>');break;case'all-trends':toast('All trending topics are shown below');break;case'refresh-people':renderPeople();toast('Creator list refreshed');break;case'refresh-feed':refreshHomeFeed();break;case'feed-options':toast('Feed preferences will be available with your account');break;case'reel-settings':toast('Reel preferences will be available with your account');break;case'start-live':window.dispatchEvent(new Event('1world:start-live'));break;case'new-message':openModal('<h2 id="modal-title">New message</h2><label for="new-person">Find a creator</label><input id="new-person" placeholder="Search creators"><div id="new-person-list"></div>');renderNewPeople();break;case'edit-profile':editProfile();break;case'settings':openSettings();break;case'account':openAccount();break;case'edit-avatar':openModal('<h2 id="modal-title">Profile photo</h2><label for="avatar-file">Choose a profile photo</label><input type="file" id="avatar-file" accept="image/*"><div id="avatar-preview-wrap"></div><button class="modal-primary" id="save-avatar">Save profile photo</button>');break;case'edit-cover':openModal('<h2 id="modal-title">Change cover</h2><label for="cover-file">Choose a cover photo</label><input type="file" id="cover-file" accept="image/*"><button class="modal-primary" id="save-cover">Apply cover preview</button>');break;case'copy-profile':navigator.clipboard?.writeText('https://1world.social/'+myHandle).then(()=>toast('Profile link copied')).catch(()=>toast('Copy is not available'));break;case'show-followers':openModal('<h2 id="modal-title">Followers</h2><p>Follower data will appear after account sync.</p><div class="empty-state">No real follower accounts are connected in this preview.</div>');break;case'show-following':openModal('<h2 id="modal-title">Following</h2>'+creators.filter(c=>following.has(c.user)).map(c=>'<div class="creator-row">'+avatar(c.initial,photo(c.photo))+'<div class="creator-info"><b>'+esc(c.name)+'</b><small>'+esc(c.user)+'</small></div><button class="follow-button following" data-follow="'+c.user+'">Following</button></div>').join('')+'<p>Follow creators from Discover to build this list.</p>');break;default:toast('This feature will be connected soon')}return}

 t=e.target.closest('[data-setting-action]');if(t){const action=t.dataset.settingAction;if(action==='subscriptions'){if(typeof window.openCreatorSubscriptionsSettings==='function'){modalBackToSettings=true;window.openCreatorSubscriptionsSettings()}else toast('Creator subscriptions are loading. Please try again.');return}closeModal();modalBackToSettings=true;if(action==='account')openAccount();else if(action==='avatar')openModal('<h2 id="modal-title">Profile photo</h2><label for="avatar-file">Choose a profile photo</label><input type="file" id="avatar-file" accept="image/*"><div id="avatar-preview-wrap"></div><button class="modal-primary" id="save-avatar">Save profile photo</button>');else if(action==='cover')openModal('<h2 id="modal-title">Change cover</h2><label for="cover-file">Choose a cover photo</label><input type="file" id="cover-file" accept="image/*"><button class="modal-primary" id="save-cover">Apply cover preview</button>');else if(action==='profile')editProfile();else modalBackToSettings=false;return}
 t=e.target.closest('[data-theme-choice]');if(t){appTheme=t.dataset.themeChoice==='dark'?'dark':'light';saveAppSettings();applyAppTheme();qsa('[data-theme-choice]').forEach(b=>b.classList.toggle('active',b.dataset.themeChoice===appTheme));haptic('light');toast(appTheme==='dark'?'Dark theme enabled':'Light theme enabled');return}
 t=e.target.closest('button[data-like]');if(t){e.preventDefault();e.stopPropagation();const p=posts.find(x=>String(x.id)===t.dataset.like)||myPosts.find(x=>String(x.id)===t.dataset.like);if(!p)return;const previousLiked=!!p.liked;p.liked=!previousLiked;saveSocialState();t.classList.toggle('liked',p.liked);t.setAttribute('aria-pressed',String(p.liked));const n=t.querySelector('span');if(n)n.textContent=p.likes+(p.liked?1:0);const svg=t.querySelector('svg');if(svg){svg.classList.remove('heart-pop');void svg.getBoundingClientRect();if(p.liked)svg.classList.add('heart-pop')}persistPostLikeChange(p,t,previousLiked);haptic('light');return}
 t=e.target.closest('[data-save]');if(t){const p=posts.find(x=>String(x.id)===String(t.dataset.save))||myPosts.find(x=>String(x.id)===String(t.dataset.save));if(!p)return;const previous=!!p.saved;p.saved=!previous;t.classList.toggle('is-saved',p.saved);t.setAttribute('aria-pressed',String(p.saved));t.setAttribute('aria-label',p.saved?'Remove saved post':'Save post');persistSavedPost(p,t,previous).then(ok=>{if(ok){renderFeed();renderProfile();toast(p.saved?'Saved to collection':'Removed from saved')}});return}
 t=e.target.closest('button[data-comment]');if(t){e.preventDefault();e.stopPropagation();commentModal(t.dataset.comment);return}
 t=e.target.closest('[data-follow]');if(t){const targetId=t.dataset.follow;if(!/^[0-9a-f]{8}-[0-9a-f-]{27,}$/i.test(targetId)){toast('Demo creators cannot be followed yet');return}if(!authUser){toast('Sign in to follow members');return}const wasFollowing=following.has(targetId);t.disabled=true;try{const sb=authClient();if(!sb)throw new Error('Account service unavailable.');const result=wasFollowing?await sb.from('follows').delete().eq('follower_id',authUser.id).eq('following_id',targetId):await sb.from('follows').insert({follower_id:authUser.id,following_id:targetId});if(result.error)throw result.error;if(wasFollowing)following.delete(targetId);else following.add(targetId);qsa('[data-follow="'+targetId+'"]').forEach(button=>{button.classList.toggle('following',!wasFollowing);button.textContent=wasFollowing?'Follow':'Following';button.disabled=false});renderPeople();refreshOwnProfileStats();refreshVisiblePublicProfileStats();haptic('success');toast(wasFollowing?'Unfollowed':'Following');}catch(error){console.error('1WORLD follow sync:',error);toast('Follow update failed: '+(error?.message||'Please try again').slice(0,100));t.disabled=false}return}
 t=e.target.closest('[data-share]');if(t){shareModal(t.dataset.share);return}
 t=e.target.closest('[data-share-next]');if(t){const id=t.dataset.shareNext,selected=qsa('.share-person-check:checked').map(x=>x.value),url=location.href.split('#')[0]+'#post-'+encodeURIComponent(id),names=selected.map(user=>creators.find(c=>c.user===user)?.name).filter(Boolean);const shareData={title:'1WORLD post',text:names.length?'Shared with you on 1WORLD':'Check out this post on 1WORLD',url};if(navigator.share){navigator.share(shareData).then(()=>{closeModal();toast('Share sheet opened')}).catch(error=>{if(error?.name!=='AbortError')toast('Sharing was cancelled or unavailable')})}else{navigator.clipboard?.writeText(url).then(()=>{closeModal();toast('Post link copied')}).catch(()=>toast('Sharing is not available in this browser'))}return}
 t=e.target.closest('[data-request-accept]');if(t){const name=t.dataset.requestAccept,req=requests.find(x=>x.name===name);if(req){requests=requests.filter(x=>x.name!==name);chats.unshift({...req,last:req.last,time:'now',unread:false});messages[name]=messages[name]||[];renderInbox();toast('Message request accepted');}return}
 t=e.target.closest('[data-request-reject]');if(t){const name=t.dataset.requestReject;requests=requests.filter(x=>x.name!==name);renderInbox();toast('Request declined');return}
 t=e.target.closest('[data-discover-category]');if(t){const nav=t.closest('.discover-category-slider');nav?.querySelectorAll('.discover-category').forEach(x=>{const active=x===t;x.classList.toggle('active',active);if(active)x.setAttribute('aria-current','page');else x.removeAttribute('aria-current')});t.scrollIntoView({behavior:'smooth',block:'nearest',inline:'center'});return}
 t=e.target.closest('[data-chat-id]');if(t){chatModal(t.dataset.chatId);return}t=e.target.closest('[data-chat-user]');if(t){openDirectConversation(t.dataset.chatUser);return}
 t=e.target.closest('[data-story-user]');if(t){openCloudStory(t.dataset.storyUser);return}
 t=e.target.closest('[data-story]');if(t){openStoryComposer();return}
 t=e.target.closest('[data-post-menu]');if(t){openContentOptions('post',t.dataset.postMenu);return}
 t=e.target.closest('[data-reel-menu]');if(t){e.preventDefault();e.stopPropagation();openReelOptions(t.dataset.reelMenu);return}
 t=e.target.closest('[data-content-edit]');if(t){openCaptionEditor(t.dataset.contentEdit,t.dataset.id);return}
 t=e.target.closest('[data-content-delete]');if(t){confirmContentDelete(t.dataset.contentDelete,t.dataset.id);return}
 t=e.target.closest('[data-caption-save]');if(t){saveEditedCaption(t.dataset.captionSave,t.dataset.id);return}
 t=e.target.closest('#report-reel');if(t){openReelReportForm(t.dataset.id);return}
 t=e.target.closest('#submit-reel-report');if(t){submitPostReport(t.dataset.id,t,'reel');return}
 t=e.target.closest('[data-content-delete-confirm]');if(t){deleteUserContent(t.dataset.contentDeleteConfirm,t.dataset.id);return}
 t=e.target.closest('[data-feed]');if(t){feedMode=t.dataset.feed;qsa('[data-feed]').forEach(b=>b.classList.toggle('active',b===t));renderFeed();return}
 t=e.target.closest('[data-inbox-filter]');if(t){inboxMode=t.dataset.inboxFilter;qsa('[data-inbox-filter]').forEach(b=>b.classList.toggle('active',b===t));renderInbox();return}
 t=e.target.closest('[data-profile-filter]');if(t){profileMode=t.dataset.profileFilter;qsa('[data-profile-filter]').forEach(b=>b.classList.toggle('active',b===t));renderProfile();return}
 t=e.target.closest('[data-open-post]');if(t){const p=posts.find(x=>String(x.id)===String(t.dataset.openPost))||myPosts.find(x=>String(x.id)===String(t.dataset.openPost));if(p)openProfilePostViewer(p.user==='@'+myHandle?myPosts:posts.filter(x=>x.user===p.user),p.id);return}t=e.target.closest('[data-creator-post]');if(t){const p=posts.find(x=>String(x.id)===String(t.dataset.creatorPost));if(p)openProfilePostViewer(posts.filter(x=>x.user===p.user),p.id);return}
 t=e.target.closest('video[data-reel-viewer-video]');if(t){toggleReelPlayback(t);return}
 t=e.target.closest('[data-reel-like]');if(t){const id=t.dataset.reelLike,state=reelState(id),previous=!!state.liked;state.liked=!previous;state.likes=Math.max(0,Number(state.likes||0)+(state.liked?1:-1));saveReelSocial();t.classList.toggle('liked',state.liked);t.setAttribute('aria-pressed',String(state.liked));const count=t.querySelector('[data-reel-like-count]');if(count)count.textContent=state.likes;if(authUser&&/^[0-9a-f]{8}-[0-9a-f-]{27,}$/i.test(String(id))){syncCloudPostLike({id},state.liked).catch(error=>{state.liked=previous;state.likes=Math.max(0,state.likes+(previous?1:-1));saveReelSocial();t.classList.toggle('liked',previous);t.setAttribute('aria-pressed',String(previous));if(count)count.textContent=state.likes;toast('Reel like could not sync: '+(error?.message||'Try again').slice(0,90))})}return}
 t=e.target.closest('[data-reel-save]');if(t){const id=t.dataset.reelSave,state=reelState(id),p=[...myPosts,...posts].find(x=>String(x.id)===String(id));if(!p){toast('Reel is not available to save');return}const previous=!!state.saved;state.saved=!previous;p.saved=state.saved;t.classList.toggle('is-saved',state.saved);t.setAttribute('aria-pressed',String(state.saved));t.setAttribute('aria-label',state.saved?'Remove saved reel':'Save reel');persistSavedPost(p,t,previous).then(ok=>{if(ok){state.saved=p.saved;saveReelSocial();renderProfile();toast(state.saved?'Reel saved':'Reel removed from saved')}});return}
 t=e.target.closest('[data-reel-comments-close]');if(t){closeReelComments();return}
 t=e.target.closest('[data-reel-comment]');if(t){reelCommentModal(t.dataset.reelComment);return}
 t=e.target.closest('[data-reel-share]');if(t){shareReel(t.dataset.reelShare);return}
 t=e.target.closest('[data-reel-caption-toggle]');if(t){const caption=t.closest('[data-reel-caption]'),content=caption?.querySelector('.reel-caption-content');if(caption&&content){const expanded=t.getAttribute('aria-expanded')!=='true';content.textContent=expanded?content.dataset.captionFull:content.dataset.captionPreview;caption.classList.toggle('is-expanded',expanded);t.textContent=expanded?'See less':'See more';t.setAttribute('aria-expanded',String(expanded));}return}
 t=e.target.closest('[data-member-profile]');if(t){openReelCreatorProfile(t.dataset.memberProfile,t.dataset.memberProfileId);return}
 t=e.target.closest('[data-notification-post]');if(t){const notificationId=t.dataset.notificationId,postId=t.dataset.notificationPost;if(notificationId&&authClient()&&authUser)authClient().from('notifications').update({read_at:new Date().toISOString()}).eq('id',notificationId).eq('recipient_id',authUser.id).then(()=>setNotificationBell(false));const post=[...myPosts,...posts].find(p=>String(p.id)===String(postId));if(post){closeModal();openProfilePostViewer(post.authorId&&String(post.authorId)===String(authUser?.id)?myPosts:posts.filter(p=>String(p.authorId||'')===String(post.authorId||'')),postId)}else toast('This post is no longer available');return}
 t=e.target.closest('[data-notification-profile]');if(t){const notificationId=t.dataset.notificationId;if(notificationId&&authClient()&&authUser)authClient().from('notifications').update({read_at:new Date().toISOString()}).eq('id',notificationId).eq('recipient_id',authUser.id).then(()=>setNotificationBell(false));closeModal();openReelCreatorProfile(t.dataset.notificationProfile,t.dataset.notificationProfileId);return}
 t=e.target.closest('[data-reel-author]');if(t){openReelCreatorProfile(t.dataset.reelAuthor,t.dataset.reelAuthorId);return}
 t=e.target.closest('[data-post-author]');if(t){openReelCreatorProfile(t.dataset.postAuthor,t.dataset.postAuthorId);return}
 t=e.target.closest('[data-reel]');if(t){openReelViewer(t.dataset.reel);return}
 if(e.target.id==='publish-post'){
  const caption=$('#post-caption').value.trim(),file=$('#post-file').files[0],isReel=e.target.dataset.kind==='reel';
  if(isReel){
   if(!file||!file.type.startsWith('video/')){toast('Reels support videos only. Choose a video file.');return}
   if(!authUser){toast('Sign in to publish a Reel that everyone can watch.');return}
   const button=e.target;button.disabled=true;button.textContent='Uploading…';
   (async()=>{
    let uploaded=null;
    try{
     const sb=authClient();if(!sb)throw new Error('Account service is unavailable. Refresh and try again.');
     uploaded=await uploadPostMedia(file);
     const row={author_id:authUser.id,body:caption,media_url:uploaded.storageUrl,media_type:'video',visibility:'public'};
     const {error}=await sb.from('posts').insert(row);if(error)throw error;
     if(mediaUrl){URL.revokeObjectURL(mediaUrl);mediaUrl=null}
     await loadCloudPosts();
     closeModal();renderReels();go('reels');toast('Reel published to 1WORLD');
    }catch(error){
     if(uploaded){try{await uploaded.bucket.remove([uploaded.path])}catch(cleanupError){console.warn('Reel media cleanup:',cleanupError)}}
     console.error('1WORLD cloud reel publish:',error);button.disabled=false;button.textContent='Publish reel';toast(error.message||'Reel could not be published. Please try again');
    }
   })();return;
  }
  if(file&&!file.type.startsWith('image/')){toast('Home posts support photos only. Upload videos from the Reels section.');return}
  if(!caption&&!file){toast('Add a caption or photo first');return}
  const button=e.target;button.disabled=true;button.textContent='Publishing…';
  (async()=>{
   let uploaded=null,image=null,storedLocally=false;const localId=Date.now(),mediaKey=file&&!authUser?'post:'+localId:'';
   try{
    if(authUser){
     const sb=authClient();if(!sb)throw new Error('Account service is unavailable. Refresh and try again.');
     if(file){uploaded=await uploadPostMedia(file);image=uploaded.url}
     const row={author_id:authUser.id,body:caption,media_url:uploaded?.storageUrl||null,media_type:file?'image':'none',visibility:'public'};
     const {data:created,error}=await sb.from('posts').insert(row).select('id,created_at').single();if(error)throw error;
     const obj={id:created.id,name:myName,user:'@'+myHandle,initial:myName[0]||'A',place:'Your profile',time:'Just now',createdAt:created.created_at||new Date().toISOString(),text:caption,image,mediaType:file?file.type:'',mediaKey:'',art:file?file.name:'A NEW MOMENT',likes:0,comments:[],liked:false,saved:false};
     myPosts.unshift(obj);
    }else{
     if(file){await storePhoto(mediaKey,file);storedLocally=true;image=URL.createObjectURL(file)}
     const obj={id:localId,name:myName,user:'@'+myHandle,initial:myName[0]||'A',place:'Your profile',time:'Just now',createdAt:new Date().toISOString(),text:caption,image,mediaType:file?file.type:'',mediaKey,art:file?file.name:'A NEW MOMENT',likes:0,comments:[],liked:false,saved:false};
     myPosts.unshift(obj);
    }
    try{saveMyPosts()}catch(error){myPosts.shift();if(image&&image.startsWith('blob:'))URL.revokeObjectURL(image);throw new Error('Post details could not be saved')}
    if(mediaUrl){URL.revokeObjectURL(mediaUrl);mediaUrl=null}
    closeModal();renderAll();go('profile');toast(authUser?'Post published to 1WORLD':'Post saved on this device');
   }catch(error){
    if(uploaded){try{await uploaded.bucket.remove([uploaded.path])}catch(cleanupError){console.warn('Post media cleanup:',cleanupError)}}
    if(storedLocally)await deleteStoredMedia(mediaKey);
    console.error('1WORLD post publish:',error);button.disabled=false;button.textContent='Share with your world';toast(error.message||'Post could not be published. Please try again');
   }
  })();return
 }
 if(e.target.closest('#clear-website')){const field=$('#edit-website');if(field){field.value='';field.focus({preventScroll:true});field.setSelectionRange(0,0)}return}
 if(e.target.id==='save-profile'){const n=$('#edit-name').value.trim(),h=$('#edit-handle').value.trim().replace(/^@/,'').replace(/[^a-zA-Z0-9._]/g,''),b=$('#edit-bio').value.trim(),website=normalizeWebsite($('#edit-website').value);if(!n||!h){toast('Name and username are required');return}if(h.length<3||h.length>30){toast('Username must be 3–30 characters');return}if(website===null){toast('Enter a valid website link');$('#edit-website').focus();return}const button=e.target,previous={name:myName,handle:myHandle,bio:myBio,website:myWebsite};button.disabled=true;button.textContent='Saving…';(async()=>{try{if(authUser){const sb=authClient();const {error}=await sb.from('profiles').update({display_name:n,username:h,bio:b,website_url:website||null}).eq('id',authUser.id);if(error)throw error}myName=n;myHandle=h;myBio=b;myWebsite=website;saveProfileDetails();closeModal();renderProfile();toast(authUser?'Profile synced to 1WORLD':'Profile saved on this device')}catch(error){console.error('Profile save:',error);button.disabled=false;button.textContent='Save changes';toast(error.message||'Could not save profile details')} })();return}
 
 if(e.target.id==='create-live'){const title=$('#live-title').value.trim();if(!title){toast('Add a room title');return}liveRooms.unshift({title,access:$('#live-access').value});closeModal();renderLive();toast('Live room preview created');return}
 if(e.target.id==='report-post'){openPostReportForm(e.target.dataset.id);return}
  if(e.target.id==='submit-post-report'){submitPostReport(e.target.dataset.id,e.target);return}
 if(e.target.id==='save-cover'){const file=$('#cover-file').files[0];if(!file)return toast('Choose a photo first');const button=e.target;button.disabled=true;button.textContent='Saving…';(async()=>{try{const url=authUser?await uploadProfileMedia('cover',file):null;await storePhoto('cover',file);if(coverUrl&&coverUrl.startsWith('blob:'))URL.revokeObjectURL(coverUrl);coverUrl=url||URL.createObjectURL(file);applyCoverPhoto(coverUrl);closeModal();toast(url?'Cover image saved to your account':'Cover photo saved on this device')}catch(error){console.error('1WORLD cover upload:',error);button.disabled=false;button.textContent='Apply cover preview';toast(error.message||'Could not save cover image')}})();return}
 if(e.target.id==='save-avatar'){const file=$('#avatar-file').files[0];if(!file)return toast('Choose a photo first');const button=e.target;button.disabled=true;button.textContent='Saving…';(async()=>{try{const url=authUser?await uploadProfileMedia('avatar',file):null;await storePhoto('avatar',file);if(avatarUrl&&avatarUrl.startsWith('blob:'))URL.revokeObjectURL(avatarUrl);avatarUrl=url||URL.createObjectURL(file);closeModal();renderStories();renderProfile();toast(url?'Profile photo saved to your account':'Profile photo saved on this device')}catch(error){console.error('1WORLD avatar upload:',error);button.disabled=false;button.textContent='Save profile photo';toast(error.message||'Could not save profile photo')}})();return}
 if(e.target.id==='add-story'){closeModal();openStoryComposer();return}
 if(e.target.id==='publish-story'){
  const file=$('#story-file')?.files?.[0],caption=$('#story-caption')?.value.trim()||'',button=e.target;
  if(!authUser)return toast('Sign in to share a story.');
  if(!file)return toast('Choose a photo or video for your story.');
  if(!file.type.startsWith('image/')&&!file.type.startsWith('video/'))return toast('Choose an image or video');
  if(file.size>50*1024*1024)return toast('Story media must be smaller than 50 MB.');
  button.disabled=true;button.textContent='Uploading…';
  (async()=>{
   let uploaded=null;
   try{
    uploaded=await uploadPostMedia(file);
    const sb=authClient(),mediaType=file.type.startsWith('video/')?'video':'image';
    const {data,error}=await sb.from('stories').insert({author_id:authUser.id,media_url:uploaded.storageUrl,media_type:mediaType,caption,expires_at:new Date(Date.now()+24*60*60*1000).toISOString()}).select('id,author_id,media_url,media_type,caption,expires_at,created_at,author:profiles!stories_author_id_fkey(username,display_name,avatar_url)').single();
    if(error)throw error;
    data.media_url=await signedStorageUrl(data.media_url);if(data.author?.avatar_url)data.author.avatar_url=await signedStorageUrl(data.author.avatar_url);
    cloudStories.unshift(data);myStory={image:data.media_url,caption:data.caption||'',video:mediaType==='video',id:data.id};
    if(storyPreviewObjectUrl){URL.revokeObjectURL(storyPreviewObjectUrl);storyPreviewObjectUrl=null}closeModal();renderStories();toast('Story shared with everyone on 1WORLD');
   }catch(error){
    if(uploaded?.path&&uploaded?.bucket){try{await uploaded.bucket.remove([uploaded.path])}catch{}}
    console.error('1WORLD story upload:',error);button.disabled=false;button.textContent='Share story';
    toast(error.message||'Could not publish story');
   }
  })();return
 }
 if(e.target.id==='new-person'){renderNewPeople();return}
},true);
function renderNewPeople(){const el=$('#new-person-list'),input=$('#new-person');if(!el||!input)return;const q=input.value.toLowerCase();el.innerHTML=discoverProfiles.filter(p=>(p.display_name+' '+p.username).toLowerCase().includes(q)).map(p=>'<button class="conversation" data-chat-user="'+esc(p.id)+'">'+(p.avatar_url?'<img class="avatar" src="'+esc(p.avatar_url)+'" alt="">':avatar((p.display_name||p.username||'1').charAt(0).toUpperCase()))+'<span class="conversation-copy"><b>'+esc(p.display_name||p.username)+'</b><small>@'+esc(p.username)+'</small></span></button>').join('')||'<div class="empty-state">No registered members found.</div>'}
function openLanguagePicker(){
 const choices=[
  {code:'en',name:'English',native:'English',flag:'🇬🇧'},
  {code:'hi',name:'Hindi',native:'हिन्दी',flag:'🇮🇳'},
  {code:'ur',name:'Urdu',native:'اردو',flag:'🇵🇰'},
  {code:'ar',name:'Arabic',native:'العربية',flag:'🇸🇦'},
  {code:'bn',name:'Bengali',native:'বাংলা',flag:'🇧🇩'},
  {code:'es',name:'Spanish',native:'Español',flag:'🇪🇸'},
  {code:'fr',name:'French',native:'Français',flag:'🇫🇷'},
  {code:'pt',name:'Portuguese',native:'Português',flag:'🇧🇷'},
  {code:'id',name:'Indonesian',native:'Bahasa Indonesia',flag:'🇮🇩'},
  {code:'tr',name:'Turkish',native:'Türkçe',flag:'🇹🇷'}
 ];
 const title=translateValue('Choose language'),subtitle=translateValue('Select your preferred app language');
 openModal('<div class="language-picker"><div class="language-picker-head"><span class="language-picker-symbol">文</span><div><p>1WORLD · LANGUAGE</p><h2 id="modal-title">'+title+'</h2><small>'+subtitle+'</small></div></div><div class="language-picker-list">'+choices.map(item=>'<button type="button" class="language-choice '+(appLanguage===item.code?'selected':'')+'" data-language-choice="'+item.code+'"><span class="language-flag">'+item.flag+'</span><span class="language-choice-copy"><b>'+item.name+'</b><small>'+item.native+'</small></span><span class="language-check">'+(appLanguage===item.code?'✓':'')+'</span></button>').join('')+'</div><p class="language-picker-note">10 languages · Select to apply instantly</p></div>');
 $('#modal').classList.add('language-picker-mode');
}
document.addEventListener('click',e=>{
 const open=e.target.closest('[data-language-open]');
 if(open){e.preventDefault();openLanguagePicker();return}
 const choice=e.target.closest('[data-language-choice]');
 if(!choice)return;
 const code=choice.dataset.languageChoice;
 if(!supportedLanguages.includes(code))return;
 appLanguage=code;saveAppSettings();applyAppLanguage();startHomeHeadline();haptic('light');closeModal();openSettings();toast(translateValue('Language')+' · '+(languageNames[code]||'English'));
});
document.addEventListener('click',e=>{
 const mode=e.target.closest('[data-auth-mode]');if(mode){e.preventDefault();openAuthModal(mode.dataset.authMode);return}
 const signout=e.target.closest('#auth-signout');if(signout){const sb=authClient();if(!sb){toast('Account service unavailable');return}signout.disabled=true;sb.auth.signOut().then(({error})=>{if(error)throw error;authUser=null;closeModal();toast('Signed out');renderAll()}).catch(error=>{console.error(error);toast(error.message||'Sign out failed');signout.disabled=false});}
});
const authSb=authClient();
if(authSb){
 authSb.auth.getSession().then(async({data,error})=>{if(error)throw error;authUser=data.session?.user||null;if(authUser){startProfileSocialRealtime(authUser);refreshOwnProfileStats();try{await ensureAuthProfile(authUser);await Promise.all([loadCloudPosts(),loadCloudPeople(),loadCloudStories(),loadCloudConversations()])}catch(e){console.error('1WORLD account sync:',e);toast('Account sync error: '+(e?.message||'Unknown database error').slice(0,150))}}else{myName='';myHandle='';myBio='';renderProfile();openAuthModal('signup')}}).catch(e=>{console.error('1WORLD session restore:',e);openAuthModal('signup')});
 authSb.auth.onAuthStateChange((event,session)=>{authUser=session?.user||null;if(authUser){startLiveNotificationRealtime(authUser);startProfileSocialRealtime(authUser);refreshOwnProfileStats()}else{stopLiveNotificationRealtime();stopProfileSocialRealtime()}if(event==='SIGNED_OUT'){setNotificationBell(false);discoverProfiles=[];following.clear();cloudConversations=[];if(activeMessageChannel){authClient()?.removeChannel(activeMessageChannel);activeMessageChannel=null}renderAll()}else if(event==='SIGNED_IN'&&authUser){ensureAuthProfile(authUser).then(()=>Promise.all([loadCloudPosts(),loadCloudPeople(),loadCloudStories(),loadCloudConversations()])).catch(e=>{console.error('1WORLD account directory sync:',e);toast('Could not load 1WORLD content: '+(e?.message||'Try again').slice(0,100))})}});
}
$('#discover-search').addEventListener('input',handleDiscoverSearch);$('#message-search').addEventListener('input',renderInbox);document.addEventListener('input',e=>{if(e.target.id==='new-person')renderNewPeople()});
$('#modal').addEventListener('click',e=>{if(e.target===$('#modal'))closeModal()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if($('#modal').classList.contains('open'))closeModal();else navigateBack()}});
/* Native-feeling left-edge swipe back gesture. */
let backSwipeStart=null;
document.addEventListener('touchstart',e=>{
 if(e.touches.length!==1)return;
 const t=e.target;
 if(t.closest('input,textarea,select,[contenteditable="true"],.reel-viewer-actions,.reels-grid,.horizontal-scroll')){backSwipeStart=null;return}
 const touch=e.touches[0];
 if(touch.clientX<=28)backSwipeStart={x:touch.clientX,y:touch.clientY,id:touch.identifier};
},{passive:true,capture:true});
document.addEventListener('touchend',e=>{
 if(!backSwipeStart)return;
 const touch=[...e.changedTouches].find(t=>t.identifier===backSwipeStart.id);
 if(!touch){backSwipeStart=null;return}
 const dx=touch.clientX-backSwipeStart.x,dy=Math.abs(touch.clientY-backSwipeStart.y);
 backSwipeStart=null;
 if(dx>=88&&dy<=72)navigateBack();
},{passive:true,capture:true});
document.addEventListener('touchcancel',()=>{backSwipeStart=null},{passive:true,capture:true});
document.addEventListener('gesturestart',e=>e.preventDefault(),{passive:false});
document.addEventListener('gesturechange',e=>e.preventDefault(),{passive:false});
document.addEventListener('gestureend',e=>e.preventDefault(),{passive:false});
document.addEventListener('touchmove',e=>{if(e.touches&&e.touches.length>1)e.preventDefault()},{passive:false});
function animatePostLike(card){const burst=document.createElement('div');burst.className='ig-like-burst';burst.innerHTML=icon('heart');card.appendChild(burst);requestAnimationFrame(()=>burst.classList.add('show'));setTimeout(()=>burst.remove(),720)}
function applyDoubleLike(card){const id=card?.dataset.post,p=posts.find(x=>String(x.id)===String(id))||myPosts.find(x=>String(x.id)===String(id));if(!p)return;if(!p.liked){const previousLiked=!!p.liked;p.liked=true;saveSocialState();const button=card.querySelector('[data-like]');if(button){button.classList.add('liked');button.setAttribute('aria-pressed','true');const n=button.querySelector('span');if(n)n.textContent=p.likes+1;persistPostLikeChange(p,button,previousLiked)}}animatePostLike(card);haptic('light')}
document.addEventListener('dblclick',e=>{const card=e.target.closest('.post-card[data-post]');if(!card||e.target.closest('button'))return;applyDoubleLike(card)});
let lastPostTap={id:null,time:0};document.addEventListener('touchend',e=>{const card=e.target.closest('.post-card[data-post]');if(!card||e.target.closest('button'))return;const now=Date.now(),id=card.dataset.post;if(lastPostTap.id===id&&now-lastPostTap.time<330){e.preventDefault();applyDoubleLike(card);lastPostTap={id:null,time:0}}else lastPostTap={id,time:now}},{passive:false});


function notificationTime(value){
 if(!value)return 'Not available';
 const date=new Date(value);
 if(Number.isNaN(date.getTime()))return 'Not available';
 return date.toLocaleString([],{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'});
}
function openNotificationCenter(){
 const html='<div class="notification-center"><div class="notification-heading"><span class="notification-kicker">1WORLD · ACTIVITY</span><h2 id="modal-title">Notifications</h2><p>New followers and live activity, in real time.</p></div><section class="notification-section"><div class="notification-section-title"><span class="notification-section-icon live"><svg viewBox="0 0 24 24"><path d="M12 3v18M3 12h18"/><circle cx="12" cy="12" r="9"/></svg></span><span><b>Recent activity</b><small>People connecting with your world</small></span><i class="notification-section-chevron">LIVE</i></div><div id="notification-live-list" class="notification-live-list"><div class="notification-loading"><span class="notification-spinner"></span>Loading activity…</div></div></section><p class="notification-note">Tap a follower to open their profile.</p></div>';
 openModal(html);loadLiveNotifications();
}

document.addEventListener('click',async e=>{const button=e.target.closest('[data-comment-delete]');if(!button)return;e.preventDefault();e.stopPropagation();if(!authUser){toast('Sign in to delete your comment');return}const commentId=button.dataset.commentDelete,postId=button.dataset.commentPost,p=posts.find(x=>String(x.id)===String(postId))||myPosts.find(x=>String(x.id)===String(postId));if(!p)return;button.disabled=true;try{const sb=authClient();if(!sb)throw new Error('Account service unavailable.');const {error}=await sb.from('comments').delete().eq('id',commentId).eq('author_id',authUser.id);if(error)throw error;p.comments=p.comments.filter(c=>String(c.id)!==String(commentId));const list=$('#comment-list');if(list){list.innerHTML=p.comments.length?p.comments.map((c,i)=>commentRowMarkup(c,i,postId)).join(''):'<div class="ig-comments-empty">No comments yet.<br>Start the conversation.</div>'}const total=$('.ig-comments-total');if(total)total.textContent=p.comments.length;const count=document.querySelector('.post-card[data-post="'+postId+'"] [data-comment] span')||document.querySelector('.profile-post-slide[data-profile-post-slide="'+postId+'"] [data-comment] span');if(count)count.textContent=p.comments.length;haptic('light');toast('Comment deleted')}catch(error){console.error('1WORLD comment delete:',error);toast('Delete failed: '+(error?.message||'Please try again').slice(0,110));button.disabled=false}});
document.addEventListener('submit',async e=>{const chatForm=e.target.closest('#send-message-form');if(chatForm){e.preventDefault();const input=$('#chat-input'),body=input?.value.trim();if(!body||!activeConversationId||!authUser)return;const button=chatForm.querySelector('button');button.disabled=true;try{const sb=authClient();const {error}=await sb.from('messages').insert({conversation_id:activeConversationId,sender_id:authUser.id,body});if(error)throw error;input.value='';await loadConversationMessages(activeConversationId);await loadCloudConversations()}catch(error){console.error('1WORLD send message:',error);toast(error.message||'Message could not be sent')}finally{button.disabled=false}return}const form=e.target.closest('#comment-form');if(!form)return;e.preventDefault();const id=form.dataset.id,isReel=form.dataset.kind==='reel',p=isReel?null:(posts.find(x=>String(x.id)===String(id))||myPosts.find(x=>String(x.id)===String(id))),state=isReel?reelState(id):null,input=$('#comment-input'),v=input?.value.trim();if((!isReel&&!p)||!v)return;const isCloudPost=/^[0-9a-f]{8}-[0-9a-f-]{27,}$/i.test(String(id));let comment={text:v,username:myHandle,initial:(myName||'Y').charAt(0).toUpperCase(),createdAt:new Date().toISOString()};try{if(isCloudPost){if(!authUser)throw new Error('Sign in to comment on this post.');const sb=authClient();if(!sb)throw new Error('Account service unavailable.');const {data,error}=await sb.from('comments').insert({post_id:id,author_id:authUser.id,body:v}).select('id,body,author_id,created_at,comment_author:profiles!comments_author_id_fkey(username,display_name)').single();if(error)throw error;const person=data.comment_author||{},username=person.username||myHandle;comment={id:data.id,authorId:data.author_id,text:data.body,username,initial:(person.display_name||username||'Y').charAt(0).toUpperCase(),createdAt:data.created_at}}if(isReel){state.comments.push(comment);saveReelSocial()}else{if(!Array.isArray(p.comments))p.comments=[];p.comments.push(comment);if(!isCloudPost)saveSocialState()}const comments=isReel?state.comments:p.comments;const list=$('#comment-list');if(list){list.querySelector('.ig-comments-empty')?.remove();const row=document.createElement('div');row.className='ig-comment-new';row.innerHTML=commentRowMarkup(comment,comments.length-1,id);list.appendChild(row.firstElementChild||row);list.scrollTop=list.scrollHeight}const total=$('.ig-comments-total');if(total)total.textContent=comments.length;if(!isReel){const count=document.querySelector('.post-card[data-post="'+id+'"] [data-comment] span')||document.querySelector('.profile-post-slide[data-profile-post-slide="'+id+'"] [data-comment] span');if(count)count.textContent=comments.length}input.value='';input.focus();haptic('light')}catch(error){console.error('1WORLD comment sync:',error);toast('Comment failed: '+(error?.message||'Please try again').slice(0,120))}});
/* Render the app shell immediately. Local IndexedDB restores must never block the first usable screen or navigation on iOS. */
try{renderAll();startHomeHeadline()}catch(error){console.error('1WORLD initial render:',error)}
Promise.allSettled([restoreProfilePhotos(),restoreMyPosts(),restoreUserReels()]).then(()=>{try{renderAll();startHomeHeadline()}catch(error){console.error('1WORLD restored render:',error)}});
})();