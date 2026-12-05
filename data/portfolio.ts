export type ProjectSlide = {
	image: string;
	label: string;
	fit?: 'cover' | 'contain';
};

export type Project = {
	id: string;
	title: string;
	eyebrow: string;
	type: string;
	status?: string;
	intro: string;
	story: string;
	description: string;
	highlights?: string[];
	details: string[];
	liveUrl: string;
	githubUrl: string;
	slides: ProjectSlide[];
	caseStudy?: {
		challenge: string;
		role: string;
		approach: string[];
		result: string;
	};
};

export type Capability = {
	number: string;
	title: string;
	body: string;
};

export type FocusArea = {
	icon: 'code' | 'people' | 'languages';
	title: string;
	body: string;
};

export type Experience = {
	period: string;
	role: string;
	company: string;
	place: string;
	body: string;
	skills: string[];
};

export const siteContent = {
	metadata: {
		title: 'Felipe Gonzalez | Full-Stack Developer',
		description: 'Felipe Gonzalez is a Full Stack Web Developer based in Vancouver, BC.',
	},
	navigation: {
		homeLabel: 'Home',
		aboutLabel: 'About me',
		projectsLabel: 'Projects',
	},
	hero: {
		title: 'Thoughtful products.',
		titleAccent: 'Built all the way through.',
		summary: "I'm Felipe. I combine product-minded design with practical full-stack development to make complex ideas feel clear and useful.",
		location: 'Vancouver, BC',
		roles: ['Full Stack Developer', 'Web Developer', 'CSS Enthusiast', 'a Human'],
	},
	about: {
		eyebrow: 'About me',
		title: 'Developer first, curious about the whole product.',
		intro: "I'm a Full Stack Developer based in Vancouver. I started in web design, and that background still shapes how I build. I care about clean code, thoughtful interfaces, and understanding the real problem before reaching for a solution.",
		details: "I like building things all the way through, from the first conversation to the interface and the systems behind it. I don't pretend to have every answer, but I ask good questions, learn quickly, and stay with the details until the product feels solid and useful.",
		resumeUrl: 'https://felipegonzalez.dev/felipe-gonzalez-resume.pdf',
	},
	experience: {
		eyebrow: 'Experience',
		title: 'The path to Full Stack',
		summary: 'I build useful products with solid code, clear thinking, and good communication.',
	},
	work: {
		eyebrow: 'Selected work',
		title: 'Featured projects',
	},
	capabilities: {
		eyebrow: 'Expertise',
		title: 'Capabilities',
	},
	contact: {
		eyebrow: 'Contact',
		title: 'Have a problem worth solving?',
		summary: "I'm open to full-time developer roles, contract work, and thoughtful collaborations.",
		email: 'hello@felipegonzalez.dev',
		linkedinUrl: 'https://www.linkedin.com/in/felipegonzalezcare/',
		githubUrl: 'https://github.com/psyout',
	},
	footer: {
		copyright: '© 2026 Felipe Gonzalez',
		note: 'Designed and developed with ❤️ in Vancouver, BC',
	},
} as const;

export const projects: Project[] = [
	{
		id: 'puretide',
		title: 'Puretide',
		eyebrow: 'Privacy-first commerce',
		type: 'E-commerce Web App',
		status: 'Active Development',
		intro: 'Puretide is an online shopping application focused on privacy and designed to provide a complete customer experience without analytics scripts, third party trackers, or unnecessary data collection.',
		story: 'Built from scratch with the Next.js, TypeScript, and Tailwind CSS, Puretide features a responsive storefront and a persistent shopping cart.',
		details: ['Next.js', 'TypeScript', 'Tailwind CSS'],
		description:
			'Behind the interface, secure server side APIs connect Zoho for inventory management and Wrike for order tracking, task management, and fulfillment. Automated transactional emails and CI/CD workflows support reliable communication, efficient operations, and consistent deployments.',
		highlights: ['Next.js', 'TypeScript', 'Tailwind CSS', 'APIs', 'Zoho', 'CI/CD workflows'],
		liveUrl: 'https://puretide.ca',
		githubUrl: 'https://github.com/psyout/puretide',
		caseStudy: {
			challenge: 'Make a complete shopping experience work without relying on third-party tracking, while keeping inventory and fulfillment connected to the business workflow.',
			role: 'Full-stack development and storefront design.',
			approach: [
				'Built a responsive storefront and persistent cart with Next.js, TypeScript, and Tailwind CSS.',
				'Kept inventory and order integrations behind server-side APIs so the browser does not need direct access to those services.',
				'Connected Zoho inventory, Wrike fulfillment, and transactional email to the order workflow.',
			],
			result: 'An active-development storefront that connects the customer journey to inventory and fulfillment while preserving the project’s privacy-first direction.',
		},
		slides: [
			{ image: '/static/images/puretide-products.webp', label: 'Product collection' },
			{ image: '/static/images/puretide-product-item.webp', label: 'Product details' },
			{ image: '/static/images/puretide-mobile1.webp', label: 'Mobile storefront', fit: 'contain' },
			{ image: '/static/images/puretide-mobile2.webp', label: 'Mobile checkout', fit: 'contain' },
		],
	},
	{
		id: 'vansippy',
		title: 'Vansippy',
		status: 'Active Development',
		eyebrow: 'Location-based discovery',
		type: 'Happy hour Finder Web App',
		intro: 'Vansippy is a full stack web application that helps people discover happy hour deals across Vancouver. Browser geolocation and Mapbox provide relevant nearby results in real time, making it easier to find the right place without searching through multiple websites.',
		story: 'The application combines a responsive React and Material UI interface with a Node.js, Express, and MongoDB backend. A RESTful API manages venue information, location data, and search results, while middleware handles validation, errors, and communication between the client and server.',
		details: ['React', 'Node.js', 'MongoDB'],
		description:
			'The project uses GitHub for version control and an automated deployment pipeline to Hostinger. This setup supports consistent releases, faster updates, and a reliable path from development to production.',
		highlights: ['React', 'Node.js', 'MongoDB', 'Mapbox', 'RESTful API', 'GitHub', 'Express'],
		liveUrl: 'https://vansippy.com/',
		githubUrl: 'https://github.com/psyout/capstone-client',
		caseStudy: {
			challenge: 'Help people find relevant happy hour deals near them without searching across multiple venue websites.',
			role: 'Full-stack application development.',
			approach: [
				'Combined browser geolocation and Mapbox with a responsive React interface for nearby discovery.',
				'Built a Node.js and Express API backed by MongoDB to manage venue, location, and search data.',
				'Added middleware for validation and error handling, with an automated deployment pipeline.',
			],
			result: 'An active-development location-based experience with a connected client, API, and data layer.',
		},
		slides: [
			{ image: '/static/images/vansippy-location.webp', label: 'Map experience' },
			{ image: '/static/images/vansippy-mobile1.webp', label: 'Mobile results', fit: 'contain' },
			{ image: '/static/images/vansippy-mobile2.webp', label: 'Deal details', fit: 'contain' },
		],
	},
	{
		id: 'andes-builders',
		title: 'Andes Builders',
		eyebrow: 'Construction and renovation',
		type: 'WordPress website',
		intro: 'A polished service-business website for a residential construction company, designed to establish trust and turn project interest into enquiries.',
		story: 'I installed and customized the WordPress theme, using custom CSS and PHP to create responsive layouts, clear service positioning, and direct conversion paths. Elementor keeps content editing flexible, while WooCommerce provides room for future service and product needs.',
		details: ['WordPress', 'PHP'],
		description: '',
		highlights: ['WordPress', 'PHP', 'WooCommerce', 'custom CSS'],
		liveUrl: 'https://andesbuilders.com/',
		githubUrl: '',
		caseStudy: {
			challenge: 'Give a residential construction business a credible web presence that makes its services and enquiry path easy to understand.',
			role: 'WordPress setup, theme customization, and responsive interface work.',
			approach: [
				'Customized the WordPress theme with CSS and PHP to align layouts with the business’s service positioning.',
				'Used Elementor to keep page content editable and structured the pages around clear enquiry paths.',
			],
			result: 'A responsive service website that presents the company’s work and gives prospective customers a direct route to enquire.',
		},
		slides: [
			{ image: '/static/images/andes-builders-craftsmanship.webp', label: 'Craftsmanship' },
			{ image: '/static/images/andes-builders-renovation.webp', label: 'Interior renovation' },
			{ image: '/static/images/andes-builders-project.webp', label: 'Completed project' },
		],
	},
	{
		id: 'instock',
		title: 'InStock',
		eyebrow: 'Inventory operations',
		type: 'Management system',
		intro: 'A modern inventory and warehouse management system developed collaboratively using an Agile workflow and a scalable full-stack architecture.',
		story: 'The product supports core CRUD workflows, dynamic search, responsive tables, and real-time validation. React and Sass power the interface while Node, Express, MySQL, and Knex handle the API and data layer.',
		details: ['React', 'Express', 'MySQL'],
		description: '',
		highlights: ['React', 'Express', 'MySQL', 'Knex', 'Node', 'Sass', 'API'],
		liveUrl: '',
		githubUrl: 'https://github.com/mannyv123/instock-client',
		caseStudy: {
			challenge: 'Make everyday inventory and warehouse updates easier to manage across a shared system.',
			role: 'Collaborative full-stack development in an Agile team.',
			approach: [
				'Built responsive React and Sass interfaces for CRUD workflows, search, and inventory tables.',
				'Connected the interface to a Node.js and Express API with MySQL and Knex for data access.',
				'Added validation and confirmation states to make common inventory actions clearer.',
			],
			result: 'A working management system covering core inventory and warehouse workflows.',
		},
		slides: [
			{ image: '/static/images/instock-card.webp', label: 'Inventory overview' },
			{ image: '/static/images/instock-mockup.webp', label: 'Warehouse workflow' },
			{ image: '/static/images/instock-mockup-edit.webp', label: 'Edit inventory' },
			{ image: '/static/images/instock-mockup-delete.webp', label: 'Delete confirmation' },
		],
	},
	{
		id: 'transportes-moran',
		title: 'Transportes Moran',
		eyebrow: 'Service business platform',
		type: 'Corporate website',
		intro: 'A focused digital presence for an aggregate transport business, designed to make its services clear and help customers start a conversation quickly.',
		story: 'The responsive single-page experience uses reusable React components and modular SCSS. I worked across interface design and front-end development, from early Figma decisions through production implementation.',
		details: ['React', 'SCSS', 'JavaScript', 'Figma'],
		description: '',
		highlights: ['React', 'SCSS', 'JavaScript', 'Figma'],
		liveUrl: 'https://www.transportesmoran.cl/',
		githubUrl: 'https://github.com/psyout/transportes-moran',
		slides: [
			{ image: '/static/images/transportes-moran-card.webp', label: 'Homepage' },
			{ image: '/static/images/transportes-moran-servicios.webp', label: 'Services' },
			{ image: '/static/images/transportes-moran-laptop-mockup.webp', label: 'Responsive layout', fit: 'contain' },
			{ image: '/static/images/transportes-moran-laptop-mockup2.webp', label: 'Project presentation', fit: 'contain' },
		],
	},
	{
		id: 'brainflix',
		title: 'BrainFlix',
		eyebrow: 'Video platform',
		type: 'Full-stack React app',
		intro: 'A responsive video platform built around dynamic routing, API-driven content, reusable interface components, and familiar viewing interactions.',
		story: 'React Router handles video selection while Axios connects the interface to a Node and Express REST API. The component structure keeps video, upload, and comment experiences modular and maintainable.',
		details: ['React', 'REST API', 'Node.js', 'Sass'],
		description: '',
		highlights: ['React Router', 'REST API', 'Node', 'Express', 'Axios'],
		liveUrl: '',
		githubUrl: 'https://github.com/psyout/felipe-gonzalez-brainflix',
		slides: [
			{ image: '/static/images/brainflix.webp', label: 'Video player' },
			{ image: '/static/images/brainflix-add-comment.webp', label: 'Comments' },
			{ image: '/static/images/brainflix-server.webp', label: 'API server' },
			{ image: '/static/images/brainflix-upload.webp', label: 'Video upload' },
		],
	},
	{
		id: 'bandsite',
		title: 'Bandsite',
		eyebrow: 'Music and community',
		type: 'Interactive band website',
		intro: 'A responsive website for an independent band, combining editorial content, photography, tour dates, and a community comment experience.',
		story: 'Semantic HTML, BEM-style Sass, and JavaScript create a lightweight front end. Axios connects the comments interface to an Express API, allowing visitors to read and add content dynamically.',
		details: ['HTML5', 'JavaScript', 'Axios', 'Sass'],
		description: '',
		highlights: ['JavaScript', 'Axios', 'BEM-style Sass', 'Express'],
		liveUrl: 'https://felipegonzalez.dev/bandsite/',
		githubUrl: '',
		slides: [
			{ image: '/static/images/bandsite.webp', label: 'Band story' },
			{ image: '/static/images/bandsite-shows.webp', label: 'Tour dates' },
		],
	},
];

export const capabilities: Capability[] = [
	{
		number: '01',
		title: 'Frontend Development',
		body: 'Responsive interfaces and reusable component systems designed to stay fast, clear, and consistent across devices.',
	},
	{
		number: '02',
		title: 'Backend Development',
		body: 'Reliable APIs and data flows that connect products to business tools, automate workflows, and support production growth.',
	},
	{
		number: '03',
		title: 'Interface Design',
		body: 'Practical product experiences that turn complex requirements into clear user journeys and scalable visual systems.',
	},
];

export const focusAreas: FocusArea[] = [
	{
		icon: 'code',
		title: 'Design + development',
		body: 'I bring design thinking to every layer, from the interface to the systems behind it.',
	},
	{
		icon: 'people',
		title: 'Clear communication',
		body: 'Client work and team training taught me to explain trade-offs clearly and keep projects moving.',
	},
	{
		icon: 'languages',
		title: 'Bilingual perspective',
		body: 'Fluent in English and Spanish, with experience working across Canada and Chile.',
	},
];

export const experience: Experience[] = [
	{
		period: 'Apr 2023 — Present',
		role: 'Full Stack Developer',
		company: 'Freelance',
		place: 'Vancouver · Remote',
		body: 'Designing, building, deploying, and maintaining production web applications, from responsive interfaces and reusable components to APIs, third-party integrations, and automated workflows.',
		skills: ['React', 'Next.js', 'TypeScript', 'Node.js', 'REST APIs', 'Tailwind CSS', 'Git', 'CI/CD workflows', 'WordPress', 'Python', 'MySQL', 'MongoDB'],
	},
	{
		period: 'Jan 2024 — Mar 2026',
		role: 'Operations & Team Trainer',
		company: '1-800-GOT-JUNK?',
		place: 'Vancouver',
		body: 'Trained new team members and coordinated daily operations, strengthening leadership, communication, and practical problem-solving in a fast-paced environment.',
		skills: ['Team Training', 'Operations', 'Leadership', 'Communication'],
	},
	{
		period: 'Apr 2022 — Apr 2023',
		role: 'Frontend Developer',
		company: 'NotCo · Freelance',
		place: 'Remote · Vancouver, BC',
		body: 'Developed and maintained responsive React features, built reusable components, integrated REST APIs, and collaborated through Git, pull requests, and code reviews.',
		skills: ['React', 'JavaScript', 'REST APIs', 'Responsive Design', 'Accessibility'],
	},
	{
		period: 'Jan 2018 — May 2020',
		role: 'Web Designer',
		company: 'Natura · Freelance',
		place: 'Remote · Vancouver, BC',
		body: 'Designed digital and print campaign assets, landing page visuals, and reusable brand systems while collaborating with cross-functional teams and handing off Figma, SVG, and raster assets.',
		skills: ['Figma', 'Adobe InDesign', 'Design Systems', 'Landing Pages', 'Collaboration'],
	},
	{
		period: 'Sep 2016 — Jan 2018',
		role: 'Frontend Developer',
		company: 'Cencosud Paris S.A.',
		place: 'Chile',
		body: 'Developed and maintained responsive web interfaces, implemented mobile-friendly layouts, and collaborated with development teams using Git and Agile workflows.',
		skills: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design', 'Git', 'Agile Workflows'],
	},
	{
		period: 'Oct 2012 — Sep 2016',
		role: 'Web Designer',
		company: 'Puntos Cencosud',
		place: 'Chile',
		body: 'Designed landing pages from wireframes and mockups through HTML and CSS implementation, built email campaigns across major marketing platforms, and adapted digital designs for offset printing.',
		skills: ['HTML5', 'CSS3', 'Email Marketing', 'Salesforce Marketing Cloud', 'Campaign Design', 'Adobe Illustrator'],
	},
	{
		period: 'Oct 2011 — Oct 2012',
		role: 'Web Designer',
		company: 'DDB Chile · Contract',
		place: 'Chile',
		body: 'Created print-ready campaign materials and designed user-friendly digital landing pages focused on clear communication, stronger user experiences, and conversions.',
		skills: ['Wireframing', 'Adobe Photoshop', 'Landing Pages', 'Offset Printing', 'Email Marketing'],
	},
];
