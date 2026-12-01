// Canonical BCP 47 identifiers; legacy en/vi storage values are migrated in i18n.js.
export const languages=[
 {id:'en-US',name:'English',code:'EN',flag:'us',label:'Choose language'},
 {id:'vi-VN',name:'Tiếng Việt',code:'VI',flag:'vn',label:'Chọn ngôn ngữ'},
 {id:'zh-Hant-HK',name:'繁體中文（香港）',code:'香港',flag:'hk',label:'選擇語言'},
 {id:'zh-Hant-TW',name:'繁體中文（台灣）',code:'台灣',flag:'tw',label:'選擇語言'},
 {id:'zh-Hans',name:'简体中文',code:'简体',flag:'cn',label:'选择语言'},
 {id:'ko-KR',name:'한국어',code:'한국어',flag:'kr',label:'언어 선택'},
 {id:'ja-JP',name:'日本語',code:'日本語',flag:'jp',label:'言語を選択'},
 {id:'fr',name:'Français',code:'FR',flag:'fr',label:'Choisir la langue'},
 {id:'la',name:'Latina',code:'LA',flag:'va',label:'Linguam eligere'},
 {id:'es-MX',name:'Español',code:'ES',flag:'mx',label:'Elegir idioma'},
 {id:'pl-PL',name:'Polski',code:'PL',flag:'pl',label:'Wybierz język'},
 {id:'hr-HR',name:'Hrvatski',code:'HR',flag:'hr',label:'Odaberite jezik'},
 {id:'my-MM',name:'မြန်မာဘာသာ',code:'မြန်မာ',flag:'mm',label:'ဘာသာစကား ရွေးရန်'},
 {id:'ru-RU',name:'Русский',code:'РУ',flag:'ru',label:'Выбрать язык'},
 {id:'ar-LB',name:'العربية (لبنان)',code:'عربي',flag:'lb',label:'اختر اللغة',direction:'rtl'}
];
export const canonicalLanguage=id=>({en:'en-US',vi:'vi-VN'}[id]||id);

const loadErrors=["Could not load this language. Please try again.", "Không tải được ngôn ngữ. Vui lòng thử lại.", "未能載入語言，請重試。", "無法載入語言，請重試。", "无法加载语言，请重试。", "언어를 불러오지 못했습니다. 다시 시도해 주세요.", "言語を読み込めませんでした。もう一度お試しください。", "Impossible de charger cette langue. Réessayez.", "Lingua onerari non potuit. Iterum tenta.", "No se pudo cargar el idioma. Inténtalo de nuevo.", "Nie udało się wczytać języka. Spróbuj ponownie.", "Jezik nije moguće učitati. Pokušajte ponovno.", "ဘာသာစကားကို ဖွင့်မရပါ။ ထပ်မံကြိုးစားပါ။", "Не удалось загрузить язык. Попробуйте ещё раз.", "تعذّر تحميل اللغة. يرجى المحاولة مجدّدًا."];
languages.forEach((locale,index)=>{locale.loadError=loadErrors[index];});
