export const portfolioData = {
  name: "Priyank k popat",
  role: "Web Developer (MERN Stack)",
  tagline: "Building scalable web applications with modern technologies",
  email: "priyankpopat64@gmail.com",
  linkedin: "https://www.linkedin.com/in/priyank-popat-223bb532b",
  github: "https://github.com/priyankpopat",
  resumeUrl: "/resume.pdf", // Resume file in public folder

  nav: [
    { id: 1, label: "Home", href: "#home" },
    { id: 2, label: "About", href: "#about" },
    { id: 3, label: "Skills", href: "#skills" },
    { id: 4, label: "Projects", href: "#projects" },
    { id: 5, label: "Education", href: "#education" },
    { id: 6, label: "Experience", href: "#experience" },
    { id: 7, label: "Contact", href: "#contact" },
  ],

  summary: `I am currently pursuing an MSc in IT with a strong passion for Full Stack Development, specializing in the MERN stack (MongoDB, Express.js, React.js, Node.js). I am driven by the opportunity to build scalable, efficient, and user-centric web applications.

With hands-on experience in both frontend and backend development, I create responsive interfaces using React.js and Tailwind CSS, and develop robust server-side solutions using Node.js and Express.js. I also have practical experience in designing and managing databases with MongoDB.

I am a quick learner with a problem-solving mindset, always focused on writing clean and maintainable code. I am now seeking an opportunity where I can contribute my skills, gain real-world experience, and grow as a Full Stack Developer in a dynamic environment.`,

  skills: {
    frontend: [
      { name: "React.js", level: "Advanced" },
      { name: "HTML5", level: "Advanced" },
      { name: "CSS3", level: "Advanced" },
      { name: "Tailwind CSS", level: "Advanced" },
      { name: "JavaScript (ES6+)", level: "Advanced" },
      { name: "TypeScript", level: "Advanced" },

    ],
    backend: [
      { name: "Node.js", level: "Intermediate" },
      { name: "Express.js", level: "Intermediate" },
      { name: "RESTful APIs", level: "Intermediate" },
      { name: "Php", level: "Intermediate" },
    ],
    database: [
      { name: "MongoDB", level: "Intermediate" },
      { name: "MySQL", level: "Intermediate" },
    ],
    tools: [
      { name: "Git", level: "Advanced" },
      { name: "GitHub", level: "Advanced" },
      { name: "VS Code", level: "Advanced" },
      { name: "Postman", level: "Intermediate" },
    ],
  },

  projects: [
    {
      id: 1,
      title: "Royal Jewellers – Full Stack E-commerce Web Application",
      description: "Royal Jewellers is a full-stack web application designed to showcase and manage jewellery products online. The platform allows users to browse various jewellery collections, view product details, and interact with a modern and responsive user interface. It also includes backend functionalities for managing products and handling data efficiently.",
      problem: "Traditional jewellery businesses often lack a strong online presence, making it difficult for customers to explore products remotely. Managing product listings, updates, and customer interactions manually can be time-consuming and inefficient.",
      solution: "The Royal Jewellers web application provides a digital solution by creating an online platform where: Customers can easily browse jewellery collections anytime Products can be managed efficiently through backend systems The user experience is improved with a responsive and modern UI Data is stored and handled securely using a database",
      techStack: ["React.js, Tailwind CSS,Node.js, Express.js,MongoDB,REST APIs, Git & GitHub"],
      githubUrl: "https://github.com/priyankpopat/RoyalJewellers",
      liveUrl: "#",
      image: "project1",
    },
    {
      id: 2,
      title: "Pizzzy - Pizza Ordering Platform",
      description: "A modern e-commerce platform for pizza orders with real-time order tracking, customization options, and integrated payment processing. Users can browse menus, customize pizzas, track deliveries live, and manage their order history.",
      problem: "Traditional pizza ordering systems lacked real-time tracking, had limited customization options, and poor user experience, leading to customer dissatisfaction and cart abandonment.",
      solution: "Developed a full-stack pizza ordering application with responsive UI, real-time order status updates, extensive pizza customization, secure payment integration, and an analytics dashboard for restaurant management.",
      techStack: ["TypeScript", "React.js", "Node.js", "Express.js", "MongoDB", "WebSocket", "Stripe API", "Tailwind CSS"],
      githubUrl: "https://github.com/harshdodiya58/pizzzy",
      liveUrl: "#",
      image: "project2",
    },
    {
      id: 3,
      title: "Car Booking & Rental System",
      description: "A comprehensive vehicle booking and rental management platform. Users can browse available vehicles, check pricing, make reservations, and manage bookings. Includes admin dashboard for vehicle management and rental analytics.",
      problem: "Car rental businesses needed a centralized digital platform to manage inventory, bookings, pricing, and customer information efficiently while providing a seamless user experience.",
      solution: "Created a full-featured car rental system with vehicle inventory management, dynamic pricing, booking calendar, automated email notifications, secure payment processing, and detailed rental reports.",
      techStack: ["TypeScript", "React.js", "Node.js", "Express.js", "MongoDB", "JWT Authentication", "Stripe"],
      githubUrl: "https://github.com/harshdodiya58/car-booking",
      liveUrl: "#",
      image: "project3",
    },
    {
      id: 4,
      title: "Personal Finance Tracker",
      description: "A comprehensive financial management application for tracking expenses, income, investments, and budgets. Features include expense categorization, visual analytics, budget alerts, and monthly financial reports.",
      problem: "Users struggle to track their spending patterns, manage budgets, and gain insights into their financial health due to lack of accessible and intuitive financial tracking tools.",
      solution: "Built a personal finance dashboard with expense tracking, income management, budget creation, visual spending analytics using charts, recurring transaction automation, and financial goal tracking.",
      techStack: ["JavaScript", "React.js", "Node.js", "Express.js", "MongoDB", "Chart.js", "Tailwind CSS"],
      githubUrl: "https://github.com/harshdodiya58/finance-tracker",
      liveUrl: "#",
      image: "project4",
    },
    {
      id: 5,
      title: "Textile Business Management System",
      description: "An enterprise resource planning system for textile businesses. Manages inventory, orders, production schedules, customer relationships, and financial transactions with comprehensive reporting capabilities.",
      problem: "Textile businesses struggled with manual inventory tracking, order management, and lack of real-time visibility into production and sales data, leading to inefficiencies and errors.",
      solution: "Developed a complete business management suite with inventory control, order processing, production scheduling, customer management, reporting analytics, and financial tracking for textile operations.",
      techStack: ["JavaScript", "React.js", "Node.js", "Express.js", "MySQL", "Admin Dashboard", "Reports"],
      githubUrl: "https://github.com/harshdodiya58/Textile-Business-Management-System",
      liveUrl: "#",
      image: "project5",
    },
    {
      id: 6,
      title: "Dayflow - Task Management App",
      description: "A productive task and workflow management application for organizing daily activities, setting priorities, and tracking progress. Includes team collaboration features, notifications, and progress visualization.",
      problem: "Individuals and teams struggle with task organization, deadline management, and collaboration without a unified, intuitive platform that syncs across devices.",
      solution: "Created a feature-rich task management system with task creation and categorization, priority setting, deadline tracking, progress visualization, team collaboration, reminders, and export capabilities.",
      techStack: ["JavaScript", "React.js", "Node.js", "Express.js", "MongoDB", "Real-time Updates", "Responsive Design"],
      githubUrl: "https://github.com/harshdodiya58/Dayflow",
      liveUrl: "#",
      image: "project6",
    },
  ],

  education: {
    degree: "mscit,cmpica",
    university: "CHARUSAT University",
    currentSemester: "2th Semester",
    status: "Pursuing",
  },
};
