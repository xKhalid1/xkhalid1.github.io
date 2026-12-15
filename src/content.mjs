// Single source of truth for every page on the site.
// Every claim here is traceable to the latest CV, the HRDF certificate, or a public repo.
// See the private review notes for the evidence table and open questions.

export const site = {
  name: 'Khalid Alomar',
  url: 'https://xkhalid1.github.io',
  title: 'Khalid Alomar — Software, automation & autonomous systems',
  description:
    'Khalid Alomar is a Computer Science graduate in Riyadh building Python and ROS 2 software for autonomous systems and automation, and running this site with explicit SRE practice.',
  updated: '2026-12-16',
  location: 'Riyadh, Saudi Arabia',
  email: 'khalidalomar25@gmail.com',
  phone: '+966 58 200 5216',
  phoneHref: '+966582005216',
  linkedin: 'https://www.linkedin.com/in/khalidalomar25',
  github: 'https://github.com/xKhalid1',
  cvPath: '/assets/cv/Khalid_Alomar_CV.pdf',
  certificatePath: '/assets/certs/HRDF_On_the_Job_Training_Certificate.pdf',
  currentFocus: 'Building autonomous-systems software, and running this site as a small production service.',
  openTo: [
    'Software engineering, with Python or automation at the core',
    'UAV, robotics, or autonomous-systems software',
    'Reliability-minded engineering or junior platform roles',
  ],
};

export const nav = [
  { href: '/projects/', label: 'Work', key: 'projects' },
  { href: '/experience/', label: 'Experience', key: 'experience' },
  { href: '/reliability/', label: 'Reliability', key: 'reliability' },
  { href: '/contact/', label: 'Contact', key: 'contact' },
];

export const home = {
  eyebrow: 'Khalid Alomar · Computer Science graduate · Riyadh',
  h1: 'Software for autonomous systems, with the limits left in.',
  lead:
    "I'm Khalid. I build Python and ROS 2 software for drones, automate approval workflows, and run this site like a small production service: explicit objectives, CI gates, synthetic checks, and a runbook.",
  primaryCta: { label: 'Read the project dossiers', href: '/projects/' },
  secondaryCta: { label: 'Download CV', href: '/assets/cv/Khalid_Alomar_CV.pdf', download: true },
  availability: 'Open to software, automation, and UAV/robotics software roles.',
};

export const stats = [
  { value: '06', label: 'Project dossiers', note: 'Each with code or evidence, and limits' },
  { value: '0', label: 'Cookies or trackers', note: 'Self-hosted fonts; no analytics' },
  { value: '99.9%', label: 'Availability target', note: 'Measured by 30-minute checks' },
  { value: '87', label: 'STEP English score', note: 'Arabic native · English fluent' },
];

export const profileCard = [
  { label: 'Based', value: 'Riyadh, Saudi Arabia' },
  { label: 'Degree', value: 'BSc Computer Science, Qassim University · 2025' },
  { label: 'Training', value: 'Unmanned Systems Technologies, Tuwaiq Academy · 2026' },
  { label: 'Experience', value: 'Software Developer Trainee, Qassim University · 2025–26' },
  { label: 'Certificates', value: 'SDAIA AI · Udemy Android/Kotlin · Udemy Web Development · HRDF' },
];

export const stackGroups = [
  {
    title: 'Autonomy & robotics',
    note: 'Simulation-first, with the gaps documented.',
    items: [
      { name: 'ROS 2 · PX4 SITL · Gazebo Harmonic', evidence: 'Wingbreaker', href: '/projects/wingbreaker/' },
      { name: 'MAVSDK / MAVLink', evidence: 'Wingbreaker · Pothole inspection', href: '/projects/wingbreaker/' },
      { name: 'YOLO · OpenCV', evidence: 'Drone detection model · Pothole inspection', href: '/projects/drone-detection/' },
      { name: 'SITL / HITL · Pixhawk 6C · Raspberry Pi', evidence: 'Bootcamp training', href: '/experience/' },
    ],
  },
  {
    title: 'Software & data',
    note: 'Code I can point to, or coursework I will name as such.',
    items: [
      { name: 'Python', evidence: 'Wingbreaker · YOLO training · Django app', href: '/projects/wingbreaker/' },
      { name: 'Django · SQLite · SQL', evidence: 'Campus library app', href: '/projects/django-library/' },
      { name: 'Linux · Git · GitHub', evidence: 'Public repos and this site', href: '/projects/' },
      { name: 'Android · Kotlin (Android 14)', evidence: 'Udemy masterclass · 66.5 h · 2024', href: '/experience/#certifications' },
      { name: 'Web development', evidence: 'Udemy bootcamp · 61.5 h · 2024', href: '/experience/#certifications' },
      { name: 'C# · C++', evidence: 'Computer Science degree; no public repo yet', href: '/experience/' },
    ],
  },
  {
    title: 'AI & interfaces',
    note: 'Applied projects, not model résumés.',
    items: [
      { name: 'TensorFlow · Scikit-learn · EasyOCR', evidence: 'Quranic verse translation', href: '/projects/quran-translation/' },
      { name: 'Flutter', evidence: 'Quranic verse translation', href: '/projects/quran-translation/' },
      { name: 'Ultralytics YOLO26n training', evidence: 'Drone detection model', href: '/projects/drone-detection/' },
      { name: 'Colab notebooks · results.csv', evidence: 'Drone detection model', href: '/projects/drone-detection/' },
    ],
  },
  {
    title: 'Automation & operations',
    note: 'Where the reliability habit comes from.',
    items: [
      { name: 'GravityFlow · Formidable Forms', evidence: 'Approval workflows', href: '/projects/campus-workflows/' },
      { name: 'Multi-step forms · approvals', evidence: 'Approval workflows', href: '/projects/campus-workflows/' },
      { name: 'Docker · GitHub Actions · GHCR', evidence: 'Wingbreaker container + CI', href: '/projects/wingbreaker/' },
      { name: 'SLOs · synthetic checks · runbook', evidence: 'How this site is run', href: '/reliability/' },
    ],
  },
];

export const timeline = [
  {
    date: 'May 2026 – Sep 2026',
    role: 'Unmanned Systems Technologies Bootcamp',
    org: 'Tuwaiq Academy · Riyadh',
    body: 'ROS 2 nodes with QoS, Gazebo worlds, MAVSDK waypoint missions, flight-log analysis, YOLO detection, and SITL/HITL validation on Pixhawk 6C and Raspberry Pi.',
    href: '/experience/',
    linkLabel: 'See training details',
  },
  {
    date: 'Sep 2025 – Mar 2026',
    role: 'Software Developer Trainee',
    org: 'Qassim University · Buraydah',
    body: 'Built multi-step forms and approval workflows with GravityFlow and Formidable Forms, and automated internal data collection and approvals.',
    href: '/projects/campus-workflows/',
    linkLabel: 'Read the case study',
  },
  {
    date: 'Jul 2019 – Jun 2025',
    role: 'BSc Computer Science',
    org: 'Qassim University · Al-Qassim',
    body: 'Graduation project: AI-based Quranic verses meaning translation using OCR, machine learning and a Flutter interface.',
    href: '/projects/quran-translation/',
    linkLabel: 'Read the project',
  },
];

export const reliabilityPillars = [
  {
    label: 'SLO',
    title: 'Objectives with an error budget',
    body: '99.9% monthly availability for pages, a p95 response target, and a written policy for what happens when the budget is spent.',
    href: '/reliability/#objectives',
  },
  {
    label: 'CI',
    title: 'Gates before anything ships',
    body: 'Build, content tests, link and asset checks, performance budgets, banned-claim checks, and a drift check on committed output.',
    href: '/reliability/#pipeline',
  },
  {
    label: 'OBS',
    title: 'Synthetic checks every 30 minutes',
    body: 'A scheduled GitHub Action checks five pages for status, content and latency, then commits the result to this repo.',
    href: '/reliability/#monitoring',
  },
  {
    label: 'OPS',
    title: 'A runbook, not a memory',
    body: 'Rollback, broken-link triage, CV updates, DNS/TLS checks and an incident template are written down in the public repo.',
    href: '/reliability/#runbook',
  },
];

export const experiencePage = {
  eyebrow: 'Experience',
  h1: 'A short, verifiable record.',
  lead:
    'A Computer Science degree, a six-month software traineeship with an HRDF certificate, a 2026 unmanned systems bootcamp, and four certificate PDFs hosted on this page. The details below stay close to what the documents and repos support.',
  summary: [
    'Computer Science graduate with software development and workflow automation experience at Qassim University, and hands-on training in robotics and autonomous systems through Tuwaiq Academy’s Unmanned Systems Technologies Bootcamp.',
    'I work mostly in Python and Linux, with ROS 2, PX4, MAVSDK and Gazebo for autonomous missions. I like work where the result can be checked: tests, logs, documented limits and a runbook.',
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
      evidence: {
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
      evidence: {
        label: 'Project evidence: Wingbreaker + Pothole inspection',
        href: '/projects/wingbreaker/',
        note: 'Training completed May–Sep 2026; no Tuwaiq certificate PDF is hosted yet. Project evidence is linked instead.',
      },
    },
  ],
  education: {
    degree: 'Bachelor of Computer Science',
    org: 'Qassim University',
    place: 'Al-Qassim, Saudi Arabia',
    period: 'Jul 2019 – Jun 2025',
    project: 'Graduation project: AI-based Quranic Verses Meaning Translation (OCR, machine learning, Flutter interface).',
    projectHref: '/projects/quran-translation/',
  },
  skillGroups: [
    { label: 'Programming & data', items: 'Python, C#, C++, SQL, Git, GitHub, Linux' },
    { label: 'Autonomy & robotics', items: 'ROS 2 (publishers, subscribers, services, actions, QoS), PX4, MAVSDK/MAVLink, Gazebo, waypoint missions, SITL/HITL, flight-log analysis' },
    { label: 'AI & computer vision', items: 'YOLO/OpenCV, TensorFlow, Scikit-learn, EasyOCR, Flutter' },
    { label: 'Web & automation', items: 'GravityFlow, Formidable Forms, workflow automation, Django/SQLite (coursework)' },
    { label: 'Operations', items: 'Docker, GitHub Actions, CI checks, SLOs, synthetic monitoring, technical documentation' },
  ],
  languages: 'Arabic — native · English — fluent (STEP 87)',
  principles: [
    { title: 'Write down what does not work', body: 'Wingbreaker’s README says plainly that the mission logic works and the perception does not. That is more useful to a team than a demo that hides the gap.', href: '/projects/wingbreaker/' },
    { title: 'Put one gate in front of risky actions', body: 'In the interceptor, the dashboard, LLM node and CLI all approve through the same service. One place to audit, one place to refuse.', href: '/projects/wingbreaker/#reliability' },
    { title: 'Measure before repeating a claim', body: 'The YOLO page shows the training run’s best and weaker metrics, plus a validation batch where boxes are not perfect. Numbers need context.', href: '/projects/drone-detection/' },
    { title: 'Keep a runbook', body: 'This site’s rollback, checks, ownership and limits are documented in the repo, so a future me does not have to remember them.', href: '/reliability/' },
  ],
  extra: [
    'Certificate PDFs are hosted on this site. The two Udemy certificates print my name as “Khaled Alomar”, a spelling variant used by Udemy at the time; the verification links go to Udemy’s certificate URLs.',
    'The Tuwaiq Academy bootcamp is listed as training with project evidence. No Tuwaiq certificate PDF is hosted yet; I will add it when it is issued.',
  ],
};

// Certifications and training. Only entries backed by a PDF, an issuer
// verification link, or public project evidence belong here. File names match
// the hosted PDFs under assets/certs/; local source paths stay in the private notes.
export const credentials = [
  {
    id: 'hrdf',
    issuerShort: 'HRDF',
    title: 'On-the-Job Training Certificate',
    subtitle: 'Graduate Development Program · Qassim University',
    issuer: 'Human Resources Development Fund (HRDF)',
    date: 'Mar 2026',
    isoDate: '2026-03-14',
    detail:
      'Training from 3 Sep 2025 to 2 Mar 2026 as مصمم برامج (programs designer), issued 14 Mar 2026. My CV lists the role as Software Developer Trainee.',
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
  {
    id: 'tuwaiq',
    issuerShort: 'TUWAIQ',
    title: 'Unmanned Systems Technologies Bootcamp',
    subtitle: 'Training completed · May – Sep 2026',
    issuer: 'Tuwaiq Academy · Riyadh',
    date: 'Sep 2026',
    isoDate: null,
    detail:
      'Hands-on training in ROS 2, PX4, MAVSDK/MAVLink, Gazebo, YOLO detection and SITL/HITL validation. The bootcamp certificate PDF has not been issued or provided yet, so this card links to the project evidence instead.',
    pdf: null,
    pdfSize: null,
    image: null,
    imageAlt: null,
    width: 0,
    height: 0,
    verify: null,
    evidenceHref: '/projects/wingbreaker/',
    evidenceLabel: 'Wingbreaker dossier',
    badge: 'Project evidence',
    tone: 'info',
  },
];

// ---------------------------------------------------------------------------
// Projects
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
      'Fixed-wing interceptor simulation on ROS 2 Humble, PX4 SITL and Gazebo Harmonic. A mission brain, standoff-orbit guidance, a 2-axis nose turret and one approval gate, with the perception gap written down instead of hidden.',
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
      <p>The design principle is that perception never commands the vehicle. The detector publishes estimates; only the mission brain decides where to fly, and every approver calls the same <code>/request_interception</code> service. That separation is what makes the failure honest: the guidance and approval logic can be tested even while the detector is still unreliable.</p>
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
    honest: {
      intro:
        'The repository’s own README opens with “the mission logic works, the perception does not.” This page keeps that framing.',
      works: [
        'Guidance, the 100 m standoff orbit, turret aiming, target binding and both approval paths are exercised in SITL.',
        'The approval gate is centralised: dashboard, LLM node and CLI all go through <code>/request_interception</code>; the default is a human click.',
        'The stack is packaged: headless Gazebo, day/night worlds, dashboard, Pi camera mode, container image and CI build.',
      ],
      limits: [
        '<strong>Perception is not solved.</strong> At 15–60 m a 0.5 m drone is a 1–2 px speck through the 2.0 rad lens, the aircraft’s nose enters the top of frame, and boxes of 100+ px correspond to ~12 m objects such as masts. The simulation has not produced a real interception demo.',
        '<strong>Engagement is simulated.</strong> There is no weapon code. Real autonomous counter-UAV flight is heavily regulated; this is a simulation study of perception, pursuit guidance and approval gating.',
        '<strong>The bundled weights are narrow.</strong> They were trained on close-range daylight drone photos and checked against a real quadcopter from a static ground camera. Airborne detection at range and low light are outside training conditions.',
        '<strong>One policy point, not a hard interlock.</strong> <code>/fire</code> does not check <code>/authorize</code> itself; approval is enforced upstream in the brain. That is a documented single point of policy. A hard interlock belongs in the engagement service too.',
      ],
    },
    reliability: [
      {
        title: 'Fail-safe paths and timeouts',
        body: 'LLM errors, request timeouts and unparseable answers fall back to a deny/report/patrol path. Lock and decision stages have timeouts so a missed arrival radius cannot deadlock the mission.',
      },
      {
        title: 'An isolated safety connection',
        body: 'flight_node and safety_node use separate MAVSDK connections on UDP 14540 and 14541, so a stalled telemetry stream cannot block the battery watchdog.',
      },
      {
        title: 'Networking reality, written down',
        body: 'The container uses host networking because ROS 2 discovery is multicast and MAVSDK needs UDP 14540/14541. The cost: one simulation per host, and ROS_DOMAIN_ID is the isolation boundary. Docker Desktop on macOS cannot provide this at all.',
      },
      {
        title: 'Reproducible image',
        body: 'The image uses an Ubuntu 22.04 / ROS 2 Humble base and exposes PX4_REF as a build argument so the PX4 version can be pinned. CI builds on every push to main and publishes ghcr.io/xkhalid1/wing-braker-uav:latest.',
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
    nextSteps: [
      'Make perception match the geometry: narrower field of view or longer focal length, tiled inference for small targets, and a laser gate that actually centres.',
      'Add an integration test that proves the approval gate refuses outside DECISION and that target binding ignores a second drone.',
      'Write a sim-to-real test plan that respects local regulations before any hardware claim.',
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
      { label: 'Evidence', value: 'Public repo: detection script, mission helpers, Gazebo world and model assets' },
      { label: 'Not claimed', value: 'No mAP/FPS numbers in the repo, no live-flight test' },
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
    honest: {
      intro: 'What this project proves, and what it does not.',
      works: [
        'A complete inspection loop is described in code and a README: detect, pause, descend, orbit, return, resume.',
        'The behaviour is tested twice: once with YOLO on a recorded video feed and once in a Gazebo scenario with simulated detections.',
      ],
      limits: [
        '<strong>The detection input is a recording.</strong> Part 1 reads a local video file, not a live camera and not a flown mission.',
        '<strong>Part 2 does not run YOLO.</strong> Gazebo events are simulated, by design, to test the manoeuvre separately.',
        '<strong>No end-to-end flight test.</strong> The sequence was not flown on a real aircraft.',
        '<strong>No measured accuracy or speed.</strong> The repo contains no mAP, precision/recall or FPS result, so this page quotes none.',
      ],
    },
    reliability: [
      {
        title: 'Duplicate suppression',
        body: 'A 500-frame cooldown between accepted detections stops a persistent pothole from re-triggering the manoeuvre every few frames.',
      },
      {
        title: 'Explicit threshold',
        body: 'The 0.85 confidence threshold was a deliberate trade to reduce false positives from road textures. It is a design choice, not a benchmarked optimum.',
      },
      {
        title: 'Decoupling the hard part',
        body: 'The Gazebo scenario tests the mission reaction without the detector, so the manoeuvre can be debugged without blaming the model for every failure.',
      },
    ],
    media: [],
    nextSteps: [
      'Record a real Gazebo run of the loop so the page can show a clip instead of a schematic.',
      'Measure precision, recall and FPS on a held-out set of pothole frames, and publish the numbers with their limits.',
      'Replace the video-file input with a live camera bridge and test the loop in SITL.',
    ],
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
      <p>The numbers below come from the run’s <code>results.csv</code> and are visible in its training curves. They are validation numbers from one training run, not a claim about field performance.</p>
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
        body: 'Every headline metric on this page can be recomputed from results.csv. A downstream project, Wingbreaker, carries the same detector family into a simulated mission stack.',
      },
    ],
    honest: {
      intro: 'Aggregate validation scores are not the same as a reliable detector in the loop.',
      works: [
        'The run improves steadily: validation mAP@0.50 rises from below 0.75 to 0.97, and mAP@0.50:0.95 reaches 0.600 by epoch 57.',
        'All training artefacts are public: anyone can recompute the numbers or load the weights.',
      ],
      limits: [
        '<strong>One validation split, no held-out test set.</strong> The dataset is downloaded at runtime and is not in the repo, so the run is not reproducible from this repo alone.',
        '<strong>0.600 mAP@0.50:0.95 is the less flattering number.</strong> It measures tighter localisation and matters when a bounding box drives a real decision.',
        '<strong>The sample predictions show the gap.</strong> In the validation batch below, targets are tiny and several boxes sit on clutter with low confidence. Aggregate mAP is not airborne perception.',
        '<strong>The notebook is a training artefact.</strong> It is adapted from a public YOLO training template, includes a Roboflow download step, and is not packaged as a library or service.',
      ],
    },
    reliability: [
      {
        title: 'Report the weaker metric too',
        body: 'mAP@0.50 looks close to perfect. mAP@0.50:0.95 is 0.600. Both are shown, with precision, recall and the prediction batch, so the headline cannot travel without its context.',
      },
      {
        title: 'Artifacts over anecdotes',
        body: 'Curves, logs, weights and predictions are all in the repo. A reviewer does not have to trust a screenshot.',
      },
      {
        title: 'Know the operating envelope',
        body: 'Wingbreaker’s README records that these weights were validated on close-range daylight photos, not at 15–60 m from a moving aircraft. That is why its perception stage is marked as an open problem.',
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
    nextSteps: [
      'Evaluate on a held-out set with targets at realistic standoff ranges, and publish precision/recall by distance and lighting.',
      'Add a second dataset from simulation or field frames instead of relying on one close-range photo distribution.',
      'Package inference as a small script with a pinned lockfile so the weights are usable without opening Colab.',
    ],
  },

  {
    slug: 'quran-translation',
    order: 4,
    featured: false,
    name: 'Quranic verse translation',
    category: 'AI',
    period: '2025',
    status: { label: 'Graduation project · no public repo', tone: 'neutral' },
    cardSummary:
      'An AI system that extracts Quranic verses from images with OCR and machine learning, translates their meanings, and shows the results in a Flutter interface.',
    h1: 'Quranic verse translation: from image to meaning',
    summary:
      'My 2025 graduation project at Qassim University: an OCR and machine-learning pipeline that extracts Quranic verses from images and presents their meanings in a Flutter app.',
    role: 'Graduation project · Qassim University',
    stack: ['Python', 'TensorFlow', 'Scikit-learn', 'EasyOCR', 'Flutter'],
    repo: null,
    links: [],
    facts: [
      { label: 'Period', value: '2025' },
      { label: 'Context', value: 'Graduation project, Qassim University' },
      { label: 'Stack', value: 'Python · TensorFlow · Scikit-learn · EasyOCR · Flutter' },
      { label: 'Output', value: 'Flutter interface for image input and translation results' },
      { label: 'Evidence', value: 'CV description only; no public repo or demo' },
    ],
    overview: `
      <p>The project takes an image containing Quranic text, extracts the verse with OCR, runs it through a machine-learning pipeline, and returns the meaning in a Flutter interface. It was my final-year project for the Computer Science degree.</p>
      <p>The public record for this one is short: a description in my CV. There is no repo or demo I can link to, so this page explains the pipeline and stops there.</p>
    `,
    diagram: {
      title: 'Pipeline as described on my CV',
      caption: 'Schematic only. No product screenshot or benchmark is published for this project.',
      steps: ['Image with verse', 'EasyOCR extraction', 'ML pipeline (TensorFlow, Scikit-learn)', 'Translation', 'Flutter results'],
      note: 'Earlier CV versions also describe integrating external translation APIs.',
    },
    built: [
      {
        title: 'OCR extraction',
        body: 'Used EasyOCR to pull Quranic verse text out of images before the language pipeline.',
      },
      {
        title: 'Machine-learning pipeline',
        body: 'Worked with TensorFlow and Scikit-learn for the verse-processing and translation logic described on the CV.',
      },
      {
        title: 'Flutter interface',
        body: 'Built the app layer that accepts an image and displays the translation results.',
      },
    ],
    honest: {
      intro: 'An academic project, presented as one.',
      works: [
        'The full path exists in scope: image input, OCR, ML processing, translation output and a Flutter interface.',
        'It shows early hands-on work with OCR, machine learning and app integration.',
      ],
      limits: [
        '<strong>No public code or demo.</strong> The repository and app are not published, so nothing here can be run by a reviewer.',
        '<strong>No accuracy figures recorded.</strong> The CV does not list a test set or benchmark, so none is claimed.',
        '<strong>Academic scope.</strong> This was a graduation project, not a production translation service or a religious ruling tool.',
      ],
    },
    reliability: [],
    media: [],
    nextSteps: [
      'Publish a sanitised repo or a short demo video if the project code is still available.',
      'Add a measured evaluation on a small labelled set, and state clearly what the system does and does not translate.',
    ],
  },

  {
    slug: 'campus-workflows',
    order: 5,
    featured: false,
    name: 'Approval workflows',
    category: 'Software',
    period: 'Sep 2025 – Mar 2026',
    status: { label: 'Traineeship · HRDF certificate', tone: 'ok' },
    cardSummary:
      'Software Developer Trainee at Qassim University. Built multi-step forms and approval workflows with GravityFlow and Formidable Forms, turning manual data collection and approvals into structured web flows.',
    h1: 'Approval workflows at Qassim University',
    summary:
      'Six months as a Software Developer Trainee in Buraydah: multi-step web forms and approval workflows with GravityFlow and Formidable Forms for internal university processes.',
    role: 'Software Developer Trainee · Qassim University, Buraydah',
    stack: ['GravityFlow', 'Formidable Forms', 'Workflow automation', 'Requirements', 'Testing & troubleshooting'],
    repo: null,
    links: [
      { label: 'HRDF training certificate (PDF)', href: '/assets/certs/HRDF_On_the_Job_Training_Certificate.pdf' },
    ],
    facts: [
      { label: 'Period', value: 'Sep 2025 – Mar 2026 (certificate: 3 Sep 2025 – 2 Mar 2026)' },
      { label: 'Location', value: 'Qassim University, Buraydah, Saudi Arabia' },
      { label: 'Certificate', value: 'HRDF On-the-Job Training Certificate, Graduate Development Program, issued 14 Mar 2026' },
      { label: 'Evidence', value: 'CV and certificate; internal systems and code are not public' },
      { label: 'Metrics', value: 'None published. No user counts or time-saved percentages are invented here.' },
    ],
    overview: `
      <p>For six months I worked as a Software Developer Trainee at Qassim University, building and improving internal web forms. The work was process automation: take a manual request or approval, turn it into a multi-step form with the right fields and checks, route it for approval, and make sure the data that lands is accurate.</p>
      <p>The tools were GravityFlow and Formidable Forms inside the university’s web applications. The job also meant sitting with stakeholders, translating what they actually needed into form logic, then testing and fixing what broke.</p>
    `,
    diagram: {
      title: 'What the workflow looks like',
      caption: 'Schematic drawn from the CV and certificate, not a screenshot of internal systems.',
      steps: ['Request or approval need', 'Multi-step form', 'Approval step(s)', 'Stored, accurate submission'],
      note: 'GravityFlow and Formidable Forms were the tools named on my CV.',
    },
    built: [
      {
        title: 'Multi-step forms and approval workflows',
        body: 'Developed and enhanced web applications, building multi-step forms and approval workflows with GravityFlow and Formidable Forms.',
      },
      {
        title: 'Automation of manual handling',
        body: 'Moved data collection and internal approval steps into form workflows to reduce manual handling.',
      },
      {
        title: 'Requirements to working forms',
        body: 'Worked with stakeholders to turn department requirements into functional, user-friendly forms.',
      },
      {
        title: 'Troubleshooting and tuning',
        body: 'Tested and fixed forms for smooth performance and accurate data capture, then supported the systems in use.',
      },
    ],
    honest: {
      intro: 'Internal systems mean limited public evidence, so the page stays within it.',
      works: [
        'A documented six-month traineeship with an HRDF On-the-Job Training Certificate for the Graduate Development Program (3 Sep 2025 – 2 Mar 2026).',
        'Hands-on ownership of form logic, approval routing, requirements conversations and troubleshooting.',
      ],
      limits: [
        '<strong>No public repo, screenshots or usage data.</strong> The systems are internal to the university.',
        '<strong>No numeric impact claimed.</strong> I do not have a measured “time saved” or submission count, so I do not quote one.',
        '<strong>Tools are low-code.</strong> The value is process design and reliability of data capture, not a custom framework.',
      ],
    },
    reliability: [
      {
        title: 'Data capture is an SLO',
        body: 'A form that loses or misroutes a submission is a production bug. Testing fields, approval paths and edge cases before hand-off was part of the job.',
      },
      {
        title: 'Translate requirements, then verify',
        body: 'Stakeholder intent is easy to lose between a conversation and a conditional field. The fix is writing the rule down and testing it with real examples.',
      },
    ],
    media: [
      {
        src: '/assets/img/projects/hrdf-certificate.webp',
        alt: 'HRDF On-the-Job Training Certificate for Khalid Alomar, Graduate Development Program at Qassim University, 3 September 2025 to 2 March 2026, issued 14 March 2026.',
        caption: 'HRDF On-the-Job Training Certificate of Training, Graduate Development Program, Qassim University, issued 14 Mar 2026. The certificate lists the training title مصمم برامج (programs designer); my CV uses Software Developer Trainee.',
        width: 1200,
        height: 675,
        tone: 'light',
        lazy: true,
      },
    ],
    nextSteps: [
      'If allowed, add a short anonymised case study of one workflow with the manual steps before and after.',
      'Keep the certificate PDF linked from the CV so recruiters can verify the dates without asking.',
    ],
  },

  {
    slug: 'django-library',
    order: 6,
    featured: false,
    name: 'Campus library app',
    category: 'Software',
    period: 'Jan – May 2025',
    status: { label: 'Coursework · Django + SQLite', tone: 'neutral' },
    cardSummary:
      'A Django library app built across CS471 labs: models, forms, views and templates for books, students and courses, with CRUD, search and ORM queries over SQLite.',
    h1: 'Campus library app: Django fundamentals, lab by lab',
    summary:
      'A Django web app from CS471 labs at Qassim University. It covers the unglamorous basics: models, routes, forms, CRUD, search, ORM queries and templates, backed by SQLite.',
    role: 'Coursework · CS471 labs',
    stack: ['Python', 'Django', 'SQLite', 'HTML', 'CSS', 'Git'],
    repo: 'https://github.com/xKhalid1/CS471-lab',
    links: [{ label: 'GitHub repository', href: 'https://github.com/xKhalid1/CS471-lab' }],
    facts: [
      { label: 'Period', value: 'Jan – May 2025 (repo activity)' },
      { label: 'Context', value: 'CS471 labs, Qassim University' },
      { label: 'Stack', value: 'Python · Django · SQLite · HTML/CSS · Git' },
      { label: 'State', value: 'Coursework; no live demo and no meaningful test suite' },
      { label: 'Repo', value: 'Public, including lab files and a Wireshark lab document' },
    ],
    overview: `
      <p>This is the coursework repo where I learned Django by building and breaking a small library application. Two apps (<code>bookmodule</code> and <code>usermodule</code>) sit behind a standard Django project, with SQLite as the database.</p>
      <p>It is not a finished product. It is included because it is the clearest public evidence of my Python web fundamentals: models, URL routing, forms, views, templates and ORM queries.</p>
    `,
    snippet: {
      title: 'Excerpt from apps/bookmodule/models.py',
      caption: 'Whitespace tidied; logic unchanged. More models in the repo cover students, cards, departments and courses.',
      code: `class Book(models.Model):
    title = models.CharField(max_length=50)
    author = models.CharField(max_length=50)
    price = models.FloatField(default=0.0)
    edition = models.SmallIntegerField(default=1, null=False)`,
    },
    built: [
      {
        title: 'Models and relations',
        body: 'Book, Student, Address, Card, Department and Course models covering foreign keys, one-to-one and many-to-many relationships.',
      },
      {
        title: 'CRUD and search',
        body: 'List, add, edit and delete flows for books in two lab variants, plus a keyword search across titles and authors.',
      },
      {
        title: 'ORM queries and templates',
        body: 'Query practice with filter, exclude and aggregate functions; Django templates for listings, forms, tables and search results.',
      },
      {
        title: 'Networking lab',
        body: 'A Wireshark lab document is included in the repo alongside the web app coursework.',
      },
    ],
    honest: {
      intro: 'A coursework repo, labelled as one.',
      works: [
        'The core Django request/response cycle is implemented end to end: URL → view → form/model → template.',
        'The schema exercises real relational patterns: foreign keys, one-to-one, many-to-many, and ORM aggregates.',
      ],
      limits: [
        '<strong>Not production-shaped.</strong> SQLite defaults, minimal styling and rough edges are visible throughout.',
        '<strong>No real test suite.</strong> The generated tests.py files are empty stubs, and no live demo is deployed.',
        '<strong>Mixed lab material.</strong> Some files are exercises rather than one coherent product, so the repo is best read as coursework evidence.',
      ],
    },
    reliability: [],
    media: [],
    nextSteps: [
      'Refactor the lab variants into one coherent app with proper tests and a small read-only demo.',
      'Replace SQLite defaults with environment-based settings and add a CI check that runs migrations and tests.',
    ],
  },
];

export const projectBySlug = Object.fromEntries(projects.map((p) => [p.slug, p]));

export const reliability = {
  eyebrow: 'Reliability',
  h1: 'How this site is run.',
  lead:
    "I haven't worked as a site reliability engineer. I'm applying the practice to this site in public: explicit objectives, automated gates, synthetic monitoring, a runbook, and no invented uptime numbers.",
  disclaimer:
    'Everything below describes this website and the repos behind it. No employer production system, on-call rota or customer SLA is implied.',
  objectives: [
    {
      name: 'Availability',
      sli: 'Share of synthetic checks where every target page returns HTTP 200 and includes its expected marker.',
      target: '99.9% per 30 days',
      budget: '43 min 12 s of failed checks per 30 days',
      measurement: '5 pages, one check every 30 minutes from a GitHub Actions runner; retry once before recording a failure.',
    },
    {
      name: 'Latency',
      sli: 'Slowest page response in a synthetic check (time to full HTML body).',
      target: 'p95 ≤ 800 ms',
      budget: '5% of checks may be slower',
      measurement: 'Same synthetic runner. This is not real-user monitoring and the runner region is not Saudi Arabia.',
    },
    {
      name: 'Correctness',
      sli: 'Built output matches committed output; internal links, assets and required metadata resolve.',
      target: '100% of changes',
      budget: 'None: a failed gate blocks the change',
      measurement: 'CI on every push and pull request: build, content tests, link/asset/meta checks, banned-claim checks, size budgets, git drift check.',
    },
    {
      name: 'Privacy & dependencies',
      sli: 'Third-party runtime requests, cookies and analytics scripts on every page.',
      target: 'Zero',
      budget: 'None: any addition fails the check',
      measurement: 'check.mjs rejects external scripts, styles, images and fonts, inline scripts and inline styles.',
    },
  ],
  pipeline: [
    { step: '01', title: 'Build', body: 'A zero-dependency Node script turns src/content.mjs and templates into static HTML at the repo root. No framework, no runtime server.' },
    { step: '02', title: 'Test', body: 'Content invariants: every project has a status, an honest-limits section and evidence; no unfinished copy; contact details match the CV.' },
    { step: '03', title: 'Check', body: 'Internal links and assets resolve; titles, descriptions, canonicals and JSON-LD exist; no external runtime requests; page weight budgets pass.' },
    { step: '04', title: 'Drift', body: 'CI rebuilds and fails if the committed HTML differs from the source. The live site cannot silently disagree with the repo.' },
    { step: '05', title: 'Deploy', body: 'A push to main triggers GitHub Pages. Rollback is a git revert and another push; old source remains in git history.' },
    { step: '06', title: 'Observe', body: 'A scheduled Action checks the live pages, appends to status/history.json and commits. This page reads the committed data.' },
  ],
  requestPath: [
    { title: 'Browser', body: 'Static HTML, one CSS file, two small JS files, five self-hosted WOFF2 fonts. No third-party origins.' },
    { title: 'DNS', body: 'xkhalid1.github.io resolves to four GitHub Pages anycast addresses: 185.199.108.153 through 185.199.111.153.' },
    { title: 'TLS + CDN edge', body: 'GitHub Pages terminates HTTPS at its edge with HSTS (max-age 31556952), gzip and ETag. Static assets are cached with max-age=600.' },
    { title: 'Origin build', body: 'GitHub Pages serves the built files from main through Jekyll disabled (.nojekyll). No application server, database or runtime secrets.' },
  ],
  measuredHeaders: [
    { header: 'server', value: 'GitHub.com' },
    { header: 'strict-transport-security', value: 'max-age=31556952' },
    { header: 'cache-control', value: 'max-age=600' },
    { header: 'content-encoding', value: 'gzip' },
    { header: 'vary', value: 'Accept-Encoding' },
    { header: 'x-cache', value: 'MISS / HIT via GitHub edge (Fastly)' },
  ],
  measuredNote:
    'Headers observed on the live site with curl on 16 Dec 2026. GitHub Pages controls them; this repo cannot add custom response headers.',
  controls: [
    { title: 'No runtime server', body: 'Nothing to patch, reboot or scale. The attack surface is the static file set and GitHub’s platform.' },
    { title: 'Content Security Policy', body: 'A meta CSP allows scripts, styles, images, fonts and fetch only from this origin; object-src is none. Meta CSP cannot set frame-ancestors or X-Frame-Options.' },
    { title: 'No third-party runtime', body: 'Fonts are self-hosted. No analytics, tag manager, embedded video, CDN font or remote image is loaded by a page.' },
    { title: 'Cache busting without a build farm', body: 'CSS and JS URLs carry a short content hash, so a changed file gets a new URL despite GitHub Pages’ fixed 10-minute cache.' },
    { title: 'Status data freshness', body: 'Status JSON is fetched with a timestamp query string and no-store to avoid the edge cache while leaving pages cacheable.' },
    { title: 'Security contact', body: '/.well-known/security.txt names a contact and an expiry; Dependabot watches the GitHub Actions used by CI and monitoring.' },
  ],
  limits: [
    'Synthetic monitoring only: one runner region, five pages, no real-user metrics. GitHub Actions schedules can be delayed, so 30-minute checks are not a hard 30-minute guarantee.',
    'GitHub Pages is a third-party dependency. I do not control its edge availability, cache TTL, TLS configuration or response headers.',
    'The 99.9% and p95 targets are objectives, not a history. The live panel shows how much measured data exists. One day of green checks does not prove a monthly SLO.',
    'No custom domain or anycast tuning yet. The previous research found Cloudflare Pages has Riyadh and Jeddah PoPs; moving there would allow custom cache headers and a Saudi edge, and is the next network step.',
    'A meta CSP is weaker than a response header. On Cloudflare Pages or another host with header support, this would move to real headers.',
    'The “zero third-party requests” check covers what pages load. Links to GitHub, LinkedIn and Roboflow are ordinary outbound links.',
  ],
  runbook: {
    intro: 'Short version below. The full runbook lives in the repo with exact commands and verification steps.',
    href: 'https://github.com/xKhalid1/xkhalid1.github.io/blob/main/docs/RUNBOOK.md',
    items: [
      { title: 'Page or asset is down', body: 'Check GitHub Pages status and the latest Pages build. If the last deploy broke it, revert that commit on main and push, then confirm the 404 and the failing URL return 200.' },
      { title: 'Synthetic check fails once', body: 'The script retries once. If the failure still records, open the monitor run logs, confirm from a second network with curl, then treat it as an incident if it persists for two checks.' },
      { title: 'Broken link after a content change', body: 'CI should catch internal links. Run npm run check locally, fix the href or asset, rebuild and push. External link rot is checked during content reviews, not every CI run.' },
      { title: 'CV or certificate update', body: 'Replace the PDF under src/static/assets/cv or certs, update site.updated, rebuild, run tests and check, then commit source and built HTML together.' },
      { title: 'Suspected secret or bad claim', body: 'Treat it as a severity-1 content incident: remove the file or claim, rotate any exposed credential outside this repo, rebuild, and add a check if it can be automated.' },
    ],
    errorBudgetPolicy:
      'If 30-day synthetic availability drops below 99.9% or the p95 latency target is missed for two consecutive days, non-essential content changes pause until the cause is identified, fixed and covered by a new check. A short postmortem is added to the repo with impact, timeline, cause and actions.',
  },
};

export const contact = {
  eyebrow: 'Contact',
  h1: 'Let’s talk about the role.',
  lead:
    'I’m looking for software engineering, automation, or UAV/robotics software roles where careful work and clear documentation matter. Email is the fastest way to reach me.',
};
