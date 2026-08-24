export const profile = {
  name: "Bharat Joshi",
  title: "Senior Software Engineer — React Native & Full-Stack",
  location: "Noida, India",
  phone: "+91 7466948492",
  email: "joshibharat469@gmail.com",
  github: "https://github.com/bharat469",
  linkedin: "https://linkedin.com/in/bharat-joshi",
  resumeUrl: "/assets/Bharat_Joshi_Resume.pdf",
  summary:
    "Senior Software Engineer with 4+ years building production-grade React Native and full-stack applications for fintech, banking, and consumer products with 10M+ downloads. Specializes in mobile architecture, offline-first systems, secure authentication, and performance optimization. Proven track record shipping reliable production releases in Agile teams across enterprise and startup environments, with hands-on Node.js/Express backend and REST API development.",
};

export const skills = [
  {
    category: "Languages",
    items: ["JavaScript (ES6+)", "TypeScript", "Node.js", "HTML5", "CSS3", "SQL", "C/C++"],
  },
  {
    category: "Frontend / Mobile",
    items: [
      "React Native",
      "React.js",
      "Expo",
      "Redux",
      "Redux Saga",
      "TanStack Query",
      "React Navigation",
      "Reanimated",
    ],
  },
  {
    category: "Backend",
    items: ["Express.js", "REST APIs", "JWT Authentication", "Firebase Admin", "Multer", "File Upload"],
  },
  {
    category: "Databases & Cloud",
    items: ["MongoDB", "Mongoose", "Firebase", "Firestore"],
  },
  {
    category: "Tools & Practices",
    items: ["Git", "GitHub", "Bitbucket", "GitLab", "Android Studio", "Xcode", "Postman", "VS Code", "Agile/Scrum", "CI/CD"],
  },
];

export const experience = [
  {
    role: "Senior Software Developer",
    company: "GlobalLogic",
    subtitle: "Client: FIS (Fintech Domain) — React Native",
    period: "Apr 2025 – Present",
    points: [
      "Built and maintained production React Native applications for a global fintech client, delivering secure, high-performance features used by financial institutions.",
      "Engineered secure authentication flows and REST API integrations for financial services, aligning with enterprise security and compliance standards.",
      "Improved app performance and stability through profiling and optimization, reducing load times and cutting user-facing errors in production.",
      "Built reusable, well-tested components adopted across multiple feature teams, improving development velocity and code consistency.",
      "Collaborated cross-functionally with backend, QA, and product teams in an Agile/Scrum environment, shipping multiple reliable production releases.",
    ],
  },
  {
    role: "Senior Software Developer",
    company: "Dealermatix Technologies Pvt Ltd",
    subtitle: "Sales Force Automation (SFA) mobile app — React Native",
    period: "Dec 2023 – Jan 2025",
    points: [
      "Led Phase 2 of the SFA app, re-architecting it into a fully offline-first solution using Salesforce Mobile Sync and SmartStore, ensuring reliable data access and sync with zero internet dependency.",
      "Designed and shipped a dynamic attendance system with automatic 24-hour check-out logic that persisted correctly even through background timer termination.",
      "Integrated Mobile Sync and Axios for resilient API communication, improving data consistency across intermittent network conditions for field sales teams.",
    ],
  },
  {
    role: "React Native Developer",
    company: "Status Neo (deployed to Yes Bank)",
    subtitle: "IRIS — Yes Bank's flagship banking app, 10M+ downloads",
    period: "Nov 2022 – Nov 2023",
    points: [
      "Delivered core features on the Card Squad for IRIS, including the Quick Loan module, supporting one of Yes Bank's highest-traffic mobile products.",
      "Built API integrations with Axios and Redux to handle multiple loan-approval workflows reliably at scale.",
      "Designed the Card screen UI and implemented QR-code deep linking, streamlining navigation for card-related journeys.",
      "Owned the Card Closure module, improving reliability of card-related workflows within the broader card ecosystem.",
    ],
  },
  {
    role: "React Native Developer",
    company: "NeoSOFT Technology",
    subtitle: "",
    period: "May 2022 – Nov 2022",
    points: [
      "Built pixel-perfect, responsive interfaces with a strong focus on usability and cross-device consistency.",
      "Integrated Firebase Authentication and Firestore for secure, real-time user management and data sync.",
      "Implemented Mapbox-based location services and OTP authentication to strengthen app security.",
    ],
  },
  {
    role: "React Native Developer",
    company: "Phixman Pvt Limited",
    subtitle: "",
    period: "Feb 2022 – Jun 2022",
    points: [
      "Owned end-to-end development of the Phixman customer app from build through production release.",
      "Designed an intuitive booking flow with geocoding and geolocation for repair and installation services.",
      "Established unit testing with Jest and partnered with cross-functional teams to ship a high-quality, responsive application.",
    ],
  },
];

/** Projects built as part of a job / client engagement. */
export const companyProjects = [
  {
    name: "IRIS — Yes Bank Mobile App",
    stack: "React Native, Axios, Redux",
    points: [
      "Led development of the bill-payment module for a banking app with 10M+ downloads, covering biller management, mobile recharge, and auto-pay.",
      "Built and maintained features for credit card management and re-KYC, resolving production issues to ensure a reliable user experience.",
    ],
  },
  {
    name: "Dealermatix — Sales Force Automation App",
    stack: "React Native, Mobile Sync, Axios",
    points: [
      "Transformed the app into a fully offline-capable solution via Salesforce Mobile Sync and SmartStore in Phase 2 development.",
      "Built an automated attendance system with reliable 24-hour check-out logic and optimized API integration with Redux Saga and Axios.",
    ],
  },
  {
    name: "IRCTC Unified App",
    stack: "React Native, Gilla SDK, REST APIs",
    points: [
      "Built the bus and cab booking modules for IRCTC's unified travel app, extending the platform beyond train ticketing into multi-modal transport.",
      "Integrated the Gilla SDK and backend APIs to support end-to-end booking flows, seamlessly aligned with the existing train-booking experience.",
      "Designed responsive booking UI and search/selection flows for bus and cab journeys, ensuring consistency with IRCTC's core app design language.",
    ],
  },
];

/** Independent / side projects built outside of work. */
export const personalProjects = [
  {
    name: "Zorvexia",
    stack: "Next.js, React, Vercel",
    link: "https://zorvexia.vercel.app/",
    linkLabel: "View Live",
    points: [
      "Designed and built a modern Next.js web application from scratch, deployed and hosted on Vercel.",
      "Focused on clean UI, responsive layouts, and fast page loads across devices.",
    ],
  },
  {
    name: "Snapchat Clone",
    stack: "React, Firebase, Firestore",
    link: "https://snapchat-bb5c7.web.app/chats",
    linkLabel: "View Live",
    points: [
      "Built a real-time chat/messaging clone of Snapchat with a React frontend and Firebase backend.",
      "Implemented Firestore for real-time message sync and Firebase Hosting for deployment.",
    ],
  },
  {
    name: "Instagram Clone",
    stack: "React Native, Firebase, Firestore",
    link: "https://drive.google.com/file/d/19Oz-KNumEeSjA6BwV_yc3BRcYYG90tHq/view?usp=drive_link",
    linkLabel: "Watch Demo",
    points: [
      "Built an Instagram clone covering the core social feed experience — posts, likes, and profiles.",
      "Used Firebase/Firestore for real-time data sync and media storage.",
    ],
  },
  {
    name: "OTT Streaming App",
    stack: "React Native, Video Streaming",
    link: "https://drive.google.com/file/d/1BiZJKG4b_SJsnP5W-6s4aICs5q7dugD5/view?usp=drive_link",
    linkLabel: "Watch Demo",
    points: [
      "Built an OTT-style video streaming app with browsing, playback, and a content catalog UI.",
      "Focused on smooth playback performance and a responsive, media-first interface.",
    ],
  },
  {
    name: "Fleetronix",
    stack: "React Native, Maps & Location",
    link: "https://drive.google.com/file/d/1wkrX-Sht0mv1h8DDWhVcbmP8EMDtIdhD/view?usp=drive_link",
    linkLabel: "Watch Demo",
    points: [
      "Built a truck-tracking app for live fleet location monitoring and route visibility.",
      "Implemented real-time location updates and map-based tracking for fleet vehicles.",
    ],
  },
  {
    name: "Budget Buddy",
    stack: "React Native, Firebase, Firestore, Redux Saga",
    points: [
      "Built a cross-platform expense-tracking and budget-management app from scratch with a clean, scalable architecture.",
      "Implemented Firebase Firestore for real-time, per-user data sync, with Google, Facebook, and phone-OTP authentication.",
      "Used Redux Saga for predictable state management and optimized performance and navigation across the app.",
    ],
  },
  {
    name: "Kidda",
    stack: "React Native, Node.js, Express.js, MongoDB, JWT",
    points: [
      "Designed and built a full-stack mobile application with a custom Node.js/Express REST API backend and MongoDB data modeling.",
      "Implemented JWT-based authentication, user profile management, and secure image upload via Multer.",
      "Architected a scalable backend service layer supporting secure, maintainable client-server communication.",
    ],
  },
];

export const education = [
  {
    degree: "Bachelor of Engineering, Computer Science",
    school: "Chandigarh University",
    period: "2018 – 2022",
  },
];
