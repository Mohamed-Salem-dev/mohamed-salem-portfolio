import type { Project } from "@/types/content";

/**
 * Screenshots and live URLs below were recovered from Mohamed Salem's existing
 * public portfolio (mohamed-salem-dev.github.io/MohamedSalem). Descriptions are
 * intentionally limited to facts supported by the supplied CV / portfolio.
 */
export const featuredProjects: Project[] = [
 
{
  id: "7adas",
  name: "7adas.ai",
  image: "/images/projects/7adas-ai.png",
  imageAlt: {
    en: "7adas.ai corporate website showcasing its enterprise AI platform, intelligent agents, connected products, and integrated artificial intelligence ecosystem.",
    ar: "لقطة شاشة للموقع الرسمي لشركة الحدس السابع، تعرض منصة الذكاء المؤسسي والوكلاء الذكيين ومنظومة المنتجات والحلول المتكاملة للذكاء الاصطناعي.",
  },
  category: "ai",
  description: {
    en: "A Saudi enterprise AI company presenting an integrated ecosystem of intelligent products and solutions. Its platform, Aql Alhadas, brings together enterprise knowledge, AI agents, workflow automation, and connected business systems to support smarter organizational operations.",
    ar: "موقع شركة سعودية متخصصة في الذكاء الاصطناعي للمؤسسات، يعرض منظومة متكاملة من المنتجات والحلول الذكية. وتجمع منصتها «عقل الحدس» بين المعرفة المؤسسية والوكلاء الذكيين وأتمتة سير العمل وربط أنظمة الأعمال لدعم عمليات أكثر ذكاءً وكفاءة.",
  },
  href: "https://7adas.ai/ar",
  featured: true,
},
{
  id: "wakeb",
  name: "WAKEB",
  image: "/images/projects/wakeb.png",
  imageAlt: {
    en: "WAKEB corporate website showcasing artificial intelligence solutions, machine learning, data technologies, and advanced digital services.",
    ar: "لقطة شاشة للموقع الرسمي لشركة واكب، تعرض حلول الذكاء الاصطناعي وتعلم الآلة وتقنيات البيانات والخدمات الرقمية المتقدمة.",
  },
  category: "ai",
  description: {
    en: "A technology company specializing in artificial intelligence, machine learning, cognitive computing, and digital transformation. Its portfolio spans AI-powered applications, data solutions, autonomous technologies, cloud services, and customized enterprise solutions for government and private-sector organizations.",
    ar: "موقع شركة واكب، المتخصصة في الذكاء الاصطناعي وتعلم الآلة والحوسبة الإدراكية والتحول الرقمي. تستعرض الشركة مجموعة واسعة من الحلول، تشمل التطبيقات المدعومة بالذكاء الاصطناعي وتقنيات البيانات والأنظمة الذاتية والخدمات السحابية والحلول التقنية المخصصة للقطاعين الحكومي والخاص.",
  },
  href: "https://wakeb.tech",
  featured: true,
},

  {
    id: "wazin",
    name: "Wazin",
    image: "/images/projects/wazin-storefront.webp",
    imageAlt: {
      en: "Screenshot of a Wazin storefront interface",
      ar: "لقطة شاشة لواجهة متجر على منصة Wazin",
    },
    category: "ecommerce",
    description: {
      en: "E-commerce platform enabling individuals and businesses to create, customize, and manage their online stores.",
      ar: "منصة تجارة إلكترونية تتيح للأفراد والشركات إنشاء متاجرهم الإلكترونية وتخصيصها وإدارتها.",
    },
    technologies: ["React.js", "TypeScript", "Bootstrap"],
    href: "https://wazin.sa/ar",
    featured: true,
  },
  {
    id: "ncpd",
    name: "NCPD.gov.sa",
    image: "/images/projects/ncpd-gov.webp",
    imageAlt: {
      en: "Screenshot of the NCPD government website",
      ar: "لقطة شاشة للموقع الحكومي NCPD",
    },
    category: "government",
    description: {
      en: "Government platform delivered while working with Houya Software for Saudi clients.",
      ar: "منصة حكومية تم تسليمها أثناء العمل مع Houya Software لصالح عملاء سعوديين.",
    },
    href: "https://ma.ncpd.gov.sa",
    featured: true,
  },
 
{
  id: "nen",
  name: "NEN",
  image: "/images/projects/nen.jpg",
  imageAlt: {
    en: "Screenshot of the National Education Network (NEN) corporate website, showcasing its international education, professional training, examination services, certificate verification, and digital technology solutions.",
    ar: "لقطة شاشة للموقع الرسمي لشبكة التعليم الوطنية NEN، تعرض خدمات التعليم الدولي والتدريب المهني والاختبارات والتحقق من الشهادات والحلول التقنية الرقمية.",
  },
  category: "corporate",
  description: {
    en: "The corporate website of National Education Network (NEN), an international education, assessment, and technology group established in 2008. The platform showcases its comprehensive services, including international examinations, accredited professional training, certification programs, document verification, e-learning, e-examination platforms, and digital solutions for educational institutions, governments, and businesses across multiple countries.",
    ar: "الموقع الرسمي لشبكة التعليم الوطنية NEN، وهي مجموعة دولية متخصصة في التعليم والتقييم والتكنولوجيا منذ عام 2008. يستعرض الموقع مجموعة متكاملة من الخدمات، تشمل الاختبارات الدولية والتدريب المهني المعتمد وبرامج الشهادات والتحقق من المستندات ومنصات التعليم والاختبارات الإلكترونية والحلول الرقمية للمؤسسات التعليمية والجهات الحكومية والشركات في عدة دول.",
  },
  href: "https://site.nen-global.org/",
  featured: true,
},

  {
    id: "saudidates",
    name: "SaudiDates.sa",
    image: "/images/projects/saudi-dates.webp",
    imageAlt: {
      en: "Screenshot of the SaudiDates.sa website",
      ar: "لقطة شاشة لموقع SaudiDates.sa",
    },
    category: "ecommerce",
    description: {
      en: "Saudi dates platform delivered as part of government, e-commerce, and content projects at Houya Software.",
      ar: "منصة التمر السعودي تم تسليمها ضمن مشاريع التجارة الإلكترونية والمحتوى في Houya Software.",
    },
    href: "https://saudidates.sa/",
    featured: true,
  },
  {
    id: "krz",
    name: "KRZ.sa",
    image: "/images/projects/krz.webp",
    imageAlt: {
      en: "Screenshot of the KRZ.sa website",
      ar: "لقطة شاشة لموقع KRZ.sa",
    },
    category: "corporate",
    description: {
      en: "Client website delivered during the Houya Software period in Cairo and Saudi Arabia.",
      ar: "موقع عميل تم تسليمه خلال فترة العمل في Houya Software بالقاهرة والمملكة العربية السعودية.",
    },
    href: "https://krz.sa/",
    featured: true,
  },

  {
    id: "homeshave",
    name: "Homeshave.sa",
    image: "/images/projects/homes-have.webp",
    imageAlt: {
      en: "Screenshot of the Homeshave.sa website",
      ar: "لقطة شاشة لموقع Homeshave.sa",
    },
    category: "corporate",
    description: {
      en: "Website interface preserved from the existing public portfolio of projects.",
      ar: "واجهة موقع محفوظة من معرض المشاريع العام الحالي.",
    },
    href: "https://homeshave.sa/en",
    featured: true,
  },
];

export const additionalProjects: Project[] = [
  {
    id: "alsoliman",
    name: "Alsoliman.com.sa",
    image: "/images/projects/al-soliman.webp",
    imageAlt: { en: "Alsoliman.com.sa website screenshot", ar: "لقطة شاشة لموقع Alsoliman.com.sa" },
    category: "corporate",
    description: {
      en: "Website for Al-Sulaiman Real Estate Development Company.",
      ar: "موقع شركة السليمان للتطوير العقاري.",
    },
    href: "https://alsoliman.com.sa/ar",
  },
  {
    id: "alhusayni",
    name: "Alhusayni.com",
    image: "/images/projects/al-husayni.webp",
    imageAlt: { en: "Alhusayni.com website screenshot", ar: "لقطة شاشة لموقع Alhusayni.com" },
    category: "corporate",
    description: {
      en: "Client website from the existing portfolio archive.",
      ar: "موقع عميل من أرشيف المعرض الحالي.",
    },
    href: "https://alhusayni.com/",
  },
  {
    id: "juliat",
    name: "Juliat-Divers.com",
    image: "/images/projects/juliat-divers.webp",
    imageAlt: { en: "Juliat-Divers website screenshot", ar: "لقطة شاشة لموقع Juliat-Divers" },
    category: "corporate",
    description: {
      en: "Website for Juliat-Divers, Yachts and Cruises (freelance work).",
      ar: "موقع Juliat-Divers لليخوت والرحلات البحرية (عمل مستقل).",
    },
    href: "https://juliet-divers.com/",
  },
  {
    id: "stc",
    name: "STC · Social Media We",
    image: "/images/projects/stc-social-media.webp",
    imageAlt: { en: "STC Social Media We website screenshot", ar: "لقطة شاشة لموقع STC Social Media We" },
    category: "corporate",
    description: {
      en: "Website archived in the existing portfolio.",
      ar: "موقع مؤرشف في المعرض الحالي.",
    },
    href: "https://stc.socialmediawe.com/",
  },
  {
    id: "icbs",
    name: "ICBSchools.com",
    image: "/images/projects/icbs-schools.webp",
    imageAlt: { en: "ICBSchools.com website screenshot", ar: "لقطة شاشة لموقع ICBSchools.com" },
    category: "corporate",
    description: {
      en: "Website for ICBS Educational Foundation.",
      ar: "موقع مؤسسة ICBS التعليمية.",
    },
    href: "https://icbschools.com/",
  },
  {
    id: "mouzare",
    name: "Mouzare.NCPD.sa",
    image: "/images/projects/mouzare-ncpd.webp",
    imageAlt: { en: "Mouzare NCPD website screenshot", ar: "لقطة شاشة لموقع Mouzare NCPD" },
    category: "government",
    description: {
      en: "Government-related platform from the Houya Software period.",
      ar: "منصة حكومية من فترة العمل في Houya Software.",
    },
    href: "https://mouzare.ncpd.gov.sa/",
  },
  {
    id: "way14",
    name: "Way14.com",
    image: "/images/projects/way14.webp",
    imageAlt: { en: "Way14 website screenshot", ar: "لقطة شاشة لموقع Way14" },
    category: "corporate",
    description: {
      en: "Website for Way14 for Technical Production.",
      ar: "موقع Way14 للإنتاج التقني.",
    },
    href: "http://way14.com/en",
  },
  {
    id: "tsway14",
    name: "Tsway14.com",
    image: "/images/projects/tsway14.webp",
    imageAlt: { en: "Tsway14 website screenshot", ar: "لقطة شاشة لموقع Tsway14" },
    category: "corporate",
    description: {
      en: "Website archived in the existing portfolio.",
      ar: "موقع مؤرشف في المعرض الحالي.",
    },
    href: "http://tsway14.com/",
  },
  {
    id: "minysoft",
    name: "MinySoft",
    image: "/images/projects/minysoft.webp",
    imageAlt: { en: "MinySoft website screenshot", ar: "لقطة شاشة لموقع MinySoft" },
    category: "corporate",
    description: {
      en: "Website archived in the existing portfolio.",
      ar: "موقع مؤرشف في المعرض الحالي.",
    },
    href: "http://minysoft-eg.com/ar",
  },
  {
    id: "minysoft-sales",
    name: "MinySoft Sales",
    image: "/images/projects/minysoft-sales.webp",
    imageAlt: { en: "MinySoft Sales website screenshot", ar: "لقطة شاشة لموقع MinySoft Sales" },
    category: "corporate",
    description: {
      en: "Sales platform archived in the existing portfolio.",
      ar: "منصة مبيعات مؤرشفة في المعرض الحالي.",
    },
    href: "https://sales.minysoft-eg.com/",
  },
  {
    id: "wazin-auction",
    name: "Wazin Auction",
    image: "/images/projects/wazin-auction.webp",
    imageAlt: { en: "Wazin Auction interface screenshot", ar: "لقطة شاشة لواجهة مزادات Wazin" },
    category: "ecommerce",
    description: {
      en: "Auction interface archived in the existing portfolio.",
      ar: "واجهة مزادات مؤرشفة في المعرض الحالي.",
    },
    href: "https://mohamed-salem-dev.github.io/Auction.wazin/",
  },
  {
    id: "tamplus",
    name: "Tamplus",
    image: "/images/projects/tamplus.webp",
    imageAlt: { en: "Tamplus interface screenshot", ar: "لقطة شاشة لواجهة Tamplus" },
    category: "ecommerce",
    description: {
      en: "Interface archived in the existing portfolio.",
      ar: "واجهة مؤرشفة في المعرض الحالي.",
    },
    href: "https://mohamed-salem-dev.github.io/tamplus/",
  },
];

export const experiments: Project[] = [
  {
    id: "travel",
    name: "Travel Demo",
    image: "/images/projects/travel-demo.webp",
    imageAlt: { en: "Screenshot of the Travel demo website interface", ar: "لقطة شاشة لواجهة موقع Travel التجريبي" },
    category: "experiment",
    description: { en: "Personal front-end demo from the existing public portfolio.", ar: "مشروع واجهة أمامية تجريبي شخصي من البورتفوليو العام الحالي." },
    href: "https://mohamed-salem-dev.github.io/Travel/",
  },
  {
    id: "movies",
    name: "Movies Demo",
    image: "/images/projects/movies-demo.webp",
    imageAlt: { en: "Screenshot of the Movies demo website interface", ar: "لقطة شاشة لواجهة موقع Movies التجريبي" },
    category: "experiment",
    description: { en: "Personal front-end demo from the existing public portfolio.", ar: "مشروع واجهة أمامية تجريبي شخصي من البورتفوليو العام الحالي." },
    href: "https://mohamed-salem-dev.github.io/Movies/",
  },
  {
    id: "bakery",
    name: "Bakery Demo",
    image: "/images/projects/bakery-demo.webp",
    imageAlt: { en: "Screenshot of the Bakery demo website interface", ar: "لقطة شاشة لواجهة موقع Bakery التجريبي" },
    category: "experiment",
    description: { en: "Personal front-end demo from the existing public portfolio.", ar: "مشروع واجهة أمامية تجريبي شخصي من البورتفوليو العام الحالي." },
    href: "https://mohamed-salem-dev.github.io/Bakery/",
  },
  {
    id: "booking",
    name: "Booking Demo",
    image: "/images/projects/booking-demo.webp",
    imageAlt: { en: "Screenshot of the Booking demo website interface", ar: "لقطة شاشة لواجهة موقع Booking التجريبي" },
    category: "experiment",
    description: { en: "Personal front-end demo from the existing public portfolio.", ar: "مشروع واجهة أمامية تجريبي شخصي من البورتفوليو العام الحالي." },
    href: "https://mohamed-salem-dev.github.io/booking/",
  },
  {
    id: "bezel",
    name: "Bezel Demo",
    image: "/images/projects/experiments/bezel-demo.png",
    imageAlt: { en: "Screenshot of the Bezel demo website interface", ar: "لقطة شاشة لواجهة موقع Bezel التجريبي" },
    category: "experiment",
    description: { en: "Personal front-end demo from the existing public portfolio.", ar: "مشروع واجهة أمامية تجريبي شخصي من البورتفوليو العام الحالي." },
    href: "https://mohamed-salem-dev.github.io/Bezel-2/",
  },
  {
    id: "food-search",
    name: "Food Search Demo",
    image: "/images/projects/experiments/food-search-demo.png",
    imageAlt: { en: "Screenshot of the food search demo website interface", ar: "لقطة شاشة لواجهة موقع البحث عن الوصفات التجريبي" },
    category: "experiment",
    description: { en: "Personal front-end demo (API search) from the existing public portfolio.", ar: "مشروع واجهة أمامية تجريبي (بحث عبر API) من البورتفوليو العام الحالي." },
    href: "https://mohamed-salem-dev.github.io/api-saersh-food/",
  },
  {
    id: "cv-link",
    name: "CV Link Demo",
    image: "/images/projects/experiments/cv-link-demo.png",
    imageAlt: { en: "Screenshot of the CV link demo website interface", ar: "لقطة شاشة لواجهة موقع CV Link التجريبي" },
    category: "experiment",
    description: { en: "Personal front-end demo from the existing public portfolio.", ar: "مشروع واجهة أمامية تجريبي شخصي من البورتفوليو العام الحالي." },
    href: "https://mohamed-salem-dev.github.io/cv-link/",
  },
  {
    id: "krz-demo",
    name: "KRZ Landing Demo",
    image: "/images/projects/experiments/krz-demo.png",
    imageAlt: { en: "Screenshot of the KRZ landing demo website interface", ar: "لقطة شاشة لواجهة صفحة KRZ التجريبية" },
    category: "experiment",
    description: { en: "Personal front-end landing demo from the existing public portfolio.", ar: "صفحة هبوط تجريبية شخصية من البورتفوليو العام الحالي." },
    href: "https://mohamed-salem-dev.github.io/krz/",
  },
];

export const profile = {
  name: "Mohamed Salem El-Sadik",
  nameAr: "محمد سالم الصادق",
  title: {
    en: "Senior Frontend Engineer",
    ar: "مهندس واجهات أمامية أول",
  },
  technologies: "React.js · Next.js · TypeScript",
  location: {
    en: "Cairo, Egypt",
    ar: "القاهرة، مصر",
  },
  email: "Mohamed.Salem.dev@gmail.com",
  phone: "+20 109 155 1442",
  phoneHref: "tel:+201091551442",
  whatsappHref: "https://wa.me/201091551442",
  linkedin: "https://linkedin.com/in/mohamed-salem-dev/",
  github: "https://github.com/Mohamed-Salem-dev",
  cv: "/cv/Mohamed_Salem_Frontend_Engineer_cv.pdf",
} as const;
