import { Roadmap } from '@/types/roadmap';

export const frontendRoadmap: Roadmap = {
    slug: 'frontend',
    title: 'Frontend Developer Roadmap',
    description: 'A comprehensive path to becoming a modern Frontend Developer.',
    type: 'career',
    introduction: {
        whatIs: "Frontend development is the practice of building the visual and interactive parts of a website. It's what users see and interact with directly in their browser.",
        whyNeeded: "In a digital-first world, the frontend is the 'face' of every business. It ensures websites are beautiful, accessible, and easy to use across all devices.",
        technologies: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"],
        introStatement: "Follow this step-by-step roadmap to master the craft of building modern, interactive, and high-performance web interfaces."
    },
    seo: {
        title: 'Frontend Developer Roadmap That Actually Gets You Hired | Coders.sh',
        description: 'Confused about frontend? This roadmap shows exactly what to learn, skip, and master—HTML, CSS, JavaScript, React, tools, and real skills.',
        keywords: [
            'frontend roadmap',
            'frontend roadmap get hired',
            'learn frontend development',
            'HTML CSS JavaScript roadmap',
            'frontend developer career path',
            'React roadmap',
            'frontend development tutorial',
            'web development learning path',
            'become frontend developer',
            'job-ready frontend developer',
        ],
        timeRequired: 'P15W',
        educationalLevel: 'Beginner to Advanced',
        faqs: [
            {
                question: 'What is frontend development?',
                answer: "Frontend development is the practice of building the visual and interactive parts of a website—what users see and interact with in their browser. It involves HTML for structure, CSS for styling, and JavaScript for interactivity, along with frameworks like React, Vue, or Angular."
            },
            {
                question: 'How long does the frontend roadmap take?',
                answer: "This frontend roadmap is designed as a structured 15-step path from basics to advanced topics and real-world projects (TypeScript, APIs, PWAs, performance, testing). Most learners complete it in 3–6 months with consistent practice, depending on prior experience and weekly time commitment."
            },
            {
                question: 'What will I learn in the frontend roadmap?',
                answer: "You will learn frontend fundamentals (HTML, CSS, JavaScript), browser and internet basics, DOM manipulation, Git & GitHub, package managers, build tools, deployment (Vercel, Netlify), TypeScript, modern frameworks (React/Angular/Vue), async JavaScript, APIs, authentication (JWT, OAuth), testing, performance optimization, Progressive Web Apps, and real-world projects such as portfolios and production-style apps."
            },
            {
                question: 'Should I learn everything in the frontend roadmap?',
                answer: "No—you don’t need to master every single topic. The roadmap shows the full landscape so you understand what exists and where things fit. Focus first on core fundamentals (HTML, CSS, JavaScript, Git, and one framework). Learn advanced topics like testing, performance, PWAs, or security as needed based on your job role, project requirements, and career goals. Frontend development is iterative—you’ll keep learning on the job."
            },
            {
                question: 'Do I need the HTML and CSS roadmaps before the frontend roadmap?',
                answer: "If you are completely new to web development, completing the HTML and CSS roadmaps first will give you a strong foundation. However, you can also learn HTML and CSS alongside the early stages of this frontend roadmap."
            },
            {
                question: 'What is the best way to learn frontend development?',
                answer: "The most effective way is to follow the roadmap step by step, complete all preparation tasks, and build real projects. Practice by cloning real websites, building small applications, and gradually moving to larger projects. Consistent hands-on work matters more than watching tutorials."
            },
            {
                question: 'Is frontend development hard for beginners?',
                answer: "Frontend development is beginner-friendly compared to many other tech roles, but it requires consistency. HTML and CSS are easy to start with, while JavaScript and frameworks take more time. With regular practice, beginners can become job-ready."
            },
            {
                question: 'Do I need to learn JavaScript deeply for frontend development?',
                answer: "Yes. JavaScript is the core of frontend development. While you don’t need to master everything at once, you must understand fundamentals, asynchronous behavior, and how JavaScript works in the browser to build real applications."
            },
            {
                question: 'Which frontend framework should I learn first?',
                answer: "React is the most commonly used frontend framework and a great first choice. However, Vue and Angular are also valuable. This roadmap focuses on concepts that transfer across frameworks, so switching later is easy."
            },
            {
                question: 'Is frontend development still in demand in 2026?',
                answer: "Yes. Frontend developers are still in high demand as companies continue building web apps, dashboards, SaaS products, and mobile-first experiences. Skills like performance, accessibility, and modern frameworks are especially valuable."
            },
            {
                question: 'Can I get a job after completing this frontend roadmap?',
                answer: "Yes—if you complete the roadmap properly. Hiring depends more on your projects, problem-solving ability, and understanding of fundamentals than on certificates. A strong portfolio built during this roadmap significantly improves your chances."
            },
            {
                question: 'Do I need a computer science degree to become a frontend developer?',
                answer: "No. Many frontend developers are self-taught. What matters is your ability to build real interfaces, understand JavaScript, work with APIs, and collaborate using tools like Git."
            },
            {
                question: 'What projects should I build as a frontend developer?',
                answer: "You should build layout clones, interactive UI components, API-based apps, dashboards, authentication flows, and a personal portfolio. Real-world, problem-solving projects are more valuable than tutorial clones."
            },
            {
                question: 'Should I learn backend along with frontend?',
                answer: "It’s not mandatory, but basic backend knowledge (APIs, databases, authentication) is highly beneficial. Many frontend roles expect you to work closely with APIs and understand how data flows."
            },
            {
                question: 'Is this roadmap suitable for working professionals or students?',
                answer: "Yes. This roadmap is flexible and can be followed part-time or full-time. Working professionals can focus on essentials, while students can go deeper into advanced topics and projects."
            },
            {
                question: 'What should I avoid while learning frontend development?',
                answer: "Avoid jumping between frameworks too quickly, watching tutorials without practicing, and skipping fundamentals. Focus on building, breaking, and fixing things instead."
            }
        ]
    },
    sections: [
        // =========================================================================
        // STEP 1: WELCOME & CORE CONCEPTS
        // =========================================================================
        {
            "section": 1,
            "title": "Welcome to Frontend Development",
            "description": "Understanding your role and the landscape",
            "topics": [
                {
                    "title": "What is Frontend?",
                    "description": "Frontend development is the practice of building the visual and interactive layers of websites—everything users see and interact with in the browser. You use HTML to create the structure (headings, paragraphs, buttons), CSS to control the look and feel (colors, layouts, animations), and JavaScript to add behavior (form validation, API calls, dynamic content). Unlike backend code that runs on a server, frontend code executes in the user's browser. Your job is to turn static designs from tools like Figma into fully functional interfaces, connect those interfaces to backend services via APIs, and ensure the experience is fast, accessible, and works across different devices. Frontend developers bridge design and engineering: you collaborate with designers on layouts and with backend teams on data flow. Understanding this role—what you build, who you work with, and where your code runs—sets the foundation for everything you'll learn in this roadmap.",
                    "preparationIntro": {
                        "intro": "Frontend development is the craft of building what users see and interact with in the browser. You turn designs into working interfaces using HTML (structure), CSS (styling), and JavaScript (behavior). It is client-side—the code runs in the user's browser.",
                        "points": [
                            "Frontend = HTML + CSS + JavaScript in the browser.",
                            "You are the bridge between design (Figma, mockups) and backend (APIs, databases).",
                            "Know the difference: frontend (client) vs backend (server) vs full-stack (both)."
                        ]
                    },
                    "whatToSearch": "what is frontend development and what does a frontend developer actually do",
                    "resources": []
                },
                {
                    "title": "How is Frontend Useful?",
                    "description": "The frontend is the face of every digital product—it shapes how users experience your app. A well‑crafted frontend drives conversions, reduces bounce rates, and builds trust. If a site is slow, confusing, or broken, users leave and may never return. Companies invest heavily in frontend because it directly affects revenue, customer satisfaction, and brand perception. Beyond aesthetics, frontend development includes critical responsibilities like accessibility (ensuring people with disabilities can use your site) and performance (fast load times, smooth interactions). As a frontend developer, you bridge design and backend: you take high‑fidelity mockups from designers and turn them into working code, and you consume data from backend APIs to display dynamic content. Whether you're building a personal portfolio, an e‑commerce store, or a complex SaaS dashboard, the frontend is where the product meets the user. Your work has a direct impact on whether people find value in what you build.",
                    "preparationIntro": {
                        "intro": "The frontend is the face of every product. Good UX drives conversions, reduces bounce rates, and builds trust. You are not just coding—you shape how people experience the web. Accessibility ensures everyone can use your site; performance keeps users engaged.",
                        "points": [
                            "Frontend affects conversions, bounce rates, and user trust.",
                            "Accessibility and performance are part of your responsibility.",
                            "You bridge design (Figma, prototypes) and backend APIs."
                        ]
                    },
                    "whatToSearch": "how frontend development impacts business and user experience",
                    "resources": [
                        {
                            "title": "The Importance of Frontend",
                            "url": "https://web.dev/learn/design/introduction/",
                            "type": "article"
                        }
                    ]
                },
                {
                    "title": "The Modern Tech Stack",
                    "description": "The modern frontend stack rests on three core technologies: HTML for structure, CSS for styling, and JavaScript for behavior. These are your foundational tools—you'll use them in every project. On top of that, the ecosystem includes frameworks like React, Vue, and Angular that let you build complex user interfaces with reusable components and efficient state management. Build tools like Vite and Webpack bundle your code, transpile modern JavaScript for older browsers, and provide hot reload during development. Package managers such as npm and pnpm handle third‑party libraries and dependencies. For styling, many developers adopt utility‑first frameworks like Tailwind CSS or preprocessors like Sass to write more maintainable CSS. Understanding this stack gives you a clear roadmap: start with HTML, CSS, and JavaScript until you're comfortable, then layer on frameworks and tooling. Most job postings expect familiarity with this ecosystem, so this section outlines what you'll master as you progress through this roadmap.",
                    "preparationIntro": {
                        "intro": "The modern frontend stack has three pillars: HTML (structure), CSS (styling), and JavaScript (behavior). On top of that, frameworks like React, build tools like Vite, and CSS tools like Tailwind speed up development.",
                        "points": [
                            "HTML: structure and semantics.",
                            "CSS: layout, styling, responsiveness.",
                            "JavaScript: interactivity and logic.",
                            "Frameworks: React, Vue, or Angular for component-based UIs.",
                            "Build tools: Vite, Webpack for bundling and dev servers."
                        ]
                    },
                    "whatToSearch": "modern frontend tech stack html css javascript react tools 2025",
                    "resources": [
                        {
                            "title": "Front-End Checklist",
                            "url": "https://frontendchecklist.io/",
                            "type": "documentation"
                        }
                    ]
                }
            ]
        },
        // =========================================================================
        // PHASE 1: THE FOUNDATIONAL TOOLS (Steps 2-5)
        // =========================================================================
        {
            "section": 2,
            "title": "Internet Basics & HTML5",
            "description": "How the web works and environment setup",
            "topics": [
                {
                    "title": "The Web Ecosystem",
                    "description": "Before writing any code, you need to understand the environment where your frontend work will live. This topic covers two essential areas: setting up your development workspace (VS Code, extensions, browsers) and understanding how the web actually works under the hood. You'll learn what happens when you type a URL into the browser: DNS resolution, HTTP requests, and how the browser renders the page. By the end, you'll have a solid mental model of the web stack and a fully configured environment ready for building real projects.",
                    "preparationIntro": {
                        "intro": "Before writing code, understand how the web works: your browser requests a URL, DNS resolves the domain to an IP, HTTP fetches the page, and the browser parses and renders it. A solid dev environment (VS Code, extensions, multiple browsers) is essential.",
                        "points": [
                            "Set up VS Code with useful extensions (Live Server, Prettier, ESLint).",
                            "Understand DNS: domain names resolve to IP addresses.",
                            "HTTP/HTTPS: the protocol that carries requests and responses.",
                            "Browsers use rendering engines (Blink, Gecko) to turn HTML/CSS/JS into pixels."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Set up VS Code and create your first HTML page",
                            "description": "Install Visual Studio Code from code.visualstudio.com. Open VS Code and install the Live Server extension (search for 'Live Server' in the Extensions panel). Create a new folder called `web-dev` on your computer and open it in VS Code. Inside, create a file named `index.html`. Type a basic HTML skeleton (you can use `!` + Tab in VS Code to generate it). Add a heading `<h1>Hello, world!</h1>` and a paragraph `<p>My first web page</p>`. Right‑click the file in VS Code and select 'Open with Live Server'. Your browser will open with the page. Make a change to the paragraph, save it, and watch the browser refresh automatically. After this, you'll have a fully functional development environment and understand the live‑preview workflow.",
                            "whatToSearch": "vs code live server setup first html page",
                            "resources": [
                                {
                                    "title": "Setup Guide",
                                    "url": "https://code.visualstudio.com/docs/setup/setup-overview",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Trace a DNS lookup for a real website",
                            "description": "Open your terminal (Command Prompt on Windows, Terminal on macOS/Linux). Run the command `nslookup example.com` to see the IP address that your computer resolves. Then, open your browser’s DevTools (F12) and go to the Network tab. Visit any website and look at the first request; you'll see a 'DNS Resolution' time in the timing breakdown. Now, simulate a DNS problem by editing your computer's hosts file (on Windows: `C:\\Windows\\System32\\drivers\\etc\\hosts`, on macOS/Linux: `/etc/hosts`) and adding a line `127.0.0.1 example.com`. Save the file (you may need admin rights), then try to visit example.com—it will redirect to your local machine. Remove the line when done. This exercise shows you how DNS maps names to IPs and how misconfigurations break sites. After this, you'll be able to debug basic DNS issues and understand what happens behind the URL.",
                            "whatToSearch": "how to check dns lookup using nslookup and hosts file",
                            "resources": []
                        },
                        {
                            "title": "Inspect HTTP requests and responses using DevTools",
                            "description": "Open your browser's DevTools and go to the Network tab. Visit any website and observe the list of requests. Click on the first request (usually the main HTML document). In the Headers section, note the Request Method (GET), Status Code (200), and Response Headers (like `Content-Type`). Scroll down to the Response section to see the raw HTML returned. Now, use the Console tab to run a simple `fetch` request: type `fetch('https://jsonplaceholder.typicode.com/posts/1').then(res => console.log(res.status))`. You'll see the status code logged. This hands‑on task teaches you to read the network traffic, understand what browsers send and receive, and prepare you for debugging APIs later. By the end, you'll be comfortable inspecting any web request and understanding its components.",
                            "whatToSearch": "how to inspect http requests chrome devtools network tab",
                            "resources": []
                        },
                        {
                            "title": "Analyze browser rendering with the Performance tab",
                            "description": "Open DevTools and go to the Performance tab. Click the record button (circle), then refresh a page like `example.com`. Wait a few seconds and stop recording. You'll see a flame chart showing events: HTML parsing, style recalculation, layout, painting, and JavaScript execution. Hover over each block to see how long it took. Now, create a simple HTML page with a large amount of content (e.g., 1000 paragraphs). Record its load and compare the rendering time. This practical activity helps you understand what browsers do to turn code into pixels and gives you a foundation for performance optimization. After this, you'll be able to use the Performance tab to identify bottlenecks and understand the browser rendering pipeline.",
                            "whatToSearch": "chrome devtools performance tab rendering pipeline tutorial",
                            "resources": []
                        }
                    ],
                    "whatToSearch": "how the web works dns http browser rendering for frontend developers",
                    "resources": [
                        {
                            "title": "How does the Internet work?",
                            "url": "https://developer.mozilla.org/en-US/docs/Learn/Common_questions/Web_mechanics/How_does_the_Internet_work",
                            "type": "article"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Environment Setup",
                            "description": "Your development environment is the toolkit where you'll spend most of your time. Start with VS Code, a free and powerful code editor. Install the Live Server extension so you can preview HTML files with automatic reload as you save. Add Prettier to format your code consistently, and ESLint to catch JavaScript errors early. Install multiple browsers—Chrome, Firefox, and Edge—to test that your sites work for everyone. Use the built‑in terminal to run commands like `npm` or `git`. Organize your projects in clear folders (e.g., `projects/`). A well‑configured environment reduces friction, so you can focus on learning instead of fighting tools. By the end of this setup, you'll have a professional workspace that will serve you throughout this roadmap and beyond.",
                            "whatToSearch": "vs code setup with live server prettier eslint for frontend",
                            "resources": [
                                {
                                    "title": "Setup Guide",
                                    "url": "https://code.visualstudio.com/docs/setup/setup-overview",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "DNS & Domain Names",
                            "description": "DNS (Domain Name System) is the phonebook of the internet. When you type `example.com` into your browser, a DNS resolver finds the corresponding IP address (like `93.184.216.34`) so your computer can connect to the server. This happens through a series of lookups: your browser checks its cache, then your OS cache, then your router, and finally a DNS server. As a frontend developer, you rarely configure DNS directly, but you'll encounter it when deploying sites (e.g., pointing a custom domain to Vercel) or debugging why a site isn't loading. Understanding DNS helps you set up custom domains, debug SSL certificate issues, and work with CDNs. You'll also see DNS prefetching hints (`<link rel=\"dns-prefetch\">`) in performance optimization. After studying this, you'll be able to explain what happens behind the scenes when you enter a URL and how to troubleshoot common DNS problems.",
                            "whatToSearch": "how dns resolution works a record cname frontend developer",
                            "resources": [
                                {
                                    "title": "DNS",
                                    "url": "https://www.cloudflare.com/learning/dns/what-is-dns/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "HTTP/HTTPS",
                            "description": "HTTP (Hypertext Transfer Protocol) is the language browsers and servers use to talk. Each request includes a method (GET, POST, etc.), a URL, headers (like `Content-Type`), and sometimes a body. The server replies with a status code (200 for success, 404 for not found, 500 for server error), headers, and a body (HTML, JSON, etc.). HTTPS adds TLS encryption, so data can't be intercepted. As a frontend developer, you'll use `fetch()` or `axios` to make HTTP requests from JavaScript. You'll also handle responses, check status codes, and manage errors. Understanding headers like `Cache-Control` and `CORS` is crucial for performance and security. After this subtopic, you should be able to read network logs, debug API failures using status codes, and understand the request‑response cycle that powers every web app.",
                            "whatToSearch": "http https methods headers status codes for frontend",
                            "resources": [
                                {
                                    "title": "HTTP",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Browsers & Engines",
                            "description": "Browsers use rendering engines to turn your code into pixels. Chrome and Edge use Blink, Firefox uses Gecko, Safari uses WebKit. The engine parses HTML into a DOM tree, parses CSS into style rules, combines them to compute styles, runs JavaScript, and finally paints the screen. This pipeline affects performance—for example, frequent layout recalculations (reflows) can slow your site. DevTools help you inspect the DOM, trace style changes, and profile JavaScript execution. You'll also need to know which features work in which browsers (caniuse.com is your friend). Understanding this process helps you debug visual bugs, optimize for Core Web Vitals, and write code that runs smoothly. After this, you'll be able to explain how a browser renders a page and use DevTools to analyze rendering performance.",
                            "whatToSearch": "how browsers render web pages blink gecko webkit pipeline",
                            "resources": [
                                {
                                    "title": "Browsers",
                                    "url": "https://www.html5rocks.com/en/tutorials/internals/howbrowserswork/",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "HTML Fundamentals",
                    "description": "HTML is the skeleton of every web page. This topic teaches you to build that skeleton using headings, paragraphs, links, semantic tags, forms, and accessibility best practices. You'll start with basic structure and gradually add more complex elements, learning why semantic HTML matters for SEO and screen readers. By the end, you'll be able to create a complete, accessible webpage that serves as a solid foundation for styling with CSS and adding behavior with JavaScript.",
                    "preparationIntro": {
                        "intro": "HTML is the skeleton of every web page. Start with headings and paragraphs to structure content, add links to connect pages, then use semantic elements, forms, and accessibility best practices.",
                        "points": [
                            "Headings: <h1> to <h6>—one <h1> per page, logical hierarchy.",
                            "Paragraphs: <p> for text blocks; <strong>, <em> for emphasis.",
                            "Links: <a href> for internal, external, and same-page navigation."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create a page with headings and paragraphs",
                            "description": "Open your project folder in VS Code and create a new file `headings.html`. Write an article about a topic you know well (e.g., a recipe, a book review, or a hobby). Start with a single `<h1>` as the title. Use `<h2>` for main sections, `<h3>` for subsections, and `<p>` for text. Use `<strong>` for key terms and `<em>` for subtle emphasis. Save the file and open it with Live Server. Verify the heading hierarchy in DevTools by using the Accessibility pane (Elements tab → Accessibility) to see the heading structure. After this, you'll be able to build a well‑structured document that is both user‑friendly and SEO‑friendly.",
                            "whatToSearch": "html headings h1 h2 paragraphs example tutorial",
                            "resources": [
                                {
                                    "title": "Headings",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/Heading_Elements",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Build a multi‑page navigation with links",
                            "description": "Create two more HTML files: `about.html` and `contact.html`. In your main `headings.html` (rename it to `index.html`), add a `<nav>` element containing links to all three pages using relative paths (e.g., `index.html`, `about.html`). In each page, add a link back to the home page. Also, add an external link that opens in a new tab with `target=\"_blank\"` and `rel=\"noopener noreferrer\"`. Finally, add a same‑page link at the top of `index.html` that jumps to a `#contact` section at the bottom. Test all links in your browser. This exercise gives you practical experience with internal, external, and same‑page navigation, which is essential for any multi‑page website.",
                            "whatToSearch": "html internal external links navigation tutorial",
                            "resources": [
                                {
                                    "title": "Creating hyperlinks",
                                    "url": "https://developer.mozilla.org/en-US/docs/Learn/HTML/Introduction_to_HTML/Creating_hyperlinks",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Convert a div‑based page to semantic HTML",
                            "description": "Create a file `non-semantic.html` with a `<div>` for header, another `<div>` for navigation, a `<div>` for main content, and a `<div>` for footer. Copy your existing content from `index.html` into these divs. Then, create a new file `semantic.html` and replace each div with the appropriate semantic element: `<header>`, `<nav>`, `<main>`, `<footer>`, and within `<main>` use `<article>` or `<section>` as needed. Compare both files in the browser and in DevTools (Elements tab). Notice that the semantic version provides a better accessibility tree and clearer structure. This hands‑on conversion teaches you why semantic HTML matters and how to apply it correctly.",
                            "whatToSearch": "semantic html vs div soup example tutorial",
                            "resources": [
                                {
                                    "title": "Semantics",
                                    "url": "https://developer.mozilla.org/en-US/docs/Glossary/Semantics",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Create a validated form with labels and basic validation",
                            "description": "In your `contact.html` file, build a contact form. Use `<form>` with method=\"post\" (or get). Add fields for name (text), email (email), and a message (textarea). For each input, include a `<label>` with `for` attribute matching the input's `id`. Add the `required` attribute to name and email, and `type=\"email\"` to the email field. Add a submit button. Test the form by trying to submit empty fields—you should see browser validation messages. Use DevTools to inspect the form and see how the validation works. After this, you'll be able to create accessible, validated forms that collect user input correctly.",
                            "whatToSearch": "html form label input validation required pattern",
                            "resources": [
                                {
                                    "title": "Forms",
                                    "url": "https://developer.mozilla.org/en-US/docs/Learn/Forms",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Test accessibility with keyboard navigation and a screen reader",
                            "description": "Open your `index.html` (the semantic version) in your browser. Without using the mouse, press Tab to move through all interactive elements (links, form fields). Ensure you can see a visible focus ring. Now, use your operating system's screen reader: on macOS, press Cmd+F5 to start VoiceOver; on Windows, use Narrator (Win+Ctrl+Enter) or install NVDA. Navigate your page using the screen reader's commands (e.g., VoiceOver uses Ctrl+Option+arrow keys). Listen to how headings, links, and form labels are announced. Fix any issues you discover (e.g., add missing `alt` text to images, improve heading hierarchy). This practical test ensures your site is accessible to people who rely on assistive technology.",
                            "whatToSearch": "test website accessibility keyboard screen reader",
                            "resources": [
                                {
                                    "title": "Accessibility",
                                    "url": "https://web.dev/learn/accessibility/",
                                    "type": "course"
                                }
                            ]
                        }
                    ],
                    "whatToSearch": "html fundamentals headings paragraphs links forms accessibility",
                    "resources": [
                        {
                            "title": "HTML",
                            "url": "https://developer.mozilla.org/en-US/docs/Web/HTML",
                            "type": "documentation"
                        }
                    ],
                    "prerequisites": [
                        {
                            "title": "HTML",
                            "roadmapSlug": "html"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Headings & Paragraphs",
                            "description": "Headings (`<h1>` to `<h6>`) create a document outline. You must have exactly one `<h1>` per page—it's the main title. Then use `<h2>` for major sections, `<h3>` for subsections, and so on. Never skip levels (e.g., go from `<h2>` to `<h4>`); this breaks the outline for screen readers and harms SEO. Paragraphs (`<p>`) wrap blocks of text. Use `<strong>` to indicate strong importance (screen readers emphasize it) and `<em>` for stress emphasis. Avoid using these tags purely for styling; use CSS instead. By structuring your content with proper headings, you make it easier for everyone to navigate and for search engines to understand your page. After this, you'll be able to build a well‑structured document from the ground up.",
                            "whatToSearch": "html headings hierarchy h1 to h6 example",
                            "resources": [
                                {
                                    "title": "Headings",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/Heading_Elements",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Links & Navigation",
                            "description": "The `<a>` element is the cornerstone of the web. Internal links use relative paths (e.g., `about.html`) to connect pages within your site. External links use absolute URLs; always add `rel=\"noopener noreferrer\"` with `target=\"_blank\"` to prevent security risks. Same‑page links use an `href=\"#section-id\"` paired with an `id` on the target element. The link text must describe the destination—never use \"click here\" because screen reader users navigate by links. Wrap a set of navigation links in `<nav>` to give them semantic meaning. Understanding relative vs. absolute paths is essential for multi‑page websites. After this, you'll be able to build intuitive navigation that improves user experience and accessibility.",
                            "whatToSearch": "html anchor link internal external same page best practices",
                            "resources": [
                                {
                                    "title": "Creating hyperlinks",
                                    "url": "https://developer.mozilla.org/en-US/docs/Learn/HTML/Introduction_to_HTML/Creating_hyperlinks",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Semantic HTML",
                            "description": "Semantic HTML uses elements that describe their content, not just their appearance. `<header>` contains introductory content or navigation; `<nav>` holds primary navigation links; `<main>` wraps the main content unique to the page; `<article>` represents a self‑contained composition (like a blog post); `<section>` groups related content, usually with a heading; `<footer>` contains metadata or copyright. Avoid the dreaded \"div soup\"—use semantic elements to give structure to screen readers and search engines. Semantic markup also makes your CSS and JavaScript easier to target. When in doubt, reach for `<section>` with a heading. After learning this, you'll write HTML that is both human‑friendly and machine‑readable, which is the foundation of accessible and maintainable sites.",
                            "whatToSearch": "semantic html elements header nav main article section",
                            "resources": [
                                {
                                    "title": "Semantics",
                                    "url": "https://developer.mozilla.org/en-US/docs/Glossary/Semantics",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Forms & Validations",
                            "description": "Forms are how users send data to your site. Every form needs a `<form>` tag, and every input should have a `<label>` with the `for` attribute matching the input's `id`. This makes the label clickable and ensures screen readers announce it correctly. Use the appropriate `type` (`email`, `number`, `tel`, etc.) for better mobile keyboards and built‑in validation. The `required` attribute prevents submission until the field is filled, and `pattern` lets you define custom regex validation. Always validate on the server too—client‑side validation is only for user convenience and can be bypassed. Form data is sent via GET (appears in URL) or POST (in request body). After this, you'll be able to create accessible, validated forms for login, signup, search, and more.",
                            "whatToSearch": "html form label input validation required pattern",
                            "resources": [
                                {
                                    "title": "Forms",
                                    "url": "https://developer.mozilla.org/en-US/docs/Learn/Forms",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Accessibility (a11y)",
                            "description": "Accessibility (a11y) means your site works for everyone, including people using screen readers, keyboard navigation, or those with cognitive impairments. Start with semantic HTML—it gives you a lot of accessibility for free. Add `alt` text to images, ensure sufficient color contrast (use a contrast checker), and provide a logical tab order. Use ARIA (Accessible Rich Internet Applications) roles and attributes only when native HTML isn't enough—for example, for custom widgets. Test your site by navigating with only the keyboard (Tab, Enter, Space) and using a screen reader (VoiceOver on Mac, NVDA on Windows). Accessibility is not optional; it's often a legal requirement and it improves the experience for all users. After this, you'll be equipped to build inclusive web experiences.",
                            "whatToSearch": "web accessibility wcag keyboard navigation screen reader",
                            "resources": [
                                {
                                    "title": "Accessibility",
                                    "url": "https://web.dev/learn/accessibility/",
                                    "type": "course"
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            "section": 3,
            "title": "CSS & Modern Layouts",
            "description": "Styling and structuring with modern CSS",
            "topics": [
                {
                    "title": "CSS Basics",
                    "description": "CSS turns your HTML structure into a visually polished interface. This topic covers the fundamentals: using classes and IDs to target elements, styling colors and typography, and controlling element positioning. You'll learn why classes are preferred for reusable styles, how to create a consistent visual language with colors and fonts, and how to position elements precisely on the page. By the end, you'll be able to style a complete webpage with confidence.",
                    "preparationIntro": {
                        "intro": "CSS controls how HTML looks. Use classes (.class) for reusable styles and IDs (#id) sparingly for unique elements. Styling covers colors, typography, and backgrounds. Positioning places elements with static, relative, absolute, fixed, or sticky.",
                        "points": [
                            "Classes: reusable, multiple per element—primary way to target styles.",
                            "IDs: unique, use for anchors and JS—avoid for styling.",
                            "Styling: color, font, background, border.",
                            "Positioning: relative, absolute, fixed, sticky."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Style a page using classes and observe specificity",
                            "description": "Create an `index.html` file with several `<div>` elements, each having a `class=\"box\"`. Write CSS that selects `.box` and gives it a border, padding, and margin. Then add a second class `highlight` to one of the boxes, and write CSS for `.highlight` that changes its background color. In your browser, use DevTools to inspect the box that has both classes and see how the styles cascade (the second class overrides where properties conflict). Next, add an ID to another element and style it with `#special`. Notice in DevTools how the ID selector has higher specificity than the class, making it harder to override. This exercise teaches you the power of classes for reusable, maintainable CSS and the pitfalls of using IDs for styling.",
                            "whatToSearch": "css class vs id specificity example tutorial",
                            "resources": [
                                {
                                    "title": "Selectors",
                                    "url": "https://developer.mozilla.org/en-US/docs/Learn/CSS/Building_blocks/Selectors",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Create a typography and color system for a page",
                            "description": "Create a new HTML page with headings, paragraphs, and a button. In a separate `styles.css` file, define a set of CSS custom properties (variables) in `:root` for colors (`--primary-color`, `--secondary-color`, `--text-color`) and font sizes (`--font-size-base`, `--font-size-large`). Apply these variables to your elements: set `font-family` to a system font stack, `color` to `--text-color`, and use `rem` units for font sizes. For the button, use `background-color: var(--primary-color)`, `border-radius`, and padding. Open the page in DevTools and experiment with changing the variable values to see how the whole page updates. This practical exercise shows you how to create a scalable, consistent design system using modern CSS techniques.",
                            "whatToSearch": "css custom properties variables rem typography tutorial",
                            "resources": [
                                {
                                    "title": "CSS Values",
                                    "url": "https://developer.mozilla.org/en-US/docs/Learn/CSS/Building_blocks/Values_and_units",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Build a sticky header with positioning",
                            "description": "Create a page with a header, a tall content section (enough to scroll), and a footer. Write CSS to make the header stick to the top using `position: sticky; top: 0;`. Then, add a tooltip that appears when hovering over a button: make the button `position: relative`, and the tooltip `position: absolute` with `top: 100%; left: 0;`. Next, add a floating contact button that stays fixed to the bottom‑right corner using `position: fixed; bottom: 20px; right: 20px;`. Test each behavior in the browser, and use DevTools to see how the elements are removed from the normal flow (or not). This hands‑on task gives you practical experience with each positioning value and teaches you when to use each one.",
                            "whatToSearch": "css sticky header fixed button absolute tooltip example",
                            "resources": [
                                {
                                    "title": "Positioning",
                                    "url": "https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Positioning",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Style a card component with borders and backgrounds",
                            "description": "Create a card component (a `<div>` with an image, title, description, and button). Use CSS to add a light gray background, a subtle border with `border-radius: 12px`, and a box shadow for depth. Set the image to `max-width: 100%` and `border-radius` to match the card's corners. For typography, use `font-family` and `line-height` to make the text readable. Use `padding` inside the card and `margin` between cards. Then, create a second card and give it a different background color on hover. This practical exercise combines styling properties (color, background, border, box-shadow) and teaches you how to build reusable UI components.",
                            "whatToSearch": "css card component styling border radius box shadow",
                            "resources": []
                        }
                    ],
                    "whatToSearch": "css basics classes ids styling positioning tutorial",
                    "resources": [
                        {
                            "title": "CSS",
                            "url": "https://developer.mozilla.org/en-US/docs/Web/CSS",
                            "type": "documentation"
                        }
                    ],
                    "prerequisites": [
                        {
                            "title": "CSS",
                            "roadmapSlug": "css"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Classes",
                            "description": "Classes (.class) are the primary way to apply reusable styles. An element can have multiple classes; use them to compose styles. Prefer classes over IDs for styling—they have lower specificity and are easier to override. Use meaningful, semantic names (e.g. .btn-primary, .card-title). Avoid overly specific selectors; keep specificity low for maintainability. Classes let you share styles across components and keep your CSS DRY. Frameworks like Tailwind use utility classes; understanding how classes work is essential for any CSS approach.",
                            "whatToSearch": "CSS class selector reusable styles best practices",
                            "resources": [
                                {
                                    "title": "Selectors",
                                    "url": "https://developer.mozilla.org/en-US/docs/Learn/CSS/Building_blocks/Selectors",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "IDs",
                            "description": "IDs (#id) target a single, unique element per page. Use them for anchor links (href=\"#section-id\") and when JavaScript needs to reference a specific element. Avoid using IDs for styling—they have high specificity (higher than classes) and cannot be reused, which leads to duplicated CSS and hard-to-override rules. If you need a hook for JS, an ID is fine; pair it with a class for styling. One ID per page is the rule; duplicate IDs are invalid HTML.",
                            "whatToSearch": "CSS ID selector when to use avoid styling",
                            "resources": [
                                {
                                    "title": "ID selector",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/ID_selectors",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Styling",
                            "description": "Styling covers the visual properties that make your page look polished. Use color and background-color for colors; font-family, font-size, font-weight, and line-height for typography. Borders use border, border-radius. Spacing comes from padding and margin. Prefer rem or em for font sizes and spacing so your design scales with user preferences. Use CSS variables for themes. DevTools lets you inspect and tweak styles live. Good styling is consistent—define a small set of colors and type scale and reuse them.",
                            "whatToSearch": "CSS color font typography background border styling",
                            "resources": [
                                {
                                    "title": "Values and units",
                                    "url": "https://developer.mozilla.org/en-US/docs/Learn/CSS/Building_blocks/Values_and_units",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Positioning",
                            "description": "Positioning controls where elements sit. static is the default; elements flow in the document. relative keeps the element in flow but offsets it with top, right, bottom, left. absolute removes the element from flow and positions it relative to the nearest positioned ancestor. fixed positions relative to the viewport (stays on scroll). sticky blends relative and fixed—stays in flow until a threshold, then sticks. Use positioning for overlays, tooltips, sticky headers, and custom placements. Understand stacking context (z-index) when elements overlap.",
                            "whatToSearch": "CSS position absolute relative fixed sticky",
                            "resources": [
                                {
                                    "title": "Positioning",
                                    "url": "https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Positioning",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Modern Layouts",
                    "description": "Modern CSS gives you two powerful tools for layout: Flexbox and CSS Grid. Flexbox is perfect for one‑dimensional layouts—aligning items in a row or column, distributing space, and centering content. CSS Grid handles two‑dimensional layouts, letting you define rows and columns simultaneously. Together, they replace old techniques like floats and positioning hacks. This topic will teach you to build responsive, flexible layouts for any project, from simple card grids to complex page structures.",
                    "preparationIntro": {
                        "intro": "Flexbox handles one-dimensional layouts (rows or columns). CSS Grid handles two-dimensional layouts (rows and columns). Both replace floats and hacks. Learn when to use each.",
                        "points": [
                            "Flexbox: justify-content, align-items, flex-grow, flex-shrink.",
                            "CSS Grid: grid-template-columns, grid-gap, grid-area.",
                            "Use Flexbox for components, Grid for page layout."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Build a responsive navigation bar using Flexbox",
                            "description": "Create a `<nav>` element with a logo and three links. Apply `display: flex` to the nav, then use `justify-content: space-between` to push the logo left and the links right. Use `align-items: center` to vertically center them. Add a media query that, at a breakpoint of 768px, changes the flex direction to `column` and centers the items. Test it by resizing your browser window. This exercise gives you hands‑on experience with the core Flexbox properties and responsive design.",
                            "whatToSearch": "flexbox navigation bar responsive example",
                            "resources": [
                                {
                                    "title": "Flexbox Froggy",
                                    "url": "https://flexboxfroggy.com/",
                                    "type": "course"
                                }
                            ]
                        },
                        {
                            "title": "Create a photo gallery using CSS Grid",
                            "description": "Build a grid container with `display: grid`. Define `grid-template-columns: repeat(auto-fit, minmax(200px, 1fr))` to create a responsive gallery that adapts to the screen size. Add several `<div>` items (or images) with a fixed height and background color. Use `gap: 1rem` to create spacing between items. Experiment with `grid-template-areas` to manually place a featured item that spans two columns. This practical task teaches you Grid’s powerful sizing functions and how to create flexible, responsive layouts without media queries.",
                            "whatToSearch": "css grid responsive gallery auto-fit minmax",
                            "resources": [
                                {
                                    "title": "Grid Garden",
                                    "url": "https://cssgridgarden.com/",
                                    "type": "course"
                                }
                            ]
                        }
                    ],
                    "whatToSearch": "flexbox vs css grid modern layout techniques",
                    "resources": [
                        {
                            "title": "Layouts",
                            "url": "https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Flexbox",
                            "description": "Flexbox layouts items in a row or column with flexible sizing. The container uses display: flex; children become flex items. justify-content aligns along the main axis (row: horizontal); align-items aligns along the cross axis (column: horizontal). flex-grow and flex-shrink control how items share space. gap adds space between items. Flexbox excels at nav bars, card rows, and centering content. It is one-dimensional—you choose row or column. For complex grids, use CSS Grid. Flexbox is supported everywhere and is the go-to for component-level layout.",
                            "whatToSearch": "Flexbox display flex justify-content align-items",
                            "resources": [
                                {
                                    "title": "Flexbox Froggy",
                                    "url": "https://flexboxfroggy.com/",
                                    "type": "course"
                                }
                            ]
                        },
                        {
                            "title": "CSS Grid",
                            "description": "CSS Grid creates two-dimensional layouts with rows and columns. Define grid-template-columns and grid-template-rows (or use repeat, fr, auto). Place items with grid-column, grid-row, or grid-area. gap adds space between cells. Grid is ideal for page layouts (header, main, sidebar, footer) and any structure that is both rows and columns. It works alongside Flexbox: use Grid for the page structure and Flexbox for the contents of each grid area. Grid has excellent browser support and simplifies layouts that used to require floats and hacks.",
                            "whatToSearch": "CSS Grid template columns rows fr gap layout",
                            "resources": [
                                {
                                    "title": "Grid Garden",
                                    "url": "https://cssgridgarden.com/",
                                    "type": "course"
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            "section": 4,
            "title": "JavaScript Fundamentals",
            "description": "Adding life to static pages",
            "topics": [
                {
                    "title": "JavaScript Core Syntax",
                    "description": "JavaScript is the programming language that makes web pages interactive. This topic covers the essential building blocks: variables, data types, functions, arrays, objects, control flow, and scope. You'll learn not only the syntax but also how these concepts are used in real frontend development—from manipulating the DOM to building components in frameworks like React. Mastering these fundamentals is the single most important step before moving to modern tools and libraries.",
                    "preparationIntro": {
                        "intro": "JavaScript adds interactivity to web pages. Variables (let, const) store data; functions encapsulate logic. Understand scope and closures. JS drives the frontend: DOM, events, APIs. The same fundamentals power React, Vue, and other frameworks.",
                        "points": [
                            "Variables: let (reassignable), const (immutable binding).",
                            "Functions: declarations, expressions, arrow functions.",
                            "Scope: block scope, closures, lexical environment.",
                            "Frontend: what JS does in the browser; how it underpins React and other frameworks."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Declare variables with let and const and explore types in the console",
                            "description": "Open your browser's DevTools console (F12 > Console). Declare a variable using `let name = 'Alex';` and another using `const birthYear = 1995;`. Try reassigning `name` (it works) and `birthYear` (it fails with an error). Now, log the types: `typeof name`, `typeof birthYear`. Create a string, number, boolean, null, and undefined, and inspect their types. Use template literals to combine them: `` `Hello, ${name}!` ``. Experiment with destructuring: `const [first, second] = [10, 20];` and `const { title, author } = { title: 'JS Book', author: 'Jane' };`. This hands‑on console session teaches you how JavaScript handles variables, types, and destructuring—skills you'll use constantly.",
                            "whatToSearch": "javascript let const variables types destructuring console",
                            "resources": [
                                {
                                    "title": "Variables",
                                    "url": "https://javascript.info/variables",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Practice array methods on a real dataset",
                            "description": "Create an array of objects representing books: `const books = [{ title: '1984', author: 'Orwell', year: 1949 }, { title: 'Brave New World', author: 'Huxley', year: 1932 }];`. Write code to: 1) Use `map` to create an array of titles. 2) Use `filter` to get books published after 1940. 3) Use `find` to locate the book titled '1984'. 4) Use `reduce` to sum all years. Use `forEach` to log each title. Then, use the spread operator `[...books]` to create a copy and add a new book. This exercise gives you direct experience with the array methods that power most frontend data transformations.",
                            "whatToSearch": "javascript array methods map filter reduce find practice",
                            "resources": [
                                {
                                    "title": "Arrays",
                                    "url": "https://javascript.info/array",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Build a simple user profile using objects",
                            "description": "Create an object `user` with properties: `name`, `age`, `isAdmin`, and a nested `address` object. Write functions to update the user's age, add a new property `email`, and delete the `isAdmin` property. Use `Object.keys()`, `Object.values()`, and `Object.entries()` to loop through the object and print each key‑value pair. Then, merge two objects using the spread operator: `const merged = { ...user, ...{ role: 'editor' } };`. Finally, destructure the `name` and `address` from the user object. This hands‑on task teaches you how to work with the most common data structure in JavaScript—objects—which are used everywhere in frontend (props, API responses, state).",
                            "whatToSearch": "javascript object manipulation keys values spread",
                            "resources": [
                                {
                                    "title": "Objects",
                                    "url": "https://javascript.info/object",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Implement a simple quiz with if/else and loops",
                            "description": "Create an array of quiz questions, each with a question text and correct answer. Use a `for` loop to iterate through the questions, prompt the user for their answer, and use an `if/else` statement to check correctness. Keep a score variable. After the loop, use a `switch` statement to display a message based on the score (e.g., case 3: 'Excellent'). Also practice using a `while` loop to ask the user to retry until they type 'quit'. This builds muscle memory for control flow constructs you'll use in every interactive application.",
                            "whatToSearch": "javascript if else loops quiz example",
                            "resources": [
                                {
                                    "title": "Conditionals",
                                    "url": "https://javascript.info/ifelse",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Write and debug functions with different scopes",
                            "description": "Write a function `createCounter` that returns an inner function. The inner function increments a private variable `count` and returns it. This demonstrates closure. Then, write a function that uses `var` inside a block and see how it leaks out; compare with `let` and `const` to understand block scope. Use arrow functions as callbacks with `setTimeout` to observe lexical `this`. Also, write a higher‑order function that takes a function as an argument and calls it. Run these in DevTools and use breakpoints to step through and see how variables are captured. This prepares you for the function‑heavy nature of frameworks and asynchronous code.",
                            "whatToSearch": "javascript functions closures scope arrow functions",
                            "resources": [
                                {
                                    "title": "Functions",
                                    "url": "https://javascript.info/function-basics",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Build an interactive counter with DOM manipulation",
                            "description": "Create an HTML page with a button and a `<span>` to display a number. In your JavaScript, use `document.querySelector` to select the elements. Write a function that increments the counter and updates the `textContent` of the span. Attach an event listener to the button. Then, add a second button that resets the counter. Modify the page's background color when the counter reaches 10. This exercise directly applies your JavaScript knowledge to create a real interactive UI, showing how variables, functions, and the DOM work together.",
                            "whatToSearch": "javascript dom counter example beginner",
                            "resources": [
                                {
                                    "title": "JavaScript guide",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Build a component‑like feature using plain JS to understand framework patterns",
                            "description": "Create a simple 'Like' button component. Write a function `createLikeButton` that returns a DOM element (a button) and an object with methods like `getLikes()` and `reset()`. Inside, maintain a private variable `likes` using closure. Attach a click handler that increments `likes` and updates the button text. Then, create multiple instances on the same page. This mimics how frameworks like React use functions to encapsulate state and behavior. After this, you'll appreciate why frameworks exist and how they build on plain JavaScript.",
                            "whatToSearch": "javascript component pattern closure framework example",
                            "resources": [
                                {
                                    "title": "React",
                                    "url": "https://react.dev/learn",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "whatToSearch": "javascript fundamentals variables functions arrays objects closures",
                    "resources": [
                        {
                            "title": "JavaScript.info",
                            "url": "https://javascript.info/",
                            "type": "course"
                        }
                    ],
                    "prerequisites": [
                        {
                            "title": "JavaScript",
                            "roadmapSlug": "javascript"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Variables & Types",
                            "description": "Variables are containers for storing data. In modern JavaScript, use `const` for values that won't be reassigned and `let` for those that will. Avoid `var` because it has function scoping and can lead to subtle bugs. JavaScript has seven primitive types: `string`, `number`, `boolean`, `null`, `undefined`, `symbol`, and `bigint`. Everything else is an object (including arrays and functions). Use `typeof` to check a variable's type. Template literals (backticks) let you embed expressions: `` `Hello, ${name}!` ``. Destructuring extracts values from arrays or objects in one statement: `const { title } = book`. Knowing the difference between primitive and reference types helps you avoid accidental mutations. By the end, you'll confidently declare variables and work with basic data types, laying the groundwork for all future JavaScript code.",
                            "whatToSearch": "JavaScript variables let const types destructuring",
                            "resources": [
                                {
                                    "title": "Variables",
                                    "url": "https://javascript.info/variables",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Arrays & Array Methods",
                            "description": "Arrays are ordered lists that can hold any mix of data types. You'll use them constantly—for lists of users, API responses, or UI components. The real power lies in array methods: `map` transforms each element; `filter` picks only those that match a condition; `reduce` boils an array down to a single value (like a sum); `find` returns the first matching item; `forEach` executes a function for each element. These methods are declarative and chainable, making code cleaner than `for` loops. For example, `users.filter(u => u.active).map(u => u.name)` gives you all active user names. Spread syntax (`[...oldArray]`) creates shallow copies. Avoid mutating arrays directly—use methods that return new arrays to keep data predictable. After this, you'll manipulate lists efficiently, a skill you'll use in every frontend project.",
                            "whatToSearch": "JavaScript array methods map filter reduce find",
                            "resources": [
                                {
                                    "title": "Arrays",
                                    "url": "https://javascript.info/array",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Objects",
                            "description": "Objects store key‑value pairs and are the backbone of JavaScript data structures. You access properties with dot notation (`user.name`) or bracket notation (`user['name']`), the latter being useful for dynamic keys. Objects can contain nested objects, arrays, and functions. To loop over properties, use `Object.keys()`, `Object.values()`, or `Object.entries()`—these give you arrays you can then iterate over with `forEach` or `map`. Spread (`{ ...obj }`) creates shallow copies; be careful with nested references. Destructuring lets you pull out properties directly: `const { name, age } = user`. A common pitfall is accidentally mutating objects passed into functions. After this, you'll model real‑world entities (users, products, settings) naturally and work with the data that flows through your app.",
                            "whatToSearch": "JavaScript objects creation access spread",
                            "resources": [
                                {
                                    "title": "Objects",
                                    "url": "https://javascript.info/object",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Control Flow",
                            "description": "Control flow decides which code runs when. `if/else` handles conditional logic; `switch` is useful for many discrete cases. Loops repeat code: `for` (classic counter), `for...of` (iterating over arrays/strings), `for...in` (object properties, but use with caution), and `while`. Remember that `0`, `\"\"`, `null`, `undefined`, `NaN`, and `false` are falsy; everything else is truthy. Always use `===` for comparison to avoid type coercion surprises. The ternary operator (`condition ? a : b`) can replace simple `if/else` but keep it readable. `break` and `continue` give you extra control inside loops. Mastering control flow lets you build dynamic behavior—showing different UI states, handling user input, or iterating over collections. You'll use these constructs in every function you write.",
                            "whatToSearch": "JavaScript control flow if else loops switch",
                            "resources": [
                                {
                                    "title": "Conditionals",
                                    "url": "https://javascript.info/ifelse",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Functions & Scope",
                            "description": "Functions are reusable blocks of code. You can declare them with `function` (hoisted) or assign them to variables (function expressions). Arrow functions `() => {}` are shorter and do not rebind `this`, making them perfect for callbacks. Scope determines where variables are accessible: `let` and `const` are block‑scoped (inside `{}`), while `var` is function‑scoped and can leak. A closure is a function that remembers its outer variables even after the outer function returns—it's how you create private state. For example, `function counter() { let count = 0; return () => ++count; }`. Understanding scope and closures helps you avoid bugs with event handlers, asynchronous code, and React Hooks. After this, you'll write modular, encapsulated functions and predict exactly which variables are available where.",
                            "whatToSearch": "JavaScript functions arrow functions scope closures",
                            "resources": [
                                {
                                    "title": "Functions",
                                    "url": "https://javascript.info/function-basics",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "What JavaScript Can Do in the Frontend",
                            "description": "In the browser, JavaScript is the only programming language that can directly manipulate the page. It can select and modify DOM elements (`document.querySelector`), respond to user events (`click`, `input`), fetch data from APIs (`fetch`), store data locally (`localStorage`), and animate elements. It works alongside HTML and CSS: you change CSS classes, inline styles, or even create new elements dynamically. Modern frontends use JavaScript to build Single Page Applications (SPAs) where the page updates without full reloads. However, JavaScript runs in a sandbox with security restrictions—you can't read local files or access other origins without CORS. Understanding these capabilities helps you know when to use plain JS versus a framework. By the end, you'll have a clear picture of what's possible with vanilla JavaScript in the browser.",
                            "whatToSearch": "JavaScript in browser frontend what can do DOM events",
                            "resources": [
                                {
                                    "title": "JavaScript guide",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "How JavaScript Powers React and Other Frameworks",
                            "description": "Frameworks like React, Vue, and Angular are built on plain JavaScript. They use JavaScript functions to define components, manage state, and handle user interactions. In React, a component is just a function that returns JSX (which compiles to JavaScript objects). State is stored in variables (`useState`) and updates trigger re‑renders. Event handlers are regular JavaScript functions. Frameworks abstract direct DOM manipulation: you describe what the UI should look like for a given state, and the framework updates the real DOM efficiently. The same JavaScript fundamentals—closures, array methods, objects, and the event loop—are used inside frameworks. Learning these fundamentals first means you won't be confused by magic; you'll understand what the framework is doing. After this, you'll be ready to learn any framework because you already know the language it's written in.",
                            "whatToSearch": "JavaScript React Vue Angular how frameworks work",
                            "resources": [
                                {
                                    "title": "React",
                                    "url": "https://react.dev/learn",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "DOM Manipulation",
                    "description": "The Document Object Model (DOM) is the bridge between your JavaScript code and the HTML page. This topic teaches you how to select elements, modify their content and attributes, and respond to user interactions. You'll build interactive features like to‑do lists, form validation, and dynamic content updates—all without any framework. Mastering DOM manipulation gives you a deep understanding of how browsers work and forms the foundation for learning modern frameworks that automate this process.",
                    "preparationIntro": {
                        "intro": "The DOM (Document Object Model) is the in-memory representation of your HTML. JavaScript selects elements, modifies their content and attributes, and listens for events. This is how you make pages interactive.",
                        "points": [
                            "Select elements: querySelector, querySelectorAll, getElementById.",
                            "Modify: textContent, innerHTML, classList, setAttribute.",
                            "Events: addEventListener, click, input, submit, delegation."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Select elements and dynamically update content",
                            "description": "Create an HTML page with a heading, a paragraph, and a button. Write JavaScript that selects the heading using `document.querySelector('h1')` and changes its `textContent` when the button is clicked. Then, add a second button that toggles a CSS class on the paragraph using `classList.toggle()`. Use `setAttribute` to change the `src` of an image when another button is clicked. Open DevTools and inspect the live DOM as you click. This hands‑on session teaches you the core selection and manipulation methods you'll use to build interactive UIs.",
                            "whatToSearch": "javascript queryselector textcontent classlist example",
                            "resources": [
                                {
                                    "title": "Searching",
                                    "url": "https://javascript.info/searching-elements-dom",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Build a to‑do list with event handling and delegation",
                            "description": "Create a to‑do list: an input field, an 'Add' button, and an empty `<ul>`. Write JavaScript that adds a new `<li>` with the input text when the button is clicked. Add a 'Delete' button to each new `<li>` that removes the item. Use event delegation: attach a single click listener to the `<ul>` and check `e.target` to see if the delete button was clicked. Also implement a checkbox to mark tasks as completed, updating the `<li>` style via `classList`. This exercise gives you practical experience with event listeners, dynamic DOM creation, and delegation—skills used in almost every interactive app.",
                            "whatToSearch": "javascript todo list event delegation example",
                            "resources": [
                                {
                                    "title": "Events",
                                    "url": "https://javascript.info/events",
                                    "type": "article"
                                }
                            ]
                        }
                    ],
                    "whatToSearch": "javascript dom manipulation events queryselector todo list",
                    "resources": [
                        {
                            "title": "DOM",
                            "url": "https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Selecting Elements",
                            "description": "To work with the DOM, you first need to find elements. `document.querySelector(selector)` returns the first matching element, while `querySelectorAll(selector)` returns a static NodeList of all matches. You can use any CSS selector: `#id`, `.class`, `element`, `[attribute]`, or more complex ones like `div > p`. Older methods like `getElementById` and `getElementsByClassName` still work but are less flexible. Once you have an element, you can navigate the DOM tree with properties like `parentElement`, `children`, `nextElementSibling`. It's a good practice to cache element references in variables—repeated DOM queries are slower. Use `console.dir(element)` to see all properties of a DOM node in DevTools. Mastering selection is the first step to any interactive feature; after this, you'll be able to grab any element on the page and prepare it for manipulation.",
                            "whatToSearch": "JavaScript querySelector getElementById DOM select",
                            "resources": [
                                {
                                    "title": "Searching",
                                    "url": "https://javascript.info/searching-elements-dom",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Events",
                            "description": "Events are how you make pages respond to user actions. Attach a listener with `element.addEventListener('click', handler)`. The handler receives an event object containing `target` (the element that triggered the event), `preventDefault()` (to stop default behavior like form submission), and `stopPropagation()` (to prevent bubbling). Instead of adding many listeners, use event delegation: attach one listener to a parent and check `event.target`. This works for dynamically added elements too. Common events include `click`, `input`, `submit`, `keydown`, `scroll`. Remember to remove listeners when they're no longer needed (e.g., `removeEventListener`) to avoid memory leaks, especially in long‑lived apps. Events are the core of interactivity; after this, you'll be able to build anything from a simple button to complex drag‑and‑drop interfaces.",
                            "whatToSearch": "JavaScript events addEventListener click delegation",
                            "resources": [
                                {
                                    "title": "Events",
                                    "url": "https://javascript.info/events",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            "section": 5,
            "title": "Git & Version Control",
            "description": "Working in teams with Git and GitHub",
            "topics": [
                {
                    "title": "Git Basics",
                    "description": "Git is a distributed version control system that tracks changes to your files over time. It lets you save snapshots (commits), experiment on branches without affecting the main codebase, and collaborate with others by syncing with remote repositories. This topic covers the essential Git commands you'll use every day: initializing repositories, staging and committing changes, pushing and pulling to remote servers, and managing branches. By the end, you'll be able to track your own projects and collaborate confidently with other developers.",
                    "preparationIntro": {
                        "intro": "Git tracks changes to your code. You create a repository (init or clone), stage changes (add), commit them, push to a remote, and pull others' changes. Branches let you work on features separately; merging combines them.",
                        "points": [
                            "Repositories: init, clone, remote add/origin.",
                            "Committing: git add, git commit, git status.",
                            "Push: send commits to remote; pull: get updates from remote.",
                            "Branching: checkout -b, merge, resolve conflicts."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Initialize a Git repository and connect it to a remote",
                            "description": "Open your terminal and create a new folder called `my-project`. Navigate into it with `cd my-project`. Run `git init` to create a local repository. Now create a file `index.html` with some content. Run `git status` to see untracked files. Next, go to GitHub and create a new empty repository (do not add a README). Copy its URL. Back in your terminal, run `git remote add origin <your-repo-url>` to link your local repo to the remote. Finally, run `git push -u origin main` (if your default branch is `main`). This sets the upstream and pushes your local commits. After this, you'll have a fully functional Git repository synced with GitHub, ready for future work.",
                            "whatToSearch": "git init remote add origin push first time",
                            "resources": [
                                {
                                    "title": "Git Basics",
                                    "url": "https://www.atlassian.com/git/tutorials/setting-up-a-repository",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Stage and commit changes with meaningful messages",
                            "description": "In the same project, modify `index.html` (e.g., add a heading). Run `git status` to see the modified file. Stage it with `git add index.html`. Run `git status` again to confirm it's staged. Now commit it with `git commit -m \"Add heading to index page\"`. Use `git log` to see the commit history, including the hash, author, and message. Practice staging multiple files at once with `git add .` and commit with a multi‑line message using `git commit` (opens an editor). Learn to amend the last commit with `git commit --amend` to fix a typo. This exercise teaches you to create clean, atomic commits with descriptive messages—a habit that makes your project history readable and debugging easier.",
                            "whatToSearch": "git add commit status log amend",
                            "resources": [
                                {
                                    "title": "Saving Changes",
                                    "url": "https://www.atlassian.com/git/tutorials/saving-changes",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Push commits to a remote repository",
                            "description": "After committing a few changes locally, you need to share them. Use `git push` to upload your commits to the remote. If this is your first push, you may need `git push -u origin main` to set the upstream branch. After that, `git push` works. Try making a new commit locally and then push again. Open GitHub in your browser and refresh the repository page—you'll see your commits appear. If you get a rejection because the remote has new commits (e.g., from a teammate), you'll need to pull first. This step teaches you how to keep your remote repository in sync and why pushing is essential for collaboration and backup.",
                            "whatToSearch": "git push remote upstream origin",
                            "resources": [
                                {
                                    "title": "Syncing",
                                    "url": "https://www.atlassian.com/git/tutorials/syncing",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Pull changes from a remote to stay up to date",
                            "description": "Simulate collaboration: have a teammate (or your second machine) clone the repository, make a change, commit, and push. Back on your main machine, before you start working, run `git pull`. Git will fetch the remote commits and merge them into your local branch. If both you and the teammate edited the same file, you might get a merge conflict. Practice resolving a conflict by editing the file to keep both changes, then `git add` and `git commit`. Also try `git pull --rebase` to keep a linear history. This exercise ensures you understand how to integrate others' work and resolve common conflicts—a daily task in team development.",
                            "whatToSearch": "git pull fetch merge conflict resolution",
                            "resources": [
                                {
                                    "title": "Syncing",
                                    "url": "https://www.atlassian.com/git/tutorials/syncing",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Create a branch, make changes, and merge it back",
                            "description": "Create a new branch for a feature: `git checkout -b add-navbar`. Make several changes to your files (e.g., add a navigation bar). Stage and commit them. Switch back to the main branch with `git checkout main`. Notice that the navbar is gone—branches isolate work. Now merge your feature: `git merge add-navbar`. If there are no conflicts, Git fast‑forwards or creates a merge commit. After merging, delete the branch with `git branch -d add-navbar`. Practice creating another branch, this time with changes that conflict with main, and resolve the merge conflict manually. This workflow—branch, develop, merge—is the standard way to work on features without destabilizing the main codebase.",
                            "whatToSearch": "git branch checkout merge delete feature branch",
                            "resources": [
                                {
                                    "title": "Branching",
                                    "url": "https://www.atlassian.com/git/tutorials/using-branches",
                                    "type": "article"
                                }
                            ]
                        }
                    ],
                    "whatToSearch": "git basics init commit push pull branch merge tutorial",
                    "resources": [
                        {
                            "title": "Git",
                            "url": "https://git-scm.com/doc",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Repositories",
                            "description": "A Git repository is a folder that Git watches for changes. You create one with `git init` in an existing folder, or you clone an existing one with `git clone <url>`. The magic lives in the hidden `.git` folder—never delete it unless you want to lose history. A local repo can be standalone, but often you'll connect it to a remote (like GitHub) using `git remote add origin <url>`. This remote acts as a central backup and collaboration point. After setting the remote, you push your commits. If you clone a repo, the remote is already set up. Understanding the difference between local and remote repositories is key: you commit locally, then push to share. A common pitfall is forgetting to set the remote or pushing to the wrong branch. After this, you'll be able to create, clone, and connect repositories with confidence, forming the foundation of version‑controlled projects.",
                            "whatToSearch": "git repository init clone remote origin",
                            "resources": [
                                {
                                    "title": "Git Basics",
                                    "url": "https://www.atlassian.com/git/tutorials/setting-up-a-repository",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Committing",
                            "description": "A commit is a snapshot of your project at a point in time. Before committing, you must stage changes with `git add` (like marking which files should be included). Then `git commit -m \"message\"` creates the snapshot. The message should be a clear, imperative statement: \"Add login validation\" not \"Added login validation\". Use `git status` to see what's staged or not. `git log` shows the history. A good practice is to commit often—each logical unit of work—so you can easily revert or understand changes. If you forgot a file or made a mistake, you can amend the last commit with `git commit --amend` (but avoid amending pushed commits). Commits are local until you push. Mastering commits means you can experiment safely, knowing you can always go back.",
                            "whatToSearch": "git add commit status log amend",
                            "resources": [
                                {
                                    "title": "Saving Changes",
                                    "url": "https://www.atlassian.com/git/tutorials/saving-changes",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Push",
                            "description": "Push uploads your local commits to a remote repository. Use `git push origin <branch>` to push a specific branch, or `git push` after setting upstream with `-u`. The first time you push a new branch, you'll likely use `git push -u origin branch-name`. If the remote has commits you don't have, push will be rejected—you must `git pull` first to integrate them. A common mistake is using `--force` (`-f`) to overwrite remote history; only do that on private branches you're sure no one else uses, as it can cause others to lose work. Push is how you share your code, trigger CI, and open Pull Requests. After this, you'll be able to confidently sync your work to the cloud, ensuring it's backed up and accessible to teammates.",
                            "whatToSearch": "git push remote upstream force",
                            "resources": [
                                {
                                    "title": "Syncing",
                                    "url": "https://www.atlassian.com/git/tutorials/syncing",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Pull",
                            "description": "Pull fetches changes from the remote and merges them into your current branch. It's shorthand for `git fetch` (downloads remote commits) followed by `git merge` (integrates them). Use `git pull` before starting work to get the latest, and before pushing to avoid rejection. If you have local commits and the remote has diverged, Git will create a merge commit. To keep a linear history, use `git pull --rebase`—it replays your commits on top of the remote changes. Merge conflicts happen when the same line is changed in both places; Git will mark the file, and you must manually resolve and commit. Pulling is how you stay in sync with your team. After this, you'll handle updates from others smoothly and keep your local repository up‑to‑date.",
                            "whatToSearch": "git pull fetch merge rebase conflict",
                            "resources": [
                                {
                                    "title": "Syncing",
                                    "url": "https://www.atlassian.com/git/tutorials/syncing",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Branching & Merging",
                            "description": "Branches let you work on features independently. Create one with `git checkout -b feature-name`. Switch branches with `git checkout branch-name`. While on a branch, commit as usual. When the feature is ready, switch back to `main` and merge: `git merge feature-name`. Git will combine the histories. If changes overlap, you'll get a merge conflict—open the files, fix them, then `git add` and `git commit`. After merging, delete the branch with `git branch -d feature-name`. The feature branch workflow (create branch → develop → merge → delete) is the industry standard, allowing multiple developers to work simultaneously without stepping on each other. After this, you'll be able to safely experiment and integrate changes, a critical skill for any team.",
                            "whatToSearch": "git branch checkout merge delete conflict",
                            "resources": [
                                {
                                    "title": "Branching",
                                    "url": "https://www.atlassian.com/git/tutorials/using-branches",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "GitHub Workflow",
                    "description": "GitHub is more than a place to store code—it adds collaboration features like Pull Requests, Issues, and project boards. The Pull Request (PR) workflow is how teams review code before merging it into the main branch. You push a branch, open a PR, get feedback, address changes, and merge. Issues help you track bugs, features, and tasks, often linked to PRs. This topic teaches you the professional collaboration workflow used by companies and open‑source projects worldwide.",
                    "preparationIntro": {
                        "intro": "GitHub hosts Git repositories and adds collaboration features. Push your branches, open a Pull Request (PR), get feedback, and merge. PRs are the standard way to contribute code and do code review.",
                        "points": [
                            "Push branch, open PR, request review.",
                            "Address feedback, fix conflicts, squash if needed.",
                            "Merge when approved; delete branch."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Open a Pull Request and collaborate on code review",
                            "description": "Push a branch to your GitHub repository (e.g., `git push origin feature-typo-fix`). Go to the repository on GitHub and you'll see a banner suggesting to create a Pull Request. Click it. Write a clear title and description explaining what you changed and why. Add a reviewer (if you're practicing alone, you can be the reviewer). Submit the PR. Now, as the reviewer, go to the PR's Files changed tab, leave a comment on a line, and request a change. Back on your local machine, push another commit addressing the feedback—the PR updates automatically. When satisfied, merge the PR (squash, merge commit, or rebase). Finally, delete the branch on GitHub. This exercise replicates the real code review process used in every professional team.",
                            "whatToSearch": "github pull request create review merge",
                            "resources": [
                                {
                                    "title": "PRs",
                                    "url": "https://docs.github.com/en/pull-requests",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Use Issues to manage project tasks",
                            "description": "Create a new GitHub repository (or use an existing one). Go to the Issues tab and click 'New issue'. Write a title like \"Add contact form\" and a description with acceptance criteria. Assign it to yourself, add labels like 'enhancement', and optionally set a milestone. Now, create a branch directly from the issue by clicking 'Create a branch' (or manually). Make the changes, push, and open a Pull Request that includes the phrase `Closes #1` in the description. When you merge the PR, the issue will automatically close. Also try adding a project board (Projects tab) and moving the issue across columns (To do, In progress, Done). This shows how Issues and PRs integrate to track work from idea to deployment.",
                            "whatToSearch": "github issues create link pull request project board",
                            "resources": [
                                {
                                    "title": "Issues",
                                    "url": "https://docs.github.com/en/issues",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "whatToSearch": "github pull request issues workflow",
                    "resources": [
                        {
                            "title": "GitHub",
                            "url": "https://docs.github.com/en",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Pull Requests",
                            "description": "A Pull Request (PR) is a GitHub feature that lets you propose changes from one branch to another (usually into `main`). You push your branch, then open a PR from the GitHub UI. The PR shows a diff, allows line‑by‑line comments, and can run automated tests. Reviewers can approve or request changes. Once approved, you merge the PR—options include merge commit (preserves history), squash (combines all commits into one), and rebase (linear history). After merging, delete the branch. PRs are the standard way to collaborate because they enforce code review, ensure quality, and create a permanent discussion record. Write descriptive PR titles and link related issues with `Closes #123`. A good practice is to keep PRs small and focused—they're easier to review and merge. After this, you'll be able to contribute to any project using the GitHub PR workflow.",
                            "whatToSearch": "github pull request code review merge squash",
                            "resources": [
                                {
                                    "title": "PRs",
                                    "url": "https://docs.github.com/en/pull-requests",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Issues & Project Management",
                            "description": "GitHub Issues are used to track bugs, feature requests, and tasks. Each issue has a title, description, labels, assignees, milestones, and a project board. You can create issues manually or from a template. When you open a PR that addresses an issue, include `Closes #issue-number` in the description—merging the PR will automatically close the issue. Issues can be organized into projects (e.g., Kanban boards) where you move cards across columns. This helps teams see progress at a glance. Well‑written issues include steps to reproduce (for bugs), expected behavior, and acceptance criteria. Using issues with PRs creates a traceable workflow: from idea to code to closure. After this, you'll be able to manage your own projects effectively and collaborate on open‑source repositories.",
                            "whatToSearch": "github issues project board labels milestones",
                            "resources": [
                                {
                                    "title": "Issues",
                                    "url": "https://docs.github.com/en/issues",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        // =========================================================================
        // PHASE 2: MODERN FRONTEND (Steps 6-9)
        // =========================================================================
        {
            "section": 6,
            "title": "Modern Ecosystem & Tooling",
            "description": "Managing dependencies and build processes",
            "topics": [
                {
                    "title": "Package Managers",
                    "description": "Package managers are essential tools for managing third‑party libraries and scripts in JavaScript projects. npm (Node Package Manager) comes with Node.js; yarn and pnpm are popular alternatives. They let you install dependencies, define project metadata in `package.json`, and run custom commands. This topic teaches you how to initialize a project, add and remove packages, understand lock files, and use scripts—skills you'll use in every frontend project.",
                    "preparationIntro": {
                        "intro": "Package managers install and manage JavaScript dependencies. npm comes with Node.js; yarn and pnpm are alternatives. package.json lists dependencies and scripts. Lock files ensure reproducible installs.",
                        "points": [
                            "npm, yarn, pnpm: install, add, remove, run scripts.",
                            "package.json: dependencies, devDependencies, scripts.",
                            "Lock file: package-lock.json, yarn.lock—commit it."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Set up npm and create a project with package.json",
                            "description": "First, install Node.js from nodejs.org (choose the LTS version). Open your terminal and run `node -v` and `npm -v` to confirm installation. Create a new folder called `package-demo`, navigate into it, and run `npm init -y` to generate a `package.json` with default values. Now install a runtime dependency: `npm install lodash`. Notice that a `node_modules` folder and a `package-lock.json` file appear. Also install a development dependency: `npm install -D vite`. Open `package.json` and see how `dependencies` and `devDependencies` are listed. Add a script: in the `scripts` section, add `\"start\": \"echo Hello\"`. Run it with `npm run start`. This gives you hands‑on experience with the core package manager workflow.",
                            "whatToSearch": "npm init install dependencies scripts",
                            "resources": [
                                {
                                    "title": "npm",
                                    "url": "https://docs.npmjs.com/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Compare npm, yarn, and pnpm by installing the same project",
                            "description": "Create a copy of your `package-demo` folder. In one terminal, run `npm install` to see npm's output. Then install yarn globally: `npm install -g yarn`. In the copied folder, run `yarn` – it will generate a `yarn.lock`. Notice the speed difference. Then install pnpm globally: `npm install -g pnpm`. In another copy, run `pnpm install`. Observe that pnpm uses symlinks and a global store, saving disk space. Compare the lock files. Now, try adding a package with each manager: `npm install axios`, `yarn add axios`, `pnpm add axios`. See that the commands are similar. This exercise shows you how the three managers differ and why teams pick one based on speed, disk usage, or monorepo needs.",
                            "whatToSearch": "npm vs yarn vs pnpm install speed comparison",
                            "resources": [
                                {
                                    "title": "Comparison",
                                    "url": "https://pnpm.io/feature-comparison",
                                    "type": "article"
                                }
                            ]
                        }
                    ],
                    "whatToSearch": "npm yarn pnpm package manager comparison",
                    "resources": [
                        {
                            "title": "npm",
                            "url": "https://docs.npmjs.com/",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "npm vs yarn vs pnpm",
                            "description": "npm is the default package manager bundled with Node.js, with a large ecosystem and simple commands. Yarn, created by Facebook, introduced offline caching, parallel installs, and workspaces; it's still widely used. pnpm (performant npm) uses a content‑addressable store and symlinks, meaning packages are installed once globally and symlinked into projects, drastically reducing disk space and install time. All three read `package.json` and produce a lock file (`package-lock.json`, `yarn.lock`, `pnpm-lock.yaml`) that ensures reproducible installs. You should commit the lock file to version control so all team members get exactly the same dependencies. A common pitfall is mixing managers in the same project—stick to one and avoid accidental commits of multiple lock files. For new projects, pnpm is gaining popularity for its speed and efficiency, especially in monorepos. After this, you'll be able to choose a manager and use its commands confidently.",
                            "whatToSearch": "npm yarn pnpm differences which to use",
                            "resources": [
                                {
                                    "title": "Comparison",
                                    "url": "https://pnpm.io/feature-comparison",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "package.json",
                            "description": "`package.json` is the manifest of your Node.js or frontend project. It includes metadata like `name`, `version`, and `description`. The `dependencies` field lists packages your app needs at runtime (e.g., `react`). `devDependencies` lists tools needed only during development (e.g., `vite`, `eslint`). The `scripts` field lets you define custom commands: `\"dev\": \"vite\"` can be run with `npm run dev`. Semantic versioning uses `^` (compatible) and `~` (patch‑only) to define version ranges, but the lock file pins exact versions for consistency. Always commit `package.json` and the lock file, but never commit `node_modules` (add it to `.gitignore`). Understanding `package.json` is essential because every JavaScript project uses it. After this, you'll be able to read and edit this file to manage dependencies and automate tasks.",
                            "whatToSearch": "package.json dependencies scripts versioning",
                            "resources": [
                                {
                                    "title": "package.json",
                                    "url": "https://docs.npmjs.com/cli/v9/configuring-npm/package-json",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Build Tools",
                    "description": "Build tools transform your development source code into optimized, browser‑ready files. They bundle modules, transpile modern JavaScript, optimize assets, and provide a development server with hot module replacement (HMR). This topic introduces Vite (the modern, fast choice) and Webpack (the flexible classic), along with transpilers like Babel and SWC that convert cutting‑edge syntax to widely supported code. You'll learn to create a project, run a dev server, and produce a production build.",
                    "preparationIntro": {
                        "intro": "Build tools bundle your code, transpile modern JavaScript, and provide a dev server. Vite uses native ES modules for fast HMR; Webpack is more configurable. Transpilers like Babel or SWC convert modern syntax for older browsers.",
                        "points": [
                            "Bundlers: Vite (fast), Webpack (flexible), Rollup (libraries).",
                            "Transpilers: Babel, SWC—turn ES6+ into ES5.",
                            "Dev server, HMR, production build."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create and run a Vite project",
                            "description": "Open your terminal and run `npm create vite@latest my-vite-app`. Choose a framework (e.g., vanilla or React). Follow the prompts to select your preference. After creation, navigate into the folder: `cd my-vite-app`. Install dependencies with `npm install`. Then start the dev server with `npm run dev`. Open the provided local URL (usually `http://localhost:5173`). Make a change to a source file (e.g., edit the main JavaScript file) and watch the page update instantly without a full reload—this is Hot Module Replacement (HMR). Explore the project structure: you'll see `index.html` in the root, `src/` with your code, and `vite.config.js` for configuration. This gives you a hands‑on feel for a modern build tool.",
                            "whatToSearch": "vite create project dev server hmr",
                            "resources": [
                                {
                                    "title": "Vite",
                                    "url": "https://vitejs.dev/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Build for production and analyze the output",
                            "description": "In your Vite project, run `npm run build`. Vite will create a `dist` folder. Open it and examine the generated files. Notice that your JavaScript and CSS are minified, filenames contain hashes for cache busting, and multiple chunks are created for code splitting. Open the `index.html` inside `dist` and see how the script and link tags reference these hashed files. If you want to compare, try a Webpack setup (e.g., `npm create webpack@latest my-webpack-app`) and run its build. Look at the output differences. This exercise teaches you what a production build is, why it's optimized, and how to verify it works before deployment.",
                            "whatToSearch": "vite production build minification code splitting",
                            "resources": [
                                {
                                    "title": "Vite",
                                    "url": "https://vitejs.dev/",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "whatToSearch": "vite webpack build tools comparison",
                    "resources": [
                        {
                            "title": "Vite",
                            "url": "https://vitejs.dev/",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Module Bundlers",
                            "description": "Module bundlers take your application's modules (JavaScript, CSS, images, etc.) and combine them into optimized bundles for the browser. Webpack is the most configurable, with a huge plugin ecosystem; it's the backbone of many legacy projects. Vite takes a different approach: in development, it serves modules using native ES modules and esbuild for fast transformation, giving near‑instant startup and HMR. For production, Vite uses Rollup (a bundler optimized for libraries) to produce highly optimized static assets. Parcel is another zero‑config option. Bundlers handle: tree‑shaking (removing unused code), minification, code splitting (loading only what's needed), and asset processing (images, fonts). For new projects, Vite is recommended because of its speed and simplicity. After this, you'll understand why bundlers exist and how to choose one based on project needs.",
                            "whatToSearch": "webpack vite rollup module bundler differences",
                            "resources": [
                                {
                                    "title": "Bundlers",
                                    "url": "https://dev.to/thebabscraig/the-battle-of-bundlers-webpack-vs-rollup-vs-parcel-4n7e",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Transpilers",
                            "description": "Transpilers convert modern JavaScript (ES6+, TypeScript, JSX) into code that older browsers can understand. Babel is the classic tool: you configure presets like `@babel/preset-env` to target specific browsers, and plugins for features like optional chaining. It can also transform JSX. SWC is a Rust‑based alternative that is much faster and is now the default in many tools (Vite uses it under the hood). Source maps (`*.map` files) map the transpiled code back to your original source, making debugging easier. You rarely configure transpilers directly nowadays—frameworks like Vite and Next.js come with sensible defaults. However, knowing what they do helps you debug build issues and understand browser support. After this, you'll be able to explain how your modern code runs in older browsers and why you need a build step.",
                            "whatToSearch": "babel swc transpiler javascript es6",
                            "resources": [
                                {
                                    "title": "Babel",
                                    "url": "https://babeljs.io/docs/en/",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Deploying Frontend Apps",
                    "description": "Deployment is the process of taking your built frontend and making it publicly accessible on the internet. Modern platforms like Vercel, Netlify, and GitHub Pages offer free hosting, automatic builds from Git, and custom domains with HTTPS. This topic covers the build output, environment variables, and how to connect your repository to a hosting service so that every push to main triggers a live deployment.",
                    "preparationIntro": {
                        "intro": "Deployment takes your built output (the dist folder) and serves it online. Vercel and Netlify offer free tiers, automatic builds from Git, and HTTPS. GitHub Pages hosts static sites for free. Environment variables let you configure API URLs and keys per environment.",
                        "points": [
                            "Build output: npm run build produces static files in dist/.",
                            "Vercel/Netlify: connect Git repo, auto-deploy on push.",
                            "Environment variables: configure per environment; never commit secrets."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Build your app and preview the output locally",
                            "description": "In your Vite project, run `npm run build`. Open the `dist` folder and double‑click `index.html` to open it in your browser. You'll see your app running from the built files. Notice that the network requests are to local files; this is exactly what you'll upload. Use a simple static server to preview the build as it would behave on a real server: run `npx serve dist` and visit `http://localhost:5000`. This simulates the deployment environment. Confirm that all assets load correctly and there are no missing files. Understanding the build output helps you debug deployment issues before pushing to a hosting service.",
                            "whatToSearch": "vite build preview locally serve",
                            "resources": [
                                {
                                    "title": "Vite",
                                    "url": "https://vitejs.dev/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Deploy your app to Vercel or Netlify",
                            "description": "Push your project to a GitHub repository. Then go to Vercel (vercel.com) or Netlify (netlify.com) and sign up with GitHub. Click \"New Project\" and import your repository. For Vercel, the build command is automatically detected as `npm run build` and output directory as `dist`. For Netlify, you may need to set them manually. Click deploy. Once the build finishes, you'll get a live URL (e.g., `my-app.vercel.app`). Make a change to your code, commit, and push to GitHub—watch the deployment automatically update. This gives you a real, publicly accessible site and shows the continuous deployment workflow used by teams.",
                            "whatToSearch": "deploy vite app to vercel netlify",
                            "resources": [
                                {
                                    "title": "Vercel",
                                    "url": "https://vercel.com/docs",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Set environment variables for different environments",
                            "description": "In your Vite project, create a `.env` file (add it to `.gitignore`) and add `VITE_API_URL=http://localhost:3000`. In your code, access it with `import.meta.env.VITE_API_URL`. Now push your code and in your hosting dashboard (Vercel/Netlify), add the same environment variable but with the production URL (e.g., `https://api.myapp.com`). Redeploy and confirm that the production build uses the production URL. This teaches you how to keep secrets out of your repository and configure your app for different stages (development, staging, production).",
                            "whatToSearch": "vite environment variables production",
                            "resources": [
                                {
                                    "title": "Vite Env",
                                    "url": "https://vitejs.dev/guide/env-and-mode.html",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "whatToSearch": "deploy frontend app vercel netlify github pages",
                    "resources": [
                        {
                            "title": "Vercel",
                            "url": "https://vercel.com/docs",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Build Output & Static Hosting",
                            "description": "After you run `npm run build`, your bundler creates a `dist` (or `build`) folder containing static assets: HTML, CSS, JavaScript, and images. These files are ready to be served by any static web server. Services like Vercel, Netlify, and GitHub Pages specialize in hosting static sites—they serve your files over HTTPS, handle caching, and can automatically redirect all routes to `index.html` (important for SPAs with client‑side routing). CDNs may cache your assets globally for faster load times. Before deploying, you should preview the build locally using a static server (e.g., `npx serve dist`) to catch broken links or missing assets. Understanding the build output helps you troubleshoot why something works locally but fails after deployment. After this, you'll be able to take any static site and put it online.",
                            "whatToSearch": "static site hosting build output dist",
                            "resources": [
                                {
                                    "title": "Vercel",
                                    "url": "https://vercel.com/docs",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Environment Variables",
                            "description": "Environment variables store configuration that changes between environments (e.g., development, staging, production). They are perfect for API base URLs, feature flags, and secret keys. In Vite, you prefix variables with `VITE_` (e.g., `VITE_API_URL`) to expose them to client‑side code. Access them via `import.meta.env.VITE_API_URL`. Never commit `.env` files to Git; instead, use `.env.example` to document required variables. In hosting platforms (Vercel, Netlify), you can set these variables in the dashboard—they are injected at build time. This keeps sensitive data out of your codebase and lets you point to different backends without changing code. After this, you'll be able to safely manage secrets and configure your app for multiple environments.",
                            "whatToSearch": "vite environment variables production",
                            "resources": [
                                {
                                    "title": "Vite Env",
                                    "url": "https://vitejs.dev/guide/env-and-mode.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Custom Domains",
                            "description": "A custom domain (e.g., `myapp.com`) makes your site look professional. Most hosting platforms allow you to connect a domain you own. In your DNS provider, you add a CNAME record pointing to your hosting platform's domain (e.g., `myapp.vercel.app`) or an A record if they provide an IP address. The hosting platform then issues a free SSL certificate (via Let's Encrypt) so your site works over HTTPS. In the hosting dashboard, you configure the domain and it becomes the primary URL. Subdomains like `app.myapp.com` work the same way. This is a common final step in launching a project. After this, you'll be able to give your projects a polished, branded URL.",
                            "whatToSearch": "custom domain vercel netlify ssl",
                            "resources": [
                                {
                                    "title": "Vercel Domains",
                                    "url": "https://vercel.com/docs/projects/domains",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            "section": 7,
            "title": "Introduction to TypeScript",
            "description": "Adding static types to JavaScript for safer, more maintainable code",
            "topics": [
                {
                    "title": "TypeScript Fundamentals",
                    "description": "TypeScript adds static types to JavaScript, catching errors before you run your code and giving you better autocomplete and refactoring tools. It compiles down to plain JavaScript, so it runs anywhere JS does. This topic covers the core concepts: basic types, interfaces for defining object shapes, type inference, and generics. By the end, you'll be able to add type safety to your projects and understand the TypeScript code you encounter in modern frameworks.",
                    "preparationIntro": {
                        "intro": "TypeScript is JavaScript with static types. You add type annotations to catch bugs early and get better autocomplete. It compiles to plain JavaScript—browsers run the output. Most React, Vue, and Angular projects use TypeScript.",
                        "points": [
                            "Basic types: string, number, boolean, array, object.",
                            "Interfaces: define the shape of objects.",
                            "Type inference: TypeScript infers types when possible."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Install TypeScript and configure tsconfig.json",
                            "description": "Create a new folder and run `npm init -y` to initialize a project. Install TypeScript as a dev dependency: `npm install -D typescript`. Then run `npx tsc --init` to generate a `tsconfig.json` file. Open it and set `\"strict\": true` to enable all type‑checking options. Create a file `index.ts` and write a simple `console.log('Hello')`. Compile it with `npx tsc index.ts` – you'll see a generated `index.js` file. This setup gives you a TypeScript playground where you'll practice the following steps.",
                            "whatToSearch": "typescript install tsconfig strict mode",
                            "resources": [
                                {
                                    "title": "TypeScript",
                                    "url": "https://www.typescriptlang.org/docs/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Annotate variables and functions with basic types",
                            "description": "In your `index.ts`, declare variables with explicit types: `let name: string = 'Alice';` `let age: number = 30;` `let isActive: boolean = true;`. Try assigning a wrong type to see the error (e.g., `name = 42`). Next, write a function `greet(name: string): string` that returns `'Hello, ' + name`. Add a function `printAge(age: number): void` that logs the age. Use union types: `let id: string | number = 101`. Practice array types: `let scores: number[] = [90, 85];`. After this, you'll be comfortable annotating common data structures.",
                            "whatToSearch": "typescript basic types string number boolean array",
                            "resources": [
                                {
                                    "title": "TypeScript Handbook",
                                    "url": "https://www.typescriptlang.org/docs/handbook/2/basic-types.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Define and use an interface for a user object",
                            "description": "In your `index.ts`, define an interface `User` with `id: number`, `name: string`, and an optional `email?: string`. Create a variable `const user: User = { id: 1, name: 'Jane' }`. Write a function `printUser(user: User): void` that logs the user's details. Now extend the interface: `interface Admin extends User { role: string }` and create an admin object. Practice using interfaces to type function parameters and return values. Observe how the editor autocompletes properties and flags missing fields. This step teaches you to model real‑world data structures safely.",
                            "whatToSearch": "typescript interface extends optional properties",
                            "resources": [
                                {
                                    "title": "Interfaces",
                                    "url": "https://www.typescriptlang.org/docs/handbook/2/objects.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Write a generic identity function and use it with different types",
                            "description": "Create a generic function `function identity<T>(value: T): T { return value; }`. Call it with a string: `identity('hello')` – hover to see the inferred type. Call it with a number: `identity(42)`. Now write a generic array reversal function: `function reverse<T>(items: T[]): T[] { return items.reverse(); }`. Test it with `reverse([1,2,3])` and `reverse(['a','b','c'])`. Understand that generics let you reuse logic across types while preserving type safety. This prepares you for generic types you'll encounter in libraries (e.g., `Promise<T>`, `Array<T>`).",
                            "whatToSearch": "typescript generics identity function example",
                            "resources": [
                                {
                                    "title": "Generics",
                                    "url": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "whatToSearch": "typescript basics types interfaces generics",
                    "resources": [
                        {
                            "title": "TypeScript",
                            "url": "https://www.typescriptlang.org/docs/",
                            "type": "documentation"
                        }
                    ],
                    "prerequisites": [
                        {
                            "title": "TypeScript",
                            "roadmapSlug": "typescript"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Basic Types",
                            "description": "TypeScript provides a set of basic types that mirror JavaScript's primitives: `string`, `number`, `boolean`, `null`, `undefined`. You annotate variables with a colon and the type: `let name: string = 'Alice'`. Arrays can be written as `number[]` or `Array<number>`. Tuples let you express an array with fixed types: `let user: [string, number] = ['Alice', 30]`. Use `type` aliases to create custom names for complex types: `type ID = string | number`. Optional properties use `?:` in interfaces. Union types (`string | number`) allow a value to be one of several types. TypeScript checks these types at compile time—if you assign a number to a string variable, you'll see an error in your editor. This catches many bugs before you even run the code. The compiler removes all type annotations, so the output is clean JavaScript. Mastering basic types is the first step to using TypeScript effectively. After this, you'll be able to annotate most everyday code and leverage editor intelligence.",
                            "whatToSearch": "typescript basic types string number boolean array",
                            "resources": [
                                {
                                    "title": "Basic Types",
                                    "url": "https://www.typescriptlang.org/docs/handbook/2/basic-types.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Interfaces",
                            "description": "Interfaces define the shape that an object must have. For example, `interface User { id: number; name: string; email?: string; }` says any `User` must have a numeric `id` and a string `name`, and may optionally have an `email`. Use interfaces to type function parameters, return values, and variables. You can extend interfaces with `extends`: `interface Admin extends User { role: string; }`. Interfaces are also useful for describing function types, class contracts, and more. They are entirely erased at runtime—they only exist for type checking. A common pitfall is using `any` instead of defining a proper interface; this loses type safety. Prefer interfaces over inline type annotations for objects you use in multiple places. They act as documentation and enable autocomplete, refactoring, and catching typos. After this, you'll model your application's data structures precisely and avoid many runtime errors.",
                            "whatToSearch": "typescript interface extends optional",
                            "resources": [
                                {
                                    "title": "Interfaces",
                                    "url": "https://www.typescriptlang.org/docs/handbook/2/objects.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Type Inference",
                            "description": "TypeScript can infer types without explicit annotations. For example, `let x = 5` infers `number`; `let arr = [1, 2]` infers `number[]`. Function return types are inferred from the return statements. This reduces clutter: you only need to write types where they help clarity or when TypeScript can't infer correctly (e.g., function parameters, because callers need to know what to pass). However, inference can be too broad: `let x = { name: 'Alice' }` infers `{ name: string }`; if you later add a property, TypeScript will still consider it the original shape. Use explicit types for exported APIs or when you want to enforce a specific shape. Hover over variables in your editor to see inferred types—it's a great way to learn. Let TypeScript do the heavy lifting, but add annotations where they improve readability or safety. After this, you'll write concise yet type‑safe code without over‑annotating.",
                            "whatToSearch": "typescript type inference when to use",
                            "resources": [
                                {
                                    "title": "Type Inference",
                                    "url": "https://www.typescriptlang.org/docs/handbook/2/types-from-types.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Generics (Basics)",
                            "description": "Generics allow you to write code that works with many types while preserving type safety. A generic function `function identity<T>(arg: T): T { return arg; }` uses a type variable `T` that is captured when you call it. You can call it as `identity<string>('hello')` or let TypeScript infer it. Generics are used extensively in libraries: `Array<T>`, `Promise<T>`, `React.FC<Props>`. You can constrain generics with `extends`: `function logLength<T extends { length: number }>(item: T): T { console.log(item.length); return item; }` ensures `item` has a `length` property. A common mistake is overusing `any` when generics would work better. Generics keep your code reusable and type‑safe. Start with simple generics like identity and work up to more complex patterns. After this, you'll understand how to create flexible functions and components that work with many data types.",
                            "whatToSearch": "typescript generics basics constraints",
                            "resources": [
                                {
                                    "title": "Generics",
                                    "url": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            "section": 8,
            "title": "Frontend Frameworks",
            "description": "Component-based architecture and framework selection",
            "choiceTitle": "Pick any one framework and go to next step",
            "topics": [
                {
                    "title": "Frontend Frameworks",
                    "description": "Frameworks provide a structured way to build complex user interfaces. They give you reusable components, state management, and routing, saving you from reinventing the wheel. This topic introduces the three most popular frontend frameworks—React, Angular, and Vue—each with its own philosophy and strengths. You'll learn what makes each unique, how to set them up, and what to consider when choosing one for a project. Pick one to dive deeper based on your goals: React for job opportunities, Angular for enterprise structure, or Vue for simplicity.",
                    "choiceTitle": "Pick any one framework and go to next step",
                    "preparationIntro": {
                        "intro": "Frameworks help you build interactive UIs with components, state, and routing. React, Angular, and Vue each have different strengths. Choose one based on your learning style and career goals.",
                        "points": [
                            "React: library with ecosystem, hooks, virtual DOM.",
                            "Angular: full framework, TypeScript, dependency injection.",
                            "Vue: progressive, single-file components, composition API."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Set up a React project and build a component",
                            "description": "Open your terminal and run `npm create vite@latest my-react-app -- --template react`. Navigate into the folder, run `npm install`, then `npm run dev`. Open the project in your editor. In `src/App.jsx`, modify the component to render a heading and a button. Add state with `useState` to track a counter, and increment it when the button is clicked. This gives you a live development server with hot reload. You'll see how React components are just functions that return JSX, and how hooks let you add interactivity without classes.",
                            "whatToSearch": "vite react setup usestate counter",
                            "resources": [
                                {
                                    "title": "React",
                                    "url": "https://react.dev/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Set up an Angular project and create a component",
                            "description": "Install Angular CLI globally: `npm install -g @angular/cli`. Create a new project: `ng new my-angular-app` (choose Yes for routing and CSS). Navigate into the folder and run `ng serve`. Open `src/app/app.component.html` and add a heading and a button. In `app.component.ts`, add a property `count` and a method `increment()`. Bind the button click to the method with `(click)=\"increment()\"`. This demonstrates Angular's component structure with templates and TypeScript, plus its built‑in event binding.",
                            "whatToSearch": "angular cli create component event binding",
                            "resources": [
                                {
                                    "title": "Angular",
                                    "url": "https://angular.io/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Set up a Vue project and use the Composition API",
                            "description": "Run `npm create vite@latest my-vue-app -- --template vue`. After installing dependencies, run `npm run dev`. Open `src/App.vue`. In the `<script setup>` block, import `ref` from 'vue' and define `const count = ref(0)`. Add a `const increment = () => count.value++`. In the `<template>`, display the count and a button that calls `increment`. Vue's single‑file component combines template, script, and style, and the Composition API makes reactive state straightforward.",
                            "whatToSearch": "vue vite composition api ref counter",
                            "resources": [
                                {
                                    "title": "Vue",
                                    "url": "https://vuejs.org/",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "whatToSearch": "react angular vue comparison",
                    "resources": [
                        {
                            "title": "React",
                            "url": "https://react.dev/",
                            "type": "documentation"
                        },
                        {
                            "title": "Angular",
                            "url": "https://angular.io/",
                            "type": "documentation"
                        },
                        {
                            "title": "Vue",
                            "url": "https://vuejs.org/",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "ReactJS",
                            "description": "React is a library for building user interfaces with reusable components. You write components as functions that return JSX—a syntax that looks like HTML but is actually JavaScript. State is managed with hooks like `useState` and side effects with `useEffect`. React uses a virtual DOM to efficiently update the real DOM when data changes. The ecosystem is vast: Next.js for server‑side rendering, React Router for navigation, and state management libraries like Redux or Zustand. React's flexibility means you can start small and add only what you need. A common pitfall is mutating state directly; always use the state setter. After learning React, you'll be able to build anything from a simple widget to a full‑scale single‑page application. It's the most in‑demand frontend skill, used by companies like Meta, Netflix, and Airbnb.",
                            "whatToSearch": "react components hooks jsx tutorial",
                            "resources": [
                                {
                                    "title": "React",
                                    "url": "https://react.dev/",
                                    "type": "documentation"
                                }
                            ],
                            "prerequisites": [
                                {
                                    "title": "React",
                                    "roadmapSlug": "react"
                                }
                            ]
                        },
                        {
                            "title": "Angular",
                            "description": "Angular is a full‑featured framework maintained by Google. It's opinionated and includes everything you need: a component system, dependency injection, routing, forms, and an HTTP client. Angular apps are written in TypeScript, and the CLI generates code with best practices built in. Components use templates (HTML with Angular‑specific syntax) and classes with decorators like `@Component` and `@Injectable`. Services handle business logic and data sharing, and dependency injection wires everything together. Angular's learning curve is steeper than React or Vue, but it scales well for large enterprise applications. A common pattern is to use RxJS observables for asynchronous operations, which can be powerful but requires a mental shift. After mastering Angular, you'll be able to build robust, maintainable applications with a consistent architecture.",
                            "whatToSearch": "angular components modules dependency injection",
                            "resources": [
                                {
                                    "title": "Angular",
                                    "url": "https://angular.io/",
                                    "type": "documentation"
                                }
                            ],
                            "prerequisites": [
                                {
                                    "title": "Angular",
                                    "roadmapSlug": "angular"
                                }
                            ]
                        },
                        {
                            "title": "Vue.js",
                            "description": "Vue is a progressive framework—you can add it to an existing HTML page for simple interactivity, or build full single‑page applications. Single‑file components (`.vue`) combine template, script, and style in one file, making it easy to organize. The Composition API (with `ref`, `reactive`, `computed`, `watch`) offers an intuitive way to manage reactive state and logic. Vue Router handles navigation, and Pinia (the official state management) replaces Vuex with a simpler API. Vue has a gentle learning curve because its template syntax is close to plain HTML. A common pitfall is losing reactivity by destructuring reactive objects; always use `reactive` objects directly or `toRefs`. Vue is popular in Asia and growing globally, striking a balance between React's flexibility and Angular's structure.",
                            "whatToSearch": "vue composition api ref reactive tutorial",
                            "resources": [
                                {
                                    "title": "Vue",
                                    "url": "https://vuejs.org/",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            "section": 9,
            "title": "CSS Architecture",
            "description": "Methodologies and modern CSS toolkits",
            "topics": [
                {
                    "title": "CSS Preprocessors",
                    "description": "Preprocessors like Sass (SCSS) extend CSS with features like variables, nesting, and mixins, making your stylesheets more maintainable and DRY. Instead of repeating colors or complex selectors, you define them once and reuse. This topic teaches you how to set up Sass in a project, use variables for consistency, nest selectors for clarity, and create reusable mixins. By the end, you'll write cleaner, more scalable CSS.",
                    "preparationIntro": {
                        "intro": "Sass adds variables, nesting, mixins, and functions to CSS. It compiles to plain CSS. SCSS syntax is CSS-compatible with extra features. Preprocessors reduce repetition and improve structure.",
                        "points": [
                            "Variables: $color, $spacing.",
                            "Nesting: nest selectors for clarity.",
                            "Mixins: reusable style blocks with parameters."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Set up Sass and refactor a component with variables, nesting, and mixins",
                            "description": "Create a new Vite project (or use an existing one). Install Sass: `npm install -D sass`. Rename your main CSS file to `styles.scss`. In this file, define variables: `$primary: #3490dc; $spacing: 1rem;`. Use them in a button component. Nest the button's hover state: `button { &:hover { background: darken($primary, 10%); } }`. Write a mixin `@mixin flex-center { display: flex; justify-content: center; align-items: center; }` and include it with `@include flex-center;`. Import `styles.scss` into your main JavaScript file and verify the compiled CSS works. This gives you practical experience with the core Sass features that make CSS maintainable.",
                            "whatToSearch": "sass variables nesting mixins setup",
                            "resources": [
                                {
                                    "title": "Sass Guide",
                                    "url": "https://sass-lang.com/guide",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "whatToSearch": "sass scss variables nesting mixins tutorial",
                    "resources": [
                        {
                            "title": "Sass",
                            "url": "https://sass-lang.com/",
                            "type": "documentation"
                        }
                    ],
                    "prerequisites": [
                        {
                            "title": "CSS",
                            "roadmapSlug": "css"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Sass/SCSS",
                            "description": "Sass (Syntactically Awesome Style Sheets) is a CSS preprocessor that adds programming features to CSS. SCSS is the most common syntax—it's a superset of CSS, so any valid CSS is also valid SCSS. With variables (`$primary-color: #333;`), you can manage colors, fonts, and spacing in one place. Nesting lets you write selectors that mirror your HTML structure, reducing repetition: `.nav { ul { ... } }`. Mixins are reusable blocks: `@mixin border-radius($radius) { border-radius: $radius; }`. You can also use functions, loops, and partials to split styles into modules. Sass compiles to plain CSS, so browsers never see the original Sass. A common pitfall is nesting too deep (beyond 3‑4 levels), which creates overly specific selectors and bloat. Modern CSS now supports variables and nesting natively, but Sass is still widely used for its powerful mixins and functions. After learning Sass, you'll be able to write more maintainable and scalable CSS, especially in larger projects.",
                            "whatToSearch": "sass scss variables nesting mixins guide",
                            "resources": [
                                {
                                    "title": "Sass Guide",
                                    "url": "https://sass-lang.com/guide",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "CSS Frameworks",
                    "description": "CSS frameworks speed up development by providing pre‑built styles and utilities. Tailwind CSS takes a utility‑first approach: you compose designs directly in HTML with classes like `flex`, `p‑4`, and `text‑blue‑500`. BEM (Block Element Modifier) is a naming methodology that keeps CSS scalable and predictable. This topic covers how to use Tailwind for rapid UI development and how to apply BEM for custom, maintainable CSS. By the end, you'll know when to reach for each tool.",
                    "preparationIntro": {
                        "intro": "Utility-first CSS (Tailwind) applies single-purpose classes like flex, p-4, text-blue-500. You compose layouts and styles in HTML. BEM is a naming methodology for organizing classes. Both reduce CSS bloat.",
                        "points": [
                            "Tailwind: utility classes, responsive prefixes, dark mode.",
                            "BEM: Block__Element--Modifier for scalable CSS.",
                            "Choose based on project: Tailwind for speed, BEM for custom design systems."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Add Tailwind CSS and build a responsive card component",
                            "description": "Create a new Vite project (React, Vue, or vanilla). Follow the Tailwind installation guide: `npm install -D tailwindcss postcss autoprefixer`, then `npx tailwindcss init -p`. Configure `content` in `tailwind.config.js` to include your source files. Add the Tailwind directives to your main CSS. Build a card component using only utility classes: a container with `max-w-sm rounded overflow-hidden shadow-lg`, an image with `w-full`, a title with `text-xl font-bold`, and a button with `bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded`. Use responsive prefixes: `md:w-1/2 lg:w-1/3`. Run the dev server and resize the browser to see responsiveness. This gives you practical experience with Tailwind's core concepts.",
                            "whatToSearch": "tailwind css responsive card component",
                            "resources": [
                                {
                                    "title": "Core Concepts",
                                    "url": "https://tailwindcss.com/docs/utility-first",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Apply BEM naming to a custom component",
                            "description": "Create a plain HTML/CSS component (e.g., a comment box). Write CSS using BEM naming: block is `.comment`, elements are `.comment__author` and `.comment__text`, modifiers are `.comment--highlighted`. Refactor an existing 'div soup' component to follow BEM. Write a small utility to toggle the modifier with JavaScript (e.g., highlight a comment). Open DevTools and inspect how the class names make the structure clear. Then, add a new element (like a timestamp) without breaking existing styles. This exercise demonstrates how BEM prevents naming collisions and keeps your CSS predictable as the project grows.",
                            "whatToSearch": "bem css methodology example",
                            "resources": [
                                {
                                    "title": "BEM",
                                    "url": "https://getbem.com/",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "whatToSearch": "tailwind css bem methodology",
                    "resources": [
                        {
                            "title": "Tailwind CSS",
                            "url": "https://tailwindcss.com/",
                            "type": "documentation"
                        }
                    ],
                    "prerequisites": [
                        {
                            "title": "CSS",
                            "roadmapSlug": "css"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Tailwind Mastery",
                            "description": "Tailwind CSS is a utility‑first framework that provides low‑level utility classes (like `flex`, `pt‑4`, `text‑center`) to build designs directly in your markup. Instead of writing custom CSS, you compose these classes to create any layout. Responsive variants (`md:flex`, `lg:w‑1/2`) let you adapt designs to different screen sizes without media queries. Hover, focus, and dark mode variants (`hover:bg‑blue‑500`) add interactivity. Tailwind encourages consistency because you're using a fixed set of spacing, color, and typography scales. A common pitfall is ending up with overly long class lists; you can extract repeated combinations with `@apply` in a CSS file or use component abstraction in your framework. Tailwind includes a purge process that removes unused classes in production, resulting in small CSS files. After mastering Tailwind, you'll build UIs faster and keep styles close to your markup, reducing context switching.",
                            "whatToSearch": "tailwind utility classes responsive variants",
                            "resources": [
                                {
                                    "title": "Core Concepts",
                                    "url": "https://tailwindcss.com/docs/utility-first",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "BEM & Clean CSS",
                            "description": "BEM (Block‑Element‑Modifier) is a naming convention that makes CSS more maintainable and predictable. A Block is a standalone component (e.g., `.card`). Elements are parts of the block, denoted with `__` (e.g., `.card__title`). Modifiers change appearance or state, denoted with `--` (e.g., `.card--featured`). BEM avoids specificity wars because selectors are flat and each class has a single responsibility. It's especially useful when working on large teams or projects where custom CSS is the primary styling approach. Unlike Tailwind, BEM doesn't prescribe how to write the styles—only how to name them. You can combine BEM with Sass for nesting that still reflects the block structure. A common mistake is over‑nesting or using BEM for everything (e.g., on utility classes). Use BEM when building custom design systems, and use utility frameworks like Tailwind for rapid prototyping or when you prefer keeping styles in markup. After learning BEM, you'll be able to write scalable, self‑documenting CSS that stands the test of time.",
                            "whatToSearch": "bem methodology best practices",
                            "resources": [
                                {
                                    "title": "BEM",
                                    "url": "https://getbem.com/",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            "section": 10,
            "title": "Advanced JavaScript",
            "description": "Handling real-world complex applications",
            "topics": [
                {
                    "title": "Asynchronous JavaScript",
                    "description": "JavaScript is single‑threaded, but it handles time‑consuming tasks like API calls and timers asynchronously. This topic covers Promises, async/await, and the event loop—the mechanisms that let you write non‑blocking, responsive applications. You'll learn to fetch data, handle errors, and understand the execution order of your code, which is crucial for debugging and building robust frontend apps.",
                    "preparationIntro": {
                        "intro": "JavaScript is single-threaded; async operations (API calls, timers) use callbacks, Promises, or async/await. Promises represent a future value; async/await makes async code read like sync. The event loop manages the execution order.",
                        "points": [
                            "Promises: then, catch, finally, Promise.all.",
                            "async/await: write async code sequentially.",
                            "Event loop: call stack, task queue, microtasks."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Write a Promise‑based API call and convert it to async/await",
                            "description": "Create a simple HTML file with a script. Use `fetch('https://jsonplaceholder.typicode.com/posts/1')` with `.then(res => res.json())` and `.then(data => console.log(data))`. Add a `.catch` for errors. Now rewrite the same code inside an `async` function using `try/catch`. Log the data. Observe that both versions produce the same result, but async/await reads like synchronous code. Then use `Promise.all` to fetch two posts concurrently. This exercise teaches you the two main patterns for handling asynchronous operations in JavaScript.",
                            "whatToSearch": "javascript fetch promise then async await example",
                            "resources": [
                                {
                                    "title": "Promises",
                                    "url": "https://javascript.info/promise-basics",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Visualize the event loop by writing a code snippet",
                            "description": "Write the following in your browser console: `console.log('Start'); setTimeout(() => console.log('Timeout'), 0); Promise.resolve().then(() => console.log('Promise')); console.log('End');`. Predict the order before running it. Then run it and note the output. Use the online tool 'Loupe' (or watch Philip Roberts' talk) to step through the call stack, task queue, and microtask queue. This hands‑on exercise solidifies your understanding of why Promises run before `setTimeout` and how the event loop prioritizes tasks.",
                            "whatToSearch": "javascript event loop microtask task queue example",
                            "resources": [
                                {
                                    "title": "Event Loop",
                                    "url": "https://www.youtube.com/watch?v=8aGhZQkoFbQ",
                                    "type": "video"
                                }
                            ]
                        }
                    ],
                    "whatToSearch": "javascript promises async await event loop",
                    "resources": [
                        {
                            "title": "Async",
                            "url": "https://javascript.info/async",
                            "type": "course"
                        }
                    ],
                    "prerequisites": [
                        {
                            "title": "JavaScript",
                            "roadmapSlug": "javascript"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Promises & Async/Await",
                            "description": "A Promise is an object that represents the eventual result of an asynchronous operation. You create a promise with `new Promise`, but more often you consume promises returned by `fetch` or other APIs. Use `.then()` to handle success, `.catch()` for errors, and `.finally()` for cleanup. `Promise.all()` runs multiple promises in parallel; `Promise.race()` returns the first settled one. `async` functions always return a promise, and `await` pauses execution until that promise resolves. This lets you write asynchronous code that reads like synchronous code. Always wrap `await` in a `try/catch` to handle errors gracefully. A common mistake is forgetting that `await` only works inside `async` functions. After mastering promises and async/await, you'll be able to orchestrate complex data flows—like loading user data, then related posts, then comments—without falling into callback hell.",
                            "whatToSearch": "javascript promises async await error handling",
                            "resources": [
                                {
                                    "title": "Promises",
                                    "url": "https://javascript.info/promise-basics",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Event Loop",
                            "description": "JavaScript runs on a single thread with a call stack. When you call a function, it's pushed onto the stack; when it returns, it's popped. Asynchronous functions like `setTimeout` or `fetch` are handled by Web APIs (in browsers) and, when they complete, their callbacks go to a queue. The event loop constantly checks if the call stack is empty; if it is, it takes the first task from the queue and pushes it onto the stack. Promises use a separate microtask queue that gets processed before the next task, which is why `.then` callbacks run before `setTimeout` even with a delay of 0. Understanding this order helps you avoid race conditions and debug unexpected timing issues. After studying the event loop, you'll be able to predict the execution order of mixed synchronous and asynchronous code.",
                            "whatToSearch": "javascript event loop microtasks macrotasks",
                            "resources": [
                                {
                                    "title": "Event Loop",
                                    "url": "https://www.youtube.com/watch?v=8aGhZQkoFbQ",
                                    "type": "video"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Modern JS Features",
                    "description": "ES6 (ECMAScript 2015) and later versions introduced features that have become standard in modern frontend development: modules for organizing code, destructuring for clean variable assignment, spread/rest operators for working with arrays and objects, optional chaining for safe property access, and more. This topic helps you write concise, readable, and maintainable JavaScript that you'll see in every codebase.",
                    "preparationIntro": {
                        "intro": "ES6+ added modules (import/export), destructuring, spread/rest, optional chaining, and more. These features make code cleaner and are standard in modern frontend.",
                        "points": [
                            "Modules: import, export default, named exports.",
                            "Destructuring: object and array unpacking.",
                            "Spread: ...arr, ...obj; rest: ...args."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create and import ES modules",
                            "description": "Create a file `math.js` with a named export: `export const add = (a, b) => a + b;` and a default export: `export default function multiply(a, b) { return a * b; }`. In `index.js`, import them: `import multiply, { add } from './math.js';`. Use `console.log(add(2,3))` and `console.log(multiply(2,3))`. Run the code in a browser with `type=\"module\"` on the script tag, or use a bundler. Then try dynamic import: `const module = await import('./math.js');`. This exercise gives you hands‑on experience with the module system used in every modern framework.",
                            "whatToSearch": "javascript es modules import export example",
                            "resources": [
                                {
                                    "title": "Modules",
                                    "url": "https://javascript.info/modules-intro",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Practice destructuring and spread/rest in a real‑world scenario",
                            "description": "Create a user object: `const user = { name: 'Alice', age: 30, address: { city: 'Paris' } };`. Use destructuring to extract `name`, `age`, and nested `city`. Rename `age` to `userAge`. Provide a default value for a missing property. Then destructure an array: `const colors = ['red', 'green', 'blue'];` get the first two elements and collect the rest using `...rest`. Write a function that accepts an object and uses destructuring in its parameters. Use spread to merge two objects: `const merged = { ...user, ...{ role: 'admin' } };`. Use spread to clone an array and add a new element. This exercise teaches you the patterns that simplify data manipulation in React and Vue.",
                            "whatToSearch": "javascript destructuring spread operator examples",
                            "resources": [
                                {
                                    "title": "Destructuring",
                                    "url": "https://javascript.info/destructuring-assignment",
                                    "type": "article"
                                }
                            ]
                        }
                    ],
                    "whatToSearch": "javascript es6 modules destructuring spread",
                    "resources": [
                        {
                            "title": "ES6+",
                            "url": "https://www.w3schools.com/js/js_es6.asp",
                            "type": "article"
                        }
                    ],
                    "prerequisites": [
                        {
                            "title": "JavaScript",
                            "roadmapSlug": "javascript"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Modules",
                            "description": "ES modules are the official standard for JavaScript code organization. Use `export` to expose functions, objects, or primitives from a file. A file can have multiple named exports and one default export. Import them with `import { named } from './file.js'` or `import defaultValue from './file.js'`. Modules are scoped—variables aren't global unless explicitly exported. This prevents naming collisions. Tools like Vite and Webpack use the module graph to bundle and tree‑shake unused code. Dynamic `import()` returns a promise and allows lazy loading, reducing initial bundle size. A common pitfall is mixing CommonJS `require` with ES modules; stick to one style. After learning modules, you'll be able to structure any JavaScript project cleanly.",
                            "whatToSearch": "javascript es modules import export",
                            "resources": [
                                {
                                    "title": "Modules",
                                    "url": "https://javascript.info/modules-intro",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Destructuring",
                            "description": "Destructuring lets you extract values from objects and arrays into distinct variables. For objects: `const { name, age } = user;`. For arrays: `const [first, second] = colors;`. You can set defaults: `const { role = 'guest' } = user;`. Rename properties: `const { name: userName } = user;`. Nest destructuring: `const { address: { city } } = user;`. Use rest syntax to collect remaining properties: `const { name, ...rest } = user;`. In function parameters, destructuring makes it clear what arguments are expected: `function printUser({ name, age }) { ... }`. Destructuring reduces repetitive code and makes data access intention‑revealing. It's heavily used in React for props and state. After mastering destructuring, you'll write more concise and readable JavaScript.",
                            "whatToSearch": "javascript destructuring object array function parameters",
                            "resources": [
                                {
                                    "title": "Destructuring",
                                    "url": "https://javascript.info/destructuring-assignment",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Working with APIs",
                    "description": "Almost every frontend application communicates with a backend API to fetch or send data. This topic covers REST API concepts, making HTTP requests with `fetch` and `axios`, handling loading and error states, and displaying dynamic content. You'll build a small app that retrieves data from a public API and renders it, learning how to manage asynchronous workflows and user feedback.",
                    "preparationIntro": {
                        "intro": "Frontend apps fetch data from backend APIs. Use fetch or axios for HTTP requests. Parse JSON, handle loading and error states, and display data in the UI. REST APIs use GET, POST, PUT, DELETE. Always handle errors and show feedback to users.",
                        "points": [
                            "REST: GET for data, POST for create, PUT/PATCH for update, DELETE for remove.",
                            "fetch or axios: make requests, parse JSON, handle errors.",
                            "Loading states, error handling, empty states in the UI."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Fetch and display data from a REST API",
                            "description": "Create an HTML page with a container `<div id=\"app\">`. Write a script that uses `fetch('https://jsonplaceholder.typicode.com/users')`. Parse the response as JSON, then loop through the data and insert each user's name into the container. Handle network errors by showing a fallback message in the console. This exercise introduces you to the core pattern of fetching, parsing, and rendering data.",
                            "whatToSearch": "javascript fetch api display data",
                            "resources": [
                                {
                                    "title": "Fetch API",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Add loading and error states to your API call",
                            "description": "Enhance the previous exercise by adding a loading spinner or text that appears before the data loads. Use a variable `loading = true` before the fetch, set it to false in the `finally` block. Also add an error state: show a red message if the fetch fails (e.g., by simulating a network error using a bad URL). This teaches you to always give users feedback, which is essential for a good user experience.",
                            "whatToSearch": "fetch api loading error state javascript",
                            "resources": [
                                {
                                    "title": "Fetch",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Use axios to make a POST request and compare with fetch",
                            "description": "Install axios via CDN or npm. Write a function that sends a POST request to `https://jsonplaceholder.typicode.com/posts` with a JSON body using `axios.post`. Handle the response and log the new post ID. Then write the same request using `fetch` with `method: 'POST'` and headers. Compare the syntax: axios automatically stringifies JSON and throws on error status. This step helps you choose the right tool for different scenarios.",
                            "whatToSearch": "axios vs fetch post request example",
                            "resources": [
                                {
                                    "title": "Axios",
                                    "url": "https://axios-http.com/",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "whatToSearch": "javascript fetch axios rest api loading error handling",
                    "resources": [
                        {
                            "title": "Fetch API",
                            "url": "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API",
                            "type": "documentation"
                        }
                    ],
                    "prerequisites": [
                        {
                            "title": "JavaScript",
                            "roadmapSlug": "javascript"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "REST APIs",
                            "description": "REST (Representational State Transfer) is an architectural style for building web APIs. Resources (e.g., users, posts) are identified by URLs. HTTP methods define the action: `GET` retrieves data, `POST` creates a new resource, `PUT/PATCH` updates, and `DELETE` removes. The server responds with a status code (200 OK, 404 Not Found, 500 Server Error) and usually returns JSON. Headers like `Content-Type` tell the client how to parse the body. As a frontend developer, you'll consume REST APIs to get data for your UI. Tools like Postman or the browser DevTools help you inspect requests. Always handle status codes: show a friendly error for 4xx/5xx instead of crashing. After understanding REST, you'll be able to integrate any well‑designed API into your frontend.",
                            "whatToSearch": "rest api methods status codes",
                            "resources": [
                                {
                                    "title": "REST",
                                    "url": "https://developer.mozilla.org/en-US/docs/Glossary/REST",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "fetch & axios",
                            "description": "`fetch` is the built‑in browser API for making HTTP requests. It returns a Promise that resolves to a `Response` object. To get JSON, call `response.json()`. A major quirk: `fetch` only rejects on network failure, not on HTTP error status (like 404). You must check `response.ok` yourself. `axios` is a third‑party library that adds convenience: it automatically transforms JSON, rejects on HTTP error status, allows request/response interceptors, and has a simpler API for POST requests. Both support `async/await`. For simple GET requests, `fetch` is fine; for more complex needs, `axios` saves boilerplate. After comparing them, you'll be able to choose the right tool for your project.",
                            "whatToSearch": "fetch vs axios difference",
                            "resources": [
                                {
                                    "title": "Fetch",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Error Handling & Loading States",
                            "description": "Users should never see a blank screen or an unresponsive app while data loads. Implement a loading state (e.g., a spinner or skeleton) that appears before the request starts and disappears after it completes. For errors, display a user‑friendly message and optionally a retry button. Use `try/catch` with `async/await` or `.catch` with promises to handle both network errors and HTTP errors (by throwing if `!response.ok`). Also handle empty data: if the API returns an empty array, show a message like \"No items found\". These patterns improve perceived performance and trust. In frameworks like React, you'll manage these states with `useState`. After mastering error handling and loading states, your apps will be robust and user‑friendly.",
                            "whatToSearch": "fetch api loading error handling",
                            "resources": [
                                {
                                    "title": "Fetch",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        // =========================================================================
        // PHASE 3: ADVANCED TOPICS (Steps 11-14)
        // =========================================================================
        {
            "section": 11,
            "title": "Web Security",
            "description": "Protecting users and data from the start",
            "topics": [
                {
                    "title": "Security Fundamentals",
                    "description": "Web security is not optional—it's a core responsibility of every frontend developer. This topic covers three critical vulnerabilities: XSS (Cross‑Site Scripting), CSRF (Cross‑Site Request Forgery), and CORS (Cross‑Origin Resource Sharing) misconfigurations. You'll learn how attackers exploit these weaknesses and, more importantly, how to prevent them. By the end, you'll be able to audit your own code for common security flaws and build applications that protect user data.",
                    "preparationIntro": {
                        "intro": "Frontend security matters: XSS lets attackers inject scripts, CSRF tricks users into unwanted actions, and CORS controls cross-origin requests. Sanitize input, use CSRF tokens, and understand same-origin policy.",
                        "points": [
                            "XSS: escape user input, avoid innerHTML with user data.",
                            "CSRF: use tokens, SameSite cookies.",
                            "CORS: server sends Access-Control-Allow-Origin; preflight for non-simple requests."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Simulate an XSS attack and implement prevention",
                            "description": "Create a simple HTML page with a comment section that takes user input and displays it using `innerHTML`. Enter a script like `<script>alert('XSS')</script>` to see it execute. Then replace `innerHTML` with `textContent` and observe that the script no longer runs. Next, use the DOMPurify library to sanitize input while still allowing some safe HTML tags. Finally, open the browser's DevTools, go to the Network tab, and inspect the response headers; add a `Content-Security-Policy` header (in a mock server or via browser extension) to restrict script sources. This hands‑on exercise shows you exactly how XSS works and how to block it.",
                            "whatToSearch": "xss attack example prevention innerhtml textcontent",
                            "resources": [
                                {
                                    "title": "OWASP XSS",
                                    "url": "https://owasp.org/www-community/attacks/xss/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Simulate a CSRF attack and apply mitigation",
                            "description": "Create two HTML pages: a bank app (fake) that transfers money via a POST request using cookies for auth, and a malicious site that contains a hidden form posting to the same endpoint. Open both in separate tabs, log into the bank, then visit the malicious site and submit the form automatically (e.g., with JavaScript). Observe the transfer succeeds. Then, modify the bank app to require a CSRF token: generate a random token on page load, store it in a hidden field, and verify it on the server. Rerun the attack—it now fails because the malicious site can't guess the token. Also experiment with setting `SameSite=Lax` or `Strict` on cookies and see how that blocks the attack. This gives you practical experience with one of the most common web vulnerabilities.",
                            "whatToSearch": "csrf attack example token same site",
                            "resources": [
                                {
                                    "title": "OWASP CSRF",
                                    "url": "https://owasp.org/www-community/attacks/csrf",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Debug a CORS error and configure proper headers",
                            "description": "Create a simple frontend that fetches from a public API that doesn't allow your origin (e.g., fetch('https://api.example.com/data') with a test server). Observe the CORS error in the browser console (Network tab). Then, set up a simple Node.js server (or use a tool like `cors-anywhere`) that adds the appropriate `Access-Control-Allow-Origin` header. Make the fetch request again and see it succeed. Experiment with non‑simple requests (e.g., `fetch(url, { method: 'PUT', headers: { 'X-Custom': 'value' } })`) and note the preflight `OPTIONS` request. This step teaches you to read and fix CORS errors, which are a daily occurrence when integrating frontends with backends.",
                            "whatToSearch": "cors error fix preflight access-control-allow-origin",
                            "resources": [
                                {
                                    "title": "MDN CORS",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "whatToSearch": "xss csrf cors frontend security",
                    "resources": [
                        {
                            "title": "OWASP Top 10",
                            "url": "https://owasp.org/www-project-top-ten/",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "XSS",
                            "description": "Cross‑Site Scripting (XSS) occurs when an attacker injects malicious scripts into a web page that other users view. Stored XSS persists in the database (e.g., a comment containing `<script>`), reflected XSS appears in URL parameters, and DOM‑based XSS manipulates the client‑side environment. The impact ranges from stealing session cookies to defacing the site. To prevent XSS, never insert untrusted data into the DOM using `innerHTML`. Use `textContent` or `innerText` instead. If you must render HTML, sanitize it with a library like DOMPurify. Also set a strict Content‑Security‑Policy (CSP) header to restrict where scripts can load from. Always treat user input as untrusted, even after validation. After mastering XSS prevention, you'll protect your users from one of the most common and dangerous web attacks.",
                            "whatToSearch": "xss prevention innerhtml sanitize csp",
                            "resources": [
                                {
                                    "title": "OWASP XSS",
                                    "url": "https://owasp.org/www-community/attacks/xss/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "CSRF",
                            "description": "Cross‑Site Request Forgery (CSRF) tricks a logged‑in user into executing unintended actions on a web application where they are authenticated. An attacker places a malicious link or form on a third‑party site; when clicked, the browser automatically sends the user's cookies with the request, making it appear legitimate. To prevent CSRF, use anti‑CSRF tokens: the server embeds a unique, unpredictable token in forms, and any state‑changing request must include it. Modern browsers also support `SameSite` cookies (`Strict` or `Lax`), which block cross‑origin requests from carrying the cookie. For APIs, you can also verify the `Origin` or `Referer` header. After implementing these protections, you'll ensure that actions like password changes or money transfers can't be forged by malicious sites.",
                            "whatToSearch": "csrf prevention token samesite",
                            "resources": [
                                {
                                    "title": "OWASP CSRF",
                                    "url": "https://owasp.org/www-community/attacks/csrf",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "CORS",
                            "description": "Cross‑Origin Resource Sharing (CORS) is a browser security mechanism that controls which external origins can access your frontend's resources. By default, the same‑origin policy blocks JavaScript from making requests to a different domain, protocol, or port. To allow cross‑origin requests, the server must include the `Access‑Control‑Allow‑Origin` header in its response. For requests that are not simple (e.g., with custom headers or non‑GET methods), the browser sends a preflight `OPTIONS` request to check permissions. Misconfiguring CORS can either expose sensitive endpoints (`Access‑Control‑Allow‑Origin: *` with credentials) or block legitimate requests. As a frontend developer, you'll often debug CORS errors in the Network tab—look for the preflight and the actual request. After understanding CORS, you'll be able to diagnose and resolve cross‑origin issues quickly.",
                            "whatToSearch": "cors preflight access-control-allow-origin",
                            "resources": [
                                {
                                    "title": "MDN CORS",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Encryption & HTTPS",
                    "description": "HTTPS (HTTP over TLS) encrypts all communication between the browser and the server, ensuring that no third party can eavesdrop or tamper with the data. This topic covers how TLS works, the role of certificates, and the importance of using HTTPS everywhere. You'll also learn to avoid mixed content, where secure pages load insecure resources, which can break functionality and weaken security. By the end, you'll be able to deploy a site with HTTPS and keep it secure.",
                    "preparationIntro": {
                        "intro": "HTTPS encrypts traffic between the browser and server using TLS. Certificates verify the server identity. Always use HTTPS in production—especially for login, payment, and sensitive data.",
                        "points": [
                            "HTTPS: TLS encrypts the connection.",
                            "Certificates: issued by CAs, verify identity.",
                            "Mixed content: ensure all resources load over HTTPS."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Inspect TLS handshake and certificate in DevTools",
                            "description": "Open your browser's DevTools and navigate to any HTTPS site (e.g., github.com). In the Security tab (or by clicking the padlock in the address bar), view the certificate details: issuer, validity period, and public key. Also use the Network tab to see the protocol version (e.g., TLS 1.3). Then, visit a site that doesn't enforce HTTPS (like a local development server) and note the warning. Finally, generate a self‑signed certificate using OpenSSL and configure a local server (e.g., with `http-server -S -C cert.pem -K key.pem`) to see how browsers warn about untrusted certificates. This exercise demystifies how encryption is established and why certificate trust matters.",
                            "whatToSearch": "tls handshake certificate inspect browser",
                            "resources": [
                                {
                                    "title": "HTTPS",
                                    "url": "https://www.cloudflare.com/learning/ssl/what-is-https/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Deploy a site with free SSL and verify mixed content",
                            "description": "Deploy a simple static site (like a Vite or React app) to Vercel or Netlify. Both automatically provision a Let's Encrypt certificate. After deployment, visit the site and click the padlock to confirm HTTPS. Now, intentionally add an image with an `http://` URL. Open the browser console and Network tab; you'll see mixed content warnings and possibly the image blocked. Fix it by changing the URL to `https://` or using protocol‑relative URLs. This hands‑on shows you how easy it is to get HTTPS today and how to avoid the common mixed content pitfall.",
                            "whatToSearch": "deploy https vercel netlify mixed content",
                            "resources": [
                                {
                                    "title": "Mixed Content",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/Security/Mixed_content",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "whatToSearch": "https tls certificate mixed content",
                    "resources": [
                        {
                            "title": "HTTPS",
                            "url": "https://www.cloudflare.com/learning/ssl/what-is-https/",
                            "type": "article"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Encryption basics",
                            "description": "TLS (Transport Layer Security) is the protocol that powers HTTPS. When you visit an HTTPS site, the browser and server perform a handshake: they agree on cipher suites, exchange certificates, and generate session keys. This creates an encrypted tunnel that prevents eavesdropping and man‑in‑the‑middle attacks. HTTPS also provides integrity, so data can't be modified in transit without detection. Always use HTTPS in production, especially for pages that handle logins, payments, or personal data. Modern browsers mark HTTP sites as 'Not Secure', which hurts user trust. Free certificates are available from Let's Encrypt. After understanding TLS, you'll know why switching from HTTP to HTTPS is a critical security step.",
                            "whatToSearch": "tls handshake https encryption",
                            "resources": [
                                {
                                    "title": "SSL",
                                    "url": "https://www.ssl.com/faqs/faq-what-is-ssl/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Certificate basics",
                            "description": "An SSL/TLS certificate is a digital file that binds a domain name to a public key. It's issued by a Certificate Authority (CA) like Let's Encrypt or DigiCert. The browser trusts the CA, so when it receives a certificate signed by that CA, it knows the connection is secure. Certificates contain the domain, public key, expiration date, and CA signature. For development, you can use self‑signed certificates, but they cause browser warnings. For production, use a free CA like Let's Encrypt (most hosting platforms do this automatically). After understanding certificates, you'll be able to configure custom domains with HTTPS and diagnose certificate errors.",
                            "whatToSearch": "ssl certificate ca let's encrypt",
                            "resources": [
                                {
                                    "title": "SSL",
                                    "url": "https://www.ssl.com/faqs/faq-what-is-ssl/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Mixed content",
                            "description": "Mixed content occurs when an HTTPS page loads resources (images, scripts, CSS) over HTTP. Browsers block active mixed content (scripts, iframes) because they could be compromised, and may display a warning for passive mixed content (images). This can break your site's functionality and make the padlock disappear. To fix mixed content, update all resource URLs to HTTPS, use protocol‑relative URLs (`//example.com/image.png`), or configure your server to redirect HTTP to HTTPS. Use the browser's DevTools (Console and Network tabs) to identify mixed content issues. After cleaning up mixed content, your HTTPS site will be fully secure and won't scare users with warnings.",
                            "whatToSearch": "mixed content https fix",
                            "resources": [
                                {
                                    "title": "Mixed Content",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/Security/Mixed_content",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Authentication Basics",
                    "description": "Authentication is the process of verifying who a user is. This topic covers token‑based authentication (JWT), session cookies, and OAuth for social login. You'll learn how to implement a login form, securely store tokens, and attach them to API requests. By the end, you'll understand the trade‑offs between different authentication strategies and be able to choose the right one for your project.",
                    "preparationIntro": {
                        "intro": "Authentication verifies who the user is. Common flows: login form sends credentials, server returns a JWT or session cookie. Store tokens in memory or httpOnly cookies—never localStorage for sensitive apps. Send the token in the Authorization header for API calls.",
                        "points": [
                            "JWT: stateless tokens; decode to read payload; send in Authorization header.",
                            "Sessions: server stores state; cookie holds session ID.",
                            "OAuth: delegate login to Google, GitHub, etc."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Implement JWT login and store token securely",
                            "description": "Create a simple frontend with a login form that POSTs to a mock API (use a service like JSONPlaceholder or a local server). On successful response, receive a JWT. Store the token in memory (a variable) and in `sessionStorage` for this exercise. Then, make an authenticated request to fetch user data, adding the token as `Authorization: Bearer <token>`. Observe that requests work. Now, explore why storing in `localStorage` is risky: simulate an XSS attack by injecting a script that reads `localStorage` and logs it. You'll see the token exposed. Finally, try the same with an `httpOnly` cookie (requires server configuration) to see it's inaccessible to JavaScript. This exercise shows you how JWTs work and the importance of storage location.",
                            "whatToSearch": "jwt login frontend secure storage",
                            "resources": [
                                {
                                    "title": "JWT",
                                    "url": "https://jwt.io/introduction",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Mock an OAuth flow with Google Sign-In",
                            "description": "Follow the Google Identity documentation to set up a simple 'Login with Google' button on a test page. Use the Google Sign-In JavaScript library. When the user clicks, they see a consent screen, then a callback with an authorization code. Exchange that code for tokens (use a simple backend or a service like Auth0). Log the resulting user info. This gives you a feel for the OAuth redirect flow, scopes, and token exchange. After this, you'll be able to integrate social login into your projects using established libraries.",
                            "whatToSearch": "oauth2 google login frontend example",
                            "resources": [
                                {
                                    "title": "OAuth",
                                    "url": "https://oauth.net/2/",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "whatToSearch": "jwt oauth frontend authentication",
                    "resources": [
                        {
                            "title": "JWT",
                            "url": "https://jwt.io/introduction",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "JWT & Token-Based Auth",
                            "description": "JSON Web Tokens (JWT) are stateless tokens used for authentication. After login, the server returns a signed JWT containing user info (payload) and an expiration. The frontend stores this token and sends it in the `Authorization: Bearer <token>` header with each request. The server validates the signature without needing to store session state. JWTs are compact and can be stored in memory, `localStorage`, or `httpOnly` cookies. Storing in `localStorage` or `sessionStorage` is vulnerable to XSS; `httpOnly` cookies are more secure but require backend support for token refresh. JWTs should have short lifetimes (e.g., 15 minutes) with refresh tokens to limit damage if leaked. After learning JWTs, you'll be able to implement stateless authentication in SPAs.",
                            "whatToSearch": "jwt token authentication frontend storage",
                            "resources": [
                                {
                                    "title": "JWT",
                                    "url": "https://jwt.io/introduction",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "OAuth & Social Login",
                            "description": "OAuth 2.0 lets users authenticate with external providers (Google, GitHub, Facebook) without sharing passwords. The frontend redirects to the provider, the user logs in and grants permission, and the provider redirects back with a code. The code is exchanged for an access token (usually via a backend) that allows the app to access user info. OAuth is complex: it involves scopes, redirect URIs, PKCE for mobile apps, and refresh tokens. Instead of implementing from scratch, use established libraries (Auth0, NextAuth, Supabase Auth) or provider SDKs. Understanding OAuth is essential for building modern apps that offer \"Login with ...\" options and for securing APIs with delegated access.",
                            "whatToSearch": "oauth2 social login frontend",
                            "resources": [
                                {
                                    "title": "OAuth",
                                    "url": "https://oauth.net/2/",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            "section": 12,
            "title": "Professional Testing",
            "description": "Unit, integration, and end-to-end testing",
            "topics": [
                {
                    "title": "The Testing Pyramid",
                    "description": "Testing is how you ensure your code works correctly and keeps working as you add features. The testing pyramid is a strategy: many fast, isolated unit tests at the base, fewer integration tests that check how components work together, and a small number of end‑to‑end (E2E) tests that simulate real user flows. This topic introduces you to the tools and techniques for each level—Vitest for unit tests, React Testing Library for component tests, and Cypress/Playwright for E2E. By the end, you'll be able to write tests that give you confidence to ship code.",
                    "preparationIntro": {
                        "intro": "The testing pyramid: many unit tests (fast, isolated), fewer integration tests (components + dependencies), few E2E tests (slow, full app). Unit tests with Jest/Vitest; E2E with Cypress or Playwright.",
                        "points": [
                            "Unit: test pure functions and isolated components.",
                            "Integration: test component interactions, API mocks.",
                            "E2E: test full user flows in a real browser."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Write a unit test for a utility function with Vitest",
                            "description": "Create a Vite project (or use an existing one). Install Vitest: `npm install -D vitest`. In a file `utils.js`, export a function `add(a, b) { return a + b; }`. Create `utils.test.js` and write a test: `import { describe, it, expect } from 'vitest'; import { add } from './utils'; describe('add', () => { it('adds two numbers', () => { expect(add(2, 3)).toBe(5); }); });`. Run `npx vitest` to execute the test. Then add a failing test to see the error. Now add a more complex function like `filterEven` that uses `filter`, and write tests for it. This gives you hands‑on experience with the unit testing workflow, which is the foundation of the testing pyramid.",
                            "whatToSearch": "vitest unit test example",
                            "resources": [
                                {
                                    "title": "Jest",
                                    "url": "https://jestjs.io/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Test a React component with React Testing Library",
                            "description": "Create a Vite React project. Install `@testing-library/react` and `@testing-library/jest-dom`. Write a simple `Button` component that accepts `onClick` and `children`. In `Button.test.jsx`, use `render(<Button onClick={mockFn}>Click me</Button>)` and `screen.getByRole('button')` to find the button. Simulate a click with `fireEvent.click(userEvent.click)` and verify the mock function was called. Then test a component that fetches data by mocking the fetch call. This step teaches you to test components from a user's perspective, avoiding implementation details.",
                            "whatToSearch": "react testing library button click test",
                            "resources": [
                                {
                                    "title": "React Testing Library",
                                    "url": "https://testing-library.com/react",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Write an end‑to‑end test with Cypress",
                            "description": "Install Cypress in a project: `npm install -D cypress`. Run `npx cypress open` to launch the test runner. Create a new test file `counter.cy.js`. Write a test that visits your local dev server (e.g., `cy.visit('http://localhost:5173')`), clicks a button with a specific selector, and asserts that a counter increased (e.g., `cy.get('[data-testid=\"counter\"]').should('have.text', '1')`). Run the test and watch Cypress simulate the user. Add a second test that fails intentionally to see the interactive debugger. This step gives you the confidence to test full user journeys.",
                            "whatToSearch": "cypress e2e test example",
                            "resources": [
                                {
                                    "title": "Cypress",
                                    "url": "https://www.cypress.io/",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "whatToSearch": "testing pyramid jest cypress vitest",
                    "resources": [
                        {
                            "title": "Testing",
                            "url": "https://kentcdodds.com/blog/static-vs-unit-vs-integration-vs-e2e-tests",
                            "type": "article"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Unit Testing (Jest/Vitest)",
                            "description": "Unit tests focus on the smallest pieces of your application—functions, pure components—in isolation. They run fast (milliseconds) and give immediate feedback when something breaks. Use Vitest (or Jest) with `describe` and `it` blocks, and assertions like `expect(...).toBe(...)`. Mock dependencies using `vi.fn()` or `jest.fn()` to isolate the code under test. For React components, unit tests often use React Testing Library, but the focus remains on testing behavior, not implementation details. A common pitfall is testing internal state or methods, which makes tests brittle. Instead, test what the user would see or do. Unit tests form the base of the pyramid because they're cheap to write and run. After learning unit testing, you'll be able to verify your logic automatically, catching bugs before they reach users.",
                            "whatToSearch": "vitest unit test react component",
                            "resources": [
                                {
                                    "title": "Jest",
                                    "url": "https://jestjs.io/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "React Testing Library",
                            "description": "React Testing Library (RTL) is the standard for testing React components. It encourages testing components as users interact with them: you find elements by accessible roles (`getByRole('button')`), text (`getByText`), or labels (`getByLabelText`). You simulate events with `fireEvent` or `userEvent`, and assert on the resulting DOM. RTL discourages testing component state or internal methods—instead, you test what the user sees. For asynchronous behavior, use `waitFor` or `findBy*` queries. A common mistake is using `getByTestId` excessively; prefer accessibility‑based queries first. RTL works with Vitest or Jest. After mastering RTL, you'll write robust component tests that ensure your UI works correctly without relying on implementation details.",
                            "whatToSearch": "react testing library best practices",
                            "resources": [
                                {
                                    "title": "React Testing Library",
                                    "url": "https://testing-library.com/react",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Integration & E2E (Cypress & Playwright)",
                            "description": "End‑to‑end (E2E) tests simulate real user journeys in a full browser environment. They run slower but catch bugs that unit tests miss, like interactions between components, real API calls, or browser‑specific issues. Cypress is developer‑friendly with a time‑travel debugger; Playwright supports multiple browsers and is faster. Write tests that `visit` a URL, `click` buttons, `type` into inputs, and assert on the DOM. For integration tests, you can mock API responses to control the environment. E2E tests should cover critical paths (login, checkout) but not every edge case. A common mistake is overusing E2E tests, which makes test suites slow. Follow the pyramid: few E2E tests, many unit tests. After learning E2E testing, you'll be able to ship with confidence, knowing your application works in a real browser.",
                            "whatToSearch": "cypress vs playwright e2e testing",
                            "resources": [
                                {
                                    "title": "Cypress",
                                    "url": "https://www.cypress.io/",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            "section": 13,
            "title": "Performance Optimization",
            "description": "Optimizing for Core Web Vitals",
            "topics": [
                {
                    "title": "Measuring Performance",
                    "description": "You can't optimize what you don't measure. Core Web Vitals are user‑centered metrics that Google uses for ranking: Largest Contentful Paint (LCP) measures loading, Interaction to Next Paint (INP) measures responsiveness, and Cumulative Layout Shift (CLS) measures visual stability. This topic teaches you to run Lighthouse audits, understand the metrics, and interpret the reports so you know exactly what to fix.",
                    "preparationIntro": {
                        "intro": "Core Web Vitals (LCP, INP/FID, CLS) measure user experience. Lighthouse audits performance and suggests fixes. Measure first, then optimize. Fast sites rank better and convert more.",
                        "points": [
                            "LCP: largest contentful paint—load speed.",
                            "INP/FID: interaction to next paint—responsiveness.",
                            "CLS: cumulative layout shift—visual stability."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Run Lighthouse and analyze Core Web Vitals",
                            "description": "Open your project in Chrome. Press F12 to open DevTools, then go to the Lighthouse tab. Choose 'Performance' and set device to mobile (or desktop). Click 'Analyze page load'. After the audit, look at the Core Web Vitals section: LCP, INP, CLS. Note the scores (good, needs improvement, poor). Scroll down to the 'Opportunities' and 'Diagnostics' sections to see specific fixes. Then, use the Performance tab to record a page load and hover over the LCP marker to see which element is the largest paint. For INP, interact with the page (click a button) while recording. This hands‑on exercise gives you the exact metrics and insights needed to start optimizing.",
                            "whatToSearch": "lighthouse performance audit core web vitals",
                            "resources": [
                                {
                                    "title": "Lighthouse",
                                    "url": "https://developer.chrome.com/docs/lighthouse/overview/",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "whatToSearch": "lighthouse core web vitals tutorial",
                    "resources": [
                        {
                            "title": "Lighthouse",
                            "url": "https://developer.chrome.com/docs/lighthouse/overview/",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Web Vitals (LCP, INP, CLS)",
                            "description": "Core Web Vitals are a set of metrics that reflect real‑world user experience. LCP (Largest Contentful Paint) measures loading performance—it should occur within 2.5 seconds of page start. It's influenced by server response, render‑blocking resources, and image sizes. INP (Interaction to Next Paint) measures responsiveness: the time from a user interaction (click, tap) to the next frame being painted. A good INP is under 200 milliseconds. CLS (Cumulative Layout Shift) measures visual stability; it tracks unexpected movement of elements. Avoid layout shifts by specifying dimensions for images, reserving space for ads, and avoiding dynamic content that pushes content down. Use the web‑vitals JavaScript library to measure these in production. A common pitfall is focusing only on lab tools (Lighthouse) and ignoring field data from real users. After mastering Web Vitals, you'll be able to diagnose and fix the most common performance bottlenecks that affect user retention and SEO.",
                            "whatToSearch": "core web vitals lcp inp cls guide",
                            "resources": [
                                {
                                    "title": "Web Vitals",
                                    "url": "https://web.dev/vitals/",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Optimization Secrets",
                    "description": "Once you've measured performance, it's time to optimize. This topic covers three powerful techniques: lazy loading and code splitting to reduce initial load, image optimization to shrink the largest assets, and minification/compression to trim down file sizes. You'll learn to implement these in your project and verify the improvements with Lighthouse.",
                    "preparationIntro": {
                        "intro": "Optimize by loading less and loading smarter. Lazy load images and routes. Code-split so users only download what they need. Minify and compress. Cache aggressively.",
                        "points": [
                            "Lazy loading: images (loading=lazy), routes (dynamic import).",
                            "Code splitting: split by route or component.",
                            "Minification, compression, caching."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Implement lazy loading for images and routes",
                            "description": "In your project, add `loading=\"lazy\"` to all `<img>` tags that are below the fold. For images that need different sizes for mobile, add `srcset` and `sizes` attributes. Then, implement route‑based code splitting: if you're using React, wrap your routes with `React.lazy(() => import('./About'))` and `<Suspense>`. In Vue, use dynamic imports in the router configuration. After implementation, open DevTools, go to the Network tab, filter by images, and scroll down—new images should load only as you scroll. Also, load your app and notice that the JavaScript bundle for other routes is downloaded only when you navigate. This step teaches you to defer non‑critical resources, dramatically improving LCP and initial load time.",
                            "whatToSearch": "react lazy loading images code splitting",
                            "resources": [
                                {
                                    "title": "Lazy Loading",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/Performance/Lazy_loading",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Optimize images with responsive formats and dimensions",
                            "description": "Take a few large images in your project and convert them to WebP using a tool like `cwebp` or an online converter. Replace the original JPEG/PNG with WebP and provide a fallback using the `<picture>` element. Set explicit `width` and `height` attributes on images to reserve space, preventing CLS. Use `srcset` to serve different sizes for different viewport widths. After optimization, run Lighthouse again and compare the LCP and image size metrics. This hands‑on task shows you how image optimization is often the biggest win for performance, especially on mobile networks.",
                            "whatToSearch": "image optimization webp srcset cls",
                            "resources": [
                                {
                                    "title": "Responsive Images",
                                    "url": "https://developer.mozilla.org/en-US/docs/Learn/HTML/Multimedia_and_embedding/Responsive_images",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Configure minification and compression for production builds",
                            "description": "In your Vite project, ensure `build.minify` is set to `'terser'` or `'esbuild'` (default). For Webpack, check that `mode: 'production'` enables minification. Now, build your project with `npm run build`. Open the generated JavaScript file in the `dist` folder—it should be minified (no whitespace, short variable names). To add compression, configure your hosting platform (Vercel, Netlify) to serve Brotli or gzip; you can test by checking the `Content-Encoding` header in DevTools. If you're running a Node server, use compression middleware. This step teaches you to reduce transfer size, which directly improves LCP.",
                            "whatToSearch": "vite terser minification brotli compression",
                            "resources": [
                                {
                                    "title": "Minification",
                                    "url": "https://terser.org/",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "whatToSearch": "frontend performance lazy loading image optimization minification",
                    "resources": [
                        {
                            "title": "Performance",
                            "url": "https://web.dev/learn/performance/",
                            "type": "course"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Lazy Loading & Code Splitting",
                            "description": "Lazy loading means deferring the loading of non‑critical resources until they're needed. For images, the native `loading=\"lazy\"` attribute tells the browser to fetch the image only when it enters the viewport. For JavaScript, code splitting with dynamic `import()` lets you split your bundle into chunks that load on demand—for example, a user visits the home page and only downloads the code for the home page, not the admin panel. In React, `React.lazy` and `<Suspense>` wrap components that should be loaded asynchronously. This reduces the initial JavaScript payload, improving LCP and time‑to‑interactive. A common mistake is lazy loading everything, which can lead to excessive network requests; split only by route or heavy features. After mastering these techniques, you'll deliver faster first loads while keeping all functionality accessible.",
                            "whatToSearch": "lazy loading images code splitting react",
                            "resources": [
                                {
                                    "title": "Lazy Loading",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/Performance/Lazy_loading",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Image Optimization",
                            "description": "Images are often the largest assets on a page. Start by choosing modern formats: WebP or AVIF compress better than JPEG or PNG. Use the `<picture>` element with `type` attributes to serve modern formats with fallbacks. Responsive images with `srcset` and `sizes` let you serve appropriately sized images for different screen resolutions. Always set explicit `width` and `height` attributes on images—this reserves space, preventing layout shifts (CLS). Compress images before uploading; tools like `sharp` or ImageOptim can reduce file size without noticeable quality loss. Lazy load images below the fold. Image optimization is a direct lever for LCP and overall page weight. After optimizing images, you'll see dramatic improvements in both lab and field metrics.",
                            "whatToSearch": "webp responsive images cls",
                            "resources": [
                                {
                                    "title": "Responsive Images",
                                    "url": "https://developer.mozilla.org/en-US/docs/Learn/HTML/Multimedia_and_embedding/Responsive_images",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Minification",
                            "description": "Minification removes unnecessary characters from code—whitespace, comments, and sometimes shortening variable names—without changing functionality. This reduces file size and download time. JavaScript minification is typically done by tools like Terser or esbuild; CSS and HTML have their own minifiers. Most bundlers (Vite, Webpack) enable minification automatically in production mode. Beyond minification, compression (gzip or Brotli) further reduces transfer size; enable it on your server or hosting platform. A common pitfall is forgetting to enable source maps for debugging minified code. After implementing minification and compression, you'll see smaller bundle sizes in the Network tab, which directly improves LCP and reduces bandwidth usage.",
                            "whatToSearch": "terser minification brotli",
                            "resources": [
                                {
                                    "title": "Minification",
                                    "url": "https://terser.org/",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            "section": 14,
            "title": "Progressive Web Apps",
            "description": "Bridging the Gap Between Web and Mobile",
            "topics": [
                {
                    "title": "PWA Fundamentals",
                    "description": "Progressive Web Apps (PWAs) combine the best of web and native apps: they are installable, work offline, and load fast. This topic introduces you to the two core technologies that make a PWA: Service Workers (which cache assets and intercept network requests) and the Web App Manifest (which enables installation). By the end, you'll be able to turn any web app into a PWA that users can add to their home screen and use even without an internet connection.",
                    "preparationIntro": {
                        "intro": "PWAs are web apps that feel like native apps: installable, offline-capable, and fast. Service Workers cache assets and enable offline. A web manifest enables 'Add to Home Screen'.",
                        "points": [
                            "Service Worker: cache assets, intercept requests, work offline.",
                            "Web Manifest: name, icons, display mode.",
                            "Installability: HTTPS, manifest, service worker."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Register a Service Worker and implement offline caching",
                            "description": "Create a simple static site (or use an existing one). In your main JavaScript file, register a service worker: `if ('serviceWorker' in navigator) { navigator.serviceWorker.register('/sw.js'); }`. Create `sw.js` with a basic cache strategy: on `install`, cache your core assets (e.g., HTML, CSS, JS); on `fetch`, respond with cached content if available, else fetch from network. After registration, go to DevTools > Application > Service Workers, verify the worker is active. Then, toggle offline mode in the Network tab and reload the page—your site should still load. Add a new file, rebuild, and see that the service worker updates only when the file changes (you may need to skip waiting). This exercise gives you hands‑on experience with the core PWA offline capability.",
                            "whatToSearch": "service worker cache offline tutorial",
                            "resources": [
                                {
                                    "title": "Service Worker",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Create a web app manifest and test installability",
                            "description": "Add a `manifest.json` file to your project root with the following: `{ \"name\": \"My App\", \"short_name\": \"App\", \"start_url\": \".\", \"display\": \"standalone\", \"icons\": [{ \"src\": \"/icon-192.png\", \"sizes\": \"192x192\", \"type\": \"image/png\" }, { \"src\": \"/icon-512.png\", \"sizes\": \"512x512\", \"type\": \"image/png\" }] }`. Link it in your HTML: `<link rel=\"manifest\" href=\"/manifest.json\">`. Serve your site over HTTPS (or localhost) and open Chrome DevTools. Go to Application > Manifest to verify the manifest is parsed correctly. Then, click the install button (if present) or look for the \"Add to Home Screen\" prompt. On mobile, you'll see an install banner; on desktop, an install icon in the address bar. Test that after installation, the app opens in standalone mode without browser chrome. This step demonstrates how PWAs become first‑class citizens on users' devices.",
                            "whatToSearch": "web app manifest pwa install",
                            "resources": [
                                {
                                    "title": "Manifest",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/Manifest",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "whatToSearch": "pwa service worker manifest offline",
                    "resources": [
                        {
                            "title": "PWA",
                            "url": "https://web.dev/learn/pwa/",
                            "type": "course"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Service Workers & Offline Flow",
                            "description": "A Service Worker is a JavaScript file that runs in the background, separate from your web page, and acts as a programmable network proxy. It intercepts fetch events and can serve cached responses, enabling offline functionality. You register it from your main thread using `navigator.serviceWorker.register()`. During the install event, you can cache static assets (like HTML, CSS, images) using the Cache API. On fetch, you implement strategies: cache‑first (return cached version, fall back to network), network‑first (try network, fall back to cache), or stale‑while‑revalidate (serve cached then update). Service Workers also enable background sync and push notifications. They only work over HTTPS (or localhost for development) for security. A common mistake is not handling updates correctly—use `skipWaiting` and `clients.claim()` to take control quickly. After mastering Service Workers, you'll build reliable apps that work anywhere, even on flaky networks.",
                            "whatToSearch": "service worker caching strategies offline",
                            "resources": [
                                {
                                    "title": "Service Worker",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Web Manifest & Installability",
                            "description": "The Web App Manifest is a JSON file that gives your app a native‑app identity. It defines the app's `name`, `short_name`, `icons` (at least 192×192 and 512×512), `start_url` (what opens when launched), `display` mode (`standalone`, `fullscreen`, `minimal-ui`), `theme_color`, and `background_color`. Link the manifest in your HTML with `<link rel=\"manifest\" href=\"/manifest.json\">`. When the manifest is present, the site is served over HTTPS, and a Service Worker is registered, the browser becomes eligible to show an install prompt (desktop) or 'Add to Home Screen' (mobile). Chrome DevTools lets you test installability and simulate installs. After installation, the app launches in its own window, and users can access it like a native app. This increases engagement and retention. A common pitfall is missing the required icons or not setting `start_url` correctly, which breaks the install prompt. After adding a manifest, your app becomes installable and feels more integrated with the device.",
                            "whatToSearch": "web app manifest install pwa",
                            "resources": [
                                {
                                    "title": "Manifest",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/Manifest",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        // =========================================================================
        // STEP 15: REAL WORLD PROJECTS
        // =========================================================================
        {
            "section": 15,
            "title": "Real World Projects",
            "description": "Apply everything you have learned by building and shipping real projects. This section guides you through creating a portfolio site, cloning a real product, building a full‑stack mini app, and deploying everything with proper documentation. The goal is to produce a set of finished, deployable projects that demonstrate your skills to potential employers.",
            "topics": [
                {
                    "title": "Real World Projects",
                    "description": "Put your skills to work by building projects you can show in your portfolio. Real projects prove you can ship: they involve design decisions, API integration, deployment, and sometimes working with others. Start with one substantial project, then add variety—a portfolio site, a clone of a real product, or a full-stack mini app. Deploy everything and write a short README. Recruiters and hiring managers look for completed work, not just coursework.",
                    "preparationIntro": {
                        "intro": "Real world projects are the best way to solidify your learning and demonstrate your skills. Build something you can deploy and show: a portfolio, a clone of a popular app, or a small full-stack project. Focus on completing and shipping, not perfection.",
                        "points": [
                            "Portfolio site: showcase your work and deploy it.",
                            "Clone a real product: e.g. Twitter clone, todo app, dashboard.",
                            "Full-stack mini project: frontend + API (or mock).",
                            "Deploy, document, and add to your resume and GitHub."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Plan and scope your first real project",
                            "description": "Choose a project idea that matches your current skill level: a personal portfolio site, a clone of a familiar app (like Twitter or Trello), or an app that fetches data from a public API (weather, movies). Write down the core features—aim for 3–5, no more. For example, if you choose a portfolio: a hero section, a projects grid, a contact form, and responsiveness. If you choose a clone: list display, add/edit/delete functionality, and local storage. Define a clear scope so you don't get overwhelmed. Create a new Git repository and initialize it with a README that describes your project idea. By the end, you'll have a concrete plan and a version‑controlled project to build on.",
                            "whatToSearch": "frontend project scope planning beginner",
                            "resources": [
                                {
                                    "title": "Project Ideas",
                                    "url": "https://github.com/florinpop17/app-ideas",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Build and deploy your portfolio site",
                            "description": "Create a portfolio site using your chosen stack (HTML/CSS/JS, React, or Vue). Include a short bio, your skills, and links to your GitHub and any social profiles. Most importantly, add a 'Projects' section where you will list your finished projects. Build the site locally, test responsiveness, and then push to a GitHub repository. Deploy to Vercel or Netlify by connecting the repo and following the deploy steps. After deployment, add the live URL to your GitHub repository description and to your portfolio itself. This step gives you a permanent home for all future projects and a professional online presence.",
                            "whatToSearch": "frontend portfolio deploy vercel netlify",
                            "resources": [
                                {
                                    "title": "Vercel",
                                    "url": "https://vercel.com/docs",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Build a clone of a real product to practice component design",
                            "description": "Pick a product you use regularly (e.g., Twitter feed, Trello board, Netflix browse) and build a simplified version. Focus on a subset of features—for a Twitter clone, implement a tweet list, compose tweet, and like functionality. Use your framework of choice and style with Tailwind or custom CSS. Use local storage or a mock API (like JSON Server) to persist data. After completing, deploy the clone to Vercel/Netlify and update your portfolio with a link. This project will demonstrate your ability to reverse‑engineer UI and state management, which is highly valued by employers.",
                            "whatToSearch": "react twitter clone tutorial",
                            "resources": [
                                {
                                    "title": "App Ideas",
                                    "url": "https://github.com/florinpop17/app-ideas",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Create a full‑stack mini app with API integration",
                            "description": "Build a small full‑stack application: either consume a public API (like a weather app) or create your own simple backend using Node/Express or a serverless function. Examples: a note‑taking app with CRUD operations, a dashboard that displays data from an external API, or a simple e‑commerce cart. Implement loading states, error handling, and responsive design. Deploy both frontend and backend (if custom) to platforms like Vercel, Netlify, or Render. Write a clear README explaining the tech stack and how to run it locally. This project proves you understand the full flow from UI to data and are ready for real‑world development.",
                            "whatToSearch": "full stack react express crud tutorial",
                            "resources": [
                                {
                                    "title": "Fetch API",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "whatToSearch": "frontend real world projects portfolio deploy",
                    "resources": [
                        {
                            "title": "App Ideas",
                            "url": "https://github.com/florinpop17/app-ideas",
                            "type": "article"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Portfolio & Personal Site",
                            "description": "Your portfolio site is your digital resume. It should include a short bio, your skills, and a list of your projects—each with a live link and a link to the code (GitHub). Keep the design clean and simple; prioritize performance and accessibility. Use semantic HTML, ensure it's responsive, and test on mobile and desktop. You can build it with plain HTML/CSS/JS, React, or Vue—whatever you're comfortable with. Deploy it to Vercel or Netlify (free). A common mistake is making the portfolio too flashy or forgetting to update it with new projects. After launching, keep your portfolio current; it's often the first thing recruiters see. A well‑crafted portfolio shows you can ship a finished product, which is often more important than any single line of code.",
                            "whatToSearch": "frontend developer portfolio design",
                            "resources": [
                                {
                                    "title": "Portfolio",
                                    "url": "https://web.dev/learn/design/",
                                    "type": "course"
                                }
                            ]
                        },
                        {
                            "title": "Cloning a Real Product",
                            "description": "Cloning an existing product (like Twitter, Trello, or Netflix) is one of the best ways to learn real‑world development. You practice breaking down a UI into components, managing state, handling user interactions, and often dealing with local storage or a mock API. Focus on a subset of features: for a Twitter clone, start with displaying tweets, adding a tweet, and liking. For a Trello clone, implement boards, lists, and cards with drag‑and‑drop. Use your framework of choice and style with Tailwind or custom CSS. Document your work—what features you implemented and what you skipped. This project teaches you to reverse‑engineer complex UIs and builds confidence to tackle any design thrown at you.",
                            "whatToSearch": "clone twitter trello frontend project",
                            "resources": [
                                {
                                    "title": "App Ideas",
                                    "url": "https://github.com/florinpop17/app-ideas",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Full-Stack Mini Project",
                            "description": "A full‑stack project shows that you understand the entire flow from UI to data. Options include a note‑taking app with CRUD operations (using a simple Node/Express backend), a weather dashboard that calls a public API, or a task manager with user authentication. You'll practice setting up a backend (or using a BaaS like Firebase), handling HTTP requests, managing loading and error states, and deploying both frontend and backend. Even a small full‑stack project demonstrates that you can work across the stack and are ready for roles that require integration with APIs. A common pitfall is making the backend overly complex—start with a simple REST API and add features incrementally.",
                            "whatToSearch": "full stack project react node express",
                            "resources": [
                                {
                                    "title": "Fetch API",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Showcasing & Deploying",
                            "description": "Shipping matters. Every project you build should be deployed with a live URL. Use Vercel, Netlify, or GitHub Pages—they offer free hosting and automatic deploys from Git. Write a README that explains what the project does, how to run it locally, the tech stack used, and includes screenshots. Add the live link and the GitHub repo link to your portfolio. Use Git with clear commit messages and keep your repository clean. Employers and recruiters value completed, deployed projects over half‑finished ones. A single polished, deployed project is worth more than several incomplete ones. After shipping, share your work on LinkedIn or Twitter to get feedback and build your network.",
                            "whatToSearch": "deploy frontend project portfolio README",
                            "resources": [
                                {
                                    "title": "Vercel",
                                    "url": "https://vercel.com/docs",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                }
            ]
        }
    ]
};

