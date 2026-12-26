export type TechAsset = { kind: "svg-url"; src: string };

export interface TechnologyItem {
  name: string;
  class: string;
  asset: TechAsset;
}

const BASE = "/technology-logos";

export const TECHNOLOGIES = {
  AWS: {
    name: "AWS",
    class: "text-orange-300/90",
    asset: { kind: "svg-url", src: `${BASE}/aws.svg` },
  },
  BOOTSTRAP: {
    name: "Bootstrap",
    class: "text-purple-300/90",
    asset: { kind: "svg-url", src: `${BASE}/bootstrap.svg` },
  },
  CSS3: {
    name: "CSS3",
    class: "text-blue-300/90",
    asset: { kind: "svg-url", src: `${BASE}/css.svg` },
  },
  ELEMENTOR: {
    name: "Elementor",
    class: "text-pink-300/90",
    asset: { kind: "svg-url", src: `${BASE}/elementor.svg` },
  },
  GIT: {
    name: "Git",
    class: "text-orange-300/90",
    asset: { kind: "svg-url", src: `${BASE}/git.svg` },
  },
  GITHUB: {
    name: "GitHub",
    class: "text-white/90",
    asset: { kind: "svg-url", src: `${BASE}/github.svg` },
  },
  HIBERNATE: {
    name: "Hibernate",
    class: "text-yellow-300/90",
    asset: { kind: "svg-url", src: `${BASE}/hibernate.svg` },
  },
  HTML5: {
    name: "HTML5",
    class: "text-orange-300/90",
    asset: { kind: "svg-url", src: `${BASE}/html5.svg` },
  },
  JAVA: {
    name: "Java",
    class: "text-orange-300/90",
    asset: { kind: "svg-url", src: `${BASE}/java.svg` },
  },
  JAVASCRIPT: {
    name: "JavaScript",
    class: "text-yellow-300/90",
    asset: { kind: "svg-url", src: `${BASE}/javascript.svg` },
  },
  JENKINS: {
    name: "Jenkins",
    class: "text-red-300/90",
    asset: { kind: "svg-url", src: `${BASE}/jenkins.svg` },
  },
  JUNIT: {
    name: "JUnit",
    class: "text-green-300/90",
    asset: { kind: "svg-url", src: `${BASE}/junit.svg` },
  },
  MOCKITO: {
    name: "Mockito",
    class: "text-green-300/90",
    asset: { kind: "svg-url", src: `${BASE}/mockito.svg` },
  },
  MYSQL: {
    name: "MySQL",
    class: "text-sky-300/90",
    asset: { kind: "svg-url", src: `${BASE}/mysql.svg` },
  },
  NEXTJS: {
    name: "Next.js",
    class: "text-slate-200/90",
    asset: { kind: "svg-url", src: `${BASE}/nextjs.svg` },
  },
  PHP: {
    name: "PHP",
    class: "text-indigo-300/90",
    asset: { kind: "svg-url", src: `${BASE}/php.svg` },
  },
  POSTGRESQL: {
    name: "PostgreSQL",
    class: "text-blue-300/90",
    asset: { kind: "svg-url", src: `${BASE}/postgresql.svg` },
  },
  REACT: {
    name: "React",
    class: "text-cyan-300/90",
    asset: { kind: "svg-url", src: `${BASE}/react.svg` },
  },
  SONAR: {
    name: "Sonar",
    class: "text-sky-300/90",
    asset: { kind: "svg-url", src: `${BASE}/sonar.svg` },
  },
  SPRING: {
    name: "Spring",
    class: "text-green-300/90",
    asset: { kind: "svg-url", src: `${BASE}/spring.svg` },
  },
  SPRING_BOOT: {
    name: "Spring Boot",
    class: "text-green-300/90",
    asset: { kind: "svg-url", src: `${BASE}/springboot.svg` },
  },
  STRIPE: {
    name: "Stripe",
    class: "text-purple-300/90",
    asset: { kind: "svg-url", src: `${BASE}/stripe.svg` },
  },
  TAILWIND_CSS: {
    name: "Tailwind CSS",
    class: "text-cyan-300/90",
    asset: { kind: "svg-url", src: `${BASE}/tailwindcss.svg` },
  },
  TYPESCRIPT: {
    name: "TypeScript",
    class: "text-blue-300/90",
    asset: { kind: "svg-url", src: `${BASE}/typescript.svg` },
  },
  WOOCOMMERCE: {
    name: "WooCommerce",
    class: "text-purple-300/90",
    asset: { kind: "svg-url", src: `${BASE}/woocommerce.svg` },
  },
  WORDPRESS: {
    name: "WordPress",
    class: "text-sky-300/90",
    asset: { kind: "svg-url", src: `${BASE}/wordpress.svg` },
  },
} as const satisfies Record<string, TechnologyItem>;

export type TechnologyKey = keyof typeof TECHNOLOGIES;
