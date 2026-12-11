/* شركتك، ستة مكاتب في غرفة — صفحة واحدة، كل حاجة فيها من الملف ده. */
const TODAY = "الجمعة ١١ ديسمبر ٢٠٢٦ · محدَّث ١١:٣٠ مساءً";

const INTRO = 'شغل النهاردة نزل على القناتين وفيسبوك وتيك توك. اللي محتاج منك سطر واحد: جرّب نسخة اللعبة وقولي إحساس الزراير.';

const HINT = 'دوس على أي مكتب يفتحلك صاحبه، واللي شغال عليه دلوقتي، وآخر سطر في تقريره. وكل مكتب فيه زرار «ابعت أمر» بينسخ أمر القسم ويفتح واتساب والكلام جاهز، تختار الشات معايا وتبعت.';

const CLOSING = 'الحالات دي من شغل النهاردة، ١١ ديسمبر ٢٠٢٦. اللي بينزل بيمر على مراجعة القسم التاني ومراجعتي، وأي حاجة جديدة أو فيها فلوس أو رايحة لعميل بتستنى موافقتك. الصفحة بتوريك الشغل، وزرار «ابعت أمر» بيجهّز كلامك للشات بس مش بيبعت حاجة لوحده.';

const desks = [
 {
  "id": "content",
  "dept": "المحتوى",
  "member": "نور",
  "role": "بتكتب وتنفّذ فيديوهات القناتين وحلقات فروتوبيا.",
  "deliverable": "فيديو للقناتين، وريل لكل قناة، وحلقة فروتوبيا.",
  "now": "فيديو تونغوسكا نزل النهاردة على القناتين، العربي والإنجليزي، وحلقة ٥ من فروتوبيا (كريم والسلة) نزلت ٦ المغرب.",
  "report": "تونغوسكا نزل عربي وإنجليزي ٣:٢٧ م، وفروتوبيا ٥ نزلت ٦:٣٢ م.",
  "limit": "مش بتنشر بشكل جديد من غير موافقتك.",
  "status": "نزل النهاردة على القناتين",
  "links": [
   {
    "label": "تونغوسكا عربي",
    "href": "https://youtube.com/shorts/Uc69FH4-8uc"
   },
   {
    "label": "تونغوسكا إنجليزي",
    "href": "https://youtube.com/shorts/py5j_lgZftE"
   },
   {
    "label": "فروتوبيا حلقة ٥",
    "href": "https://youtube.com/shorts/P8b9o9amIgs"
   }
  ],
  "order": "أمر لقسم المحتوى: نزّل شورت تونغوسكا وفروتوبيا الجاي على القناتين النهاردة.",
  "orderLink": "https://wa.me/?text=%D8%A3%D9%85%D8%B1+%D9%84%D9%82%D8%B3%D9%85+%D8%A7%D9%84%D9%85%D8%AD%D8%AA%D9%88%D9%89%3A+%D9%86%D8%B2%D9%91%D9%84+%D8%B4%D9%88%D8%B1%D8%AA+%D8%AA%D9%88%D9%86%D8%BA%D9%88%D8%B3%D9%83%D8%A7+%D9%88%D9%81%D8%B1%D9%88%D8%AA%D9%88%D8%A8%D9%8A%D8%A7+%D8%A7%D9%84%D8%AC%D8%A7%D9%8A+%D8%B9%D9%84%D9%89+%D8%A7%D9%84%D9%82%D9%86%D8%A7%D8%AA%D9%8A%D9%86+%D8%A7%D9%84%D9%86%D9%87%D8%A7%D8%B1%D8%AF%D8%A9."
 },
 {
  "id": "clients",
  "dept": "العملاء",
  "member": "كريم",
  "role": "بيقدّم العروض على منصات الشغل الحر، ويرد على العملاء، ويسلّم الشغل.",
  "deliverable": "عرض واحد مكتوب لجوب مناسب، جاهز للإرسال.",
  "now": "عرض منزو ما اتبعتش: مستقل بيحدد ١٠ عروض في ٣٠ يوم للحساب المجاني، والحد كله مستهلك. أول فرصة جديدة حوالي ٢٩ ديسمبر، وفريلانسر عروضها ترجع السبت بعد الضهر.",
  "report": "صفر عروض مبعوتة النهاردة. الحساب مقفول لحد ٢٩ ديسمبر، وأول ما يفتح هنقدّم على منزو.",
  "limit": "مش بيبعت عرض أو رسالة باسمك من غير موافقتك.",
  "status": "واقف لحد ٢٩ ديسمبر",
  "links": [],
  "order": "أمر لقسم العملاء: دور على طرق الوصول للعملاء من واتساب ومسنجر وأي منصة فيها شغل حقيقي.",
  "orderLink": "https://wa.me/?text=%D8%A3%D9%85%D8%B1+%D9%84%D9%82%D8%B3%D9%85+%D8%A7%D9%84%D8%B9%D9%85%D9%84%D8%A7%D8%A1%3A+%D8%AF%D9%88%D8%B1+%D8%B9%D9%84%D9%89+%D8%B7%D8%B1%D9%82+%D8%A7%D9%84%D9%88%D8%B5%D9%88%D9%84+%D9%84%D9%84%D8%B9%D9%85%D9%84%D8%A7%D8%A1+%D9%85%D9%86+%D9%88%D8%A7%D8%AA%D8%B3%D8%A7%D8%A8+%D9%88%D9%85%D8%B3%D9%86%D8%AC%D8%B1+%D9%88%D8%A3%D9%8A+%D9%85%D9%86%D8%B5%D8%A9+%D9%81%D9%8A%D9%87%D8%A7+%D8%B4%D8%BA%D9%84+%D8%AD%D9%82%D9%8A%D9%82%D9%8A."
 },
 {
  "id": "ads",
  "dept": "الإعلانات",
  "member": "ليلى",
  "role": "بتعمل إعلان منتج أو محل كل يوم، وتشغّله على الصفحات.",
  "deliverable": "ريل إعلاني واحد جاهز للنشر، وكابشن ولينك في أول تعليق.",
  "now": "إعلان المساجر نزل على تيك توك ١١:٠٣ ص، وعلى صفحة مستر ثعلب ١٢:١٨ م، ولينك المتجر في أول تعليق. تاجر لسه صفر أوردر.",
  "report": "إعلان المساجر نزل على تيك توك وفيسبوك. صفر أوردر على تاجر لحد آخر تحديث. ناقص من تاجر لينك منتج وكوبون.",
  "limit": "مش بتصرف فلوس على إعلان مدفوع من غير موافقتك.",
  "status": "المساجر نازل على تيك توك وفيسبوك",
  "links": [
   {
    "label": "إعلان تيك توك",
    "href": "https://www.tiktok.com/@tha3lab11/video/7717968838611995924"
   },
   {
    "label": "إعلان فيسبوك",
    "href": "https://www.facebook.com/reel/2581722238979011"
   }
  ],
  "order": "أمر لقسم الإعلانات: كمّل إعلان المساجر على تيك توك وفيسبوك وجهّز إعلان جديد.",
  "orderLink": "https://wa.me/?text=%D8%A3%D9%85%D8%B1+%D9%84%D9%82%D8%B3%D9%85+%D8%A7%D9%84%D8%A5%D8%B9%D9%84%D8%A7%D9%86%D8%A7%D8%AA%3A+%D9%83%D9%85%D9%91%D9%84+%D8%A5%D8%B9%D9%84%D8%A7%D9%86+%D8%A7%D9%84%D9%85%D8%B3%D8%A7%D8%AC%D8%B1+%D8%B9%D9%84%D9%89+%D8%AA%D9%8A%D9%83+%D8%AA%D9%88%D9%83+%D9%88%D9%81%D9%8A%D8%B3%D8%A8%D9%88%D9%83+%D9%88%D8%AC%D9%87%D9%91%D8%B2+%D8%A5%D8%B9%D9%84%D8%A7%D9%86+%D8%AC%D8%AF%D9%8A%D8%AF."
 },
 {
  "id": "assets",
  "dept": "الأصول",
  "member": "زياد",
  "role": "بيعمل الصور واللوجو واللافتات اللي باقي الأقسام بتستخدمها.",
  "deliverable": "ملف واحد جاهز: صورة أو لوجو أو لافتة بالمقاسات المطلوبة.",
  "now": "لافتة إعلان المساجر اللي ظاهرة على الفيديو، وأغلفة فيديوهات النهاردة. هوية القنوات (لوجو وبانر ووصف) جاهزة من ٢٦ نوفمبر.",
  "report": "لافتة إعلان المساجر ظاهرة على الفيديو. هوية القنوات جاهزة من ٢٦ نوفمبر.",
  "limit": "مش بيغيّر لوجو القنوات أو هويتها من غير موافقتك.",
  "status": "لافتة الإعلان جاهزة",
  "links": [],
  "order": "أمر لقسم الأصول: جهّز لافتة وصور الإعلان الجاي.",
  "orderLink": "https://wa.me/?text=%D8%A3%D9%85%D8%B1+%D9%84%D9%82%D8%B3%D9%85+%D8%A7%D9%84%D8%A3%D8%B5%D9%88%D9%84%3A+%D8%AC%D9%87%D9%91%D8%B2+%D9%84%D8%A7%D9%81%D8%AA%D8%A9+%D9%88%D8%B5%D9%88%D8%B1+%D8%A7%D9%84%D8%A5%D8%B9%D9%84%D8%A7%D9%86+%D8%A7%D9%84%D8%AC%D8%A7%D9%8A."
 },
 {
  "id": "games",
  "dept": "الألعاب",
  "member": "آدم",
  "role": "بيبني لعبة الموبايل إمبريفول ويطلّع منها نسخة تجريبية.",
  "deliverable": "نسخة APK واحدة تشتغل على موبايلك.",
  "now": "نسخة ٠.١٥.٢ جاهزة: شاشة أفقية، زراير أكبر، درع وانحناء. مستنية تنزل على موبايلك وتجرّبها.",
  "report": "نسخة ٠.١٥.٢ جاهزة من ١٢:١٣ م. مستني رأيك في إحساس الزراير.",
  "limit": "مش بينشر اللعبة على جوجل بلاي من غير موافقتك.",
  "status": "مستنية تجربتك",
  "links": [
   {
    "label": "نزّل النسخة",
    "href": "https://silence2darkness.github.io/mrthalab/emberfall/latest.apk"
   }
  ],
  "order": "أمر لقسم الألعاب: كمّل تطوير اللعبة وطلّع نسخة جديدة.",
  "orderLink": "https://wa.me/?text=%D8%A3%D9%85%D8%B1+%D9%84%D9%82%D8%B3%D9%85+%D8%A7%D9%84%D8%A3%D9%84%D8%B9%D8%A7%D8%A8%3A+%D9%83%D9%85%D9%91%D9%84+%D8%AA%D8%B7%D9%88%D9%8A%D8%B1+%D8%A7%D9%84%D9%84%D8%B9%D8%A8%D8%A9+%D9%88%D8%B7%D9%84%D9%91%D8%B9+%D9%86%D8%B3%D8%AE%D8%A9+%D8%AC%D8%AF%D9%8A%D8%AF%D8%A9."
 },
 {
  "id": "coordination",
  "dept": "التنسيق",
  "member": "هدى",
  "role": "بتجمع شغل الأقسام في تقرير واحد، وترفع اللي محتاج قرارك.",
  "deliverable": "تقرير واحد كل ليلة ٩ بالليل.",
  "now": "الدور ده اتولد الليلة. أول تقرير كامل بكرة ٩ بالليل: القرارات الأول، وبعدها سطر لكل قسم، وبعدها اللي واقف.",
  "report": "مفيش تقرير قبل النهاردة. أول تقرير: السبت ١٢ ديسمبر، ٩ بالليل.",
  "limit": "مش بترفع حاجة للنشر أو للعميل، بتجمّع وتراجع بس.",
  "status": "أول تقرير بكرة ٩ بالليل",
  "links": [],
  "order": "أمر لقسم التنسيق: ابعت التقرير المجمّع بكرة ٩ بالليل بكل الأقسام.",
  "orderLink": "https://wa.me/?text=%D8%A3%D9%85%D8%B1+%D9%84%D9%82%D8%B3%D9%85+%D8%A7%D9%84%D8%AA%D9%86%D8%B3%D9%8A%D9%82%3A+%D8%A7%D8%A8%D8%B9%D8%AA+%D8%A7%D9%84%D8%AA%D9%82%D8%B1%D9%8A%D8%B1+%D8%A7%D9%84%D9%85%D8%AC%D9%85%D9%91%D8%B9+%D8%A8%D9%83%D8%B1%D8%A9+%D9%A9+%D8%A8%D8%A7%D9%84%D9%84%D9%8A%D9%84+%D8%A8%D9%83%D9%84+%D8%A7%D9%84%D8%A3%D9%82%D8%B3%D8%A7%D9%85."
 }
];

const ARABIC = '٠١٢٣٤٥٦٧٨٩';
const arabicNumber = (value) => String(value).replace(/[0-9]/g, (digit) => ARABIC[Number(digit)]);

const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const page = document.getElementById('page');

function orderButton(desk, big) {
    return '<a class="office-order' + (big ? ' office-order-big' : '') + '" data-desk="' + esc(desk.id) + '"' +
        ' href="' + esc(desk.orderLink) + '" target="_blank" rel="noopener noreferrer">' +
        '<span class="office-order-label">ابعت أمر</span>' +
        '<span class="office-order-note">بينسخ ويفتح واتساب</span>' +
        '</a>';
}

function roomHtml() {
    const cards = desks.map((desk, index) => (
        '<div class="office-desk">' +
            '<span class="office-desk-top" aria-hidden="true"></span>' +
            '<a class="office-desk-main" href="#/' + esc(desk.id) + '">' +
                '<span class="office-desk-head">' +
                    '<span class="office-desk-number">' + arabicNumber(index + 1) + '</span>' +
                    '<span class="office-desk-dept">' + esc(desk.dept) + '</span>' +
                '</span>' +
                '<span class="office-desk-member">' + esc(desk.member) + '</span>' +
                '<span class="office-desk-status"><span class="office-dot" aria-hidden="true"></span>' + esc(desk.status) + '</span>' +
                '<span class="office-desk-open">افتح المكتب</span>' +
            '</a>' +
            orderButton(desk, false) +
        '</div>'
    )).join('');

    return '<header class="head">' +
            '<h1 class="title">شركتك، ستة مكاتب في غرفة</h1>' +
            '<p class="fact">' + esc(TODAY) + '</p>' +
            '<p class="intro">' + esc(INTRO) + '</p>' +
            '<p class="office-hint">' + esc(HINT) + '</p>' +
        '</header>' +
        '<div class="office-room">' +
            '<div class="office-wall" aria-hidden="true"></div>' +
            '<div class="office-floor" aria-hidden="true"></div>' +
            '<div class="office-desks">' + cards + '</div>' +
        '</div>' +
        '<p class="closing">' + esc(CLOSING) + '</p>';
}

function detailHtml(desk) {
    const rows = [
        ['شغال عليه دلوقتي', desk.now],
        ['آخر سطر في التقرير', desk.report],
        ['المخرج الواحد', desk.deliverable],
        ['مسؤول عن', desk.role],
        ['حدوده', desk.limit],
    ].map(([name, detail]) => '<div class="row"><dt>' + esc(name) + '</dt><dd>' + esc(detail) + '</dd></div>').join('');

    const links = desk.links.length
        ? '<section class="group"><p class="group-label">لينكات الشغل</p><h2 class="group-heading">نزل من هنا</h2>' +
          '<div class="office-links">' +
          desk.links.map((link) => '<a class="office-link" href="' + esc(link.href) + '" target="_blank" rel="noopener noreferrer">' + esc(link.label) + '</a>').join('') +
          '</div></section>'
        : '';

    return '<header class="head">' +
            '<h1 class="title">' + esc(desk.member) + ' · ' + esc(desk.dept) + '</h1>' +
            '<p class="fact">' + esc(TODAY) + '</p>' +
        '</header>' +
        '<div class="office-bar"><a class="office-back" href="#/">رجوع للغرفة</a></div>' +
        '<div class="office-order-block">' + orderButton(desk, true) +
            '<p class="office-order-help">الزرار بينسخ أمر ' + esc(desk.dept) + ' ويفتح واتساب والكلام جاهز في خانة الرسالة، تختار الشات معايا وتدوس إرسال.</p>' +
        '</div>' +
        '<section class="group"><p class="group-label">المكتب</p><h2 class="group-heading">شغله النهاردة</h2>' +
            '<dl class="rows">' + rows + '</dl>' +
        '</section>' +
        links +
        '<p class="closing">' + esc(CLOSING) + '</p>';
}

function render() {
    const id = decodeURIComponent((location.hash || '').replace(/^#\/?/, ''));
    const desk = desks.filter((item) => item.id === id)[0];
    page.innerHTML = desk ? detailHtml(desk) : roomHtml();
    document.title = desk ? desk.member + ' · ' + desk.dept : 'شركتك، ستة مكاتب في غرفة';
    window.scrollTo(0, 0);
}

/* The order button copies the words, then the link opens WhatsApp with the same text ready. */
function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        return navigator.clipboard.writeText(text).then(() => true).catch(() => legacyCopy(text));
    }
    return Promise.resolve(legacyCopy(text));
}

function legacyCopy(text) {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-1000px';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try {
        ok = document.execCommand('copy');
    } catch (error) {
        ok = false;
    }
    document.body.removeChild(area);
    return ok;
}

page.addEventListener('click', (event) => {
    const button = event.target.closest('.office-order');
    if (!button) return;
    const desk = desks.filter((item) => item.id === button.getAttribute('data-desk'))[0];
    if (!desk) return;
    copyText(desk.order).then((ok) => {
        const note = button.querySelector('.office-order-note');
        if (note) note.textContent = ok ? 'الأمر اتنسخ ✓' : 'الأمر جاهز في اللينك';
    });
});

window.addEventListener('hashchange', render);
render();
