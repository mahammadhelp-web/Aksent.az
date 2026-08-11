export interface ProcessStep {
  number: string;
  title: string;
  subtitle: string;
}

export interface Service {
  id: number;
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  imageSrc: string;
  heroImage: string;
  features?: string[];
  processSteps?: ProcessStep[];
  faqs?: Array<{
    question: string;
    answer: string;
  }>;
}

export const services: Service[] = [
  {
    id: 1,
    slug: 'dizayn-xidmetleri',
    name: 'Dizayn xidmətləri',
    subtitle: 'Korporativ stilin yaradılması, logo, branding',
    description: 'Biz sadəcə dizayn etmirik, brendinizin vizual hekayəsini və bazarda fərqlənmə strategiyasını qururuq. Peşəkar loqo dizaynından tutmuş, tam korporativ üslubun (brandbook) yaradılmasına qədər hər bir detalın sizin biznes dəyərlərinizə xidmət etməsini təmin edirik.',
    imageSrc: '/services/dizayn-xidmetleri/about.webp',
    heroImage: '/services/dizayn-xidmetleri/hero.webp',
    features: [
      'Logo və Brandbookun hazırlanması',
      'Korporativ üslub və Branbook'
    ],
    processSteps: [
      { number: "01.", title: "Briefing və Analiz", subtitle: "Müştəri istəklərini və brendin kimliyini dərindən araşdırırıq." },
      { number: "02.", title: "Konsepsiyanın Hazırlanması", subtitle: "Rəng palitrası, tipoqrafiya və ümumi vizual dili müəyyən edirik." },
      { number: "03.", title: "Dizayn və Təkmilləşdirmə", subtitle: "Seçilmiş konsept əsasında bütün vizual materialları hazırlayırıq." },
      { number: "04.", title: "Son Təqdimat və Təhvil", subtitle: "Faylları istifadəyə tam hazır və müxtəlif formatlarda təhvil veririk." }
    ],
    faqs: [
      {
        question: 'Dizayn xidmətlərinin qiyməti necə hesablanır?',
        answer: 'Dizayn xidmətlərinin qiyməti layihənin mürəkkəbliyindən, tələb olunan iş saatlarından və digər amillərdən asılı olaraq dəyişir.'
      },
      {
        question: 'Dizayn prosesi necə həyata keçirilir?',
        answer: 'Dizayn prosesi müştəri ilə ətraflı məsləhətləşmə ilə başlayır, sonra konsept işlənir və müştərinin istəkləri əsasında yekun dizayn yaradılır.'
      }
    ]
  },
  {
    id: 3,
    slug: 'col-reklamlari',
    name: 'Çöl reklamları',
    subtitle: 'İşıqlı/ışıqsız reklam, nəqliyyatda reklam, bilboardlar',
    description: 'Şəhərin hər nöqtəsində görünən olun. Geniş reklam şəbəkəmiz və peşəkar istehsalat briqadamızla işıqlı reklamlar, billboardlar, nəqliyyatda reklam və digər çöl reklamı həllərini ideyadan quraşdırmaya qədər həyata keçiririk.',
    imageSrc: '/services/col-reklamlari/about.webp',
    heroImage: '/services/col-reklamlari/hero.webp',
    features: [
      'İşıqlı və İşıqsız Reklam Panelləri',
      'Billboard və Şəhər Monitorları',
      'Nəqliyyat Vasitələrində Reklam (Branding)',
      'Binaların Fasad və Şüşə Üzəri Reklamları',
      'Yolüstü və Yönləndirici Reklam Nişanları'
    ],
    processSteps: [
      { number: "01.", title: "Yerində Ölçü və Qiymətləndirmə", subtitle: "Reklamın quraşdırılacağı məkanı ölçür və texniki imkanları analiz edirik." },
      { number: "02.", title: "Konstruksiya Dizaynı", subtitle: "Reklam panelinin davamlılığını və vizual görünüşünü layihələndiririk." },
      { number: "03.", title: "İstehsalat Mərhələsi", subtitle: "Metal, plastik və işıqlandırma elementlərindən istifadə edərək reklamı hazırlayırıq." },
      { number: "04.", title: "Montaj və Təhlükəsizlik", subtitle: "Peşəkar briqadamız tərəfindən reklamın təhlükəsiz quraşdırılmasını təmin edirik." }
    ],
    faqs: [
      {
        question: 'Çöl reklamlarının qiymətləri necə müəyyənləşdirilir?',
        answer: 'Çöl reklamlarının qiyməti ölçüsündən, yerləşdiyi məkandan, müddətindən və digər amillərdən asılı olaraq dəyişir.'
      },
      {
        question: 'Reklam dizaynını siz hazırlayırsınızmı?',
        answer: 'Bəli, biz həm dizayn, həm də çap və quraşdırma xidmətləri təqdim edirik.'
      }
    ]
  },
  {
    id: 2,
    slug: 'promo-ve-poliqrafiya',
    name: 'Promo məhsullar və poliqrafiya',
    subtitle: 'Bütün növ çap məhsullarının hazırlanması',
    description: 'Yüksək keyfiyyətli çap məhsulları və kreativ promo materiallar brendinizin fiziki dünyadakı imzasıdır. Vizit kartlarından tutmuş genişhəcmli kataloqlara və korporativ hədiyyələrə qədər hər bir məhsulda mükəmməl rəng dəqiqliyi və keyfiyyət təqdim edirik.',
    imageSrc: '/services/promo/about.webp',
    heroImage: '/services/promo/hero.webp',
    features: [
      'Ofset və Rəqəmsal Çap Həlləri',
      'Xüsusi Dizaynlı Qablaşdırma Həlləri'
    ],
    processSteps: [
      { number: "01.", title: "Məhsul Seçimi və Eskiz", subtitle: "Brendə uyğun ən yaxşı promo materialları və dizayn eskizlərini seçirik." },
      { number: "02.", title: "Pre-press (Çapa hazırlıq)", subtitle: "Dizaynın çap materialına tam uyğunluğunu və ölçüləri yoxlayırıq." },
      { number: "03.", title: "Yüksək Keyfiyyətli Çap", subtitle: "Müasir texnologiyalarla məhsulların üzərinə çap və ya markalanma edirik." },
      { number: "04.", title: "Qablaşdırma və Çatdırılma", subtitle: "Hazır məhsulları səliqəli şəkildə qablaşdırıb qeyd olunan ünvana təslim edirik." }
    ],
    faqs: [
      {
        question: 'Çap üçün minimum sifariş miqdarı nə qədərdir?',
        answer: 'Çap üçün minimum sifariş miqdarı məhsulun növündən asılı olaraq dəyişir. Daha ətraflı məlumat üçün bizimlə əlaqə saxlayın.'
      },
      {
        question: 'Çap üçün fayl formatı tələbləri nələrdir?',
        answer: 'Çap üçün ən yaxşı nəticəni almaq üçün faylların PDF/X-4 formatında, 300 DPI təsvir keyfiyyətində və qırpma xətləri ilə təqdim edilməsi tövsiyə olunur.'
      }
    ]
  },
  {
    id: 4,
    slug: 'sergi-stendleri',
    name: 'Sərgi stendləri',
    subtitle: 'Sərgilər üçün stendlər',
    description: 'Sərgilərdə və tədbirlərdə brendinizi ən yaxşı şəkildə təmsil edəcək kreativ stend həlləri təklif edirik. Modul və fərdi dizaynlı stendlərimizlə ziyarətçilərin diqqətini cəlb edən, yadda qalan bir sərgi zonası yaradırıq.',
    imageSrc: '/services/sergi-stendleri/about.webp',
    heroImage: '/services/sergi-stendleri/hero.webp',
    features: [
      'Fərdi dizayn əsasında sərgi stendlərinin qurulması.',
      'Modul və Portativ Stend Sistemləri',
      'Pop-up və Roll-up Bannerlər',
      'İnteraktiv Təqdimat Stendləri',
      'Sərgi Avadanlıqlarının İcarəsi və Montajı'
    ],
    processSteps: [
      { number: "01.", title: "Məkanın Planlaşdırılması", subtitle: "Sərgi sahəsinin ölçülərinə və zonalarına uyğun plan qururuq." },
      { number: "02.", title: "3D Modelləşdirmə", subtitle: "Stendin real görünüşünü əks tərəfə çatdırmaq üçün 3D renderlər hazırlayırıq." },
      { number: "03.", title: "Hazırlıq və Konstruksiya", subtitle: "Emalatxanada stendin əsas hissələrini və detallarını hazırlayırıq." },
      { number: "04.", title: "Sərgi Sahəsində Quraşdırma", subtitle: "Sərgidən öncə stendi yerində qurur və tam hazır vəziyyətə gətiririk." }
    ],
    faqs: [
      {
        question: 'Stendlərin daşınması və quraşdırılması daxildirmi?',
        answer: 'Bəli, stendlərin daşınması və peşəkarlarımız tərəfindən quraşdırılması xidmətimizə daxildir.'
      },
      {
        question: 'Stendləri neçə günə hazırlaya bilərsiniz?',
        answer: 'Standart stendləri 3-5 iş günü ərzində hazırlaya bilərik. Təcili sifarişlər üçün bizimlə əlaqə saxlayın.'
      }
    ]
  },

  {
    id: 6,
    slug: 'displey-ve-stendler',
    name: 'Displey və stendlər',
    subtitle: 'Sərgi və mağaza daxili displey həlləri',
    description: 'Şirkətinizin məhsullarını ən cəlbedici şəkildə nümayiş etdirən fərdi displey sistemləri hazırlayırıq. Mağaza daxili, sərgi və ya təqdimatlar üçün həm estetik, həm də funksional displey həlləri ilə satışlarınızı artırın.',
    imageSrc: '/services/displey-ve-stendler/about.webp',
    heroImage: '/services/displey-ve-stendler/hero.webp',
    features: [
      'Akril və plastik displeylər',
      'Karton və metal stendlər',
      'İşıqlı məhsul altlıqları',
      'Fərdi dizaynlı mağaza rəfləri'
    ],
    processSteps: [
      { number: "01.", title: "Konsepsiya", subtitle: "Məhsulunuza uyğun displey dizaynı hazırlayırıq." },
      { number: "02.", title: "Material seçimi", subtitle: "Davamlılıq və estetikaya uyğun materiallar müəyyən edilir." },
      { number: "03.", title: "Prototipləmə", subtitle: "İlk nümunə hazırlanır və sınaqdan keçirilir." },
      { number: "04.", title: "İstehsal", subtitle: "Yekun sayda istehsal və təslim." }
    ],
    faqs: [
      {
        question: 'Displeylər hansı materiallardan hazırlanır?',
        answer: 'Ehtiyaca uyğun olaraq akril, pleksiglas, metal, ağac və ya yüksək keyfiyyətli plastik materiallardan istifadə olunur.'
      },
      {
        question: 'Fərdi dizayn mümkündürmü?',
        answer: 'Bəli, hər bir displey məhz sizin məhsulunuzun ölçülərinə və brend rənglərinizə uyğun olaraq sıfırdan dizayn edilir.'
      }
    ]
  },
  {
    id: 7,
    slug: 'prezident-stendleri',
    name: 'Prezident stendləri',
    subtitle: 'Yüksək səviyyəli tədbirlər üçün eksklüziv stend həlləri',
    description: 'Dövlət səviyyəli və ya yüksək statuslu tədbirlər üçün nəzərdə tutulmuş "Prezident stendləri" brendinizi ən yüksək zirvədə təmsil edir. Premium materiallar və xüsusi işıqlandırma sistemləri ilə hazırlanan bu stendlər mükəmməlliyi ilə seçilir.',
    imageSrc: '/services/prezident-stendleri/about.webp',
    heroImage: '/services/prezident-stendleri/hero.webp',
    features: [
      'Premium materiallar (ağac, şüşə, metal)',
      'Vahid sistemli işıqlandırma',
      'Multimediya inteqrasiyası',
      'VİP qonaqlar üçün zonalar'
    ],
    processSteps: [
      { number: "01.", title: "Brifinq", subtitle: "Tədbirin statusuna uyğun tələblər müəyyən edilir." },
      { number: "02.", title: "Eksklüziv Dizayn", subtitle: "3D formatda fərdi dizayn hazırlanır." },
      { number: "03.", title: "Texniki Hazırlıq", subtitle: "Yüksək dəqiqlikli istehsalat prosesi." },
      { number: "04.", title: "Ekspress Quraşdırma", subtitle: "Qısa zamanda mükəmməl montaj." }
    ],
    faqs: [
      {
        question: 'Prezident stendlərinin digərlərindən fərqi nədir?',
        answer: 'Bu stendlər ən yüksək keyfiyyətli materiallar, qüsursuz işləmə və xüsusi təhlükəsizlik standartları ilə hazırlanır.'
      },
      {
        question: 'Sifariş üçün nə qədər vaxt tələb olunur?',
        answer: 'Layihənin mürəkkəbliyindən asılı olaraq ən azı 2-3 həftə öncədə müraciət etməyiniz tövsiyə olunur.'
      }
    ]
  },
  {
    id: 8,
    slug: 'reqemsal-monitorlar',
    name: 'Rəqəmsal Monitorlar',
    subtitle: 'İnnovativ reklam və vizual ünsiyyət vasitələri',
    description: 'Müasir rəqəmsal dövrün tələblərinə cavab verən monitor həllərimizlə mesajınızı kütlələrə daha sürətli çatdırın. Yüksək keyfiyyətli LED və LCD panellər vasitəsilə reklamlarınızı dinamik idarə edin.',
    imageSrc: '/services/reqemsal-monitorlar/about_opt_final.webp',
    heroImage: '/services/reqemsal-monitorlar/hero.webp',
    features: [
      '4K keyfiyyətli video ekranlar',
      'Sensorlu (Touchscreen) köşklər',
      'Uzaqdan idarəetmə sistemi',
      'İncə və müasir dizaynlı monitorlar'
    ],
    processSteps: [
      { number: "01.", title: "Analiz", subtitle: "Monitorun yerləşəcəyi məkan və məqsəd öyrənilir." },
      { number: "02.", title: "Seçim", subtitle: "Ehtiyaca uyğun texniki parametrlər təklif olunur." },
      { number: "03.", title: "İnteqrasiya", subtitle: "Proqram təminatı və montaj işləri." },
      { number: "04.", title: "Monitorinq", subtitle: "Sistemin fasiləsiz işinə nəzarət." }
    ],
    faqs: [
      {
        question: 'Rəqəmsal monitorlar açıq havada istifadə edilə bilərmi?',
        answer: 'Bəli, biz həm daxili məkan (Indoor), həm də çöl hava şəraitinə davamlı (Outdoor) monitorlar təklif edirik.'
      },
      {
        question: 'Monitorlara zəmanət verilirmi?',
        answer: 'Bəli, bütün avadanlıqlarımıza və quraşdırma işlərinə rəsmi zəmanət və texniki dəstək veririk.'
      }
    ]
  }
];

export const SERVICE_PORTFOLIO_MAP: Record<string, string[]> = {
  "dizayn-xidmetleri": ["Branding"],
  "col-reklamlari": ["Çöl reklamları", "Nəqliyyat reklamları", "Pilonlar"],
  "promo-ve-poliqrafiya": ["Promo və Poliqrafiya"],
  "sergi-stendleri": ["Sərgi stendləri"],
  "displey-ve-stendler": ["Displey və stendlər"],
  "prezident-stendleri": ["Prezident stendləri"],
  "reqemsal-monitorlar": ["İç məkan reklamları", "Çöl reklamları"]
};
