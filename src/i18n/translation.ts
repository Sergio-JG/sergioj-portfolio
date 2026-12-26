import type { TechnologyKey } from "../data/technologies";

export const languages = {
  es: "Spanish",
  en: "English",
};

export const defaultLang = "es";

export const experience_dictionary = {
  EXPERIENCE_EN: [
    {
      date: "Sep. 2026 - Dec. 2026",
      type: "Software Developer - Grupo ATU / European Business School",
      description:
        "Improved website performance and technical SEO using Google Analytics and Search Console. Built a web platform from scratch with React, TypeScript, and Next.js, focused on load speed and user experience. Also implemented an e-commerce store with WordPress, WooCommerce, and Elementor, including a secure payment gateway.",
    },
    {
      date: "Sep. 2023 - Dec. 2023",
      type: "Software Development Assistant - NTT DATA Europe & Latam",
      description:
        "During this period, I contributed to a project for Iberdrola, focusing on the development of microservices programmed in Java and JavaScript. I handled data and performed queries using MySQL. Using an agile methodology for efficient and flexible development, I implemented unit tests with JUnit and Mockito. Additionally, I utilized tools such as Sonar and Jenkins to ensure code quality.",
    },
    {
      date: "Mar. 2022 - Jun. 2022",
      type: "Software Developer - SERBATIC",
      description:
        "I developed an e-commerce website using WebSockets in Java with the Spring framework, mapping objects with Hibernate and storing data with a MySQL database.",
    },
  ],
  EXPERIENCE_ES: [
    {
      date: "Sep. 2026 - Dic. 2026",
      type: "Desarrollador de Software - Grupo ATU / European Business School",
      description:
        "Mejoré el rendimiento web y el SEO técnico mediante Google Analytics y Search Console. Desarrollé desde cero una plataforma con React, TypeScript y Next.js, centrada en la velocidad de carga y la experiencia de usuario. También implementé una tienda e-commerce con WordPress, WooCommerce y Elementor, incluyendo una pasarela de pago segura.",
    },
    {
      date: "Sep. 2023 - Dic. 2023",
      type: "Asistente de Desarrollo de Software - NTT DATA Europe & Latam",
      description:
        "Contribuí en un proyecto real para Iberdrola, desarrollando microservicios programados en Java y JavaScript. Almacenando los datos y realizando consultas con MySQL. Empleando el uso de una metodología ágil para un desarrollo eficiente y flexible, e implementé pruebas unitarias con JUnit y Mockito. Además, utilicé herramientas como Sonar y Jenkins para garantizar la calidad del código.",
    },
    {
      date: "Mar. 2022 - Jun. 2022",
      type: "Desarrollador de Software - SERBATIC",
      description:
        "Desarrollé una web e-commerce utilizando la tecnología Java WebSockets con el framework de Spring. Mapeando los objetos mediante el uso de Hibernate siendo los datos almacenados en una Base de Datos MySQL.",
    },
  ],
};

export const images = {
  projects: {
    gamemania: {
      home: "/projects/screenshots/Gamemania/Gamemania-home.webp",
      detail: "/projects/screenshots/Gamemania/Gamemania-detail.webp",
      cart: "/projects/screenshots/Gamemania/Gamemania-cart.webp",
      profile: "/projects/screenshots/Gamemania/Gamemania-profile.webp",
      admin: "/projects/screenshots/Gamemania/Gamemania-admin.webp",
    },
    vinery: {
      home: "/projects/screenshots/Vinery/Vinery-home.webp",
      tinto: "/projects/screenshots/Vinery/Vinery-tinto.webp",
      sparkling: "/projects/screenshots/Vinery/Vinery-sparkling.webp",
      productDetail: "/projects/screenshots/Vinery/Vinery-product-detail.webp",
      news: "/projects/screenshots/Vinery/Vinery-news.webp",
    },
  },
} as const;

export const project_dictionary: {
  PROJECT_EN: Array<{
    title: string;
    description: string;
    link: string;
    tags: TechnologyKey[];
    images: readonly string[];
  }>;
  PROJECT_ES: Array<{
    title: string;
    description: string;
    link: string;
    tags: TechnologyKey[];
    images: readonly string[];
  }>;
} = {
  PROJECT_EN: [
    {
      title: "Gamemania",
      description: `Full-stack video game store with a customer storefront, CRUD admin panel, user authentication, and a payment gateway. Its React, TypeScript, and Tailwind CSS frontend connects to a Java and Spring Boot REST API with PostgreSQL persistence through ORM.`,
      link: "https://gamemania-frontend.onrender.com",
      tags: [
        "REACT",
        "TYPESCRIPT",
        "TAILWIND_CSS",
        "JAVA",
        "SPRING_BOOT",
        "POSTGRESQL",
      ],
      images: [
        images.projects.gamemania.home,
        images.projects.gamemania.detail,
        images.projects.gamemania.cart,
        images.projects.gamemania.profile,
        images.projects.gamemania.admin,
      ],
    },
    {
      title: "Vinery",
      description: `Wine and gourmet e-commerce built with WordPress, WooCommerce, Elementor, JavaScript, MySQL, and Stripe, with dynamic pricing, volume discounts, custom coupons, and secure payment processing.`,
      link: "https://e26-atusergioj-vy.pruebamiweb.com/",
      tags: [
        "WORDPRESS",
        "WOOCOMMERCE",
        "ELEMENTOR",
        "JAVASCRIPT",
        "MYSQL",
        "STRIPE",
      ],
      images: [
        images.projects.vinery.home,
        images.projects.vinery.tinto,
        images.projects.vinery.sparkling,
        images.projects.vinery.productDetail,
        images.projects.vinery.news,
      ],
    },
  ],
  PROJECT_ES: [
    {
      title: "Gamemania",
      description: `Tienda de videojuegos full-stack con escaparate para clientes, panel de administración CRUD, autenticación de usuarios y pasarela de pago. El frontend con React, TypeScript y Tailwind CSS se conecta a una API REST con Java y Spring Boot, con persistencia en PostgreSQL mediante ORM.`,
      link: "https://gamemania-frontend.onrender.com",
      tags: [
        "REACT",
        "TYPESCRIPT",
        "TAILWIND_CSS",
        "JAVA",
        "SPRING_BOOT",
        "POSTGRESQL",
      ],
      images: [
        images.projects.gamemania.home,
        images.projects.gamemania.detail,
        images.projects.gamemania.cart,
        images.projects.gamemania.profile,
        images.projects.gamemania.admin,
      ],
    },
    {
      title: "Vinery",
      description: `Tienda online de vinos y productos gourmet desarrollada con WordPress, WooCommerce, Elementor, JavaScript, MySQL y Stripe, con precios dinámicos, descuentos por volumen, cupones personalizados y pagos seguros.`,
      link: "https://e26-atusergioj-vy.pruebamiweb.com/",
      tags: [
        "WORDPRESS",
        "WOOCOMMERCE",
        "ELEMENTOR",
        "JAVASCRIPT",
        "MYSQL",
        "STRIPE",
      ],
      images: [
        images.projects.vinery.home,
        images.projects.vinery.tinto,
        images.projects.vinery.sparkling,
        images.projects.vinery.productDetail,
        images.projects.vinery.news,
      ],
    },
  ],
};

export const education_dictionary = {
  EDUCATION_ES: [
    {
      name: "Desarrollo de Aplicaciones Web (DAW)",
      start_date: "2022",
      end_date: "2023",
      place: "IES CLAUDIO MOYANO",
      description: {
        "1": "Desarrollé aplicaciones web con HTML, CSS, JavaScript y bibliotecas de estilo como Bootstrap.",
        "2": "Participé en un proyecto grupal utilizando PHP y herramientas de control de versiones como Git.",
      },
    },
    {
      name: "Desarrollo de Aplicaciones Multiplataforma (DAM)",
      start_date: "2020",
      end_date: "2022",
      place: "IES CLAUDIO MOYANO",
      description: {
        "1": "Desarrollé aplicaciones de escritorio y Android utilizando Java, aplicando el patrón de diseño MVC.",
        "2": "Aprendí conceptos básicos de Unity y programé en C++.",
        "3": "Amplié mis conocimientos sobre bases de datos MySQL.",
      },
    },
  ],
  EDUCATION_EN: [
    {
      name: "Web Application Development (DAW)",
      start_date: "2022",
      end_date: "2023",
      place: "IES CLAUDIO MOYANO",
      description: {
        "1": "Developed web applications with HTML, CSS, JavaScript, and styling libraries such as Bootstrap.",
        "2": "Participated in a group project using PHP and version control tools like Git.",
      },
    },
    {
      name: "Cross-Platform Application Development (DAM)",
      start_date: "2020",
      end_date: "2022",
      place: "IES CLAUDIO MOYANO",
      description: {
        "1": "Developed desktop and Android applications using Java, applying the MVC design pattern.",
        "2": "Learned basic Unity concepts and programmed in C++.",
        "3": "Enhanced knowledge of MySQL databases.",
      },
    },
  ],
};

export const ui = {
  es: {
    html_title: "Portfolio de Sergio - Desarrollador y Programador Web",
    html_description:
      "Contrata a Sergio para crear aplicaciones web eficientes y escalables.",
    tech_stack: "Tecnologías",
    experience: "Experiencia",
    projects: "Proyectos",
    education: "Educación",
    about_me: "Sobre mí",
    top: "Inicio",
    //
    top_greeting: "Hola, soy Sergio",
    top_label: "Disponible para trabajar",
    top_text_part_1: "Desarrollador Full Stack",
    top_text_part_2: "con",
    top_text_part_3: "1 año de experiencia",
    top_text_part_4: "en la creación de",
    top_text_part_5: "soluciones web eficientes y escalables",
    top_meta:
      "Zamora, España · Remoto / híbrido · Abierto a traslado · Español nativo · Inglés C1",
    top_download_cv_text: "CV",
    top_download_cv_href: "/files/CV - Sergio Juárez Gago (ESP).pdf",
    top_download_cv_html: "CV - Sergio Juárez Gago (ESP).pdf",
    //
    tech_stack_database: "Bases de Datos",
    tech_stack_version_control: "Control de versiones",
    tech_stack_integration: "Calidad, pruebas e integración",
    //
    about_me_text:
      "Me especializo en soluciones web y microservicios con Java, Spring, React, TypeScript, Next.js, SQL y AWS, con foco en rendimiento y arquitectura mantenible. Me caracterizan la proactividad, la autogestión, la atención al detalle, la adaptabilidad, el trabajo en equipo, la comunicación y el pensamiento analítico. Mantengo una actitud de aprendizaje continuo. Fuera del código, me interesan los videojuegos, la música y el cine.",
    //
    footer_copyright: "2026 Sergio-JG. Hola Mundo.",
  },
  en: {
    html_title: "Sergio's Portfolio - Web Developer and Programmer",
    html_description:
      "Hire Sergio to create efficient and scalable web applications.",
    //
    tech_stack: "Technologies",
    experience: "Experience",
    projects: "Projects",
    education: "Education",
    about_me: "About Me",
    top: "Start",
    //
    top_greeting: "Hi, I'm Sergio",
    top_label: "Available for Work",
    top_text_part_1: "Full Stack Developer",
    top_text_part_2: "with",
    top_text_part_3: "1 year of experience",
    top_text_part_4: "in creating",
    top_text_part_5: "efficient and scalable web solutions",
    top_meta:
      "Zamora, Spain · Remote / hybrid · Open to relocation · Spanish (native) · English C1",
    top_download_cv_text: "CV",
    top_download_cv_href: "/files/CV - Sergio Juárez Gago (ENG).pdf",
    top_download_cv_html: "CV - Sergio Juárez Gago (ENG).pdf",
    //
    tech_stack_database: "Databases",
    tech_stack_version_control: "Version Control",
    tech_stack_integration: "Quality, Testing & Integration",
    //
    about_me_text:
      "I specialize in web solutions and microservices with Java, Spring, React, TypeScript, Next.js, SQL, and AWS, with a focus on performance and maintainable architecture. I bring proactivity, self-management, attention to detail, adaptability, teamwork, communication, and analytical thinking. I keep learning and improving my practices. Outside of coding, I'm interested in video games, music, and cinema.",
    //
    footer_copyright: "2026 Sergio-JG. Hello World.",
  },
};
