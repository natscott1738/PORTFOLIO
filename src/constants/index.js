const navLinks = [
  {
    name: "Work",
    link: "#work",
  },
  {
    name: "Experience",
    link: "#experience",
  },
  {
    name: "Skills",
    link: "#skills",
  },
  {
    name: "Testimonials",
    link: "#testimonials",
  },
];

const words = [
  { text: "Ideas", imgPath: "/images/ideas.svg" },
  { text: "Concepts", imgPath: "/images/concepts.svg" },
  { text: "Designs", imgPath: "/images/designs.svg" },
  { text: "Code", imgPath: "/images/code.svg" },
  { text: "Ideas", imgPath: "/images/ideas.svg" },
  { text: "Concepts", imgPath: "/images/concepts.svg" },
  { text: "Designs", imgPath: "/images/designs.svg" },
  { text: "Code", imgPath: "/images/code.svg" },
];

const counterItems = [
  { value: 5, suffix: "+", label: "Years of Experience" },
  { value: 100, suffix: "+", label: "Satisfied Clients" },
  { value: 30, suffix: "+", label: "Completed Projects" },
  { value: 50, suffix: "%", label: "Client Retention Rate" },
];

const logoIconsList = [
  {
    imgPath: "/images/syt-logo.png",   // SpaceYaTech
  },
  {
    imgPath: "/images/mtreat-logo.png", // M-TREAT
  },
  {
    imgPath: "/images/casapay-logo.png", // CasaPay
  },
];

const abilities = [
  {
    imgPath: "/images/seo.png",
    title: "Quality Focus",
    desc: "Delivering high-quality results while maintaining attention to every detail.",
  },
  {
    imgPath: "/images/chat.png",
    title: "Reliable Communication",
    desc: "Keeping you updated at every step to ensure transparency and clarity.",
  },
  {
    imgPath: "/images/time.png",
    title: "On-Time Delivery",
    desc: "Making sure projects are completed on schedule, with quality & attention to detail.",
  },
];

const techStackImgs = [
  {
    name: "React Developer",
    imgPath: "/images/logos/react.png",
  },
  {
    name: "Python Developer",
    imgPath: "/images/logos/python.svg",
  },
  {
    name: "Backend Developer",
    imgPath: "/images/logos/node.png",
  },
  {
    name: "Interactive Developer",
    imgPath: "/images/logos/three.png",
  },
  {
    name: "Project Manager",
    imgPath: "/images/logos/git.svg",
  },
];

const techStackIcons = [
  {
    name: "React Developer",
    modelPath: "/models/react_logo-transformed.glb",
    scale: 1,
    rotation: [0, 0, 0],
  },
  {
    name: "Python Developer",
    modelPath: "/models/python-transformed.glb",
    scale: 0.8,
    rotation: [0, 0, 0],
  },
  {
    name: "Backend Developer",
    modelPath: "/models/node-transformed.glb",
    scale: 5,
    rotation: [0, -Math.PI / 2, 0],
  },
  {
    name: "Interactive Developer",
    modelPath: "/models/three.js-transformed.glb",
    scale: 0.05,
    rotation: [0, 0, 0],
  },
  {
    name: "Project Manager",
    modelPath: "/models/git-svg-transformed.glb",
    scale: 0.05,
    rotation: [0, -Math.PI / 4, 0],
  },
];

const expCards = [
  {
    review: "Nathan’s contributions at SpaceYaTech have been instrumental in empowering the community through accessible tech resources and learning platforms. His ability to deliver scalable frontend and backend solutions stood out.",
    imgPath: "/images/spaceyatech.png",
    logoPath: "/images/syt-logo.png",
    title: "Backend Developer - SpaceYaTech",
    date: "May 2025 - Present",
    responsibilities: [
      "Developed backend APIs and services to power community learning platforms and tools.",
      "Implemented authentication, database management, and role-based access control features.",
      "Collaborated with contributors to ensure seamless integration between frontend and backend.",
    ],
  },
  {
    review: "Nathan’s backend work on M-TREAT provided the foundation for a reliable and secure platform. His commitment to clean architecture and collaboration enabled smooth integration between frontend and backend systems.",
    imgPath: "/images/mtreat.png",
    logoPath: "/images/mtreat-logo.png",
    title: "Backend Developer - M-TREAT",
    date: "January 2025 - May 2025",
    responsibilities: [
       "Implemented backend APIs for newsletter subscription and contact form features.",
      "Collaborated with frontend developers to ensure seamless data flow and integration.",
      "Contributed to a modular Django REST framework architecture, supporting scalability.",
    ],
  },
  {
    review:
      "Nathan architected and developed CasaPay’s full-stack payment platform, delivering secure and efficient solutions for property owners, managers, and tenants. His work accelerated the MVP launch significantly.",
    imgPath: "/images/casapay.png",
    logoPath: "/images/casapay.png",
    title: "Full Stack Engineer – CasaPay",
    date: "April 2025 - Present",
    responsibilities: [
      "Architected and developed a real estate payment platform integrating M-Pesa for secure transactions.",
      "Designed and implemented backend APIs with Django REST Framework and JWT authentication.",
      "Built a responsive frontend with React, ensuring smooth user workflows for rental management.",
    ],
  },
];

const expLogos = [
  {
    name: "SpaceYaTech",
    imgPath: "/images/syt-logo.png",
  },
  {
    name: "M-TREAT",
    imgPath: "/images/mtreat-logo.png",
  },
  {
    name: "CasaPay",
    imgPath: "/images/casapay.png",
  },
];


const testimonials = [
  {
    name: "Forbe Carson",
    mentions: "@forbecarson",
    review:
      "I can’t say enough good things about Nathan. He was able to take our complex project requirements and turn them into a seamless, functional website. His problem-solving abilities are outstanding.",
    imgPath: "/images/client1.png",
  },
  {
    name: "Silah Mwathi",
    mentions: "@silahmwathi",
    review:
      "Working with Nathan was a fantastic experience. He transformed our outdated website into a modern, user-friendly platform. His attention to detail and commitment to quality are unmatched. Highly recommend him for any web dev projects.",
    imgPath: "/images/client3.png",
  },
  // {
  //   name: "Guy Hawkins",
  //   mentions: "@guyhawkins",
  //   review:
  //     "Collaborating with Nathan was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Nathan's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Nathan is the ideal partner.",
  //   imgPath: "/images/client2.png",
  // },
  // {
  //   name: "Marvin McKinney",
  //   mentions: "@marvinmckinney",
  //   review:
  //     "Nathan was a pleasure to work with. He turned our outdated website into a fresh, intuitive platform that’s both modern and easy to navigate. Fantastic work overall.",
  //   imgPath: "/images/client5.png",
  // },
  // {
  //   name: "Floyd Miles",
  //   mentions: "@floydmiles",
  //   review:
  //     "Nathan’s expertise in web development is truly impressive. He delivered a robust and scalable solution for our e-commerce site, and our online sales have significantly increased since the launch. He’s a true professional!",
  //   imgPath: "/images/client4.png",
  // },
  // {
  //   name: "Albert Flores",
  //   mentions: "@albertflores",
  //   review:
  //     "Nathan was a pleasure to work with. He understood our requirements perfectly and delivered a website that exceeded our expectations. His skills in both frontend and backend dev are top-notch.",
  //   imgPath: "/images/client6.png",
  // },
];

const socialImgs = [
  {
    name: "insta",
    imgPath: "/images/insta.png",
  },
  {
    name: "fb",
    imgPath: "/images/fb.png",
  },
  {
    name: "x",
    imgPath: "/images/x.png",
  },
  {
    name: "linkedin",
    imgPath: "/images/linkedin.png",
  },
];

export {
  words,
  abilities,
  logoIconsList,
  counterItems,
  expCards,
  expLogos,
  testimonials,
  socialImgs,
  techStackIcons,
  techStackImgs,
  navLinks,
};