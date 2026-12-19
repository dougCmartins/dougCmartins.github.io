export const cvFile = {
  href: '/cv/Douglas_da_Cruz_Martins.pdf',
  downloadName: 'Douglas_da_Cruz_Martins.pdf',
} as const

export const contact = {
  email: 'dcmartinsdev@gmail.com',
  github: 'https://github.com/dougCmartins',
  linkedin: 'https://www.linkedin.com/in/dougcmartins/',
  phone: '+5514998067008',
  phoneLabel: '(14) 99806-7008',
} as const

export const currentStack = ['PHP 8', 'Laravel', 'Vue.js', 'Nuxt', 'MySQL', 'RabbitMQ', 'Redis', 'Claude', 'Cursor'] as const

/* Two levels for recruiters: what I use every day and what I have shipped with in past roles. */
export const stackMastery = {
  core: ['PHP 8', 'Laravel', 'Vue.js 3', 'Nuxt', 'JavaScript', 'TypeScript', 'MySQL', 'RabbitMQ', 'Redis', 'APIs REST', 'Pinia', 'Tailwind', 'Docker', 'Git', 'Claude Code', 'Cursor'],
  worked: ['PostgreSQL', 'Directus', 'Node.js', 'Angular', 'JSON:API', 'Pest', 'Vitest', 'Jest', 'Playwright', 'Datadog', 'New Relic', 'GA4', 'Bootstrap', 'CI/CD'],
} as const

export const stackGroupItems = [
  ['PHP 8', 'Laravel', 'JavaScript', 'TypeScript', 'Vue.js 3', 'Nuxt 4 (SSR)', 'Pinia', 'vue-i18n', 'Node.js', 'Angular', 'HTML5', 'CSS3', 'Tailwind', 'Bootstrap'],
  ['MySQL', 'PostgreSQL', 'RabbitMQ', 'Redis', 'Directus (headless CMS)', 'Docker', 'Git'],
  ['APIs REST', 'JSON:API', 'DDD', 'Clean Code', 'Strangler Fig', 'New Relic', 'Datadog RUM', 'Core Web Vitals', 'Pest', 'Vitest', 'Jest', 'Playwright', 'GA4', 'OWASP', '2FA', 'ACL', 'CI/CD', 'Vite', 'Claude', 'Cursor'],
] as const

export const experienceStacks = {
  locaweb: ['TypeScript', 'Vue 3', 'Nuxt 4', 'Directus', 'PostgreSQL', 'Tailwind', 'Vitest', 'Playwright', 'GA4'],
  greenn: ['PHP', 'Laravel', 'Vue.js', 'Nuxt', 'Pinia', 'MySQL', 'RabbitMQ', 'Redis', 'Datadog', 'Pest', 'Playwright'],
  tray: ['PHP', 'Laravel', 'Vue.js', 'JavaScript', 'MySQL', 'New Relic'],
  desk360: ['PHP', 'Laravel', 'Vue.js', 'JavaScript', 'MySQL', 'JSON:API'],
  cuca: ['PHP', 'JavaScript', 'Angular 4', 'Node.js', 'PostgreSQL', 'HTML5', 'CSS', 'Bootstrap'],
} as const

export const companyLinks = {
  locaweb: 'https://www.linkedin.com/company/87labs/',
  greenn: 'https://www.linkedin.com/company/greenn-oficial/',
  tray: 'https://www.linkedin.com/company/tray/',
  desk360: 'https://www.linkedin.com/company/locaweb/',
  cuca: 'https://www.linkedin.com/company/cucafrescainformatica/',
} as const

export const experienceMedia = {
  locaweb: {
    site: 'https://www.locaweb.com.br/',
    host: 'locaweb.com.br',
    shot: '/images/experience/locaweb-lg.webp',
    shotSmall: '/images/experience/locaweb-sm.webp',
  },
  greenn: {
    site: 'https://greenn.com.br/',
    host: 'greenn.com.br',
    shot: '/images/experience/greenn-lg.webp',
    shotSmall: '/images/experience/greenn-sm.webp',
  },
  tray: {
    site: 'https://tray.com.br/',
    host: 'tray.com.br',
    shot: '/images/experience/tray-lg.webp',
    shotSmall: '/images/experience/tray-sm.webp',
  },
  desk360: {
    site: 'https://www.facebook.com/Desk360?locale=pt_BR',
    host: 'desk360.com.br',
    shot: '/images/experience/desk360-lg.webp',
    shotSmall: '/images/experience/desk360-sm.webp',
  },
  cuca: {
    site: 'https://www.cucafresca.com.br/',
    host: 'cucafresca.com.br',
    shot: '/images/experience/cuca-lg.webp',
    shotSmall: '/images/experience/cuca-sm.webp',
  },
} as const

export const testimonials = [
  {
    id: 'nana',
    name: 'Nanachara Vicente da Silva',
    role: 'Squad Leader',
    quote: 'Douglas tem um olhar crítico com relação ao código gerado. Das poucas pessoas que naturalmente levam em conta a segurança da informação. Um profissional ético e muito alinhado com as necessidades da empresa e do cliente final.',
    photo: '/images/depoimentos/nana.jpg',
    monogram: null,
  },
  {
    id: 'samuel',
    name: 'Samuel Pereira',
    role: 'Tech Lead',
    quote: 'Tive o privilégio de trabalhar em 2026 com o Douglas na Greenn. Ele sempre buscou agregar ao time tecnicamente e não disseminação de conhecimento. Buscou sempre fazer entregas com ótima qualidade e senso crítico, não limitando-se somente ao básico. Recomendo fortemente o Douglas como um profissional altamente competente, compromissado e com alto senso crítico e coletivo.',
    photo: '/images/depoimentos/samuel.jpg',
    monogram: null,
  },
  {
    id: 'rayanne',
    name: 'Rayanne Bertolace Lima',
    role: 'Front-End Lead',
    quote: 'Trabalhei no mesmo time de Experience da Greenn com o Douglas nos últimos 3 meses e desde o início da minha trajetória na empresa sempre foi muito solícito, me dando ótimas dicas, demonstrando grande domínio em habilidades técnicas e soft skills. Tem o perfil de um profissional sempre preocupado com qualidade, agilidade e crescimento em equipe. Uma pessoa de fácil convivência, que levanta pontos pertinentes nas tarefas e se dedica em cada entrega. Tenho certeza que agrega muito por onde passar.',
    photo: '/images/depoimentos/rayanne.jpg',
    monogram: null,
  },
  {
    id: 'hiury',
    name: 'Hiury Joaquim Oliveira André Araújo',
    role: 'Líder Técnico',
    quote: 'Gostaria de expressar minha sincera recomendação para Douglas Martins, com quem tive o prazer de trabalhar por mais de dois anos no Backoffice da Tray. Douglas é um profissional excepcionalmente competente e habilidoso, cujas contribuições foram fundamentais para o sucesso de nossa equipe. Sua dedicação, expertise técnica e capacidade de resolver problemas com eficiência fizeram dele uma peça-chave em nossos projetos. Tenho total confiança em seu potencial e sei que ele continuará a agregar valor em qualquer desafio que enfrentar.',
    photo: '/images/depoimentos/yuri_tray.jpg',
    monogram: null,
  },
] as const
