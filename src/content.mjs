// Single source of truth for every page on the site.
// Every claim is traceable to the latest CV, a hosted certificate PDF, or a public repo.
// Private operating notes live outside this repository.

export const site = {
  name: 'Khalid Alomar',
  url: 'https://xkhalid1.github.io',
  title: 'Khalid Alomar — Software, automation & autonomous systems',
  description:
    'Khalid Alomar is a Computer Science graduate in Riyadh building Python and ROS 2 software for autonomous systems and workflow automation.',
  updated: '2026-12-16',
  location: 'Riyadh, Saudi Arabia',
  email: 'khalidalomar25@gmail.com',
  phone: '+966 58 200 5216',
  phoneHref: '+966582005216',
  linkedin: 'https://www.linkedin.com/in/khalidalomar25',
  github: 'https://github.com/xKhalid1',
  cvPath: '/assets/cv/Khalid_Alomar_CV.pdf',
  certificatePath: '/assets/certs/HRDF_On_the_Job_Training_Certificate.pdf',
  currentFocus: 'Building autonomous-systems software and workflow automation.',
  openTo: [
    'Software engineering, with Python or automation at the core',
    'UAV, robotics, or autonomous-systems software',
    'Workflow automation and internal tools',
  ],
};

export const nav = [
  { href: '/projects/', label: 'Work', key: 'projects' },
  { href: '/experience/', label: 'Experience', key: 'experience' },
  { href: '/status/', label: 'Status', key: 'status' },
  { href: '/contact/', label: 'Contact', key: 'contact' },
];

export const home = {
  eyebrow: 'Khalid Alomar · Computer Science graduate · Riyadh',
  h1: 'Software for autonomous systems, with the limits left in.',
  lead:
    "I'm Khalid. I build Python and ROS 2 software for drones, automate approval workflows, and ship projects with the code and results left in the open.",
  primaryCta: { label: 'View projects', href: '/projects/' },
  secondaryCta: { label: 'Download CV', href: '/assets/cv/Khalid_Alomar_CV.pdf', download: true },
  availability: 'Open to software, automation, and UAV/robotics software roles.',
};

export const profileCard = [
  { label: 'Based', value: 'Riyadh, Saudi Arabia' },
  { label: 'Degree', value: 'BSc Computer Science, Qassim University · 2025' },
  { label: 'Training', value: 'Unmanned Systems Technologies, Tuwaiq Academy · 2026' },
  { label: 'Experience', value: 'Software Developer Trainee, Qassim University · 2025–26' },
  { label: 'Certificates', value: 'Tuwaiq · HRDF · SDAIA AI · Udemy Android/Kotlin & Web' },
];

export const stackGroups = [
  {
    title: 'Autonomy & robotics',
    note: 'Simulation-first, with the gaps documented.',
    items: [
      { name: 'ROS 2 · PX4 SITL · Gazebo Harmonic', support: 'Wingbreaker', href: '/projects/wingbreaker/' },
      { name: 'MAVSDK / MAVLink', support: 'Wingbreaker · Pothole inspection', href: '/projects/wingbreaker/' },
      { name: 'YOLO · OpenCV', support: 'Drone detection model · Pothole inspection', href: '/projects/drone-detection/' },
      { name: 'SITL / HITL · Pixhawk 6C · Raspberry Pi', support: 'Unmanned systems bootcamp', href: '/experience/#certifications' },
    ],
  },
  {
    title: 'Software & data',
    note: 'Code I can point to, or coursework I will name as such.',
    items: [
      { name: 'Python', support: 'Wingbreaker · Quran OCR · YOLO training', href: '/projects/wingbreaker/' },
      { name: 'Linux · Git · GitHub', support: 'Public repos and this site', href: '/projects/' },
      { name: 'Android · Kotlin (Android 14)', support: 'Udemy masterclass · 66.5 h · 2024', href: '/experience/#certifications' },
      { name: 'Web development', support: 'Udemy bootcamp · 61.5 h · 2024', href: '/experience/#certifications' },
      { name: 'SQL · C# · C++', support: 'Computer Science degree; no public repo yet', href: '/experience/' },
    ],
  },
  {
    title: 'AI & interfaces',
    note: 'Applied projects, not model résumés.',
    items: [
      { name: 'Scikit-learn · EasyOCR / ArabicOCR', support: 'Quran OCR web app · page classifier', href: '/projects/quran-translation/' },
      { name: 'Flask · REST APIs', support: 'Quran OCR web app · Quran.com API', href: '/projects/quran-translation/' },
      { name: 'Flutter', support: 'Quran OCR Flutter project', href: '/projects/quran-translation/' },
      { name: 'Ultralytics YOLO26n training', support: 'Drone detection model', href: '/projects/drone-detection/' },
      { name: 'Colab notebooks · results.csv', support: 'Drone detection model', href: '/projects/drone-detection/' },
    ],
  },
  {
    title: 'Automation & tooling',
    note: 'The supporting stack behind the projects.',
    items: [
      { name: 'GravityFlow · Formidable Forms', support: 'Qassim University traineeship', href: '/experience/#experience' },
      { name: 'Multi-step forms · approvals', support: 'Qassim University traineeship', href: '/experience/#experience' },
      { name: 'Docker · GitHub Actions · GHCR', support: 'Wingbreaker container + CI', href: '/projects/wingbreaker/' },
      { name: 'Technical documentation', support: 'Wingbreaker docs and this site', href: '/projects/wingbreaker/' },
    ],
  },
];

export const timeline = [
  {
    date: 'May 2026 – Sep 2026',
    role: 'Unmanned Systems Technologies Bootcamp',
    org: 'Tuwaiq Academy · Riyadh',
    body: 'ROS 2 nodes with QoS, Gazebo worlds, MAVSDK waypoint missions, flight-log analysis, YOLO detection, and SITL/HITL validation on Pixhawk 6C and Raspberry Pi.',
    href: '/experience/#certifications',
    linkLabel: 'See training certificate',
  },
  {
    date: 'Sep 2025 – Mar 2026',
    role: 'Software Developer Trainee',
    org: 'Qassim University · Buraydah',
    body: 'Built multi-step forms and approval workflows with GravityFlow and Formidable Forms, and automated internal data collection and approvals.',
    href: '/experience/#experience',
    linkLabel: 'See role & HRDF certificate',
  },
  {
    date: 'Jul 2019 – Jun 2025',
    role: 'BSc Computer Science',
    org: 'Qassim University · Al-Qassim',
    body: 'Graduation project: Quranic verse OCR and translation, now public as a Flask web app and a Flutter project.',
    href: '/projects/quran-translation/',
    linkLabel: 'View project',
  },
];

export const experiencePage = {
  eyebrow: 'Experience',
  h1: 'A short, verifiable record.',
  lead:
    'A Computer Science degree, a six-month software traineeship with an HRDF certificate, a 2026 unmanned systems bootcamp, and five certificate PDFs hosted on this page.',
  summary: [
    'Computer Science graduate with software development and workflow automation experience at Qassim University, and hands-on training in robotics and autonomous systems through Tuwaiq Academy’s Unmanned Systems Technologies Bootcamp.',
    'I work mostly in Python and Linux, with ROS 2, PX4, MAVSDK and Gazebo for autonomous missions, plus Flask and OCR for the Quran project. I like work where the result can be checked: code, logs and clear documentation.',
  ],
  roles: [
    {
      title: 'Software Developer Trainee',
      org: 'Qassim University',
      place: 'Buraydah, Saudi Arabia',
      period: 'Sep 2025 – Mar 2026',
      bullets: [
        'Developed and enhanced web applications; built multi-step forms and approval workflows using GravityFlow and Formidable Forms.',
        'Automated data collection and internal processes through multi-step form workflows, reducing manual handling.',
        'Worked with stakeholders to translate requirements into functional, user-friendly forms.',
        'Troubleshot and optimized forms for accurate data capture and smooth performance.',
      ],
      certificate: {
        label: 'HRDF On-the-Job Training Certificate (PDF)',
        href: '/assets/certs/HRDF_On_the_Job_Training_Certificate.pdf',
        note: 'Graduate Development Program · 3 Sep 2025 – 2 Mar 2026 · issued 14 Mar 2026',
      },
    },
    {
      title: 'Unmanned Systems Technologies Bootcamp',
      org: 'Tuwaiq Academy',
      place: 'Riyadh, Saudi Arabia',
      period: 'May 2026 – Sep 2026',
      bullets: [
        'Developed ROS 2 nodes (publishers, subscribers, services, actions) with QoS configurations.',
        'Built Gazebo simulation worlds and waypoint-based autonomous missions with MAVSDK/MAVLink, including flight-log analysis.',
        'Built a drone detector and interceptor using YOLO object detection with target tracking and a decision-making response.',
        'Validated the full mission pipeline through SITL and HITL demos on Pixhawk 6C and Raspberry Pi.',
      ],
      certificate: {
        label: 'Tuwaiq Certificate of Achievement (PDF)',
        href: '/assets/certs/Tuwaiq_Unmanned_Systems_Bootcamp.pdf',
        note: '267 training hours · 3 May – 3 Sep 2026 · issued 6 Sep 2026',
      },
    },
  ],
  education: {
    degree: 'Bachelor of Computer Science',
    org: 'Qassim University',
    place: 'Al-Qassim, Saudi Arabia',
    period: 'Jul 2019 – Jun 2025',
    project: 'Graduation project: Quranic verse OCR and translation (Flask web app, scikit-learn page classifier, Flutter project).',
    projectHref: '/projects/quran-translation/',
  },
  skillGroups: [
    { label: 'Programming & data', items: 'Python, C#, C++, SQL, Git, GitHub, Linux' },
    { label: 'Autonomy & robotics', items: 'ROS 2 (publishers, subscribers, services, actions, QoS), PX4, MAVSDK/MAVLink, Gazebo, waypoint missions, SITL/HITL, flight-log analysis' },
    { label: 'AI & computer vision', items: 'Scikit-learn, YOLO/OpenCV, EasyOCR/ArabicOCR, Flutter, TensorFlow (CV-listed)' },
    { label: 'Web & automation', items: 'Flask, REST APIs, GravityFlow, Formidable Forms, workflow automation' },
    { label: 'Tools', items: 'Docker, GitHub Actions, Google Colab, technical documentation' },
  ],
  languages: 'Arabic — native · English — fluent (STEP 87)',
  extra: [
    'Certificate PDFs are hosted on this site. The two Udemy certificates print my name as “Khaled Alomar”, a spelling variant used by Udemy at the time; the verification links go to Udemy’s certificate URLs.',
  ],
};

// Certifications and training. Only entries backed by a hosted PDF, an issuer
// verification link, or a public project belong here. File names match the
// hosted PDFs under assets/certs/; local source paths stay in the private notes.
export const credentials = [
  {
    id: 'tuwaiq',
    issuerShort: 'TUWAIQ',
    title: 'Unmanned Systems Technologies Bootcamp',
    subtitle: 'Certificate of Achievement · 267 training hours',
    issuer: 'Tuwaiq Academy · Riyadh',
    date: 'Sep 2026',
    isoDate: '2026-09-06',
    detail:
      'Certificate of Achievement for 267 training hours, 3 May – 3 Sep 2026, issued 6 Sep 2026. The ID number is redacted in this copy.',
    pdf: '/assets/certs/Tuwaiq_Unmanned_Systems_Bootcamp.pdf',
    pdfSize: 'PDF · 174 KB',
    image: '/assets/img/projects/tuwaiq-bootcamp.webp',
    imageAlt:
      'Tuwaiq Academy Certificate of Achievement for Khalid Hamoud Alomar: Unmanned Systems Technologies Bootcamp, 267 training hours, 3 May to 3 September 2026, issued 6 September 2026, with the ID number redacted.',
    width: 1200,
    height: 849,
    verify: null,
    projectHref: '/projects/wingbreaker/',
    projectLabel: 'Wingbreaker project',
    badge: 'PDF hosted',
    tone: 'ok',
  },
  {
    id: 'hrdf',
    issuerShort: 'HRDF',
    title: 'On-the-Job Training Certificate',
    subtitle: 'Graduate Development Program · Qassim University',
    issuer: 'Human Resources Development Fund (HRDF)',
    date: 'Mar 2026',
    isoDate: '2026-03-14',
    detail:
      'Training from 3 Sep 2025 to 2 Mar 2026, issued 14 Mar 2026. Graduate Development Program at Qassim University.',
    pdf: '/assets/certs/HRDF_On_the_Job_Training_Certificate.pdf',
    pdfSize: 'PDF · 705 KB',
    image: '/assets/img/projects/hrdf-certificate.webp',
    imageAlt:
      'HRDF On-the-Job Training Certificate for Khalid Alomar, Graduate Development Program at Qassim University, 3 September 2025 to 2 March 2026, issued 14 March 2026.',
    width: 1200,
    height: 675,
    verify: null,
    badge: 'PDF hosted',
    tone: 'ok',
  },
  {
    id: 'sdai-ai',
    issuerShort: 'SDAIA',
    title: 'Fundamentals of Artificial Intelligence',
    subtitle: 'Certificate of Achievement',
    issuer: 'Saudi Data and AI Authority (SDAIA)',
    date: 'Jul 2025',
    isoDate: '2025-07-08',
    detail:
      'Completed the course on 8 July 2025 as part of the SDAIA Initiative for Million Saudi into AI (Saudi Data and AI Authority).',
    pdf: '/assets/certs/SDAIA_Fundamentals_of_AI.pdf',
    pdfSize: 'PDF · 734 KB',
    image: '/assets/img/projects/sdai-fundamentals-ai.webp',
    imageAlt:
      'SDAIA Certificate of Achievement for Khalid Hamoud M Alomar: Fundamentals of Artificial Intelligence, completed 8 July 2025 as part of the SDAIA Initiative for Million Saudi into AI.',
    width: 1200,
    height: 849,
    verify: null,
    badge: 'PDF hosted',
    tone: 'ok',
  },
  {
    id: 'udemy-android-kotlin',
    issuerShort: 'UDEMY',
    title: 'The Complete Android 14 & Kotlin Development Masterclass',
    subtitle: 'Certificate of Completion · 66.5 total hours',
    issuer: 'Udemy · Denis Panjuta, Tutorials.eu',
    date: 'Aug 2024',
    isoDate: '2024-08-19',
    detail:
      'Certificate no. UC-9552715f-79f2-4e16-800d-46295aba570f, issued to Khaled Alomar on 19 Aug 2024.',
    pdf: '/assets/certs/Udemy_Android_Kotlin_Masterclass.pdf',
    pdfSize: 'PDF · 227 KB',
    image: '/assets/img/projects/udemy-android-kotlin.webp',
    imageAlt:
      'Udemy Certificate of Completion for Khaled Alomar: The Complete Android 14 & Kotlin Development Masterclass, dated 19 August 2024, 66.5 total hours.',
    width: 1200,
    height: 893,
    verify: 'https://ude.my/UC-9552715f-79f2-4e16-800d-46295aba570f',
    verifyLabel: 'Verify on Udemy',
    badge: 'PDF + verify link',
    tone: 'ok',
  },
  {
    id: 'udemy-web-development',
    issuerShort: 'UDEMY',
    title: 'The Complete 2024 Web Development Bootcamp',
    subtitle: 'Certificate of Completion · 61.5 total hours',
    issuer: 'Udemy · Dr. Angela Yu',
    date: 'Jul 2024',
    isoDate: '2024-07-29',
    detail:
      'Certificate no. UC-b2daa986-7442-46fc-95f6-b9d9e0afc695, issued to Khaled Alomar on 29 July 2024.',
    pdf: '/assets/certs/Udemy_Web_Development_Bootcamp.pdf',
    pdfSize: 'PDF · 211 KB',
    image: '/assets/img/projects/udemy-web-development.webp',
    imageAlt:
      'Udemy Certificate of Completion for Khaled Alomar: The Complete 2024 Web Development Bootcamp, dated 29 July 2024, 61.5 total hours.',
    width: 1200,
    height: 893,
    verify: 'https://ude.my/UC-b2daa986-7442-46fc-95f6-b9d9e0afc695',
    verifyLabel: 'Verify on Udemy',
    badge: 'PDF + verify link',
    tone: 'ok',
  },
];

// ---------------------------------------------------------------------------
// Projects (kept only where there is public code or a documented build)
// ---------------------------------------------------------------------------

export const projects = [
  {
    slug: 'wingbreaker',
    order: 1,
    featured: true,
    name: 'Wingbreaker',
    category: 'Autonomy',
    period: 'Aug – Dec 2026',
    status: { label: 'SITL mission stack · perception open', tone: 'warn' },
    cardSummary:
      'A fixed-wing counter-UAV simulation on ROS 2, PX4 and Gazebo: patrol, attempt detection, hold a 100 m standoff orbit, gate engagement behind approval, and report. The mission loop works in SITL; the detector does not yet.',
    h1: 'Wingbreaker: a counter-UAV mission stack that knows its own limits',
    summary:
      'Fixed-wing interceptor simulation on ROS 2 Humble, PX4 SITL and Gazebo Harmonic. A mission brain, standoff-orbit guidance, a 2-axis nose turret and one approval gate, with the perception gap stated clearly.',
    role: 'Fork contributor: built the interceptor stack, guidance, turret sim, approval paths, container/CI and docs',
    stack: ['Python', 'ROS 2 Humble', 'PX4 SITL', 'Gazebo Harmonic', 'MAVSDK', 'YOLO', 'Docker', 'GitHub Actions'],
    repo: 'https://github.com/xKhalid1/Wing_Braker_UAV',
    links: [
      { label: 'GitHub repository', href: 'https://github.com/xKhalid1/Wing_Braker_UAV' },
      { label: 'Fork parent: Ziyadalshrani507', href: 'https://github.com/Ziyadalshrani507/Wing_Braker_UAV' },
      { label: 'Earlier prototype: UAV_Project', href: 'https://github.com/xKhalid1/UAV_Project' },
    ],
    facts: [
      { label: 'Period', value: 'Aug – Dec 2026' },
      { label: 'My work', value: 'Interceptor stack, guidance, turret sim, approval paths, Docker + CI, docs' },
      { label: 'Origin', value: 'Fork of Ziyadalshrani507/Wing_Braker_UAV (Apache-2.0)' },
      { label: 'Status', value: 'Guidance, orbit, turret aiming and approval paths exercised in SITL; target perception is the open problem' },
      { label: 'Runtime', value: 'ROS 2 Humble · PX4 SITL · Gazebo Harmonic · Python' },
    ],
    overview: `
      <p>Wingbreaker is a study in closing a loop safely. A fixed-wing UAV patrols GPS waypoints over a runway world. A YOLO detector watches the nose-turret camera. If the brain accepts a detection, the aircraft does not fly at the intruder; it rendezvouses on a <strong>100&nbsp;m standoff circle</strong>, enters tangentially and orbits while the turret tracks. A human on the dashboard, an LLM node, or <code>auto</code> mode can approve the next step. The engagement itself is simulated.</p>
      <p>The design principle is that perception never commands the vehicle. The detector publishes estimates; only the mission brain decides where to fly, and every approver calls the same <code>/request_interception</code> service. At 15–60 m a 0.5 m drone is a 1–2 px speck through the 2.0 rad lens, so the detector still locks onto scenery rather than the intruder. Guidance, turret aiming and the approval gate work in SITL; target perception is the open problem.</p>
    `,
    built: [
      {
        title: 'Mission brain and state machine',
        body: 'A readable state machine: idle, connecting, patrol, lock, decision, engage, report. Timeouts on lock and decision, target-loss handling that returns to patrol, and a report that records who approved and where the target was.',
      },
      {
        title: 'Standoff orbit and target binding',
        body: 'A 12-point orbit at 100 m, entered at the nearest point with tangent arrival yaw. A waypoint is streamed every 4 s. Once locked, the mission binds to one target: association radius, confidence floor, EMA smoothing, and an 8 s loss timeout.',
      },
      {
        title: 'Nose turret and night sensors',
        body: 'A 2-axis nose turret replaces the stock gimbal, carrying a 1280×720 RGB camera, 640×512 thermal camera, 3-ray laser rangefinder and IR illuminator. The detector folds achieved turret aim into its pixel-to-GPS estimate.',
      },
      {
        title: 'Approval gate and operator surface',
        body: 'Human approval by default through the web dashboard; an optional LLM approver with a mock safety fallback; auto mode only for simulation. QGroundControl is available in-browser through a noVNC tab.',
      },
      {
        title: 'Simulation worlds and Pi mode',
        body: 'Day and night runway worlds, an X500 intruder model, launch files, and a Raspberry Pi camera bridge that replaces the simulator with HTTP frames and detections.',
      },
      {
        title: 'Container, CI and documentation',
        body: 'A Dockerfile for ROS 2 Humble + Gazebo Harmonic + PX4 SITL, a compose setup with host networking, a GitHub Actions workflow that builds and publishes the image to GHCR on every push to main, and six reader-facing docs.',
      },
    ],
    media: [
      {
        src: '/assets/img/projects/wingbreaker-architecture.webp',
        alt: 'System architecture diagram: camera and detector feed the brain, which sends fly-to-GPS goals to flight_node and fire requests to engagement_node; safety_node and web_dashboard hang off the brain.',
        caption: 'Architecture from the repo README (Dec 2026). Perception publishes estimates; the brain decides where to fly. The diagram’s “gimbal camera” label predates the nose-turret swap.',
        width: 1200,
        height: 592,
        tone: 'dark',
      },
      {
        src: '/assets/img/projects/wingbreaker-takeoff.webp',
        alt: 'Animated clip of the fixed-wing aircraft lifting off from the runway in the Gazebo simulation.',
        caption: 'Takeoff in the runway world, Gazebo Harmonic. Animated WebP from the repo’s takeoff clip, shown at reduced frame rate to keep the page light.',
        width: 600,
        height: 338,
        tone: 'dark',
        lazy: true,
      },
      {
        src: '/assets/img/projects/wingbreaker-real-detection.webp',
        alt: 'Photo of a laptop screen showing the YOLO detector boxing a real quadcopter held indoors, labelled drone 92%.',
        caption: 'The bundled weights on a real quadcopter, static ground camera, close range, daylight. This is not airborne detection at 15–60 m.',
        width: 720,
        height: 1280,
        tone: 'dark',
        lazy: true,
        narrow: true,
      },
    ],
    credit: 'Forked from Ziyadalshrani507/Wing_Braker_UAV. Upstream created the initial autonomy stack; the interceptor stack, standoff guidance, turret integration, container/CI and current docs were developed in this fork.',
  },

  {
    slug: 'pothole-inspection',
    order: 2,
    featured: false,
    name: 'Pothole inspection',
    category: 'Autonomy',
    period: 'May – Jun 2026',
    status: { label: 'Bootcamp project · video + Gazebo', tone: 'info' },
    cardSummary:
      'A drone inspection loop for road potholes: YOLO flags a pothole in a video feed, the mission pauses, descends, orbits for a closer look, then resumes. A Gazebo world tests the same behaviour with simulated detections.',
    h1: 'Pothole inspection: pause, look closer, resume',
    summary:
      'A two-part UAV inspection project from the Tuwaiq Academy bootcamp. Part one runs YOLO over a recorded camera feed; part two tests the inspection manoeuvre in a custom Gazebo world with simulated detections.',
    role: 'Repo owner · Python, MAVSDK, Gazebo',
    stack: ['Python', 'MAVSDK', 'YOLO', 'OpenCV', 'PX4 SITL', 'Gazebo'],
    repo: 'https://github.com/xKhalid1/drone_pothole_detection',
    links: [{ label: 'GitHub repository', href: 'https://github.com/xKhalid1/drone_pothole_detection' }],
    facts: [
      { label: 'Period', value: 'May – Jun 2026 (repo created 31 May, last push 18 Jun)' },
      { label: 'Context', value: 'Tuwaiq Academy Unmanned Systems Technologies bootcamp' },
      { label: 'Code', value: 'Public repo: detection script, mission helpers, Gazebo world and model assets' },
      { label: 'Scope', value: 'Video-feed detection and a Gazebo scenario; no live-flight test and no repo metrics' },
    ],
    overview: `
      <p>The idea is simple to describe and fiddly to make safe: a drone on a waypoint mission notices a pothole, stops the route, takes a closer look, and then continues. The repo splits that into two testable pieces.</p>
      <p><strong>Part 1</strong> plays a pre-recorded video as the onboard camera feed. A YOLO model looks at every tenth frame; a detection above the 0.85 confidence threshold triggers the inspection. <strong>Part 2</strong> removes the model from the loop and fires simulated pothole events in Gazebo, so the pause → descend → orbit → climb → resume sequence can be tested on its own.</p>
    `,
    diagram: {
      title: 'The inspection loop, as described in the README',
      caption: 'Schematic drawn from the repo README, not a screenshot of an unrecorded demo.',
      steps: ['Waypoint patrol', 'Pothole detected', 'Pause mission', 'Descend', 'Orbit target', 'Climb & resume'],
      note: 'A 500-frame cooldown stops the same pothole from triggering repeated inspections.',
    },
    built: [
      {
        title: 'Video-feed detection',
        body: 'YOLO inference with OpenCV over a recorded road video, a confidence threshold of 0.85 to cut false positives from road texture, and annotated frames shown during the run.',
      },
      {
        title: 'Mission pause and inspection manoeuvre',
        body: 'On a trigger, the mission pauses, the aircraft descends, orbits the location using MAVSDK actions, returns to its original altitude and resumes the route.',
      },
      {
        title: 'Gazebo scenario without the model',
        body: 'A custom road world, X500 model with gimbal and depth camera, and a scenario script that simulates pothole events. This isolates the flight behaviour from the detector.',
      },
      {
        title: 'Concurrency and duplicate handling',
        body: 'Detection, flight control and telemetry run as concurrent tasks, with a 500-frame cooldown so one pothole does not restart the inspection every few frames.',
      },
    ],
    media: [],
  },

  {
    slug: 'drone-detection',
    order: 3,
    featured: false,
    name: 'Drone detection model',
    category: 'AI',
    period: 'Aug 2026',
    status: { label: 'Trained model · validation only', tone: 'ok' },
    cardSummary:
      'A YOLO26n detector trained for 60 epochs on a Roboflow drone dataset: 0.970 mAP@0.50 and 0.600 mAP@0.50:0.95 on its validation split. Good aggregate numbers, with a visible domain gap in the sample predictions.',
    h1: 'Drone detection model: good validation numbers, careful reading',
    summary:
      'A single-class YOLO26n detector trained in a Colab notebook, with weights, curves and logs published together. Best checkpoint: 0.970 mAP@0.50 and 0.600 mAP@0.50:0.95 on the run’s validation split.',
    role: 'Model training and packaging (notebook adapted from a public YOLO training workflow)',
    stack: ['Python', 'Ultralytics YOLO26n', 'Roboflow', 'Google Colab', 'PyTorch'],
    repo: 'https://github.com/xKhalid1/Drone_Detection_Model_Yolo26',
    links: [
      { label: 'GitHub repository', href: 'https://github.com/xKhalid1/Drone_Detection_Model_Yolo26' },
      { label: 'Training notebook', href: 'https://github.com/xKhalid1/Drone_Detection_Model_Yolo26/blob/main/Train_YOLO_Models.ipynb' },
    ],
    facts: [
      { label: 'Period', value: 'Aug 2026' },
      { label: 'Model', value: 'YOLO26n, single class: drone' },
      { label: 'Training', value: '60 epochs · 640 px images · batch 16' },
      { label: 'Dataset', value: 'Roboflow drone dataset v1, downloaded in the notebook; not stored in the repo' },
      { label: 'Published', value: 'Weights, notebook, args.yaml, results.csv, curves and prediction batches' },
    ],
    metrics: [
      { label: 'mAP@0.50', value: '0.970', note: 'best, epoch 57' },
      { label: 'mAP@0.50:0.95', value: '0.600', note: 'best, epoch 57' },
      { label: 'Precision', value: '0.953', note: 'best, epoch 56' },
      { label: 'Recall', value: '0.954', note: 'best, epoch 59' },
    ],
    overview: `
      <p>This is the smallest useful version of a drone detector: take a public Roboflow dataset of drone images, export it in YOLO format, fine-tune a nano model, and publish everything needed to check the result. The run used <code>yolo26n.pt</code> for 60 epochs at 640 px with batch size 16.</p>
      <p>The numbers below come from the run’s <code>results.csv</code> and are visible in its training curves. They are validation numbers from one training run: good aggregate scores, while the sample predictions show tiny targets, low-confidence boxes and the domain gap that appears in the Wingbreaker simulation.</p>
    `,
    built: [
      {
        title: 'Dataset and training run',
        body: 'Downloaded a single-class Roboflow drone dataset in YOLO26 format inside Colab, then trained yolo26n for 60 epochs at 640 px with batch 16.',
      },
      {
        title: 'Metrics and artefacts',
        body: 'Published args.yaml, results.csv, PR and F1 curves, confusion matrices, training batches, validation predictions and the trained weights (my_model(1).pt).',
      },
      {
        title: 'Reproducible record',
        body: 'Every headline metric on this page can be recomputed from results.csv. Wingbreaker carries the same detector family into a simulated mission stack.',
      },
    ],
    media: [
      {
        src: '/assets/img/projects/yolo-results.webp',
        alt: 'Training plots from the YOLO run showing box, classification and l1 losses falling while precision, recall and mAP rise over 60 epochs.',
        caption: 'Training and validation curves from the run (results.png). Validation mAP@0.50:0.95 levels off near 0.60.',
        width: 1400,
        height: 700,
        tone: 'light',
        lazy: true,
      },
      {
        src: '/assets/img/projects/yolo-pr-curve.webp',
        alt: 'Precision-recall curve for the drone class, with average precision 0.970 at IoU 0.50.',
        caption: 'Precision–recall curve. The single class scores 0.970 mAP@0.50; this curve says nothing about box tightness at stricter IoU thresholds.',
        width: 1000,
        height: 667,
        tone: 'light',
        lazy: true,
      },
      {
        src: '/assets/img/projects/yolo-val-pred.webp',
        alt: 'Validation batch of sixteen images with predicted drone boxes and confidence scores. Targets are tiny; some boxes sit on masts, trees or buildings.',
        caption: 'Validation batch predictions (val_batch0_pred.jpg). Tiny targets, some low-confidence boxes, and the first hint of the clutter problem that shows up in SITL.',
        width: 1200,
        height: 1200,
        tone: 'light',
        lazy: true,
        wide: true,
      },
    ],
  },

  {
    slug: 'quran-translation',
    order: 4,
    featured: false,
    name: 'Quranic verse translation',
    category: 'AI',
    period: '2024 – 2025',
    status: { label: 'Graduation project · public repos', tone: 'ok' },
    cardSummary:
      'A Flask + OCR web app that reads a Quran page from an image, predicts its page with a TF-IDF + linear SVM classifier, and fetches the matching translation from the Quran.com API. A Flutter Android project is public alongside it.',
    h1: 'Quranic verse translation: from image to page translation',
    summary:
      'My graduation project at Qassim University. The public web repo takes an image, extracts Arabic text with OCR, matches it to a Quran page with a scikit-learn classifier, and pulls the page translation from the Quran.com API. A Flutter repo holds the Android project scaffold.',
    role: 'Graduation project · Qassim University',
    stack: ['Python', 'Flask', 'EasyOCR / ArabicOCR', 'Scikit-learn', 'PIL', 'Quran.com API', 'Flutter'],
    repo: 'https://github.com/xKhalid1/ocrwebview',
    links: [
      { label: 'Web app repo: ocrwebview', href: 'https://github.com/xKhalid1/ocrwebview' },
      { label: 'Flutter repo: QuranOCRFlutter', href: 'https://github.com/xKhalid1/QuranOCRFlutter' },
    ],
    facts: [
      { label: 'Period', value: '2024 – 2025' },
      { label: 'Context', value: 'Graduation project · Qassim University' },
      { label: 'Web repo', value: 'Flask app: upload, OCR, TF-IDF + SVM page classifier, Quran.com translation' },
      { label: 'Flutter repo', value: 'Android project scaffold (quran_ocr_app); app source not included yet' },
      { label: 'Scope', value: 'Public code; no hosted live demo or accuracy benchmark' },
    ],
    overview: `
      <p>My graduation project at Qassim University, now public as two repositories. The Flask web app accepts an image of a Quran page, preprocesses it with PIL, splits it into three strips and runs Arabic OCR. A scikit-learn linear SVM over TF-IDF features compares the extracted text with a page dictionary to predict the page number; the app then fetches that page’s translation from the Quran.com API and renders it alongside the uploaded image.</p>
      <p>The Flutter repository (<code>QuranOCRFlutter</code>) is the Android project scaffold for the same idea. It currently contains the project metadata (<code>pubspec.yaml</code>, plugin files and analysis options) rather than the app source, so the web app is the public implementation to read first.</p>
    `,
    diagram: {
      title: 'How the public web app works',
      caption: 'Drawn from main.py and ML_script.py in xKhalid1/ocrwebview, not a screenshot.',
      steps: ['Upload page image', 'PIL preprocess + 3-strip OCR', 'TF-IDF + linear SVM page match', 'Quran.com API translation', 'Flask result page'],
      note: 'Page lookup uses Dict.json and scikit-learn; translations come from the Quran.com API (translation id 20).',
    },
    built: [
      {
        title: 'Image preprocessing and OCR',
        body: 'PIL opens the upload, corrects EXIF orientation, converts it to grayscale, boosts contrast by 1.75× and splits it into three horizontal strips. ArabicOCR/EasyOCR extracts the words into ocr_results.txt.',
      },
      {
        title: 'Page classifier',
        body: 'TF-IDF vectorises page texts from Dict.json, and a linear SVM (SVC, kernel="linear") predicts the Quran page number from the OCR text.',
      },
      {
        title: 'Translation retrieval',
        body: 'Requests the page from api.quran.com/api/v4/verses/by_page/{page}?language=en&translations=20, cleans footnote markup with BeautifulSoup, and writes translation.txt.',
      },
      {
        title: 'Flask web app',
        body: 'Routes for the upload form and result page, static CSS, and a Railway config that starts the app with gunicorn. A commented PIN gate remains in the code but is disabled.',
      },
    ],
    media: [],
  },
];

export const projectBySlug = Object.fromEntries(projects.map((p) => [p.slug, p]));

export const statusPage = {
  eyebrow: 'Status',
  h1: 'Site status.',
  lead:
    'Recorded results from the scheduled check that fetches the main pages of this site twice an hour. It records HTTP status, page markers, response time and TLS certificate expiry. It does not track visitors.',
};

export const contact = {
  eyebrow: 'Contact',
  h1: 'Let’s talk about the role.',
  lead:
    'I’m looking for software engineering, automation, or UAV/robotics software roles where careful work and clear documentation matter. Email is the fastest way to reach me.',
};
