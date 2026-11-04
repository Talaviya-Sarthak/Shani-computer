import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting Shani Computer Database Seed...');

  // 1. Create Default Super Admin
  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@shanicomputer.com').toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || 'AdminPassword@2026!';
  const salt = await bcrypt.genSalt(12);
  const passwordHash = await bcrypt.hash(adminPassword, salt);

  const admin = await prisma.admin.upsert({
    where: { email: adminEmail },
    update: {
      passwordHash,
      fullName: process.env.ADMIN_FULL_NAME || 'Shani Computer Administrator',
      role: 'SUPER_ADMIN',
      isActive: true,
    },
    create: {
      email: adminEmail,
      passwordHash,
      fullName: process.env.ADMIN_FULL_NAME || 'Shani Computer Administrator',
      role: 'SUPER_ADMIN',
      isActive: true,
    },
  });
  console.log(`✅ Super Admin ready: ${admin.email}`);

  // 2. Default Website Settings
  const settings = [
    {
      key: 'business_profile',
      description: 'Shani Computer primary business contact and identity',
      valueJson: JSON.stringify({
        businessName: 'Shani Computer',
        businessNameGu: 'શનિ કમ્પ્યુટર',
        taglineEn: "Gujarat's Trusted Digital Hub & IT Solutions",
        taglineGu: "ગુજરાતનું વિશ્વસનીય ડિજિટલ પોર્ટલ અને આઈટી સોલ્યુશન્સ",
        phone: '+91 95376 94791',
        whatsapp: '+91 95376 94791',
        email: 'info@shanicomputer.com',
        addressEn: 'Shop No. 4, Shani Complex, Near Bus Station, Gujarat, India',
        addressGu: 'દુકાન નં. ૪, શનિ કોમ્પ્લેક્સ, બસ સ્ટેશન પાસે, ગુજરાત, ભારત',
        googleMapsUrl: 'https://maps.google.com/?q=Gujarat+India',
        businessHoursEn: 'Mon - Sat: 9:00 AM - 8:30 PM (Sunday Closed)',
        businessHoursGu: 'સોમ - શનિ: સવારે ૯:૦૦ થી રાત્રે ૮:૩૦ (રવિવાર રજા)',
      }),
    },
  ];

  for (const s of settings) {
    await prisma.websiteSetting.upsert({
      where: { key: s.key },
      update: { valueJson: s.valueJson },
      create: s,
    });
  }
  console.log('✅ Website settings initialized');

  // 3. Dynamic Categories for Gujarat Modules
  const categories = [
    // Govt Job Categories
    {
      type: 'GOVT_JOB' as const,
      slug: 'gpsc-recruitment',
      nameEn: 'GPSC Recruitment',
      nameGu: 'જીપીએસસી ભરતી',
      descriptionEn: 'Gujarat Public Service Commission Exam Notifications',
      descriptionGu: 'ગુજરાત જાહેર સેવા આયોગ પરીક્ષા અને ભરતી જાહેરાતો',
      sortOrder: 1,
    },
    {
      type: 'GOVT_JOB' as const,
      slug: 'gsssb-recruitment',
      nameEn: 'GSSSB Recruitment',
      nameGu: 'ગૌણ સેવા પસંદગી મંડળ',
      descriptionEn: 'Gujarat Subordinate Service Selection Board Vacancies',
      descriptionGu: 'ગુજરાત ગૌણ સેવા પસંદગી મંડળ વર્ગ-૩ ભરતી',
      sortOrder: 2,
    },
    {
      type: 'GOVT_JOB' as const,
      slug: 'police-recruitment',
      nameEn: 'Gujarat Police Bharti',
      nameGu: 'ગુજરાત પોલીસ ભરતી',
      descriptionEn: 'Constable, PSI, and Jail Sepoy recruitments',
      descriptionGu: 'પોલીસ કોન્સ્ટેબલ, પીએસઆઈ અને જેલ સિપાહી ભરતી',
      sortOrder: 3,
    },
    {
      type: 'GOVT_JOB' as const,
      slug: 'panchayat-recruitment',
      nameEn: 'Panchayat Seva Board',
      nameGu: 'પંચાયત સેવા પસંદગી',
      descriptionEn: 'Talati, Junior Clerk, Gram Sevak & MPHW',
      descriptionGu: 'તલાટી મંત્રી, જુનિયર ક્લાર્ક, ગ્રામ સેવક ભરતી',
      sortOrder: 4,
    },
    // Govt Service Categories
    {
      type: 'GOVT_SERVICE' as const,
      slug: 'identity-documents',
      nameEn: 'Identity & Legal Documents',
      nameGu: 'ઓળખ અને કાયદાકીય દસ્તાવેજો',
      descriptionEn: 'PAN, Passport, Voter ID, Aadhaar',
      descriptionGu: 'પાન કાર્ડ, પાસપોર્ટ, ચૂંટણી કાર્ડ, આધાર કાર્ડ',
      sortOrder: 1,
    },
    {
      type: 'GOVT_SERVICE' as const,
      slug: 'certificates-revenue',
      nameEn: 'Revenue & Caste Certificates',
      nameGu: 'આવક અને જાતિના દાખલા',
      descriptionEn: 'Income, Non-Creamy Layer, EWS, Caste certificates',
      descriptionGu: 'આવકનો દાખલો, નોન-ક્રીમીલેયર, ઈડબલ્યુએસ, જાતિનો દાખલો',
      sortOrder: 2,
    },
    // Govt Scheme Categories
    {
      type: 'GOVT_SCHEME' as const,
      slug: 'student-scholarships',
      nameEn: 'Scholarships & Student Schemes',
      nameGu: 'વિદ્યાર્થી શિષ્યવૃત્તિ યોજનાઓ',
      descriptionEn: 'MYSY, Digital Gujarat, National Scholarship',
      descriptionGu: 'મુખ્યમંત્રી યુવા સ્વાવલંબન યોજના (MYSY), ડિજિટલ ગુજરાત શિષ્યવૃત્તિ',
      sortOrder: 1,
    },
    {
      type: 'GOVT_SCHEME' as const,
      slug: 'social-welfare',
      nameEn: 'Social Welfare & Housing',
      nameGu: 'સમાજ કલ્યાણ અને આવાસ યોજના',
      descriptionEn: 'Samras Hostel, Kuwarbai Nu Mameru, PM Awas',
      descriptionGu: 'સમરસ હોસ્ટેલ, કુંવરબાઈનું મામેરું, આવાસ સહાય',
      sortOrder: 2,
    },
    // Education Categories
    {
      type: 'EDUCATION' as const,
      slug: 'ccc-materials',
      nameEn: 'CCC Course & Study Material',
      nameGu: 'સીસીસી પરીક્ષા સામગ્રી',
      descriptionEn: 'CCC Gujarati & English books, shortcuts, question bank',
      descriptionGu: 'સીસીસી ગુજરાતી પુસ્તકો, શોર્ટકટ્સ, પેપર સોલ્યુશન',
      sortOrder: 1,
    },
    {
      type: 'EDUCATION' as const,
      slug: 'computer-tutorials',
      nameEn: 'Computer Learning & Tutorials',
      nameGu: 'કમ્પ્યુટર શિક્ષણ અને ગાઈડ',
      descriptionEn: 'Windows, Word, Excel, PowerPoint, Hardware basics',
      descriptionGu: 'વિન્ડોઝ, વર્ડ, એક્સેલ, પાવરપોઈન્ટ અને હાર્ડવેર ગાઈડ',
      sortOrder: 2,
    },
    // Product Categories
    {
      type: 'PRODUCT' as const,
      slug: 'laptops-desktops',
      nameEn: 'Laptops & Desktops',
      nameGu: 'લેપટોપ અને ડેસ્કટોપ કમ્પ્યુટર',
      descriptionEn: 'New & refurbished business laptops and custom PCs',
      descriptionGu: 'નવા અને રિફર્બિશ્ડ લેપટોપ તેમજ કસ્ટમ પીસી',
      sortOrder: 1,
    },
    {
      type: 'PRODUCT' as const,
      slug: 'storage-ram',
      nameEn: 'SSD & RAM Upgrades',
      nameGu: 'એસએસડી અને રેમ અપગ્રેડ',
      descriptionEn: 'High speed NVMe, SATA SSDs and DDR4/DDR5 RAM',
      descriptionGu: 'હાઈ સ્પીડ એસએસડી અને રેમ મેમરી',
      sortOrder: 2,
    },
    // Article Categories
    {
      type: 'ARTICLE' as const,
      slug: 'inspire-stories',
      nameEn: 'Inspirational Stories',
      nameGu: 'પ્રેરણાદાયી વાર્તાઓ અને જીવનગાથા',
      descriptionEn: 'Success stories of Gujarat achievers and students',
      descriptionGu: 'ગુજરાતના સફળ વિદ્યાર્થીઓ અને ઉદ્યોગસાહસિકોની વાર્તાઓ',
      sortOrder: 1,
    },
    {
      type: 'ARTICLE' as const,
      slug: 'tech-news',
      nameEn: 'Tech Updates & Guides',
      nameGu: 'ટેકનોલોજી સમાચાર અને માર્ગદર્શન',
      descriptionEn: 'Cyber security, tips, and technology news',
      descriptionGu: 'સાયબર સુરક્ષા અને ઉપયોગી કમ્પ્યુટર ટિપ્સ',
      sortOrder: 2,
    },
  ];

  for (const cat of categories) {
    await prisma.category.upsert({
      where: {
        type_slug: { type: cat.type, slug: cat.slug },
      },
      update: cat,
      create: cat,
    });
  }
  console.log('✅ Dynamic categories initialized');

  // 4. Sample Gujarat Universities
  const universities = [
    {
      nameEn: 'Gujarat University',
      nameGu: 'ગુજરાત યુનિવર્સિટી',
      slug: 'gujarat-university',
      locationEn: 'Ahmedabad',
      locationGu: 'અમદાવાદ',
      websiteUrl: 'https://www.gujaratuniversity.ac.in',
      admissionUrl: 'https://gujaratuniversity.ac.in/admission',
      examUrl: 'https://gujaratuniversity.ac.in/examination',
      resultsUrl: 'https://gujaratuniversity.ac.in/result',
      descriptionEn: 'Premier state university offering diverse undergraduate and postgraduate programs.',
      descriptionGu: 'ગુજરાતની અગ્રણી સ્ટેટ યુનિવર્સિટી જે વિવિધ ડિગ્રી અભ્યાસક્રમો પ્રદાન કરે છે.',
    },
    {
      nameEn: 'Saurashtra University',
      nameGu: 'સૌરાષ્ટ્ર યુનિવર્સિટી',
      slug: 'saurashtra-university',
      locationEn: 'Rajkot',
      locationGu: 'રાજકોટ',
      websiteUrl: 'https://www.saurashtrauniversity.edu',
      admissionUrl: 'https://saurashtrauniversity.edu/admission',
      resultsUrl: 'https://saurashtrauniversity.edu/result',
      descriptionEn: 'Major educational institution catering to students across Saurashtra region.',
      descriptionGu: 'સૌરાષ્ટ્ર વિસ્તારના વિદ્યાર્થીઓ માટે અગ્રણી ઉચ્ચ શિક્ષણ સંસ્થા.',
    },
    {
      nameEn: 'Gujarat Technological University (GTU)',
      nameGu: 'ગુજરાત ટેકનોલોજીકલ યુનિવર્સિટી (જીટીયુ)',
      slug: 'gtu-ahmedabad',
      locationEn: 'Chandkheda, Ahmedabad',
      locationGu: 'ચાંદખેડા, અમદાવાદ',
      websiteUrl: 'https://www.gtu.ac.in',
      admissionUrl: 'https://www.gtu.ac.in/admission',
      resultsUrl: 'https://www.gtu.ac.in/result',
      descriptionEn: 'Top technical and engineering university in Gujarat.',
      descriptionGu: 'ઈજનેરી, ફાર્મસી અને મેનેજમેન્ટ શિક્ષણ માટે ગુજરાતની સર્વોચ્ચ ટેકનિકલ યુનિવર્સિટી.',
    },
  ];

  for (const uni of universities) {
    await prisma.university.upsert({
      where: { slug: uni.slug },
      update: uni,
      create: uni,
    });
  }
  console.log('✅ Universities initialized');

  // 5. Sample Gujarati Newspapers
  const newspapers = [
    {
      nameEn: 'Gujarat Samachar',
      nameGu: 'ગુજરાત સમાચાર',
      websiteUrl: 'https://www.gujaratsamachar.com',
      ePaperUrl: 'https://epaper.gujaratsamachar.com',
      descriptionEn: 'Leading Gujarati daily newspaper covering state, national, and world news.',
      descriptionGu: 'ગુજરાતનું સૌથી વધુ વંચાતું વિશ્વસનીય દૈનિક સમાચાર પત્ર.',
      category: 'Daily',
      sortOrder: 1,
    },
    {
      nameEn: 'Divya Bhaskar',
      nameGu: 'દિવ્ય ભાસ્કર',
      websiteUrl: 'https://www.divyabhaskar.co.in',
      ePaperUrl: 'https://epaper.divyabhaskar.co.in',
      descriptionEn: 'Popular Gujarati news portal and print daily.',
      descriptionGu: 'લોકપ્રિય દૈનિક અખબાર અને ઝડપી ડિજિટલ સમાચાર.',
      category: 'Daily',
      sortOrder: 2,
    },
    {
      nameEn: 'Sandesh',
      nameGu: 'સંદેશ',
      websiteUrl: 'https://sandesh.com',
      ePaperUrl: 'https://epaper.sandesh.com',
      descriptionEn: 'One of the oldest and most respected newspapers in Gujarat.',
      descriptionGu: 'ગુજરાતનું વર્ષો જૂનું અને પ્રતિષ્ઠિત અખબાર.',
      category: 'Daily',
      sortOrder: 3,
    },
  ];

  for (const news of newspapers) {
    const existing = await prisma.newspaper.findFirst({ where: { nameEn: news.nameEn } });
    if (!existing) {
      await prisma.newspaper.create({ data: news });
    }
  }
  console.log('✅ Newspapers initialized');

  // 6. Shani Computer Business Services
  const businessServices = [
    {
      titleEn: 'Laptop & Desktop Repair',
      titleGu: 'લેપટોપ અને કમ્પ્યુટર રિપેરિંગ',
      slug: 'laptop-desktop-repair',
      shortDescEn: 'Comprehensive motherboard, screen, keyboard, and hinge repairs for all brands.',
      shortDescGu: 'તમામ કંપનીના લેપટોપ અને ડેસ્કટોપનું સંપૂર્ણ હાર્ડવેર અને સ્ક્રીન રિપેરિંગ.',
      descriptionEn: 'Professional diagnostics, component-level motherboard repairs, display replacement, battery replacement, and thermal paste application with genuine parts.',
      descriptionGu: 'અમારી લેબમાં અનુભવી એન્જિનિયરો દ્વારા મધરબોર્ડ ચિપ-લેવલ રિપેરિંગ, ડિસ્પ્લે ચેન્જ, કીબોર્ડ તેમજ હિન્જ રિપેરિંગ તાત્કાલિક કરી આપવામાં આવે છે.',
      icon: 'Laptop',
      estimatedTime: '24-48 Hours',
    },
    {
      titleEn: 'SSD & RAM Performance Upgrade',
      titleGu: 'એસએસડી અને રેમ અપગ્રેડેશન',
      slug: 'ssd-ram-upgrade',
      shortDescEn: 'Make your slow laptop or PC 10x faster with ultra-fast NVMe/SATA SSDs.',
      shortDescGu: 'તમારા ધીમા કમ્પ્યુટરને સુપરફાસ્ટ બનાવો હાઈ-સ્પીડ એસએસડી અને રેમ લગાવીને.',
      descriptionEn: 'Upgrade older hard drives to blazing fast Solid State Drives (SSDs). We provide complete data cloning, Windows migration, and high-speed memory expansion.',
      descriptionGu: 'જૂની હાર્ડડિસ્ક બદલીને નવી હાઈ-સ્પીડ એસએસડી લગાવો. તમારા ડેટા કે સોફ્ટવેર ગુમાવ્યા વિના ડેટા ક્લોનિંગ કરી આપવામાં આવે છે.',
      icon: 'Cpu',
      estimatedTime: 'Same Day (2 Hours)',
    },
    {
      titleEn: 'Windows & Software Installation',
      titleGu: 'વિન્ડોઝ અને સોફ્ટવેર ઇન્સ્ટોલેશન',
      slug: 'windows-software-installation',
      shortDescEn: 'Clean OS install, driver setup, antivirus protection, and essential business software.',
      shortDescGu: 'ઓરિજિનલ વિન્ડોઝ ૧૦/૧૧ સેટઅપ, એન્ટિવાયરસ તેમજ ઓફિસ સોફ્ટવેર ઇન્સ્ટોલેશન.',
      descriptionEn: 'Licensed Windows 10/11 operating system installation, official driver updates, MS Office suite, Gujarati Indic typing tools, PDF utilities, and robust security software.',
      descriptionGu: 'કમ્પ્યુટર ફોર્મેટિંગ, ડ્રાઈવર સેટઅપ, ગુજરાતી ટાઈપિંગ ફોન્ટ્સ, એમએસ ઓફિસ તેમજ એન્ટિવાયરસ પ્રોટેક્શન.',
      icon: 'ShieldCheck',
      estimatedTime: 'Same Day',
    },
    {
      titleEn: 'Printer Repair & Cartridge Refill',
      titleGu: 'પ્રિન્ટર રિપેરિંગ અને ટોનર રિફિલિંગ',
      slug: 'printer-repair-cartridge-refill',
      shortDescEn: 'Laser and inkjet printer maintenance, paper jam fixes, and high-yield cartridge refilling.',
      shortDescGu: 'લેસર અને ઇંકજેટ પ્રિન્ટર સર્વિસિંગ તેમજ ઉચ્ચ ક્વોલિટી કાર્ટ્રીજ રિફિલિંગ.',
      descriptionEn: 'Maintenance and repair for HP, Canon, Epson, and Brother printers. Laser toner refilling with premium dark powder for crisp print quality.',
      descriptionGu: 'એચપી, કેનન, એપ્સન તમામ પ્રિન્ટરનું સમારકામ, પેપર જામ પ્રોબ્લેમ સોલ્યુશન અને કાર્ટ્રિજ રિફિલિંગ.',
      icon: 'Printer',
      estimatedTime: '24 Hours',
    },
  ];

  for (const bService of businessServices) {
    await prisma.businessService.upsert({
      where: { slug: bService.slug },
      update: bService,
      create: bService,
    });
  }
  console.log('✅ Business services initialized');

  console.log('🎉 Shani Computer Database Seed Completed Successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Seed script error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
