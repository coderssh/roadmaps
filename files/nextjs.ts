import { Roadmap } from '@/types/roadmap';

export const nextjsRoadmap: Roadmap = {
    slug: 'nextjs',
    title: 'Next.js Roadmap',
    description: 'A comprehensive path to master Next.js, the React framework for the web.',
    type: 'technology',
    introduction: {
        whatIs: 'Next.js is a React-based framework for building full-stack web applications. It provides server-side rendering (SSR), static site generation (SSG), file-based routing with the App Router, API routes, built-in optimization for images and fonts, and seamless deployment on Vercel or self-hosted environments. Next.js is the go-to choice for production React apps that need SEO, performance, and a great developer experience.',
        whyNeeded: 'Next.js powers thousands of production sites and is the default choice for many teams building with React. It solves routing, data fetching, and deployment in one stack. Learning Next.js prepares you for full-stack and front-end roles where React and server-side rendering are required. The App Router and Server Components represent the future of React on the web.',
        technologies: ['React Refresher', 'App Router & Routing', 'Styling & Optimization', 'Data Fetching & Server Components', 'Client Components & Server Actions', 'Caching', 'Authentication', 'API Routes & Middleware', 'Deployment'],
        introStatement: 'Follow this 6-week roadmap from React basics and Next.js setup to routing, data fetching, Server Actions, caching, auth, and deployment—with preparation steps, extended descriptions, and Perplexity links for each topic.',
    },
    seo: {
        title: 'Complete Next.js Roadmap for Frontend Developers | Coders.sh',
        description: 'Master Next.js step by step with this complete roadmap for frontend developers. Learn SSR, routing, performance, projects, and best practices.',
        /** ISO 8601 duration for Course schema (6 weeks). */
        timeRequired: 'P6W',
        /** Course schema: level shown in search. */
        educationalLevel: 'Beginner to Intermediate',
        /** When this roadmap was last updated (ISO 8601). Used in WebPage and Course schema. */
        dateModified: '2026-02-17',
        /** Align with on-site prerequisites (BeforeLearningSheet). */
        coursePrerequisites: [
            { name: 'HTML Roadmap', roadmapSlug: 'html' },
            { name: 'CSS Roadmap', roadmapSlug: 'css' },
            { name: 'JavaScript Roadmap', roadmapSlug: 'javascript' },
            { name: 'React Roadmap', roadmapSlug: 'react' },
        ],
        keywords: [
            'Next.js roadmap',
            'learn Next.js',
            'Next.js tutorial',
            'Next.js App Router',
            'Next.js Server Components',
            'Next.js Server Actions',
            'React full-stack',
            'Next.js deployment',
            'Next.js Vercel',
            'Next.js course',
        ],
        faqs: [
            {
                question: 'What is Next.js?',
                answer: 'Next.js is a React framework for building production-ready web applications. It supports server-side rendering, static generation, the App Router, API routes, image optimization, and easy deployment. It is widely used for modern React applications at scale.'
            },
            {
                question: 'How long does it take to learn Next.js?',
                answer: 'The time required to learn Next.js depends on your goals, current skill level, and how much time you can dedicate. Beginners with React knowledge can learn the basics in a few weeks, while developers aiming for production-ready skills may take longer. This roadmap adapts to different learning speeds and provides a personalized path based on your level and objectives.'
            },
            {
                question: 'Do I need to know React before learning Next.js?',
                answer: 'Yes. Next.js is built on React. You should understand components, props, state, hooks, and basic React patterns. This roadmap includes a short React refresher, but complete a React roadmap first if you are new to React.'
            },
            {
                question: 'What will I learn in the Next.js roadmap?',
                answer: 'You will learn React essentials, Next.js project setup, App Router (layouts, pages, dynamic routes), styling with Tailwind and CSS Modules, data fetching and Server Components, Client Components and Server Actions, caching and revalidation, authentication (NextAuth, Clerk), API routes and middleware, and deployment using Vercel or self-hosting.'
            },
            {
                question: 'Is Next.js good for beginners?',
                answer: 'Next.js is best suited for developers who already understand React and basic web concepts. Once you have that foundation, the framework is beginner-friendly with strong documentation and clear conventions, especially when following a structured roadmap.'
            },
            {
                question: 'What is the best way to learn Next.js?',
                answer: 'The best approach is to follow this roadmap step by step: React refresher, routing and layouts, styling, data fetching and Server Components, Client Components and Server Actions, caching and authentication, API routes and middleware, and deployment. Build a small full-stack project like a blog, dashboard, or SaaS-style app alongside learning.'
            },
            {
                question: 'Is Next.js required for frontend developers?',
                answer: 'For modern frontend roles, Next.js is increasingly expected. Many companies use it as the default React framework for performance, SEO, and full-stack capabilities. While not mandatory everywhere, learning Next.js significantly improves your frontend job readiness.'
            },
            {
                question: 'Should I learn everything in this Next.js roadmap?',
                answer: 'No. You do not need to learn everything in this roadmap. The roadmap is designed to be flexible and goal-driven. Focus on the sections that align with your role, experience level, and career goals. Frontend developers may follow the full path, while others can skip advanced or role-specific topics and learn only what is relevant to their needs.'
            },
            {
                question: 'Should I learn Pages Router or App Router?',
                answer: 'You should focus on the App Router. It is the modern and recommended approach in Next.js, introducing layouts, Server Components, Server Actions, and better data fetching patterns. Pages Router knowledge is useful only for maintaining older projects.'
            },
            {
                question: 'Do I need to learn backend concepts for Next.js?',
                answer: 'Basic backend concepts are helpful. You should understand APIs, authentication, middleware, and databases at a high level. This roadmap teaches only what is necessary to build and deploy real-world Next.js applications without turning it into a full backend course.'
            },
            {
                question: 'Is Next.js good for SEO?',
                answer: 'Yes. Next.js is excellent for SEO because it supports server-side rendering, static generation, metadata handling, and performance optimizations out of the box. This makes it a strong choice for content-heavy and marketing-driven websites.'
            },
            {
                question: 'Can I build full-stack apps with Next.js?',
                answer: 'Yes. Next.js supports full-stack development using API routes, Server Actions, authentication libraries, and database integrations. Many production applications use Next.js as both the frontend and lightweight backend.'
            },
            {
                question: 'What kind of projects should I build with Next.js?',
                answer: 'Good projects include blogs, dashboards, admin panels, SaaS landing pages, content platforms, and small full-stack apps. These projects help you practice routing, data fetching, auth, and deployment in real-world scenarios.'
            },
            {
                question: 'Is Next.js enough to get a frontend job?',
                answer: 'Next.js is a strong advantage but not enough alone. You should also know core React, JavaScript, HTML, CSS, performance basics, accessibility, and common frontend interview topics. This roadmap complements those skills.'
            },
            {
                question: 'How is Next.js different from plain React?',
                answer: 'Next.js adds routing, server-side rendering, static generation, API routes, performance optimizations, and production tooling on top of React. Plain React focuses only on the UI layer, while Next.js provides a full application framework.'
            },
        ],
    },
    goalWhy: {
        'frontend-dev': 'As a frontend developer, Next.js is a core skill for building high-quality, production-ready user interfaces. This roadmap focuses on practical concepts, real-world patterns, and portfolio-ready outcomes such as routing, data fetching, rendering strategies, and performance optimization.',
        'backend-dev': 'As a backend developer, Next.js is not required. Your focus should be on API design, authentication, databases, scalability, and backend frameworks. Only a basic understanding of how frontend frameworks like Next.js consume APIs is enough for effective collaboration.',
        'fullstack-dev': 'As a fullstack developer, Next.js may be required depending on the product and team stack. What matters most is your ability to connect frontend requirements with backend logic, APIs, and databases. This roadmap helps you understand Next.js well enough to build and ship end-to-end features while keeping a strong focus on system design, data flow, and real-world integration.',  
        'mobile-dev': 'As a mobile developer, Next.js is not required. Your priority should be native or cross-platform mobile frameworks, API integration, state management, and mobile performance. A high-level understanding of web architectures is sufficient when coordinating with web teams.',
        'data-analyst': 'As a data analyst, Next.js is not required. Your focus should be on data analysis, visualization tools, SQL, Python, dashboards, and communicating insights. Basic awareness of how dashboards or reports are presented in web apps is enough for collaboration.',
        'data-engineer': 'As a data engineer, Next.js is not required. The core skills you need are data pipelines, ETL processes, data modeling, orchestration, and reliability. Understanding how data is exposed via APIs or dashboards matters more than frontend frameworks.',
        'ml-engineer': 'As an ML engineer, Next.js is not required. Your primary focus should be model development, training, evaluation, deployment, and MLOps. A surface-level understanding of how models are consumed by frontend applications is sufficient for production workflows.',
        'frontend-interviews': 'For frontend interviews, Next.js is often expected and highly valuable. Understanding routing, rendering strategies, performance trade-offs, and real-world usage improves both technical answers and architectural discussions.',
        'backend-interviews': 'For backend interviews, Next.js is not required. Interviewers care more about APIs, databases, system design, scalability, and performance. Familiarity with how frontend frameworks interact with backend systems is a plus, not a necessity.',
        'data-interviews': 'For data interviews, Next.js is not required. What matters most is data reasoning, problem-solving, pipelines, analytics, and system-level thinking. Knowing how data products are surfaced to users can help, but frontend skills are optional.',
    },
    sections: [
        // =========================================================================
        // PHASE 1: FOUNDATIONS (Weeks 1-2)
        // =========================================================================
        {
            "section": 1,
            "title": "React, Setup & Routing",
            "description": "React fundamentals, Next.js setup, and App Router",
            "topics": [
                {
                    "title": "React Essentials",
                    "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": ["Building React Foundations", "Mastering React Hooks", "Applying React in Next.js"],
                    "whatToSearch": "React functional components props hooks tutorial",
                    "preparationIntro": {
                        "intro": "Next.js is built on React. Before diving into the framework, ensure you are comfortable with components, props, state, and hooks. A quick refresher will make App Router and Server Components much easier.",
                        "points": [
                            "Components: function components that return JSX; props for passing data.",
                            "State: useState for local state; useEffect for side effects and subscriptions.",
                            "Hooks: rules of hooks (only at top level); custom hooks for reuse."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Build a component that accepts and uses props",
                            "description": "Create a simple functional component, like `WelcomeMessage`, that takes a `name` prop and displays a greeting. Then create a parent component that renders it multiple times with different names. This exercise will solidify your understanding of component composition and the one‑way data flow. After that, add conditional rendering: if a `show` prop is false, return `null` or a placeholder. You'll learn how to make components flexible and reusable – a skill you'll use constantly in Next.js where pages and layouts are components. Aim to write the component in a separate file and import it, mimicking real project structure.",
                            "whatToSearch": "React function component props and JSX example",
                            "resources": [{ "title": "Your First Component", "url": "https://react.dev/learn/your-first-component" }]
                        },
                        {
                            "title": "Implement a counter with useState and fetch data with useEffect",
                            "description": "Build a component that includes a counter with increment and decrement buttons using `useState`. Then, add a `useEffect` that fetches data from a public API (like JSONPlaceholder) when the component mounts, and displays the data. Pay close attention to the dependency array: pass an empty array for mount‑only effects, and include variables that the effect depends on. Also, add a cleanup function (e.g., aborting a fetch or removing an event listener) to avoid memory leaks. This step prepares you for handling client‑side interactivity in Next.js, where you'll often use `useEffect` inside Client Components to manage browser‑only side effects.",
                            "whatToSearch": "React useState useEffect with fetch and cleanup example",
                            "resources": [{ "title": "State", "url": "https://react.dev/learn/state-a-components-memory" }]
                        },
                        {
                            "title": "Create and use a custom hook that encapsulates logic",
                            "description": "Write a custom hook called `useLocalStorage` that reads a key from `localStorage` and synchronizes it with `useState`. It should return a `[value, setValue]` pair and automatically persist changes back to `localStorage`. Then, use this hook in a component that stores a user preference (e.g., theme or language). This teaches you how to reuse stateful logic across components – a pattern that's essential in large Next.js applications where you'll often abstract logic like authentication, form handling, or data fetching into custom hooks. Also, ensure you follow the rules of hooks: call your custom hook only at the top level of a function component or another hook.",
                            "whatToSearch": "React custom hook useLocalStorage example",
                            "resources": [{ "title": "Hooks", "url": "https://react.dev/reference/react" }]
                        }
                    ],
                    "resources": [{ "title": "React Official Docs", "url": "https://react.dev", "type": "documentation" }],
                    "prerequisites": [{ "title": "React", "roadmapSlug": "react" }],
                    "subtopics": [
                        {
                            "title": "Components & Props",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Writing Reusable UI Components", "Passing Data with Props", "Composing Components"],
                            "description": "Components are the building blocks of any React application. In Next.js, every page, layout, and UI piece is a component. You define them as JavaScript functions that return JSX – a syntax that looks like HTML but lets you embed JavaScript expressions inside curly braces. Props (short for properties) are how you pass data from a parent component to a child. They are read‑only: a component should never modify its own props. For example, a `UserCard` component might accept `name`, `email`, and `avatarUrl` props and render them inside a styled div. This pattern lets you build complex interfaces by composing small, focused components. In the App Router, even your page files are components that receive `params` and `searchParams` as props. Mastering this allows you to create maintainable, predictable UIs that are easy to test and reuse across your project. Avoid the common pitfall of passing too many props down multiple levels; consider using composition or context when props become cumbersome.",
                            "whatToSearch": "React component composition props drilling example",
                            "resources": [{ "title": "Components", "url": "https://react.dev/learn/your-first-component", "type": "documentation" }]
                        },
                        {
                            "title": "State & Effects",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Managing Local State", "Handling Side Effects", "Using useState and useEffect"],
                            "description": "State gives components memory. With `useState`, you can store values that persist across renders and trigger updates when they change. For example, `const [count, setCount] = useState(0)` creates a counter that re‑renders the component every time `setCount` is called. Effects, via `useEffect`, let you synchronize your component with external systems – like fetching data, subscribing to events, or manually changing the DOM. The effect runs after the browser paints, so it doesn't block rendering. In Next.js, you'll use state and effects mainly inside Client Components (those with the `\"use client\"` directive) for interactive parts. But keep in mind that Next.js encourages fetching data directly in Server Components where possible, which avoids the need for `useEffect` altogether. When you do use effects, always provide a dependency array to control when they re‑run; an empty array means the effect runs only once after mount. Also, return a cleanup function to prevent memory leaks, especially when dealing with subscriptions or network requests.",
                            "whatToSearch": "React useState useEffect with cleanup and dependency array",
                            "resources": [{ "title": "State", "url": "https://react.dev/learn/state-a-components-memory", "type": "documentation" }]
                        },
                        {
                            "title": "Hooks",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Understanding Hooks Rules", "Creating Custom Hooks", "Optimizing with useMemo/useCallback"],
                            "description": "Hooks are functions that let you \"hook into\" React state and lifecycle features from function components. They were introduced to replace class components with a simpler, more composable pattern. The most common hooks are `useState` and `useEffect`, but you'll also encounter `useContext`, `useReducer`, `useCallback`, `useMemo`, and `useRef`. The rules are strict: only call hooks at the top level of your function component or custom hook (not inside loops, conditions, or nested functions), and only call them from React functions. Violating these rules leads to unpredictable bugs. Custom hooks let you extract reusable logic into a function that starts with `use` and can call other hooks. For instance, you might build a `useWindowSize` hook that tracks the browser dimensions. In Next.js, hooks are only available in Client Components, so you must add `\"use client\"` at the top of any file that uses them. Understanding hooks deeply is essential for building interactive features like forms, modals, and real‑time updates.",
                            "whatToSearch": "React custom hook example useLocalStorage useWindowSize",
                            "resources": [{ "title": "Hooks", "url": "https://react.dev/reference/react", "type": "documentation" }]
                        }
                    ]
                },
                {
                    "title": "Getting Started with Next.js",
                    "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": ["Scaffolding Next.js Apps", "Exploring App Router Structure", "Understanding Next.js Benefits"],
                    "whatToSearch": "Next.js tutorial create-next-app app router project structure",
                    "preparationIntro": {
                        "intro": "Next.js adds structure and tooling on top of React: file-based routing, server rendering, and optimized builds. Your first step is to create a project and understand the app directory.",
                        "points": [
                            "Why Next.js: SSR, SSG, built-in routing, image optimization, and great DX.",
                            "create-next-app scaffolds a project with TypeScript and App Router.",
                            "The app directory: folders define routes; layout and page files define UI."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Set up a new Next.js project with the App Router",
                            "description": "Open your terminal and run `npx create-next-app@latest`. During the setup, you'll be prompted to choose options. Make sure to select \"Yes\" for TypeScript, ESLint, Tailwind CSS, and **the App Router**. Also decide whether to use the `src/` directory (optional but recommended for larger projects). After the installation completes, `cd` into your new project and run `npm run dev`. Open `http://localhost:3000` to see the default welcome page. Explore the generated files: `app/layout.tsx` contains the root layout, `app/page.tsx` is the homepage. This exercise gives you a working Next.js environment and lets you see the hot‑reloading development server in action – essential for rapid iteration.",
                            "whatToSearch": "create-next-app with app router typescript tailwind setup",
                            "resources": [{ "title": "Installation", "url": "https://nextjs.org/docs/getting-started/installation" }]
                        },
                        {
                            "title": "Add a new page and observe the automatic routing",
                            "description": "Inside the `app/` directory, create a new folder named `about`. Inside it, create a file called `page.tsx`. Write a simple React component that returns `<h1>About Us</h1>`. Visit `http://localhost:3000/about` – you'll see your new page without any configuration. Next, create another folder `blog` and inside it a `page.tsx` that displays a list of placeholder posts. This demonstrates how file‑based routing works in Next.js: folders become route segments, and `page.tsx` defines the UI for that exact URL path. Also try adding `layout.tsx` inside the `blog` folder to wrap all blog pages with shared navigation. This hands‑on step solidifies the foundation of the App Router.",
                            "whatToSearch": "Next.js app directory create new page layout file structure",
                            "resources": [{ "title": "Project Structure", "url": "https://nextjs.org/docs/getting-started/project-structure" }]
                        },
                        {
                            "title": "Explore the benefits of Next.js by adding a static image and a link",
                            "description": "Place an image file (e.g., `logo.png`) inside the `public/` folder. In `app/page.tsx`, import the `Image` component from `next/image` and use it to display the image with `src=\"/logo.png\"` and `width`/`height` attributes. Notice how Next.js automatically optimizes the image (you can see it in the network tab). Next, import `Link` from `next/link` and add a link to your `/about` page. Clicking it should navigate without a full page refresh – that's client‑side navigation. Finally, inspect the source of the page: you'll see pre‑rendered HTML (if you built the project) because Next.js generates static content by default. This step helps you appreciate the performance benefits and developer experience that Next.js provides over plain React.",
                            "whatToSearch": "Next.js Image component and Link usage example",
                            "resources": [{ "title": "Introduction", "url": "https://nextjs.org/learn/dashboard-app/getting-started" }]
                        }
                    ],
                    "resources": [{ "title": "Next.js Docs", "url": "https://nextjs.org/docs", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Why Next.js?",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Choosing the Right Framework", "Leveraging SSR and SSG", "Understanding Next.js Philosophy"],
                            "description": "Next.js is more than just a React framework – it provides a complete solution for building production‑ready web applications. Its main advantages include server‑side rendering (SSR) and static site generation (SSG), which solve two of React's biggest challenges: SEO and initial load performance. With SSR, pages render on the server, sending fully‑formed HTML to the client, so search engines can crawl your content easily. SSG pre‑renders pages at build time, delivering near‑instant loads. The file‑based routing system removes the need for manual route configuration – just create a folder with a `page.tsx` and you have a new route. Built‑in optimizations like `next/image`, `next/font`, and `next/script` handle performance‑critical tasks automatically. For full‑stack needs, you get API routes (now Route Handlers) and Server Actions that let you write backend logic right inside your app folder. Learning Next.js means you can build everything from static blogs to dynamic e‑commerce sites with a unified toolchain.",
                            "whatToSearch": "Next.js SSR SSG file routing benefits for developers",
                            "resources": [{ "title": "Introduction", "url": "https://nextjs.org/learn/dashboard-app/getting-started", "type": "course" }]
                        },
                        {
                            "title": "Installation",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Setting Up Next.js Projects", "Configuring TypeScript and Tailwind", "Using create-next-app"],
                            "description": "The official way to start a Next.js project is with `create-next-app`. The command `npx create-next-app@latest` launches an interactive setup where you can choose TypeScript, ESLint, Tailwind CSS, and the App Router. TypeScript adds type safety, which is highly recommended for maintainable code. Tailwind CSS gives you utility‑first styling without leaving your JSX. The App Router is the new default, replacing the older Pages Router; it supports Server Components, nested layouts, and advanced data fetching patterns. After creation, you'll have a `package.json` with scripts: `dev` runs the development server with hot reload, `build` creates an optimized production build, and `start` serves that build. You can also customize the setup by adding `src/` directory to keep app files separate. This step ensures you have a solid foundation that you'll reuse for every Next.js project.",
                            "whatToSearch": "Next.js installation with create-next-app and options",
                            "resources": [{ "title": "Installation", "url": "https://nextjs.org/docs/getting-started/installation", "type": "documentation" }]
                        },
                        {
                            "title": "Project Structure",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Organizing App Router Files", "Using layout.tsx and page.tsx", "Navigating Special Files"],
                            "description": "The `app` directory is the heart of the App Router. Every folder inside `app` maps to a URL segment, and within each folder you place special files. `page.tsx` defines the UI for that route. `layout.tsx` wraps the page and any nested routes, and it persists across navigation – ideal for headers, footers, and sidebars. You can nest layouts by placing additional `layout.tsx` files deeper in the folder tree. The root `app/layout.tsx` is required and contains the `<html>` and `<body>` tags. There are other special files: `loading.tsx` for loading states, `error.tsx` for error boundaries, `not-found.tsx` for 404 pages, and `route.ts` for API endpoints (Route Handlers). Route groups, denoted by parentheses `(group)`, let you organize files without affecting the URL. Understanding this structure means you can add pages, layouts, and features without ever touching a router configuration file – a huge productivity boost.",
                            "whatToSearch": "Next.js app directory file conventions layout page loading error",
                            "resources": [{ "title": "Project Structure", "url": "https://nextjs.org/docs/getting-started/project-structure", "type": "documentation" }]
                        }
                    ]
                },
                {
                    "title": "Defining Routes",
                    "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": ["Creating Routes with Files", "Using Dynamic Segments", "Organizing with Route Groups"],
                    "whatToSearch": "Next.js App Router routing dynamic routes route groups",
                    "preparationIntro": {
                        "intro": "In the App Router, the file system defines your routes. Folders and special files (page, layout) map directly to URLs. Understanding this convention is the key to adding new pages and nested layouts.",
                        "points": [
                            "page.tsx: the UI for that route segment.",
                            "layout.tsx: shared UI that wraps child segments.",
                            "Dynamic segments: [slug] or [id] for variable path parts.",
                            "Route groups: (folderName) for organization without affecting the URL."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Build a nested route with a shared layout",
                            "description": "Create a new folder `dashboard` in `app/`. Inside `dashboard`, add a `layout.tsx` that renders a `<nav>` with links to `profile` and `settings` (you'll create those pages next). Then create `dashboard/page.tsx` with a welcome message. Now add `profile/page.tsx` and `settings/page.tsx` inside the `dashboard` folder. Visit `/dashboard/profile` – you'll see the dashboard layout surrounding the profile content. This demonstrates how layouts nest: the root layout wraps the dashboard layout, which wraps the profile page. You can also add a separate layout for the dashboard section that includes a sidebar, while the root layout handles global fonts and metadata. This exercise teaches you the power of persistent layouts in the App Router.",
                            "whatToSearch": "Next.js nested layouts and pages in app router",
                            "resources": [{ "title": "Pages", "url": "https://nextjs.org/docs/app/building-your-application/routing/pages-and-layouts" }]
                        },
                        {
                            "title": "Implement a dynamic route for blog posts",
                            "description": "Create a folder `blog` in `app/`. Inside, create a folder `[slug]` (square brackets). Inside `[slug]`, add a `page.tsx` that accepts a `params` prop: `export default function BlogPost({ params }: { params: { slug: string } })`. Use the `slug` to fetch data (for now, just display it). Then add a `layout.tsx` inside `blog` that provides a common header for all blog pages. Test by visiting `/blog/hello` and `/blog/world` – you'll see the slug in the page. This pattern is used for any content‑driven site: product pages, user profiles, articles. You can also add a catch‑all segment `[...slug]` to handle deeper paths, or `[[...slug]]` for optional catch‑all. This hands‑on step shows you how to build flexible URLs that adapt to your content.",
                            "whatToSearch": "Next.js dynamic route with slug params example",
                            "resources": [{ "title": "Dynamic Routes", "url": "https://nextjs.org/docs/app/building-your-application/routing/dynamic-routes" }]
                        },
                        {
                            "title": "Use route groups to organize routes without affecting URLs",
                            "description": "Create a folder called `(marketing)` at the root of `app`. Inside it, create `about/page.tsx` and `contact/page.tsx`. Then create a separate folder `(dashboard)` with `settings/page.tsx` and `profile/page.tsx`. Add a `layout.tsx` inside `(marketing)` that gives a marketing‑style header, and another `layout.tsx` inside `(dashboard)` that gives a dashboard‑style header. Now visit `/about` – you'll see the marketing layout. Visit `/settings` – you'll see the dashboard layout. Notice that the parentheses folders do not appear in the URL. This technique helps you keep your file tree clean and apply different layouts to groups of routes without complicating your URLs. It's especially useful for large applications with distinct sections like public pages, authenticated pages, and admin areas.",
                            "whatToSearch": "Next.js route groups (parentheses) organization example",
                            "resources": [{ "title": "Route Groups", "url": "https://nextjs.org/docs/app/building-your-application/routing/route-groups" }]
                        }
                    ],
                    "resources": [{ "title": "Routing", "url": "https://nextjs.org/docs/app/building-your-application/routing/defining-routes", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Pages and Layouts",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Structuring Pages", "Building Persistent Layouts", "Using Root Layout"],
                            "description": "In the App Router, `page.tsx` and `layout.tsx` are the two fundamental files. `page.tsx` defines the UI for a specific route segment and is required for a segment to be accessible. `layout.tsx` is optional but powerful: it wraps the page and any nested routes, and it persists across client‑side navigations within that segment. For example, if you have `app/dashboard/layout.tsx`, it will be shared by `app/dashboard/page.tsx`, `app/dashboard/settings/page.tsx`, etc. Layouts can be nested: a child layout renders inside its parent layout. The root `app/layout.tsx` is mandatory and typically contains the `<html>`, `<body>`, and any global providers (like context or theme). You can also have multiple layouts in different route segments, letting you change the overall UI for different parts of your app. This system replaces the need for manual layout components and keeps your code organized.",
                            "whatToSearch": "Next.js page.tsx and layout.tsx usage examples",
                            "resources": [{ "title": "Pages", "url": "https://nextjs.org/docs/app/building-your-application/routing/pages-and-layouts", "type": "documentation" }]
                        },
                        {
                            "title": "Dynamic Routes",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Creating URL Parameters", "Handling Catch‑all Segments", "Using Params in Pages"],
                            "description": "Dynamic routes allow you to handle variable URL segments. You create a folder with square brackets, like `[id]` or `[slug]`. In the corresponding `page.tsx`, you receive the dynamic value via the `params` prop. For example, `app/products/[id]/page.tsx` would get `{ id: '123' }` when you visit `/products/123`. This is essential for detail pages where content is driven by an identifier. You can also use catch‑all segments: `[...slug]` captures any number of path segments (e.g., `/docs/guides/advanced/nextjs` becomes `{ slug: ['guides', 'advanced', 'nextjs'] }`). Optional catch‑all `[[...slug]]` works similarly but also matches the base path. Dynamic routes can be combined with static segments, giving you flexible URL structures. When building static sites, you can also generate these routes at build time using `generateStaticParams`, which is crucial for SSG.",
                            "whatToSearch": "Next.js dynamic route catch-all optional slug example",
                            "resources": [{ "title": "Dynamic Routes", "url": "https://nextjs.org/docs/app/building-your-application/routing/dynamic-routes", "type": "documentation" }]
                        },
                        {
                            "title": "Route Groups",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Organizing Routes Logically", "Applying Different Layouts", "Avoiding URL Pollution"],
                            "description": "Route groups are folders with parentheses around the name, like `(marketing)` or `(dashboard)`. They do not affect the URL path; they exist solely for organization. You can place a `layout.tsx` inside a route group to apply that layout to all routes within the group, without the group name appearing in the URL. For example, you might have `(public)/about/page.tsx` and `(public)/contact/page.tsx` sharing a public header, while `(admin)/users/page.tsx` and `(admin)/settings/page.tsx` share an admin sidebar. Route groups can also be nested, letting you create complex hierarchies while keeping the URL clean. They are especially useful when you have sections of your app that require different UI shells, authentication rules, or data fetching logic. Because they don't affect routing, you can refactor your folder structure without breaking existing links.",
                            "whatToSearch": "Next.js route groups parentheses example",
                            "resources": [{ "title": "Route Groups", "url": "https://nextjs.org/docs/app/building-your-application/routing/route-groups", "type": "documentation" }]
                        }
                    ]
                },
                {
                    "title": "Navigation",
                    "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": ["Implementing Client‑Side Navigation", "Using Link and useRouter", "Performing Server‑Side Redirects"],
                    "whatToSearch": "Next.js navigation Link useRouter redirect examples",
                    "preparationIntro": {
                        "intro": "Next.js provides the Link component for client-side navigation and the redirect function for server-side redirects. useRouter gives you programmatic navigation and route info in Client Components.",
                        "points": [
                            "Link: use for internal links; enables prefetching and client-side transitions.",
                            "useRouter: push, replace, back in Client Components.",
                            "redirect(): call in Server Components or server actions to send the user elsewhere."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Replace anchor tags with Link for faster navigation",
                            "description": "In your `app/page.tsx`, import `Link` from `next/link`. Replace any `<a href=\"/about\">` with `<Link href=\"/about\">About</Link>`. Observe that clicking now navigates without a full page refresh (check the network tab – only data, not the whole HTML, is fetched). Also, add the `prefetch` prop (default true) and see how Next.js preloads linked pages in the background when they're in the viewport. You can also style the active link using `usePathname` from `next/navigation` to add an `active` class. This exercise ensures you're using the correct navigation method for internal routes, which improves performance and user experience.",
                            "whatToSearch": "Next.js Link component active class prefetch example",
                            "resources": [{ "title": "Link", "url": "https://nextjs.org/docs/app/api-reference/components/link" }]
                        },
                        {
                            "title": "Navigate programmatically after a user action using useRouter",
                            "description": "Create a Client Component (add `\"use client\"` at the top) that contains a button. Import `useRouter` from `next/navigation` and call it to get the router object. On the button's `onClick`, call `router.push('/dashboard')` to redirect the user. Also add a second button that uses `router.back()` to simulate a back button. Test that both work without page reload. You can also read the current pathname with `router.pathname` and conditionally render something. This is useful for form submissions, login flows, or any action where the navigation depends on the outcome of an operation.",
                            "whatToSearch": "Next.js useRouter push replace back example",
                            "resources": [{ "title": "useRouter", "url": "https://nextjs.org/docs/app/api-reference/functions/use-router" }]
                        },
                        {
                            "title": "Perform server‑side redirects with the redirect function",
                            "description": "In a Server Component (or a Server Action), import `redirect` from `next/navigation`. Use it to conditionally send the user to another URL. For instance, if a user tries to access a page that requires authentication, check a cookie or session and call `redirect('/login')`. Because this runs on the server, the redirect happens before any content is sent to the client, making it secure and efficient. You can also use it after a mutation in a Server Action: after inserting a new post, call `redirect('/posts')` to go to the listing. Note that `redirect` throws an error, so you may need to wrap it in try/catch if you have additional logic after it.",
                            "whatToSearch": "Next.js redirect function in Server Component and Server Action",
                            "resources": [{ "title": "redirect", "url": "https://nextjs.org/docs/app/api-reference/functions/redirect" }]
                        }
                    ],
                    "resources": [{ "title": "Linking", "url": "https://nextjs.org/docs/app/building-your-application/routing/linking-and-navigating", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Link Component",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Optimizing Client Navigation", "Prefetching Routes", "Building Accessible Links"],
                            "description": "The `Link` component from `next/link` is your primary tool for internal navigation. It extends the native `<a>` tag but adds client‑side navigation: clicking a `Link` fetches the new page's data via the router, updates the URL, and replaces the content without a full page reload. This preserves state and reduces latency. By default, `Link` prefetches the linked page when it enters the viewport (on production builds), making subsequent clicks instant. You can customize prefetch behavior with the `prefetch` prop. `Link` also supports scroll restoration, and you can pass custom `onClick` handlers. For external URLs, use a regular `<a>` tag so the browser handles the navigation properly. Remember to use `Link` only for internal routes; it will automatically add the `href` attribute, so it remains accessible to screen readers. This component is essential for creating a fast, app‑like experience.",
                            "whatToSearch": "Next.js Link component client-side navigation prefetch",
                            "resources": [{ "title": "Link", "url": "https://nextjs.org/docs/app/api-reference/components/link", "type": "documentation" }]
                        },
                        {
                            "title": "useRouter Hook",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Programmatic Navigation", "Accessing Route Information", "Managing History"],
                            "description": "In Client Components, you can use the `useRouter` hook from `next/navigation` to get access to the router object. It provides methods like `push`, `replace`, `back`, and `forward` to navigate programmatically, as well as properties like `pathname` and `query`. Use `router.push` when you want to add a new entry to the browser history, and `router.replace` when you want to replace the current entry (useful after login to prevent going back to the login page). The `router.back` and `router.forward` mimic the browser buttons. Because `useRouter` is a hook, it can only be used inside Client Components. A common pattern is to call `router.push` inside a `useEffect` after a successful data fetch, or inside an event handler like a button click. The hook also returns a `refresh` method to refresh the current route without changing the URL – useful after a mutation to re‑fetch server data.",
                            "whatToSearch": "Next.js useRouter hook push replace refresh example",
                            "resources": [{ "title": "useRouter", "url": "https://nextjs.org/docs/app/api-reference/functions/use-router", "type": "documentation" }]
                        },
                        {
                            "title": "redirect Function",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Server‑Side Redirection", "Handling Authentication Flows", "Post‑Mutation Redirects"],
                            "description": "The `redirect` function, imported from `next/navigation`, is used exclusively on the server (in Server Components, Server Actions, Route Handlers, and Middleware). When you call `redirect('/new-path')`, it throws a special error that Next.js catches to immediately send a 307 (temporary) or 303 (when used in a Server Action) redirect response to the client. This happens before any rendering occurs, so it's efficient for conditional redirects based on server‑side logic. Typical use cases: redirect to a login page if a user is not authenticated; after creating a resource in a Server Action, redirect to the new resource's page; or in Middleware, redirect legacy URLs. Because it throws, any code after the redirect call will not execute, but you can still use try/catch if you need to handle the error (though rarely necessary). This function replaces the old `next/navigation` redirect in the App Router and is the recommended way for server‑side redirects.",
                            "whatToSearch": "Next.js redirect function server-side example",
                            "resources": [{ "title": "redirect", "url": "https://nextjs.org/docs/app/api-reference/functions/redirect", "type": "documentation" }]
                        }
                    ]
                }
            ]
        },
        {
            "section": 2,
            "title": "Styling, Optimization & Data Fetching",
            "description": "Styling, assets, Server Components, and Suspense",
            "topics": [
                {
                    "title": "Styling",
                    "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Applying Tailwind CSS", "Using CSS Modules", "Optimizing Fonts with next/font"],
                    "whatToSearch": "Next.js styling with Tailwind CSS Modules and next/font guide",
                    "preparationIntro": {
                        "intro": "Next.js supports multiple styling approaches. Tailwind CSS is the most common choice; CSS Modules give you scoped styles. next/font optimizes font loading and reduces layout shift.",
                        "points": [
                            "Tailwind: utility classes; configure in tailwind.config; works out of the box with create-next-app.",
                            "CSS Modules: .module.css files; class names are scoped to the component.",
                            "next/font: import fonts; automatic subsetting and zero layout shift (CLS)."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Style a page with Tailwind CSS utility classes",
                            "description": "Open your Next.js project created with Tailwind enabled. In `app/page.tsx`, replace the existing content with a `<div>` that uses a combination of Tailwind classes: `className=\"flex flex-col items-center justify-center min-h-screen py-2 bg-gray-100\"`. Inside, add an `<h1>` with `className=\"text-4xl font-bold text-blue-600\"` and a `<p>` with `className=\"mt-4 text-gray-700\"`. Save and observe the styled output. Now open `tailwind.config.js` and add a custom color under `theme.extend.colors` (e.g., `primary: '#1e3a8a'`). Use that color in your component (`text-primary`). This exercise helps you understand how Tailwind utilities work and how to extend the default theme. You'll also see that unused classes are purged in production, keeping your CSS small.",
                            "whatToSearch": "Tailwind CSS utility classes and theme customization",
                            "resources": [{ "title": "Tailwind", "url": "https://nextjs.org/docs/app/building-your-application/styling/tailwind-css" }]
                        },
                        {
                            "title": "Create a CSS Module for component‑scoped styles",
                            "description": "Create a new file `components/Button.module.css`. Define two classes: `.primary` with `background-color: blue; color: white;` and `.secondary` with `background-color: gray;`. In `components/Button.tsx` (a Client Component, because you'll later add interactivity), import the CSS module as `import styles from './Button.module.css'`. Use `className={styles.primary}` on the button. Render the button on a page. Notice that the class name gets a unique hash in production, preventing conflicts. Also, create another button with `styles.secondary`. This demonstrates how CSS Modules keep styles local to the component, making it safe to use generic class names like `.button`. You can combine CSS Modules with Tailwind for complex scenarios, or use them alone if you prefer traditional CSS. The key takeaway is that you get scoped styles without any extra configuration.",
                            "whatToSearch": "Next.js CSS Modules component-scoped styles example",
                            "resources": [{ "title": "CSS Modules", "url": "https://nextjs.org/docs/app/building-your-application/styling/css-modules" }]
                        },
                        {
                            "title": "Add a custom font with next/font and measure CLS improvement",
                            "description": "In your root layout (`app/layout.tsx`), import `Inter` from `next/font/google` (or a local font). Assign it to a constant: `const inter = Inter({ subsets: ['latin'] })`. Then apply the font's `className` to the `<body>` tag. Add a heading that uses the font. Now, use Chrome DevTools to simulate a slow network (Network tab) and reload. You'll see that the text appears without a layout shift because the font loads before the first paint. Compare this with loading a font using a `<link>` tag—you'll notice a shift. This step teaches you how to use `next/font` to improve Core Web Vitals, specifically Cumulative Layout Shift. You can also experiment with font subsets and variable fonts for further optimization.",
                            "whatToSearch": "Next.js next/font Inter example CLS optimization",
                            "resources": [{ "title": "Fonts", "url": "https://nextjs.org/docs/app/building-your-application/optimizing/fonts" }]
                        }
                    ],
                    "resources": [{ "title": "Styling", "url": "https://nextjs.org/docs/app/building-your-application/styling/css-modules", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Tailwind CSS",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Using Utility‑First CSS", "Customizing Tailwind Themes", "Optimizing Production CSS"],
                            "description": "Tailwind CSS is a utility‑first framework that lets you build custom designs directly in your JSX by applying pre‑existing classes like `flex`, `pt-4`, `text-center`. Instead of writing separate CSS files, you compose styles using classes that map to a design system. Next.js has first‑class support: `create-next-app` can automatically set up Tailwind with PostCSS, and the Next.js compiler automatically purges unused styles in production (via Tailwind's content configuration). This keeps your CSS bundle small. You can extend the default theme in `tailwind.config.js` – for example, add custom colors, spacing, or breakpoints. Tailwind also includes plugins for forms, typography, and animations. The main benefit is speed: you style without leaving your markup, and you get consistent design tokens across your app. However, be aware that the class names can become lengthy; consider using `@apply` in your CSS files if you prefer to group utilities, or use component extraction to keep JSX readable. Tailwind is the go‑to choice for most modern Next.js projects because it integrates seamlessly with the framework's development flow.",
                            "whatToSearch": "Tailwind CSS with Next.js configuration and customization",
                            "resources": [{ "title": "Tailwind", "url": "https://nextjs.org/docs/app/building-your-application/styling/tailwind-css", "type": "documentation" }]
                        },
                        {
                            "title": "CSS Modules",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Scoping Styles Locally", "Avoiding Global Conflicts", "Combining with Tailwind"],
                            "description": "CSS Modules are CSS files where all class names and animations are locally scoped by default. When you import a CSS Module in a component, the class names are transformed into unique identifiers (e.g., `Button_primary__xY9zK`), guaranteeing that styles don't clash with other components. This is perfect for projects where you prefer traditional CSS or when you're integrating a design system that ships with CSS. In Next.js, you can create files with the `.module.css` extension, import them as an object, and use the classes in your JSX. The build system handles the rest. You can also use CSS Modules together with Tailwind – for instance, use Tailwind for layout and utilities, and CSS Modules for component‑specific complex animations or when you need to reuse a design system's exact class names. One advantage over inline styles is that you can use pseudo‑classes, media queries, and keyframes. A common pitfall is forgetting that CSS Modules are scoped to the component, so you cannot easily override styles from parent components without using `:global` or composing classes. Understanding CSS Modules gives you flexibility when you need to write standard CSS without worrying about naming collisions.",
                            "whatToSearch": "Next.js CSS Modules with scoped styles and Tailwind integration",
                            "resources": [{ "title": "CSS Modules", "url": "https://nextjs.org/docs/app/building-your-application/styling/css-modules", "type": "documentation" }]
                        },
                        {
                            "title": "CLS & Fonts",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Preventing Layout Shift", "Optimizing Web Fonts", "Using next/font"],
                            "description": "Cumulative Layout Shift (CLS) is a Core Web Vital that measures unexpected page movement. One major cause of CLS is custom fonts loading late: the browser initially renders text with a fallback font, then swaps to the custom font, causing the layout to shift. Next.js solves this with the `next/font` module, which automatically optimizes font loading. When you import a Google Font or local font using `next/font`, Next.js generates CSS that preloads the font file and uses a `size-adjust` strategy to reserve space, eliminating layout shift. You also get automatic subsetting (only the characters you need) and variable font support. To use it, import your font in a layout or component, assign it to a constant, and apply the `className` to an element (usually `<body>` for global fonts). The font will be loaded with `font-display: swap` but the space is reserved, so no shift occurs. This is a huge improvement over the traditional `<link>` method. By using `next/font`, you ensure your typography contributes to a good CLS score, which is essential for SEO and user experience.",
                            "whatToSearch": "Next.js next/font CLS optimization and layout shift fix",
                            "resources": [{ "title": "Fonts", "url": "https://nextjs.org/docs/app/building-your-application/optimizing/fonts", "type": "documentation" }]
                        },
                        {
                            "title": "Other Styling Options",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Using Sass in Next.js", "Integrating CSS‑in‑JS", "Global CSS Imports"],
                            "description": "Beyond Tailwind and CSS Modules, Next.js supports several other styling methods. Sass is built‑in: you can import `.scss` files directly, and Next.js compiles them. This is useful if your team prefers variables, mixins, and nested rules. CSS‑in‑JS libraries like `styled‑components` or `Emotion` are also supported, but they require additional configuration (like adding a Babel plugin or using the `compiler` option in `next.config.js`) and are only available in Client Components because they rely on runtime style injection. Global CSS files (e.g., `globals.css`) are supported but must be imported only in the root layout; you cannot import global CSS in other pages or components. For most projects, Tailwind or CSS Modules will cover your needs. Sass is a good choice if you have existing Sass code or prefer its syntax. CSS‑in‑JS is helpful when you need dynamic styles that depend on JavaScript state, but be mindful of performance and bundle size. When choosing a styling approach, consider your team's familiarity, the need for dynamic styles, and the impact on build and runtime performance.",
                            "whatToSearch": "Next.js Sass setup styled-components CSS-in-JS alternatives",
                            "resources": [{ "title": "Sass", "url": "https://nextjs.org/docs/app/building-your-application/styling/sass", "type": "documentation" }]
                        }
                    ]
                },
                {
                    "title": "Optimizing Assets",
                    "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Optimizing Images with next/image", "Loading Scripts Efficiently", "Managing Metadata for SEO"],
                    "whatToSearch": "Next.js image optimization script loading metadata API",
                    "preparationIntro": {
                        "intro": "The next/image component optimizes images (resizing, modern formats, lazy loading). next/script loads third-party scripts with strategies to avoid blocking. Metadata API lets you set title, description, and Open Graph for SEO.",
                        "points": [
                            "Image: use next/image with src and dimensions; automatic optimization and lazy loading.",
                            "Script: use next/script with strategy (beforeInteractive, afterInteractive, lazyOnLoad) for analytics and widgets.",
                            "Metadata: export metadata or generateMetadata for dynamic SEO (title, description, openGraph)."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Replace img tags with next/image and see optimization in action",
                            "description": "Place an image file (e.g., `public/photo.jpg`) in your public folder. In a page, import `Image` from `next/image`. Use `<Image src=\"/photo.jpg\" width={800} height={600} alt=\"Description\" />`. Open your browser's network tab, reload the page, and notice that the image is served in WebP format if supported, and it's lazy‑loaded (only loads when near the viewport). Also try using the `fill` prop by setting `fill` and making the parent container `position: relative`. This makes the image fill its container, perfect for hero images. For remote images, you'll need to add the hostname to `next.config.js` under `images.remotePatterns`. This exercise shows you how to get automatic image optimization without manual resizing or format conversion.",
                            "whatToSearch": "Next.js Image component fill prop and remote images configuration",
                            "resources": [{ "title": "Image", "url": "https://nextjs.org/docs/app/api-reference/components/image" }]
                        },
                        {
                            "title": "Add a third‑party script with next/script and experiment with strategies",
                            "description": "In your root layout (`app/layout.tsx`), import `Script` from `next/script`. Add a script for a third‑party service (e.g., Google Analytics) with `strategy=\"afterInteractive\"`. Then add another script with `strategy=\"lazyOnLoad\"` for a non‑critical widget. Use your browser's network and performance tabs to see when each script loads. You can also set `onLoad` and `onError` callbacks to handle events. Notice that scripts with `afterInteractive` load after the page is interactive, while `lazyOnLoad` loads after the page is fully loaded. This prevents blocking the main thread and improves Core Web Vitals. You can also use `beforeInteractive` for critical scripts, but be cautious not to overuse it as it delays page load.",
                            "whatToSearch": "Next.js Script component strategies afterInteractive lazyOnLoad example",
                            "resources": [{ "title": "Script", "url": "https://nextjs.org/docs/app/api-reference/components/script" }]
                        },
                        {
                            "title": "Add metadata to pages and test social sharing previews",
                            "description": "In `app/page.tsx`, export a metadata object: `export const metadata = { title: 'Homepage', description: 'Welcome to my site', openGraph: { title: 'Home', images: '/og-image.png' } }`. Then open your browser's dev tools, look at the `<head>` section, and verify the title and meta tags are set. For dynamic pages (e.g., a product page), use `generateMetadata` that receives `params` and fetches data to generate metadata dynamically. You can test social sharing by using a tool like `metatags.io` or just inspect the Open Graph tags. This step teaches you how to control what search engines and social platforms see, which is critical for SEO.",
                            "whatToSearch": "Next.js generateMetadata dynamic Open Graph example",
                            "resources": [{ "title": "Metadata", "url": "https://nextjs.org/docs/app/building-your-application/optimizing/metadata" }]
                        }
                    ],
                    "resources": [{ "title": "Images", "url": "https://nextjs.org/docs/app/building-your-application/optimizing/images", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Image Component",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Using Next.js Image Optimization", "Handling Remote Images", "Implementing Responsive Images"],
                            "description": "The `next/image` component is a drop‑in replacement for the `<img>` tag that delivers automatic optimization. It resizes images on demand, serves them in modern formats (WebP, AVIF) based on browser support, and lazy‑loads by default. You must provide `width` and `height` to avoid layout shift, or use `fill` for images that occupy a container. When you use remote images, you need to configure `images.remotePatterns` in `next.config.js` to whitelist allowed domains. The component also supports advanced features like `quality`, `priority` (to preload above‑the‑fold images), and `placeholder` (blur or empty). Using `next/image` improves Core Web Vitals, especially Largest Contentful Paint (LCP), because the image loading is deferred and optimized. A common mistake is forgetting to set `width` and `height`, which causes layout shift. Always provide dimensions or use `fill` with a positioned parent. This component is the recommended way to handle images in any Next.js project.",
                            "whatToSearch": "Next.js Image component lazy loading and remote domains configuration",
                            "resources": [{ "title": "Image", "url": "https://nextjs.org/docs/app/api-reference/components/image", "type": "documentation" }]
                        },
                        {
                            "title": "Script Component",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Loading Third‑Party Scripts Optimally", "Using Script Strategies", "Handling Script Events"],
                            "description": "The `next/script` component gives you fine‑grained control over when and how external scripts are loaded. It supports three strategies: `beforeInteractive` (loads before the page is interactive, for critical scripts like authentication), `afterInteractive` (loads after hydration, the default for analytics), and `lazyOnLoad` (loads after the page is fully loaded, for non‑essential scripts). By default, scripts are loaded asynchronously to avoid blocking the main thread. You can also attach `onLoad`, `onError`, and `onReady` callbacks to handle script initialization. To use it, import `Script` and place it in any component (but usually in `layout.tsx` or a specific page). Avoid loading many `beforeInteractive` scripts, as they delay page load. Also, be careful with `dangerouslySetInlineScript` if you need inline code. Using `next/script` is essential for maintaining good performance scores and ensuring third‑party tools don't degrade user experience.",
                            "whatToSearch": "Next.js Script component strategies beforeInteractive afterInteractive lazyOnLoad",
                            "resources": [{ "title": "Script", "url": "https://nextjs.org/docs/app/api-reference/components/script", "type": "documentation" }]
                        },
                        {
                            "title": "Metadata",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Configuring Page Titles and Descriptions", "Setting Open Graph and Twitter Cards", "Dynamic Metadata Generation"],
                            "description": "The Metadata API in the App Router lets you define `<head>` tags like `<title>`, `<meta>`, and Open Graph tags using a simple JavaScript object. You export a static `metadata` object from a layout or page, or you use `generateMetadata` for dynamic content (e.g., a blog post page that fetches the post title). Metadata is automatically merged from the root layout down to child pages, with child values overriding parents. You can set `title`, `description`, `openGraph`, `twitter`, `robots`, `canonical`, and many others. This is the modern replacement for the `Head` component used in the Pages Router. Proper metadata is crucial for SEO, social sharing, and accessibility. When using `generateMetadata`, it runs on the server and can fetch data, making it ideal for dynamic pages. A common mistake is forgetting that `generateMetadata` runs for each request in dynamic rendering, so keep it efficient. Mastering the Metadata API ensures your application is discoverable and looks great when shared.",
                            "whatToSearch": "Next.js generateMetadata example dynamic Open Graph",
                            "resources": [{ "title": "Metadata", "url": "https://nextjs.org/docs/app/building-your-application/optimizing/metadata", "type": "documentation" }]
                        }
                    ]
                },
                {
                    "title": "Server Components",
                    "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Fetching Data on the Server", "Using Async Components", "Caching Server Requests"],
                    "whatToSearch": "Next.js Server Components data fetching async components caching",
                    "preparationIntro": {
                        "intro": "By default, components in the App Router are Server Components. They run on the server, so you can fetch data directly (database, API) with async/await and no useEffect. No need to expose API routes for internal data.",
                        "points": [
                            "Server Components: async components that fetch on the server; no client JS for data.",
                            "Fetch directly in the component or in a server-side helper.",
                            "Caching: fetch is extended with cache and next.revalidate options."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Fetch data from an API inside a Server Component",
                            "description": "Create a new page `app/users/page.tsx`. Make it an async function. Inside, call `fetch('https://jsonplaceholder.typicode.com/users')` and await the response. Parse the JSON and render a list of user names. Open the page in your browser and view the source: you'll see the fully rendered HTML with the list already populated. There's no client‑side JavaScript required for the data fetch. Now add a second fetch in the same component for posts – notice that the two requests are automatically deduplicated if they share the same URL and options (Next.js uses React's cache). This exercise shows how Server Components simplify data loading by allowing you to fetch directly where you need it, without exposing endpoints or managing loading states.",
                            "whatToSearch": "Next.js Server Component fetch example deduplication",
                            "resources": [{ "title": "Fetching", "url": "https://nextjs.org/docs/app/building-your-application/data-fetching/fetching-caching-and-revalidating" }]
                        },
                        {
                            "title": "Use a database query inside a Server Component (with a simulated DB)",
                            "description": "Install a lightweight database client like `sqlite3` or use a mock function. Create a function `getUsers()` that returns a promise resolving to an array of users. In your page, call `await getUsers()` directly and render the data. This demonstrates that you can connect to a database securely because the code runs only on the server – no credentials are exposed to the client. You can also use Prisma or Drizzle to query a real database. The key takeaway is that Server Components can directly access backend resources, making it safe to use environment variables and internal APIs.",
                            "whatToSearch": "Next.js Server Component database query Prisma example",
                            "resources": [{ "title": "Async Components", "url": "https://nextjs.org/docs/app/building-your-application/data-fetching/fetching-caching-and-revalidating#fetching-data-on-the-server-with-fetch" }]
                        }
                    ],
                    "resources": [{ "title": "RSC", "url": "https://nextjs.org/docs/app/building-your-application/rendering/server-components", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Fetching Data on Server",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Direct Data Access", "Securing Backend Logic", "Caching Fetch Requests"],
                            "description": "Server Components allow you to fetch data directly from databases, APIs, or file systems without exposing those connections to the client. You simply make your component `async` and `await` the data. This eliminates the need for separate API routes for internal data fetching, reducing the number of network requests. Additionally, Next.js extends the native `fetch` API with caching and revalidation options: you can set `cache: 'force-cache'` (default) to cache the response, `cache: 'no-store'` to always fetch fresh, or `next: { revalidate: 60 }` for time‑based revalidation. Data fetched inside Server Components is automatically deduplicated within the same request – if two components fetch the same URL, only one request is made. This pattern improves performance and security because secrets (database URLs, API keys) stay on the server. However, remember that Server Components are not for user interactions like form submissions; that's where Server Actions or Client Components come in. When you fetch data on the server, you get a smaller client bundle, better SEO, and the ability to use Node.js APIs directly.",
                            "whatToSearch": "Next.js Server Component data fetching with fetch caching",
                            "resources": [{ "title": "Fetching", "url": "https://nextjs.org/docs/app/building-your-application/data-fetching/fetching-caching-and-revalidating", "type": "documentation" }]
                        },
                        {
                            "title": "Async/Await in Components",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Building Async Components", "Handling Promises on Server", "Rendering Dynamic Content"],
                            "description": "In the App Router, you can declare any component as `async` and `await` data directly inside it. This is a departure from the traditional React pattern where data fetching had to be done in `useEffect` or with a data‑fetching library. When you write an async component, the server waits for all promises to resolve before sending the HTML to the client. This means you don't need to manage loading states for the initial render – the page arrives fully populated. For example, `export default async function Page() { const data = await fetchData(); return <div>{data}</div> }` is valid. You can also nest async components, and the suspense boundaries will work seamlessly. However, note that async components cannot be used as Client Components; they are exclusively for Server Components. Also, you cannot use hooks inside them. This pattern simplifies code, reduces client‑side JavaScript, and ensures that data is always up‑to‑date on the server before rendering. By mastering async Server Components, you'll be able to build fast, SEO‑friendly pages with minimal boilerplate.",
                            "whatToSearch": "Next.js async Server Component example",
                            "resources": [{ "title": "Async Components", "url": "https://nextjs.org/docs/app/building-your-application/data-fetching/fetching-caching-and-revalidating#fetching-data-on-the-server-with-fetch", "type": "documentation" }]
                        }
                    ]
                },
                {
                    "title": "Streaming & Suspense",
                    "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Implementing Loading States", "Using Suspense Boundaries", "Handling Errors Gracefully"],
                    "whatToSearch": "Next.js loading.js error.js Suspense streaming patterns",
                    "preparationIntro": {
                        "intro": "Streaming lets the server send HTML in chunks so the user sees the shell quickly and then the rest of the content. loading.js shows a fallback while a route segment loads; error.js catches errors and shows a recovery UI. Suspense lets you wrap async components for granular loading states.",
                        "points": [
                            "loading.js: automatic loading UI for a route segment while it resolves.",
                            "error.js: error boundary for a segment; shows fallback and allows retry.",
                            "Suspense: wrap async components and show a fallback until they resolve.",
                            "Streaming: the server sends HTML as it becomes ready instead of waiting for everything."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Add a loading.js file to a route and observe streaming",
                            "description": "Create a new page `app/dashboard/page.tsx` with an async component that artificially delays data fetching (e.g., `await new Promise(resolve => setTimeout(resolve, 2000))`). Add a `loading.tsx` file in the same folder that returns a simple `<div>Loading...</div>`. Start your dev server and navigate to `/dashboard`. You'll see the loading UI appear immediately, then after 2 seconds, the page content replaces it. This shows how Next.js automatically wraps the route in Suspense and streams the fallback first. You can also create a `loading.js` at a higher level (e.g., `app/loading.tsx`) for a global loading state, and more specific ones for deeper routes. This technique improves perceived performance because users see something right away.",
                            "whatToSearch": "Next.js loading.js and streaming example",
                            "resources": [{ "title": "Loading", "url": "https://nextjs.org/docs/app/api-reference/file-conventions/loading" }]
                        },
                        {
                            "title": "Add an error.js file to handle component failures gracefully",
                            "description": "In your `app/dashboard/page.tsx`, simulate an error: `throw new Error('Failed to load data')`. Add an `error.tsx` file in the same folder that exports a Client Component with `'use client'` and accepts `error` and `reset` props. Inside, display the error message and a button that calls `reset()`. Navigate to `/dashboard` and see the error UI instead of the broken page. Click reset – the page will re‑render and may recover. This demonstrates how error boundaries isolate failures to specific segments, preventing the whole app from crashing. You can also add `global-error.tsx` to catch errors in the root layout.",
                            "whatToSearch": "Next.js error.js error boundary reset example",
                            "resources": [{ "title": "Error", "url": "https://nextjs.org/docs/app/api-reference/file-conventions/error" }]
                        },
                        {
                            "title": "Use Suspense to stream parts of a page independently",
                            "description": "In a page, create two async components: `SlowComponent` (with a 3‑second delay) and `FastComponent` (no delay). Wrap `SlowComponent` in `<Suspense fallback={<div>Loading slow part...</div>}>`. The page will render the fast part immediately and show the fallback for the slow part until it's ready. You'll see streaming in action: the HTML for the fast part is sent first, then the slow part is streamed later. This gives you granular control over loading states, and you can have multiple Suspense boundaries on the same page. This is especially useful for dashboards where some widgets take longer to load.",
                            "whatToSearch": "Next.js Suspense streaming multiple boundaries",
                            "resources": [{ "title": "Streaming", "url": "https://nextjs.org/docs/app/building-your-application/routing/loading-ui-and-streaming#streaming-with-suspense" }]
                        }
                    ],
                    "resources": [{ "title": "Loading UI", "url": "https://nextjs.org/docs/app/building-your-application/routing/loading-ui-and-streaming", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "loading.js",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Creating Instant Loading States", "Streaming Route Content", "Optimizing Perceived Performance"],
                            "description": "`loading.js` is a special file convention that provides a loading UI for a route segment. When you create a `loading.tsx` inside a folder, Next.js automatically wraps the segment's page and any nested children in a Suspense boundary, using the loading component as the fallback. This means users see the loading UI immediately, and the actual page content streams in as it resolves. The loading UI can be as simple as a spinner or as complex as a skeleton screen. You can have multiple `loading.js` files at different levels, and they will nest: the deepest loading UI takes precedence for that route segment. This eliminates the need to manually add Suspense for every async page. Combined with streaming, it greatly improves the perceived performance of your application. However, note that `loading.js` only covers the initial render; for subsequent navigations, you might still need client‑side loading indicators. Use `loading.js` for server‑driven loading states and combine with Suspense for finer control.",
                            "whatToSearch": "Next.js loading.js file convention and streaming",
                            "resources": [{ "title": "Loading", "url": "https://nextjs.org/docs/app/api-reference/file-conventions/loading", "type": "documentation" }]
                        },
                        {
                            "title": "error.js & Error Boundaries",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Handling Errors Gracefully", "Creating Recovery UI", "Using Global Error Boundaries"],
                            "description": "`error.js` allows you to define an error boundary for a route segment. When an error occurs in a Server Component or Client Component within that segment, Next.js renders the `error.js` component instead of the failed part. The error component must be a Client Component (with `'use client'`) because it uses state and effects to handle the reset. It receives an `error` object (which is serialized) and a `reset` function that attempts to re‑render the segment. You can use this to display a friendly message and provide a retry button. You can also create `global-error.js` in the `app` folder to catch errors that occur in the root layout – it replaces the entire layout and is the last line of defense. Error boundaries are crucial for building resilient applications: they prevent a single component failure from crashing the whole page. However, they do not catch errors during event handlers or asynchronous code after the initial render; for those, you need try/catch. Use error.js to improve user experience and give users a way to recover from unexpected failures.",
                            "whatToSearch": "Next.js error.js global-error error boundary example",
                            "resources": [{ "title": "Error", "url": "https://nextjs.org/docs/app/api-reference/file-conventions/error", "type": "documentation" }]
                        },
                        {
                            "title": "Suspense Boundaries",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Implementing Granular Loading States", "Streaming Parts of Pages", "Optimizing First Paint"],
                            "description": "React Suspense allows you to declaratively specify a fallback while a component is loading. In Next.js, Suspense is the foundation of streaming: you can wrap any async component (e.g., one that fetches data) in `<Suspense fallback={<Loading />}>` and Next.js will stream the HTML – sending the rest of the page first, then the resolved content when it's ready. Unlike `loading.js`, which applies to the whole route segment, Suspense gives you granular control. You can have multiple Suspense boundaries on a single page, each with its own fallback, so that slow parts don't block the entire page. This is especially useful for dashboards, e‑commerce product pages, or any page with independent sections. Suspense also works with Client Components that use lazy loading. To use Suspense with Server Components, simply wrap the async component. Next.js will handle the streaming automatically. The key benefit is that users see the page shell quickly, improving perceived performance. However, remember that Suspense only works on the server side for initial render; for client‑side data fetching, you'll need a library like SWR or TanStack Query. Mastering Suspense boundaries is essential for building fast, interactive pages in the App Router.",
                            "whatToSearch": "Next.js Suspense streaming multiple fallbacks",
                            "resources": [{ "title": "Streaming", "url": "https://nextjs.org/docs/app/building-your-application/routing/loading-ui-and-streaming#streaming-with-suspense", "type": "documentation" }]
                        }
                    ]
                }
            ]
        },
        // =========================================================================
        // PHASE 2: CORE CONCEPTS (Weeks 3-4)
        // =========================================================================
        {
            "section": 3,
            "title": "Client Components & Server Actions",
            "description": "Adding state, effects, and mutations",
            "topics": [
                {
                    "title": "Client Components",
                    "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Using 'use client'", "Composing Server and Client Components", "Managing Interactive UI"],
                    "whatToSearch": "Next.js use client directive when to use and composition patterns",
                    "preparationIntro": {
                        "intro": "Components that use state, effects, or browser APIs must run on the client. Add \"use client\" at the top of the file to make that module (and its imports) a Client Component. Server and Client Components can be composed: pass Server Components as children to Client Components.",
                        "points": [
                            "\"use client\" at the top of the file opts that module into client-side rendering.",
                            "Client Components can use useState, useEffect, event handlers, and browser APIs.",
                            "Composition: pass Server Components as children or props to Client Components."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create a Client Component with state and event handlers",
                            "description": "Create a new file `components/Counter.tsx`. Add `\"use client\"` at the top. Inside, write a component that uses `useState` to manage a count and a button that increments it. Render this component inside a Server Component page (e.g., `app/page.tsx`). Open the browser and verify that the counter works (clicking increments). Then check the network tab to see that the component is hydrated – you'll see JavaScript bundles being loaded. This exercise shows you how to add interactivity to your Next.js app while keeping the rest of the page server‑rendered. It also demonstrates that Client Components can be placed anywhere in the component tree, but they will be fully client‑side once you add the directive.",
                            "whatToSearch": "Next.js use client example counter component",
                            "resources": [{ "title": "use client", "url": "https://nextjs.org/docs/getting-started/react-essentials#client-components" }]
                        },
                        {
                            "title": "Compose Server and Client Components using children",
                            "description": "Create a Client Component called `ClientWrapper.tsx` that takes a `children` prop and renders it inside a `div` with a border and a background color (using Tailwind or CSS). Inside this component, also add a button that toggles a local state (e.g., a tooltip). Then, in a Server Component page, fetch some data (e.g., a list of users) and render it. Pass the server‑rendered list as children to the `ClientWrapper`. This shows how you can keep data fetching on the server (efficient, SEO‑friendly) while adding client‑side interactivity around it. Importantly, you are passing Server Components (the list) as children to a Client Component, which is allowed. Try to pass the same list as a prop instead – you'll get an error because props are serialized and Server Components cannot be serialized. This hands‑on step clarifies the composition rules in the App Router.",
                            "whatToSearch": "Next.js pass Server Component as child to Client Component example",
                            "resources": [{ "title": "Composition", "url": "https://nextjs.org/docs/app/building-your-application/rendering/composition-patterns" }]
                        }
                    ],
                    "resources": [{ "title": "Client Components", "url": "https://nextjs.org/docs/app/building-your-application/rendering/client-components", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "use client Directive",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Opting into Client Rendering", "Reducing Client Bundles", "Defining Client Boundaries"],
                            "description": "The `\"use client\"` directive is a boundary marker in the App Router. When you add it at the top of a file, that file and all its imports (unless they also have `\"use client\"` themselves) become Client Components. This means they are pre‑rendered on the server but then hydrated on the client, and they can use React hooks (`useState`, `useEffect`), browser APIs, and event handlers. Without this directive, components are Server Components by default – they run only on the server and cannot use hooks. The key is to use `\"use client\"` sparingly, only where interactivity is needed. Placing it too high in the tree can cause large portions of your app to become client‑rendered, increasing bundle size and reducing the benefits of Server Components. A good practice is to push the directive down as far as possible, creating thin client wrappers around interactive pieces. For example, you might have a `\"use client\"` component that accepts server‑rendered content as children, keeping the data fetching and static parts on the server. Understanding `\"use client\"` is essential for optimizing performance and correctly structuring your Next.js application.",
                            "whatToSearch": "Next.js use client directive best practices and boundary",
                            "resources": [{ "title": "use client", "url": "https://nextjs.org/docs/getting-started/react-essentials#client-components", "type": "documentation" }]
                        },
                        {
                            "title": "Interleaving Server/Client",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Composing Server and Client Components", "Passing Children", "Avoiding Prop Serialization Issues"],
                            "description": "In the App Router, you can freely nest Client Components inside Server Components, and vice versa, with a few rules. The most important rule: you cannot pass a Server Component as a prop to a Client Component because props are serialized over the network. Instead, you must pass it as children. For example, if you have a Client Component `<InteractivePanel>` that needs to display some server‑rendered content, you would do `<InteractivePanel><ServerFetchedContent /></InteractivePanel>`. Inside the Client Component, you render `{children}`. This pattern keeps the server‑side logic (data fetching) outside the client boundary. You can also use slots or render props to pass multiple pieces of server‑rendered content. Another rule: a component that is marked `\"use client\"` will cause all its imported dependencies to become part of the client bundle (unless those dependencies also have `\"use client\"` and are already boundaries). This means you should co‑locate client‑only code (like event handlers, custom hooks that use browser APIs) inside the client boundary. By understanding how to interleave, you can maximize server rendering while still adding rich interactivity exactly where it's needed.",
                            "whatToSearch": "Next.js Server and Client Component composition patterns",
                            "resources": [{ "title": "Composition", "url": "https://nextjs.org/docs/app/building-your-application/rendering/composition-patterns", "type": "documentation" }]
                        }
                    ]
                },
                {
                    "title": "Context Providers",
                    "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Sharing Global State", "Setting Up Theme and Auth Contexts", "Using Providers in Root Layout"],
                    "whatToSearch": "Next.js context provider in root layout with use client",
                    "preparationIntro": {
                        "intro": "Context providers (theme, auth, state) must run on the client. Create a Client Component that wraps children with your provider and add it to the root layout so the whole app has access.",
                        "points": [
                            "Providers use React context and must be Client Components.",
                            "Add the provider in the root layout (or a layout that wraps the routes that need it).",
                            "Keep the provider thin; put heavy logic in hooks or server code."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Build a theme provider using React Context",
                            "description": "Create a file `components/ThemeProvider.tsx`. Add `\"use client\"` at the top. Create a context with `React.createContext` that holds a theme value (e.g., 'light' or 'dark') and a function to toggle it. Write a provider component that uses `useState` to manage the theme and passes the value and toggle function via the context provider. Wrap `children` inside the provider. Then, in a Server Component page (e.g., `app/page.tsx`), import this provider and wrap your page content with it. However, since the provider needs to be available to the entire app, you'll actually add it to `app/layout.tsx`. Import the provider there and wrap the `{children}`. Now create a Client Component that consumes the context with `useContext` and displays the current theme and a button to toggle. Add it to a page. You'll see that the theme state is shared across components, and toggling works. This exercise demonstrates how to set up global client state while keeping the layout as a Server Component (by importing a client provider).",
                            "whatToSearch": "React Context theme provider in Next.js layout",
                            "resources": [{ "title": "Providers", "url": "https://nextjs.org/docs/getting-started/react-essentials#context" }]
                        },
                        {
                            "title": "Add the provider to the root layout and test persistence across routes",
                            "description": "Take the `ThemeProvider` from the previous step and add it to `app/layout.tsx`. Because `layout.tsx` is a Server Component, you'll need to create a separate Client Component that renders the provider and then import it into the layout. Alternatively, you can directly add `\"use client\"` to the layout, but that would make the entire layout client‑rendered – not ideal. Instead, create a file `app/providers.tsx` with `\"use client\"` that composes all your providers (theme, auth, etc.) and accepts `children`. Then in `app/layout.tsx`, import `Providers` and wrap `{children}` with it. Now navigate between pages – the theme should persist because the provider sits outside the route rendering. Also, add a `useEffect` that logs the theme change to confirm it's client‑side only. This step shows the recommended pattern for adding context providers to the App Router while keeping the root layout server‑rendered for performance.",
                            "whatToSearch": "Next.js root layout client provider pattern",
                            "resources": [{ "title": "Providers", "url": "https://nextjs.org/docs/app/building-your-application/rendering/composition-patterns#using-context-providers", "type": "documentation" }]
                        }
                    ],
                    "resources": [{ "title": "Providers", "url": "https://nextjs.org/docs/app/building-your-application/rendering/composition-patterns#using-context-providers", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Global State",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Implementing App‑Wide State", "Using React Context in Next.js", "Optimizing Provider Placement"],
                            "description": "For global state like theme, user session, or feature flags, React Context is a simple built‑in solution. In Next.js, because context is a client‑side concept, any provider component must be a Client Component. You typically create a `Providers` component that wraps your app, often inside the root layout. Since the root layout is a Server Component by default, you need to create a separate Client Component (e.g., `app/providers.tsx`) with `\"use client\"` that composes all your providers and accepts `children`. Then import that component into the layout and wrap `{children}` with it. This keeps the layout server‑rendered while allowing client‑side context providers to work. You can nest multiple providers inside `Providers.tsx`. Keep the provider thin – put heavy logic (like fetching user data) in separate hooks that the provider can use. Avoid placing providers too high in the tree if they are not needed globally; you can also add providers inside specific layouts to limit scope. This pattern ensures your app remains performant and maintainable.",
                            "whatToSearch": "React Context global state in Next.js root layout",
                            "resources": [{ "title": "Providers", "url": "https://nextjs.org/docs/getting-started/react-essentials#context", "type": "documentation" }]
                        }
                    ]
                },
                {
                    "title": "Forms and Mutations",
                    "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Using Server Actions", "Revalidating Caches After Mutations", "Managing Form Status and State"],
                    "whatToSearch": "Next.js Server Actions useFormStatus useActionState example",
                    "preparationIntro": {
                        "intro": "Server Actions are async functions that run on the server. You can call them from forms or from client code. They replace the need for API routes for many mutations: the form posts to the action, which runs on the server and can revalidate the cache.",
                        "points": [
                            "\"use server\" at the top of a file or inside a function marks server actions.",
                            "Use in form action or call from a Client Component with transition.",
                            "Revalidate cache with revalidatePath or revalidateTag after mutations."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create a simple form with a Server Action",
                            "description": "Create a new file `app/actions/addTodo.ts`. Add `\"use server\"` at the top. Export an async function `addTodo(formData: FormData)` that extracts the todo text from `formData` and simulates saving it (e.g., log it, or push to an in‑memory array). Then, in a page, import this action and use it as the `action` attribute of a `<form>`. Add an input field named `todo` and a submit button. When you submit, the action runs on the server, and the page refreshes (full page reload). This is the simplest way to use Server Actions. To avoid the full page refresh, you can later use `useTransition` or `useActionState`. This exercise shows the foundation: Server Actions are just functions that run on the server, and they integrate directly with HTML forms for progressive enhancement.",
                            "whatToSearch": "Next.js Server Action form example",
                            "resources": [{ "title": "Actions", "url": "https://nextjs.org/docs/app/building-your-application/data-fetching/server-actions-and-mutations#convention" }]
                        },
                        {
                            "title": "Revalidate the cache after a mutation using revalidatePath",
                            "description": "Modify the `addTodo` action to actually store todos in a database (or in a global array). After adding the new todo, call `revalidatePath('/todos')` (or the path where you display the todos). Then, in your page, fetch the todos in a Server Component (async) and display them. Initially, after submitting, you'll see the list update without a full page reload (because Next.js will re‑fetch the page data due to revalidation). However, you'll still see a page refresh if you're not using client‑side navigation. To improve the experience, create a Client Component that uses `useTransition` to call the action and update the UI optimistically. This step shows how to keep data consistent after mutations, which is crucial for any app that modifies data.",
                            "whatToSearch": "Next.js revalidatePath after Server Action example",
                            "resources": [{ "title": "Revalidation", "url": "https://nextjs.org/docs/app/api-reference/functions/revalidatePath" }]
                        },
                        {
                            "title": "Add pending state with useFormStatus and useActionState for validation",
                            "description": "Create a Client Component form that uses a Server Action. Use `useFormStatus` inside a submit button component to show a loading spinner while the action is pending. Also, use `useActionState` to capture validation errors returned from the action. The action can return an object like `{ success: true }` or `{ error: 'Todo too short' }`. Pass that to the form using `useActionState`. This gives you immediate feedback: the button is disabled, and validation messages appear without extra state management. This exercise builds a robust, accessible form with minimal boilerplate.",
                            "whatToSearch": "React useFormStatus useActionState Server Action example",
                            "resources": [{ "title": "useFormStatus", "url": "https://react.dev/reference/react-dom/hooks/useFormStatus" }, { "title": "useActionState", "url": "https://react.dev/reference/react-dom/hooks/useActionState" }]
                        }
                    ],
                    "resources": [{ "title": "Server Actions", "url": "https://nextjs.org/docs/app/building-your-application/data-fetching/server-actions-and-mutations", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "use server Directive",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Defining Server Actions", "Using Actions in Forms", "Calling Actions from Client"],
                            "description": "The `\"use server\"` directive marks a function as a Server Action – a function that runs on the server but can be called directly from client code. You place it either at the top of a file (making all exports Server Actions) or at the top of an async function. Server Actions accept a `FormData` object when used in a form, or you can pass serializable arguments when called manually. They are typically used for mutations: creating, updating, or deleting data. Because they run on the server, you can directly access databases, environment variables, and other server‑side resources without exposing them to the client. When you call a Server Action, the request includes a special header so Next.js can route it correctly. The action returns a response that can be used to update the UI via `useActionState` or `useTransition`. Server Actions are a replacement for API routes in many cases, simplifying full‑stack development. A best practice is to keep Server Actions in a dedicated file with `\"use server\"` and import them where needed. This keeps your code organized and type‑safe.",
                            "whatToSearch": "Next.js use server directive Server Actions explained",
                            "resources": [{ "title": "Actions", "url": "https://nextjs.org/docs/app/building-your-application/data-fetching/server-actions-and-mutations#convention", "type": "documentation" }]
                        },
                        {
                            "title": "Revalidating Data",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Invalidating Cache", "Using revalidatePath and revalidateTag", "Keeping UI Fresh"],
                            "description": "After a Server Action modifies data, you need to inform Next.js that the cache is stale so it can fetch fresh data on the next request. Two functions help with this: `revalidatePath(path)` and `revalidateTag(tag)`. `revalidatePath` invalidates the Data Cache for the given path and all underlying fetch requests used to render that route. `revalidateTag` works with `fetch` calls that have a `next.tags` option – it invalidates any requests that have that tag. You should call these functions inside your Server Action after the mutation succeeds, before returning. For example, after adding a new comment, you might call `revalidatePath('/post/123')` to refresh the post page, or `revalidateTag('comments')` to refresh all components that fetched comments with that tag. Revalidation does not immediately delete the cache; it marks it as stale, and the next request triggers a background revalidation. This ensures users see updated data without full page reloads. Combine revalidation with `useRouter().refresh()` in client components for even finer control. Mastering revalidation is key to building reactive applications with Server Actions.",
                            "whatToSearch": "Next.js revalidatePath and revalidateTag example",
                            "resources": [{ "title": "Revalidation", "url": "https://nextjs.org/docs/app/api-reference/functions/revalidatePath", "type": "documentation" }]
                        },
                        {
                            "title": "Pending States",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Showing Loading Indicators", "Disabling Buttons During Submission", "Using useFormStatus"],
                            "description": "`useFormStatus` is a React hook that gives you the pending state of the nearest `<form>` that uses a Server Action. It returns an object with `pending` (boolean), `data`, `method`, and `action`. You can only use it inside a component that is a child of the `<form>`. This is perfect for submit buttons: you can read `pending` to show a spinner or disable the button while the action is running. Because it reads context, you don't need to manage a local loading state. Example: `const { pending } = useFormStatus(); return <button disabled={pending}>{pending ? 'Submitting...' : 'Submit'}</button>`. This works even if the form is wrapped in a Server Component. Note that `useFormStatus` is a Client Component hook, so the component that uses it must have `\"use client\"`. It integrates seamlessly with Server Actions, giving users immediate feedback. This reduces perceived latency and prevents double submissions.",
                            "whatToSearch": "React useFormStatus example with Server Actions",
                            "resources": [{ "title": "useFormStatus", "url": "https://react.dev/reference/react-dom/hooks/useFormStatus", "type": "documentation" }]
                        },
                        {
                            "title": "useActionState (form state)",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Handling Validation Errors", "Managing Form Return Values", "Progressive Enhancement"],
                            "description": "`useActionState` (formerly `useFormState`) is a React hook that lets you manage state from a Server Action. It takes three arguments: an action function (typically a Server Action), an initial state, and an optional permalink. It returns `[state, formAction, isPending]`. The `formAction` can be passed to the `action` prop of a `<form>`. When the form is submitted, the Server Action runs and its return value becomes the new `state`. This is ideal for capturing validation errors or success messages from the server. For example, your action might return `{ success: true }` or `{ error: 'Email already exists' }`. You can then display the error or a success message in your UI. Because the action runs on the server, you can do complex validation and return structured data. The hook also gives you an `isPending` boolean that mirrors `useFormStatus`. You can combine `useActionState` with `useFormStatus` (the latter is still needed for button‑specific pending state). This pattern provides progressive enhancement: if JavaScript fails to load, the form still works (it will cause a full page reload) because the action is still attached. `useActionState` is the recommended way to handle forms with Server Actions.",
                            "whatToSearch": "React useActionState useFormState Server Action example",
                            "resources": [{ "title": "useActionState", "url": "https://react.dev/reference/react-dom/hooks/useActionState", "type": "documentation" }]
                        }
                    ]
                }
            ]
        },
        {
            "section": 4,
            "title": "Caching & Authentication",
            "description": "Caching layers and securing your app",
            "topics": [
                {
                    "title": "Request Memoization",
                    "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Deduplicating Server Requests", "Using React cache()", "Optimizing Data Loaders"],
                    "whatToSearch": "Next.js request memoization React cache deduplication example",
                    "preparationIntro": {
                        "intro": "Next.js extends fetch and uses React cache() to deduplicate requests within a single render. The same data is not fetched twice when multiple components need it.",
                        "points": [
                            "fetch is automatically deduplicated for the same URL and options in one request.",
                            "React cache() wraps a function so its result is memoized per request.",
                            "Use for DB clients or data loaders that should run once per request."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Observe automatic fetch deduplication in a Server Component",
                            "description": "Create a Server Component page that calls the same `fetch` URL twice, for example: `const data1 = await fetch('https://api.example.com/users'); const data2 = await fetch('https://api.example.com/users');`. Render both results on the page. In the network tab of your browser (or server logs), you will see only one request being made. Next.js automatically deduplicates fetch calls with identical URLs and options within the same render pass. This is because Next.js extends the native `fetch` to include request memoization. To make this observable, you can add a unique header or log in the API, but the behavior is guaranteed. This exercise shows you how to safely call the same data fetch in multiple components (e.g., a header and a sidebar) without making redundant network requests, which is essential for performance and cost efficiency.",
                            "whatToSearch": "Next.js fetch deduplication within server component",
                            "resources": [{ "title": "Memoization", "url": "https://nextjs.org/docs/app/building-your-application/caching#request-memoization" }]
                        },
                        {
                            "title": "Wrap a database query with React cache() to memoize it per request",
                            "description": "Create a function `getUser(id)` that queries a database (or simulates with a delay). Import `cache` from `react`. Wrap the function with `cache`: `const getUser = cache(async (id) => { ... })`. Then, in a Server Component, call `getUser('123')` three times. The database will be hit only once because the first call's promise is memoized for the same arguments within the request. This is useful for data loaders that you call from multiple components. You can test by logging inside the function. This pattern is especially important when you have a custom data layer (e.g., using Prisma or Drizzle) because those functions are not automatically deduplicated like `fetch`. By wrapping them with `cache`, you ensure they run once per request, avoiding unnecessary queries and improving performance.",
                            "whatToSearch": "React cache() example Next.js database query deduplication",
                            "resources": [{ "title": "Request Memoization", "url": "https://nextjs.org/docs/app/building-your-application/caching#request-memoization" }]
                        }
                    ],
                    "resources": [{ "title": "Caching", "url": "https://nextjs.org/docs/app/building-your-application/caching", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Deduplicating Requests",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Preventing Redundant Fetches", "Optimizing Server Performance", "Using React cache()"],
                            "description": "Request memoization is a React feature that Next.js leverages to deduplicate identical requests within a single server request. If you call the same `fetch` URL with the same options multiple times in the same render pass, Next.js makes only one actual request and reuses the result. This is automatic and does not require any configuration. Beyond `fetch`, you can use the `cache` function exported from `react` to memoize any async function. This is extremely useful for database queries, external API calls, or any expensive operation that you might call from multiple components. For example, if your header, sidebar, and main content all need the same user data, wrapping the data fetching function with `cache` ensures the database is hit only once per request. The memoization is scoped to the request – it does not persist across different requests, so each new page load will fetch fresh data. A common pitfall is forgetting that `cache` is a React API and must be imported from `react`, and it only works in Server Components. Use it wisely to reduce latency and load on your data sources, especially when dealing with component composition that calls the same data loader multiple times.",
                            "whatToSearch": "Next.js React cache deduplication and request memoization",
                            "resources": [{ "title": "Memoization", "url": "https://nextjs.org/docs/app/building-your-application/caching#request-memoization", "type": "documentation" }]
                        }
                    ]
                },
                {
                    "title": "Data Cache",
                    "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Configuring Fetch Caching", "Time‑Based Revalidation", "On‑Demand Cache Invalidation"],
                    "whatToSearch": "Next.js Data Cache revalidatePath revalidateTag examples",
                    "preparationIntro": {
                        "intro": "Fetch responses are cached by default. You control caching with cache: \"force-cache\" or cache: \"no-store\", and revalidation with next.revalidate (time-based) or revalidatePath/revalidateTag (on-demand).",
                        "points": [
                            "Default: fetch is cached. Use cache: \"no-store\" for dynamic data.",
                            "next.revalidate: number of seconds for time-based revalidation (ISR-style).",
                            "revalidatePath / revalidateTag: invalidate after a mutation or event."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Set up time‑based revalidation for a product listing page",
                            "description": "In a Server Component (e.g., `app/products/page.tsx`), fetch a list of products from an API or database with the option `next: { revalidate: 60 }`. This tells Next.js to cache the response and revalidate it every 60 seconds. Deploy the app (or run a production build locally) and observe that the first request hits the data source, subsequent requests within 60 seconds serve the cached version. After 60 seconds, the next request triggers a background revalidation and updates the cache. This is the ISR pattern in the App Router. Use it for data that doesn't change every second but should eventually update, such as blog posts, product listings, or comments. The revalidate value should balance freshness and server load – too short defeats caching, too long may show stale content.",
                            "whatToSearch": "Next.js fetch revalidate time-based ISR example",
                            "resources": [{ "title": "Revalidation", "url": "https://nextjs.org/docs/app/building-your-application/data-fetching/fetching-caching-and-revalidating#time-based-revalidation" }]
                        },
                        {
                            "title": "Implement on‑demand revalidation after a form submission",
                            "description": "Create a Server Action that updates data (e.g., adds a new product). Inside the action, after the database update, call `revalidatePath('/products')` to purge the cache for that path. Also, if you used tags, call `revalidateTag('products')`. Then, in the product listing page, add `next: { tags: ['products'] }` to the fetch. After you submit the form, the page should show the new data on the next navigation (or after a refresh). This is on‑demand revalidation. You can also call `revalidateTag` from a webhook (like a CMS update) in a Route Handler. This gives you immediate consistency after mutations without waiting for a time window. It's essential for apps where data freshness is critical, such as e‑commerce inventory or user‑generated content.",
                            "whatToSearch": "Next.js revalidatePath revalidateTag on-demand example",
                            "resources": [{ "title": "On-demand", "url": "https://nextjs.org/docs/app/building-your-application/data-fetching/fetching-caching-and-revalidating#on-demand-revalidation" }]
                        }
                    ],
                    "resources": [{ "title": "Data Cache", "url": "https://nextjs.org/docs/app/building-your-application/caching#data-cache", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Time-based Revalidation",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Setting Cache TTL", "Using ISR in App Router", "Balancing Freshness and Performance"],
                            "description": "Time‑based revalidation (also known as Incremental Static Regeneration, or ISR) allows you to cache data and automatically refresh it after a set number of seconds. You control it by passing `next: { revalidate: seconds }` to the `fetch` function inside a Server Component. For example, `fetch('https://api.example.com/posts', { next: { revalidate: 3600 } })` will serve cached data for up to one hour. The first request after that hour triggers a background regeneration: the stale content is served immediately while the new data is fetched and cached for future requests. This is perfect for content that doesn't require real‑time updates but should not be static forever, such as news articles, product catalogs, or marketing pages. The revalidation window is per fetch, not per route, so you can mix different revalidation periods on the same page. A common mistake is to set `revalidate: 0` – this disables caching and makes the request dynamic. Use time‑based revalidation to reduce server load and improve response times while keeping content reasonably fresh.",
                            "whatToSearch": "Next.js time-based revalidation fetch next.revalidate example",
                            "resources": [{ "title": "Revalidation", "url": "https://nextjs.org/docs/app/building-your-application/data-fetching/fetching-caching-and-revalidating#time-based-revalidation", "type": "documentation" }]
                        },
                        {
                            "title": "On-demand Revalidation",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Invalidating Cache on Mutation", "Using revalidatePath and revalidateTag", "Handling Webhooks"],
                            "description": "On‑demand revalidation gives you control to purge the cache exactly when data changes, rather than waiting for a time window. You use `revalidatePath(path)` to invalidate all data cached for that specific path and its subpaths. For more granular control, use `revalidateTag(tag)` – first, tag your fetch requests with `next: { tags: ['tag-name'] }`. Then, when you mutate data (in a Server Action, Route Handler, or webhook), call `revalidateTag('tag-name')`. This tells Next.js to mark all fetch requests with that tag as stale. The next request will fetch fresh data. This pattern is essential for dynamic applications where data changes unpredictably, such as after user edits, form submissions, or CMS updates. You can call these functions anywhere on the server, including in Server Actions, Route Handlers, or even middleware. A typical flow: a user submits a form → the Server Action updates the database → `revalidatePath('/dashboard')` is called → the dashboard now shows updated data on the next visit. Using tags allows you to invalidate related data across multiple routes without having to list each path.",
                            "whatToSearch": "Next.js on-demand revalidatePath revalidateTag example",
                            "resources": [{ "title": "On-demand", "url": "https://nextjs.org/docs/app/building-your-application/data-fetching/fetching-caching-and-revalidating#on-demand-revalidation", "type": "documentation" }]
                        },
                        {
                            "title": "Full Route Cache & Dynamic Rendering",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Controlling Route Caching", "Dynamic Functions and Cache", "Forcing Dynamic Rendering"],
                            "description": "The Full Route Cache stores the rendered output of a route (HTML and RSC payload) for statically generated routes. By default, a route is statically rendered unless it uses dynamic functions (`cookies()`, `headers()`, `searchParams`), or if a fetch inside it has `cache: 'no-store'` or `revalidate: 0`. When a route is static, its output is cached and reused for all visitors until a revalidation occurs (time‑based or on‑demand). To make a route dynamic, you can use `export const dynamic = 'force-dynamic'` in a page or layout – this opts out of static caching entirely, ensuring the page is rendered on each request. You can also use `export const revalidate = false` to force static or `export const dynamic = 'force-static'` to force static even if dynamic functions are used. Understanding these options is crucial for optimizing performance and ensuring data freshness. For example, a marketing page can be static (cached), while a user dashboard with personal data should be dynamic or use revalidation. Misconfiguration can lead to stale data (if a dynamic route is accidentally cached) or excessive server load (if static routes are rendered dynamically). By mastering these settings, you can fine‑tune the caching behavior to match your application's requirements.",
                            "whatToSearch": "Next.js Full Route Cache dynamic rendering force-dynamic",
                            "resources": [{ "title": "Caching", "url": "https://nextjs.org/docs/app/building-your-application/caching#full-route-cache", "type": "documentation" }]
                        }
                    ]
                },
                {
                    "title": "NextAuth.js (Auth.js)",
                    "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Setting Up OAuth Providers", "Managing Sessions", "Protecting Routes with Middleware"],
                    "whatToSearch": "NextAuth.js Auth.js Next.js Google OAuth session middleware example",
                    "preparationIntro": {
                        "intro": "NextAuth.js (now Auth.js) is the most popular auth library for Next.js. It supports OAuth providers (Google, GitHub), credentials, and session management. Use getServerSession in Server Components and useSession in Client Components.",
                        "points": [
                            "Configure providers (Google, GitHub, etc.) and add the API route and session provider.",
                            "getServerSession() in Server Components; useSession() in Client Components.",
                            "Middleware: protect routes by checking the session before the page loads."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Add Google OAuth provider to a Next.js app",
                            "description": "Install `next-auth`. Create `app/api/auth/[...nextauth]/route.ts` and configure the Google provider with your Google OAuth client ID and secret (from Google Cloud Console). Also set up a `session` strategy (JWT by default). In your root layout, wrap the app with `SessionProvider` from `next-auth/react` (client component). Add a sign‑in button that uses `signIn('google')` and a sign‑out button using `signOut()`. Test the flow: click sign in, you'll be redirected to Google, accept, and return to your app with a session. This exercise teaches you how to integrate social login, which is the most common authentication method. You can also add additional providers like GitHub.",
                            "whatToSearch": "NextAuth.js Google OAuth Next.js setup example",
                            "resources": [{ "title": "Providers", "url": "https://next-auth.js.org/providers" }]
                        },
                        {
                            "title": "Read session data on server and client to conditionally render content",
                            "description": "In a Server Component (e.g., a profile page), call `getServerSession(authOptions)` (with your auth config). If the session exists, display user info; otherwise, show a login link. In a Client Component (like a navigation bar), use `useSession()` from `next-auth/react` to get `session` and `status`. Show a welcome message when signed in. This demonstrates how to use sessions to personalize UI. You can also pass the session from server to client via props when needed. Ensure your `SessionProvider` is properly set up. This step is essential for building authenticated experiences where content depends on who is logged in.",
                            "whatToSearch": "NextAuth getServerSession useSession example",
                            "resources": [{ "title": "Session", "url": "https://next-auth.js.org/getting-started/client" }]
                        },
                        {
                            "title": "Protect routes using NextAuth middleware",
                            "description": "Create `middleware.ts` at the root of your project. Import `withAuth` from `next-auth/middleware`. Export a config with a `matcher` that includes protected paths (e.g., `/dashboard/:path*`). The middleware will automatically redirect unauthenticated users to the sign‑in page. You can also customize the redirect behavior. This is the most efficient way to protect routes because it runs before the page is rendered. Test by trying to access a protected route while logged out – you should be redirected. This step teaches you how to implement route protection at the edge, enhancing security and user experience.",
                            "whatToSearch": "NextAuth middleware protect routes Next.js example",
                            "resources": [{ "title": "Middleware", "url": "https://next-auth.js.org/configuration/nextjs#middleware" }]
                        }
                    ],
                    "resources": [{ "title": "NextAuth", "url": "https://next-auth.js.org/", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "OAuth Providers",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Integrating Google/GitHub Login", "Managing OAuth Callbacks", "Configuring Providers"],
                            "description": "NextAuth.js (Auth.js) provides a unified interface for OAuth authentication with dozens of providers like Google, GitHub, Facebook, and Apple. To add a provider, you need to register your app with the provider to obtain a client ID and secret, then add the provider to the configuration in your NextAuth API route. Each provider has its own options for scopes, callback URLs, and custom endpoints. OAuth is the preferred authentication method because it offloads password management to trusted third parties, reducing your security burden. Users can sign in with accounts they already have, improving conversion rates. NextAuth handles the OAuth flow, token exchange, and session creation automatically. You can also combine multiple providers, allowing users to choose their preferred login method. A common pitfall is forgetting to set up the correct callback URL in the provider's dashboard (e.g., `https://yourdomain.com/api/auth/callback/google`). Understanding OAuth configuration is essential for implementing secure and user‑friendly authentication.",
                            "whatToSearch": "NextAuth OAuth providers Google GitHub configuration",
                            "resources": [{ "title": "Providers", "url": "https://next-auth.js.org/providers", "type": "documentation" }]
                        },
                        {
                            "title": "Session Management",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Reading Sessions on Server", "Using useSession Hook", "Customizing Session Data"],
                            "description": "After authentication, NextAuth maintains a session that you can access both on the server and the client. On the server, you call `getServerSession(authOptions)` in Server Components, Route Handlers, or Server Actions. This function returns the session object (or `null` if not logged in) and is secure because it uses a cookie and encryption. On the client, you wrap your app with `SessionProvider` and use the `useSession` hook to get the session and a `status` field (`loading`, `authenticated`, `unauthenticated`). The client session is automatically kept in sync with the server. You can extend the session with custom fields (like `userId`, `role`) by providing a `callbacks` object in the NextAuth config, specifically the `jwt` and `session` callbacks. This is crucial for role‑based access control and personalization. A common mistake is to store large amounts of data in the session, which increases cookie size; instead, store minimal identifiers and fetch additional data from the database when needed. Proper session management is the cornerstone of any authenticated application.",
                            "whatToSearch": "NextAuth getServerSession useSession custom session fields",
                            "resources": [{ "title": "Session", "url": "https://next-auth.js.org/getting-started/client", "type": "documentation" }]
                        },
                        {
                            "title": "Middleware Protection",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Route‑Level Authorization", "Redirecting Unauthenticated Users", "Using withAuth"],
                            "description": "NextAuth integrates with Next.js middleware to protect routes at the edge, before the page renders. You create a `middleware.ts` file and use the `withAuth` wrapper, which checks for a valid session and redirects to a sign‑in page if needed. You can also customize the `authorized` callback to implement more complex authorization (e.g., allow only users with a specific role). Using middleware is more efficient than checking the session inside pages because it avoids rendering the page altogether for unauthorized users. It also works for all routes, including static assets if needed, and runs on every request. You can specify a `matcher` to limit which paths are protected. For example, `export const config = { matcher: ['/dashboard/:path*', '/admin/:path*'] }`. This pattern is the recommended way to secure routes in Next.js apps with NextAuth. It keeps your pages free of auth boilerplate and centralizes the authorization logic.",
                            "whatToSearch": "NextAuth middleware withAuth protect routes example",
                            "resources": [{ "title": "Middleware", "url": "https://next-auth.js.org/configuration/nextjs#middleware", "type": "documentation" }]
                        },
                        {
                            "title": "Credentials Provider",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Email/Password Authentication", "Custom Validation", "Password Hashing"],
                            "description": "The Credentials provider allows you to authenticate users with a username and password (or any custom credentials). You implement an `authorize` callback that receives the credentials (e.g., `email` and `password`), validates them against your database (e.g., with bcrypt), and returns a user object if successful, or `null` if not. This provider is useful when you don't want to use external OAuth providers or when you have an existing user base with passwords. However, it requires you to handle password hashing and validation securely. You also need to manage password reset flows and account confirmation. The Credentials provider works with the same session mechanisms (JWT or database sessions) as other providers. Because it's not OAuth, you need to implement a sign‑in form and call `signIn('credentials', { ... })`. One downside is that you lose the security benefits of delegating password management to third parties, so you must implement proper security measures (HTTPS, rate limiting, strong hashing). This provider is often combined with social providers to offer a fallback.",
                            "whatToSearch": "NextAuth Credentials provider email password bcrypt example",
                            "resources": [{ "title": "Credentials", "url": "https://next-auth.js.org/configuration/providers/credentials", "type": "documentation" }]
                        }
                    ]
                },
                {
                    "title": "Clerk",
                    "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Using Hosted Authentication", "Integrating Clerk with Next.js", "Protecting Pages with Middleware"],
                    "whatToSearch": "Clerk Next.js authentication setup middleware example",
                    "preparationIntro": {
                        "intro": "Clerk is a hosted authentication service. It provides sign-up, sign-in, user management, and prebuilt UI components. You add the Clerk provider and use hooks or components to gate content. Good for fast setup and less backend code.",
                        "points": [
                            "Sign up at Clerk, get keys, and add the provider to your app.",
                            "Use Clerk components (SignIn, SignUp, UserButton) or hooks (useUser, useAuth).",
                            "Protect routes with Clerk middleware or auth checks."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Set up Clerk in a Next.js app and add sign‑in UI",
                            "description": "Sign up at clerk.com, create a new application, and get your API keys. Install `@clerk/nextjs`. In your root layout, import `ClerkProvider` and wrap the app. Add environment variables `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` and `CLERK_SECRET_KEY`. Then create a sign‑in page (`app/sign-in/[[...sign-in]]/page.tsx`) that uses the `<SignIn />` component from Clerk. Similarly, create a sign‑up page. Add a `<UserButton />` in your navigation (client component). Test the flow: sign up, sign in, and see the user button. This exercise shows how quickly you can add a full auth system with prebuilt UI, including email verification, password reset, and social logins. It's ideal for MVPs or teams that want to focus on business logic rather than auth infrastructure.",
                            "whatToSearch": "Clerk Next.js quickstart setup",
                            "resources": [{ "title": "Clerk", "url": "https://clerk.com/docs/quickstarts/nextjs" }]
                        },
                        {
                            "title": "Protect a route using Clerk middleware and hooks",
                            "description": "Create `middleware.ts` at the root and export the Clerk middleware with a `matcher` that includes protected paths. Clerk's middleware automatically checks the session and redirects to sign‑in if needed. Also, in a Server Component, import `auth` from `@clerk/nextjs` and use `const { userId } = await auth();` to check if the user is logged in. In a Client Component, use `useAuth()` or `useUser()`. This gives you fine‑grained control over what to show based on authentication state. This step teaches you how to secure routes and conditionally render content with Clerk.",
                            "whatToSearch": "Clerk middleware protect routes Next.js",
                            "resources": [{ "title": "Clerk", "url": "https://clerk.com/" }]
                        }
                    ],
                    "resources": [{ "title": "Clerk", "url": "https://clerk.com/docs/quickstarts/nextjs", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Easy Auth",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Using Prebuilt Auth UI", "Hosted User Management", "Quick Integration"],
                            "description": "Clerk is a fully hosted authentication platform that provides user management, sign‑in/up flows, and session handling out of the box. You integrate it by adding the `ClerkProvider` and a few environment variables. Clerk offers ready‑made UI components (`<SignIn />`, `<UserButton />`, `<OrganizationSwitcher />`) that you can drop into your app with minimal styling. It also provides hooks like `useUser()` and `useAuth()` to access the current user and session. For route protection, you can use Clerk's middleware, which integrates seamlessly with Next.js and supports role‑based access. Clerk handles password resets, email verification, multi‑factor authentication, and social login providers (Google, GitHub, etc.) with a simple dashboard configuration. The main advantage is that you offload the complexity of building and maintaining authentication, including security patches and scaling. The downside is that you are dependent on a third‑party service and may incur costs as you scale. However, for many projects, Clerk offers a faster and more secure path to production than building custom auth. Understanding Clerk is valuable for rapid prototyping and for teams that prefer to focus on core product features rather than auth infrastructure.",
                            "whatToSearch": "Clerk Next.js hosted authentication benefits",
                            "resources": [{ "title": "Clerk", "url": "https://clerk.com/", "type": "documentation" }]
                        }
                    ]
                }
            ]
        },
        // =========================================================================
        // PHASE 3: ADVANCED (Weeks 5-6)
        // =========================================================================
        {
            "section": 5,
            "title": "API Routes & Middleware",
            "description": "Backend in the frontend",
            "topics": [
                {
                    "title": "Route Handlers",
                    "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Creating API Endpoints", "Handling HTTP Methods", "Processing Webhooks", "Streaming Responses"],
                    "whatToSearch": "Next.js Route Handlers GET POST webhook streaming example",
                    "preparationIntro": {
                        "intro": "Route Handlers let you create API endpoints in the App Router. You define route.ts (or route.js) and export functions named after HTTP methods (GET, POST, etc.). Use them for webhooks, small APIs, or when you need a custom endpoint that is not a Server Action.",
                        "points": [
                            "Create route.ts in a segment; export GET, POST, PUT, DELETE, etc.",
                            "Return Response or NextResponse with status and body.",
                            "Webhooks: verify signature and process the payload; return 200 quickly."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Build a RESTful endpoint with GET and POST handlers",
                            "description": "Create a folder `app/api/posts/` and inside it a `route.ts` file. Export an async function `GET()` that fetches posts from a database or returns a mock array as JSON with `NextResponse.json()`. Then export an async function `POST(request: Request)` that reads the request body using `await request.json()`, validates the data, saves it (e.g., to an in‑memory array), and returns a `201` response with the created object. Test the endpoint using a tool like Postman or curl: `GET /api/posts` should return the list; `POST /api/posts` with a JSON body should add a new post. This exercise teaches you how to implement basic CRUD endpoints using Route Handlers, which is essential for exposing data to external clients or building your own API alongside your Next.js app.",
                            "whatToSearch": "Next.js Route Handler GET POST example",
                            "resources": [{ "title": "Methods", "url": "https://nextjs.org/docs/app/building-your-application/routing/route-handlers#supported-http-methods" }]
                        },
                        {
                            "title": "Create a webhook handler for Stripe events",
                            "description": "Set up a Stripe account and obtain a webhook signing secret. Create a Route Handler at `app/api/stripe-webhook/route.ts`. Export a `POST` function. Inside, read the raw request body using `request.text()` and verify the signature using Stripe's Node.js library (`stripe.webhooks.constructEvent`). If verification fails, return a `400` response. If successful, extract the event object and process it (e.g., update the database for a `checkout.session.completed` event). Return a `200` response immediately to acknowledge receipt, but offload any heavy processing to a background job (like a queue or a serverless function) to avoid timing out. This exercise demonstrates how to securely integrate third‑party webhooks, a common requirement for payment processing, CI/CD, and many other services.",
                            "whatToSearch": "Next.js Stripe webhook handler example",
                            "resources": [{ "title": "Webhooks", "url": "https://vercel.com/guides/how-to-create-webhooks-in-nextjs" }]
                        },
                        {
                            "title": "Implement a streaming response with ReadableStream",
                            "description": "Create a Route Handler at `app/api/stream/route.ts`. Export a `GET` function. Inside, create a `ReadableStream` using `new ReadableStream({ start(controller) { ... } })`. Use `controller.enqueue()` to send chunks of data at intervals (e.g., using `setInterval`). Return a `new Response(stream, { headers: { 'Content-Type': 'text/plain' } })`. Also set `Cache-Control: no-cache` to prevent caching. Test by calling the endpoint from a browser or using `fetch` with a reader to read the stream. This is useful for AI responses (like ChatGPT), live logs, or any scenario where you want to send data progressively. A common pitfall is forgetting to close the controller or missing error handling. This exercise teaches you how to leverage web streams for real‑time or progressive data delivery.",
                            "whatToSearch": "Next.js Route Handler ReadableStream streaming response example",
                            "resources": [{ "title": "Streaming", "url": "https://nextjs.org/docs/app/building-your-application/routing/route-handlers#streaming" }]
                        }
                    ],
                    "resources": [{ "title": "Route Handlers", "url": "https://nextjs.org/docs/app/building-your-application/routing/route-handlers", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "GET/POST/PUT/DELETE",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Implementing RESTful APIs", "Handling Request Bodies", "Returning JSON Responses"],
                            "description": "Route Handlers are the App Router's equivalent of API routes. You create a `route.ts` file inside any folder in the `app` directory, and each exported async function named after an HTTP method (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`, etc.) becomes an endpoint. For example, `app/api/users/route.ts` with a `GET` function will respond to `GET /api/users`. Each handler receives a `Request` object (the standard web API), allowing you to read headers, search parameters (`new URL(request.url).searchParams`), and the body (via `request.json()` or `request.text()`). You return a `Response` or a `NextResponse` (which adds convenient methods like `json()`). This pattern is ideal for building RESTful APIs for mobile apps, third‑party integrations, or when you need to expose data that Server Actions cannot (e.g., for public APIs). A key advantage is that you can colocate endpoints with your pages, keeping your code organized. However, avoid duplicating logic that could be handled by Server Actions if the endpoint is only used internally. When writing handlers, remember to set proper HTTP status codes and CORS headers if needed. This subtopic ensures you can build robust, standards‑compliant APIs directly within your Next.js app.",
                            "whatToSearch": "Next.js Route Handler HTTP methods REST API example",
                            "resources": [{ "title": "Methods", "url": "https://nextjs.org/docs/app/building-your-application/routing/route-handlers#supported-http-methods", "type": "documentation" }]
                        },
                        {
                            "title": "Webhooks",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Handling Incoming Webhooks", "Verifying Signatures", "Asynchronous Processing"],
                            "description": "Webhooks are HTTP callbacks that external services (like Stripe, GitHub, or SendGrid) send to your application when certain events occur. In Next.js, you handle them with a Route Handler (usually a `POST` endpoint). The most critical part is verifying the request's authenticity: services often include a signature header (e.g., `Stripe-Signature`) that you must validate using the webhook secret. Failure to verify can allow malicious actors to send fake events. Once verified, you process the payload (e.g., update a subscription status, trigger an email). Because webhook handlers should respond quickly (within a few seconds) to avoid retries, you should offload long‑running tasks to a background job queue or a serverless function. You can use services like Upstash QStash, Inngest, or a simple database queue. Another best practice is to log all incoming webhooks for debugging and idempotency – store the event ID and ensure you process each event only once. This subtopic equips you to integrate any third‑party service that uses webhooks securely and reliably.",
                            "whatToSearch": "Next.js webhook signature verification Stripe GitHub",
                            "resources": [{ "title": "Webhooks", "url": "https://vercel.com/guides/how-to-create-webhooks-in-nextjs", "type": "article" }]
                        },
                        {
                            "title": "Streaming Responses (ReadableStream)",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Implementing Real‑Time Data", "Using Web Streams API", "AI Response Streaming"],
                            "description": "Route Handlers can return a `ReadableStream` as the response body, enabling server‑side streaming. You create a new `ReadableStream` and pass it to a `Response` object. This allows you to send data incrementally as it becomes available, rather than waiting for the entire response to be ready. Common use cases include streaming AI/LLM tokens (like ChatGPT), sending server‑sent events (SSE), or delivering large datasets chunk by chunk. You control the stream by using the `start` method, where you enqueue chunks with `controller.enqueue()` and close with `controller.close()`. Set appropriate headers like `Content-Type: text/plain` or `application/json` and `Cache-Control: no-cache` to prevent caching. On the client, you can consume the stream using the `ReadableStream` API (e.g., `fetch().then(res => res.body.getReader())`). This pattern dramatically improves perceived performance for long‑running operations and is essential for building interactive AI applications. A common pitfall is forgetting to handle errors or not properly closing the stream, leading to hanging connections. This subtopic gives you the tools to build modern, reactive endpoints.",
                            "whatToSearch": "Next.js Route Handler streaming ReadableStream example",
                            "resources": [{ "title": "Streaming", "url": "https://nextjs.org/docs/app/building-your-application/routing/route-handlers#streaming", "type": "documentation" }]
                        }
                    ]
                },
                {
                    "title": "Middleware",
                    "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Intercepting Requests", "Adding Route Protection", "Using Geolocation"],
                    "whatToSearch": "Next.js middleware auth redirect geolocation example",
                    "preparationIntro": {
                        "intro": "Middleware runs before a request is completed. You can modify the request, redirect, rewrite, or set headers. Use it for auth checks, redirects, A/B tests, or geolocation. It runs on the Edge by default.",
                        "points": [
                            "middleware.ts at the root; export a function that returns NextResponse.",
                            "matcher: limit which paths the middleware runs on.",
                            "Use for auth, redirects, and request/response modification."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create a simple middleware that logs requests and redirects based on a condition",
                            "description": "Create a `middleware.ts` file at the root of your Next.js project. Export a function `middleware(request: NextRequest)`. Inside, log the request URL. Then, check if the URL pathname is `/old-blog` and use `NextResponse.redirect(new URL('/blog', request.url))` to redirect. Also add a `matcher` config at the bottom: `export const config = { matcher: ['/old-blog/:path*', '/about/:path*'] }` to limit which routes the middleware runs on. Test by visiting `/old-blog` – you should be redirected to `/blog`. This exercise teaches you how to intercept requests and perform simple redirects, which is useful for handling legacy URLs or A/B testing.",
                            "whatToSearch": "Next.js middleware redirect and matcher example",
                            "resources": [{ "title": "Interceptor", "url": "https://nextjs.org/docs/app/building-your-application/routing/middleware#matcher" }]
                        },
                        {
                            "title": "Use geolocation data to serve country‑specific content",
                            "description": "In your middleware, access `request.geo` (on Vercel) which contains `country`, `region`, `city` etc. For example, if the user is from France, you might rewrite the request to `/fr` or set a cookie. Use `NextResponse.next()` and `response.cookies.set()` to store the country preference. You can also redirect based on country for compliance reasons (e.g., block certain regions). To test, you can simulate geolocation in development using request headers (if supported) or simply log the geo object. This step shows how to personalize content or enforce region‑specific rules at the edge, improving performance and user experience.",
                            "whatToSearch": "Next.js middleware geolocation country redirect example",
                            "resources": [{ "title": "Geo", "url": "https://vercel.com/docs/edge-network/headers#x-vercel-ip-country" }]
                        },
                        {
                            "title": "Add authentication protection using middleware (with NextAuth or Clerk)",
                            "description": "Using an auth library like NextAuth or Clerk, create a middleware that checks for a valid session. For NextAuth, import `withAuth` from `next-auth/middleware` and wrap your middleware. For Clerk, import `authMiddleware` and export it. Configure a `matcher` to protect routes like `/dashboard/:path*`. Test by trying to access a protected route while logged out – you should be redirected to a sign‑in page. This is the recommended way to protect entire sections of your app because it runs before the page loads, preventing any rendering of protected content for unauthorized users.",
                            "whatToSearch": "Next.js middleware auth protection NextAuth Clerk",
                            "resources": [{ "title": "Middleware", "url": "https://next-auth.js.org/configuration/nextjs#middleware" }]
                        }
                    ],
                    "resources": [{ "title": "Middleware", "url": "https://nextjs.org/docs/app/building-your-application/routing/middleware", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Request Interception",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Redirecting Requests", "Rewriting URLs", "Adding Custom Headers"],
                            "description": "Middleware runs before the request is processed by Next.js, allowing you to inspect and modify the request or response. You define a function that receives a `NextRequest` and returns a `NextResponse`. You can call `next()` to continue, `redirect()` to send the user elsewhere, or `rewrite()` to map one URL to another internally. You can also add headers to the response using `NextResponse.next()` and `response.headers.set()`. This is useful for authentication checks, setting security headers, handling internationalization (i.e., rewriting `/` to `/en` based on a cookie), or implementing A/B testing. Middleware runs on the Edge runtime, which is fast but limited. Use the `matcher` config to control which paths invoke the middleware, avoiding unnecessary executions. A common pattern is to combine middleware with a session check and redirect unauthenticated users to a login page. Mastering request interception allows you to centralize cross‑cutting concerns that would otherwise be scattered across your app.",
                            "whatToSearch": "Next.js middleware redirect rewrite example",
                            "resources": [{ "title": "Interceptor", "url": "https://nextjs.org/docs/app/building-your-application/routing/middleware#matcher", "type": "documentation" }]
                        },
                        {
                            "title": "Geolocation",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Country‑Based Content", "Regional Redirects", "Edge Geolocation"],
                            "description": "When deployed on platforms like Vercel, the `request` object in middleware includes a `geo` property with fields like `country`, `region`, `city`, and `latitude`/`longitude`. You can use this to tailor the response: redirect users to a country‑specific version of your site, add a `x-country` header for downstream use, or conditionally show/hide content based on region. For example, you might rewrite `example.com` to `example.com/fr` for visitors from France. This is done with `NextResponse.rewrite()`. The geolocation data is derived from the user's IP address and is available at the edge, so there's no latency penalty. You can also use geolocation to enforce compliance (e.g., GDPR) by redirecting to a consent page. A common pitfall is relying solely on geolocation for strict geo‑blocking, as IP data can be inaccurate; consider offering a manual override. This subtopic enables you to build globally aware applications that adapt to user location without complex client‑side logic.",
                            "whatToSearch": "Next.js Vercel geo middleware country redirect example",
                            "resources": [{ "title": "Geo", "url": "https://vercel.com/docs/edge-network/headers#x-vercel-ip-country", "type": "documentation" }]
                        },
                        {
                            "title": "Edge Runtime & Limitations",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Understanding Edge Runtime", "Working with Limitations", "Choosing Runtime"],
                            "description": "Middleware and Route Handlers can run in the Edge Runtime (by default for middleware, optional for Route Handlers). The Edge Runtime is a lightweight, V8‑based environment optimized for low latency and global distribution. However, it has limitations: you cannot use Node.js core modules (`fs`, `path`, `child_process`), and many npm packages that depend on them will not work. Environment variables are accessible but treated differently (they are inlined at build time). You also have limited CPU and memory (typically 50ms–1s execution time). Use the Edge Runtime for simple, fast operations like authentication checks, redirects, and adding headers. For heavy computation, database queries, or complex transformations, use the Node.js runtime (the default for Route Handlers and Server Components). You can explicitly set the runtime in a Route Handler with `export const runtime = 'nodejs'` or `'edge'`. Understanding these trade‑offs is crucial for designing performant and reliable applications. A common mistake is assuming the Edge Runtime supports all Node.js APIs, leading to runtime errors. This subtopic prepares you to choose the right runtime for each part of your app.",
                            "whatToSearch": "Next.js Edge runtime limitations vs Node.js",
                            "resources": [{ "title": "Edge", "url": "https://nextjs.org/docs/app/building-your-application/rendering/edge-and-nodejs-runtimes", "type": "documentation" }]
                        }
                    ]
                }
            ]
        },
        {
            "section": 6,
            "title": "Deployment & Production",
            "description": "Going live",
            "topics": [
                {
                    "title": "Vercel Deployment",
                    "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Continuous Deployment", "Git Integration", "Managing Environment Variables"],
                    "whatToSearch": "Vercel deploy Next.js app from GitHub environment variables",
                    "preparationIntro": {
                        "intro": "Vercel is the creators of Next.js and the easiest way to deploy. Connect your Git repo for continuous deployment: every push to main (or your chosen branch) triggers a build and deploy. Set environment variables in the dashboard.",
                        "points": [
                            "Connect GitHub/GitLab; Vercel detects Next.js and sets the build command.",
                            "Preview deployments for every PR; production for the main branch.",
                            "Environment variables: set in project settings; use for API keys and secrets."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Connect a GitHub repository to Vercel and deploy",
                            "description": "Push your Next.js project to a GitHub repository. Go to vercel.com, sign in with GitHub, and click \"Add New Project\". Import the repository. Vercel will automatically detect it as a Next.js project and preset the build command (`next build`) and output directory. You can optionally change the project name and set the root directory if your app is in a subfolder. Click \"Deploy\". Within minutes, your app will be live at a `.vercel.app` URL. After deployment, you'll see a dashboard with deployment logs, domain settings, and analytics. This exercise shows you how to go from code to production with zero configuration, and every subsequent `git push` to the main branch will automatically trigger a new deployment. You'll also notice that any pull request you open will generate a preview deployment – perfect for testing changes before merging.",
                            "whatToSearch": "Vercel deploy Next.js from GitHub example",
                            "resources": [{ "title": "Git", "url": "https://vercel.com/docs/deployments/git" }]
                        },
                        {
                            "title": "Configure environment variables for different environments",
                            "description": "In your Vercel project dashboard, go to Settings → Environment Variables. Add a variable like `NEXT_PUBLIC_API_URL` with the value for production. You can also add the same variable for preview and development environments separately, each with different values. Mark sensitive variables (like database passwords) as \"Secret\" so they are hidden. After adding, redeploy your project to apply the changes. In your Next.js code, access these variables via `process.env.NEXT_PUBLIC_API_URL`. This exercise teaches you how to keep secrets out of your codebase and manage environment‑specific configuration, which is critical for security and for running staging/production with different settings.",
                            "whatToSearch": "Vercel environment variables for Next.js production preview",
                            "resources": [{ "title": "Env Vars", "url": "https://vercel.com/docs/projects/environment-variables" }]
                        }
                    ],
                    "resources": [{ "title": "Vercel", "url": "https://vercel.com/docs", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Git Integration",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Continuous Deployment Workflow", "Preview Deployments", "Branch‑Based Deployment"],
                            "description": "Vercel's Git integration provides a seamless continuous deployment pipeline. After connecting your GitHub, GitLab, or Bitbucket account, Vercel automatically deploys every push to your repository. The production branch (typically `main` or `master`) gets deployed to your production domain. Any other branch – especially pull requests – receives a unique preview URL, allowing you to test changes in a live environment before merging. Vercel automatically detects the framework (Next.js) and sets the build command and output directory. You can also configure custom build steps, install dependencies, and specify environment variables per branch. This eliminates the need for manual FTP uploads or complex CI scripts. A common best practice is to use preview deployments for every PR and run integration tests against them. Understanding this integration is essential for modern development workflows where speed and reliability are paramount.",
                            "whatToSearch": "Vercel Git integration continuous deployment preview deployments",
                            "resources": [{ "title": "Git", "url": "https://vercel.com/docs/deployments/git", "type": "documentation" }]
                        },
                        {
                            "title": "Environment Variables",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Managing Secrets", "Environment‑Specific Config", "Using Vercel Dashboard"],
                            "description": "Environment variables are how you securely store configuration like API keys, database URLs, and feature flags. In Vercel, you add them through the project dashboard. You can set different values for production, preview, and development environments. For example, you might use a production Stripe key in production and a test key in preview. Variables prefixed with `NEXT_PUBLIC_` are exposed to the browser; all others are server‑only and are not included in client bundles. Mark sensitive variables as \"Secret\" to prevent them from being visible in the dashboard logs. Vercel also allows you to add environment variables via CLI or through the API. A common mistake is to commit `.env` files to the repository, which exposes secrets. Always use the platform's environment variable system and never store secrets in your codebase. This subtopic ensures you can deploy securely and manage configuration across environments with confidence.",
                            "whatToSearch": "Vercel environment variables Next.js secrets management",
                            "resources": [{ "title": "Env Vars", "url": "https://vercel.com/docs/projects/environment-variables", "type": "documentation" }]
                        }
                    ]
                },
                {
                    "title": "Self-Hosting",
                    "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Standalone Output", "Dockerizing Next.js", "Deploying on Own Servers"],
                    "whatToSearch": "Next.js self-hosting standalone Docker example",
                    "preparationIntro": {
                        "intro": "You can run Next.js on your own infrastructure. Use output: \"standalone\" in next.config to get a minimal build, then run it in Node or package it in Docker. Standalone includes only the necessary files for production.",
                        "points": [
                            "next.config: set output: \"standalone\" for a self-contained build.",
                            "Docker: use the official Next.js Docker example or build a multi-stage image.",
                            "Run with node server.js in the standalone folder."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Enable standalone output and test locally",
                            "description": "In your `next.config.js` (or `next.config.ts`), add `output: 'standalone'`. Run `next build`. After the build completes, you'll see a `.next/standalone` folder. Inside, you'll find a `server.js` file and a minimal set of dependencies (including only the necessary modules). Copy this folder to a fresh server (or your local machine) and run `node server.js`. Your Next.js app should start and be accessible. This demonstrates how to produce a self‑contained build that you can run anywhere with Node.js, without the full `node_modules` directory. This is the foundation for self‑hosting on any platform that supports Node.js.",
                            "whatToSearch": "Next.js standalone output configuration",
                            "resources": [{ "title": "Standalone", "url": "https://nextjs.org/docs/app/api-reference/next-config-js/output#automatically-copying-traced-files" }]
                        },
                        {
                            "title": "Build a Docker image using the standalone output",
                            "description": "Create a `Dockerfile` that uses a Node.js base image. Copy the `.next/standalone` folder into the image, set the working directory, and run `node server.js`. To keep the image small, use a multi‑stage build: first, build the Next.js app (with `output: 'standalone'`), then copy only the standalone folder into a slim Node image. You can also copy the `public` folder and `.next/static` if they are not already included. After building the image (`docker build -t my-next-app .`), run it (`docker run -p 3000:3000 my-next-app`). This gives you a portable containerized version of your app that you can deploy to any container runtime (Kubernetes, AWS ECS, etc.). This exercise is essential for teams that need to run Next.js in their own infrastructure, whether for compliance, cost control, or custom environment requirements.",
                            "whatToSearch": "Next.js Docker multi-stage build standalone",
                            "resources": [{ "title": "Docker", "url": "https://nextjs.org/docs/app/building-your-application/deploying#docker-image" }]
                        }
                    ],
                    "resources": [{ "title": "Docker", "url": "https://nextjs.org/docs/app/building-your-application/deploying#docker-image", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Output Standalone",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Minimal Production Builds", "Self‑Contained Deployments", "Tracing Dependencies"],
                            "description": "The `output: 'standalone'` option in `next.config.js` tells Next.js to create a minimal production build that includes only the necessary files. After running `next build`, you get a `.next/standalone` folder containing a `server.js` file and a compact `node_modules` subtree with only the packages used by your app. This drastically reduces the size of your deployment artifact (from hundreds of MB to tens of MB). You can run `node server.js` in any Node.js environment (like a VM, bare metal, or a container) without needing the original source or the full `node_modules`. This is the recommended approach for self‑hosting Next.js. However, note that static assets (like images in `public/`) and the `.next/static` folder must be copied separately – the standalone output does not include them automatically. You need to copy them manually or adjust your deployment script. Also, environment variables are read from the host at runtime, so you must set them on the server. Mastering standalone output gives you full control over where and how your Next.js app runs, ideal for enterprise or custom infrastructure scenarios.",
                            "whatToSearch": "Next.js output standalone production build tracing",
                            "resources": [{ "title": "Standalone", "url": "https://nextjs.org/docs/app/api-reference/next-config-js/output#automatically-copying-traced-files", "type": "documentation" }]
                        }
                    ]
                },
                {
                    "title": "Monitoring & Error Handling",
                    "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Error Boundaries", "Production Logging", "Error Tracking with Sentry"],
                    "whatToSearch": "Next.js error.js global-error Sentry logging production",
                    "preparationIntro": {
                        "intro": "Production apps need error boundaries (error.js, global-error.js), logging, and optional error tracking so you can detect and fix issues quickly.",
                        "points": [
                            "error.js and global-error.js: handle runtime errors and show recovery UI.",
                            "Logging: use console or a logger; aggregate in your hosting or a service.",
                            "Error tracking: Sentry or similar to capture errors and stack traces in production."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Add error boundaries with error.js and global-error.js",
                            "description": "In your `app` directory, create `app/dashboard/error.tsx` and add `\"use client\"` at the top. Export a component that receives `error` and `reset`. Display the error message and a button that calls `reset()` to retry. Then create `app/global-error.tsx` with `\"use client\"` that catches errors in the root layout. In a page or component, deliberately throw an error (e.g., `throw new Error('Test error')`) and navigate to that route. You'll see the error.js UI instead of a blank screen. This exercise shows how to prevent a single component failure from taking down the entire app and provides users with a recovery path.",
                            "whatToSearch": "Next.js error.js and global-error.js example",
                            "resources": [{ "title": "Error", "url": "https://nextjs.org/docs/app/api-reference/file-conventions/error" }]
                        },
                        {
                            "title": "Set up Sentry for error tracking in production",
                            "description": "Create a Sentry account and install the Sentry Next.js SDK (`@sentry/nextjs`). Follow the setup wizard (`npx @sentry/wizard@latest -i nextjs`), which will automatically configure your project, add the necessary files (`sentry.client.config.js`, `sentry.server.config.js`, etc.), and modify `next.config.js`. Add a sample error to a page and run the app locally. The error should appear in your Sentry dashboard. Then deploy to production and test. This gives you real‑time alerts, stack traces, and user context for every error. This step is crucial for proactively monitoring your production app and fixing bugs before they affect many users.",
                            "whatToSearch": "Sentry Next.js setup example",
                            "resources": [{ "title": "Sentry", "url": "https://docs.sentry.io/platforms/javascript/guides/nextjs/" }]
                        }
                    ],
                    "resources": [{ "title": "Error Handling", "url": "https://nextjs.org/docs/app/building-your-application/routing/error-handling", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "error.js & global-error.js",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Building Recovery UI", "Isolating Failures", "Root Layout Error Handling"],
                            "description": "`error.js` and `global-error.js` are file conventions that establish React error boundaries for specific route segments. `error.js` catches errors within its segment and its children, allowing you to show a fallback UI and provide a reset button. It must be a Client Component because it uses state and effects. For example, if a product page fails to fetch data, you can show a friendly message with a retry option without affecting the rest of the app. `global-error.js` is a special error boundary that catches errors in the root layout (which `error.js` cannot because the root layout is outside the error boundary). It replaces the entire root layout and is useful for catastrophic failures like a missing global provider. Both receive the `error` object and a `reset` function that attempts to re‑render the segment. However, note that `reset` only works for client‑side errors; for server‑side errors, the page will be re‑requested. Properly using these boundaries improves user experience and maintainability by isolating failures and giving users control to recover.",
                            "whatToSearch": "Next.js error.js and global-error.js usage",
                            "resources": [{ "title": "Error", "url": "https://nextjs.org/docs/app/api-reference/file-conventions/error", "type": "documentation" }]
                        },
                        {
                            "title": "Logging",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Structured Logging", "Aggregating Logs", "Production Monitoring"],
                            "description": "Logging is essential for understanding what happens in production. In Next.js, you can use `console.log` and `console.error` in Server Components, Route Handlers, and Server Actions – these logs appear in your hosting platform's log stream (e.g., Vercel logs). For more advanced needs, use a structured logging library like `pino` or `winston` to output JSON logs. This allows you to include request IDs, user IDs, and other context. Aggregate logs using services like Datadog, Logtail, or AWS CloudWatch to search, filter, and alert. Avoid logging sensitive information (passwords, tokens). In client components, you can log to the browser console, but for production, consider using `@sentry/browser` to capture client‑side errors. A common practice is to wrap critical actions with try/catch and log the error with a unique identifier. Logging helps you debug issues that users report and monitor application health.",
                            "whatToSearch": "Next.js production logging best practices",
                            "resources": [{ "title": "Logging", "url": "https://vercel.com/docs/observability/runtime-logs", "type": "documentation" }]
                        },
                        {
                            "title": "Error Tracking (e.g. Sentry)",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Real‑Time Error Alerts", "Stack Trace Analysis", "Source Maps"],
                            "description": "Error tracking services like Sentry go beyond logging by capturing unhandled exceptions, providing full stack traces, grouping similar errors, and offering rich context (browser, user ID, release version). Sentry has first‑class Next.js support: you install the SDK, and it automatically instruments your app to catch errors on both client and server. You can also manually capture errors using `Sentry.captureException`. It supports source maps, so you see the original source code even after minification. Set up alerts for new errors or spikes in error frequency. You can also link errors to your issue tracker. Integrating error tracking into your deployment pipeline (e.g., uploading source maps on build) ensures you can quickly fix production bugs. This subtopic teaches you to move from reactive debugging to proactive monitoring, reducing downtime and improving user satisfaction.",
                            "whatToSearch": "Sentry Next.js error tracking source maps",
                            "resources": [{ "title": "Sentry Next.js", "url": "https://docs.sentry.io/platforms/javascript/guides/nextjs/", "type": "documentation" }]
                        }
                    ]
                }
            ]
        }
    ]
};
