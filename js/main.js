/**
 * Personal Portfolio — Main Script
 * ---------------------------------------------------------------------------
 * Modules:
 *   1. Gallery Manifest (all 125 optimized local photos in assets/images/portfolio/)
 *   2. Theme Controller (dark/light mode persisted in localStorage)
 *   3. Navigation Controller (sticky header state, mobile drawer, active link)
 *   4. Responsive Masonry Gallery, Category Filter & Lightbox Modal
 */

(function () {
  "use strict";

  /* =========================================================================
     1. Gallery Manifest
     Edit any `title` or fill in the `caption` field below to customize
     descriptions displayed on gallery cards and inside the lightbox modal.
     ========================================================================= */
  var GALLERY_FOLDER = "assets/images/portfolio/";
  var INITIAL_VISIBLE_COUNT = 24;
  var LOAD_MORE_STEP = 24;

  var GALLERY_ITEMS = [
    {
        "src": "assets/images/portfolio/young-ambassador-workshop10.jpg",
        "title": "Young Ambassador Workshop",
        "alt": "Young Ambassador Workshop — featured portfolio photograph",
        "caption": "",
        "category": "Workshops & Ambassador",
        "featured": true
    },
    {
        "src": "assets/images/portfolio/mfu-young-ambassador-2023.jpg",
        "title": "MFU Young Ambassador 2023",
        "alt": "MFU Young Ambassador 2023",
        "caption": "",
        "category": "Workshops & Ambassador"
    },
    {
        "src": "assets/images/portfolio/young-ambassador-certification.jpg",
        "title": "Young Ambassador Certification",
        "alt": "Young Ambassador Certification",
        "caption": "",
        "category": "Certificates & Recognition"
    },
    {
        "src": "assets/images/portfolio/young-ambassador-workshop01.jpg",
        "title": "Young Ambassador Workshop 01",
        "alt": "Young Ambassador Workshop 01",
        "caption": "",
        "category": "Workshops & Ambassador"
    },
    {
        "src": "assets/images/portfolio/young-ambassador-workshop02.jpg",
        "title": "Young Ambassador Workshop 02",
        "alt": "Young Ambassador Workshop 02",
        "caption": "",
        "category": "Workshops & Ambassador"
    },
    {
        "src": "assets/images/portfolio/young-ambassador-workshop03.jpg",
        "title": "Young Ambassador Workshop 03",
        "alt": "Young Ambassador Workshop 03",
        "caption": "",
        "category": "Workshops & Ambassador"
    },
    {
        "src": "assets/images/portfolio/young-ambassador-workshop04.jpg",
        "title": "Young Ambassador Workshop 04",
        "alt": "Young Ambassador Workshop 04",
        "caption": "",
        "category": "Workshops & Ambassador"
    },
    {
        "src": "assets/images/portfolio/young-ambassador-workshop05.jpg",
        "title": "Young Ambassador Workshop 05",
        "alt": "Young Ambassador Workshop 05",
        "caption": "",
        "category": "Workshops & Ambassador"
    },
    {
        "src": "assets/images/portfolio/young-ambassador-workshop06.jpg",
        "title": "Young Ambassador Workshop 06",
        "alt": "Young Ambassador Workshop 06",
        "caption": "",
        "category": "Workshops & Ambassador"
    },
    {
        "src": "assets/images/portfolio/young-ambassador-workshop07.jpg",
        "title": "Young Ambassador Workshop 07",
        "alt": "Young Ambassador Workshop 07",
        "caption": "",
        "category": "Workshops & Ambassador"
    },
    {
        "src": "assets/images/portfolio/young-ambassador-workshop08-2.jpg",
        "title": "Young Ambassador Workshop 08 (Alt)",
        "alt": "Young Ambassador Workshop 08 (Alt)",
        "caption": "",
        "category": "Workshops & Ambassador"
    },
    {
        "src": "assets/images/portfolio/young-ambassador-workshop08.jpg",
        "title": "Young Ambassador Workshop 08",
        "alt": "Young Ambassador Workshop 08",
        "caption": "",
        "category": "Workshops & Ambassador"
    },
    {
        "src": "assets/images/portfolio/young-ambassador-workshop09.jpg",
        "title": "Young Ambassador Workshop 09",
        "alt": "Young Ambassador Workshop 09",
        "caption": "",
        "category": "Workshops & Ambassador"
    },
    {
        "src": "assets/images/portfolio/aims-2022-participant.jpg",
        "title": "AIMS 2022 Participant",
        "alt": "AIMS 2022 Participant",
        "caption": "",
        "category": "Certificates & Recognition"
    },
    {
        "src": "assets/images/portfolio/aims-the-most-active-2022.jpg",
        "title": "AIMS Most Active Award 2022",
        "alt": "AIMS Most Active Award 2022",
        "caption": "",
        "category": "Certificates & Recognition"
    },
    {
        "src": "assets/images/portfolio/ams-sdgs-02.jpg",
        "title": "AMS SDGs 02",
        "alt": "AMS SDGs 02",
        "caption": "",
        "category": "Workshops & Ambassador"
    },
    {
        "src": "assets/images/portfolio/ams-sdgs-05.png",
        "title": "AMS SDGs 05",
        "alt": "AMS SDGs 05",
        "caption": "",
        "category": "Workshops & Ambassador"
    },
    {
        "src": "assets/images/portfolio/being-a-liaison-for-paccon-2023.jpg",
        "title": "Liaison Officer — PACCON 2023",
        "alt": "Liaison Officer — PACCON 2023",
        "caption": "",
        "category": "Leadership, MC & Interpreting"
    },
    {
        "src": "assets/images/portfolio/being-a-staff-at-signing-activity-01.jpg",
        "title": "Signing Ceremony Staff 01",
        "alt": "Signing Ceremony Staff 01",
        "caption": "",
        "category": "Leadership, MC & Interpreting"
    },
    {
        "src": "assets/images/portfolio/being-a-staff-at-signing-activity-02-with-the-president-and-vice-president.jpg",
        "title": "Signing Ceremony Staff 02 with the President and Vice President",
        "alt": "Signing Ceremony Staff 02 with the President and Vice President",
        "caption": "",
        "category": "Leadership, MC & Interpreting"
    },
    {
        "src": "assets/images/portfolio/being-a-thai-eng-buddy.jpg",
        "title": "Being a Thaieng Buddy",
        "alt": "Being a Thaieng Buddy",
        "caption": "",
        "category": "Cultural & Campus Tours"
    },
    {
        "src": "assets/images/portfolio/being-a-thai-eng-mc-for-an-international-students-activities.jpg",
        "title": "Being a Thaieng MC for an International Students Activities",
        "alt": "Being a Thaieng MC for an International Students Activities",
        "caption": "",
        "category": "Leadership, MC & Interpreting"
    },
    {
        "src": "assets/images/portfolio/being-a-volunteer01.jpg",
        "title": "Event Volunteer 01",
        "alt": "Event Volunteer 01",
        "caption": "",
        "category": "Leadership, MC & Interpreting"
    },
    {
        "src": "assets/images/portfolio/being-an-english-mc-for-aa-map.jpg",
        "title": "English MC — Aamap",
        "alt": "English MC — Aamap",
        "caption": "",
        "category": "Leadership, MC & Interpreting"
    },
    {
        "src": "assets/images/portfolio/candidate-thai-yunnan-virtual-exchange-2022.png",
        "title": "Candidate Thaiyunnan Virtual Exchange 2022",
        "alt": "Candidate Thaiyunnan Virtual Exchange 2022",
        "caption": "",
        "category": "Certificates & Recognition"
    },
    {
        "src": "assets/images/portfolio/chiangrai-discovery-2024.jpg",
        "title": "Chiang Rai Discovery 2024",
        "alt": "Chiang Rai Discovery 2024",
        "caption": "",
        "category": "Cultural & Campus Tours"
    },
    {
        "src": "assets/images/portfolio/dorm-comittee-being-an-english-mc01.jpg",
        "title": "Dormitory Committee — English MC 01",
        "alt": "Dormitory Committee — English MC 01",
        "caption": "",
        "category": "Leadership, MC & Interpreting"
    },
    {
        "src": "assets/images/portfolio/dorm-comittee-being-an-english-mc02.jpg",
        "title": "Dormitory Committee — English MC 02",
        "alt": "Dormitory Committee — English MC 02",
        "caption": "",
        "category": "Leadership, MC & Interpreting"
    },
    {
        "src": "assets/images/portfolio/dorm-comittee-being-an-english-mc03.jpg",
        "title": "Dormitory Committee — English MC 03",
        "alt": "Dormitory Committee — English MC 03",
        "caption": "",
        "category": "Leadership, MC & Interpreting"
    },
    {
        "src": "assets/images/portfolio/dorm-commitee-ceritifcate.jpg",
        "title": "Dormitory Committee Certificate",
        "alt": "Dormitory Committee Certificate",
        "caption": "",
        "category": "Leadership, MC & Interpreting"
    },
    {
        "src": "assets/images/portfolio/interpreter-doi-tung-1.jpg",
        "title": "Doi Tung Interpreter 1",
        "alt": "Doi Tung Interpreter 1",
        "caption": "",
        "category": "Leadership, MC & Interpreting"
    },
    {
        "src": "assets/images/portfolio/interpreter-doi-tung-2.jpg",
        "title": "Doi Tung Interpreter 2",
        "alt": "Doi Tung Interpreter 2",
        "caption": "",
        "category": "Leadership, MC & Interpreting"
    },
    {
        "src": "assets/images/portfolio/mc-for-aa-map.jpg",
        "title": "MC for Aamap",
        "alt": "MC for Aamap",
        "caption": "",
        "category": "Leadership, MC & Interpreting"
    },
    {
        "src": "assets/images/portfolio/pick-up-international-students01.jpg",
        "title": "International Students Pick-Up 01",
        "alt": "International Students Pick-Up 01",
        "caption": "",
        "category": "Cultural & Campus Tours"
    },
    {
        "src": "assets/images/portfolio/pick-up-international-students02.jpg",
        "title": "International Students Pick-Up 02",
        "alt": "International Students Pick-Up 02",
        "caption": "",
        "category": "Cultural & Campus Tours"
    },
    {
        "src": "assets/images/portfolio/pick-up-international-students03.jpg",
        "title": "International Students Pick-Up 03",
        "alt": "International Students Pick-Up 03",
        "caption": "",
        "category": "Cultural & Campus Tours"
    },
    {
        "src": "assets/images/portfolio/pick-up-international-students04.jpg",
        "title": "International Students Pick-Up 04",
        "alt": "International Students Pick-Up 04",
        "caption": "",
        "category": "Cultural & Campus Tours"
    },
    {
        "src": "assets/images/portfolio/pick-up-international-students05.jpg",
        "title": "International Students Pick-Up 05",
        "alt": "International Students Pick-Up 05",
        "caption": "",
        "category": "Cultural & Campus Tours"
    },
    {
        "src": "assets/images/portfolio/pick-up-international-students06.jpg",
        "title": "International Students Pick-Up 06",
        "alt": "International Students Pick-Up 06",
        "caption": "",
        "category": "Cultural & Campus Tours"
    },
    {
        "src": "assets/images/portfolio/pick-up-international-students07.jpg",
        "title": "International Students Pick-Up 07",
        "alt": "International Students Pick-Up 07",
        "caption": "",
        "category": "Cultural & Campus Tours"
    },
    {
        "src": "assets/images/portfolio/pick-up-taiwanese-students01.jpg",
        "title": "Taiwanese Students Pick-Up 01",
        "alt": "Taiwanese Students Pick-Up 01",
        "caption": "",
        "category": "Cultural & Campus Tours"
    },
    {
        "src": "assets/images/portfolio/pick-up-taiwanese-students02.jpg",
        "title": "Taiwanese Students Pick-Up 02",
        "alt": "Taiwanese Students Pick-Up 02",
        "caption": "",
        "category": "Cultural & Campus Tours"
    },
    {
        "src": "assets/images/portfolio/pick-up-taiwanese-students03.jpg",
        "title": "Taiwanese Students Pick-Up 03",
        "alt": "Taiwanese Students Pick-Up 03",
        "caption": "",
        "category": "Cultural & Campus Tours"
    },
    {
        "src": "assets/images/portfolio/pick-up-taiwanese-students04.jpg",
        "title": "Taiwanese Students Pick-Up 04",
        "alt": "Taiwanese Students Pick-Up 04",
        "caption": "",
        "category": "Cultural & Campus Tours"
    },
    {
        "src": "assets/images/portfolio/staff-chiangrai-discovery-2025-01.jpg",
        "title": "Chiang Rai Discovery Staff 2025 01",
        "alt": "Chiang Rai Discovery Staff 2025 01",
        "caption": "",
        "category": "Cultural & Campus Tours"
    },
    {
        "src": "assets/images/portfolio/staff-chiangrai-discovery-international-students-being-a-tour-guide-chiang-rai-tour-01.jpg",
        "title": "Chiang Rai Discovery — International Tour Guide 01",
        "alt": "Chiang Rai Discovery — International Tour Guide 01",
        "caption": "",
        "category": "Cultural & Campus Tours"
    },
    {
        "src": "assets/images/portfolio/staff-chiangrai-discovery-international-students-being-a-tour-guide-chiang-rai-tour-02.jpg",
        "title": "Chiang Rai Discovery — International Tour Guide 02",
        "alt": "Chiang Rai Discovery — International Tour Guide 02",
        "caption": "",
        "category": "Cultural & Campus Tours"
    },
    {
        "src": "assets/images/portfolio/staff-chiangrai-tour-2024-01.jpg",
        "title": "Chiang Rai Cultural Tour Staff 2024 01",
        "alt": "Chiang Rai Cultural Tour Staff 2024 01",
        "caption": "",
        "category": "Cultural & Campus Tours"
    },
    {
        "src": "assets/images/portfolio/staff-christmas-2023.jpg",
        "title": "Christmas Event Staff 2023",
        "alt": "Christmas Event Staff 2023",
        "caption": "",
        "category": "Cultural & Campus Tours"
    },
    {
        "src": "assets/images/portfolio/staff-female-ambassador-campus-tour01.jpg",
        "title": "Female Ambassador Campus Tour 01",
        "alt": "Female Ambassador Campus Tour 01",
        "caption": "",
        "category": "Cultural & Campus Tours"
    },
    {
        "src": "assets/images/portfolio/staff-female-ambassador-campus-tour02.jpg",
        "title": "Female Ambassador Campus Tour 02",
        "alt": "Female Ambassador Campus Tour 02",
        "caption": "",
        "category": "Cultural & Campus Tours"
    },
    {
        "src": "assets/images/portfolio/staff-female-ambassador-campus-tour03.jpg",
        "title": "Female Ambassador Campus Tour 03",
        "alt": "Female Ambassador Campus Tour 03",
        "caption": "",
        "category": "Cultural & Campus Tours"
    },
    {
        "src": "assets/images/portfolio/staff-female-ambassador-campus-tour04.jpg",
        "title": "Female Ambassador Campus Tour 04",
        "alt": "Female Ambassador Campus Tour 04",
        "caption": "",
        "category": "Cultural & Campus Tours"
    },
    {
        "src": "assets/images/portfolio/staff-female-ambassador-campus-tour05.jpg",
        "title": "Female Ambassador Campus Tour 05",
        "alt": "Female Ambassador Campus Tour 05",
        "caption": "",
        "category": "Cultural & Campus Tours"
    },
    {
        "src": "assets/images/portfolio/staff-female-ambassador-campus-tour06.jpg",
        "title": "Female Ambassador Campus Tour 06",
        "alt": "Female Ambassador Campus Tour 06",
        "caption": "",
        "category": "Cultural & Campus Tours"
    },
    {
        "src": "assets/images/portfolio/staff-female-ambassador-campus-tour07.jpg",
        "title": "Female Ambassador Campus Tour 07",
        "alt": "Female Ambassador Campus Tour 07",
        "caption": "",
        "category": "Cultural & Campus Tours"
    },
    {
        "src": "assets/images/portfolio/staff-female-ambassador-campus-tour08.jpg",
        "title": "Female Ambassador Campus Tour 08",
        "alt": "Female Ambassador Campus Tour 08",
        "caption": "",
        "category": "Cultural & Campus Tours"
    },
    {
        "src": "assets/images/portfolio/staff-female-ambassador-campus-tour09.jpg",
        "title": "Female Ambassador Campus Tour 09",
        "alt": "Female Ambassador Campus Tour 09",
        "caption": "",
        "category": "Cultural & Campus Tours"
    },
    {
        "src": "assets/images/portfolio/staff-female-ambassador-campus-tour10.jpg",
        "title": "Female Ambassador Campus Tour 10",
        "alt": "Female Ambassador Campus Tour 10",
        "caption": "",
        "category": "Cultural & Campus Tours"
    },
    {
        "src": "assets/images/portfolio/staff-female-ambassador-campus-tour11.jpg",
        "title": "Female Ambassador Campus Tour 11",
        "alt": "Female Ambassador Campus Tour 11",
        "caption": "",
        "category": "Cultural & Campus Tours"
    },
    {
        "src": "assets/images/portfolio/staff-female-ambassador-campus-tour12.jpg",
        "title": "Female Ambassador Campus Tour 12",
        "alt": "Female Ambassador Campus Tour 12",
        "caption": "",
        "category": "Cultural & Campus Tours"
    },
    {
        "src": "assets/images/portfolio/staff-female-ambassador-campus-tour14.jpg",
        "title": "Female Ambassador Campus Tour 14",
        "alt": "Female Ambassador Campus Tour 14",
        "caption": "",
        "category": "Cultural & Campus Tours"
    },
    {
        "src": "assets/images/portfolio/staff-female-ambassador-campus-tour15.jpg",
        "title": "Female Ambassador Campus Tour 15",
        "alt": "Female Ambassador Campus Tour 15",
        "caption": "",
        "category": "Cultural & Campus Tours"
    },
    {
        "src": "assets/images/portfolio/staff-female-ambassador-campus-tour16.jpg",
        "title": "Female Ambassador Campus Tour 16",
        "alt": "Female Ambassador Campus Tour 16",
        "caption": "",
        "category": "Cultural & Campus Tours"
    },
    {
        "src": "assets/images/portfolio/staff-female-ambassador-campus-tour17.jpg",
        "title": "Female Ambassador Campus Tour 17",
        "alt": "Female Ambassador Campus Tour 17",
        "caption": "",
        "category": "Cultural & Campus Tours"
    },
    {
        "src": "assets/images/portfolio/staff-female-ambassador-campus-tour18.jpg",
        "title": "Female Ambassador Campus Tour 18",
        "alt": "Female Ambassador Campus Tour 18",
        "caption": "",
        "category": "Cultural & Campus Tours"
    },
    {
        "src": "assets/images/portfolio/staff-female-ambassador-campus-tour19.jpg",
        "title": "Female Ambassador Campus Tour 19",
        "alt": "Female Ambassador Campus Tour 19",
        "caption": "",
        "category": "Cultural & Campus Tours"
    },
    {
        "src": "assets/images/portfolio/staff-food-exchange-01.jpg",
        "title": "Cultural Food Exchange Staff 01",
        "alt": "Cultural Food Exchange Staff 01",
        "caption": "",
        "category": "Cultural & Campus Tours"
    },
    {
        "src": "assets/images/portfolio/staff-holloween-both-2023.jpg",
        "title": "Halloween Booth Staff 2023",
        "alt": "Halloween Booth Staff 2023",
        "caption": "",
        "category": "Cultural & Campus Tours"
    },
    {
        "src": "assets/images/portfolio/staff-human-trafficing-being-an-eng-interpreter01.jpg",
        "title": "Anti-Human Trafficking Session — English Interpreter 01",
        "alt": "Anti-Human Trafficking Session — English Interpreter 01",
        "caption": "",
        "category": "Leadership, MC & Interpreting"
    },
    {
        "src": "assets/images/portfolio/staff-human-trafficing-being-an-eng-interpreter02-2.jpg",
        "title": "Anti-Human Trafficking Session — English Interpreter 02 (Alt)",
        "alt": "Anti-Human Trafficking Session — English Interpreter 02 (Alt)",
        "caption": "",
        "category": "Leadership, MC & Interpreting"
    },
    {
        "src": "assets/images/portfolio/staff-human-trafficing-being-an-eng-interpreter02.jpg",
        "title": "Anti-Human Trafficking Session — English Interpreter 02",
        "alt": "Anti-Human Trafficking Session — English Interpreter 02",
        "caption": "",
        "category": "Leadership, MC & Interpreting"
    },
    {
        "src": "assets/images/portfolio/staff-international-students-mahidol-being-a-tour-guide.jpg",
        "title": "Mahidol International Students — Tour Guide",
        "alt": "Mahidol International Students — Tour Guide",
        "caption": "",
        "category": "Cultural & Campus Tours"
    },
    {
        "src": "assets/images/portfolio/staff-international-students-mahidol-being-an-interpreter01.jpg",
        "title": "Mahidol International Students — Interpreter 01",
        "alt": "Mahidol International Students — Interpreter 01",
        "caption": "",
        "category": "Leadership, MC & Interpreting"
    },
    {
        "src": "assets/images/portfolio/staff-international-students-mahidol-being-an-interpreter02.jpg",
        "title": "Mahidol International Students — Interpreter 02",
        "alt": "Mahidol International Students — Interpreter 02",
        "caption": "",
        "category": "Leadership, MC & Interpreting"
    },
    {
        "src": "assets/images/portfolio/staff-members-international-students-mahidol.jpg",
        "title": "Mahidol International Students — Staff Team",
        "alt": "Mahidol International Students — Staff Team",
        "caption": "",
        "category": "Cultural & Campus Tours"
    },
    {
        "src": "assets/images/portfolio/staff-orientation-international-students-being-a-tour-guide-campus-tour.jpg",
        "title": "International Student Orientation — Campus Tour Guide",
        "alt": "International Student Orientation — Campus Tour Guide",
        "caption": "",
        "category": "Cultural & Campus Tours"
    },
    {
        "src": "assets/images/portfolio/staff-taiwanese-students-being-a-staff-taking-care-of-them.jpg",
        "title": "Taiwanese Students Exchange — Host Staff",
        "alt": "Taiwanese Students Exchange — Host Staff",
        "caption": "",
        "category": "Cultural & Campus Tours"
    },
    {
        "src": "assets/images/portfolio/staff-thai-cultural-workshop-being-an-english-mc-organizer-01.jpg",
        "title": "Thai Cultural Workshop — English MC & Organizer 01",
        "alt": "Thai Cultural Workshop — English MC & Organizer 01",
        "caption": "",
        "category": "Workshops & Ambassador"
    },
    {
        "src": "assets/images/portfolio/staff-thai-cultural-workshop-being-an-english-mc-organizer-02.jpg",
        "title": "Thai Cultural Workshop — English MC & Organizer 02",
        "alt": "Thai Cultural Workshop — English MC & Organizer 02",
        "caption": "",
        "category": "Workshops & Ambassador"
    },
    {
        "src": "assets/images/portfolio/staff-thai-cultural-workshop-being-an-english-mc-organizer-03.jpg",
        "title": "Thai Cultural Workshop — English MC & Organizer 03",
        "alt": "Thai Cultural Workshop — English MC & Organizer 03",
        "caption": "",
        "category": "Workshops & Ambassador"
    },
    {
        "src": "assets/images/portfolio/staff-thai-cultural-workshop-being-an-english-mc-organizer-04.jpg",
        "title": "Thai Cultural Workshop — English MC & Organizer 04",
        "alt": "Thai Cultural Workshop — English MC & Organizer 04",
        "caption": "",
        "category": "Workshops & Ambassador"
    },
    {
        "src": "assets/images/portfolio/staff-thai-cultural-workshop-being-an-english-mc-organizer-05.jpg",
        "title": "Thai Cultural Workshop — English MC & Organizer 05",
        "alt": "Thai Cultural Workshop — English MC & Organizer 05",
        "caption": "",
        "category": "Workshops & Ambassador"
    },
    {
        "src": "assets/images/portfolio/staff-thai-cultural-workshop-being-an-english-mc-organizer-06.jpg",
        "title": "Thai Cultural Workshop — English MC & Organizer 06",
        "alt": "Thai Cultural Workshop — English MC & Organizer 06",
        "caption": "",
        "category": "Workshops & Ambassador"
    },
    {
        "src": "assets/images/portfolio/staff-thai-cultural-workshop-tag.jpg",
        "title": "Thai Cultural Workshop — Staff Badge",
        "alt": "Thai Cultural Workshop — Staff Badge",
        "caption": "",
        "category": "Workshops & Ambassador"
    },
    {
        "src": "assets/images/portfolio/staff-thai-lanna-02.jpg",
        "title": "Thai Lanna Cultural Staff 02",
        "alt": "Thai Lanna Cultural Staff 02",
        "caption": "",
        "category": "Cultural & Campus Tours"
    },
    {
        "src": "assets/images/portfolio/staff-thai-lanna.webp",
        "title": "Thai Lanna Cultural Staff",
        "alt": "Thai Lanna Cultural Staff",
        "caption": "",
        "category": "Cultural & Campus Tours"
    },
    {
        "src": "assets/images/portfolio/staff-the-1st-nsu-net-presidents-forum.jpg",
        "title": "Staff the 1st Nsunet Presidents Forum",
        "alt": "Staff the 1st Nsunet Presidents Forum",
        "caption": "",
        "category": "Leadership, MC & Interpreting"
    },
    {
        "src": "assets/images/portfolio/teaching-english-01.jpg",
        "title": "Teaching English 01",
        "alt": "Teaching English 01",
        "caption": "",
        "category": "Workshops & Ambassador"
    },
    {
        "src": "assets/images/portfolio/teaching-english-02.jpg",
        "title": "Teaching English 02",
        "alt": "Teaching English 02",
        "caption": "",
        "category": "Workshops & Ambassador"
    },
    {
        "src": "assets/images/portfolio/thai-cultural-workshop-group-photo.jpg",
        "title": "Thai Cultural Workshop Group Photo",
        "alt": "Thai Cultural Workshop Group Photo",
        "caption": "",
        "category": "Workshops & Ambassador"
    },
    {
        "src": "assets/images/portfolio/thai-cultural-workshop-surroudning.jpg",
        "title": "Thai Cultural Workshop Surroundings",
        "alt": "Thai Cultural Workshop Surroundings",
        "caption": "",
        "category": "Workshops & Ambassador"
    },
    {
        "src": "assets/images/portfolio/thailand-biennale-certificate.jpg",
        "title": "Thailand Biennale Certificate",
        "alt": "Thailand Biennale Certificate",
        "caption": "",
        "category": "Certificates & Recognition"
    },
    {
        "src": "assets/images/portfolio/1700063617837.jpg",
        "title": "Portfolio Moment 01",
        "alt": "Portfolio Moment 01",
        "caption": "",
        "category": "Moments"
    },
    {
        "src": "assets/images/portfolio/1700063647345.jpg",
        "title": "Portfolio Moment 02",
        "alt": "Portfolio Moment 02",
        "caption": "",
        "category": "Moments"
    },
    {
        "src": "assets/images/portfolio/1700063650345.jpg",
        "title": "Portfolio Moment 03",
        "alt": "Portfolio Moment 03",
        "caption": "",
        "category": "Moments"
    },
    {
        "src": "assets/images/portfolio/1749980678905.jpg",
        "title": "Portfolio Moment 04",
        "alt": "Portfolio Moment 04",
        "caption": "",
        "category": "Moments"
    },
    {
        "src": "assets/images/portfolio/1749980679854.jpg",
        "title": "Portfolio Moment 05",
        "alt": "Portfolio Moment 05",
        "caption": "",
        "category": "Moments"
    },
    {
        "src": "assets/images/portfolio/1749980686129.jpg",
        "title": "Portfolio Moment 06",
        "alt": "Portfolio Moment 06",
        "caption": "",
        "category": "Moments"
    },
    {
        "src": "assets/images/portfolio/1749980687294.jpg",
        "title": "Portfolio Moment 07",
        "alt": "Portfolio Moment 07",
        "caption": "",
        "category": "Moments"
    },
    {
        "src": "assets/images/portfolio/1749980688010.jpg",
        "title": "Portfolio Moment 08",
        "alt": "Portfolio Moment 08",
        "caption": "",
        "category": "Moments"
    },
    {
        "src": "assets/images/portfolio/1749980693399.jpg",
        "title": "Portfolio Moment 09",
        "alt": "Portfolio Moment 09",
        "caption": "",
        "category": "Moments"
    },
    {
        "src": "assets/images/portfolio/1749980694055.jpg",
        "title": "Portfolio Moment 10",
        "alt": "Portfolio Moment 10",
        "caption": "",
        "category": "Moments"
    },
    {
        "src": "assets/images/portfolio/1749980695107.jpg",
        "title": "Portfolio Moment 11",
        "alt": "Portfolio Moment 11",
        "caption": "",
        "category": "Moments"
    },
    {
        "src": "assets/images/portfolio/1749980695767.jpg",
        "title": "Portfolio Moment 12",
        "alt": "Portfolio Moment 12",
        "caption": "",
        "category": "Moments"
    },
    {
        "src": "assets/images/portfolio/1749980696513.jpg",
        "title": "Portfolio Moment 13",
        "alt": "Portfolio Moment 13",
        "caption": "",
        "category": "Moments"
    },
    {
        "src": "assets/images/portfolio/1749980701304.jpg",
        "title": "Portfolio Moment 14",
        "alt": "Portfolio Moment 14",
        "caption": "",
        "category": "Moments"
    },
    {
        "src": "assets/images/portfolio/1749980702950.jpg",
        "title": "Portfolio Moment 15",
        "alt": "Portfolio Moment 15",
        "caption": "",
        "category": "Moments"
    },
    {
        "src": "assets/images/portfolio/1749980704019.jpg",
        "title": "Portfolio Moment 16",
        "alt": "Portfolio Moment 16",
        "caption": "",
        "category": "Moments"
    },
    {
        "src": "assets/images/portfolio/1749980704701.jpg",
        "title": "Portfolio Moment 17",
        "alt": "Portfolio Moment 17",
        "caption": "",
        "category": "Moments"
    },
    {
        "src": "assets/images/portfolio/1749980705397.jpg",
        "title": "Portfolio Moment 18",
        "alt": "Portfolio Moment 18",
        "caption": "",
        "category": "Moments"
    },
    {
        "src": "assets/images/portfolio/1749980706125.jpg",
        "title": "Portfolio Moment 19",
        "alt": "Portfolio Moment 19",
        "caption": "",
        "category": "Moments"
    },
    {
        "src": "assets/images/portfolio/1749980711192.jpg",
        "title": "Portfolio Moment 20",
        "alt": "Portfolio Moment 20",
        "caption": "",
        "category": "Moments"
    },
    {
        "src": "assets/images/portfolio/1749980711863.jpg",
        "title": "Portfolio Moment 21",
        "alt": "Portfolio Moment 21",
        "caption": "",
        "category": "Moments"
    },
    {
        "src": "assets/images/portfolio/1749980712976.jpg",
        "title": "Portfolio Moment 22",
        "alt": "Portfolio Moment 22",
        "caption": "",
        "category": "Moments"
    },
    {
        "src": "assets/images/portfolio/1749980713815.jpg",
        "title": "Portfolio Moment 23",
        "alt": "Portfolio Moment 23",
        "caption": "",
        "category": "Moments"
    },
    {
        "src": "assets/images/portfolio/1749980714505.jpg",
        "title": "Portfolio Moment 24",
        "alt": "Portfolio Moment 24",
        "caption": "",
        "category": "Moments"
    },
    {
        "src": "assets/images/portfolio/1749980715244.jpg",
        "title": "Portfolio Moment 25",
        "alt": "Portfolio Moment 25",
        "caption": "",
        "category": "Moments"
    },
    {
        "src": "assets/images/portfolio/1749980716045.jpg",
        "title": "Portfolio Moment 26",
        "alt": "Portfolio Moment 26",
        "caption": "",
        "category": "Moments"
    },
    {
        "src": "assets/images/portfolio/1749980716747.jpg",
        "title": "Portfolio Moment 27",
        "alt": "Portfolio Moment 27",
        "caption": "",
        "category": "Moments"
    },
    {
        "src": "assets/images/portfolio/1749980721796.jpg",
        "title": "Portfolio Moment 28",
        "alt": "Portfolio Moment 28",
        "caption": "",
        "category": "Moments"
    },
    {
        "src": "assets/images/portfolio/1749980734650.jpg",
        "title": "Portfolio Moment 29",
        "alt": "Portfolio Moment 29",
        "caption": "",
        "category": "Moments"
    },
    {
        "src": "assets/images/portfolio/1749980745812.jpg",
        "title": "Portfolio Moment 30",
        "alt": "Portfolio Moment 30",
        "caption": "",
        "category": "Moments"
    },
    {
        "src": "assets/images/portfolio/1749980746563.jpg",
        "title": "Portfolio Moment 31",
        "alt": "Portfolio Moment 31",
        "caption": "",
        "category": "Moments"
    },
    {
        "src": "assets/images/portfolio/1749980793128.jpg",
        "title": "Portfolio Moment 32",
        "alt": "Portfolio Moment 32",
        "caption": "",
        "category": "Moments"
    }
];

  /* =========================================================================
     2. Theme Controller (Dark / Light Mode)
     ========================================================================= */
  var Theme = (function () {
    var STORAGE_KEY = "portfolio-theme";
    var toggleButton = null;

    function getCurrentTheme() {
      return document.documentElement.getAttribute("data-theme") === "dark"
        ? "dark"
        : "light";
    }

    function applyTheme(theme, persist) {
      var normalized = theme === "dark" ? "dark" : "light";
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
        } catch (e) {
          // Ignore storage errors (e.g., private browsing restrictions)
        }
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

      if (window.matchMedia) {
        var mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
        var onMediaChange = function (event) {
          try {
            if (!localStorage.getItem(STORAGE_KEY)) {
              applyTheme(event.matches ? "dark" : "light", false);
            }
          } catch (e) {
            applyTheme(event.matches ? "dark" : "light", false);
          }
        };

        if (typeof mediaQuery.addEventListener === "function") {
          mediaQuery.addEventListener("change", onMediaChange);
        }
      }
    }

    return { init: init };
  })();

  /* =========================================================================
     3. Navigation Controller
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
     4. Responsive Masonry Gallery, Category Filter & Lightbox Modal
     ========================================================================= */
  var Gallery = (function () {
    var allItems = GALLERY_ITEMS;
    var activeCategory = "All";
    var visibleLimit = INITIAL_VISIBLE_COUNT;
    var filteredItems = allItems.slice();
    var activeIndex = -1;
    var lastFocusedElement = null;
    var touchStartX = null;

    var gridEl = null;
    var countEl = null;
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

    function resolveImagePath(src) {
      if (!src) return "";
      var normalized =
        src.indexOf("/") !== -1 || src.indexOf("http") === 0
          ? src
          : GALLERY_FOLDER + src;
      return encodeURI(normalized);
    }

    function getCategories() {
      var counts = { All: allItems.length };
      var order = ["All"];
      allItems.forEach(function (item) {
        var cat = item.category || "Other";
        if (!counts[cat]) {
          counts[cat] = 0;
          order.push(cat);
        }
        counts[cat] += 1;
      });
      return order.map(function (name) {
        return { name: name, count: counts[name] };
      });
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

    function renderFilters() {
      if (!filtersEl) return;
      filtersEl.innerHTML = "";

      var categories = getCategories();
      if (categories.length <= 2) return;

      var fragment = document.createDocumentFragment();
      categories.forEach(function (cat) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className =
          "gallery-filter-btn" + (cat.name === activeCategory ? " is-active" : "");
        btn.setAttribute("role", "tab");
        btn.setAttribute("aria-selected", String(cat.name === activeCategory));

        var labelSpan = document.createElement("span");
        labelSpan.textContent = cat.name;

        var countSpan = document.createElement("span");
        countSpan.className = "gallery-filter-count";
        countSpan.textContent = String(cat.count);

        btn.appendChild(labelSpan);
        btn.appendChild(countSpan);

        btn.addEventListener("click", function () {
          if (activeCategory === cat.name) return;
          activeCategory = cat.name;
          visibleLimit = INITIAL_VISIBLE_COUNT;
          updateFilteredItems();
          renderFilters();
          renderGallery();
        });

        fragment.appendChild(btn);
      });

      filtersEl.appendChild(fragment);
    }

    function updateFilteredItems() {
      if (activeCategory === "All") {
        filteredItems = allItems.slice();
      } else {
        filteredItems = allItems.filter(function (item) {
          return item.category === activeCategory;
        });
      }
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
        "Showing " + shownCount + " of " + totalCount + " photographs";

      var remaining = totalCount - shownCount;
      var nextBatch = Math.min(LOAD_MORE_STEP, remaining);

      var loadMoreBtn = document.createElement("button");
      loadMoreBtn.type = "button";
      loadMoreBtn.className = "button button-primary";
      loadMoreBtn.textContent = "Load " + nextBatch + " More";
      loadMoreBtn.addEventListener("click", function () {
        visibleLimit += LOAD_MORE_STEP;
        renderGallery();
      });

      var showAllBtn = document.createElement("button");
      showAllBtn.type = "button";
      showAllBtn.className = "button button-ghost";
      showAllBtn.textContent = "Show All (" + totalCount + ")";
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
          total === 1 ? "1 Photograph" : total + " Photographs";
      }

      var fragment = document.createDocumentFragment();

      slice.forEach(function (item, index) {
        var resolvedSrc = resolveImagePath(item.src);
        var displayTitle = item.caption || item.title || item.alt || "Photograph " + (index + 1);

        var figure = document.createElement("figure");
        figure.className =
          "gallery-item gallery-card" + (item.featured ? " gallery-card--featured" : "");
        figure.setAttribute("role", "listitem");

        var button = document.createElement("button");
        button.type = "button";
        button.className = "gallery-trigger";
        button.setAttribute("aria-label", "Enlarge image: " + displayTitle);

        var mediaWrap = document.createElement("span");
        mediaWrap.className = "gallery-media";

        var img = document.createElement("img");
        img.className = "gallery-image";
        img.src = resolvedSrc;
        img.alt = item.alt || displayTitle;
        img.loading = "lazy";
        img.decoding = "async";

        img.addEventListener("error", function () {
          mediaWrap.textContent = "";
          var fallback = document.createElement("span");
          fallback.className = "gallery-fallback";

          var title = document.createElement("span");
          title.className = "gallery-fallback-title";
          title.textContent = "Image unavailable";

          var pathNote = document.createElement("span");
          pathNote.className = "gallery-fallback-path";
          pathNote.textContent = item.src;

          fallback.appendChild(title);
          fallback.appendChild(pathNote);
          mediaWrap.appendChild(fallback);
        });

        mediaWrap.appendChild(img);

        if (item.featured) {
          var featuredBadge = document.createElement("span");
          featuredBadge.className = "gallery-badge-featured";
          featuredBadge.textContent = "Featured";
          mediaWrap.appendChild(featuredBadge);
        }

        mediaWrap.appendChild(createZoomBadge());
        button.appendChild(mediaWrap);

        button.addEventListener("click", function () {
          openLightbox(index, button);
        });

        figure.appendChild(button);

        if (displayTitle || item.category) {
          var captionWrap = document.createElement("figcaption");
          captionWrap.className = "gallery-caption-wrap";

          if (displayTitle) {
            var captionText = document.createElement("p");
            captionText.className = "gallery-caption";
            captionText.textContent = displayTitle;
            captionWrap.appendChild(captionText);
          }

          if (item.category) {
            var metaText = document.createElement("p");
            metaText.className = "gallery-meta";
            metaText.textContent = item.category;
            captionWrap.appendChild(metaText);
          }

          captionWrap.addEventListener("click", function () {
            openLightbox(index, button);
          });

          figure.appendChild(captionWrap);
        }

        fragment.appendChild(figure);
      });

      gridEl.appendChild(fragment);
      renderControls(slice.length, total);
    }

    function updateLightboxView() {
      if (activeIndex < 0 || activeIndex >= filteredItems.length) return;

      var item = filteredItems[activeIndex];
      var resolvedSrc = resolveImagePath(item.src);
      var primaryCaption = item.caption || item.title || "";
      var secondaryMeta = item.caption && item.title
        ? item.title + (item.category ? " · " + item.category : "")
        : item.category || "";

      lightboxImageEl.src = resolvedSrc;
      lightboxImageEl.alt = item.alt || primaryCaption || "Enlarged gallery photograph";

      lightboxCaptionEl.textContent = primaryCaption;
      lightboxMetaEl.textContent = secondaryMeta;
      lightboxCaptionWrapEl.hidden = !primaryCaption && !secondaryMeta;

      lightboxCounterEl.textContent = activeIndex + 1 + " / " + filteredItems.length;

      var showNav = filteredItems.length > 1;
      prevBtnEl.hidden = !showNav;
      nextBtnEl.hidden = !showNav;
    }

    function openLightbox(index, triggerEl) {
      if (!lightboxEl || !filteredItems.length) return;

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
      if (filteredItems.length < 2 || activeIndex === -1) return;
      activeIndex = (activeIndex + delta + filteredItems.length) % filteredItems.length;
      updateLightboxView();
    }

    function bindLightboxEvents() {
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

    function init() {
      gridEl = document.getElementById("gallery-grid");
      countEl = document.getElementById("gallery-count");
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

      updateFilteredItems();
      renderFilters();
      renderGallery();
      bindLightboxEvents();
    }

    return { init: init };
  })();

  /* =========================================================================
     5. Bootstrap
     ========================================================================= */
  function initApp() {
    Theme.init();
    Navigation.init();
    Gallery.init();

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
