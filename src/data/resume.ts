import type { Localized } from '../i18n/types';

/**
 * Single source of truth for everything personal on the site.
 * Sources: CV (English and Arabic), official transcript of records and certificate of registration
 * from Kristianstad University. Identity numbers, control codes and phone numbers are deliberately
 * not reproduced here.
 */

export type SkillDomain = 'frontend' | 'backend' | 'data' | 'ai' | 'delivery' | 'mobile';

/** How much hands-on depth a skill has: daily core tool, proficient, or working knowledge. */
export type SkillTier = 'core' | 'proficient' | 'familiar';

export interface Skill {
  name: string;
  domain: SkillDomain;
  tier: SkillTier;
  /** Passed the LinkedIn skill assessment for this skill. */
  verified?: boolean;
}

export interface Role {
  id: string;
  organisation: Localized;
  title: Localized;
  url?: string;
  /** False for work outside software, so it is left out of the years-in-software count. */
  software?: boolean;
  /** ISO months (YYYY-MM). `end` omitted means the role is ongoing. */
  start: string;
  end?: string;
  summary: Localized;
  highlights: Localized[];
}

export interface Degree {
  id: string;
  title: Localized;
  institution: Localized;
  programme: Localized;
  start: string;
  end: string;
  /** Credits of the awarded degree, when the transcript states it. */
  credits?: number;
  thesis: { title: Localized; distinction: boolean };
  activities?: Localized[];
}

/** Earlier vocational diplomas, shown under "Earlier studies". */
export interface Diploma {
  id: string;
  title: Localized;
  institution: Localized;
  start: number;
  end: number;
  detail: Localized;
}

export interface Course {
  code: string;
  name: Localized;
  credits: number;
  /** 1 = bachelor (first cycle), 2 = master's level (second cycle). */
  cycle: 1 | 2;
  completed: string;
  /** Pass with distinction (grade 5 or VG). Other grades are intentionally not published. */
  distinction: boolean;
}

export type ProjectKind = 'web' | 'mobile' | 'desktop' | 'research';

export interface Project {
  id: string;
  name: string;
  kind: ProjectKind;
  /** ISO month; omitted when the source documents give no date. */
  start?: string;
  end?: string;
  summary: Localized;
  features: Localized[];
  stack: string[];
  url?: string;
  /** Shown first, under "Selected work". */
  featured?: boolean;
  /** Only set where the source documents say so. */
  origin?: 'professional' | 'thesis';
}

export interface Certificate {
  id: string;
  name: Localized;
  issuer: string;
  year: number;
  summary: Localized;
}

export type SocialNetwork = 'github' | 'linkedin' | 'devto' | 'x' | 'web';

export interface SocialProfile {
  network: SocialNetwork;
  label: string;
  handle: string;
  url: string;
}

export const profile = {
  name: { en: 'Mohammed Nabil', ar: 'محمد نبيل' },
  /** Shorter forms used where the particle name must break onto two lines. */
  nameLines: { en: ['Mohammed', 'Nabil'], ar: ['محمد', 'نبيل'] },
  /** Spelled out by the particles when the visitor reaches the contact section. */
  greeting: { lines: ['Hej · Hello', 'مرحباً'] },
  role: { en: 'Full-stack developer', ar: 'مطوّر برمجيات متكاملة' },
  location: { en: 'Skåne, Sweden', ar: 'سكونه، السويد' },
  email: 'mnq_77@yahoo.com',
  githubUser: 'mnq11',
  devtoUser: 'mnq11',
  portrait: {
    small: 'images/portrait-360.webp',
    large: 'images/portrait-720.webp',
    fallback: 'images/portrait-720.jpg',
  },
  intro: {
    en: 'I build web, mobile and machine-learning products end to end, from the database schema to the screen people touch.',
    ar: 'أبني منتجات الويب والجوال وتعلّم الآلة من البداية إلى النهاية، من قاعدة البيانات حتى الشاشة التي يلمسها المستخدم.',
  },
  about: [
    {
      en: 'I’m a full-stack developer who likes problems that look messy at first: a tangle of requirements, data that doesn’t fit, a process nobody has written down. My work is turning those into software that is simple to use and easy to keep running.',
      ar: 'أنا مطوّر برمجيات متكاملة أحبّ المشكلات التي تبدو فوضوية في البداية: متطلبات متشابكة، وبيانات لا تتّسق، وعمليات لم يوثّقها أحد. عملي هو تحويل ذلك إلى برمجيات سهلة الاستخدام وسهلة الصيانة.',
    },
    {
      en: 'I have lived in Sweden for years, and it is where I studied and began my career. I studied at Kristianstad University: a bachelor’s in software engineering in 2022, then a master’s in computer science focused on machine learning, finishing in 2025 with a thesis on an AI-assisted tool for creating children’s books that passed with distinction. Today I lead development at the start-up Hlkat Wsl and take on freelance projects.',
      ar: 'عشت في السويد سنوات، وفيها درست وبدأت مسيرتي المهنية. درست في جامعة كريستيانستاد: بكالوريوس هندسة البرمجيات عام 2022، ثم ماجستير علوم الحاسوب بتركيز على تعلّم الآلة أنهيته عام 2025 برسالة عن أداة مدعومة بالذكاء الاصطناعي لتأليف كتب الأطفال نالت تقدير "ناجح بامتياز". أقود اليوم التطوير في الشركة الناشئة Hlkat Wsl وأعمل على مشاريع مستقلة.',
    },
    {
      en: 'Alongside software, I have worked for years as a support worker with children affected by war and with special needs. It taught me to listen first, stay calm under pressure, and act as a bridge between languages and cultures, which is most of what good engineering asks for.',
      ar: 'وإلى جانب البرمجة، عملت لسنوات كعامل دعم متخصص مع أطفال متأثرين بالحرب ومن ذوي الاحتياجات الخاصة. تعلّمت من ذلك أن أستمع أولاً، وأن أبقى هادئاً تحت الضغط، وأن أكون جسراً بين اللغات والثقافات، وهذا جوهر ما تحتاجه الهندسة الجيدة.',
    },
  ] satisfies Localized[],
  languages: [
    { name: { en: 'Arabic', ar: 'العربية' }, level: { en: 'Native', ar: 'اللغة الأم' } },
    { name: { en: 'English', ar: 'الإنجليزية' }, level: { en: 'Full professional', ar: 'إتقان مهني كامل' } },
    { name: { en: 'Swedish', ar: 'السويدية' }, level: { en: 'Full professional', ar: 'إتقان مهني كامل' } },
    { name: { en: 'French', ar: 'الفرنسية' }, level: { en: 'Elementary', ar: 'مستوى مبتدئ' } },
  ],
  interests: [
    { en: 'Reading', ar: 'القراءة' },
    { en: 'Football', ar: 'كرة القدم' },
    { en: 'Horse riding', ar: 'ركوب الخيل' },
    { en: 'Training', ar: 'ممارسة الرياضة' },
    { en: 'Food', ar: 'الطعام' },
    { en: 'Travel', ar: 'السفر' },
    { en: 'Dogs', ar: 'الكلاب' },
  ] satisfies Localized[],
  background: {
    en: 'I grew up in Yemen, lived in Egypt, Saudi Arabia and Sweden, and have worked in several multicultural environments, which taught me to adapt quickly.',
    ar: 'نشأت في اليمن وعشت في مصر والسعودية والسويد، وعملت في بيئات متعددة الثقافات، فتعلّمت التكيّف بسرعة.',
  },
  traits: [
    { en: 'Creative', ar: 'مبدع' },
    { en: 'Critical thinking', ar: 'تفكير نقدي' },
    { en: 'Team player', ar: 'روح الفريق' },
    { en: 'Problem solving', ar: 'حل المشكلات' },
    { en: 'Open-minded', ar: 'انفتاح ذهني' },
    { en: 'Adaptable', ar: 'سريع التكيّف' },
    { en: 'Active listening', ar: 'إصغاء فعّال' },
    { en: 'Cultural bridge', ar: 'جسر ثقافي' },
    { en: 'Calm under pressure', ar: 'هدوء تحت الضغط' },
    { en: 'Clear communication', ar: 'تواصل واضح' },
    { en: 'Ownership', ar: 'تحمّل المسؤولية' },
    { en: 'Curiosity', ar: 'فضول معرفي' },
  ] satisfies Localized[],
} as const;

export const socials: SocialProfile[] = [
  { network: 'github', label: 'GitHub', handle: 'mnq11', url: 'https://github.com/mnq11' },
  {
    network: 'linkedin',
    label: 'LinkedIn',
    handle: 'Mohammed Nabil',
    url: 'https://www.linkedin.com/in/mohammednabil-48b539107',
  },
  { network: 'devto', label: 'DEV', handle: 'mnq11', url: 'https://dev.to/mnq11' },
  { network: 'x', label: 'X', handle: 'MohammedlNabil', url: 'https://x.com/MohammedlNabil' },
  { network: 'web', label: 'Website', handle: 'personal-website1-git-main-bahravion.vercel.app', url: 'https://personal-website1-git-main-bahravion.vercel.app/' },
];

export const roles: Role[] = [
  {
    id: 'hlkat-wsl',
    organisation: { en: 'Hlkat Wsl', ar: 'حلقة وصل (Hlkat Wsl)' },
    title: { en: 'Full-stack developer and team lead', ar: 'مطوّر برمجيات متكاملة وقائد فريق' },
    url: 'https://www.hlkatwsl.com/',
    start: '2022-08',
    summary: {
      en: 'Start-up building a range of software systems and services. I lead the development team and work directly with clients to shape each solution around their goals.',
      ar: 'شركة ناشئة تبني أنظمة وخدمات برمجية متنوعة. أقود فريق التطوير وأعمل مباشرة مع العملاء لتصميم كل حل وفق أهدافهم.',
    },
    highlights: [
      {
        en: 'Built and shipped diverse systems and services as team lead.',
        ar: 'بنيت وأطلقت أنظمة وخدمات متنوعة بصفتي قائداً للفريق.',
      },
      {
        en: 'Wrote project plans and functional requirements, managed resources and tracked delivery.',
        ar: 'أعددت خطط المشاريع والمتطلبات الوظيفية، وأدرت الموارد وتابعت التسليم.',
      },
      {
        en: 'Worked closely with clients to keep solutions tailored to their needs.',
        ar: 'عملت عن قرب مع العملاء لتبقى الحلول مصمّمة وفق احتياجاتهم.',
      },
    ],
  },
  {
    id: 'kristianstad-university',
    organisation: { en: 'Kristianstad University', ar: 'جامعة كريستيانستاد' },
    title: { en: 'Full-stack developer', ar: 'مطوّر برمجيات متكاملة' },
    start: '2019-07',
    end: '2023-05',
    summary: {
      en: 'Full-stack development work at the university alongside my studies, taking features from requirements to working software.',
      ar: 'عمل في تطوير البرمجيات المتكاملة في الجامعة بالتوازي مع دراستي، من المتطلبات حتى البرمجيات العاملة.',
    },
    highlights: [
      {
        en: 'Implemented defined features across the front end and back end.',
        ar: 'نفّذت ميزات محددة في الواجهة الأمامية والخلفية.',
      },
      {
        en: 'Worked with stakeholders and managed resources to keep delivery on track.',
        ar: 'عملت مع أصحاب المصلحة وأدرت الموارد لإبقاء التسليم في مساره.',
      },
    ],
  },
  {
    id: 'freelance',
    organisation: { en: 'Self-employed, Kristianstad', ar: 'عمل حر، كريستيانستاد' },
    title: { en: 'Freelance software developer', ar: 'مطوّر برمجيات مستقل' },
    start: '2019-01',
    summary: {
      en: 'Full-stack web applications for a mix of clients, built with Java, Python, React, Spring and MongoDB, from first conversation to deployment.',
      ar: 'تطبيقات ويب متكاملة لعملاء متنوعين باستخدام Java وPython وReact وSpring وMongoDB، من أول حوار حتى النشر.',
    },
    highlights: [
      {
        en: 'Developed and deployed multiple full-stack applications within agreed timelines and budgets.',
        ar: 'طوّرت ونشرت عدة تطبيقات متكاملة ضمن الجداول الزمنية والميزانيات المتفق عليها.',
      },
      {
        en: 'Turned each client’s goals into concrete requirements and tailored solutions.',
        ar: 'حوّلت أهداف كل عميل إلى متطلبات واضحة وحلول مخصّصة.',
      },
      {
        en: 'Used unit and integration testing to keep the software reliable.',
        ar: 'اعتمدت اختبارات الوحدة والتكامل لضمان موثوقية البرمجيات.',
      },
    ],
  },
  {
    id: 'support-worker',
    organisation: {
      en: 'Kristianstad and Östra Göinge municipalities',
      ar: 'بلديتا كريستيانستاد وأوسترا يوينغه',
    },
    title: { en: 'Specialized support worker', ar: 'عامل دعم متخصص' },
    software: false,
    start: '2015-01',
    end: '2019-05',
    summary: {
      en: 'Supported children affected by war and children with special needs, as part of a team of teachers, therapists and families.',
      ar: 'دعمت أطفالاً متأثرين بالحرب وأطفالاً من ذوي الاحتياجات الخاصة، ضمن فريق من المعلمين والمعالجين والأسر.',
    },
    highlights: [
      {
        en: 'Designed individual care plans covering emotional, social and physical well-being.',
        ar: 'صمّمت خطط رعاية فردية تشمل الجوانب العاطفية والاجتماعية والجسدية.',
      },
      {
        en: 'Acted as a cultural and language bridge between children, families and professionals.',
        ar: 'كنت جسراً ثقافياً ولغوياً بين الأطفال وأسرهم والمختصين.',
      },
      {
        en: 'Built trust and a sense of belonging so each child could settle in and thrive in the long term.',
        ar: 'بنيت الثقة والإحساس بالانتماء ليتأقلم كل طفل وينمو على المدى الطويل.',
      },
      {
        en: 'Handled crisis situations with de-escalation and quick coordination of the right support.',
        ar: 'تعاملت مع حالات الأزمات بالتهدئة والتنسيق السريع مع جهات الدعم المناسبة.',
      },
    ],
  },
  {
    id: 'work-placement',
    organisation: { en: 'Alert Personal, Kristianstad', ar: 'Alert Personal، كريستيانستاد' },
    title: { en: 'Work-placement intern', ar: 'متدرّب ضمن برنامج تدريب عملي' },
    software: false,
    start: '2015-01',
    end: '2015-05',
    summary: {
      en: 'A short work placement in Kristianstad, my first step into Swedish working life.',
      ar: 'تدريب عملي قصير في كريستيانستاد، كان أول خطوة لي في سوق العمل السويدي.',
    },
    highlights: [],
  },
  {
    id: 'hp-yemen',
    organisation: { en: 'HP, Sana’a branch', ar: 'HP، فرع صنعاء' },
    title: { en: 'Data engineer assistant', ar: 'مساعد مهندس بيانات' },
    software: false,
    start: '2009-01',
    end: '2011-01',
    summary: {
      en: 'Worked as a data engineer assistant at HP’s branch in Yemen, together with technicians’ companies.',
      ar: 'عملت مساعد مهندس بيانات في فرع HP في اليمن، مع شركات الفنيين.',
    },
    highlights: [],
  },
];

export const degrees: Degree[] = [
  {
    id: 'master-level',
    title: { en: 'Master’s degree, Computer Science', ar: 'ماجستير علوم الحاسوب' },
    institution: { en: 'Kristianstad University', ar: 'جامعة كريستيانستاد' },
    programme: {
      en: 'Focus on machine learning, with mobile platforms, wireless network security and sustainable development',
      ar: 'بتركيز على تعلّم الآلة، مع منصات الجوال وأمن الشبكات اللاسلكية والتنمية المستدامة',
    },
    start: '2022-08',
    end: '2025-06',
    thesis: {
      title: {
        en: 'Leveraging AI for Creative Writing: Development and Evaluation of an AI-Assisted Tool for Children’s Book Creation',
        ar: 'توظيف الذكاء الاصطناعي في الكتابة الإبداعية: تطوير وتقييم أداة مدعومة بالذكاء الاصطناعي لتأليف كتب الأطفال',
      },
      distinction: true,
    },
    activities: [
      { en: 'Machine learning study groups', ar: 'مجموعات دراسة تعلّم الآلة' },
      { en: 'AI and data science seminars', ar: 'ندوات الذكاء الاصطناعي وعلم البيانات' },
      { en: 'Collaborative research workshops', ar: 'ورش بحث تعاونية' },
      { en: 'University hackathons', ar: 'هاكاثونات جامعية' },
      { en: 'Peer mentoring in programming and machine learning', ar: 'إرشاد الزملاء في البرمجة وتعلّم الآلة' },
      { en: 'Computer Science Student Association', ar: 'جمعية طلاب علوم الحاسوب' },
    ],
  },
  {
    id: 'bachelor',
    title: { en: 'BSc, Computer Science', ar: 'بكالوريوس العلوم في علوم الحاسوب' },
    institution: { en: 'Kristianstad University', ar: 'جامعة كريستيانستاد' },
    programme: {
      en: 'Bachelor Programme in Software Development (software engineering)',
      ar: 'برنامج بكالوريوس تطوير البرمجيات (هندسة البرمجيات)',
    },
    start: '2019-09',
    end: '2022-11',
    credits: 180,
    thesis: {
      title: { en: 'Rain Risk-Index Analysis', ar: 'تحليل مؤشر مخاطر الأمطار' },
      distinction: false,
    },
  },
];

export const diplomas: Diploma[] = [
  {
    id: 'graphic-design',
    title: { en: 'Diploma in graphic design', ar: 'دبلوم التصميم الجرافيكي' },
    institution: { en: 'General Telecom Institute', ar: 'معهد الاتصالات العام' },
    start: 2007,
    end: 2009,
    detail: {
      en: 'Photoshop, Illustrator, After Effects, 3ds Max and Flash. Graduation project graded A.',
      ar: 'فوتوشوب وإليستريتور وأفتر إفكتس و3ds Max وفلاش. مشروع التخرج بتقدير A.',
    },
  },
  {
    id: 'computer-maintenance',
    title: { en: 'Diploma in computer maintenance', ar: 'دبلوم صيانة الحاسوب' },
    institution: { en: 'General Telecom Institute', ar: 'معهد الاتصالات العام' },
    start: 2008,
    end: 2008,
    detail: { en: 'Hardware and computer engineering. Graded A.', ar: 'العتاد وهندسة الحاسوب. بتقدير A.' },
  },
];

const course = (
  code: string,
  en: string,
  ar: string,
  credits: number,
  cycle: 1 | 2,
  completed: string,
  distinction = false,
): Course => ({ code, name: { en, ar }, credits, cycle, completed, distinction });

/** Completed courses from the official transcript, oldest first. 222 credits in total. */
export const courses: Course[] = [
  course('DA110E', 'Fundamental Programming', 'أساسيات البرمجة', 7.5, 1, '2019-12'),
  course('DA120C', 'Project Course 1', 'مقرر المشروع 1', 7.5, 1, '2020-01', true),
  course('DA114C', 'Object-Oriented Programming', 'البرمجة كائنية التوجه', 7.5, 1, '2020-03', true),
  course('DA122C', 'Project Course 2', 'مقرر المشروع 2', 7.5, 1, '2020-06', true),
  course('DA113E', 'Database Technique', 'تقنيات قواعد البيانات', 7.5, 1, '2020-08'),
  course('DA100C', 'Introduction to Computer Science', 'مدخل إلى علوم الحاسوب', 7.5, 1, '2020-08'),
  course('DT271C', 'Operating Systems', 'أنظمة التشغيل', 7.5, 1, '2020-11'),
  course('MA252B', 'Discrete Mathematics', 'الرياضيات المتقطعة', 7.5, 1, '2020-11'),
  course('DT223B', 'Digital Electronic System Design', 'تصميم الأنظمة الإلكترونية الرقمية', 7.5, 1, '2021-01'),
  course('DA256C', 'Algorithms and Data Structures', 'الخوارزميات وهياكل البيانات', 7.5, 1, '2021-01'),
  course('DA224C', 'Development towards Mobile Platforms', 'التطوير لمنصات الجوال', 7.5, 1, '2021-03', true),
  course('DA270B', 'Data Communication', 'اتصالات البيانات', 7.5, 1, '2021-04'),
  course('DA216C', 'Software Engineering 1', 'هندسة البرمجيات 1', 7.5, 1, '2021-06', true),
  course(
    'EN242K',
    'International Relations in a Historical Perspective',
    'العلاقات الدولية من منظور تاريخي',
    15,
    1,
    '2021-06',
  ),
  course('DA273B', 'Computer Security', 'أمن الحاسوب', 7.5, 1, '2021-08'),
  course('DA374F', 'Network Applications', 'تطبيقات الشبكات', 7.5, 1, '2021-12'),
  course('DA326C', 'Software Engineering 2', 'هندسة البرمجيات 2', 15, 1, '2022-01'),
  course('IE301C', 'Entrepreneurship and Innovation', 'ريادة الأعمال والابتكار', 7.5, 1, '2022-01'),
  course('DA376E', 'Software Development for the Cloud', 'تطوير البرمجيات للسحابة', 7.5, 1, '2022-06'),
  course('DA377C', 'Software Development for the Web', 'تطوير البرمجيات للويب', 7.5, 1, '2022-09'),
  course('DA399C', 'Bachelor Thesis in Computer Science', 'رسالة البكالوريوس في علوم الحاسوب', 15, 1, '2022-11'),
  course('DT581B', 'Mobile Platforms', 'منصات الجوال', 6, 2, '2023-01', true),
  course(
    'DT580C',
    'Computer Science Methods and Sustainable Development',
    'مناهج علوم الحاسوب والتنمية المستدامة',
    6,
    2,
    '2023-01',
  ),
  course('DT586D', 'Project in Multidisciplinary Contexts', 'مشروع في سياقات متعددة التخصصات', 9, 2, '2023-04'),
  course('DT583D', 'Wireless Network Security', 'أمن الشبكات اللاسلكية', 6, 2, '2023-06', true),
  course(
    'DT587C',
    'Independent Master Thesis in Computer Science',
    'رسالة ماجستير مستقلة في علوم الحاسوب',
    15,
    2,
    '2025-06',
    true,
  ),
];

export const projects: Project[] = [
  {
    id: 'ai-childrens-books',
    name: 'AI children’s book studio',
    featured: true,
    origin: 'thesis',
    kind: 'research',
    start: '2025-03',
    end: '2025-06',
    summary: {
      en: 'My master’s thesis: designing, building and evaluating an AI-assisted tool that helps people create children’s books. Passed with distinction.',
      ar: 'رسالة الماجستير: تصميم وبناء وتقييم أداة مدعومة بالذكاء الاصطناعي تساعد على تأليف كتب الأطفال. نالت تقدير "ناجح بامتياز".',
    },
    features: [
      {
        en: 'AI-assisted creative writing for children’s books',
        ar: 'كتابة إبداعية لكتب الأطفال بمساعدة الذكاء الاصطناعي',
      },
      { en: 'Development and evaluation of the tool', ar: 'تطوير الأداة وتقييمها' },
    ],
    stack: ['Generative AI', 'Prompt engineering', 'Web'],
  },
  {
    id: 'joltna',
    name: 'Joltna',
    featured: true,
    kind: 'web',
    start: '2023-01',
    summary: {
      en: 'Rental platform for houses and entertainment venues, with booking, cancellation and pricing that adapts to the property and the stay.',
      ar: 'منصة لتأجير المنازل وأماكن الترفيه، مع الحجز والإلغاء وتسعير يتكيّف مع خصائص العقار ومدة الإقامة.',
    },
    features: [
      { en: 'Email, password and Google sign-in', ar: 'تسجيل الدخول بالبريد وكلمة المرور وجوجل' },
      { en: 'Image upload and management on Cloudinary', ar: 'رفع الصور وإدارتها عبر Cloudinary' },
      { en: 'Calendar booking with react-date-range', ar: 'حجز عبر التقويم باستخدام react-date-range' },
      { en: 'Owner tools to create and remove listings', ar: 'أدوات للمالكين لإضافة العقارات وحذفها' },
      { en: 'Unit and integration tests', ar: 'اختبارات الوحدة والتكامل' },
    ],
    stack: ['Next.js', 'React', 'Tailwind CSS', 'Cloudinary', 'react-hook-form'],
  },
  {
    id: 'hlkat-wsl-site',
    name: 'Hlkat Wsl',
    featured: true,
    origin: 'professional',
    kind: 'web',
    start: '2023-03',
    end: '2023-04',
    summary: {
      en: 'Website for a public relations firm covering media and government relations, content creation and public affairs. I built it full stack.',
      ar: 'موقع لشركة علاقات عامة يغطي العلاقات الإعلامية والحكومية وصناعة المحتوى والشؤون العامة. بنيته بالكامل من الواجهة إلى الخادم.',
    },
    features: [
      { en: 'Unit tests for each service area', ar: 'اختبارات وحدة لكل مجال خدمة' },
      { en: 'Integration and user acceptance testing', ar: 'اختبارات التكامل وقبول المستخدم' },
    ],
    stack: ['Full stack', 'Testing', 'UAT'],
  },
  {
    id: 'rain-risk',
    name: 'Rain risk index',
    featured: true,
    origin: 'thesis',
    kind: 'research',
    start: '2022-01',
    end: '2022-11',
    summary: {
      en: 'My bachelor’s thesis: analysing rainfall risk through a risk index and a simulation of water levels.',
      ar: 'رسالة البكالوريوس: تحليل مخاطر الأمطار عبر مؤشر للمخاطر ومحاكاة لمستوى المياه.',
    },
    features: [
      { en: 'Risk index model', ar: 'نموذج لمؤشر المخاطر' },
      { en: 'Water-level simulation', ar: 'محاكاة مستوى المياه' },
    ],
    stack: ['Data analysis', 'Simulation'],
  },
  {
    id: 'encryption-tool',
    name: 'Encryption tool',
    kind: 'desktop',
    start: '2022-04',
    end: '2022-04',
    summary: {
      en: 'Desktop app that encrypts files with a hash-based scheme and a key the user chooses.',
      ar: 'تطبيق سطح مكتب يشفّر الملفات بآلية قائمة على دوال الهاش ومفتاح يحدده المستخدم.',
    },
    features: [{ en: 'User-defined encryption key', ar: 'مفتاح تشفير يحدده المستخدم' }],
    stack: ['Java', 'JavaFX', 'Scene Builder'],
  },
  {
    id: 'call-chat',
    name: 'Call & chat platform',
    kind: 'web',
    start: '2021-08',
    end: '2022-02',
    summary: {
      en: 'Real-time communication that brings messaging, voice and video calls together with collaboration tools.',
      ar: 'منصة تواصل فوري تجمع الرسائل والمكالمات الصوتية والمرئية مع أدوات للتعاون.',
    },
    features: [
      { en: 'Text, voice and video in one place', ar: 'نص وصوت وفيديو في مكان واحد' },
      { en: 'Project plan, requirements and feature delivery', ar: 'خطة المشروع والمتطلبات وتنفيذ الميزات' },
    ],
    stack: ['Real-time messaging', 'Voice and video', 'Cloud'],
  },
  {
    id: 'car-usage',
    name: 'Car usage tracker',
    kind: 'web',
    start: '2021-04',
    end: '2021-07',
    summary: {
      en: 'Role-based system for organisations and individuals to track how their cars are used.',
      ar: 'نظام قائم على الأدوار يتيح للمؤسسات والأفراد تتبّع استخدام سياراتهم.',
    },
    features: [
      { en: 'Role-based access', ar: 'صلاحيات حسب الدور' },
      { en: 'REST API over MongoDB, hosted on Heroku', ar: 'واجهة REST فوق MongoDB مستضافة على Heroku' },
    ],
    stack: ['Node.js', 'MongoDB', 'Heroku', 'CSS'],
  },
  {
    id: 'cinema',
    name: 'Cinema website',
    kind: 'web',
    start: '2021-01',
    end: '2021-03',
    summary: {
      en: 'Interactive cinema site with listings and a scalable back end.',
      ar: 'موقع سينما تفاعلي لعرض الأفلام مع خادم قابل للتوسع.',
    },
    features: [{ en: 'Node.js API with SQLite', ar: 'واجهة برمجية بـ Node.js مع SQLite' }],
    stack: ['JavaScript', 'Node.js', 'SQLite', 'Heroku'],
  },
  {
    id: 'covid-hospital',
    name: 'CovidHospital19',
    kind: 'desktop',
    start: '2019-09',
    end: '2019-11',
    summary: {
      en: 'Hospital management application with a different interface for every role.',
      ar: 'تطبيق لإدارة المستشفى بواجهة مختلفة لكل دور.',
    },
    features: [{ en: 'Hibernate mapping to MySQL', ar: 'ربط Hibernate مع MySQL' }],
    stack: ['Java', 'JavaFX', 'Hibernate', 'MySQL'],
  },
  {
    id: 'studying-tool',
    name: 'Studying tool',
    kind: 'mobile',
    summary: {
      en: 'Android app that keeps a student’s tasks and conversations with teachers and classmates in one place, with chat and games.',
      ar: 'تطبيق أندرويد يجمع مهام الطالب ومحادثاته مع المعلمين والزملاء في مكان واحد، مع دردشة وألعاب.',
    },
    features: [
      { en: 'Role-based views for students and teachers', ar: 'واجهات حسب الدور للطلاب والمعلمين' },
      { en: 'Chat and games', ar: 'دردشة وألعاب' },
    ],
    stack: ['Android', 'Java'],
  },
];

export const certificates: Certificate[] = [
  {
    id: 'dlai-context-engineering',
    name: { en: 'Context Engineering', ar: 'هندسة السياق' },
    issuer: 'DeepLearning.AI with Chroma',
    year: 2025,
    summary: {
      en: 'Agent context components and failure modes, agentic search and retrieval evaluation, context pruning and compaction, and agentic memory.',
      ar: 'مكوّنات سياق الوكيل وأنماط فشله، والبحث الوكيلي وتقييم الاسترجاع، وتقليم السياق وضغطه، والذاكرة الوكيلية.',
    },
  },
  {
    id: 'scrimba-context-engineering',
    name: { en: 'Learn Context Engineering', ar: 'تعلّم هندسة السياق' },
    issuer: 'Scrimba',
    year: 2025,
    summary: {
      en: 'Built a chat application that manages its own context so it neither crashes nor forgets, using the Vercel AI SDK.',
      ar: 'بناء تطبيق محادثة يدير سياقه بنفسه فلا ينهار ولا ينسى، باستخدام Vercel AI SDK.',
    },
  },
  {
    id: 'dlai-agent-memory',
    name: { en: 'LLMs as Operating Systems: Agent Memory', ar: 'النماذج اللغوية كأنظمة تشغيل: ذاكرة الوكلاء' },
    issuer: 'DeepLearning.AI with Letta',
    year: 2025,
    summary: {
      en: 'A two-tier memory model in which agents edit their own memory.',
      ar: 'نموذج ذاكرة من مستويين يعدّل فيه الوكيل ذاكرته بنفسه.',
    },
  },
  {
    id: 'dlai-langgraph-memory',
    name: { en: 'Long-Term Agentic Memory with LangGraph', ar: 'الذاكرة الوكيلية طويلة المدى مع LangGraph' },
    issuer: 'DeepLearning.AI with LangChain',
    year: 2025,
    summary: {
      en: 'Semantic, episodic and procedural memory, built into a personal email agent.',
      ar: 'الذاكرة الدلالية والحدثية والإجرائية، ضمن وكيل بريد شخصي.',
    },
  },
  {
    id: 'edraak-ml',
    name: { en: 'Data Science and Machine Learning', ar: 'علم البيانات وتعلّم الآلة' },
    issuer: 'Edraak',
    year: 2024,
    summary: {
      en: 'Course on the data science workflow and core machine learning methods.',
      ar: 'مقرر في مراحل علم البيانات وأساليب تعلّم الآلة الأساسية.',
    },
  },
  {
    id: 'hp-data-science',
    name: { en: 'Data Science and Analytics', ar: 'علم البيانات والتحليلات' },
    issuer: 'HP LIFE',
    year: 2024,
    summary: {
      en: 'Data-driven business models, the role of ML and AI, data ethics and cybersecurity in data applications.',
      ar: 'نماذج الأعمال المعتمدة على البيانات، ودور تعلّم الآلة والذكاء الاصطناعي، وأخلاقيات البيانات والأمن السيبراني في تطبيقاتها.',
    },
  },
  {
    id: 'hp-digital-business',
    name: { en: 'Digital Business Skills', ar: 'مهارات الأعمال الرقمية' },
    issuer: 'HP LIFE',
    year: 2024,
    summary: {
      en: 'Agile project management with Scrum and Kanban, applied to real projects.',
      ar: 'إدارة المشاريع الرشيقة باستخدام Scrum وKanban وتطبيقها على مشاريع حقيقية.',
    },
  },
  {
    id: 'aws-deepracer',
    name: { en: 'AWS DeepRacer Student League', ar: 'دوري طلاب AWS DeepRacer' },
    issuer: 'Amazon',
    year: 2023,
    summary: {
      en: 'Completed Amazon’s AI & ML Scholarship programme and the DeepRacer reinforcement-learning league.',
      ar: 'أكملت برنامج منحة أمازون للذكاء الاصطناعي وتعلّم الآلة ودوري DeepRacer للتعلّم المعزّز.',
    },
  },
  {
    id: 'prompt-engineering',
    name: { en: 'AI bootcamp: prompt engineering', ar: 'معسكر الذكاء الاصطناعي: هندسة الأوامر' },
    issuer: 'Udemy',
    year: 2023,
    summary: {
      en: 'Hands-on practice with current AI tools applied to real projects.',
      ar: 'تطبيق عملي لأحدث أدوات الذكاء الاصطناعي على مشاريع حقيقية.',
    },
  },
];

/**
 * Skills from the CV and LinkedIn. `verified` marks the ones with a passed LinkedIn skill assessment.
 */
export interface BuildArea {
  id: string;
  title: Localized;
  lede: Localized;
  tech: string[];
}

/** The kinds of software built across personal and professional repositories, described without naming projects. */
export const buildAreas: BuildArea[] = [
  {
    id: 'platforms',
    title: { en: 'Full-stack web platforms', ar: 'منصات ويب متكاملة' },
    lede: {
      en: 'Products with a front end, an API and a database, including sign-in, roles and validated input.',
      ar: 'منتجات بواجهة وواجهة برمجية وقاعدة بيانات، تشمل تسجيل الدخول والصلاحيات والتحقق من المدخلات.',
    },
    tech: ['TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Node.js', 'Express', 'Zod'],
  },
  {
    id: 'analytics',
    title: { en: 'Analytics and maps', ar: 'تحليلات وخرائط' },
    lede: {
      en: 'Dashboards, charts and interactive maps that make large data sets readable.',
      ar: 'لوحات ورسوم وخرائط تفاعلية تجعل البيانات الكبيرة مقروءة.',
    },
    tech: ['Recharts', 'D3', 'Leaflet', 'SQL', 'Python'],
  },
  {
    id: 'simulation',
    title: { en: 'Simulation and 3D', ar: 'محاكاة وثلاثي الأبعاد' },
    lede: {
      en: 'Interactive simulations, learning tools and 3D scenes on the web and in games.',
      ar: 'محاكاة تفاعلية وأدوات تعليمية ومشاهد ثلاثية الأبعاد على الويب وفي الألعاب.',
    },
    tech: ['Three.js', 'React Three Fiber', 'C#', 'Unity', 'Shaders'],
  },
  {
    id: 'ai',
    title: { en: 'AI tooling', ar: 'أدوات الذكاء الاصطناعي' },
    lede: {
      en: 'Speech-to-text services and applications built on language models.',
      ar: 'خدمات تحويل الكلام إلى نص وتطبيقات مبنية على النماذج اللغوية.',
    },
    tech: ['Python', 'FastAPI', 'Whisper', 'LLM APIs', 'Prompt and context design'],
  },
  {
    id: 'quality',
    title: { en: 'Quality and delivery', ar: 'الجودة والتسليم' },
    lede: {
      en: 'Automated tests, continuous integration and repeatable deployments.',
      ar: 'اختبارات آلية وتكامل مستمر ونشر قابل للتكرار.',
    },
    tech: ['Vitest', 'Jest', 'Playwright', 'GitHub Actions', 'Docker', 'Vercel'],
  },
  {
    id: 'foundations',
    title: { en: 'Foundations', ar: 'الأساسيات' },
    lede: {
      en: 'Earlier work in Java, JavaScript and the MERN stack, plus data structures, databases and operating systems.',
      ar: 'أعمال أقدم بـJava وJavaScript وحزمة MERN، مع هياكل البيانات وقواعد البيانات وأنظمة التشغيل.',
    },
    tech: ['Java', 'Spring', 'Hibernate', 'JavaFX', 'MySQL', 'MongoDB', 'Express', 'Redux', 'Bootstrap'],
  },
];

export const skills: Skill[] = [
  // Front-end
  { name: 'React', domain: 'frontend', tier: 'core', verified: true },
  { name: 'JavaScript', domain: 'frontend', tier: 'core', verified: true },
  { name: 'HTML', domain: 'frontend', tier: 'core', verified: true },
  { name: 'CSS', domain: 'frontend', tier: 'core', verified: true },
  { name: 'TypeScript', domain: 'frontend', tier: 'core' },
  { name: 'jQuery', domain: 'frontend', tier: 'proficient', verified: true },
  { name: 'Next.js', domain: 'frontend', tier: 'proficient' },
  { name: 'Tailwind CSS', domain: 'frontend', tier: 'proficient' },
  { name: 'Angular', domain: 'frontend', tier: 'familiar' },
  // Back-end
  { name: 'Java', domain: 'backend', tier: 'core', verified: true },
  { name: 'Spring', domain: 'backend', tier: 'core', verified: true },
  { name: 'Python', domain: 'backend', tier: 'core', verified: true },
  { name: 'Node.js', domain: 'backend', tier: 'core', verified: true },
  { name: 'C#', domain: 'backend', tier: 'core', verified: true },
  { name: '.NET', domain: 'backend', tier: 'core', verified: true },
  { name: 'REST APIs', domain: 'backend', tier: 'core', verified: true },
  { name: 'OOP', domain: 'backend', tier: 'core', verified: true },
  { name: 'ASP.NET Core', domain: 'backend', tier: 'proficient' },
  { name: 'ASP.NET MVC', domain: 'backend', tier: 'proficient' },
  { name: 'Express', domain: 'backend', tier: 'proficient' },
  { name: 'NestJS', domain: 'backend', tier: 'proficient' },
  { name: 'Hibernate', domain: 'backend', tier: 'proficient' },
  { name: 'Servlets', domain: 'backend', tier: 'proficient' },
  { name: 'Tomcat', domain: 'backend', tier: 'proficient' },
  { name: 'Multithreading', domain: 'backend', tier: 'familiar' },
  // Data
  { name: 'SQL', domain: 'data', tier: 'core' },
  { name: 'MongoDB', domain: 'data', tier: 'core', verified: true },
  { name: 'MySQL', domain: 'data', tier: 'core', verified: true },
  { name: 'NoSQL', domain: 'data', tier: 'core' },
  { name: 'PostgreSQL', domain: 'data', tier: 'proficient' },
  { name: 'SQLite', domain: 'data', tier: 'familiar' },
  { name: 'Real-time databases', domain: 'data', tier: 'familiar' },
  // AI and data science
  { name: 'Machine learning', domain: 'ai', tier: 'proficient' },
  { name: 'Generative AI', domain: 'ai', tier: 'proficient' },
  { name: 'Data analysis', domain: 'ai', tier: 'proficient' },
  { name: 'TensorFlow', domain: 'ai', tier: 'familiar' },
  { name: 'Model training', domain: 'ai', tier: 'familiar' },
  { name: 'Text analytics', domain: 'ai', tier: 'familiar' },
  { name: 'Apache Spark', domain: 'ai', tier: 'familiar' },
  { name: 'Big data', domain: 'ai', tier: 'familiar' },
  { name: 'Data mining', domain: 'ai', tier: 'familiar' },
  // Delivery, testing and security
  { name: 'Git', domain: 'delivery', tier: 'core', verified: true },
  { name: 'Agile', domain: 'delivery', tier: 'core' },
  { name: 'Unit testing', domain: 'delivery', tier: 'core' },
  { name: 'Mock testing', domain: 'delivery', tier: 'proficient' },
  { name: 'Design patterns', domain: 'backend', tier: 'proficient' },
  { name: 'JUnit', domain: 'delivery', tier: 'proficient' },
  { name: 'Integration testing', domain: 'delivery', tier: 'proficient' },
  { name: 'Test-driven development', domain: 'delivery', tier: 'proficient' },
  { name: 'Linux', domain: 'delivery', tier: 'proficient' },
  { name: 'Heroku', domain: 'delivery', tier: 'proficient' },
  { name: 'Azure DevOps', domain: 'delivery', tier: 'familiar' },
  { name: 'AWS', domain: 'delivery', tier: 'familiar' },
  { name: 'Google Cloud', domain: 'delivery', tier: 'familiar' },
  { name: 'Docker', domain: 'delivery', tier: 'familiar' },
  { name: 'Jenkins', domain: 'delivery', tier: 'familiar' },
  { name: 'OWASP', domain: 'delivery', tier: 'familiar' },
  // Mobile and desktop
  { name: 'Android', domain: 'mobile', tier: 'proficient' },
  { name: 'JavaFX', domain: 'mobile', tier: 'proficient' },
  { name: 'React Native', domain: 'mobile', tier: 'proficient' },
  { name: 'UX design', domain: 'mobile', tier: 'proficient' },
  { name: 'Flutter', domain: 'mobile', tier: 'familiar' },
];

export interface StoryChapter {
  id: string;
  /** Short mark shown on the road and beside the text, e.g. a year or "Now". */
  mark: Localized;
  title: Localized;
  text: Localized;
  accent: 'saffron' | 'teal' | 'violet' | 'sky' | 'rose';
  /** Section holding the full details for this step. */
  more: 'education' | 'experience' | 'projects';
}

/** The path in six steps. Years follow the roles, degrees and diplomas above. */
export const story: StoryChapter[] = [
  {
    id: 'design',
    mark: { en: '2007', ar: '2007' },
    title: { en: 'Design first', ar: 'التصميم أولاً' },
    text: {
      en: 'Two diplomas at General Telecom Institute, graphic design and computer maintenance, gave me an eye for how things look and an understanding of how the machines underneath work.',
      ar: 'دبلومان في معهد الاتصالات العام، التصميم الجرافيكي وصيانة الحاسوب، منحاني عيناً ترى كيف تبدو الأشياء وفهماً لكيف تعمل الأجهزة تحتها.',
    },
    accent: 'saffron',
    more: 'education',
  },
  {
    id: 'sweden',
    mark: { en: '2015', ar: '2015' },
    title: { en: 'A new country, a different craft', ar: 'بلد جديد وحرفة مختلفة' },
    text: {
      en: 'In Sweden I began supporting children affected by war and children with special needs. Listening before acting became my first engineering skill.',
      ar: 'في السويد بدأت أدعم أطفالاً متأثرين بالحرب وأطفالاً من ذوي الاحتياجات الخاصة. صار الإصغاء قبل التصرف أولى مهاراتي الهندسية.',
    },
    accent: 'teal',
    more: 'experience',
  },
  {
    id: 'degree',
    mark: { en: '2019', ar: '2019' },
    title: { en: 'Back to the code', ar: 'العودة إلى الشيفرة' },
    text: {
      en: 'I started the software engineering bachelor’s at Kristianstad University, worked there as a full-stack developer and began freelancing, learning to ship features from requirements to running software.',
      ar: 'بدأت بكالوريوس هندسة البرمجيات في جامعة كريستيانستاد، وعملت هناك مطوّراً متكاملاً وبدأت العمل المستقل، وتعلّمت إيصال الميزات من المتطلبات حتى البرمجيات العاملة.',
    },
    accent: 'violet',
    more: 'education',
  },
  {
    id: 'lead',
    mark: { en: '2022', ar: '2022' },
    title: { en: 'Leading a team', ar: 'قيادة فريق' },
    text: {
      en: 'At the start-up Hlkat Wsl I lead the development team and work directly with clients. The same year I began my master’s in computer science, with a focus on machine learning.',
      ar: 'في الشركة الناشئة حلقة وصل أقود فريق التطوير وأعمل مباشرة مع العملاء. وفي العام نفسه بدأت ماجستير علوم الحاسوب بتركيز على تعلّم الآلة.',
    },
    accent: 'sky',
    more: 'experience',
  },
  {
    id: 'master',
    mark: { en: '2025', ar: '2025' },
    title: { en: 'A master’s with distinction', ar: 'ماجستير بتقدير امتياز' },
    text: {
      en: 'My thesis built and evaluated an AI-assisted tool for creating children’s books, and was graded with distinction. It joined everything above: design, children, code and machine learning.',
      ar: 'بنت رسالتي وقيّمت أداة مدعومة بالذكاء الاصطناعي لتأليف كتب الأطفال، ونالت تقدير امتياز. جمعت كل ما سبق: التصميم والأطفال والبرمجة وتعلّم الآلة.',
    },
    accent: 'rose',
    more: 'education',
  },
  {
    id: 'now',
    mark: { en: 'Now', ar: 'الآن' },
    title: { en: 'Building with AI', ar: 'أبني بالذكاء الاصطناعي' },
    text: {
      en: 'Full-stack products and machine-learning projects, from the first conversation to deployment, with a team or on my own.',
      ar: 'منتجات متكاملة ومشاريع تعلّم آلة، من أول حوار حتى النشر، مع فريق أو بمفردي.',
    },
    accent: 'saffron',
    more: 'projects',
  },
];
