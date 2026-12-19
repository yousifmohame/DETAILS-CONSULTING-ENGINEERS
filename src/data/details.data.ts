export type Locale = 'ar' | 'en';

export interface Bilingual {
  ar: string;
  en: string;
}

export interface HeroShowcaseModel {
  id: string;
  code: string;
  title: Bilingual;
  district: Bilingual;
  area: Bilingual;
  scope: Bilingual;
  elevationMax: string;
  image: string;
}

export interface ServiceAnnotationNode {
  id: string;
  /** Pin X/Y percentage on the interactive CAD/3D viewport */
  x: number;
  y: number;
  /** Label tag box X/Y percentage */
  tagX: number;
  tagY: number;
  code: string;
  label: Bilingual;
}

export interface ServiceGroup {
  code: string;
  title: Bilingual;
  summary: Bilingual;
  viewportImage: string;
  viewportCaption: Bilingual;
  nodes: ServiceAnnotationNode[];
  services: Array<{
    title: Bilingual;
    desc: Bilingual;
  }>;
}

export interface ProjectItem {
  code: string;
  category: 'commercial' | 'residential' | 'planning';
  categoryLabel: Bilingual;
  title: Bilingual;
  location: Bilingual;
  area: Bilingual;
  image: string;
  featured?: boolean;
}

export const DETAILS_DATA = {
  brand: {
    name: {
      ar: 'ديتيلز للاستشارات الهندسية',
      en: 'DETAILS Consulting Engineers',
    },
    shortName: {
      ar: 'ديتيلز',
      en: 'DETAILS',
    },
    wordmark: 'DETAILS · CONSULTING ENGINEERS',
    slogan: {
      ar: 'تفاصيل تصنع الفارق.',
      en: 'Details make the difference.',
    },
    seoTitle: {
      ar: 'ديتيلز للاستشارات الهندسية — استشارات هندسية ومعمارية متكاملة في الرياض',
      en: 'DETAILS Consulting Engineers — Architectural & Engineering Consultancy in Riyadh',
    },
    seoDescription: {
      ar: 'ديتيلز للاستشارات الهندسية بالرياض: استشارات هندسية متكاملة تجمع بين جودة التصميم والخبرة الفنية والمعرفة التنظيمية — تصميم معماري وإنشائي، تراخيص بلدي، مطابقة تنظيمية، وإشراف هندسي.',
      en: 'DETAILS Consulting Engineers in Riyadh: integrated architectural & structural design, municipal permitting, regulatory compliance, Architect of Record (AoR), and construction supervision.',
    },
    logoMark: 'https://details-consults.com/logo-mark.png',
    phoneDisplay: '059 072 2827',
    phoneIntl: '+966 59 072 2827',
    phoneE164: '+966590722827',
    whatsapp: '966590722827',
    email: 'info@details-consults.com',
    coordinates: '24°44\'57"N · 46°40\'05"E',
    address: {
      street: {
        ar: 'شارع الإمام سعود بن عبدالعزيز، حي الملك فهد',
        en: 'Imam Saud Ibn Abdulaziz St., King Fahd District',
      },
      city: {
        ar: 'الرياض 12274، المملكة العربية السعودية',
        en: 'Riyadh 12274, Kingdom of Saudi Arabia',
      },
    },
    hours: {
      ar: 'الأحد إلى الخميس · 9:00 صباحاً – 5:00 مساءً',
      en: 'Sunday to Thursday · 9:00 AM – 5:00 PM',
    },
    googleMapsUrl: 'https://maps.app.goo.gl/bqGMsWCfTMCBDfV9A',
  },

  nav: [
    { label: { ar: 'الرئيسية', en: 'Home' }, href: { ar: '#top', en: '#top' } },
    { label: { ar: 'منظومة الخدمات', en: 'Services' }, href: { ar: '#services', en: '#services' } },
    { label: { ar: 'منهجية العمل', en: 'Process' }, href: { ar: '#process', en: '#process' } },
    { label: { ar: 'المشاريع', en: 'Projects' }, href: { ar: '#projects', en: '#projects' } },
    { label: { ar: 'عن ديتيلز', en: 'About' }, href: { ar: '#about', en: '#about' } },
    { label: { ar: 'نطاق الأعمال', en: 'Footprint' }, href: { ar: '#footprint', en: '#footprint' } },
    { label: { ar: 'تواصل معنا', en: 'Contact' }, href: { ar: '#contact', en: '#contact' } },
  ],

  hero: {
    eyebrow: {
      ar: 'الرياض · استشارات معمارية وهندسية وتنظيمية معتمدة',
      en: 'RIYADH · ARCHITECTURAL, STRUCTURAL & REGULATORY CONSULTANCY',
    },
    headline: {
      ar: 'تفاصيل تصنع الفارق في كل منشأة نصمّمها',
      en: 'Details Make the Difference in Every Structure We Engineer',
    },
    subheadline: {
      ar: 'استشارات هندسية متكاملة تجمع بين جودة التصميم المعماري، الدقة الإنشائية، والمعرفة التنظيمية العميقة باشتراطات أمانة الرياض ومنصة بلدي وكود البناء السعودي.',
      en: 'Integrated engineering consultancy uniting architectural design quality, structural rigor, and deep regulatory intelligence across Riyadh Municipality, Balady, and Saudi Building Code standards.',
    },
    primaryCta: {
      ar: 'اطلب استشارة هندسية',
      en: 'Request Consultation',
    },
    secondaryCta: {
      ar: 'استعرض المشاريع',
      en: 'Explore Portfolio',
    },
    whatsappPrefill: {
      ar: 'السلام عليكم، أتواصل مع مكتب ديتيلز للاستشارات الهندسية لطلب استشارة هندسية لمشروعي.',
      en: 'Hello DETAILS Consulting Engineers, I would like to request an engineering consultation for my project.',
    },
    metrics: [
      {
        num: '139',
        label: {
          ar: 'رخصة بناء وهدم وشهادة إتمام بناء',
          en: 'Permits & Completion Certificates',
        },
      },
      {
        num: '65',
        label: {
          ar: 'عمل تخطيط وتقسيم أراضٍ بمناطق الرياض',
          en: 'Land Planning & Subdivision Works',
        },
      },
      {
        num: '45',
        label: {
          ar: 'تصميماً سكنياً وتجارياً بالرياض ومكة',
          en: 'Residential & Commercial Designs',
        },
      },
      {
        num: '35',
        label: {
          ar: 'مشروع إشراف هندسي بوسط وشرق الرياض',
          en: 'Construction Supervision Projects',
        },
      },
    ],
    models: [
      {
        id: 'nakheel-towers',
        code: 'DT-C-01',
        title: {
          ar: 'الأبراج المكتبية الثلاثة — حي النخيل',
          en: 'Three Office Towers — Al Nakheel',
        },
        district: { ar: 'حي النخيل، الرياض', en: 'Al Nakheel, Riyadh' },
        area: { ar: '10,700 م²', en: '10,700 m²' },
        scope: { ar: 'تصميم معماري متكامل', en: 'Architectural Design' },
        elevationMax: '+48.50m',
        image: 'https://details-consults.com/projects/nakheel-office-tower/1.webp',
      },
      {
        id: 'sahafa-tower',
        code: 'DT-C-03',
        title: {
          ar: 'برج تجاري وإداري — حي الصحافة',
          en: 'Commercial Tower — Al Sahafa',
        },
        district: { ar: 'حي الصحافة، الرياض', en: 'Al Sahafa, Riyadh' },
        area: { ar: '2,000 م²', en: '2,000 m²' },
        scope: { ar: 'تصميم معماري وتراخيص', en: 'Architecture & Permits' },
        elevationMax: '+42.00m',
        image: 'https://details-consults.com/projects/sahafa-commercial-tower/1.webp',
      },
      {
        id: 'hittin-palace',
        code: 'DT-V-17',
        title: {
          ar: 'قصر خاص مع استراحة — حي حطين',
          en: 'Private Palace & Retreat — Hittin',
        },
        district: { ar: 'حي حطين، الرياض', en: 'Hittin, Riyadh' },
        area: { ar: 'قصور وفلل خاصة', en: 'Luxury Residence' },
        scope: { ar: 'تصميم معماري وداخلي', en: 'Architecture & Interiors' },
        elevationMax: '+14.80m',
        image: 'https://details-consults.com/projects/hittin-palace/1.webp',
      },
    ] as HeroShowcaseModel[],
  },

  servicesAnatomy: {
    eyebrow: {
      ar: 'التشريح الهندسي للخدمات · 5 قطاعات · 15 خدمة تخصصية',
      en: 'ENGINEERING DISCIPLINE ANATOMY · 5 PILLARS · 15 SERVICES',
    },
    title: {
      ar: 'منظومة استشارية تغطي دورة حياة المنشأة بالكامل',
      en: 'Full-Lifecycle Engineering & Regulatory Architecture',
    },
    subtitle: {
      ar: 'اسحب خط القطع الهندسي بين المخطط المعماري (CAD) والواقع المبني (3D)، أو اختر القطاع الهندسي لاستعراض نقاط التدخل الفني على المنشأة.',
      en: 'Drag the section divider between CAD linework and 3D reality, or select an engineering pillar to inspect technical intervention nodes.',
    },
    groups: [
      {
        code: 'S-01',
        title: {
          ar: 'التصميم المعماري والهندسي المتكامل',
          en: 'Architectural & Multidisciplinary Design',
        },
        summary: {
          ar: 'من دراسة الأرض والفكرة المعمارية إلى المخططات الإنشائية والكهروميكانيكية ومخططات السلامة والدفاع المدني.',
          en: 'From plot analysis and architectural concept to structural, MEP, interior, and Civil Defense life-safety packages.',
        },
        viewportImage: 'https://details-consults.com/projects/sahafa-towers/1.webp',
        viewportCaption: {
          ar: 'أبراج إدارية بحي الصحافة · DT-C-02 · تكامل الكتلة والهيكل والواجهات',
          en: 'Al Sahafa Office Towers · DT-C-02 · Envelope, Structure & MEP Coordination',
        },
        nodes: [
          {
            id: 'n1',
            x: 36,
            y: 30,
            tagX: 25,
            tagY: 17,
            code: 'ARC-01',
            label: { ar: 'تشكيل الواجهات وكاسرات الشمس', en: 'Facade Louvers & Envelope' },
          },
          {
            id: 'n2',
            x: 54,
            y: 48,
            tagX: 73,
            tagY: 28,
            code: 'STR-02',
            label: { ar: 'النواة الإنشائية والأحمال (SBC)', en: 'SBC Structural Core' },
          },
          {
            id: 'n3',
            x: 48,
            y: 74,
            tagX: 73,
            tagY: 78,
            code: 'SAF-03',
            label: { ar: 'مسارات السلامة والدفاع المدني', en: 'Civil Defense Life-Safety' },
          },
        ],
        services: [
          {
            title: { ar: 'التصميم المعماري', en: 'Architectural Design' },
            desc: {
              ar: 'تصميم الأبراج والعمائر والفلل والمباني التجارية من الفكرة إلى مخططات الترخيص.',
              en: 'Towers, apartment buildings, villas & commercial complexes from concept to permit.',
            },
          },
          {
            title: { ar: 'التصميم الإنشائي والكهروميكانيكي (MEP)', en: 'Structural & MEP Engineering' },
            desc: {
              ar: 'مخططات إنشائية آمنة واقتصادية مع تنسيق التكييف والكهرباء والسباكة بدون تعارضات.',
              en: 'Code-compliant structural framing coordinated with HVAC, electrical, and plumbing.',
            },
          },
          {
            title: { ar: 'التصميم الداخلي وتوزيع الأثاث', en: 'Interior Design & FF&E' },
            desc: {
              ar: 'تصميم داخلي عصري أو كلاسيكي مع مخططات تنفيذية وتوزيع أثاث (34+ مشروعاً منفذاً).',
              en: 'Contemporary & classic interior layouts with furniture selection (34+ works).',
            },
          },
          {
            title: { ar: 'مخططات السلامة والدفاع المدني', en: 'Fire & Civil Defense Drawings' },
            desc: {
              ar: 'مخططات الوقاية من الحريق ومسارات الإخلاء وتجهيزها لاعتماد منصة سلامة.',
              en: 'Fire protection & egress drawings prepared for Civil Defense approval.',
            },
          },
          {
            title: { ar: 'التخطيط العمراني وتقسيم الأراضي', en: 'Urban Planning & Subdivisions' },
            desc: {
              ar: 'مخططات تنظيمية ودراسات استعمالات الأراضي وتطوير المواقع (65+ عمل تخطيط).',
              en: 'Masterplans, land-use studies, and subdivision layouts (65+ planning works).',
            },
          },
        ],
      },
      {
        code: 'S-02',
        title: {
          ar: 'التراخيص واعتمادات الجهات الرسمية',
          en: 'Permits & Municipal Authority Approvals',
        },
        summary: {
          ar: 'قيادة ملف الترخيص من المراجعة الفنية للارتدادات والمواقف والارتفاعات حتى صدور الرخصة وشهادة الإتمام.',
          en: 'End-to-end permit management covering setbacks, parking, heights, Balady submissions, and completion certificates.',
        },
        viewportImage: 'https://details-consults.com/projects/mixed-use-restaurants-offices/1.webp',
        viewportCaption: {
          ar: 'مبنى مطاعم ومكاتب متعدد الاستخدامات · DT-C-04 · 5,900 م²',
          en: 'Mixed-Use Restaurants & Offices · DT-C-04 · 5,900 m²',
        },
        nodes: [
          {
            id: 'n1',
            x: 38,
            y: 35,
            tagX: 18,
            tagY: 20,
            code: 'PRM-01',
            label: { ar: 'ضوابط الارتفاعات ونسب البناء', en: 'Height & FAR Compliance' },
          },
          {
            id: 'n2',
            x: 62,
            y: 68,
            tagX: 78,
            tagY: 74,
            code: 'PRM-02',
            label: { ar: 'الارتدادات النظامية ومداخل المواقف', en: 'Setbacks & Parking Ingress' },
          },
        ],
        services: [
          {
            title: { ar: 'التراخيص والمعاملات البلدية', en: 'Building Permits & Completion Certs' },
            desc: {
              ar: 'رخص البناء والهدم والترميم وشهادات إتمام البناء عبر بلدي (139+ رخصة منجزة).',
              en: 'Building, demolition, and completion certificates from submission to issuance (139+).',
            },
          },
          {
            title: { ar: 'الاعتماد لدى الجهات الرسمية', en: 'Authority Drawing Approvals' },
            desc: {
              ar: 'مراجعة واعتماد مخططاتك الجاهزة لدى الأمانة والجهات الخدمية بسرعة وموثوقية.',
              en: 'Reviewing and securing official authority approvals for pre-drafted packages.',
            },
          },
        ],
      },
      {
        code: 'S-03',
        title: {
          ar: 'المطابقة التنظيمية وتسوية أوضاع المباني القائمة',
          en: 'Regulatory Compliance & Building Regularization',
        },
        summary: {
          ar: 'فحص المباني القائمة ومعالجة المعاملات الهندسية المتعثرة وتصحيح الفجوات التنظيمية وفق اشتراطات البلدية.',
          en: 'Assessing existing buildings, resolving stalled municipal cases, and regularizing compliance gaps.',
        },
        viewportImage: 'https://details-consults.com/projects/raed-apartments/1.webp',
        viewportCaption: {
          ar: 'مجمع عمائر سكنية بحي الرائد · DT-A-11 · 26,600 م²',
          en: 'Al Raed Residential Complex · DT-A-11 · 26,600 m²',
        },
        nodes: [
          {
            id: 'n1',
            x: 45,
            y: 44,
            tagX: 20,
            tagY: 22,
            code: 'REG-01',
            label: { ar: 'مطابقة الوضع القائم مع الاشتراطات', en: 'As-Built Code Gap Audit' },
          },
          {
            id: 'n2',
            x: 64,
            y: 62,
            tagX: 78,
            tagY: 72,
            code: 'REG-02',
            label: { ar: 'معالجة ملاحظات الأمانة وتعديل الرخص', en: 'Municipal Comment Resolution' },
          },
        ],
        services: [
          {
            title: { ar: 'المطابقة التنظيمية وتسوية أوضاع المباني', en: 'Building Regularization & Compliance' },
            desc: {
              ar: 'فحص المباني القائمة وتصحيح أوضاعها النظامية وإعداد ملفات المطابقة الهندسية.',
              en: 'Technical assessment of existing assets and legitimate compliance documentation.',
            },
          },
          {
            title: { ar: 'إدارة الاعتمادات والمعاملات المتعثرة', en: 'Stalled Municipal Case Management' },
            desc: {
              ar: 'الرد الفني الدقيق على ملاحظات البلدية وتجديد أو تعديل الرخص القائمة دون تأخير.',
              en: 'Resolving stalled submissions, technical responses, and permit amendments.',
            },
          },
        ],
      },
      {
        code: 'S-04',
        title: {
          ar: 'استشارات المطورين والمكتب المحلي المعتمد (AoR)',
          en: 'Developers & Local Architect of Record (AoR)',
        },
        summary: {
          ar: 'الشريك الهندسي المحلي في المملكة لتطويع تصاميم المكاتب العالمية وفق الكود السعودي وقيادة التراخيص والتنفيذ.',
          en: 'Local Saudi partner localization of international designs to SBC standards and full AoR delivery.',
        },
        viewportImage: 'https://details-consults.com/projects/nakheel-office-tower/1.webp',
        viewportCaption: {
          ar: 'الأبراج المكتبية الثلاثة بحي النخيل · DT-C-01 · 10,700 م²',
          en: 'Al Nakheel Three Office Towers · DT-C-01 · 10,700 m²',
        },
        nodes: [
          {
            id: 'n1',
            x: 44,
            y: 32,
            tagX: 18,
            tagY: 18,
            code: 'AOR-01',
            label: { ar: 'مواءمة التصاميم العالمية للكود السعودي', en: 'International-to-SBC Localization' },
          },
          {
            id: 'n2',
            x: 54,
            y: 66,
            tagX: 78,
            tagY: 74,
            code: 'AOR-02',
            label: { ar: 'اعتماد الرخصة من الجولة الأولى', en: 'First-Round Permit Leadership' },
          },
        ],
        services: [
          {
            title: { ar: 'المكتب المحلي المعتمد (Architect of Record)', en: 'Local Architect of Record (AoR)' },
            desc: {
              ar: 'تطوير تصاميم المكاتب العالمية وإعداد الرسومات التنفيذية وتنسيق التخصصات وقيادة الاعتماد.',
              en: 'Local architectural development, construction documents, and full permit leadership.',
            },
          },
          {
            title: { ar: 'مواءمة الاشتراطات للمشاريع المشتركة', en: 'Code Compliance & Permit Lead' },
            desc: {
              ar: 'تحويل التصاميم الأولية إلى ملف متوافق مع الكود السعودي وجاهز للترخيص من أول جولة.',
              en: 'Aligning design concepts with SBC & local regulations for first-round approval.',
            },
          },
        ],
      },
      {
        code: 'S-05',
        title: {
          ar: 'الإشراف الهندسي والمساحة والكميات والفحص',
          en: 'Supervision, Surveying, BOQ & Technical Reports',
        },
        summary: {
          ar: 'حماية استثمار العميل ميدانياً عبر الإشراف الهندسي، الرفع المساحي والفرز، وحصر الكميات والتقارير الفنية.',
          en: 'Protecting project quality and cost on site through field supervision, cadastral surveying, and BOQ.',
        },
        viewportImage: 'https://details-consults.com/projects/arid-events-hall/1.webp',
        viewportCaption: {
          ar: 'قاعة احتفالات بحي العارض · DT-H-20 · 7,800 م²',
          en: 'Al Arid Events Hall · DT-H-20 · 7,800 m²',
        },
        nodes: [
          {
            id: 'n1',
            x: 36,
            y: 52,
            tagX: 18,
            tagY: 22,
            code: 'SUP-01',
            label: { ar: 'إشراف ميداني واعتماد مواد التنفيذ', en: 'Field Inspection & Submittals' },
          },
          {
            id: 'n2',
            x: 64,
            y: 72,
            tagX: 76,
            tagY: 78,
            code: 'SRV-02',
            label: { ar: 'الرفع المساحي والفرز وحصر الكميات', en: 'Cadastral Survey & Cost BOQ' },
          },
        ],
        services: [
          {
            title: { ar: 'الإشراف على التنفيذ', en: 'Construction Supervision' },
            desc: {
              ar: 'متابعة مراحل البناء في الموقع واعتماد المواد وضبط الجودة (35+ مشروع إشراف).',
              en: 'On-site stage inspections, material approvals, and quality management (35+ works).',
            },
          },
          {
            title: { ar: 'المساحة والفرز والدمج', en: 'Surveying, Subdivision & Merging' },
            desc: {
              ar: 'الرفع المساحي الدقيق، فرز القطع السكنية والتجارية، أو دمج القطع المتجاورة نظامياً.',
              en: 'Precise land surveys, splitting plots, or merging adjacent parcels.',
            },
          },
          {
            title: { ar: 'حصر الكميات وتقدير التكاليف', en: 'Quantity & Cost Estimation (BOQ)' },
            desc: {
              ar: 'إعداد جداول كميات دقيقة وتقدير تكلفة معياري لمقارنة عروض المقاولين بشفافية.',
              en: 'Detailed bills of quantities and cost benchmarks for contractor tendering.',
            },
          },
          {
            title: { ar: 'التقارير الفنية وفحص المباني', en: 'Technical Reports & Building Inspection' },
            desc: {
              ar: 'فحص سلامة المباني القائمة وإصدار تقارير هندسية معتمدة بحالتها الإنشائية والفنية.',
              en: 'Comprehensive structural & condition inspections with certified technical reports.',
            },
          },
        ],
      },
    ] as ServiceGroup[],
  },

  process: {
    eyebrow: {
      ar: 'منهجية ديتيلز · كيف نعمل معك',
      en: 'DETAILS WORKFLOW · HOW WE WORK WITH YOU',
    },
    title: {
      ar: 'أربع مراحل هندسية واضحة من الأرض حتى التسليم',
      en: 'Four Clear Engineering Stages From Plot to Handover',
    },
    steps: [
      {
        num: '01',
        title: { ar: 'نسمع وندرس', en: 'Listen & Study' },
        desc: {
          ar: 'ندرس الصك، قرار المساحة، اشتراطات المنطقة والارتدادات، ونحلل احتياجك التشغيلي والميزانية المستهدفة بدقة.',
          en: 'We study the title deed, survey dimensions, zoning regulations, operational brief, and target budget.',
        },
      },
      {
        num: '02',
        title: { ar: 'نصمّم بتفاصيل متكاملة', en: 'Design With Precision' },
        desc: {
          ar: 'نطور البدائل المعمارية، الواجهات ثلاثية الأبعاد، والمخططات الإنشائية والكهروميكانيكية والسلامة المتوافقة مع الكود.',
          en: 'We craft architectural massing, 3D renders, and coordinated structural, MEP, and life-safety drawings.',
        },
      },
      {
        num: '03',
        title: { ar: 'نستخرج الرخصة والاعتمادات', en: 'Secure Permits & Approvals' },
        desc: {
          ar: 'ندير المعاملة عبر منصة بلدي والأمانة والدفاع المدني والجهات الخدمية ونتابع الملاحظات الفنية حتى صدور الرخصة.',
          en: 'We lead submissions across Balady, Municipality, and Civil Defense until official permit issuance.',
        },
      },
      {
        num: '04',
        title: { ar: 'نشرف على التنفيذ حتى الإتمام', en: 'Supervise to Completion' },
        desc: {
          ar: 'نتابع جودة التنفيذ الميداني، اعتماد المواد، ومطابقة المخططات حتى استخراج شهادة إتمام البناء.',
          en: 'We inspect site execution, approve contractor submittals, and secure the final completion certificate.',
        },
      },
    ],
  },

  portfolio: {
    eyebrow: {
      ar: 'معرض الأعمال الموثقة · 26 مشروعاً مختاراً من أصل +140 عملاً',
      en: 'VERIFIED PORTFOLIO · 26 FEATURED WORKS OUT OF 140+',
    },
    title: {
      ar: 'مشاريع معمارية وعمرانية بتوقيع ديتيلز',
      en: 'Architectural & Urban Landmarks by DETAILS',
    },
    filters: [
      { id: 'all', label: { ar: 'جميع المشاريع', en: 'All Projects' } },
      { id: 'commercial', label: { ar: 'أبراج ومباني تجارية', en: 'Office & Commercial' } },
      { id: 'residential', label: { ar: 'مجمعات سكنية وقصور', en: 'Residential & Palaces' } },
      { id: 'planning', label: { ar: 'قاعات وتخطيط عمراني', en: 'Halls & Masterplanning' } },
    ],
    items: [
      {
        code: 'DT-C-01',
        category: 'commercial',
        categoryLabel: { ar: 'أبراج مكتبية وتجارية', en: 'Office & Commercial' },
        title: { ar: 'الأبراج المكتبية الثلاثة بحي النخيل', en: 'Three Office Towers in Al Nakheel' },
        location: { ar: 'حي النخيل، الرياض', en: 'Al Nakheel, Riyadh' },
        area: { ar: '10,700 م²', en: '10,700 m²' },
        image: 'https://details-consults.com/projects/nakheel-office-tower/1.webp',
        featured: true,
      },
      {
        code: 'DT-A-11',
        category: 'residential',
        categoryLabel: { ar: 'مجمعات سكنية', en: 'Apartment Complex' },
        title: { ar: 'مجمع عمائر سكنية بحي الرائد', en: 'Apartment Complex in Al Raed' },
        location: { ar: 'حي الرائد، الرياض', en: 'Al Raed, Riyadh' },
        area: { ar: '26,600 م²', en: '26,600 m²' },
        image: 'https://details-consults.com/projects/raed-apartments/1.webp',
        featured: true,
      },
      {
        code: 'DT-C-04',
        category: 'commercial',
        categoryLabel: { ar: 'متعدد الاستخدامات', en: 'Mixed-Use' },
        title: { ar: 'مبنى مطاعم ومكاتب متعدد الاستخدامات', en: 'Mixed-Use Restaurants & Offices' },
        location: { ar: 'الرياض', en: 'Riyadh' },
        area: { ar: '5,900 م²', en: '5,900 m²' },
        image: 'https://details-consults.com/projects/mixed-use-restaurants-offices/1.webp',
      },
      {
        code: 'DT-C-03',
        category: 'commercial',
        categoryLabel: { ar: 'أبراج تجارية', en: 'Commercial Tower' },
        title: { ar: 'برج تجاري بحي الصحافة', en: 'Commercial Tower in Al Sahafa' },
        location: { ar: 'حي الصحافة، الرياض', en: 'Al Sahafa, Riyadh' },
        area: { ar: '2,000 م²', en: '2,000 m²' },
        image: 'https://details-consults.com/projects/sahafa-commercial-tower/1.webp',
      },
      {
        code: 'DT-V-17',
        category: 'residential',
        categoryLabel: { ar: 'قصور وفلل خاصة', en: 'Palaces & Villas' },
        title: { ar: 'قصر خاص مع استراحة بحي حطين', en: 'Palace With Guest Retreat in Hittin' },
        location: { ar: 'حي حطين، الرياض', en: 'Hittin, Riyadh' },
        area: { ar: 'حي حطين', en: 'Hittin District' },
        image: 'https://details-consults.com/projects/hittin-palace/1.webp',
      },
      {
        code: 'DT-H-20',
        category: 'planning',
        categoryLabel: { ar: 'قاعات ومناسبات', en: 'Event Venues' },
        title: { ar: 'قاعة احتفالات كبرى بحي العارض', en: 'Grand Events Hall in Al Arid' },
        location: { ar: 'حي العارض، الرياض', en: 'Al Arid, Riyadh' },
        area: { ar: '7,800 م²', en: '7,800 m²' },
        image: 'https://details-consults.com/projects/arid-events-hall/1.webp',
      },
      {
        code: 'DT-H-21',
        category: 'planning',
        categoryLabel: { ar: 'قصور احتفالات', en: 'Event Palaces' },
        title: { ar: 'قصر احتفالات بحي النرجس', en: 'Events Palace in Al Narjis' },
        location: { ar: 'حي النرجس، الرياض', en: 'Al Narjis, Riyadh' },
        area: { ar: '7,500 م²', en: '7,500 m²' },
        image: 'https://details-consults.com/projects/narjis-events-palace/1.webp',
      },
      {
        code: 'DT-V-15',
        category: 'residential',
        categoryLabel: { ar: 'فلل سكنية', en: 'Residential Villas' },
        title: { ar: 'فلل سكنية خاصة بحي النخيل', en: 'Private Villas in Al Nakheel' },
        location: { ar: 'حي النخيل، الرياض', en: 'Al Nakheel, Riyadh' },
        area: { ar: 'حي النخيل', en: 'Al Nakheel' },
        image: 'https://details-consults.com/projects/nakheel-villas/1.webp',
      },
      {
        code: 'DT-P-26',
        category: 'planning',
        categoryLabel: { ar: 'تخطيط عمراني', en: 'Urban Masterplan' },
        title: { ar: 'تخطيط أرض لمشروع سكني تجاري في الجبيل', en: 'Residential & Commercial Masterplan — Jubail' },
        location: { ar: 'الجبيل', en: 'Al Jubail' },
        area: { ar: '352,400 م²', en: '352,400 m²' },
        image: 'https://details-consults.com/projects/jubail-land-plan/1.webp',
      },
    ] as ProjectItem[],
  },

  about: {
    eyebrow: {
      ar: 'عن ديتيلز للاستشارات الهندسية',
      en: 'ABOUT DETAILS CONSULTING ENGINEERS',
    },
    title: {
      ar: 'دقة التفاصيل الهندسية وسرعة الإنجاز التنظيمي تحت سقف واحد',
      en: 'Architectural Precision & Regulatory Speed Under One Roof',
    },
    overview: {
      ar: 'ديتيلز للاستشارات الهندسية مكتب متخصص مقره الرياض، يقدم الحلول الهندسية المتكاملة في مجالات التصميم المعماري والهندسي، التراخيص والمطابقة التنظيمية، وإدارة المشاريع والإشراف على التنفيذ، عبر فريق يجمع بين الخبرة الميدانية والمعرفة الدقيقة باشتراطات الجهات.',
      en: 'Headquartered in King Fahd District, Riyadh, DETAILS Consulting Engineers delivers integrated architectural design, structural & MEP engineering, municipal permitting, and site supervision.',
    },
    cards: [
      {
        tag: '01',
        title: { ar: 'رؤيتنا', en: 'Our Vision' },
        text: {
          ar: 'أن نكون من المكاتب الرائدة في مجال الاستشارات الهندسية عبر تقديم حلول مبتكرة ومستدامة تعتمد على أدق التفاصيل وتحقق أعلى معايير الجودة في قطاع البناء والتشييد.',
          en: 'To lead engineering consultancy through innovative, sustainable solutions built on attention to the finest details and construction quality.',
        },
      },
      {
        tag: '02',
        title: { ar: 'رسالتنا', en: 'Our Mission' },
        text: {
          ar: 'تقديم خدمات استشارية هندسية متكاملة ترتكز على الدقة والاحترافية من الفكرة حتى التنفيذ، مع اختصار الإجراءات وحماية وقت واستثمار العميل.',
          en: 'Delivering integrated engineering consultancy grounded in precision at every stage from concept to construction while streamlining approvals.',
        },
      },
      {
        tag: '03',
        title: { ar: 'كلمتنا', en: 'Our Philosophy' },
        text: {
          ar: 'نؤمن أن الاهتمام بأدق التفاصيل هو الطريق الحقيقي لصناعة نتائج تليق بثقة عملائنا، وتحويل الأفكار إلى مبانٍ تحمل قيمة وجودة وتأثيراً يدوم.',
          en: 'We believe attention to the smallest detail is the true path to buildings of lasting architectural value, compliance, and client trust.',
        },
      },
    ],
    accreditations: [
      {
        code: 'CRED-01',
        title: { ar: 'ترخيص مكتب استشارات هندسية', en: 'Licensed Engineering Office' },
        authority: { ar: 'وزارة البلديات والإسكان · منصة بلدي', en: 'Ministry of Municipalities & Housing · Balady' },
      },
      {
        code: 'CRED-02',
        title: { ar: 'اعتماد مهني هندسي', en: 'Professional Engineering Accreditation' },
        authority: { ar: 'الهيئة السعودية للمهندسين (SCE)', en: 'Saudi Council of Engineers (SCE)' },
      },
      {
        code: 'CRED-03',
        title: { ar: 'امتثال كامل للكود والسلامة', en: 'Code & Life-Safety Alignment' },
        authority: { ar: 'كود البناء السعودي (SBC) · الدفاع المدني (سلامة)', en: 'Saudi Building Code (SBC) · Civil Defense' },
      },
      {
        code: 'CRED-04',
        title: { ar: 'سجل تجاري ومقر معتمد بالرياض', en: 'Registered Riyadh Headquarters' },
        authority: { ar: 'وزارة التجارة · حي الملك فهد، الرياض 12274', en: 'Ministry of Commerce · Riyadh 12274' },
      },
    ],
    partnersTitle: {
      ar: 'شركاء النجاح — نفخر بثقة نخبة من البنوك والشركات والمطورين العقاريين',
      en: 'Success Partners — Trusted by Leading Banks, Holdings & Real-Estate Developers',
    },
    partners: [
      { ar: 'الفنار · alfanar', en: 'alfanar' },
      { ar: 'البنك السعودي الأول · SAB', en: 'Saudi Awwal Bank (SAB)' },
      { ar: 'الرمز العقارية · Alramz', en: 'Alramz Real Estate' },
      { ar: 'إثراء القابضة', en: 'Ethraa Holding' },
      { ar: 'واعدة · Waeda', en: 'Waeda' },
      { ar: 'زوايا العقارية', en: 'Zawaya Properties' },
      { ar: 'تارك للمقاولات والتطوير', en: 'TARK Contracting & Development' },
      { ar: 'استاد · ESTAD', en: 'ESTAD' },
      { ar: 'مجموعة الهبدان', en: 'Al-Habdan Group' },
      { ar: 'جدار · Jedar', en: 'Jedar' },
      { ar: 'العراب للتطوير العقاري', en: 'Al Arab Real Estate Development' },
      { ar: 'شركة أوبيت للمقاولات', en: 'Opet Construction Company' },
      { ar: 'صحار · Sohar', en: 'Sohar' },
      { ar: 'السحيم للاستثمارات العقارية', en: 'Al Suhaim Real Estate Investments' },
      { ar: 'البانون للتطوير والاستثمار', en: 'Albanoon Real Estate Development' },
      { ar: 'عايض البقمي للتطوير العقاري', en: 'Ayedh Albuqami Real Estate' },
    ],
  },

  footprint: {
    eyebrow: {
      ar: 'النطاق الجغرافي للأعمال · +140 عملاً هندسياً على الخريطة',
      en: 'GEOGRAPHIC FOOTPRINT · 140+ MAPPED ENGINEERING WORKS',
    },
    title: {
      ar: 'مركزنا الرياض — وحضورنا يمتد عبر أحياء العاصمة ومكة والجبيل والمملكة',
      en: 'Centered in Riyadh — Active Across Capital Districts, Makkah, Jubail & KSA',
    },
    desc: {
      ar: 'تركيز عميق في أرقى المحاور التجارية والسكنية بمدينة الرياض (أكثر من 140 عملاً موثقاً في 12 حياً رئيسياً)، مع مشاريع تصميم في مكة المكرمة، تخطيط عمراني واسع في الجبيل، وقيادة المشاريع المشتركة (AoR) في كافة مناطق المملكة.',
      en: 'Deep concentration across Riyadh’s premier commercial and residential corridors (140+ works across 12 key districts), complemented by designs in Makkah, master-planning in Al Jubail, and AoR partnerships across Saudi Arabia.',
    },
    riyadhDistricts: [
      { ar: 'حي النخيل', en: 'Al Nakheel' },
      { ar: 'حي الصحافة', en: 'Al Sahafa' },
      { ar: 'حي حطين', en: 'Hittin' },
      { ar: 'حي العارض', en: 'Al Arid' },
      { ar: 'حي النرجس', en: 'Al Narjis' },
      { ar: 'حي العقيق', en: 'Al Aqiq' },
      { ar: 'حي الرائد', en: 'Al Raed' },
      { ar: 'حي الندى', en: 'Al Nada' },
      { ar: 'حي الرمال', en: 'Al Rimal' },
      { ar: 'حي الملك فهد (المقر)', en: 'King Fahd Dist. (HQ)' },
      { ar: 'حي المرجان', en: 'Al Marjan' },
      { ar: 'وسط وشرق الرياض', en: 'Central & East Riyadh' },
    ],
    cities: [
      { id: 'riyadh', name: { ar: 'الرياض (المقر الرئيسي)', en: 'Riyadh (HQ)' }, cx: 565, cy: 392, hq: true },
      { id: 'makkah', name: { ar: 'مكة المكرمة', en: 'Makkah' }, cx: 236, cy: 568 },
      { id: 'jubail', name: { ar: 'الجبيل', en: 'Al Jubail' }, cx: 709, cy: 271 },
      { id: 'jeddah', name: { ar: 'جدة', en: 'Jeddah' }, cx: 204, cy: 563 },
      { id: 'khobar', name: { ar: 'الخبر والدمام', en: 'Khobar & Dammam' }, cx: 733, cy: 306 },
      { id: 'madinah', name: { ar: 'المدينة المنورة', en: 'Madinah' }, cx: 225, cy: 405 },
      { id: 'buraidah', name: { ar: 'القصيم', en: 'Qassim' }, cx: 435, cy: 312 },
      { id: 'abha', name: { ar: 'أبها', en: 'Abha' }, cx: 364, cy: 735 },
      { id: 'tabuk', name: { ar: 'تبوك', en: 'Tabuk' }, cx: 78, cy: 199 },
    ],
  },

  contact: {
    eyebrow: {
      ar: 'بدء استشارة هندسية · تواصل مباشر مع فريق ديتيلز',
      en: 'START A CONSULTATION · DIRECT ENGINEERING DESK',
    },
    title: {
      ar: 'شاركنا بيانات أرضك أو مشروعك لنرسم مساره الهندسي والتنظيمي بدقة',
      en: 'Share Your Plot or Project Brief for a Clear Engineering Roadmap',
    },
    desc: {
      ar: 'للحصول على عرض فني ومالي دقيق، أرسل نوع المشروع والحي/المدينة؛ وسيتواصل معك مهندسونا لمراجعة الصك والاشتراطات وتحديد الخطوة الأولى.',
      en: 'Submit your project type and location to receive a tailored technical and permitting roadmap from our engineering team in Riyadh.',
    },
    clientRoles: [
      { ar: 'مالك أرض / عقار خاص', en: 'Private Land / Property Owner' },
      { ar: 'شركة تطوير عقاري / مستثمر', en: 'Real-Estate Developer / Investor' },
      { ar: 'مكتب تصميم دولي يبحث عن شريك محلي (AoR)', en: 'International Studio Seeking Local AoR' },
      { ar: 'جهة تجارية / مالك مبنى قائم يحتاج تسوية أو فحص', en: 'Corporate / Existing Building Owner' },
    ],
    serviceNeeds: [
      { ar: 'تصميم معماري وهندسي متكامل + رخصة بناء', en: 'Full Architectural & Engineering Design + Permit' },
      { ar: 'استخراج رخصة بناء / شهادة إتمام / اعتماد مخططات', en: 'Building Permit / Completion Cert / Approvals' },
      { ar: 'مطابقة تنظيمية وتسوية وضع مبنى قائم', en: 'Existing Building Compliance & Regularization' },
      { ar: 'المكتب المحلي المعتمد لمشروع مشترك (AoR)', en: 'Local Architect of Record (AoR) Partnership' },
      { ar: 'إشراف هندسي / رفع مساحي وفرز / حصر كميات / تصميم داخلي', en: 'Supervision / Surveying / BOQ / Interior Design' },
    ],
    citiesList: [
      { ar: 'الرياض', en: 'Riyadh' },
      { ar: 'مكة المكرمة', en: 'Makkah' },
      { ar: 'جدة', en: 'Jeddah' },
      { ar: 'الجبيل / المنطقة الشرقية', en: 'Al Jubail / Eastern Province' },
      { ar: 'المدينة المنورة', en: 'Madinah' },
      { ar: 'مدينة أخرى في المملكة', en: 'Other KSA City' },
    ],
  },
};
