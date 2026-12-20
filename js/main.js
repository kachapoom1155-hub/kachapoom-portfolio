/**
 * Kachapoom Personal Hub — Main Script
 * ---------------------------------------------------------------------------
 * Modules:
 *   1. Easy-Edit Config (CHANNEL_LINKS & GALLERY_OVERRIDES)
 *   2. Bilingual EN / TH Translation Dictionary
 *   3. Curated Photo Gallery Manifest (125 files on disk; burst duplicates hidden)
 *   4. Theme, Navigation, Smart Gallery & Lightbox, Service Inquiry, CV Print
 */

(function () {
  "use strict";

  /* =========================================================================
     1. Easy-Edit Configuration
     ========================================================================= */

  /**
   * Update with your direct TikTok / Lemon8 profile URLs anytime.
   */
  var CHANNEL_LINKS = {
    englishWithPoom: "https://www.lemon8-app.com/@englishwithpoom",
    animeTrivia: "https://www.tiktok.com/@kaowmaowanimez",
  };

  /**
   * GALLERY_OVERRIDES — Quick per-photo curation without digging through the full list.
   * Keyed by filename inside `assets/images/portfolio/`.
   *
   * Supported fields per photo:
   *   - hidden        (boolean) Set true to hide from the gallery (or false to unhide)
   *   - featuredOrder (number)  Lower numbers pin to the very top of the gallery (1, 2, 3...)
   *   - titleEn       (string)  Custom English title
   *   - titleTh       (string)  Custom Thai title
   *   - captionEn     (string)  Custom English caption
   *   - captionTh     (string)  Custom Thai caption
   */
  var GALLERY_OVERRIDES = {
    "young-ambassador-workshop10.jpg": {
        "featuredOrder": 1,
        "titleEn": "Young Ambassador Workshop",
        "titleTh": "เวิร์กชอปทูตเยาวชน (Young Ambassador Workshop)"
    },
    "ams-sdgs-02.jpg": {
        "featuredOrder": 2
    },
    "aims-the-most-active-2022.jpg": {
        "featuredOrder": 3
    },
    "mc-for-aa-map.jpg": {
        "featuredOrder": 4
    },
    "thailand-biennale-certificate.jpg": {
        "featuredOrder": 5
    },
    "interpreter-doi-tung-1.jpg": {
        "featuredOrder": 6
    },
    "mfu-young-ambassador-2023.jpg": {
        "featuredOrder": 7
    },
    "teaching-english-01.jpg": {
        "featuredOrder": 8
    },
    "dorm-comittee-being-an-english-mc03.jpg": {
        "featuredOrder": 9
    },
    "staff-the-1st-nsu-net-presidents-forum.jpg": {
        "featuredOrder": 10
    },
    "candidate-thai-yunnan-virtual-exchange-2022.png": {
        "featuredOrder": 11
    },
    "thai-cultural-workshop-group-photo.jpg": {
        "featuredOrder": 12
    },
    "1749980711192.jpg": {
        "featuredOrder": 13
    },
    "1749980745812.jpg": {
        "featuredOrder": 14
    },
    "1749980678905.jpg": {
        "featuredOrder": 15
    },
    "1749980701304.jpg": {
        "featuredOrder": 16
    },
    "young-ambassador-certification.jpg": {
        "hidden": true
    },
    "1700063617837.jpg": {
        "hidden": true
    },
    "1700063647345.jpg": {
        "hidden": true
    },
    "1700063650345.jpg": {
        "hidden": true
    },
    "aims-2022-participant.jpg": {
        "hidden": true
    },
    "1749980679854.jpg": {
        "hidden": true
    },
    "1749980687294.jpg": {
        "hidden": true
    },
    "1749980688010.jpg": {
        "hidden": true
    },
    "1749980693399.jpg": {
        "hidden": true
    },
    "1749980694055.jpg": {
        "hidden": true
    },
    "1749980695767.jpg": {
        "hidden": true
    },
    "1749980696513.jpg": {
        "hidden": true
    },
    "1749980704701.jpg": {
        "hidden": true
    },
    "1749980705397.jpg": {
        "hidden": true
    },
    "1749980706125.jpg": {
        "hidden": true
    },
    "1749980711863.jpg": {
        "hidden": true
    },
    "1749980712976.jpg": {
        "hidden": true
    },
    "1749980713815.jpg": {
        "hidden": true
    },
    "1749980714505.jpg": {
        "hidden": true
    },
    "1749980715244.jpg": {
        "hidden": true
    },
    "1749980716045.jpg": {
        "hidden": true
    },
    "1749980746563.jpg": {
        "hidden": true
    },
    "staff-thai-cultural-workshop-being-an-english-mc-organizer-04.jpg": {
        "hidden": true
    },
    "staff-thai-cultural-workshop-being-an-english-mc-organizer-05.jpg": {
        "hidden": true
    },
    "staff-thai-cultural-workshop-being-an-english-mc-organizer-06.jpg": {
        "hidden": true
    },
    "interpreter-doi-tung-2.jpg": {
        "hidden": true
    },
    "dorm-comittee-being-an-english-mc02.jpg": {
        "hidden": true
    },
    "staff-female-ambassador-campus-tour02.jpg": {
        "hidden": true
    },
    "staff-female-ambassador-campus-tour05.jpg": {
        "hidden": true
    },
    "staff-female-ambassador-campus-tour06.jpg": {
        "hidden": true
    },
    "staff-female-ambassador-campus-tour09.jpg": {
        "hidden": true
    },
    "staff-female-ambassador-campus-tour10.jpg": {
        "hidden": true
    },
    "staff-female-ambassador-campus-tour15.jpg": {
        "hidden": true
    },
    "staff-female-ambassador-campus-tour16.jpg": {
        "hidden": true
    },
    "staff-female-ambassador-campus-tour18.jpg": {
        "hidden": true
    },
    "young-ambassador-workshop03.jpg": {
        "hidden": true
    },
    "young-ambassador-workshop07.jpg": {
        "hidden": true
    },
    "young-ambassador-workshop08-2.jpg": {
        "hidden": true
    },
    "pick-up-international-students01.jpg": {
        "hidden": true
    },
    "pick-up-international-students02.jpg": {
        "hidden": true
    },
    "pick-up-international-students05.jpg": {
        "hidden": true
    },
    "pick-up-international-students07.jpg": {
        "hidden": true
    },
    "being-a-staff-at-signing-activity-01.jpg": {
        "hidden": true
    }
};

  /* =========================================================================
     2. Bilingual Translation Dictionary (EN / TH)
     ========================================================================= */
  var TRANSLATIONS = {
    en: {
      "page.title": "Kachapoom — Content Creator | Languages • Education • Tech",
      "a11y.skip": "Skip to main content",
      "brand.short": "Kachapoom",

      "nav.about": "About",
      "nav.experience": "Experience & Activities",
      "nav.projects": "Projects",
      "nav.services": "Services",
      "nav.gallery": "Gallery",
      "nav.contact": "Contact",

      "hero.eyebrow": "Personal Hub",
      "hero.name": "Kachapoom",
      "hero.headline": "Content Creator",
      "hero.pillars": "Languages • Education • Tech",
      "hero.hook":
        "Bridging languages, education, and technology—building meaningful stories and digital projects that outlast the moment.",
      "hero.ctaPrimary": "View My Work",
      "hero.ctaSecondary": "Get in Touch",
      "hero.statFollowers": "Combined Followers",
      "hero.statLanguages": "Multilingual Focus",
      "hero.statTeaching": "Volunteer Teaching",
      "hero.statArchive": "Curated Archive Photos",

      "cv.downloadBtn": "Save CV / Portfolio PDF",
      "cv.kicker": "CURRICULUM VITAE & PORTFOLIO SUMMARY",
      "cv.secProfile": "Profile & Academic Background",
      "cv.educationLabel": "Academic Path:",
      "cv.secSkills": "Core Skills",
      "cv.secExperience": "Channels, Experience & Activities",
      "cv.secAwards": "Selected Awards & Highlights",
      "cv.secServices": "Freelance Services & Availability",

      "about.kicker": "01 // About & Skills",
      "about.title": "About Me & Core Skills",
      "about.subtitle": "Thinking like a builder, communicating like a storyteller.",
      "about.story":
        "My academic path took two major turns: I started in English (Liberal Arts), switched to Software Engineering during the COVID-19 remote-work wave, and ultimately returned to English (Liberal Arts) when I realized the environment wasn't where I belonged. That journey taught me both how to think like a builder and how to communicate like a storyteller. To me, life is a journey toward an inevitable end—so what truly defines us is the knowledge, work, and impact we leave behind for future generations.",
      "about.path1": "English (Liberal Arts)",
      "about.path2": "Software Engineering",
      "about.path3": "English (Liberal Arts)",

      "skills.card1.title": "Languages & Communication",
      "skills.card1.item1": "English",
      "skills.card1.item2": "Thai",
      "skills.card1.item3": "Mandarin (Studying)",
      "skills.card1.item4": "Translation & Interpretation",
      "skills.card1.item5": "Public Speaking",

      "skills.card2.title": "Education & Content Creation",
      "skills.card2.item1": "Teaching & Coaching",
      "skills.card2.item2": "Educational Short-Form Video",
      "skills.card2.item3": "Scriptwriting",

      "skills.card3.title": "Technical & Creative",
      "skills.card3.item1": "Web Development",
      "skills.card3.item2": "Hardware & Electronics",
      "skills.card3.item3": "Music & Audio Production",

      "experience.kicker": "02 // Experience & Channels",
      "experience.title": "Experience, Channels & Activities",
      "experience.subtitle":
        "Building educational communities online and leading cross-cultural initiatives on campus.",

      "exp.m1.metric": "~14,500 Followers",
      "exp.m1.kind": "Content Channel",
      "exp.m1.desc":
        "Educational English content channel on Lemon8 teaching practical English through concise, engaging lessons.",

      "exp.m2.metric": "~33,000 Followers",
      "exp.m2.kind": "Edutainment Channel",
      "exp.m2.desc":
        "Anime trivia & 'Did You Know?' educational entertainment channel blending curiosity with concise storytelling.",

      "exp.m3.metric": "2× Outreach",
      "exp.m3.kind": "Education & Volunteering",
      "exp.m3.title": "Elementary School Volunteer Teaching (2x)",
      "exp.m3.desc":
        "Designed and delivered interactive English lessons and engaging classroom activities for elementary school students on two occasions.",

      "exp.m4.metric": "Youth Ambassador",
      "exp.m4.kind": "Leadership & Awards",
      "exp.m4.title": "Young Ambassador Workshop & Student Leadership",
      "exp.m4.desc":
        "Active participant in MFU Young Ambassador workshops, bilingual MC & interpreting roles, university activities, and international award programs.",

      "projects.kicker": "03 // Featured Highlights",
      "projects.title": "Featured Projects & Awards",
      "projects.subtitle":
        "Concrete leadership milestones, international awards, and educational media & web builds.",
      "proj.inspect": "Inspect Photo ↗",
      "proj.viewCert": "Certificate ↗",

      "proj.p1.title": "MFU Young Ambassador & Youth Leadership",
      "proj.p1.desc":
        "Selected and certified as a Mae Fah Luang University Young Ambassador (2023)—facilitating peer workshops, leading international campus tours, and representing MFU in cross-cultural exchanges.",
      "proj.p1.tag1": "Leadership",
      "proj.p1.tag2": "Workshop",

      "proj.p2.title": "AIMS SDGs Workshop — Most Active Participant",
      "proj.p2.desc":
        "Represented MFU at the international AIMS Virtual Workshop ('Empowering Young Change-Makers on SDGs'), pitching sustainability ideas and earning the Most Active Participant award.",
      "proj.p2.tag1": "Award",
      "proj.p2.tag2": "SDGs & Global",

      "proj.p3.title": "Bilingual MC, Official Interpreting & Thailand Biennale",
      "proj.p3.desc":
        "Hosted international events including AA-MAP Networking Space in English, provided consecutive interpretation at Doi Tung & PACCON 2023, and earned Thailand Biennale Chiang Rai certification.",
      "proj.p3.tag1": "English MC",
      "proj.p3.tag2": "Interpreting",

      "proj.p4.title": "Educational Short-Form Channels & Web Hub",
      "proj.p4.desc":
        "Scaled EnglishWithPoom (~14.5K) and รู้หรือไม่อนิเมะ (~33K) across TikTok & Lemon8 alongside 2× elementary volunteer teaching and custom static web builds on Cloudflare.",
      "proj.p4.tag1": "TikTok / Lemon8",
      "proj.p4.tag2": "Web Dev",

      "services.kicker": "04 // Freelance Services",
      "services.title": "Freelance Services",
      "services.subtitle":
        "Tailored language coaching, bilingual translation & stage hosting, and high-retention educational content.",
      "srv.cta": "Book / Inquire",

      "srv.s1.badge": "Sun–Fri • 9:00–17:00 ICT",
      "srv.s1.title": "1-on-1 English Speaking & Coaching Sessions",
      "srv.s1.desc":
        "Practical conversational fluency, pronunciation confidence, and real-world communication coaching tailored to learners' goals (available Sun–Fri, 9:00 AM – 5:00 PM ICT).",
      "srv.s1.b1": "Personalized conversation & pronunciation feedback",
      "srv.s1.b2": "Interview, presentation & everyday fluency prep",
      "srv.s1.b3": "Flexible online scheduling (Sun–Fri, 9 AM – 5 PM ICT)",

      "srv.s2.badge": "EN ↔ TH Bilingual",
      "srv.s2.title": "EN ↔ TH Translation & Bilingual MC / Interpreting",
      "srv.s2.desc":
        "Accurate English-to-Thai and Thai-to-English script/content translation, localization, and bilingual event hosting or liaison interpreting.",
      "srv.s2.b1": "Natural EN ↔ TH script, article & subtitle localization",
      "srv.s2.b2": "Bilingual stage MC for international & campus events",
      "srv.s2.b3": "Consecutive & liaison interpreting for workshops and guests",

      "srv.s3.badge": "47.5K+ Audience Proven",
      "srv.s3.title": "Educational Short-Form Content Creation",
      "srv.s3.desc":
        "High-retention educational storytelling, scriptwriting, and short-form video production for TikTok, Lemon8, and YouTube Shorts (backed by 47,500+ combined followers across channels).",
      "srv.s3.b1": "Hook-first scriptwriting & concise educational pacing",
      "srv.s3.b2": "Short-form video production for TikTok, Lemon8 & Shorts",
      "srv.s3.b3": "Brand collaborations & edutainment campaign concepts",

      "gallery.kicker": "05 // Curated Visual Archive",
      "gallery.title": "Smart Visual Gallery",
      "gallery.subtitle":
        "Curated highlights from workshops, campus leadership, awards, and cultural exchanges. Click any photo to enlarge.",

      "contact.kicker": "06 // Contact & Collabs",
      "contact.title": "Contact & Freelance Availability",
      "contact.status": "Freelancer — Available for Projects",
      "contact.headline": "Let's build something meaningful together.",
      "contact.note":
        "Open for 1-on-1 English coaching, EN ↔ TH translation & bilingual MC/interpreting, educational short-form content, and modern web projects.",
      "contact.copyBtn": "Copy Email",
      "contact.copied": "Copied!",
      "contact.copiedToast": "Email copied to clipboard: Kachapoom1155@gmail.com",
      "contact.ch1Meta": "~14,500 Followers • Lemon8",
      "contact.ch2Meta": "~33,000 Followers • Anime Trivia",
      "contact.ch3Title": "Direct Email",

      "footer.copy": "Kachapoom. Crafted for clarity, speed, and lasting impact.",
      "footer.top": "Back to top ↑",

      "chat.fabLabel": "Ask My Digital Twin",
      "chat.title": "Kachapoom • Digital Twin",
      "chat.subtitle": "AI Career & Portfolio Assistant",
      "chat.welcome":
        "Hi! I'm Kachapoom's Digital Twin. Ask me about my Liberal Arts (English) journey, content channels, workshops & awards, or freelance services!",
      "chat.placeholder": "Ask me anything about Kachapoom...",
      "chat.starter1": "Tell me about your major switch",
      "chat.starter2": "What channels do you run?",
      "chat.starter3": "What freelance services do you offer?",
      "chat.error":
        "Sorry, I couldn't reach the AI right now. Please try again or email Kachapoom1155@gmail.com.",
      "chat.retry": "Retry",
    },

    th: {
      "page.title": "คชาภูมิ (Kachapoom) — Content Creator | ภาษา • การศึกษา • เทคโนโลยี",
      "a11y.skip": "ข้ามไปยังเนื้อหาหลัก",
      "brand.short": "คชาภูมิ",

      "nav.about": "เกี่ยวกับฉัน",
      "nav.experience": "ประสบการณ์และกิจกรรม",
      "nav.projects": "ผลงานเด่น",
      "nav.services": "บริการฟรีแลนซ์",
      "nav.gallery": "แกลเลอรี",
      "nav.contact": "ติดต่อ",

      "hero.eyebrow": "พอร์ตโฟลิโอส่วนตัว",
      "hero.name": "คชาภูมิ (Kachapoom)",
      "hero.headline": "Content Creator",
      "hero.pillars": "ภาษา • การศึกษา • เทคโนโลยี",
      "hero.hook":
        "เชื่อมโยงภาษา การศึกษา และเทคโนโลยีเข้าด้วยกัน เพื่อสร้างสรรค์เรื่องราวและผลงานดิจิทัลที่มีคุณค่าส่งต่อให้คนรุ่นหลัง",
      "hero.ctaPrimary": "ดูผลงานของฉัน",
      "hero.ctaSecondary": "ติดต่องาน",
      "hero.statFollowers": "ผู้ติดตามรวมทุกช่องทาง",
      "hero.statLanguages": "ทักษะหลายภาษา",
      "hero.statTeaching": "จิตอาสาสอนโรงเรียนประถม",
      "hero.statArchive": "ภาพผลงานคัดสรร",

      "cv.downloadBtn": "ดาวน์โหลดเรซูเม่ (PDF)",
      "cv.kicker": "ประวัติย่อและสรุปพอร์ตโฟลิโอ (CV & PORTFOLIO)",
      "cv.secProfile": "ประวัติและเส้นทางการศึกษา",
      "cv.educationLabel": "เส้นทางการเรียน:",
      "cv.secSkills": "ทักษะหลัก",
      "cv.secExperience": "ช่องทาง ประสบการณ์ และกิจกรรม",
      "cv.secAwards": "รางวัลและผลงานเด่น",
      "cv.secServices": "บริการฟรีแลนซ์และเวลาที่สะดวก",

      "about.kicker": "01 // เกี่ยวกับฉันและทักษะหลัก",
      "about.title": "เรื่องราวและทักษะหลัก",
      "about.subtitle": "ผสานมุมมองของนักพัฒนากับศิลปะของนักสื่อสาร",
      "about.story":
        "เส้นทางการเรียนของผมผ่านการเปลี่ยนสายมาถึง 2 ครั้ง จากสำนักวิชาศิลปศาสตร์ สาขาวิชาภาษาอังกฤษ สู่สาขาวิศวกรรมซอฟต์แวร์ในช่วงกระแส Work from Home ยุคโควิด-19 ก่อนจะตัดสินใจกลับมาเรียนศิลปศาสตร์ (ภาษาอังกฤษ) อีกครั้งเมื่อพบว่าสภาพแวดล้อมเดิมไม่ใช่ตัวตนที่แท้จริง ประสบการณ์นี้ทำให้ผมมีทั้งมุมมองของนักพัฒนาและนักสื่อสาร สำหรับผม ชีวิตคือการเดินทางไปสู่จุดหมายปลายทางอย่างความตาย สิ่งที่มีความหมายที่สุดจึงไม่ใช่แค่จุดหมาย แต่คือผลงานและคุณค่าที่เราทิ้งไว้ให้คนรุ่นหลัง",
      "about.path1": "ศิลปศาสตร์ (ภาษาอังกฤษ)",
      "about.path2": "วิศวกรรมซอฟต์แวร์",
      "about.path3": "ศิลปศาสตร์ (ภาษาอังกฤษ)",

      "skills.card1.title": "ภาษาและการสื่อสาร",
      "skills.card1.item1": "ภาษาอังกฤษ",
      "skills.card1.item2": "ภาษาไทย",
      "skills.card1.item3": "ภาษาจีนกลาง (กำลังศึกษา)",
      "skills.card1.item4": "การแปลและงานล่าม",
      "skills.card1.item5": "การพูดในที่สาธารณะและพิธีกร",

      "skills.card2.title": "การศึกษาและการสร้างคอนเทนต์",
      "skills.card2.item1": "การสอนและโค้ชชิ่ง",
      "skills.card2.item2": "วิดีโอสั้นเพื่อการศึกษา",
      "skills.card2.item3": "การเขียนสคริปต์เล่าเรื่อง",

      "skills.card3.title": "เทคโนโลยีและความคิดสร้างสรรค์",
      "skills.card3.item1": "การพัฒนาเว็บไซต์",
      "skills.card3.item2": "ฮาร์ดแวร์และอิเล็กทรอนิกส์",
      "skills.card3.item3": "ดนตรีและการผลิตเสียง",

      "experience.kicker": "02 // ประสบการณ์ ช่องทาง และกิจกรรม",
      "experience.title": "ประสบการณ์ ช่องทาง และกิจกรรมเด่น",
      "experience.subtitle":
        "สร้างคอมมูนิตี้ความรู้บนโลกออนไลน์ ควบคู่กับบทบาทผู้นำและกิจกรรมนานาชาติในมหาวิทยาลัย",

      "exp.m1.metric": "ผู้ติดตาม ~14,500 คน",
      "exp.m1.kind": "ช่องคอนเทนต์การศึกษา",
      "exp.m1.desc":
        "ช่องให้ความรู้ภาษาอังกฤษบน Lemon8 ที่สอนการใช้งานจริงอย่างเข้าใจง่าย กระชับ และเป็นกันเอง",

      "exp.m2.metric": "ผู้ติดตาม ~33,000 คน",
      "exp.m2.kind": "ช่อง Edutainment",
      "exp.m2.desc":
        "ช่องเกร็ดความรู้และเรื่องน่ารู้จากอนิเมะ สไตล์ 'รู้หรือไม่?' ที่ผสานความบันเทิงเข้ากับการเล่าเรื่องกระชับฉับไว",

      "exp.m3.metric": "จิตอาสา 2 ครั้ง",
      "exp.m3.kind": "การศึกษาและจิตอาสา",
      "exp.m3.title": "จิตอาสาสอนภาษาอังกฤษโรงเรียนประถม (2 ครั้ง)",
      "exp.m3.desc":
        "ออกแบบแผนการสอนและจัดกิจกรรมภาษาอังกฤษแบบมีส่วนร่วมให้แก่นักเรียนระดับประถมศึกษาทั้งหมด 2 โอกาส",

      "exp.m4.metric": "ทูตเยาวชน มฟล.",
      "exp.m4.kind": "ภาวะผู้นำและรางวัล",
      "exp.m4.title": "เวิร์กชอปทูตเยาวชนและบทบาทผู้นำนักศึกษา",
      "exp.m4.desc":
        "มีส่วนร่วมอย่างต่อเนื่องในเวิร์กชอปทูตเยาวชน กิจกรรมนานาชาติของมหาวิทยาลัย บทบาทพิธีกร/ล่ามสองภาษา และโครงการรับรางวัลต่าง ๆ",

      "projects.kicker": "03 // ผลงานและรางวัลเด่น",
      "projects.title": "ผลงานเด่นและรางวัลความภาคภูมิใจ",
      "projects.subtitle":
        "ผลงานจริงจากโครงการผู้นำ รางวัลระดับนานาชาติ ช่องสื่อการศึกษา และโปรเจกต์เว็บไซต์",
      "proj.inspect": "ดูภาพขยาย ↗",
      "proj.viewCert": "ดูเกียรติบัตร ↗",

      "proj.p1.title": "ทูตเยาวชน มฟล. (MFU Young Ambassador) และภาวะผู้นำ",
      "proj.p1.desc":
        "ได้รับคัดเลือกและรับประกาศนียบัตรทูตเยาวชนมหาวิทยาลัยแม่ฟ้าหลวง (2023) ร่วมจัดเวิร์กชอป นำชมวิทยาเขต และเป็นตัวแทนแลกเปลี่ยนวัฒนธรรมนานาชาติ",
      "proj.p1.tag1": "ภาวะผู้นำ",
      "proj.p1.tag2": "เวิร์กชอป",

      "proj.p2.title": "AIMS SDGs Workshop — รางวัลผู้เข้าร่วมกิจกรรมยอดเยี่ยม",
      "proj.p2.desc":
        "ตัวแทนมหาวิทยาลัยแม่ฟ้าหลวงในเวทีนานาชาติ AIMS Student Virtual Workshop หัวข้อ SDGs นำเสนอแนวคิดความยั่งยืนพร้อมรับรางวัล Most Active Participant",
      "proj.p2.tag1": "รางวัลนานาชาติ",
      "proj.p2.tag2": "SDGs",

      "proj.p3.title": "พิธีกรสองภาษา งานล่าม และเกียรติบัตร Thailand Biennale",
      "proj.p3.desc":
        "ทำหน้าที่พิธีกรภาษาอังกฤษบนเวที AA-MAP Networking Space ปฏิบัติหน้าที่ล่าม ณ ดอยตุง และ PACCON 2023 พร้อมรับเกียรติบัตรงาน Thailand Biennale เชียงราย",
      "proj.p3.tag1": "พิธีกรภาษาอังกฤษ",
      "proj.p3.tag2": "งานล่าม",

      "proj.p4.title": "ช่องสื่อการศึกษาออนไลน์และเว็บไซต์พอร์ตโฟลิโอ",
      "proj.p4.desc":
        "ต่อยอดประสบการณ์สอนจิตอาสาสู่ช่อง EnglishWithPoom (~14.5K) และ รู้หรือไม่อนิเมะ (~33K) บน TikTok & Lemon8 พร้อมพัฒนาเว็บไซต์ส่วนตัวบน Cloudflare",
      "proj.p4.tag1": "TikTok / Lemon8",
      "proj.p4.tag2": "พัฒนาเว็บ",

      "services.kicker": "04 // บริการฟรีแลนซ์",
      "services.title": "บริการฟรีแลนซ์ที่เปิดรับ",
      "services.subtitle":
        "โค้ชชิ่งฝึกพูดภาษาอังกฤษตัวต่อตัว งานแปลและพิธีกร/ล่ามสองภาษา และผลิตคอนเทนต์วิดีโอสั้นเพื่อการศึกษา",
      "srv.cta": "สอบถามรายละเอียด",

      "srv.s1.badge": "อาทิตย์–ศุกร์ • 09:00–17:00 น.",
      "srv.s1.title": "ฝึกพูดภาษาอังกฤษตัวต่อตัว",
      "srv.s1.desc":
        "โค้ชชิ่งฝึกสนทนาภาษาอังกฤษที่ใช้ได้จริง เสริมความมั่นใจด้านการออกเสียงและการสื่อสารตามเป้าหมายของผู้เรียน (เปิดสอนวันอาทิตย์–ศุกร์ เวลา 09:00 – 17:00 น.)",
      "srv.s1.b1": "ฝึกพูดโต้ตอบและให้ฟีดแบ็กการออกเสียงแบบรายบุคคล",
      "srv.s1.b2": "เตรียมความพร้อมสัมภาษณ์งาน พรีเซนต์ และการสื่อสารในชีวิตจริง",
      "srv.s1.b3": "จัดตารางเรียนออนไลน์ยืดหยุ่น (อาทิตย์–ศุกร์ 09:00–17:00 น.)",

      "srv.s2.badge": "สองภาษา EN ↔ TH",
      "srv.s2.title": "แปลภาษาอังกฤษ-ไทย และพิธีกร/ล่ามสองภาษา",
      "srv.s2.desc":
        "รับแปลสคริปต์ บทความ และคอนเทนต์อังกฤษ–ไทย / ไทย–อังกฤษอย่างเป็นธรรมชาติ รวมถึงรับงานพิธีกรสองภาษาและล่ามประสานงานอีเวนต์",
      "srv.s2.b1": "แปลและปรับสำนวนสคริปต์ บทความ และซับไตเติล EN ↔ TH",
      "srv.s2.b2": "พิธีกรดำเนินรายการสองภาษาสำหรับงานอีเวนต์และเวทีนานาชาติ",
      "srv.s2.b3": "ล่ามแปลภาษาและประสานงานต้อนรับแขกต่างชาติในเวิร์กชอป",

      "srv.s3.badge": "ฐานผู้ติดตาม 47.5K+",
      "srv.s3.title": "สร้างคอนเทนต์วิดีโอสั้นเพื่อการศึกษา",
      "srv.s3.desc":
        "วางโครงเรื่อง เขียนสคริปต์ และผลิตวิดีโอสั้นแนวให้ความรู้ที่ดึงดูดผู้ชมจนจบคลิป สำหรับ TikTok, Lemon8 และ YouTube Shorts (การันตีด้วยฐานผู้ติดตามรวมกว่า 47,500 คน)",
      "srv.s3.b1": "เขียนสคริปต์เปิดคลิปให้หยุดนิ้ว (Hook-first) และเล่าเรื่องกระชับ",
      "srv.s3.b2": "ผลิตวิดีโอสั้นเพื่อการศึกษาสำหรับ TikTok, Lemon8 และ Shorts",
      "srv.s3.b3": "รับงานรีวิว/โปรโมตแบรนด์และวางคอนเซปต์แคมเปญแนว Edutainment",

      "gallery.kicker": "05 // คลังภาพคัดสรร",
      "gallery.title": "แกลเลอรีภาพกิจกรรมและผลงาน",
      "gallery.subtitle":
        "คัดสรรภาพเด่นจากเวิร์กชอป กิจกรรมมหาวิทยาลัย รางวัล และงานแลกเปลี่ยนวัฒนธรรม คลิกที่ภาพเพื่อขยายเต็มจอ",

      "contact.kicker": "06 // ติดต่องานและร่วมงาน",
      "contact.title": "ติดต่องานและสถานะฟรีแลนซ์",
      "contact.status": "ฟรีแลนซ์ — พร้อมรับงาน",
      "contact.headline": "มาร่วมสร้างสรรค์ผลงานที่มีคุณค่าไปด้วยกัน",
      "contact.note":
        "เปิดรับงานสอนพูดภาษาอังกฤษตัวต่อตัว แปลภาษาและพิธีกร/ล่ามสองภาษา ผลิตคอนเทนต์วิดีโอสั้นเพื่อการศึกษา และพัฒนาเว็บไซต์สมัยใหม่",
      "contact.copyBtn": "คัดลอกอีเมล",
      "contact.copied": "คัดลอกแล้ว!",
      "contact.copiedToast": "คัดลอกอีเมลแล้ว: Kachapoom1155@gmail.com",
      "contact.ch1Meta": "ผู้ติดตาม ~14,500 คน • Lemon8",
      "contact.ch2Meta": "ผู้ติดตาม ~33,000 คน • เกร็ดความรู้อนิเมะ",
      "contact.ch3Title": "ส่งอีเมลโดยตรง",

      "footer.copy": "คชาภูมิ (Kachapoom) • ออกแบบเพื่อความชัดเจน รวดเร็ว และคุณค่าที่ยั่งยืน",
      "footer.top": "กลับขึ้นด้านบน ↑",

      "chat.fabLabel": "คุยกับ Digital Twin ของผม",
      "chat.title": "คชาภูมิ • Digital Twin",
      "chat.subtitle": "ผู้ช่วย AI แนะนำตัวและผลงาน",
      "chat.welcome":
        "สวัสดีครับ! ผมคือ Digital Twin ของคชาภูมิ ถามเรื่องเส้นทางการเรียน ช่องคอนเทนต์ รางวัล หรือบริการฟรีแลนซ์ได้เลยครับ",
      "chat.placeholder": "พิมพ์คำถามเกี่ยวกับคชาภูมิได้เลย...",
      "chat.starter1": "เล่าเรื่องการย้ายคณะ 2 ครั้งหน่อย",
      "chat.starter2": "ทำช่องอะไรบ้างและมีผู้ติดตามเท่าไหร่?",
      "chat.starter3": "รับงานฟรีแลนซ์ด้านไหนบ้าง?",
      "chat.error":
        "ขออภัยครับ ระบบเชื่อมต่อ AI ไม่สำเร็จในขณะนี้ กรุณาลองอีกครั้ง หรือติดต่อที่ Kachapoom1155@gmail.com ได้เลยครับ",
      "chat.retry": "ลองอีกครั้ง",
    },
  };

  var CATEGORY_META = {
    all: { en: "All", th: "ทั้งหมด" },
    workshops: { en: "Workshops & Leadership", th: "เวิร์กชอปและผู้นำ" },
    university: { en: "University Activities", th: "กิจกรรมมหาวิทยาลัย" },
    awards: { en: "Awards & Projects", th: "รางวัลและผลงาน" },
  };

  var CATEGORY_ORDER = ["all", "workshops", "university", "awards"];

  var SERVICE_INQUIRY_META = {
    coaching: {
      enLabel: "1-on-1 English Speaking & Coaching Sessions",
      thLabel: "ฝึกพูดภาษาอังกฤษตัวต่อตัว",
      enSubject: "Inquiry: 1-on-1 English Speaking & Coaching Sessions",
      thSubject: "สอบถามบริการ: ฝึกพูดภาษาอังกฤษตัวต่อตัว",
    },
    translation: {
      enLabel: "EN ↔ TH Translation & Bilingual MC / Interpreting",
      thLabel: "แปลภาษาอังกฤษ-ไทย และพิธีกร/ล่ามสองภาษา",
      enSubject: "Inquiry: EN ↔ TH Translation / Bilingual MC & Interpreting",
      thSubject: "สอบถามบริการ: แปลภาษาอังกฤษ-ไทย และพิธีกร/ล่ามสองภาษา",
    },
    content: {
      enLabel: "Educational Short-Form Content Creation",
      thLabel: "สร้างคอนเทนต์วิดีโอสั้นเพื่อการศึกษา",
      enSubject: "Inquiry: Educational Short-Form Content Creation",
      thSubject: "สอบถามบริการ: สร้างคอนเทนต์วิดีโอสั้นเพื่อการศึกษา",
    },
  };

  /* =========================================================================
     3. Curated Gallery Manifest (125 files on disk; burst duplicates flagged)
     ========================================================================= */
  var INITIAL_VISIBLE_COUNT = 24;
  var LOAD_MORE_STEP = 24;

  var galleryItems = [
    {
        "src": "assets/images/portfolio/young-ambassador-workshop10.jpg",
        "category": "workshops",
        "titleEn": "Young Ambassador Workshop",
        "titleTh": "เวิร์กชอปทูตเยาวชน (Young Ambassador Workshop)",
        "captionEn": "Featured group moment from the Mae Fah Luang University Young Ambassador leadership workshop.",
        "captionTh": "ภาพความประทับใจจากกิจกรรมเวิร์กชอปพัฒนาศักยภาพทูตเยาวชน มหาวิทยาลัยแม่ฟ้าหลวง",
        "featured": true
    },
    {
        "src": "assets/images/portfolio/ams-sdgs-02.jpg",
        "category": "awards",
        "titleEn": "AIMS SDGs Virtual Workshop — Live Presentation",
        "titleTh": "นำเสนอแนวคิดด้าน SDGs ในเวทีนานาชาติ AIMS",
        "captionEn": "Presenting youth sustainability ideas live on Zoom during the AIMS SDGs international workshop.",
        "captionTh": "นำเสนอและแลกเปลี่ยนมุมมองเยาวชนด้านการพัฒนาที่ยั่งยืน (SDGs) ร่วมกับนักศึกษานานาชาติ"
    },
    {
        "src": "assets/images/portfolio/mc-for-aa-map.jpg",
        "category": "workshops",
        "titleEn": "English MC — AA-MAP Networking Space (On Stage)",
        "titleTh": "พิธีกรภาษาอังกฤษงาน AA-MAP Networking Space (บนเวที)",
        "captionEn": "Serving as bilingual English Master of Ceremonies for the Australia Awards / AA-MAP Networking Space.",
        "captionTh": "ทำหน้าที่พิธีกรดำเนินรายการภาษาอังกฤษในงาน AA-MAP Networking Space ร่วมกับเครือข่ายนานาชาติ"
    },
    {
        "src": "assets/images/portfolio/teaching-english-01.jpg",
        "category": "workshops",
        "titleEn": "Elementary School Volunteer English Teaching 01",
        "titleTh": "อาสาสมัครสอนภาษาอังกฤษโรงเรียนประถม 01",
        "captionEn": "Designing and leading interactive classroom English games and lessons for elementary school students.",
        "captionTh": "ออกแบบและจัดกิจกรรมสอนภาษาอังกฤษแบบมีส่วนร่วมให้แก่นักเรียนระดับประถมศึกษา"
    },
    {
        "src": "assets/images/portfolio/mfu-young-ambassador-2023.jpg",
        "category": "awards",
        "titleEn": "MFU Young Ambassador 2023 Recognition",
        "titleTh": "พิธีมอบเกียรติบัตร MFU Young Ambassador 2023",
        "captionEn": "Receiving official recognition on stage as a Mae Fah Luang University Young Ambassador (2023).",
        "captionTh": "รับมอบเกียรติบัตรเชิดชูเกียรติในฐานะทูตเยาวชนมหาวิทยาลัยแม่ฟ้าหลวง ประจำปี 2023"
    },
    {
        "src": "assets/images/portfolio/thailand-biennale-certificate.jpg",
        "category": "awards",
        "titleEn": "Thailand Biennale Chiang Rai Certificate",
        "titleTh": "พิธีรับเกียรติบัตรโครงการ Thailand Biennale เชียงราย",
        "captionEn": "Receiving official certification for contributing to Thailand Biennale in Chiang Rai.",
        "captionTh": "รับมอบเกียรติบัตรจากการมีส่วนร่วมสนับสนุนงานศิลปกรรมร่วมสมัยนานาชาติ Thailand Biennale เชียงราย"
    },
    {
        "src": "assets/images/portfolio/aims-the-most-active-2022.jpg",
        "category": "awards",
        "titleEn": "AIMS 2022 — Most Active Participant Award",
        "titleTh": "รางวัลผู้เข้าร่วมกิจกรรมยอดเยี่ยม AIMS 2022",
        "captionEn": "Honored as Most Active Participant in the AIMS Student Virtual Workshop on Sustainable Development Goals.",
        "captionTh": "ได้รับคัดเลือกเป็นผู้เข้าร่วมกิจกรรมยอดเยี่ยม (Most Active Participant) ในโครงการ AIMS SDGs 2022"
    },
    {
        "src": "assets/images/portfolio/interpreter-doi-tung-1.jpg",
        "category": "workshops",
        "titleEn": "Official Roundtable Interpreter — Doi Tung 01",
        "titleTh": "ล่ามแปลภาษาในการประชุม ณ ดอยตุง 01",
        "captionEn": "Providing Thai–English consecutive interpretation during an official roundtable conference at Doi Tung.",
        "captionTh": "ปฏิบัติหน้าที่ล่ามแปลภาษาไทย–อังกฤษในการประชุมหารืออย่างเป็นทางการ ณ ดอยตุง"
    },
    {
        "src": "assets/images/portfolio/candidate-thai-yunnan-virtual-exchange-2022.png",
        "category": "awards",
        "titleEn": "Chiang Rai – Yunnan Youth Virtual Exchange (Selected)",
        "titleTh": "ผู้ได้รับคัดเลือกโครงการแลกเปลี่ยนเยาวชน เชียงราย–ยูนนาน 2022",
        "captionEn": "Selected among top candidates for the Chiang Rai – Yunnan Sister Cities Youth Virtual Exchange 2022.",
        "captionTh": "รายชื่อผู้ได้รับคัดเลือกเข้าร่วมโครงการแลกเปลี่ยนเยาวชนบ้านพี่เมืองน้อง เชียงราย–ยูนนาน ปี 2022"
    },
    {
        "src": "assets/images/portfolio/staff-the-1st-nsu-net-presidents-forum.jpg",
        "category": "workshops",
        "titleEn": "1st NSU-Net Presidents' Forum — Event Staff",
        "titleTh": "ทีมงานประชุมอธิการบดีเครือข่ายมหาวิทยาลัย NSU-Net ครั้งที่ 1",
        "captionEn": "Supporting operations at The 1st NSU-Net Presidents' Forum ('Sustainable Networking for a Better Future Together').",
        "captionTh": "ร่วมปฏิบัติหน้าที่ทีมงานในงานประชุมอธิการบดีเครือข่ายมหาวิทยาลัยภาคเหนือตอนบน NSU-Net ครั้งที่ 1"
    },
    {
        "src": "assets/images/portfolio/young-ambassador-certification.jpg",
        "category": "awards",
        "titleEn": "Young Ambassador Certification Ceremony",
        "titleTh": "พิธีรับประกาศนียบัตรทูตเยาวชน",
        "captionEn": "Awarded the MFU Young Ambassador certificate for leadership and university representation.",
        "captionTh": "รับมอบประกาศนียบัตรทูตเยาวชน มหาวิทยาลัยแม่ฟ้าหลวง จากการมีส่วนร่วมด้านผู้นำและกิจกรรมนักศึกษา",
        "hidden": true
    },
    {
        "src": "assets/images/portfolio/thai-cultural-workshop-group-photo.jpg",
        "category": "workshops",
        "titleEn": "Thai Cultural Workshop — Full Group Photo",
        "titleTh": "ภาพหมู่ผู้เข้าร่วมงาน Thai Cultural Workshop",
        "captionEn": "Full cohort group portrait celebrating the completion of the Thai Cultural Workshop.",
        "captionTh": "ภาพถ่ายรวมผู้เข้าร่วมและทีมงานหลังจบกิจกรรมเวิร์กชอปวัฒนธรรมไทย"
    },
    {
        "src": "assets/images/portfolio/1749980711192.jpg",
        "category": "university",
        "titleEn": "Singha Park Chiang Rai Excursion 01",
        "titleTh": "นำเที่ยวสิงห์ปาร์ค เชียงราย 01",
        "captionEn": "Group photo in front of the Singha Park sign and yellow flower fields.",
        "captionTh": "ถ่ายภาพหมู่หน้าป้ายสิงห์ปาร์ค เชียงราย ท่ามกลางทุ่งดอกไม้สีเหลือง"
    },
    {
        "src": "assets/images/portfolio/1749980745812.jpg",
        "category": "university",
        "titleEn": "Wat Rong Khun (White Temple) Visit 01",
        "titleTh": "เยี่ยมชมความงดงามวัดร่องขุ่น 01",
        "captionEn": "Walking alongside international students admiring the intricate white spires of Wat Rong Khun.",
        "captionTh": "นำนักศึกษาต่างชาติชมความวิจิตรงดงามของพระอุโบสถสีขาว วัดร่องขุ่น"
    },
    {
        "src": "assets/images/portfolio/1749980678905.jpg",
        "category": "university",
        "titleEn": "Baan Dam Museum Cultural Tour 01",
        "titleTh": "นำชมพิพิธภัณฑ์บ้านดำ เชียงราย 01",
        "captionEn": "Group photo in front of the iconic dark Lanna pavilion at Baan Dam Museum (Black House) with international students.",
        "captionTh": "ถ่ายภาพหมู่หน้าหอศิลป์สถาปัตยกรรมล้านนา พิพิธภัณฑ์บ้านดำ ร่วมกับนักศึกษาต่างชาติ"
    },
    {
        "src": "assets/images/portfolio/1749980701304.jpg",
        "category": "university",
        "titleEn": "Introducing Northern Thai Khao Soi",
        "titleTh": "แนะนำเมนูข้าวซอย อาหารพื้นเมืองล้านนา",
        "captionEn": "Presenting bowls of Northern Thai Khao Soi alongside fellow MFU student staff.",
        "captionTh": "แนะนำและเสิร์ฟเมนูข้าวซอยเอกลักษณ์อาหารเหนือร่วมกับเพื่อนทีมสตาฟฟ์ มฟล."
    },
    {
        "src": "assets/images/portfolio/aims-2022-participant.jpg",
        "category": "awards",
        "titleEn": "AIMS 2022 Virtual Workshop Certificate",
        "titleTh": "เกียรติบัตรผู้เข้าร่วม AIMS Virtual Workshop 2022",
        "captionEn": "Certificate of Participation from Mae Fah Luang University for 'Empowering Young Change-Makers on SDGs'.",
        "captionTh": "เกียรติบัตรการเข้าร่วมโครงการนานาชาติ AIMS Student Virtual Workshop หัวข้อ SDGs",
        "hidden": true
    },
    {
        "src": "assets/images/portfolio/ams-sdgs-05.png",
        "category": "awards",
        "titleEn": "AIMS SDGs Workshop — MFU Recognition Slide",
        "titleTh": "ประกาศเกียรติคุณจากมหาวิทยาลัยแม่ฟ้าหลวง เวที AIMS SDGs",
        "captionEn": "Official Mae Fah Luang University virtual recognition ceremony closing the AIMS SDGs workshop.",
        "captionTh": "พิธีปิดและประกาศเกียรติบัตรออนไลน์ในโครงการ AIMS Student Virtual Workshop"
    },
    {
        "src": "assets/images/portfolio/being-a-liaison-for-paccon-2023.jpg",
        "category": "workshops",
        "titleEn": "Liaison Officer — PACCON 2023 Conference",
        "titleTh": "เจ้าหน้าที่ประสานงานนานาชาติ (Liaison) งาน PACCON 2023",
        "captionEn": "Serving as liaison officer assisting distinguished international guests at PACCON 2023.",
        "captionTh": "ดูแลและประสานงานต้อนรับแขกผู้ทรงคุณวุฒินานาชาติในงานประชุมวิชาการ PACCON 2023"
    },
    {
        "src": "assets/images/portfolio/being-a-staff-at-signing-activity-01.jpg",
        "category": "university",
        "titleEn": "University MOU Signing Ceremony Staff 01",
        "titleTh": "สตาฟฟ์พิธีลงนามความร่วมมือทางวิชาการ 01",
        "captionEn": "Assisting executive protocol at an official university MOU signing ceremony with university leadership.",
        "captionTh": "ปฏิบัติหน้าที่ต้อนรับและดูแลความเรียบร้อยในพิธีลงนามความร่วมมือร่วมกับคณะผู้บริหารมหาวิทยาลัย",
        "hidden": true
    },
    {
        "src": "assets/images/portfolio/being-a-staff-at-signing-activity-02-with-the-president-and-vice-president.jpg",
        "category": "university",
        "titleEn": "University MOU Signing Ceremony Staff ",
        "titleTh": "สตาฟฟ์พิธีลงนามความร่วมมือทางวิชาการ ",
        "captionEn": "Assisting executive protocol at an official university MOU signing ceremony with university leadership.",
        "captionTh": "ปฏิบัติหน้าที่ต้อนรับและดูแลความเรียบร้อยในพิธีลงนามความร่วมมือร่วมกับคณะผู้บริหารมหาวิทยาลัย"
    },
    {
        "src": "assets/images/portfolio/being-a-thai-eng-buddy.jpg",
        "category": "university",
        "titleEn": "Thai–English Student Buddy Program",
        "titleTh": "โครงการบัดดี้แลกเปลี่ยนภาษา ไทย–อังกฤษ",
        "captionEn": "Mentoring and befriending international students through the campus Thai–English Buddy program.",
        "captionTh": "เป็นบัดดี้ช่วยเหลือนักศึกษาต่างชาติในการปรับตัวและแลกเปลี่ยนภาษาในรั้วมหาวิทยาลัย"
    },
    {
        "src": "assets/images/portfolio/being-a-thai-eng-mc-for-an-international-students-activities.jpg",
        "category": "workshops",
        "titleEn": "Bilingual Thai–English MC — International Student Event",
        "titleTh": "พิธีกรสองภาษา ไทย–อังกฤษ กิจกรรมนักศึกษานานาชาติ",
        "captionEn": "Emceeing in both Thai and English to bridge local and international university students.",
        "captionTh": "ทำหน้าที่พิธีกรสองภาษา ไทย–อังกฤษ เชื่อมโยงบรรยากาศระหว่างนักศึกษาไทยและต่างชาติ"
    },
    {
        "src": "assets/images/portfolio/being-a-volunteer01.jpg",
        "category": "university",
        "titleEn": "Campus Activity Volunteer",
        "titleTh": "อาสาสมัครกิจกรรมมหาวิทยาลัย",
        "captionEn": "Volunteering behind the scenes to support student community events on campus.",
        "captionTh": "ร่วมเป็นอาสาสมัครสนับสนุนการจัดกิจกรรมเพื่อสังคมและนักศึกษาภายในมหาวิทยาลัย"
    },
    {
        "src": "assets/images/portfolio/being-an-english-mc-for-aa-map.jpg",
        "category": "workshops",
        "titleEn": "English MC — AA-MAP Networking Space (Networking Space Group)",
        "titleTh": "พิธีกรภาษาอังกฤษงาน AA-MAP Networking Space (ภาพรวมกิจกรรม)",
        "captionEn": "Serving as bilingual English Master of Ceremonies for the Australia Awards / AA-MAP Networking Space.",
        "captionTh": "ทำหน้าที่พิธีกรดำเนินรายการภาษาอังกฤษในงาน AA-MAP Networking Space ร่วมกับเครือข่ายนานาชาติ"
    },
    {
        "src": "assets/images/portfolio/chiangrai-discovery-2024.jpg",
        "category": "university",
        "titleEn": "Chiang Rai Discovery Cultural Tour 2024",
        "titleTh": "สตาฟฟ์นำเที่ยววัฒนธรรม Chiang Rai Discovery 2024",
        "captionEn": "Guiding international exchange students through Chiang Rai landmarks and cultural sites.",
        "captionTh": "นำคณะนักศึกษาแลกเปลี่ยนนานาชาติท่องเที่ยวเรียนรู้วัฒนธรรมในจังหวัดเชียงราย"
    },
    {
        "src": "assets/images/portfolio/dorm-comittee-being-an-english-mc01.jpg",
        "category": "workshops",
        "titleEn": "Dormitory Committee — English MC 01",
        "titleTh": "พิธีกรภาษาอังกฤษ คณะกรรมการหอพัก 01",
        "captionEn": "Hosting evening university dormitory activities as English Master of Ceremonies.",
        "captionTh": "ดำเนินรายการภาคภาษาอังกฤษในกิจกรรมนักศึกษาหอพักของมหาวิทยาลัย"
    },
    {
        "src": "assets/images/portfolio/dorm-comittee-being-an-english-mc02.jpg",
        "category": "workshops",
        "titleEn": "Dormitory Committee — English MC 02",
        "titleTh": "พิธีกรภาษาอังกฤษ คณะกรรมการหอพัก 02",
        "captionEn": "Hosting evening university dormitory activities as English Master of Ceremonies.",
        "captionTh": "ดำเนินรายการภาคภาษาอังกฤษในกิจกรรมนักศึกษาหอพักของมหาวิทยาลัย",
        "hidden": true
    },
    {
        "src": "assets/images/portfolio/dorm-comittee-being-an-english-mc03.jpg",
        "category": "workshops",
        "titleEn": "Dormitory Committee — English MC 03",
        "titleTh": "พิธีกรภาษาอังกฤษ คณะกรรมการหอพัก 03",
        "captionEn": "Hosting evening university dormitory activities as English Master of Ceremonies.",
        "captionTh": "ดำเนินรายการภาคภาษาอังกฤษในกิจกรรมนักศึกษาหอพักของมหาวิทยาลัย"
    },
    {
        "src": "assets/images/portfolio/dorm-commitee-ceritifcate.jpg",
        "category": "awards",
        "titleEn": "Dormitory Committee Certificate",
        "titleTh": "เกียรติบัตรคณะกรรมการหอพักนักศึกษา",
        "captionEn": "Recognized for service and student community leadership as part of the university Dormitory Committee.",
        "captionTh": "เกียรติบัตรการปฏิบัติหน้าที่คณะกรรมการหอพักและดูแลกิจกรรมนักศึกษาในมหาวิทยาลัย"
    },
    {
        "src": "assets/images/portfolio/interpreter-doi-tung-2.jpg",
        "category": "workshops",
        "titleEn": "Official Roundtable Interpreter — Doi Tung 02",
        "titleTh": "ล่ามแปลภาษาในการประชุม ณ ดอยตุง 02",
        "captionEn": "Providing Thai–English consecutive interpretation during an official roundtable conference at Doi Tung.",
        "captionTh": "ปฏิบัติหน้าที่ล่ามแปลภาษาไทย–อังกฤษในการประชุมหารืออย่างเป็นทางการ ณ ดอยตุง",
        "hidden": true
    },
    {
        "src": "assets/images/portfolio/pick-up-international-students01.jpg",
        "category": "university",
        "titleEn": "International Students Airport Pick-Up 01",
        "titleTh": "ทีมต้อนรับนักศึกษาต่างชาติที่สนามบิน 01",
        "captionEn": "Welcoming arriving international exchange students and helping them settle in at MFU.",
        "captionTh": "รับส่งและอำนวยความสะดวกแก่นักศึกษาแลกเปลี่ยนนานาชาติที่เดินทางมาศึกษาต่อ",
        "hidden": true
    },
    {
        "src": "assets/images/portfolio/pick-up-international-students02.jpg",
        "category": "university",
        "titleEn": "International Students Airport Pick-Up 02",
        "titleTh": "ทีมต้อนรับนักศึกษาต่างชาติที่สนามบิน 02",
        "captionEn": "Welcoming arriving international exchange students and helping them settle in at MFU.",
        "captionTh": "รับส่งและอำนวยความสะดวกแก่นักศึกษาแลกเปลี่ยนนานาชาติที่เดินทางมาศึกษาต่อ",
        "hidden": true
    },
    {
        "src": "assets/images/portfolio/pick-up-international-students03.jpg",
        "category": "university",
        "titleEn": "International Students Airport Pick-Up 03",
        "titleTh": "ทีมต้อนรับนักศึกษาต่างชาติที่สนามบิน 03",
        "captionEn": "Welcoming arriving international exchange students and helping them settle in at MFU.",
        "captionTh": "รับส่งและอำนวยความสะดวกแก่นักศึกษาแลกเปลี่ยนนานาชาติที่เดินทางมาศึกษาต่อ"
    },
    {
        "src": "assets/images/portfolio/pick-up-international-students04.jpg",
        "category": "university",
        "titleEn": "International Students Airport Pick-Up 04",
        "titleTh": "ทีมต้อนรับนักศึกษาต่างชาติที่สนามบิน 04",
        "captionEn": "Welcoming arriving international exchange students and helping them settle in at MFU.",
        "captionTh": "รับส่งและอำนวยความสะดวกแก่นักศึกษาแลกเปลี่ยนนานาชาติที่เดินทางมาศึกษาต่อ"
    },
    {
        "src": "assets/images/portfolio/pick-up-international-students05.jpg",
        "category": "university",
        "titleEn": "International Students Airport Pick-Up 05",
        "titleTh": "ทีมต้อนรับนักศึกษาต่างชาติที่สนามบิน 05",
        "captionEn": "Welcoming arriving international exchange students and helping them settle in at MFU.",
        "captionTh": "รับส่งและอำนวยความสะดวกแก่นักศึกษาแลกเปลี่ยนนานาชาติที่เดินทางมาศึกษาต่อ",
        "hidden": true
    },
    {
        "src": "assets/images/portfolio/pick-up-international-students06.jpg",
        "category": "university",
        "titleEn": "International Students Airport Pick-Up 06",
        "titleTh": "ทีมต้อนรับนักศึกษาต่างชาติที่สนามบิน 06",
        "captionEn": "Welcoming arriving international exchange students and helping them settle in at MFU.",
        "captionTh": "รับส่งและอำนวยความสะดวกแก่นักศึกษาแลกเปลี่ยนนานาชาติที่เดินทางมาศึกษาต่อ"
    },
    {
        "src": "assets/images/portfolio/pick-up-international-students07.jpg",
        "category": "university",
        "titleEn": "International Students Airport Pick-Up 07",
        "titleTh": "ทีมต้อนรับนักศึกษาต่างชาติที่สนามบิน 07",
        "captionEn": "Welcoming arriving international exchange students and helping them settle in at MFU.",
        "captionTh": "รับส่งและอำนวยความสะดวกแก่นักศึกษาแลกเปลี่ยนนานาชาติที่เดินทางมาศึกษาต่อ",
        "hidden": true
    },
    {
        "src": "assets/images/portfolio/pick-up-taiwanese-students01.jpg",
        "category": "university",
        "titleEn": "Taiwanese Exchange Students Host Staff 01",
        "titleTh": "สตาฟฟ์ต้อนรับและดูแลนักศึกษาแลกเปลี่ยนจากไต้หวัน 01",
        "captionEn": "Welcoming and hosting visiting Taiwanese university students during their exchange in Chiang Rai.",
        "captionTh": "ให้การต้อนรับและดูแลคณะนักศึกษาแลกเปลี่ยนจากไต้หวันตลอดระยะเวลาโครงการ"
    },
    {
        "src": "assets/images/portfolio/pick-up-taiwanese-students02.jpg",
        "category": "university",
        "titleEn": "Taiwanese Exchange Students Host Staff 02",
        "titleTh": "สตาฟฟ์ต้อนรับและดูแลนักศึกษาแลกเปลี่ยนจากไต้หวัน 02",
        "captionEn": "Welcoming and hosting visiting Taiwanese university students during their exchange in Chiang Rai.",
        "captionTh": "ให้การต้อนรับและดูแลคณะนักศึกษาแลกเปลี่ยนจากไต้หวันตลอดระยะเวลาโครงการ"
    },
    {
        "src": "assets/images/portfolio/pick-up-taiwanese-students03.jpg",
        "category": "university",
        "titleEn": "Taiwanese Exchange Students Host Staff 03",
        "titleTh": "สตาฟฟ์ต้อนรับและดูแลนักศึกษาแลกเปลี่ยนจากไต้หวัน 03",
        "captionEn": "Welcoming and hosting visiting Taiwanese university students during their exchange in Chiang Rai.",
        "captionTh": "ให้การต้อนรับและดูแลคณะนักศึกษาแลกเปลี่ยนจากไต้หวันตลอดระยะเวลาโครงการ"
    },
    {
        "src": "assets/images/portfolio/pick-up-taiwanese-students04.jpg",
        "category": "university",
        "titleEn": "Taiwanese Exchange Students Host Staff 04",
        "titleTh": "สตาฟฟ์ต้อนรับและดูแลนักศึกษาแลกเปลี่ยนจากไต้หวัน 04",
        "captionEn": "Welcoming and hosting visiting Taiwanese university students during their exchange in Chiang Rai.",
        "captionTh": "ให้การต้อนรับและดูแลคณะนักศึกษาแลกเปลี่ยนจากไต้หวันตลอดระยะเวลาโครงการ"
    },
    {
        "src": "assets/images/portfolio/staff-chiangrai-discovery-2025-01.jpg",
        "category": "university",
        "titleEn": "Chiang Rai Discovery Cultural Tour 2025 01",
        "titleTh": "สตาฟฟ์นำเที่ยววัฒนธรรม Chiang Rai Discovery 2025 01",
        "captionEn": "Guiding international exchange students through Chiang Rai landmarks and cultural sites.",
        "captionTh": "นำคณะนักศึกษาแลกเปลี่ยนนานาชาติท่องเที่ยวเรียนรู้วัฒนธรรมในจังหวัดเชียงราย"
    },
    {
        "src": "assets/images/portfolio/staff-chiangrai-discovery-international-students-being-a-tour-guide-chiang-rai-tour-01.jpg",
        "category": "university",
        "titleEn": "Chiang Rai Discovery Cultural Tour 01",
        "titleTh": "สตาฟฟ์นำเที่ยววัฒนธรรม Chiang Rai Discovery 01",
        "captionEn": "Guiding international exchange students through Chiang Rai landmarks and cultural sites.",
        "captionTh": "นำคณะนักศึกษาแลกเปลี่ยนนานาชาติท่องเที่ยวเรียนรู้วัฒนธรรมในจังหวัดเชียงราย"
    },
    {
        "src": "assets/images/portfolio/staff-chiangrai-discovery-international-students-being-a-tour-guide-chiang-rai-tour-02.jpg",
        "category": "university",
        "titleEn": "Chiang Rai Discovery Cultural Tour 02",
        "titleTh": "สตาฟฟ์นำเที่ยววัฒนธรรม Chiang Rai Discovery 02",
        "captionEn": "Guiding international exchange students through Chiang Rai landmarks and cultural sites.",
        "captionTh": "นำคณะนักศึกษาแลกเปลี่ยนนานาชาติท่องเที่ยวเรียนรู้วัฒนธรรมในจังหวัดเชียงราย"
    },
    {
        "src": "assets/images/portfolio/staff-chiangrai-tour-2024-01.jpg",
        "category": "university",
        "titleEn": "Chiang Rai Discovery Cultural Tour 2024 01",
        "titleTh": "สตาฟฟ์นำเที่ยววัฒนธรรม Chiang Rai Discovery 2024 01",
        "captionEn": "Guiding international exchange students through Chiang Rai landmarks and cultural sites.",
        "captionTh": "นำคณะนักศึกษาแลกเปลี่ยนนานาชาติท่องเที่ยวเรียนรู้วัฒนธรรมในจังหวัดเชียงราย"
    },
    {
        "src": "assets/images/portfolio/staff-christmas-2023.jpg",
        "category": "university",
        "titleEn": "Campus Christmas Celebration Staff 2023",
        "titleTh": "สตาฟฟ์จัดงานคริสต์มาสนานาชาติ 2023",
        "captionEn": "Organizing festive cross-cultural Christmas activities for university students.",
        "captionTh": "ร่วมจัดกิจกรรมเฉลิมฉลองเทศกาลคริสต์มาสสร้างสีสันแก่นักศึกษาไทยและต่างชาติ"
    },
    {
        "src": "assets/images/portfolio/staff-female-ambassador-campus-tour01.jpg",
        "category": "university",
        "titleEn": "Ambassador Campus Tour Staff 01",
        "titleTh": "สตาฟฟ์นำชมวิทยาเขต โครงการทูตเยาวชน 01",
        "captionEn": "Coordinating campus tour stops and hosting ambassadors around Mae Fah Luang University.",
        "captionTh": "ดูแลและนำชมจุดสำคัญรอบมหาวิทยาลัยแม่ฟ้าหลวงในกิจกรรมทูตเยาวชน"
    },
    {
        "src": "assets/images/portfolio/staff-female-ambassador-campus-tour02.jpg",
        "category": "university",
        "titleEn": "Ambassador Campus Tour Staff 02",
        "titleTh": "สตาฟฟ์นำชมวิทยาเขต โครงการทูตเยาวชน 02",
        "captionEn": "Coordinating campus tour stops and hosting ambassadors around Mae Fah Luang University.",
        "captionTh": "ดูแลและนำชมจุดสำคัญรอบมหาวิทยาลัยแม่ฟ้าหลวงในกิจกรรมทูตเยาวชน",
        "hidden": true
    },
    {
        "src": "assets/images/portfolio/staff-female-ambassador-campus-tour03.jpg",
        "category": "university",
        "titleEn": "Ambassador Campus Tour Staff 03",
        "titleTh": "สตาฟฟ์นำชมวิทยาเขต โครงการทูตเยาวชน 03",
        "captionEn": "Coordinating campus tour stops and hosting ambassadors around Mae Fah Luang University.",
        "captionTh": "ดูแลและนำชมจุดสำคัญรอบมหาวิทยาลัยแม่ฟ้าหลวงในกิจกรรมทูตเยาวชน"
    },
    {
        "src": "assets/images/portfolio/staff-female-ambassador-campus-tour04.jpg",
        "category": "university",
        "titleEn": "Ambassador Campus Tour Staff 04",
        "titleTh": "สตาฟฟ์นำชมวิทยาเขต โครงการทูตเยาวชน 04",
        "captionEn": "Coordinating campus tour stops and hosting ambassadors around Mae Fah Luang University.",
        "captionTh": "ดูแลและนำชมจุดสำคัญรอบมหาวิทยาลัยแม่ฟ้าหลวงในกิจกรรมทูตเยาวชน"
    },
    {
        "src": "assets/images/portfolio/staff-female-ambassador-campus-tour05.jpg",
        "category": "university",
        "titleEn": "Ambassador Campus Tour Staff 05",
        "titleTh": "สตาฟฟ์นำชมวิทยาเขต โครงการทูตเยาวชน 05",
        "captionEn": "Coordinating campus tour stops and hosting ambassadors around Mae Fah Luang University.",
        "captionTh": "ดูแลและนำชมจุดสำคัญรอบมหาวิทยาลัยแม่ฟ้าหลวงในกิจกรรมทูตเยาวชน",
        "hidden": true
    },
    {
        "src": "assets/images/portfolio/staff-female-ambassador-campus-tour06.jpg",
        "category": "university",
        "titleEn": "Ambassador Campus Tour Staff 06",
        "titleTh": "สตาฟฟ์นำชมวิทยาเขต โครงการทูตเยาวชน 06",
        "captionEn": "Coordinating campus tour stops and hosting ambassadors around Mae Fah Luang University.",
        "captionTh": "ดูแลและนำชมจุดสำคัญรอบมหาวิทยาลัยแม่ฟ้าหลวงในกิจกรรมทูตเยาวชน",
        "hidden": true
    },
    {
        "src": "assets/images/portfolio/staff-female-ambassador-campus-tour07.jpg",
        "category": "university",
        "titleEn": "Ambassador Campus Tour Staff 07",
        "titleTh": "สตาฟฟ์นำชมวิทยาเขต โครงการทูตเยาวชน 07",
        "captionEn": "Coordinating campus tour stops and hosting ambassadors around Mae Fah Luang University.",
        "captionTh": "ดูแลและนำชมจุดสำคัญรอบมหาวิทยาลัยแม่ฟ้าหลวงในกิจกรรมทูตเยาวชน"
    },
    {
        "src": "assets/images/portfolio/staff-female-ambassador-campus-tour08.jpg",
        "category": "university",
        "titleEn": "Ambassador Campus Tour Staff 08",
        "titleTh": "สตาฟฟ์นำชมวิทยาเขต โครงการทูตเยาวชน 08",
        "captionEn": "Coordinating campus tour stops and hosting ambassadors around Mae Fah Luang University.",
        "captionTh": "ดูแลและนำชมจุดสำคัญรอบมหาวิทยาลัยแม่ฟ้าหลวงในกิจกรรมทูตเยาวชน"
    },
    {
        "src": "assets/images/portfolio/staff-female-ambassador-campus-tour09.jpg",
        "category": "university",
        "titleEn": "Ambassador Campus Tour Staff 09",
        "titleTh": "สตาฟฟ์นำชมวิทยาเขต โครงการทูตเยาวชน 09",
        "captionEn": "Coordinating campus tour stops and hosting ambassadors around Mae Fah Luang University.",
        "captionTh": "ดูแลและนำชมจุดสำคัญรอบมหาวิทยาลัยแม่ฟ้าหลวงในกิจกรรมทูตเยาวชน",
        "hidden": true
    },
    {
        "src": "assets/images/portfolio/staff-female-ambassador-campus-tour10.jpg",
        "category": "university",
        "titleEn": "Ambassador Campus Tour Staff 10",
        "titleTh": "สตาฟฟ์นำชมวิทยาเขต โครงการทูตเยาวชน 10",
        "captionEn": "Coordinating campus tour stops and hosting ambassadors around Mae Fah Luang University.",
        "captionTh": "ดูแลและนำชมจุดสำคัญรอบมหาวิทยาลัยแม่ฟ้าหลวงในกิจกรรมทูตเยาวชน",
        "hidden": true
    },
    {
        "src": "assets/images/portfolio/staff-female-ambassador-campus-tour11.jpg",
        "category": "university",
        "titleEn": "Ambassador Campus Tour Staff 11",
        "titleTh": "สตาฟฟ์นำชมวิทยาเขต โครงการทูตเยาวชน 11",
        "captionEn": "Coordinating campus tour stops and hosting ambassadors around Mae Fah Luang University.",
        "captionTh": "ดูแลและนำชมจุดสำคัญรอบมหาวิทยาลัยแม่ฟ้าหลวงในกิจกรรมทูตเยาวชน"
    },
    {
        "src": "assets/images/portfolio/staff-female-ambassador-campus-tour12.jpg",
        "category": "university",
        "titleEn": "Ambassador Campus Tour Staff 12",
        "titleTh": "สตาฟฟ์นำชมวิทยาเขต โครงการทูตเยาวชน 12",
        "captionEn": "Coordinating campus tour stops and hosting ambassadors around Mae Fah Luang University.",
        "captionTh": "ดูแลและนำชมจุดสำคัญรอบมหาวิทยาลัยแม่ฟ้าหลวงในกิจกรรมทูตเยาวชน"
    },
    {
        "src": "assets/images/portfolio/staff-female-ambassador-campus-tour14.jpg",
        "category": "university",
        "titleEn": "Ambassador Campus Tour Staff 14",
        "titleTh": "สตาฟฟ์นำชมวิทยาเขต โครงการทูตเยาวชน 14",
        "captionEn": "Coordinating campus tour stops and hosting ambassadors around Mae Fah Luang University.",
        "captionTh": "ดูแลและนำชมจุดสำคัญรอบมหาวิทยาลัยแม่ฟ้าหลวงในกิจกรรมทูตเยาวชน"
    },
    {
        "src": "assets/images/portfolio/staff-female-ambassador-campus-tour15.jpg",
        "category": "university",
        "titleEn": "Ambassador Campus Tour Staff 15",
        "titleTh": "สตาฟฟ์นำชมวิทยาเขต โครงการทูตเยาวชน 15",
        "captionEn": "Coordinating campus tour stops and hosting ambassadors around Mae Fah Luang University.",
        "captionTh": "ดูแลและนำชมจุดสำคัญรอบมหาวิทยาลัยแม่ฟ้าหลวงในกิจกรรมทูตเยาวชน",
        "hidden": true
    },
    {
        "src": "assets/images/portfolio/staff-female-ambassador-campus-tour16.jpg",
        "category": "university",
        "titleEn": "Ambassador Campus Tour Staff 16",
        "titleTh": "สตาฟฟ์นำชมวิทยาเขต โครงการทูตเยาวชน 16",
        "captionEn": "Coordinating campus tour stops and hosting ambassadors around Mae Fah Luang University.",
        "captionTh": "ดูแลและนำชมจุดสำคัญรอบมหาวิทยาลัยแม่ฟ้าหลวงในกิจกรรมทูตเยาวชน",
        "hidden": true
    },
    {
        "src": "assets/images/portfolio/staff-female-ambassador-campus-tour17.jpg",
        "category": "university",
        "titleEn": "Ambassador Campus Tour Staff 17",
        "titleTh": "สตาฟฟ์นำชมวิทยาเขต โครงการทูตเยาวชน 17",
        "captionEn": "Coordinating campus tour stops and hosting ambassadors around Mae Fah Luang University.",
        "captionTh": "ดูแลและนำชมจุดสำคัญรอบมหาวิทยาลัยแม่ฟ้าหลวงในกิจกรรมทูตเยาวชน"
    },
    {
        "src": "assets/images/portfolio/staff-female-ambassador-campus-tour18.jpg",
        "category": "university",
        "titleEn": "Ambassador Campus Tour Staff 18",
        "titleTh": "สตาฟฟ์นำชมวิทยาเขต โครงการทูตเยาวชน 18",
        "captionEn": "Coordinating campus tour stops and hosting ambassadors around Mae Fah Luang University.",
        "captionTh": "ดูแลและนำชมจุดสำคัญรอบมหาวิทยาลัยแม่ฟ้าหลวงในกิจกรรมทูตเยาวชน",
        "hidden": true
    },
    {
        "src": "assets/images/portfolio/staff-female-ambassador-campus-tour19.jpg",
        "category": "university",
        "titleEn": "Ambassador Campus Tour Staff 19",
        "titleTh": "สตาฟฟ์นำชมวิทยาเขต โครงการทูตเยาวชน 19",
        "captionEn": "Coordinating campus tour stops and hosting ambassadors around Mae Fah Luang University.",
        "captionTh": "ดูแลและนำชมจุดสำคัญรอบมหาวิทยาลัยแม่ฟ้าหลวงในกิจกรรมทูตเยาวชน"
    },
    {
        "src": "assets/images/portfolio/staff-food-exchange-01.jpg",
        "category": "university",
        "titleEn": "International Cultural Food Exchange Staff",
        "titleTh": "สตาฟฟ์กิจกรรมแลกเปลี่ยนวัฒนธรรมอาหารนานาชาติ",
        "captionEn": "Supporting student food booths celebrating culinary traditions from around the world.",
        "captionTh": "สนับสนุนกิจกรรมแลกเปลี่ยนวัฒนธรรมผ่านเมนูอาหารจากหลากหลายประเทศ"
    },
    {
        "src": "assets/images/portfolio/staff-holloween-both-2023.jpg",
        "category": "university",
        "titleEn": "Halloween Activity Booth Staff 2023",
        "titleTh": "สตาฟฟ์บูธกิจกรรมฮาโลวีน 2023",
        "captionEn": "Running an interactive themed booth during the university Halloween festival.",
        "captionTh": "ดูแลและจัดกิจกรรมประจำบูธในงานเทศกาลฮาโลวีนของมหาวิทยาลัย"
    },
    {
        "src": "assets/images/portfolio/staff-human-trafficing-being-an-eng-interpreter01.jpg",
        "category": "workshops",
        "titleEn": "Anti-Human Trafficking Session — English Interpreter 01",
        "titleTh": "ล่ามภาษาอังกฤษโครงการอบรมต่อต้านการค้ามนุษย์ 01",
        "captionEn": "Supporting cross-language communication as English interpreter during an awareness seminar.",
        "captionTh": "ปฏิบัติหน้าที่ล่ามแปลภาษาอังกฤษเพื่อสนับสนุนการสื่อสารในกิจกรรมอบรมและเสวนา"
    },
    {
        "src": "assets/images/portfolio/staff-human-trafficing-being-an-eng-interpreter02-2.jpg",
        "category": "workshops",
        "titleEn": "Anti-Human Trafficking Session — English Interpreter 02 (Alt)",
        "titleTh": "ล่ามภาษาอังกฤษโครงการอบรมต่อต้านการค้ามนุษย์ 02 (มุมเพิ่มเติม)",
        "captionEn": "Supporting cross-language communication as English interpreter during an awareness seminar.",
        "captionTh": "ปฏิบัติหน้าที่ล่ามแปลภาษาอังกฤษเพื่อสนับสนุนการสื่อสารในกิจกรรมอบรมและเสวนา"
    },
    {
        "src": "assets/images/portfolio/staff-human-trafficing-being-an-eng-interpreter02.jpg",
        "category": "workshops",
        "titleEn": "Anti-Human Trafficking Session — English Interpreter 02",
        "titleTh": "ล่ามภาษาอังกฤษโครงการอบรมต่อต้านการค้ามนุษย์ 02",
        "captionEn": "Supporting cross-language communication as English interpreter during an awareness seminar.",
        "captionTh": "ปฏิบัติหน้าที่ล่ามแปลภาษาอังกฤษเพื่อสนับสนุนการสื่อสารในกิจกรรมอบรมและเสวนา"
    },
    {
        "src": "assets/images/portfolio/staff-international-students-mahidol-being-a-tour-guide.jpg",
        "category": "university",
        "titleEn": "Mahidol International Students Visit — Campus Tour Guide",
        "titleTh": "ต้อนรับนักศึกษานานาชาติ ม.มหิดล — ผู้นำชมวิทยาเขต",
        "captionEn": "Hosting visiting international students from Mahidol University as tour guide and interpreter.",
        "captionTh": "ต้อนรับคณะนักศึกษานานาชาติจากมหาวิทยาลัยมหิดลในฐานะผู้นำชมและล่ามแปลภาษา"
    },
    {
        "src": "assets/images/portfolio/staff-international-students-mahidol-being-an-interpreter01.jpg",
        "category": "workshops",
        "titleEn": "Mahidol International Students Visit — Interpreter 01",
        "titleTh": "ต้อนรับนักศึกษานานาชาติ ม.มหิดล — ล่ามแปลภาษา 01",
        "captionEn": "Hosting visiting international students from Mahidol University as tour guide and interpreter.",
        "captionTh": "ต้อนรับคณะนักศึกษานานาชาติจากมหาวิทยาลัยมหิดลในฐานะผู้นำชมและล่ามแปลภาษา"
    },
    {
        "src": "assets/images/portfolio/staff-international-students-mahidol-being-an-interpreter02.jpg",
        "category": "workshops",
        "titleEn": "Mahidol International Students Visit — Interpreter 02",
        "titleTh": "ต้อนรับนักศึกษานานาชาติ ม.มหิดล — ล่ามแปลภาษา 02",
        "captionEn": "Hosting visiting international students from Mahidol University as tour guide and interpreter.",
        "captionTh": "ต้อนรับคณะนักศึกษานานาชาติจากมหาวิทยาลัยมหิดลในฐานะผู้นำชมและล่ามแปลภาษา"
    },
    {
        "src": "assets/images/portfolio/staff-members-international-students-mahidol.jpg",
        "category": "university",
        "titleEn": "Mahidol International Students Visit — Staff Team",
        "titleTh": "ต้อนรับนักศึกษานานาชาติ ม.มหิดล — ทีมสตาฟฟ์ต้อนรับ",
        "captionEn": "Hosting visiting international students from Mahidol University as tour guide and interpreter.",
        "captionTh": "ต้อนรับคณะนักศึกษานานาชาติจากมหาวิทยาลัยมหิดลในฐานะผู้นำชมและล่ามแปลภาษา"
    },
    {
        "src": "assets/images/portfolio/staff-orientation-international-students-being-a-tour-guide-campus-tour.jpg",
        "category": "university",
        "titleEn": "International Student Orientation — Campus Tour Guide",
        "titleTh": "ผู้นำชมวิทยาเขต งานปฐมนิเทศนักศึกษาต่างชาติ",
        "captionEn": "Leading orientation campus tours to introduce new international students to university life.",
        "captionTh": "นำชมสถานที่สำคัญและแนะนำการใช้ชีวิตในมหาวิทยาลัยแก่นักศึกษาต่างชาติรุ่นใหม่"
    },
    {
        "src": "assets/images/portfolio/staff-taiwanese-students-being-a-staff-taking-care-of-them.jpg",
        "category": "university",
        "titleEn": "Taiwanese Exchange Students Host Staff",
        "titleTh": "สตาฟฟ์ต้อนรับและดูแลนักศึกษาแลกเปลี่ยนจากไต้หวัน",
        "captionEn": "Welcoming and hosting visiting Taiwanese university students during their exchange in Chiang Rai.",
        "captionTh": "ให้การต้อนรับและดูแลคณะนักศึกษาแลกเปลี่ยนจากไต้หวันตลอดระยะเวลาโครงการ"
    },
    {
        "src": "assets/images/portfolio/staff-thai-cultural-workshop-being-an-english-mc-organizer-01.jpg",
        "category": "workshops",
        "titleEn": "Thai Cultural Workshop — English MC & Organizer 01",
        "titleTh": "พิธีกรภาษาอังกฤษและผู้จัดเวิร์กชอปวัฒนธรรมไทย 01",
        "captionEn": "Organizing and hosting the Thai Cultural Workshop in English for international participants.",
        "captionTh": "รับหน้าที่พิธีกรภาษาอังกฤษและทีมผู้จัดกิจกรรมเวิร์กชอปแลกเปลี่ยนวัฒนธรรมไทย"
    },
    {
        "src": "assets/images/portfolio/staff-thai-cultural-workshop-being-an-english-mc-organizer-02.jpg",
        "category": "workshops",
        "titleEn": "Thai Cultural Workshop — English MC & Organizer 02",
        "titleTh": "พิธีกรภาษาอังกฤษและผู้จัดเวิร์กชอปวัฒนธรรมไทย 02",
        "captionEn": "Organizing and hosting the Thai Cultural Workshop in English for international participants.",
        "captionTh": "รับหน้าที่พิธีกรภาษาอังกฤษและทีมผู้จัดกิจกรรมเวิร์กชอปแลกเปลี่ยนวัฒนธรรมไทย"
    },
    {
        "src": "assets/images/portfolio/staff-thai-cultural-workshop-being-an-english-mc-organizer-03.jpg",
        "category": "workshops",
        "titleEn": "Thai Cultural Workshop — English MC & Organizer 03",
        "titleTh": "พิธีกรภาษาอังกฤษและผู้จัดเวิร์กชอปวัฒนธรรมไทย 03",
        "captionEn": "Organizing and hosting the Thai Cultural Workshop in English for international participants.",
        "captionTh": "รับหน้าที่พิธีกรภาษาอังกฤษและทีมผู้จัดกิจกรรมเวิร์กชอปแลกเปลี่ยนวัฒนธรรมไทย"
    },
    {
        "src": "assets/images/portfolio/staff-thai-cultural-workshop-being-an-english-mc-organizer-04.jpg",
        "category": "workshops",
        "titleEn": "Thai Cultural Workshop — English MC & Organizer 04",
        "titleTh": "พิธีกรภาษาอังกฤษและผู้จัดเวิร์กชอปวัฒนธรรมไทย 04",
        "captionEn": "Organizing and hosting the Thai Cultural Workshop in English for international participants.",
        "captionTh": "รับหน้าที่พิธีกรภาษาอังกฤษและทีมผู้จัดกิจกรรมเวิร์กชอปแลกเปลี่ยนวัฒนธรรมไทย",
        "hidden": true
    },
    {
        "src": "assets/images/portfolio/staff-thai-cultural-workshop-being-an-english-mc-organizer-05.jpg",
        "category": "workshops",
        "titleEn": "Thai Cultural Workshop — English MC & Organizer 05",
        "titleTh": "พิธีกรภาษาอังกฤษและผู้จัดเวิร์กชอปวัฒนธรรมไทย 05",
        "captionEn": "Organizing and hosting the Thai Cultural Workshop in English for international participants.",
        "captionTh": "รับหน้าที่พิธีกรภาษาอังกฤษและทีมผู้จัดกิจกรรมเวิร์กชอปแลกเปลี่ยนวัฒนธรรมไทย",
        "hidden": true
    },
    {
        "src": "assets/images/portfolio/staff-thai-cultural-workshop-being-an-english-mc-organizer-06.jpg",
        "category": "workshops",
        "titleEn": "Thai Cultural Workshop — English MC & Organizer 06",
        "titleTh": "พิธีกรภาษาอังกฤษและผู้จัดเวิร์กชอปวัฒนธรรมไทย 06",
        "captionEn": "Organizing and hosting the Thai Cultural Workshop in English for international participants.",
        "captionTh": "รับหน้าที่พิธีกรภาษาอังกฤษและทีมผู้จัดกิจกรรมเวิร์กชอปแลกเปลี่ยนวัฒนธรรมไทย",
        "hidden": true
    },
    {
        "src": "assets/images/portfolio/staff-thai-cultural-workshop-tag.jpg",
        "category": "workshops",
        "titleEn": "Thai Cultural Workshop — Organizer Badge",
        "titleTh": "บัตรสตาฟฟ์ผู้จัดงาน Thai Cultural Workshop",
        "captionEn": "Official organizer pass from the university Thai Cultural Workshop.",
        "captionTh": "บัตรประจำตัวทีมงานผู้จัดกิจกรรม Thai Cultural Workshop"
    },
    {
        "src": "assets/images/portfolio/staff-thai-lanna-02.jpg",
        "category": "university",
        "titleEn": "Thai Lanna Cultural Showcase Staff 02",
        "titleTh": "สตาฟฟ์กิจกรรมสืบสานวัฒนธรรมล้านนา 02",
        "captionEn": "Representing Northern Thai Lanna heritage during a campus cultural showcase.",
        "captionTh": "ร่วมจัดแสดงและเผยแพร่อัตลักษณ์วัฒนธรรมไทยล้านนาในกิจกรรมมหาวิทยาลัย"
    },
    {
        "src": "assets/images/portfolio/staff-thai-lanna.webp",
        "category": "university",
        "titleEn": "Thai Lanna Cultural Showcase Staff",
        "titleTh": "สตาฟฟ์กิจกรรมสืบสานวัฒนธรรมล้านนา",
        "captionEn": "Representing Northern Thai Lanna heritage during a campus cultural showcase.",
        "captionTh": "ร่วมจัดแสดงและเผยแพร่อัตลักษณ์วัฒนธรรมไทยล้านนาในกิจกรรมมหาวิทยาลัย"
    },
    {
        "src": "assets/images/portfolio/teaching-english-02.jpg",
        "category": "workshops",
        "titleEn": "Elementary School Volunteer English Teaching 02",
        "titleTh": "อาสาสมัครสอนภาษาอังกฤษโรงเรียนประถม 02",
        "captionEn": "Designing and leading interactive classroom English games and lessons for elementary school students.",
        "captionTh": "ออกแบบและจัดกิจกรรมสอนภาษาอังกฤษแบบมีส่วนร่วมให้แก่นักเรียนระดับประถมศึกษา"
    },
    {
        "src": "assets/images/portfolio/thai-cultural-workshop-surroudning.jpg",
        "category": "workshops",
        "titleEn": "Thai Cultural Workshop — Venue & Atmosphere",
        "titleTh": "บรรยากาศภายในงาน Thai Cultural Workshop",
        "captionEn": "Behind-the-scenes setup and cultural activity stations prepared for international guests.",
        "captionTh": "บรรยากาศการจัดเตรียมสถานที่และฐานกิจกรรมวัฒนธรรมไทยสำหรับผู้เข้าร่วมนานาชาติ"
    },
    {
        "src": "assets/images/portfolio/young-ambassador-workshop01.jpg",
        "category": "workshops",
        "titleEn": "Young Ambassador Workshop 01",
        "titleTh": "เวิร์กชอปทูตเยาวชน 01",
        "captionEn": "Collaborative leadership training and communication exercises during the Young Ambassador Workshop.",
        "captionTh": "กิจกรรมกลุ่มและการฝึกทักษะภาวะผู้นำและการสื่อสารในเวิร์กชอปทูตเยาวชน"
    },
    {
        "src": "assets/images/portfolio/young-ambassador-workshop02.jpg",
        "category": "workshops",
        "titleEn": "Young Ambassador Workshop 02",
        "titleTh": "เวิร์กชอปทูตเยาวชน 02",
        "captionEn": "Collaborative leadership training and communication exercises during the Young Ambassador Workshop.",
        "captionTh": "กิจกรรมกลุ่มและการฝึกทักษะภาวะผู้นำและการสื่อสารในเวิร์กชอปทูตเยาวชน"
    },
    {
        "src": "assets/images/portfolio/young-ambassador-workshop03.jpg",
        "category": "workshops",
        "titleEn": "Young Ambassador Workshop 03",
        "titleTh": "เวิร์กชอปทูตเยาวชน 03",
        "captionEn": "Collaborative leadership training and communication exercises during the Young Ambassador Workshop.",
        "captionTh": "กิจกรรมกลุ่มและการฝึกทักษะภาวะผู้นำและการสื่อสารในเวิร์กชอปทูตเยาวชน",
        "hidden": true
    },
    {
        "src": "assets/images/portfolio/young-ambassador-workshop04.jpg",
        "category": "workshops",
        "titleEn": "Young Ambassador Workshop 04",
        "titleTh": "เวิร์กชอปทูตเยาวชน 04",
        "captionEn": "Collaborative leadership training and communication exercises during the Young Ambassador Workshop.",
        "captionTh": "กิจกรรมกลุ่มและการฝึกทักษะภาวะผู้นำและการสื่อสารในเวิร์กชอปทูตเยาวชน"
    },
    {
        "src": "assets/images/portfolio/young-ambassador-workshop05.jpg",
        "category": "workshops",
        "titleEn": "Young Ambassador Workshop 05",
        "titleTh": "เวิร์กชอปทูตเยาวชน 05",
        "captionEn": "Collaborative leadership training and communication exercises during the Young Ambassador Workshop.",
        "captionTh": "กิจกรรมกลุ่มและการฝึกทักษะภาวะผู้นำและการสื่อสารในเวิร์กชอปทูตเยาวชน"
    },
    {
        "src": "assets/images/portfolio/young-ambassador-workshop06.jpg",
        "category": "workshops",
        "titleEn": "Young Ambassador Workshop 06",
        "titleTh": "เวิร์กชอปทูตเยาวชน 06",
        "captionEn": "Collaborative leadership training and communication exercises during the Young Ambassador Workshop.",
        "captionTh": "กิจกรรมกลุ่มและการฝึกทักษะภาวะผู้นำและการสื่อสารในเวิร์กชอปทูตเยาวชน"
    },
    {
        "src": "assets/images/portfolio/young-ambassador-workshop07.jpg",
        "category": "workshops",
        "titleEn": "Young Ambassador Workshop 07",
        "titleTh": "เวิร์กชอปทูตเยาวชน 07",
        "captionEn": "Collaborative leadership training and communication exercises during the Young Ambassador Workshop.",
        "captionTh": "กิจกรรมกลุ่มและการฝึกทักษะภาวะผู้นำและการสื่อสารในเวิร์กชอปทูตเยาวชน",
        "hidden": true
    },
    {
        "src": "assets/images/portfolio/young-ambassador-workshop08-2.jpg",
        "category": "workshops",
        "titleEn": "Young Ambassador Workshop 08 (Alt)",
        "titleTh": "เวิร์กชอปทูตเยาวชน 08 (มุมเพิ่มเติม)",
        "captionEn": "Collaborative leadership training and communication exercises during the Young Ambassador Workshop.",
        "captionTh": "กิจกรรมกลุ่มและการฝึกทักษะภาวะผู้นำและการสื่อสารในเวิร์กชอปทูตเยาวชน",
        "hidden": true
    },
    {
        "src": "assets/images/portfolio/young-ambassador-workshop08.jpg",
        "category": "workshops",
        "titleEn": "Young Ambassador Workshop 08",
        "titleTh": "เวิร์กชอปทูตเยาวชน 08",
        "captionEn": "Collaborative leadership training and communication exercises during the Young Ambassador Workshop.",
        "captionTh": "กิจกรรมกลุ่มและการฝึกทักษะภาวะผู้นำและการสื่อสารในเวิร์กชอปทูตเยาวชน"
    },
    {
        "src": "assets/images/portfolio/young-ambassador-workshop09.jpg",
        "category": "workshops",
        "titleEn": "Young Ambassador Workshop 09",
        "titleTh": "เวิร์กชอปทูตเยาวชน 09",
        "captionEn": "Collaborative leadership training and communication exercises during the Young Ambassador Workshop.",
        "captionTh": "กิจกรรมกลุ่มและการฝึกทักษะภาวะผู้นำและการสื่อสารในเวิร์กชอปทูตเยาวชน"
    },
    {
        "src": "assets/images/portfolio/1700063617837.jpg",
        "category": "university",
        "titleEn": "International Students Cafe Meetup",
        "titleTh": "พบปะต้อนรับนักศึกษาต่างชาติที่คาเฟ่",
        "captionEn": "Hosting international exchange students over a casual welcome meetup in Chiang Rai.",
        "captionTh": "ต้อนรับและพูดคุยแลกเปลี่ยนวัฒนธรรมกับนักศึกษาต่างชาติในบรรยากาศเป็นกันเองที่เชียงราย",
        "hidden": true
    },
    {
        "src": "assets/images/portfolio/1700063647345.jpg",
        "category": "university",
        "titleEn": "Chiang Rai Airport Arrival Welcome 01",
        "titleTh": "ต้อนรับนักศึกษาต่างชาติ ณ สนามบินเชียงราย 01",
        "captionEn": "Greeting arriving international exchange students with a welcome sign at Chiang Rai International Airport.",
        "captionTh": "ถือป้ายต้อนรับนักศึกษาแลกเปลี่ยนนานาชาติที่เดินทางมาถึงท่าอากาศยานแม่ฟ้าหลวง เชียงราย",
        "hidden": true
    },
    {
        "src": "assets/images/portfolio/1700063650345.jpg",
        "category": "university",
        "titleEn": "Chiang Rai Airport Arrival Welcome 02",
        "titleTh": "ต้อนรับนักศึกษาต่างชาติ ณ สนามบินเชียงราย 02",
        "captionEn": "Group photo with newly arrived international students and MFU student hosts at the airport.",
        "captionTh": "ถ่ายภาพร่วมกับกลุ่มนักศึกษาแลกเปลี่ยนนานาชาติและทีมสตาฟฟ์ต้อนรับที่สนามบิน",
        "hidden": true
    },
    {
        "src": "assets/images/portfolio/1749980679854.jpg",
        "category": "university",
        "titleEn": "Baan Dam Museum Cultural Tour 02",
        "titleTh": "นำชมพิพิธภัณฑ์บ้านดำ เชียงราย 02",
        "captionEn": "Guiding exchange students through Chiang Rai's Baan Dam Museum as MFU cultural tour staff.",
        "captionTh": "ปฏิบัติหน้าที่สตาฟฟ์นำชมและแลกเปลี่ยนเรื่องราวศิลปะล้านนา ณ พิพิธภัณฑ์บ้านดำ",
        "hidden": true
    },
    {
        "src": "assets/images/portfolio/1749980686129.jpg",
        "category": "university",
        "titleEn": "Baan Dam Museum — Main Hall Guide 01",
        "titleTh": "นำชมโถงจัดแสดงหลัก พิพิธภัณฑ์บ้านดำ 01",
        "captionEn": "Leading international students inside the grand wooden exhibition hall of Baan Dam Museum.",
        "captionTh": "นำนักศึกษาต่างชาติชมงานศิลปะและประติมากรรมภายในวิหารไม้หลัก พิพิธภัณฑ์บ้านดำ"
    },
    {
        "src": "assets/images/portfolio/1749980687294.jpg",
        "category": "university",
        "titleEn": "Baan Dam Museum — Main Hall Guide 02",
        "titleTh": "นำชมโถงจัดแสดงหลัก พิพิธภัณฑ์บ้านดำ 02",
        "captionEn": "Sharing Northern Thai art history and cultural stories inside Baan Dam Museum.",
        "captionTh": "บรรยายและดูแลคณะนักศึกษาต่างชาติระหว่างเยี่ยมชมโถงจัดแสดง พิพิธภัณฑ์บ้านดำ",
        "hidden": true
    },
    {
        "src": "assets/images/portfolio/1749980688010.jpg",
        "category": "university",
        "titleEn": "Baan Dam Museum — Main Hall Guide 03",
        "titleTh": "นำชมโถงจัดแสดงหลัก พิพิธภัณฑ์บ้านดำ 03",
        "captionEn": "MFU student tour staff escorting international guests through the museum gallery.",
        "captionTh": "ทีมสตาฟฟ์นักศึกษามหาวิทยาลัยแม่ฟ้าหลวงดูแลคณะนักศึกษาแลกเปลี่ยนภายในพิพิธภัณฑ์",
        "hidden": true
    },
    {
        "src": "assets/images/portfolio/1749980693399.jpg",
        "category": "university",
        "titleEn": "Chiang Rai Cultural Dining Meetup 01",
        "titleTh": "รับประทานอาหารพื้นเมืองเชียงรายร่วมกัน 01",
        "captionEn": "Celebrating Northern Thai cuisine together with exchange students and MFU red-vest staff.",
        "captionTh": "ถ่ายภาพหมู่กับนักศึกษาต่างชาติและทีมสตาฟฟ์เสื้อกั๊กแดงระหว่างมื้ออาหารพื้นเมืองเชียงราย",
        "hidden": true
    },
    {
        "src": "assets/images/portfolio/1749980694055.jpg",
        "category": "university",
        "titleEn": "Chiang Rai Cultural Dining Meetup 02",
        "titleTh": "รับประทานอาหารพื้นเมืองเชียงรายร่วมกัน 02",
        "captionEn": "Cross-cultural lunch gathering during the Chiang Rai Discovery student trip.",
        "captionTh": "บรรยากาศความประทับใจมื้อกลางวันในทริปเรียนรู้วัฒนธรรมเชียงราย",
        "hidden": true
    },
    {
        "src": "assets/images/portfolio/1749980695107.jpg",
        "category": "university",
        "titleEn": "Chiang Rai Cultural Dining Meetup 03",
        "titleTh": "รับประทานอาหารพื้นเมืองเชียงรายร่วมกัน 03",
        "captionEn": "Sharing smiles and local dishes with international peers.",
        "captionTh": "แลกเปลี่ยนวัฒนธรรมการกินและรอยยิ้มร่วมกับเพื่อนนักศึกษาต่างชาติ"
    },
    {
        "src": "assets/images/portfolio/1749980695767.jpg",
        "category": "university",
        "titleEn": "Chiang Rai Cultural Dining Meetup 04",
        "titleTh": "รับประทานอาหารพื้นเมืองเชียงรายร่วมกัน 04",
        "captionEn": "Group snapshot with MFU student hosts and international visitors.",
        "captionTh": "ภาพความทรงจำร่วมกับคณะนักศึกษาต่างชาติและทีมงานดูแล",
        "hidden": true
    },
    {
        "src": "assets/images/portfolio/1749980696513.jpg",
        "category": "university",
        "titleEn": "Chiang Rai Cultural Dining Meetup 05",
        "titleTh": "รับประทานอาหารพื้นเมืองเชียงรายร่วมกัน 05",
        "captionEn": "Wrapping up lunch before continuing the Chiang Rai cultural itinerary.",
        "captionTh": "ปิดท้ายมื้ออาหารพื้นเมืองก่อนออกเดินทางไปยังสถานที่ท่องเที่ยวเชิงวัฒนธรรมถัดไป",
        "hidden": true
    },
    {
        "src": "assets/images/portfolio/1749980702950.jpg",
        "category": "university",
        "titleEn": "Chiang Rai Tea Tasting Experience 01",
        "titleTh": "กิจกรรมชิมชาและเรียนรู้วัฒนธรรมชาเชียงราย 01",
        "captionEn": "Hosting international students around a scenic wooden tasting table in Chiang Rai.",
        "captionTh": "ต้อนรับนักศึกษาต่างชาติร่วมชิมชาท้องถิ่นท่ามกลางบรรยากาศธรรมชาติเชียงราย"
    },
    {
        "src": "assets/images/portfolio/1749980704019.jpg",
        "category": "university",
        "titleEn": "Garden Cafe Cultural Exchange",
        "titleTh": "แลกเปลี่ยนวัฒนธรรม ณ คาเฟ่กลางสวน",
        "captionEn": "Relaxed outdoor group conversation with international students and MFU staff.",
        "captionTh": "พูดคุยแลกเปลี่ยนมุมมองกับนักศึกษาต่างชาติในบรรยากาศกลางแจ้งร่มรื่น"
    },
    {
        "src": "assets/images/portfolio/1749980704701.jpg",
        "category": "university",
        "titleEn": "Chiang Rai Tea Tasting Experience 02",
        "titleTh": "กิจกรรมชิมชาและเรียนรู้วัฒนธรรมชาเชียงราย 02",
        "captionEn": "Raising tea cups together during the Chiang Rai tea plantation cafe visit.",
        "captionTh": "ยกแก้วชาเชียร์ร่วมกันระหว่างทริปเยี่ยมชมไร่ชาและคาเฟ่เชียงราย",
        "hidden": true
    },
    {
        "src": "assets/images/portfolio/1749980705397.jpg",
        "category": "university",
        "titleEn": "Chiang Rai Tea Tasting Experience 03",
        "titleTh": "กิจกรรมชิมชาและเรียนรู้วัฒนธรรมชาเชียงราย 03",
        "captionEn": "Sampling signature Chiang Rai teas with exchange students.",
        "captionTh": "ลิ้มรสชาขึ้นชื่อของจังหวัดเชียงรายร่วมกับคณะนักศึกษาแลกเปลี่ยน",
        "hidden": true
    },
    {
        "src": "assets/images/portfolio/1749980706125.jpg",
        "category": "university",
        "titleEn": "Chiang Rai Tea Tasting Experience 04",
        "titleTh": "กิจกรรมชิมชาและเรียนรู้วัฒนธรรมชาเชียงราย 04",
        "captionEn": "Group moment at the tea tasting counter in Chiang Rai.",
        "captionTh": "ภาพหมู่เป็นที่ระลึก ณ โต๊ะชิมชาเชียงราย",
        "hidden": true
    },
    {
        "src": "assets/images/portfolio/1749980711863.jpg",
        "category": "university",
        "titleEn": "Singha Park Chiang Rai Excursion 02",
        "titleTh": "นำเที่ยวสิงห์ปาร์ค เชียงราย 02",
        "captionEn": "Exchange students and MFU hosts enjoying the open hills of Singha Park.",
        "captionTh": "บรรยากาศความสนุกสนานของนักศึกษาแลกเปลี่ยนและทีมสตาฟฟ์ที่สิงห์ปาร์ค",
        "hidden": true
    },
    {
        "src": "assets/images/portfolio/1749980712976.jpg",
        "category": "university",
        "titleEn": "Singha Park Chiang Rai Excursion 03",
        "titleTh": "นำเที่ยวสิงห์ปาร์ค เชียงราย 03",
        "captionEn": "Capturing team spirit during the Chiang Rai cultural sightseeing day.",
        "captionTh": "เก็บภาพความประทับใจร่วมกันในวันทัศนศึกษาจังหวัดเชียงราย",
        "hidden": true
    },
    {
        "src": "assets/images/portfolio/1749980713815.jpg",
        "category": "university",
        "titleEn": "Singha Park Chiang Rai Excursion 04",
        "titleTh": "นำเที่ยวสิงห์ปาร์ค เชียงราย 04",
        "captionEn": "Group celebration at Singha Park with international student friends.",
        "captionTh": "ถ่ายภาพหมู่ร่วมกับเพื่อนนักศึกษาต่างชาติ ณ สิงห์ปาร์ค เชียงราย",
        "hidden": true
    },
    {
        "src": "assets/images/portfolio/1749980714505.jpg",
        "category": "university",
        "titleEn": "Singha Park Chiang Rai Excursion 05",
        "titleTh": "นำเที่ยวสิงห์ปาร์ค เชียงราย 05",
        "captionEn": "All smiles with the Chiang Rai Discovery tour group at Singha Park.",
        "captionTh": "รอยยิ้มของคณะทริป Chiang Rai Discovery ณ สิงห์ปาร์ค",
        "hidden": true
    },
    {
        "src": "assets/images/portfolio/1749980715244.jpg",
        "category": "university",
        "titleEn": "Singha Park Farm Tour Tram 01",
        "titleTh": "นั่งรถรางชมธรรมชาติ สิงห์ปาร์ค 01",
        "captionEn": "Riding the open-air tour tram across Singha Park with international students.",
        "captionTh": "นั่งรถรางชมวิวทิวทัศน์รอบไร่สิงห์ปาร์คร่วมกับกลุ่มนักศึกษาต่างชาติ",
        "hidden": true
    },
    {
        "src": "assets/images/portfolio/1749980716045.jpg",
        "category": "university",
        "titleEn": "Singha Park Farm Tour Tram 02",
        "titleTh": "นั่งรถรางชมธรรมชาติ สิงห์ปาร์ค 02",
        "captionEn": "Guiding students along the scenic farm tram loop.",
        "captionTh": "ดูแลและแนะนำจุดชมวิวต่าง ๆ ระหว่างนั่งรถรางชมสวน",
        "hidden": true
    },
    {
        "src": "assets/images/portfolio/1749980716747.jpg",
        "category": "university",
        "titleEn": "Singha Park Farm Tour Tram 03",
        "titleTh": "นั่งรถรางชมธรรมชาติ สิงห์ปาร์ค 03",
        "captionEn": "On-board group selfie during the Singha Park farm tour.",
        "captionTh": "เซลฟี่หมู่บนรถรางนำเที่ยวสิงห์ปาร์ค เชียงราย"
    },
    {
        "src": "assets/images/portfolio/1749980721796.jpg",
        "category": "university",
        "titleEn": "Wat Rong Khun (White Temple) Briefing",
        "titleTh": "นำชมและบรรยายหน้าวัดร่องขุ่น เชียงราย",
        "captionEn": "Introducing the architectural symbolism of Wat Rong Khun before entering the temple grounds.",
        "captionTh": "บรรยายประวัติและสถาปัตยกรรมวัดร่องขุ่นให้นักศึกษาต่างชาติก่อนเข้าชม"
    },
    {
        "src": "assets/images/portfolio/1749980734650.jpg",
        "category": "university",
        "titleEn": "Wat Rong Khun — Group Orientation",
        "titleTh": "แนะนำเส้นทางเข้าชมวัดร่องขุ่น",
        "captionEn": "Coordinating the international student tour group at Wat Rong Khun.",
        "captionTh": "ดูแลและประสานงานคณะนักศึกษาต่างชาติบริเวณหน้าวัดร่องขุ่น"
    },
    {
        "src": "assets/images/portfolio/1749980746563.jpg",
        "category": "university",
        "titleEn": "Wat Rong Khun (White Temple) Visit 02",
        "titleTh": "เยี่ยมชมความงดงามวัดร่องขุ่น 02",
        "captionEn": "Sharing Thai contemporary art insights at Chiang Rai's iconic White Temple.",
        "captionTh": "แลกเปลี่ยนมุมมองศิลปะร่วมสมัยไทย ณ วัดร่องขุ่น แลนด์มาร์กสำคัญของเชียงราย",
        "hidden": true
    },
    {
        "src": "assets/images/portfolio/1749980793128.jpg",
        "category": "university",
        "titleEn": "Chiang Rai Nature & Campus Walk",
        "titleTh": "เดินชมธรรมชาติและวัฒนธรรมเชียงราย",
        "captionEn": "Escorting international students along a scenic tree-lined trail in Chiang Rai.",
        "captionTh": "เดินนำคณะนักศึกษาต่างชาติชมเส้นทางธรรมชาติอันร่มรื่นในจังหวัดเชียงราย"
    }
];

  /* =========================================================================
     Shared State & Helpers
     ========================================================================= */
  var currentLang = "en";
  var selectedServiceKey = null;

  function t(key) {
    var dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
    return dict[key] || TRANSLATIONS.en[key] || key;
  }

  function getFilename(src) {
    if (!src) return "";
    var parts = src.split("/");
    return parts[parts.length - 1];
  }

  /**
   * Merges base galleryItems with GALLERY_OVERRIDES so hiding, pinning
   * (featuredOrder), or customizing EN/TH titles/captions takes one edit.
   */
  function buildResolvedGalleryItems() {
    return galleryItems
      .map(function (item, originalIdx) {
        var filename = getFilename(item.src);
        var override = GALLERY_OVERRIDES[filename] || null;
        var merged = {
          src: item.src,
          category: item.category,
          titleEn: (override && override.titleEn) || item.titleEn,
          titleTh: (override && override.titleTh) || item.titleTh,
          captionEn: (override && override.captionEn) || item.captionEn,
          captionTh: (override && override.captionTh) || item.captionTh,
          featured: Boolean(item.featured),
          hidden:
            override && typeof override.hidden === "boolean"
              ? override.hidden
              : Boolean(item.hidden),
          featuredOrder:
            override && typeof override.featuredOrder === "number"
              ? override.featuredOrder
              : Infinity,
          _originalIdx: originalIdx,
        };
        if (merged.featuredOrder === 1) {
          merged.featured = true;
        }
        return merged;
      })
      .sort(function (a, b) {
        if (a.featuredOrder !== b.featuredOrder) {
          return a.featuredOrder - b.featuredOrder;
        }
        return a._originalIdx - b._originalIdx;
      });
  }

  /* =========================================================================
     4. Toast Feedback Helper
     ========================================================================= */
  var Toast = (function () {
    var el = null;
    var timer = null;

    function show(message) {
      if (!el) el = document.getElementById("toast");
      if (!el) return;
      el.textContent = message;
      el.classList.add("is-visible");
      if (timer) window.clearTimeout(timer);
      timer = window.setTimeout(function () {
        el.classList.remove("is-visible");
      }, 2600);
    }

    return { show: show };
  })();

  /* =========================================================================
     5. Theme Controller (Dark Default)
     ========================================================================= */
  var Theme = (function () {
    var STORAGE_KEY = "portfolio-theme";
    var toggleButton = null;

    function getCurrentTheme() {
      return document.documentElement.getAttribute("data-theme") === "light"
        ? "light"
        : "dark";
    }

    function applyTheme(theme, persist) {
      var normalized = theme === "light" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", normalized);

      if (toggleButton) {
        var isDark = normalized === "dark";
        toggleButton.setAttribute("aria-pressed", String(isDark));
        toggleButton.setAttribute(
          "aria-label",
          isDark ? "Switch to light mode" : "Switch to dark mode"
        );
      }

      if (persist) {
        try {
          localStorage.setItem(STORAGE_KEY, normalized);
        } catch (e) {}
      }
    }

    function init() {
      toggleButton = document.getElementById("theme-toggle");
      applyTheme(getCurrentTheme(), false);

      if (toggleButton) {
        toggleButton.addEventListener("click", function () {
          var nextTheme = getCurrentTheme() === "dark" ? "light" : "dark";
          applyTheme(nextTheme, true);
        });
      }
    }

    return { init: init };
  })();

  /* =========================================================================
     6. Navigation Controller
     ========================================================================= */
  var Navigation = (function () {
    var header = null;
    var menuButton = null;
    var mobileNav = null;
    var navLinks = [];

    function setMenuOpen(isOpen) {
      if (!menuButton || !mobileNav) return;
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
      );
      mobileNav.hidden = !isOpen;
    }

    function updateHeaderScrollState() {
      if (!header) return;
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    }

    function setActiveLink(sectionId) {
      navLinks.forEach(function (link) {
        var isMatch = link.getAttribute("href") === "#" + sectionId;
        link.classList.toggle("is-active", isMatch);
        if (isMatch) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }

    function initActiveSectionObserver() {
      var sections = document.querySelectorAll("main section[id]");
      if (!sections.length || typeof IntersectionObserver === "undefined") return;

      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              setActiveLink(entry.target.id);
            }
          });
        },
        {
          rootMargin: "-25% 0px -60% 0px",
          threshold: 0,
        }
      );

      sections.forEach(function (section) {
        observer.observe(section);
      });
    }

    function init() {
      header = document.querySelector("[data-header]");
      menuButton = document.getElementById("menu-toggle");
      mobileNav = document.getElementById("mobile-nav");
      navLinks = Array.prototype.slice.call(
        document.querySelectorAll(".nav-link, .mobile-nav-link")
      );

      updateHeaderScrollState();
      window.addEventListener("scroll", updateHeaderScrollState, { passive: true });

      if (menuButton && mobileNav) {
        menuButton.addEventListener("click", function () {
          var expanded = menuButton.getAttribute("aria-expanded") === "true";
          setMenuOpen(!expanded);
        });

        mobileNav.querySelectorAll(".mobile-nav-link").forEach(function (link) {
          link.addEventListener("click", function () {
            setMenuOpen(false);
          });
        });

        document.addEventListener("keydown", function (event) {
          if (
            event.key === "Escape" &&
            menuButton.getAttribute("aria-expanded") === "true"
          ) {
            setMenuOpen(false);
            menuButton.focus();
          }
        });

        window.addEventListener("resize", function () {
          if (window.innerWidth >= 768 && !mobileNav.hidden) {
            setMenuOpen(false);
          }
        });
      }

      initActiveSectionObserver();
    }

    return { init: init };
  })();

  /* =========================================================================
     7. Curated Visual Gallery, Bilingual Filters & Lightbox Modal
     ========================================================================= */
  var Gallery = (function () {
    var allResolvedItems = [];
    var visiblePool = [];
    var activeCategory = "all";
    var visibleLimit = INITIAL_VISIBLE_COUNT;
    var filteredItems = [];
    var lightboxItems = [];
    var activeIndex = -1;
    var lastFocusedElement = null;
    var touchStartX = null;

    var gridEl = null;
    var countEl = null;
    var heroCountEl = null;
    var filtersEl = null;
    var controlsEl = null;
    var lightboxEl = null;
    var lightboxImageEl = null;
    var lightboxCaptionWrapEl = null;
    var lightboxCaptionEl = null;
    var lightboxMetaEl = null;
    var lightboxCounterEl = null;
    var closeBtnEl = null;
    var prevBtnEl = null;
    var nextBtnEl = null;

    function getItemTitle(item) {
      return currentLang === "th"
        ? item.titleTh || item.titleEn || ""
        : item.titleEn || item.titleTh || "";
    }

    function getItemCaption(item) {
      return currentLang === "th"
        ? item.captionTh || item.captionEn || ""
        : item.captionEn || item.captionTh || "";
    }

    function getCategoryLabel(catKey) {
      var entry = CATEGORY_META[catKey] || CATEGORY_META.all;
      return currentLang === "th" ? entry.th : entry.en;
    }

    function countByCategory(catKey) {
      if (catKey === "all") return visiblePool.length;
      return visiblePool.filter(function (item) {
        return item.category === catKey;
      }).length;
    }

    function createZoomBadge() {
      var badge = document.createElement("span");
      badge.className = "gallery-zoom-badge";
      badge.setAttribute("aria-hidden", "true");
      badge.innerHTML =
        '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
        '<polyline points="15 3 21 3 21 9"></polyline>' +
        '<polyline points="9 21 3 21 3 15"></polyline>' +
        '<line x1="21" y1="3" x2="14" y2="10"></line>' +
        '<line x1="3" y1="21" x2="10" y2="14"></line>' +
        "</svg>";
      return badge;
    }

    function updateFilteredItems() {
      if (activeCategory === "all") {
        filteredItems = visiblePool.slice();
      } else {
        filteredItems = visiblePool.filter(function (item) {
          return item.category === activeCategory;
        });
      }
    }

    function renderFilters() {
      if (!filtersEl) return;
      filtersEl.innerHTML = "";

      var fragment = document.createDocumentFragment();
      CATEGORY_ORDER.forEach(function (catKey) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className =
          "gallery-filter-btn" + (catKey === activeCategory ? " is-active" : "");
        btn.setAttribute("role", "tab");
        btn.setAttribute("aria-selected", String(catKey === activeCategory));

        var labelSpan = document.createElement("span");
        labelSpan.textContent = getCategoryLabel(catKey);

        var countSpan = document.createElement("span");
        countSpan.className = "gallery-filter-count";
        countSpan.textContent = String(countByCategory(catKey));

        btn.appendChild(labelSpan);
        btn.appendChild(countSpan);

        btn.addEventListener("click", function () {
          if (activeCategory === catKey) return;
          activeCategory = catKey;
          visibleLimit = INITIAL_VISIBLE_COUNT;
          updateFilteredItems();
          renderFilters();
          renderGallery();
        });

        fragment.appendChild(btn);
      });

      filtersEl.appendChild(fragment);
    }

    function renderControls(shownCount, totalCount) {
      if (!controlsEl) return;
      controlsEl.innerHTML = "";

      if (shownCount >= totalCount) {
        controlsEl.hidden = true;
        return;
      }

      controlsEl.hidden = false;

      var progress = document.createElement("p");
      progress.className = "gallery-progress";
      progress.textContent =
        currentLang === "th"
          ? "แสดง " + shownCount + " จากทั้งหมด " + totalCount + " ภาพที่คัดสรร"
          : "Showing " + shownCount + " of " + totalCount + " curated photographs";

      var remaining = totalCount - shownCount;
      var nextBatch = Math.min(LOAD_MORE_STEP, remaining);

      var loadMoreBtn = document.createElement("button");
      loadMoreBtn.type = "button";
      loadMoreBtn.className = "button button-primary";
      loadMoreBtn.textContent =
        currentLang === "th"
          ? "โหลดเพิ่มอีก " + nextBatch + " ภาพ"
          : "Load " + nextBatch + " More";
      loadMoreBtn.addEventListener("click", function () {
        visibleLimit += LOAD_MORE_STEP;
        renderGallery();
      });

      var showAllBtn = document.createElement("button");
      showAllBtn.type = "button";
      showAllBtn.className = "button button-ghost";
      showAllBtn.textContent =
        currentLang === "th"
          ? "แสดงทั้งหมด (" + totalCount + ")"
          : "Show All (" + totalCount + ")";
      showAllBtn.addEventListener("click", function () {
        visibleLimit = totalCount;
        renderGallery();
      });

      controlsEl.appendChild(progress);
      controlsEl.appendChild(loadMoreBtn);
      controlsEl.appendChild(showAllBtn);
    }

    function renderGallery() {
      if (!gridEl) return;
      gridEl.innerHTML = "";

      var total = filteredItems.length;
      var slice = filteredItems.slice(0, visibleLimit);

      if (countEl) {
        countEl.textContent =
          currentLang === "th"
            ? total + " ภาพคัดสรร"
            : total === 1
              ? "1 Curated Photo"
              : total + " Curated Photos";
      }

      if (heroCountEl) {
        heroCountEl.textContent = String(visiblePool.length);
      }

      var fragment = document.createDocumentFragment();

      slice.forEach(function (item, index) {
        var resolvedSrc = encodeURI(item.src);
        var title = getItemTitle(item);
        var caption = getItemCaption(item);
        var catLabel = getCategoryLabel(item.category);

        var figure = document.createElement("figure");
        figure.className =
          "gallery-item gallery-card" +
          (item.featured ? " gallery-card--featured" : "");
        figure.setAttribute("role", "listitem");

        var button = document.createElement("button");
        button.type = "button";
        button.className = "gallery-trigger";
        button.setAttribute("aria-label", title);

        var mediaWrap = document.createElement("span");
        mediaWrap.className = "gallery-media";

        var img = document.createElement("img");
        img.className = "gallery-image";
        img.src = resolvedSrc;
        img.alt = title;
        img.loading = "lazy";
        img.decoding = "async";

        img.addEventListener("error", function () {
          mediaWrap.textContent = "";
          var fallback = document.createElement("span");
          fallback.className = "gallery-fallback";
          fallback.textContent = item.src;
          mediaWrap.appendChild(fallback);
        });

        mediaWrap.appendChild(img);

        if (item.featured) {
          var badge = document.createElement("span");
          badge.className = "gallery-badge-featured";
          badge.textContent = currentLang === "th" ? "ภาพเด่น" : "Featured";
          mediaWrap.appendChild(badge);
        }

        mediaWrap.appendChild(createZoomBadge());
        button.appendChild(mediaWrap);

        button.addEventListener("click", function () {
          openLightboxFromList(filteredItems, index, button);
        });

        figure.appendChild(button);

        var captionWrap = document.createElement("figcaption");
        captionWrap.className = "gallery-caption-wrap";

        var titleEl = document.createElement("p");
        titleEl.className = "gallery-caption";
        titleEl.textContent = title;
        captionWrap.appendChild(titleEl);

        if (caption) {
          var descEl = document.createElement("p");
          descEl.className = "gallery-desc";
          descEl.textContent = caption;
          captionWrap.appendChild(descEl);
        }

        var metaEl = document.createElement("p");
        metaEl.className = "gallery-meta";
        metaEl.textContent = catLabel;
        captionWrap.appendChild(metaEl);

        captionWrap.addEventListener("click", function () {
          openLightboxFromList(filteredItems, index, button);
        });

        figure.appendChild(captionWrap);
        fragment.appendChild(figure);
      });

      gridEl.appendChild(fragment);
      renderControls(slice.length, total);
    }

    function updateLightboxView() {
      if (activeIndex < 0 || activeIndex >= lightboxItems.length) return;

      var item = lightboxItems[activeIndex];
      var title = getItemTitle(item);
      var caption = getItemCaption(item);
      var catLabel = getCategoryLabel(item.category);

      lightboxImageEl.src = encodeURI(item.src);
      lightboxImageEl.alt = title || "Portfolio photograph";

      lightboxCaptionEl.textContent = title;
      lightboxMetaEl.textContent = caption
        ? caption + " — " + catLabel
        : catLabel;
      lightboxCaptionWrapEl.hidden = !title && !caption;

      lightboxCounterEl.textContent =
        activeIndex + 1 + " / " + lightboxItems.length;

      var showNav = lightboxItems.length > 1;
      prevBtnEl.hidden = !showNav;
      nextBtnEl.hidden = !showNav;
    }

    function openLightboxFromList(list, index, triggerEl) {
      if (!lightboxEl || !list.length) return;

      lightboxItems = list;
      activeIndex = index;
      lastFocusedElement = triggerEl || document.activeElement;

      updateLightboxView();

      lightboxEl.hidden = false;
      document.body.classList.add("no-scroll");

      window.requestAnimationFrame(function () {
        lightboxEl.classList.add("is-open");
      });

      if (closeBtnEl) {
        closeBtnEl.focus();
      }
    }

    function openBySrc(src, triggerEl) {
      var idxVisible = visiblePool.findIndex(function (item) {
        return item.src === src;
      });
      if (idxVisible !== -1) {
        openLightboxFromList(visiblePool, idxVisible, triggerEl);
        return;
      }
      var idxAll = allResolvedItems.findIndex(function (item) {
        return item.src === src;
      });
      if (idxAll !== -1) {
        openLightboxFromList(allResolvedItems, idxAll, triggerEl);
      }
    }

    function closeLightbox() {
      if (!lightboxEl || lightboxEl.hidden) return;

      lightboxEl.classList.remove("is-open");
      document.body.classList.remove("no-scroll");

      window.setTimeout(function () {
        lightboxEl.hidden = true;
        lightboxImageEl.src = "";
      }, 220);

      if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
        lastFocusedElement.focus();
      }
      activeIndex = -1;
    }

    function showRelative(delta) {
      if (lightboxItems.length < 2 || activeIndex === -1) return;
      activeIndex =
        (activeIndex + delta + lightboxItems.length) % lightboxItems.length;
      updateLightboxView();
    }

    function bindEvents() {
      document.querySelectorAll("[data-open-lightbox-src]").forEach(function (el) {
        el.addEventListener("click", function () {
          var src = el.getAttribute("data-open-lightbox-src");
          if (src) openBySrc(src, el);
        });
      });

      if (!lightboxEl) return;

      lightboxEl.querySelectorAll("[data-lightbox-close]").forEach(function (el) {
        el.addEventListener("click", closeLightbox);
      });

      if (prevBtnEl) {
        prevBtnEl.addEventListener("click", function () {
          showRelative(-1);
        });
      }

      if (nextBtnEl) {
        nextBtnEl.addEventListener("click", function () {
          showRelative(1);
        });
      }

      document.addEventListener("keydown", function (event) {
        if (lightboxEl.hidden) return;
        if (event.key === "Escape") {
          event.preventDefault();
          closeLightbox();
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          showRelative(-1);
        } else if (event.key === "ArrowRight") {
          event.preventDefault();
          showRelative(1);
        }
      });

      lightboxEl.addEventListener(
        "touchstart",
        function (event) {
          if (event.changedTouches && event.changedTouches.length === 1) {
            touchStartX = event.changedTouches[0].clientX;
          }
        },
        { passive: true }
      );

      lightboxEl.addEventListener(
        "touchend",
        function (event) {
          if (
            touchStartX === null ||
            !event.changedTouches ||
            !event.changedTouches.length
          ) {
            return;
          }
          var deltaX = event.changedTouches[0].clientX - touchStartX;
          touchStartX = null;
          if (Math.abs(deltaX) > 48) {
            showRelative(deltaX < 0 ? 1 : -1);
          }
        },
        { passive: true }
      );
    }

    function refreshLanguage() {
      renderFilters();
      renderGallery();
      if (lightboxEl && !lightboxEl.hidden && activeIndex !== -1) {
        updateLightboxView();
      }
    }

    function init() {
      gridEl = document.getElementById("gallery-grid");
      countEl = document.getElementById("gallery-count");
      heroCountEl = document.getElementById("hero-curated-count");
      filtersEl = document.getElementById("gallery-filters");
      controlsEl = document.getElementById("gallery-controls");
      lightboxEl = document.getElementById("lightbox");
      lightboxImageEl = document.getElementById("lightbox-image");
      lightboxCaptionWrapEl = document.getElementById("lightbox-figcaption");
      lightboxCaptionEl = document.getElementById("lightbox-caption");
      lightboxMetaEl = document.getElementById("lightbox-meta");
      lightboxCounterEl = document.getElementById("lightbox-counter");
      closeBtnEl = document.getElementById("lightbox-close");
      prevBtnEl = document.getElementById("lightbox-prev");
      nextBtnEl = document.getElementById("lightbox-next");

      allResolvedItems = buildResolvedGalleryItems();
      visiblePool = allResolvedItems.filter(function (item) {
        return !item.hidden;
      });

      updateFilteredItems();
      renderFilters();
      renderGallery();
      bindEvents();
    }

    return {
      init: init,
      refreshLanguage: refreshLanguage,
    };
  })();

  /* =========================================================================
     8. Freelance Service Inquiry Flow (Pre-fills Contact Email & Highlights)
     ========================================================================= */
  var ServiceInquiry = (function () {
    var bannerEl = null;
    var bannerTextEl = null;
    var clearBtnEl = null;
    var mailtoEl = null;
    var contactCardEl = null;
    var highlightTimer = null;

    function renderInquiryState() {
      if (!bannerEl || !bannerTextEl || !mailtoEl) return;

      if (!selectedServiceKey || !SERVICE_INQUIRY_META[selectedServiceKey]) {
        bannerEl.hidden = true;
        mailtoEl.href = "mailto:Kachapoom1155@gmail.com";
        return;
      }

      var meta = SERVICE_INQUIRY_META[selectedServiceKey];
      var prefix = currentLang === "th" ? "บริการที่สนใจ: " : "Selected Service: ";
      var label = currentLang === "th" ? meta.thLabel : meta.enLabel;
      var subject = currentLang === "th" ? meta.thSubject : meta.enSubject;

      bannerTextEl.textContent = prefix + label;
      bannerEl.hidden = false;
      mailtoEl.href =
        "mailto:Kachapoom1155@gmail.com?subject=" + encodeURIComponent(subject);
    }

    function selectService(serviceKey) {
      selectedServiceKey = serviceKey;
      renderInquiryState();

      var contactSection = document.getElementById("contact");
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }

      if (contactCardEl) {
        contactCardEl.classList.add("is-highlighted");
        if (highlightTimer) window.clearTimeout(highlightTimer);
        highlightTimer = window.setTimeout(function () {
          contactCardEl.classList.remove("is-highlighted");
        }, 2400);
      }

      var meta = SERVICE_INQUIRY_META[serviceKey];
      if (meta) {
        Toast.show(
          currentLang === "th"
            ? "เลือกบริการแล้ว: " + meta.thLabel
            : "Inquiry ready: " + meta.enLabel
        );
      }
    }

    function init() {
      bannerEl = document.getElementById("inquiry-banner");
      bannerTextEl = document.getElementById("inquiry-banner-text");
      clearBtnEl = document.getElementById("inquiry-clear-btn");
      mailtoEl = document.getElementById("contact-mailto-link");
      contactCardEl = document.getElementById("contact-card");

      document.querySelectorAll("[data-service-inquiry]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var key = btn.getAttribute("data-service-inquiry");
          if (key) selectService(key);
        });
      });

      if (clearBtnEl) {
        clearBtnEl.addEventListener("click", function () {
          selectedServiceKey = null;
          renderInquiryState();
        });
      }

      renderInquiryState();
    }

    return {
      init: init,
      refreshLanguage: renderInquiryState,
    };
  })();

  /* =========================================================================
     9. Language Controller (EN | TH Toggle Persisted in localStorage)
     ========================================================================= */
  var I18n = (function () {
    var STORAGE_KEY = "portfolio-lang";

    function applyLanguage(lang, persist) {
      currentLang = lang === "th" ? "th" : "en";
      document.documentElement.setAttribute("lang", currentLang);
      document.title = t("page.title");

      document.querySelectorAll("[data-i18n]").forEach(function (node) {
        var key = node.getAttribute("data-i18n");
        if (key) {
          node.textContent = t(key);
        }
      });

      document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
        var isMatch = btn.getAttribute("data-lang-btn") === currentLang;
        btn.classList.toggle("is-active", isMatch);
        btn.setAttribute("aria-pressed", String(isMatch));
      });

      Gallery.refreshLanguage();
      ServiceInquiry.refreshLanguage();
      DigitalTwinChat.refreshLanguage();

      if (persist) {
        try {
          localStorage.setItem(STORAGE_KEY, currentLang);
        } catch (e) {}
      }
    }

    function init() {
      var initial = "en";
      try {
        var saved = localStorage.getItem(STORAGE_KEY);
        if (saved === "th" || saved === "en") initial = saved;
      } catch (e) {}

      document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var targetLang = btn.getAttribute("data-lang-btn");
          if (targetLang && targetLang !== currentLang) {
            applyLanguage(targetLang, true);
          }
        });
      });

      applyLanguage(initial, false);
    }

    return { init: init };
  })();

  /* =========================================================================
     10. One-Click Copy Email, Channel Links & Printable CV / PDF Trigger
     ========================================================================= */
  var CopyEmail = (function () {
    var resetTimer = null;

    function fallbackCopy(text) {
      var textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand("copy");
      } catch (e) {}
      document.body.removeChild(textarea);
    }

    function init() {
      var btn = document.getElementById("copy-email-btn");
      if (!btn) return;

      btn.addEventListener("click", function () {
        var email = btn.getAttribute("data-email") || "Kachapoom1155@gmail.com";
        var labelEl = btn.querySelector("[data-i18n]");

        var onSuccess = function () {
          if (labelEl) {
            labelEl.textContent = t("contact.copied");
          }
          Toast.show(t("contact.copiedToast"));
          if (resetTimer) window.clearTimeout(resetTimer);
          resetTimer = window.setTimeout(function () {
            if (labelEl) {
              labelEl.textContent = t("contact.copyBtn");
            }
          }, 2200);
        };

        if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
          navigator.clipboard.writeText(email).then(onSuccess, function () {
            fallbackCopy(email);
            onSuccess();
          });
        } else {
          fallbackCopy(email);
          onSuccess();
        }
      });
    }

    return { init: init };
  })();

  function initPrintAndChannels() {
    // Sync channel links from CHANNEL_LINKS config
    document.querySelectorAll("[data-channel-link]").forEach(function (link) {
      var key = link.getAttribute("data-channel-link");
      if (key && CHANNEL_LINKS[key]) {
        link.setAttribute("href", CHANNEL_LINKS[key]);
      }
    });

    // Trigger clean white A4 CV / Portfolio print-to-PDF dialog
    document.querySelectorAll("[data-print-cv]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        window.print();
      });
    });
  }

  /* =========================================================================
     10b. Interactive "Digital Twin" AI Career Chat Widget
     ========================================================================= */
  var DigitalTwinChat = (function () {
    var API_ENDPOINT = "/api/chat";
    var MAX_HISTORY = 8;

    var panelEl = null;
    var fabEl = null;
    var closeBtnEl = null;
    var resetBtnEl = null;
    var messagesEl = null;
    var startersEl = null;
    var formEl = null;
    var inputEl = null;
    var sendBtnEl = null;

    var history = [];
    var isSending = false;
    var isOpen = false;
    var welcomeBubbleEl = null;

    function scrollToBottom() {
      if (messagesEl) {
        messagesEl.scrollTop = messagesEl.scrollHeight;
      }
    }

    /**
     * Safely formats multiline text into DOM text nodes + <br> elements,
     * turning Kachapoom1155@gmail.com into a clickable mailto link.
     */
    function appendFormattedText(container, text) {
      var lines = String(text || "").split(/\r?\n/);
      lines.forEach(function (line, lineIdx) {
        if (lineIdx > 0) {
          container.appendChild(document.createElement("br"));
        }
        var parts = line.split(/(Kachapoom1155@gmail\.com)/gi);
        parts.forEach(function (part) {
          if (/^Kachapoom1155@gmail\.com$/i.test(part)) {
            var a = document.createElement("a");
            a.href = "mailto:Kachapoom1155@gmail.com";
            a.textContent = part;
            container.appendChild(a);
          } else if (part) {
            container.appendChild(document.createTextNode(part));
          }
        });
      });
    }

    function appendMessage(role, text) {
      if (!messagesEl) return null;
      var wrapper = document.createElement("div");
      wrapper.className = "chat-msg chat-msg--" + role;

      var bubble = document.createElement("div");
      bubble.className = "chat-bubble";
      appendFormattedText(bubble, text);

      wrapper.appendChild(bubble);
      messagesEl.appendChild(wrapper);
      scrollToBottom();
      return bubble;
    }

    function appendWelcome() {
      if (!messagesEl) return;
      messagesEl.innerHTML = "";
      welcomeBubbleEl = appendMessage("assistant", t("chat.welcome"));
    }

    function showTypingIndicator() {
      if (!messagesEl) return null;
      var wrapper = document.createElement("div");
      wrapper.className = "chat-msg chat-msg--assistant";
      wrapper.setAttribute("data-chat-typing", "true");

      var bubble = document.createElement("div");
      bubble.className = "chat-bubble chat-typing";
      bubble.setAttribute("aria-label", "Typing...");
      for (var i = 0; i < 3; i++) {
        var dot = document.createElement("span");
        dot.className = "chat-typing-dot";
        bubble.appendChild(dot);
      }

      wrapper.appendChild(bubble);
      messagesEl.appendChild(wrapper);
      scrollToBottom();
      return wrapper;
    }

    function appendErrorWithRetry(failedPrompt) {
      if (!messagesEl) return;
      var wrapper = document.createElement("div");
      wrapper.className = "chat-msg chat-msg--assistant chat-msg--error";

      var bubble = document.createElement("div");
      bubble.className = "chat-bubble";
      appendFormattedText(bubble, t("chat.error"));

      var retryBtn = document.createElement("button");
      retryBtn.type = "button";
      retryBtn.className = "chat-retry-btn";
      retryBtn.textContent = t("chat.retry");
      retryBtn.addEventListener("click", function () {
        wrapper.remove();
        sendPrompt(failedPrompt, true);
      });

      wrapper.appendChild(bubble);
      wrapper.appendChild(retryBtn);
      messagesEl.appendChild(wrapper);
      scrollToBottom();
    }

    function setSendingState(sending) {
      isSending = sending;
      if (sendBtnEl) sendBtnEl.disabled = sending;
      if (inputEl) inputEl.disabled = sending;
    }

    function sendPrompt(rawText, isRetry) {
      var text = String(rawText || "").trim().slice(0, 1000);
      if (!text || isSending) return;

      if (startersEl) startersEl.hidden = true;
      if (!isRetry) {
        appendMessage("user", text);
      }
      if (inputEl) inputEl.value = "";

      setSendingState(true);
      var typingNode = showTypingIndicator();
      var historyPayload = history.slice(-MAX_HISTORY);

      fetch(API_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          history: historyPayload,
          lang: currentLang,
        }),
      })
        .then(function (res) {
          return res.json().then(function (data) {
            return { ok: res.ok, data: data };
          });
        })
        .then(function (result) {
          if (typingNode) typingNode.remove();
          if (!result.ok || !result.data || !result.data.reply) {
            appendErrorWithRetry(text);
            return;
          }
          var replyText = String(result.data.reply).trim();
          appendMessage("assistant", replyText);
          history.push({ role: "user", content: text });
          history.push({ role: "assistant", content: replyText });
          if (history.length > MAX_HISTORY) {
            history = history.slice(-MAX_HISTORY);
          }
        })
        .catch(function () {
          if (typingNode) typingNode.remove();
          appendErrorWithRetry(text);
        })
        .finally(function () {
          setSendingState(false);
          if (isOpen && inputEl) {
            inputEl.focus();
          }
        });
    }

    function setOpen(nextOpen) {
      if (!panelEl || !fabEl) return;
      isOpen = nextOpen;
      fabEl.setAttribute("aria-expanded", String(nextOpen));

      if (nextOpen) {
        panelEl.hidden = false;
        window.requestAnimationFrame(function () {
          panelEl.classList.add("is-open");
        });
        scrollToBottom();
        if (inputEl) {
          window.setTimeout(function () {
            inputEl.focus();
          }, 80);
        }
      } else {
        panelEl.classList.remove("is-open");
        window.setTimeout(function () {
          if (!isOpen) panelEl.hidden = true;
        }, 200);
      }
    }

    function resetConversation() {
      if (isSending) return;
      history = [];
      appendWelcome();
      if (startersEl) startersEl.hidden = false;
      if (inputEl) inputEl.focus();
    }

    function refreshLanguage() {
      if (inputEl) {
        inputEl.setAttribute("placeholder", t("chat.placeholder"));
      }
      if (welcomeBubbleEl && history.length === 0) {
        welcomeBubbleEl.textContent = "";
        appendFormattedText(welcomeBubbleEl, t("chat.welcome"));
      }
    }

    function init() {
      panelEl = document.getElementById("chat-panel");
      fabEl = document.getElementById("chat-fab");
      closeBtnEl = document.getElementById("chat-close-btn");
      resetBtnEl = document.getElementById("chat-reset-btn");
      messagesEl = document.getElementById("chat-messages");
      startersEl = document.getElementById("chat-starters");
      formEl = document.getElementById("chat-form");
      inputEl = document.getElementById("chat-input");
      sendBtnEl = document.getElementById("chat-send-btn");

      if (!panelEl || !fabEl) return;

      appendWelcome();
      refreshLanguage();

      fabEl.addEventListener("click", function () {
        setOpen(!isOpen);
      });

      if (closeBtnEl) {
        closeBtnEl.addEventListener("click", function () {
          setOpen(false);
          fabEl.focus();
        });
      }

      if (resetBtnEl) {
        resetBtnEl.addEventListener("click", resetConversation);
      }

      if (startersEl) {
        startersEl.querySelectorAll("[data-chat-starter]").forEach(function (chip) {
          chip.addEventListener("click", function () {
            var promptText = chip.textContent ? chip.textContent.trim() : "";
            if (promptText) sendPrompt(promptText, false);
          });
        });
      }

      if (formEl) {
        formEl.addEventListener("submit", function (event) {
          event.preventDefault();
          if (inputEl) sendPrompt(inputEl.value, false);
        });
      }

      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && isOpen) {
          setOpen(false);
          fabEl.focus();
        }
      });
    }

    return {
      init: init,
      refreshLanguage: refreshLanguage,
    };
  })();

  /* =========================================================================
     11. Bootstrap
     ========================================================================= */
  function initApp() {
    Theme.init();
    Navigation.init();
    Gallery.init();
    ServiceInquiry.init();
    DigitalTwinChat.init();
    I18n.init();
    CopyEmail.init();
    initPrintAndChannels();

    var yearEl = document.getElementById("current-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initApp);
  } else {
    initApp();
  }
})();
