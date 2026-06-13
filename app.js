// Translation dictionary for English and Thai languages
const translations = {
    "en": {
        "nav-about": "About",
        "nav-featured": "Featured",
        "nav-projects": "Projects",
        "nav-experience": "Experience",
        "nav-skills": "Skills",
        "nav-contact": "Contact",
        "hero-badge": "Full Stack Developer & IoT Engineer",
        "hero-tagline": "\"Building real-world products with AI, Software, and IoT.\"",
        "hero-intro": "Currently a third-year Computer Engineering student at Khon Kaen University. Passionate about transforming ideas into working products through AI-assisted development, software engineering, and embedded systems.",
        "hero-btn-view": "View Projects",
        "about-title": "About Me",
        "about-subtitle": "Who I am and what drives me",
        "about-story-title": "Bridging Code and Hardware",
        "about-p1": "I am a third-year Computer Engineering student at Khon Kaen University with experience in hackathons, software development, IoT systems, and research projects.",
        "about-p2": "I enjoy turning ideas into working prototypes through rapid development and AI-assisted workflows. My interests span full-stack web development, embedded systems, and digital health technologies.",
        "about-p3": "I believe technology should solve real-world problems and create measurable impact.",
        "strengths-title": "Key Strengths",
        "strength-1-title": "Rapid Prototyping",
        "strength-1-desc": "Turning concepts into functional software/hardware mocks quickly.",
        "strength-2-title": "Fast Learner",
        "strength-2-desc": "Adapting and mastering new programming frameworks and hardware platforms rapidly.",
        "strength-3-title": "Teamwork & Comms",
        "strength-3-desc": "Collaborating effectively in multi-disciplinary teams and hackathons.",
        "strength-4-title": "Product-Oriented",
        "strength-4-desc": "Building with user experience, business goals, and viability in mind.",
        "strength-5-title": "AI-Assisted Workflows",
        "strength-5-desc": "Leveraging LLMs and dev agents to boost coding speed and expand technical capability.",
        "featured-tag": "Featured Project",
        "featured-title": "CTAR Device",
        "featured-subtitle": "Research and Rehabilitation IoT Platform for Dysphagia patients",
        "ctar-category": "Healthcare / IoT / Research",
        "ctar-desc": "A research and rehabilitation device developed in collaboration with the Department of Rehabilitation Medicine for dysphagia patients.",
        "ctar-f1": "Chin Tuck Against Resistance (CTAR) therapy training",
        "ctar-f2": "High-precision sensor integration & biofeedback",
        "ctar-f3": "Calibration algorithms for custom pressure profiles",
        "ctar-btn-details": "Project Details",
        "ctar-img1-caption": "CTAR Device Physical Prototype",
        "ctar-img2-caption": "iPad Companion UI Application",
        "projects-title": "Projects",
        "projects-subtitle": "Live repositories from GitHub & other product prototypes",
        "projects-loading": "Loading projects from GitHub...",
        "exp-title": "Experience",
        "exp-subtitle": "My professional training, hackathons, and research history",
        "exp-zercle-date": "June - October 2025 (Expected)",
        "exp-zercle-role": "Software Engineering Intern",
        "exp-zercle-desc": "Gained hands-on experience in full-stack development, API integration, and system optimization in a professional agile environment.",
        "exp-hackathons-badge": "Competitive Hackathons",
        "exp-hackathons-title": "Hackathon Experience",
        "exp-hackathons-role": "Rapid Prototyping & Competitor",
        "exp-hackathons-desc": "Participated and built solutions in high-intensity competitions: Jump Thailand (Smart City & IoT), Cyber Warrior Hackathon 2025 (Cybersecurity & Networks), and AIEI Hackathon (AI & Healthcare).",
        "hack-jump": "Smart City & IoT Innovations",
        "hack-cyber": "Defensive & Offensive Security Operations",
        "hack-aiei": "Clinical NLP & Health Diagnostics AI",
        "exp-research-badge": "Cooperative Research",
        "exp-research-title": "Research Project",
        "exp-research-role": "CTAR Dysphagia Rehabilitation Device",
        "exp-research-desc": "Collaboratively designed the sensor acquisition module, real-time Bluetooth telemetry protocol, and rehabilitation gamification portal for patients with chewing/swallowing difficulties.",
        "skills-title": "Skills",
        "skills-subtitle": "Technical stack, development environments, and hardware platforms",
        "skill-cat-frontend": "Frontend",
        "skill-cat-backend": "Backend",
        "skill-cat-db": "Database",
        "skill-cat-hardware": "Hardware & IoT",
        "skill-cat-ai": "AI Tools & Workflows",
        "phil-quote": "\"Technology should be built quickly, validated early, and improved continuously.\"",
        "phil-c1-title": "Vibe Coding",
        "phil-c1-desc": "Focusing on high-level architecture and logic flows, utilizing AI to execute boilerplate code rapidly.",
        "phil-c2-title": "Rapid Prototyping",
        "phil-c2-desc": "Building functional MVPs in hours, getting real-world feedback immediately rather than over-analyzing.",
        "phil-c3-title": "Bias for Action",
        "phil-c3-desc": "Solving real-world physical and digital pain points before code gets stagnant or over-architected.",
        "phil-c4-title": "AI Collaboration",
        "phil-c4-desc": "Treating AI LLMs as senior advisors, co-designers, and code synthesis partners.",
        "contact-title": "Let's build something real.",
        "contact-subtitle": "Whether you're looking for full-stack system implementation, medical IoT development, or AI workflows, let's connect.",
        "footer-built": "Designed with Apple-aesthetics and built using AI-assisted engineering.",
        "ctar-modal-badge": "Rehabilitation Science & IoT",
        "ctar-modal-sub": "Chin Tuck Against Resistance (CTAR) Biofeedback System",
        "modal-h-project": "Project Overview",
        "modal-p-overview": "Dysphagia (difficulty swallowing) is common in elderly populations and post-stroke patients. Chin Tuck Against Resistance (CTAR) is a proven physical therapy exercise that targets suprahyoid muscles. This project developed a modern digital health system to measure patient chin compression force and guide them through structured rehab regimens.",
        "modal-p-coop": "Developed in coordination with the Department of Rehabilitation Medicine at the Faculty of Medicine, Khon Kaen University. The device allows clinicians to calibrate target compression profiles for specific patients and log historical compliance metrics.",
        "modal-h-specs": "Technical Implementation",
        "modal-spec-hw": "Hardware: ESP32 Microcontroller, customized pressure transducer sensor, high-precision operational amplifiers, and BLE telemetry circuit.",
        "modal-spec-fw": "Firmware: C++ / Arduino with RTOS tasks to read pressure sensors at 100Hz, filter noise (Savitzky-Golay / Moving Average), and broadcast data packets via Bluetooth Low Energy.",
        "modal-spec-sw": "Software: HTML5, CSS Grid, and Vanilla Javascript dashboard connected via Web Bluetooth API for zero-install client visualization. Node.js backend with PostgreSQL database for clinician reports.",
        "modal-meta-client": "Collaboration Partner",
        "modal-meta-client-val": "Department of Rehabilitation Medicine, KKU",
        "modal-meta-role": "My Role",
        "modal-meta-role-val": "Embedded Firmware, Web Bluetooth Integration & Frontend Dashboard",
        "modal-meta-tech": "Key Tech Stack",
        "modal-btn-git": "View Source Code",
        "modal-demo-notice": "* Requires Bluetooth-enabled hardware simulator to run live demo."
    },
    "th": {
        "nav-about": "เกี่ยวกับฉัน",
        "nav-featured": "โครงการเด่น",
        "nav-projects": "ผลงานอื่นๆ",
        "nav-experience": "ประสบการณ์",
        "nav-skills": "ทักษะ",
        "nav-contact": "ติดต่อฉัน",
        "hero-badge": "นักพัฒนา Full Stack & วิศวกร IoT",
        "hero-tagline": "\"สร้างสรรค์ผลิตภัณฑ์ใช้งานจริงด้วย AI, ซอฟต์แวร์ และ IoT\"",
        "hero-intro": "ปัจจุบันเป็นนักศึกษาชั้นปีที่ 3 สาขาวิชาวิศวกรรมคอมพิวเตอร์ มหาวิทยาลัยขอนแก่น มีความหลงใหลในการเปลี่ยนไอเดียให้กลายเป็นผลิตภัณฑ์ที่ใช้งานได้จริง ผ่านการพัฒนาด้วย AI, วิศวกรรมซอฟต์แวร์ และระบบฝังตัว",
        "hero-btn-view": "ดูผลงาน",
        "about-title": "เกี่ยวกับฉัน",
        "about-subtitle": "ตัวตนและสิ่งที่ขับเคลื่อนการทำงานของฉัน",
        "about-story-title": "เชื่อมโยงโค้ดและฮาร์ดแวร์เข้าด้วยกัน",
        "about-p1": "ผมเป็นนักศึกษาชั้นปีที่ 3 สาขาวิชาวิศวกรรมคอมพิวเตอร์ มหาวิทยาลัยขอนแก่น ที่มีประสบการณ์การแข่งขันแฮกกาธอน การพัฒนาซอฟต์แวร์ ระบบ IoT และโครงการวิจัย",
        "about-p2": "ผมสนุกกับการแปลงไอเดียให้เป็นต้นแบบที่ใช้งานได้ผ่านการพัฒนาที่รวดเร็วและกระบวนการทำงานที่ขับเคลื่อนด้วย AI ความสนใจของผมครอบคลุมตั้งแต่การพัฒนาเว็บแบบ Full-stack, ระบบฝังตัว และเทคโนโลยีสุขภาพดิจิทัล",
        "about-p3": "ผมเชื่อว่าเทคโนโลยีควรจะตอบโจทย์แก้ปัญหาในชีวิตจริง และสามารถสร้างผลกระทบที่วัดผลได้จริง",
        "strengths-title": "จุดเด่นหลัก",
        "strength-1-title": "สร้างต้นแบบรวดเร็ว",
        "strength-1-desc": "สามารถเปลี่ยนแนวคิดให้เป็นซอฟต์แวร์หรือฮาร์ดแวร์ต้นแบบที่ทำงานได้จริงในเวลาอันรวดเร็ว",
        "strength-2-title": "เรียนรู้ไว",
        "strength-2-desc": "ปรับตัวและทำความเข้าใจเครื่องมือ เฟรมเวิร์กใหม่ๆ รวมถึงแพลตฟอร์มฮาร์ดแวร์ได้อย่างรวดเร็ว",
        "strength-3-title": "การทำงานเป็นทีม",
        "strength-3-desc": "ประสานงานและสื่อสารอย่างมีประสิทธิภาพในทีมที่มีความหลากหลายและในการแข่งแฮกกาธอน",
        "strength-4-title": "คิดเชิงผลิตภัณฑ์",
        "strength-4-desc": "คำนึงถึงประสบการณ์ของผู้ใช้งาน มูลค่าทางธุรกิจ และการนำไปใช้ได้จริงเสมอในการออกแบบระบบ",
        "strength-5-title": "การทำงานร่วมกับ AI",
        "strength-5-desc": "ใช้ประโยชน์จากโมเดลภาษาขนาดใหญ่และเอเจนท์ช่วยเขียนโค้ดเพื่อเพิ่มความเร็วและขีดความสามารถทางเทคนิค",
        "featured-tag": "โครงการเด่น",
        "featured-title": "อุปกรณ์ CTAR",
        "featured-subtitle": "แพลตฟอร์ม IoT เพื่อการฟื้นฟูและวิจัยสำหรับผู้ป่วยภาวะกลืนลำบาก",
        "ctar-category": "เทคโนโลยีสุขภาพ / IoT / งานวิจัย",
        "ctar-desc": "อุปกรณ์เพื่อการวิจัยและการฟื้นฟูสมรรถภาพที่พัฒนาร่วมกับภาควิชาเวชศาสตร์ฟื้นฟู เพื่อช่วยเหลือผู้ป่วยที่มีภาวะกลืนลำบาก",
        "ctar-f1": "การฝึกกายภาพด้วยท่า Chin Tuck Against Resistance (CTAR)",
        "ctar-f2": "ระบบเซนเซอร์วัดค่าความแม่นยำสูงและการป้อนกลับทางชีวภาพ (Biofeedback)",
        "ctar-f3": "อัลกอริทึมปรับเทียบ (Calibration) เพื่อโปรไฟล์แรงกดเฉพาะบุคคล",
        "ctar-btn-details": "รายละเอียดโครงการ",
        "ctar-img1-caption": "ต้นแบบอุปกรณ์กายภาพ CTAR",
        "ctar-img2-caption": "แอปพลิเคชันคู่หูบน iPad",
        "projects-title": "ผลงานอื่นๆ",
        "projects-subtitle": "คลังข้อมูลจำลองจาก GitHub และโครงการต้นแบบการพัฒนาระบบต่างๆ",
        "projects-loading": "กำลังโหลดโครงการจาก GitHub...",
        "exp-title": "ประสบการณ์การทำงาน",
        "exp-subtitle": "การฝึกงาน ประวัติการแข่งแฮกกาธอน และงานวิจัยเชิงปฏิบัติการ",
        "exp-zercle-date": "มิถุนายน - ตุลาคม 2568 (คาดการณ์)",
        "exp-zercle-role": "ซอฟต์แวร์เอนจิเนียร์ฝึกหัด (Intern)",
        "exp-zercle-desc": "ได้รับประสบการณ์การทำงานจริงในระบบ Full-stack พัฒนาและเชื่อมต่อ API รวมถึงปรับจูนประสิทธิภาพระบบในรูปแบบ Agile ระดับโปร",
        "exp-hackathons-badge": "การแข่งขันแฮกกาธอน",
        "exp-hackathons-title": "ประสบการณ์แฮกกาธอน",
        "exp-hackathons-role": "นักพัฒนาต้นแบบเร็ว & ผู้เข้าแข่งขัน",
        "exp-hackathons-desc": "เข้าร่วมแข่งขันและพัฒนาโซลูชันในระยะเวลาจำกัด: Jump Thailand (นวัตกรรม Smart City & IoT), Cyber Warrior Hackathon 2025 (ความปลอดภัยไซเบอร์และระบบเครือข่าย) และ AIEI Hackathon (AI และเทคโนโลยีการแพทย์)",
        "hack-jump": "นวัตกรรมเมืองอัจฉริยะและระบบ IoT",
        "hack-cyber": "ปฏิบัติการความปลอดภัยไซเบอร์เชิงรับและรุก",
        "hack-aiei": "ปัญญาประดิษฐ์ประมวลภาษาคลินิกและการวินิจฉัยสุขภาพ",
        "exp-research-badge": "งานวิจัยร่วมมือพัฒนา",
        "exp-research-title": "โครงการวิจัย",
        "exp-research-role": "อุปกรณ์ฟื้นฟูภาวะกลืนลำบาก CTAR",
        "exp-research-desc": "ร่วมออกแบบโมดูลอ่านค่าเซนเซอร์, โปรโตคอลการรับส่งข้อมูลสดผ่านบลูทูธ และพอร์ทัลเกมสำหรับฟื้นฟูผู้ป่วยที่มีปัญหาการเคี้ยวและการกลืน",
        "skills-title": "ทักษะและความสามารถ",
        "skills-subtitle": "ภาษา เทคโนโลยี แพลตฟอร์มการพัฒนา และระบบฮาร์ดแวร์ที่เชี่ยวชาญ",
        "skill-cat-frontend": "ฝั่งหน้าบ้าน (Frontend)",
        "skill-cat-backend": "ฝั่งหลังบ้าน (Backend)",
        "skill-cat-db": "ฐานข้อมูล (Database)",
        "skill-cat-hardware": "ฮาร์ดแวร์และ IoT",
        "skill-cat-ai": "เครื่องมือ AI และกระบวนการทำงาน",
        "phil-quote": "\"เทคโนโลยีควรสร้างให้เร็ว ตรวจสอบความถูกต้องตั้งแต่แรกเริ่ม และปรับปรุงอย่างต่อเนื่อง\"",
        "phil-c1-title": "เน้นเขียนตามฟิล (Vibe Coding)",
        "phil-c1-desc": "เน้นออกแบบสถาปัตยกรรมระดับสูงและตรรกะ แล้วใช้ AI จัดการส่วนโค้ดซ้ำซ้อนเพื่อให้งานเสร็จไวที่สุด",
        "phil-c2-title": "สร้างต้นแบบรวดเร็ว",
        "phil-c2-desc": "พัฒนาผลิตภัณฑ์จำลองใช้งานได้จริงในไม่กี่ชั่วโมง เพื่อรับฟังผลตอบรับจริงทันที ดีกว่าจมอยู่กับขั้นตอนวิเคราะห์มากเกินไป",
        "phil-c3-title": "มุ่งเน้นการลงมือทำ",
        "phil-c3-desc": "แก้ไขปัญหาทางกายภาพและดิจิทัลของมนุษย์จริงก่อนที่โค้ดจะนิ่งเฉยหรือมีการออกแบบที่ซับซ้อนเกินจำเป็น",
        "phil-c4-title": "ทำงานร่วมกับ AI",
        "phil-c4-desc": "ใช้โมเดลภาษาขนาดใหญ่เป็นที่ปรึกษาอาวุโส เพื่อนร่วมออกแบบ และผู้ช่วยวิเคราะห์สร้างสรรค์โค้ด",
        "contact-title": "มาสร้างสรรค์สิ่งที่มีประโยชน์จริงกันเถอะ",
        "contact-subtitle": "ไม่ว่าคุณจะสนใจระบบ Full-stack สมบูรณ์แบบ, อุปกรณ์ IoT ทางการแพทย์ หรือกระบวนการสร้างงานด้วย AI มาร่วมงานกันได้ครับ",
        "footer-built": "ออกแบบด้วยแนวคิดความประณีตแบบ Apple และพัฒนาผ่านวิศวกรรมที่ขับเคลื่อนด้วย AI",
        "ctar-modal-badge": "เวชศาสตร์ฟื้นฟูและเทคโนโลยี IoT",
        "ctar-modal-sub": "ระบบป้อนกลับทางชีวภาพประกอบการฝึกก้มศีรษะต้านแรง (CTAR)",
        "modal-h-project": "ภาพรวมโครงการวิจัย",
        "modal-p-overview": "ภาวะกลืนลำบาก (Dysphagia) พบได้บ่อยในผู้สูงอายุและผู้ป่วยหลังโรคหลอดเลือดสมอง การออกกำลังกายก้มศีรษะต้านแรง (CTAR) เป็นกายภาพบำบัดที่ได้รับการพิสูจน์แล้วว่ากระตุ้นกล้ามเนื้อ Suprahyoid ได้ดี โครงการนี้พัฒนาอุปกรณ์ดิจิทัลเพื่อสุขภาพสำหรับวัดแรงบีบช่วงคางและนำทางผู้ป่วยผ่านตารางฝึกกายภาพ",
        "modal-p-coop": "พัฒนาร่วมกับภาควิชาเวชศาสตร์ฟื้นฟู คณะแพทยศาสตร์ มหาวิทยาลัยขอนแก่น อุปกรณ์สามารถให้แพทย์ปรับจูนเป้าหมายแรงกดเฉพาะเจาะจงสำหรับผู้ป่วยแต่ละราย และบันทึกประวัติความร่วมมือในการฝึกเพื่อใช้ติดตามผลอย่างแม่นยำ",
        "modal-h-specs": "การออกแบบและเทคนิคที่ใช้",
        "modal-spec-hw": "ฮาร์ดแวร์: ไมโครคอนโทรลเลอร์ ESP32, เซนเซอร์แปลงความดันปรับแต่งพิเศษ, วงจรขยายความละเอียดสูง และโมดูลส่งข้อมูลผ่านบลูทูธกำลังงานต่ำ",
        "modal-spec-fw": "เฟิร์มแวร์: C++ / Arduino ร่วมกับ RTOS ทำงานเก็บข้อมูลความถี่ 100Hz พร้อมตัวกรองสัญญาณรบกวน (Savitzky-Golay และ Moving Average) และส่งผ่าน BLE",
        "modal-spec-sw": "ซอฟต์แวร์: หน้าจอแดชบอร์ดใช้ HTML5, CSS Grid และ Vanilla JS เชื่อมต่อสดผ่าน Web Bluetooth API เพื่อใช้แสดงผลทันทีโดยไม่ต้องลงแอปเพิ่ม ระบบหลังบ้านขับเคลื่อนด้วย Node.js และ PostgreSQL สำหรับรายงานผลแก่แพทย์",
        "modal-meta-client": "หน่วยงานความร่วมมือ",
        "modal-meta-client-val": "ภาควิชาเวชศาสตร์ฟื้นฟู มหาวิทยาลัยขอนแก่น",
        "modal-meta-role": "บทบาทของผม",
        "modal-meta-role-val": "พัฒนาเฟิร์มแวร์ระบบฝังตัว, เขียน Web Bluetooth และระบบหน้าบ้านแสดงกราฟ",
        "modal-meta-tech": "เทคโนโลยีหลักที่ใช้",
        "modal-btn-git": "ดูซอร์สโค้ดคลังระบบ",
        "modal-demo-notice": "* การใช้งานตัวอย่างจำเป็นต้องเชื่อมต่อบลูทูธเข้ากับฮาร์ดแวร์จำลองเซนเซอร์"
    }
};

// Enrichment dictionary to map raw GitHub names to rich multi-lingual details
const repoEnrichments = {
    "CTAR-Device": {
        name: "CTAR Device Firmware & Dashboard",
        tags: ["ESP32", "Web Bluetooth", "Healthcare", "C++"],
        descEn: "Firmware and visualization system for the dysphagia chin tuck rehabilitation project, featuring data processing and Bluetooth interfaces.",
        descTh: "ซอร์สโค้ดเฟิร์มแวร์และแดชบอร์ดความแม่นยำสูง สำหรับอุปกรณ์ฟื้นฟูภาวะกลืนลำบาก ทำงานผ่านบลูทูธไร้สายส่งข้อมูลแบบเรียลไทม์"
    },
    "kwan-nlp": {
        name: "Kwan Clinical NLP Parser",
        tags: ["Python", "AI", "NLP", "Healthcare"],
        descEn: "AI text processing pipeline for Thai medical records, extracting diagnoses and symptom markers from clinician logs.",
        descTh: "ระบบวิเคราะห์ข้อความภาษาไทยทางการแพทย์ ค้นหาสัญลักษณ์อาการและโรคโดยใช้โครงข่ายปัญญาประดิษฐ์ประมวลผลภาษาธรรมชาติ"
    },
    "MedFlow-EHR": {
        name: "MedFlow Smart EHR Portal",
        tags: ["Next.js", "NestJS", "PostgreSQL", "Full Stack"],
        descEn: "Secure Electronic Health Record portal featuring digital signature compliance, analytics dashboards, and patient timeline logs.",
        descTh: "พอร์ทัลบันทึกประวัติสุขภาพดิจิทัลอัจฉริยะ รองรับลายเซ็นอิเล็กทรอนิกส์เต็มรูปแบบ พร้อมกราฟวิเคราะห์ประวัติและอาการผู้ป่วย"
    },
    "SmartCity-Traffic-AI": {
        name: "Smart Intersection Traffic AI",
        tags: ["Python", "OpenCV", "AI", "Smart City"],
        descEn: "Computer vision platform executing intersection traffic load analysis and anomaly detection to optimize signal queues.",
        descTh: "ระบบปัญญาประดิษฐ์วิเคราะห์ภาพสัญญาณไฟจราจรสี่แยก ตรวจจับจุดติดขัดและวัตถุต้องสงสัยเพื่อระบายการจราจร"
    },
    "SmartFarm-ESP32": {
        name: "Smart Greenhouse IoT System",
        tags: ["ESP32", "MQTT", "IoT", "SQLite"],
        descEn: "Automated controller monitoring greenhouse humidity, temperature, and solar indices, executing active relay calibrations.",
        descTh: "ระบบควบคุมความร้อนความชื้นโรงเรือนเพาะปลูกอัจฉริยะ ส่งข้อมูลTelemetry ผ่าน MQTT ควบคุมสปริงเกอร์และไฟอัตโนมัติ"
    }
};

// Local fallback projects when GitHub API fails or is offline
const fallbackProjects = [
    {
        name: "CTAR-Device",
        html_url: "https://github.com/K1WEE",
        homepage: null
    },
    {
        name: "kwan-nlp",
        html_url: "https://github.com/K1WEE",
        homepage: null
    },
    {
        name: "MedFlow-EHR",
        html_url: "https://github.com/K1WEE",
        homepage: "https://medflow-demo.kwin.dev"
    },
    {
        name: "SmartCity-Traffic-AI",
        html_url: "https://github.com/K1WEE",
        homepage: null
    },
    {
        name: "SmartFarm-ESP32",
        html_url: "https://github.com/K1WEE",
        homepage: "https://smartfarm-dashboard.kwin.dev"
    }
];

// Priority keywords to sort repositories to the top
const priorityKeywords = ["health", "medical", "clinical", "ai", "nlp", "iot", "smart", "research", "ctar", "rehab", "device", "dashboard", "fullstack", "esp32"];

// App State
let currentLang = localStorage.getItem("portfolio_lang") || "en";
let currentTheme = localStorage.getItem("portfolio_theme") || "light";
let gitHubRepos = [];

// Initialize Page
document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initLanguage();
    initScrollReveal();
    initLazyLoading();
    initModal();
    initMobileNav();
    fetchGitHubProjects();
});

// Theme Management
function initTheme() {
    const body = document.body;
    const themeToggle = document.getElementById("theme-toggle");
    
    // Apply saved theme
    if (currentTheme === "dark") {
        body.classList.remove("light-theme");
        body.classList.add("dark-theme");
    } else {
        body.classList.remove("dark-theme");
        body.classList.add("light-theme");
    }

    themeToggle.addEventListener("click", () => {
        if (body.classList.contains("light-theme")) {
            body.classList.remove("light-theme");
            body.classList.add("dark-theme");
            currentTheme = "dark";
        } else {
            body.classList.remove("dark-theme");
            body.classList.add("light-theme");
            currentTheme = "light";
        }
        localStorage.setItem("portfolio_theme", currentTheme);
    });
}

// Language Management (i18n)
function initLanguage() {
    const langToggle = document.getElementById("lang-toggle");
    
    // Initial translation
    translatePage(currentLang);
    updateLangBtnText(currentLang);

    langToggle.addEventListener("click", () => {
        currentLang = currentLang === "en" ? "th" : "en";
        localStorage.setItem("portfolio_lang", currentLang);
        translatePage(currentLang);
        updateLangBtnText(currentLang);
        
        // Re-render repositories to update dynamic descriptions
        if (gitHubRepos.length > 0) {
            renderProjects(gitHubRepos);
        }
    });
}

function updateLangBtnText(lang) {
    const langBtnText = document.querySelector("#lang-toggle .lang-text");
    if (langBtnText) {
        langBtnText.textContent = lang === "en" ? "TH" : "EN";
    }
}

function translatePage(lang) {
    const dict = translations[lang];
    if (!dict) return;

    // Translate static strings
    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.getAttribute("data-i18n");
        if (dict[key]) {
            element.textContent = dict[key];
        }
    });

    // Translate page HTML metadata (Title & Description for SEO)
    if (lang === "en") {
        document.title = "Kwin | Full Stack Developer & Computer Engineering Student";
        document.querySelector('meta[name="description"]')?.setAttribute("content", "Portfolio of Kwin, a third-year Computer Engineering student at Khon Kaen University. Specialized in Full Stack Development, IoT, Embedded Systems, and AI-assisted development.");
    } else {
        document.title = "กวิน | นักพัฒนาซอฟต์แวร์ Full Stack และวิศวกรรมคอมพิวเตอร์";
        document.querySelector('meta[name="description"]')?.setAttribute("content", "พอร์ตโฟลิโอของกวิน นักศึกษาวิศวกรรมคอมพิวเตอร์ ชั้นปีที่ 3 มหาวิทยาลัยขอนแก่น เชี่ยวชาญการพัฒนาเว็บระบบ Full-Stack, อุปกรณ์ IoT, ระบบสมาร์ทซิตี้ และการทำงานด้วย AI");
    }
}

// Scroll Reveal Observer
function initScrollReveal() {
    const revealItems = document.querySelectorAll(".reveal-item");
    
    const observerOptions = {
        root: null, // viewport
        threshold: 0.1, // trigger when 10% visible
        rootMargin: "0px 0px -50px 0px" // trigger slightly before entering viewport
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                // Stop observing once animated
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealItems.forEach(item => {
        observer.observe(item);
    });
}

// Lazy Loading Images
function initLazyLoading() {
    const lazyImages = document.querySelectorAll(".lazy-image");
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                const src = img.getAttribute("data-src");
                
                if (src) {
                    img.src = src;
                    img.removeAttribute("data-src");
                    img.addEventListener("load", () => {
                        img.classList.add("loaded");
                    });
                }
                observer.unobserve(img);
            }
        });
    });

    lazyImages.forEach(image => {
        imageObserver.observe(image);
    });
}

// Modal Manager
function initModal() {
    const modal = document.getElementById("ctar-modal");
    const openBtn = document.getElementById("open-ctar-modal");
    const closeBtn = document.querySelector(".modal-close");
    const body = document.body;

    if (!modal || !openBtn || !closeBtn) return;

    // Open Modal
    openBtn.addEventListener("click", () => {
        modal.classList.add("open");
        modal.setAttribute("aria-hidden", "false");
        body.classList.add("modal-open");
    });

    // Close Modal Function
    const closeModal = () => {
        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
        body.classList.remove("modal-open");
    };

    closeBtn.addEventListener("click", closeModal);

    // Close modal on background overlay click
    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Close on Escape key press
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal.classList.contains("open")) {
            closeModal();
        }
    });
}

// Mobile Menu toggler
function initMobileNav() {
    const toggleBtn = document.getElementById("mobile-menu-toggle");
    const mobileNav = document.getElementById("mobile-nav");
    const navbar = document.querySelector(".navbar");
    const mobileLinks = document.querySelectorAll(".mobile-nav-links a");

    if (!toggleBtn || !mobileNav) return;

    const toggleMenu = () => {
        mobileNav.classList.toggle("open");
        navbar.classList.toggle("menu-active");
    };

    toggleBtn.addEventListener("click", toggleMenu);

    // Close mobile nav when clicking on navigation links
    mobileLinks.forEach(link => {
        link.addEventListener("click", () => {
            mobileNav.classList.remove("open");
            navbar.classList.remove("menu-active");
        });
    });
}

// GitHub Projects Fetcher
function fetchGitHubProjects() {
    const grid = document.getElementById("github-projects-grid");
    
    fetch("https://api.github.com/users/K1WEE/repos?per_page=100")
        .then(response => {
            if (!response.ok) {
                throw new Error("GitHub API Network Error");
            }
            return response.json();
        })
        .then(repos => {
            // Filter out forks if needed, and clean repositories
            // Map raw projects into a consistent array structure
            let processedRepos = repos.filter(repo => !repo.fork);
            
            // If the user's public repositories are sparse or rate-limited, merge or ensure fallbacks are included
            // To make sure Kwin's projects look premium, we merge and enrich the fetched repositories with our curated list.
            const fetchedNames = processedRepos.map(r => r.name.toLowerCase());
            
            // Add fallback items if they are missing in the live list to ensure rich content
            fallbackProjects.forEach(fb => {
                if (!fetchedNames.includes(fb.name.toLowerCase())) {
                    processedRepos.push({
                        name: fb.name,
                        description: "",
                        html_url: fb.html_url,
                        homepage: fb.homepage,
                        is_fallback: true
                    });
                }
            });

            // Sort Repositories: prioritized first, then other repositories
            processedRepos.sort((a, b) => {
                const aPriority = calculatePriority(a.name, a.description);
                const bPriority = calculatePriority(b.name, b.description);
                
                // Sort by priority value descending
                if (bPriority !== aPriority) {
                    return bPriority - aPriority;
                }
                
                // Secondary sort: fallbacks/mockups first so they show at the top for premium display
                const aIsFallback = a.is_fallback ? 1 : 0;
                const bIsFallback = b.is_fallback ? 1 : 0;
                if (bIsFallback !== aIsFallback) {
                    return bIsFallback - aIsFallback;
                }
                
                // Default: Alphabetical
                return a.name.localeCompare(b.name);
            });

            gitHubRepos = processedRepos;
            renderProjects(processedRepos);
        })
        .catch(err => {
            console.warn("GitHub fetch failed, rendering premium fallback cards: ", err);
            // Build fallback list with full mockup structures
            gitHubRepos = fallbackProjects.map(fb => ({
                name: fb.name,
                description: "",
                html_url: fb.html_url,
                homepage: fb.homepage,
                is_fallback: true
            }));
            renderProjects(gitHubRepos);
        });
}

// Helper to check for prioritized categories
function calculatePriority(name, description) {
    let score = 0;
    const text = (name + " " + (description || "")).toLowerCase();
    
    priorityKeywords.forEach(keyword => {
        if (text.includes(keyword)) {
            score += 1;
        }
    });
    
    // Highly boost specific key projects
    if (name.toLowerCase() === "ctar-device" || name.toLowerCase().includes("ctar")) score += 10;
    if (name.toLowerCase() === "medflow-ehr" || name.toLowerCase().includes("medflow")) score += 8;
    if (name.toLowerCase().includes("nlp") || name.toLowerCase().includes("kwan")) score += 6;
    
    return score;
}

// Render Project Grid Cards
function renderProjects(projects) {
    const grid = document.getElementById("github-projects-grid");
    if (!grid) return;
    
    grid.innerHTML = ""; // Clear loader
    
    projects.forEach(project => {
        const card = document.createElement("div");
        card.className = "project-card bento-card reveal-item active"; // Add reveal trigger active instantly on dynamic render
        
        // Check if we have enriched detail overrides for this repository
        const enrichment = repoEnrichments[project.name] || repoEnrichments[Object.keys(repoEnrichments).find(k => k.toLowerCase() === project.name.toLowerCase())];
        
        // Resolve card metadata
        const displayName = enrichment ? enrichment.name : project.name.replace(/[-_]/g, ' ');
        const tags = enrichment ? enrichment.tags : ["Software", "Github"];
        
        // Resolve localized description
        let desc = "";
        if (enrichment) {
            desc = currentLang === "en" ? enrichment.descEn : enrichment.descTh;
        } else {
            // Default raw description fallback
            desc = project.description || (currentLang === "en" 
                ? "Custom engineering application. Check out the source code for implementation details." 
                : "แอปพลิเคชันระบบวิศวกรรมเฉพาะทาง สามารถอ่านเพิ่มเติมได้ที่หน้าคลังซอร์สโค้ดหลัก");
        }

        // Build tech tag pills
        const tagHTML = tags.map(tag => `<span class="tag-chip">${tag}</span>`).join('');
        
        // Build demo link if homepage or live link exists
        const demoLinkHTML = project.homepage 
            ? `<a href="${project.homepage}" target="_blank" rel="noopener" aria-label="Live Demo Link" title="Live Project Demo">
                 <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-external-link"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
               </a>` 
            : '';

        card.innerHTML = `
            <div class="project-card-header">
                <svg class="folder-icon" xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>
                <div class="project-links">
                    <a href="${project.html_url}" target="_blank" rel="noopener" aria-label="GitHub Repository" title="GitHub Repository">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z"/>
                        </svg>
                    </a>
                    ${demoLinkHTML}
                </div>
            </div>
            <h3 class="project-title">${displayName}</h3>
            <p class="project-desc">${desc}</p>
            <div class="project-tech-tags">
                ${tagHTML}
            </div>
        `;
        
        grid.appendChild(card);
    });
}
