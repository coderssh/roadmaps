import { Roadmap } from '@/types/roadmap';

export const nodejsRoadmap: Roadmap = {
    "slug": "nodejs",
    "title": "Node.js Roadmap",
    "description": "Master Node.js with a practical roadmap covering JavaScript runtime, APIs, databases, authentication, testing, and deployment for real-world backend jobs.",
    "type": "technology",
    "introduction": {
        "whatIs": "Node.js is a JavaScript runtime built on Chrome's V8 engine. It lets you run JavaScript on the server, build REST APIs, real-time apps, and backend services. Node uses non-blocking I/O and an event-driven model, making it efficient for scalable server-side applications.",
        "whyNeeded": "Node.js powers millions of backend services and is the foundation for Express, NestJS, and full-stack JavaScript. Learning Node sets you up for backend roles, full-stack development, and modern DevOps. Most JavaScript developers need Node for APIs, tooling, and server-side logic.",
        "technologies": [
            "Node.js Runtime",
            "Express & Middleware",
            "Databases & ORMs",
            "Auth & Security",
            "REST APIs",
            "Testing & Deployment"
        ],
        "introStatement": "Follow this 10-section Node.js roadmap from basics to production—with preparation steps, extended descriptions, and curated resources for each topic."
    },
    "seo": {
        "title": "Node.js Roadmap: Learn Backend Development Step by Step | Coders.sh",
        "description": "Master Node.js with a practical roadmap covering JavaScript runtime, APIs, databases, authentication, testing, and deployment for real-world backend jobs.",
        "keywords": [
            "Node.js roadmap",
            "learn Node.js",
            "Node.js tutorial",
            "Node.js backend",
            "Express.js",
            "Node.js course",
            "Node.js learning path",
            "backend development Node.js",
            "Node.js MongoDB",
            "Node.js REST API",
            "Socket.io Node.js",
            "Node.js JWT authentication",
            "Node.js deployment"
        ],
        "timeRequired": "P10W",
        "faqs": [
            {
                "question": "What is Node.js?",
                "answer": "Node.js is a JavaScript runtime that allows you to run JavaScript outside the browser, mainly on the server. It is built on Chrome’s V8 engine and is widely used to create backend applications such as REST APIs, real-time services, and scalable web servers. With Node.js, developers can use JavaScript for both frontend and backend, making development faster and more consistent across the entire application stack."
            },
            {
                "question": "How long does it take to learn Node.js?",
                "answer": "The time required to learn Node.js depends on your goals, your current skill level, and how much time you can consistently spend practicing. If you already know JavaScript and can dedicate regular time, you may understand core concepts like modules, file handling, and building APIs within a few weeks. Gaining confidence with databases, authentication, error handling, and real-world production practices usually takes a few months of steady hands-on learning."
            },
            {
                "question": "What will I learn in the Node.js roadmap?",
                "answer": "You will learn how Node.js works internally, how to build server-side applications, and how to handle asynchronous operations efficiently. The learning includes working with modules, the file system, environment variables, events, and streams. You will also gain experience building APIs, connecting databases, implementing authentication, securing applications, handling real-time communication, writing tests, managing logs, and deploying applications in real-world environments."
            },
            {
                "question": "Is Node.js enough for a backend job?",
                "answer": "Node.js is a strong foundation for backend development and is widely used in production systems. However, backend roles usually require more than just the runtime. You are expected to understand databases, API design, authentication, security, testing, and deployment workflows. When combined with these skills, Node.js is more than sufficient to qualify for many backend and full-stack roles."
            },
            {
                "question": "Should I learn JavaScript before Node.js?",
                "answer": "Yes, learning JavaScript first is important because Node.js is essentially JavaScript running on the server. You should be comfortable with variables, functions, objects, promises, async/await, and basic error handling. A solid JavaScript foundation makes Node.js much easier to learn and helps you write clean, reliable backend code."
            },
            {
                "question": "What is the best Node.js framework?",
                "answer": "There is no single best framework, as each serves different needs. Express is widely used because it is simple, flexible, and beginner-friendly. NestJS is popular for larger applications that benefit from structure and TypeScript support. Fastify focuses on performance and speed. Many developers start with Express and later explore other frameworks as their requirements grow."
            },
            {
                "question": "Does Node.js support real-time features and GraphQL?",
                "answer": "Yes, Node.js is well-suited for real-time applications and supports GraphQL effectively. It is commonly used to build chat apps, live notifications, dashboards, and streaming services. GraphQL can be used alongside or instead of REST APIs to give clients more control over the data they request, making Node.js a flexible choice for modern backend systems."
            }
        ],
    },
    "goalWhy": {
        "frontend-dev": "As a frontend developer, most of your day-to-day work may happen in React, Vue, or another UI framework, but Node.js is still part of your workflow more often than it appears. You rely on it for running build tools, package managers, local dev servers, and API proxies. Understanding Node.js helps you read backend error messages, debug failed API calls, and communicate more clearly with backend teams. You do not need to become a backend specialist, but having comfort with Node.js removes friction and makes you a more effective and independent frontend engineer.",
        "backend-dev": "As a backend developer, Node.js is a core technology for building scalable APIs, background workers, integrations, and real-time systems using JavaScript. Learning Node.js deeply helps you understand how asynchronous code executes, how to structure services, and how to handle data, authentication, and errors reliably. This knowledge prepares you to design, ship, and maintain production-grade services, make architectural tradeoffs, and debug issues under real load rather than relying only on tutorials or frameworks.",
        "fullstack-dev": "As a fullstack developer, Node.js acts as the bridge between your frontend and backend responsibilities. It allows you to use the same language for UI logic, server APIs, middleware, authentication, and database access. This consistency reduces context switching and helps you reason about the entire system end to end. With Node.js, you can own complete features—from request handling to persistence to deployment—and understand how changes on one side of the stack affect the other.",
        "mobile-dev": "As a mobile developer, you may focus primarily on native platforms or cross-platform frameworks, but most mobile apps depend on backend services built with Node.js or similar technologies. Having a working knowledge of Node.js helps you debug API issues, understand server responses, and collaborate more effectively with backend teams. It also makes it easier to run local tooling, scripts, and development servers that many mobile workflows depend on. Deep expertise is optional unless you also contribute to server-side code.",
        "data-analyst": "As a data analyst, Node.js is generally not part of your core toolkit. Your work is usually centered on SQL, spreadsheets, dashboards, and analysis tools. However, a basic understanding of how APIs work and how data is served can be helpful when coordinating with engineering teams or requesting data extracts. For most analyst roles, learning Node.js is optional and should not replace time spent strengthening analytical and communication skills.",
        "data-engineer": "As a data engineer, your primary focus is typically on data pipelines, storage systems, SQL, and processing frameworks. Node.js may appear in lightweight services, internal tools, or API layers that expose data to other teams. Learning Node.js can be useful if your organization uses JavaScript for small services or orchestration, but it is not always essential. Treat it as a complementary skill unless your role explicitly requires building Node-based services.",
        "ml-engineer": "As an ML engineer, most of your effort goes into model development, training, evaluation, and deployment using Python and specialized ML tools. Node.js occasionally appears in dashboards, product integrations, or lightweight serving layers, but deep knowledge is rarely required. A high-level understanding of APIs and request handling is usually sufficient unless your production environment relies heavily on Node.js for model serving or coordination.",
        "frontend-interviews": "Frontend interviews may touch on Node.js in limited ways, such as npm scripts, environment variables, or how a frontend application communicates with an API during development. While this roadmap goes deeper than most frontend-only interviews require, understanding the basics can help you answer confidently and avoid confusion. For frontend roles, strong fundamentals in HTML, CSS, JavaScript, and UI architecture still matter the most.",
        "backend-interviews": "Backend interviews for Node.js roles expect more than surface-level familiarity. You are often asked about asynchronous behavior, the event loop, middleware patterns, API design, database interactions, authentication flows, and testing strategies. This knowledge helps you explain decisions, discuss tradeoffs, and demonstrate real-world experience. Practicing with Node.js prepares you to speak from hands-on understanding rather than memorized answers.",
        "data-interviews": "Data-focused interviews prioritize SQL, data modeling, statistics, experimentation, and clear communication. Node.js and backend frameworks are rarely part of the evaluation. You can safely skip learning Node.js unless you are intentionally moving toward a role that involves building data services or APIs using JavaScript."
    },
    "sections": [
        {
            "section": 1,
            "title": "Node.js Fundamentals",
            "description": "Introduction to the Runtime, npm, Modules, and Environment Setup",
            "topics": [
                {
                    "title": "Getting started with Node.js",
                    "preparationSlug": "nodejs/getting-started",
                    "goals": [
                        "backend-dev",
                        "fullstack-dev",
                        "frontend-dev",
                        "backend-interviews"
                    ],
                    "difficulty": "beginner",
                    "numberOfHours": 4,
                    "tags": [
                        "Explain what Node.js is in one clear mental model",
                        "Connect V8 and the event loop to real server behavior",
                        "Verify your setup by running small Node commands locally"
                    ],
                    "whatToSearch": "what is node js used for with examples",
                    "preparationIntro": {
                        "intro": "Node.js lets you run JavaScript on the server. Understand what it is, why it is popular for backend development, and what you can build with it.",
                        "points": [
                            "Node.js is JavaScript outside the browser.",
                            "It uses non-blocking I/O and event-driven architecture.",
                            "You can build APIs, real-time apps, and CLI tools."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Discover what Node.js is by exploring the runtime and core modules",
                            "description": "Your goal is to form a concrete understanding of Node.js as a runtime. Start by confirming your installation: open a terminal and run `node -v` and `npm -v`. Then launch the Node REPL by typing `node`. In the REPL, try simple JavaScript expressions to see how they evaluate. Next, experiment with built-in modules that Node provides without any installation. Use `const os = require('os');` and call `os.platform()` to see your operating system. Similarly, use `const path = require('path');` and try `path.join('users', 'documents', 'file.txt')` to understand safe path handling. After these interactive tests, exit the REPL with `.exit`. Now write a 5‑8 sentence summary in your own words. Explain that Node.js uses the V8 engine to run JavaScript outside the browser, and that it comes with built‑in modules (`fs`, `http`, `crypto`, etc.) that give it capabilities like file system access and networking. This hands‑on exploration gives you a solid foundation for everything you will build next.",
                            "whatToSearch": "how does node js work simple explanation",
                            "resources": [
                                {
                                    "title": "Introduction to Node.js",
                                    "url": "https://nodejs.org/en/learn/getting-started/introduction-to-nodejs",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Understand why Node.js is a good fit for I/O‑heavy applications",
                            "description": "Node.js shines when your application does a lot of waiting—for example, waiting for a database query, an external API, or a file read. To see this in action, create a small script that simulates multiple tasks: use `setTimeout` to mimic a slow database call and immediately run another quick calculation. Run the script and notice that the quick calculation finishes without waiting for the timer to complete. This illustrates non‑blocking I/O. After running the script, write a short explanation: describe what non‑blocking I/O means in plain language, explain how the event loop allows Node.js to handle many concurrent operations, and list at least two kinds of backends where this is beneficial (for example, a REST API that handles many users, or a real‑time chat server). Finally, add one sentence about CPU‑heavy tasks—Node.js is not ideal for those because they block the event loop. This exercise connects the theoretical advantage to a concrete demonstration, making it easier to remember.",
                            "whatToSearch": "real world node js projects examples",
                            "resources": [
                                {
                                    "title": "Use Cases",
                                    "url": "https://www.geeksforgeeks.org/nodejs-use-cases/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Plan a small Node.js project you can build and run yourself",
                            "description": "Turn the question “what can you do with Node.js?” into an actionable plan. Choose one small project that you could complete in a single coding session. For instance, a local HTTP server that returns JSON from a hardcoded array, or a command‑line tool that reads a file and outputs a transformed version. Write down the specifics: what will be the entry file (e.g., `index.js`), which core modules you will use (e.g., `http` for the server, `fs` and `path` for file handling), and what inputs you need to provide (e.g., a URL path, a command‑line argument). Create a success checklist: start the server, call it with `curl` or a browser, check that the response has the correct JSON shape. Also, plan how you will handle a failure—for example, if a required file is missing, return a friendly error message. Finally, write a short “next steps” list (like adding another endpoint, connecting a database later, or adding logging). This planning transforms abstract ideas into concrete code and prepares you to move from learning to building.",
                            "whatToSearch": "how to run node js file in terminal windows mac",
                            "resources": [
                                {
                                    "title": "Getting Started",
                                    "url": "https://nodejs.org/en/learn/getting-started/introduction-to-nodejs",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "What is Node.js?",
                            "url": "https://nodejs.org/en/learn/getting-started/introduction-to-nodejs",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "What is Node.js?",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "frontend-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "beginner",
                            "numberOfHours": 1,
                            "tags": [
                                "Define Node.js as a JavaScript runtime",
                                "Identify V8 as the engine and list core built‑ins",
                                "Compare Node.js environment to browser JavaScript"
                            ],
                            "description": "Node.js is a runtime that lets you run JavaScript code outside of a web browser. It uses Google's V8 engine, the same engine that powers Chrome, to execute your code. But unlike a browser, Node.js gives you access to system-level features such as the file system, networking, and operating system information through built-in modules like `fs`, `http`, and `os`. This makes it possible to build server-side applications, command-line tools, and automation scripts using the same language you already know from front‑end development. Node.js is designed around non‑blocking I/O and an event‑driven architecture, which means it can handle many concurrent operations efficiently without waiting for slow tasks to finish. Understanding these basics helps you realize why Node.js is so popular for building fast, scalable back‑end services and why it behaves differently from the JavaScript you write for the browser.",
                            "whatToSearch": "node js what is it how it works for beginners",
                            "preparationSteps": [
                                {
                                    "title": "Document the Node.js runtime in your own words",
                                    "description": "Open your terminal and run `node -v` to confirm Node is installed. Then, start the REPL by typing `node`. In the REPL, test a few simple JavaScript statements to see immediate output. Next, require a core module like `os` by typing `const os = require('os');` and then `os.platform()` to see your operating system. Do the same with `path` to see how it joins file paths. After this hands‑on exploration, write a paragraph in your own words explaining what runs your JavaScript (V8), where it runs (outside the browser), and what kind of capabilities Node provides that browsers do not. Compare your description with the official documentation and refine it until you are comfortable. The goal is to create a clear, personal definition of Node.js that you can recall when you start building servers and scripts.",
                                    "whatToSearch": "node js vs javascript in browser difference",
                                    "resources": [
                                        {
                                            "title": "Node Overview",
                                            "url": "https://www.geeksforgeeks.org/introduction-to-nodejs/",
                                            "type": "article"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Node Overview",
                                    "url": "https://www.geeksforgeeks.org/introduction-to-nodejs/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Why is Node.js useful?",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "frontend-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "beginner",
                            "numberOfHours": 1,
                            "tags": [
                                "Describe how non‑blocking I/O improves server throughput",
                                "Explain npm’s role in accelerating development",
                                "Identify when Node.js is a good or bad fit for a project"
                            ],
                            "description": "Node.js shines in situations where your application spends a lot of time waiting for external resources—like a database query, a file read, or an API call. Because Node.js uses non‑blocking I/O and an event loop, it can continue handling other requests while waiting for those slow operations to finish. This makes it very efficient for building high‑traffic web servers, real‑time applications (such as chat or gaming servers), and microservices that need to handle many concurrent connections with low overhead. The massive npm ecosystem is another huge benefit: you can find ready‑made packages for almost everything, from authentication to image processing, saving you weeks of development. However, Node.js is not ideal for CPU‑intensive tasks like video encoding or complex mathematical calculations, because those would block the event loop and degrade performance for all users. Knowing these tradeoffs helps you choose the right tool for each job.",
                            "whatToSearch": "node js use cases advantages disadvantages",
                            "preparationSteps": [
                                {
                                    "title": "Summarize fit and non-fit scenarios for Node.js",
                                    "description": "Create a list of application types where Node.js is commonly used, such as REST APIs, real‑time dashboards, and command‑line tools. For each type, note why the non‑blocking I/O model is beneficial. Then, think of scenarios where Node.js might not be the best choice—for example, a machine learning pipeline or a CPU‑heavy image processing service—and explain why. For each item, tie your reasoning to specific characteristics like I/O‑bound vs CPU‑bound work. Write your summary in a text file or notebook. This exercise forces you to think critically about the strengths and weaknesses of Node.js, which is exactly the kind of decision‑making you will need when designing systems later on.",
                                    "whatToSearch": "when to use node js vs other backends",
                                    "resources": [
                                        {
                                            "title": "Why Node",
                                            "url": "https://www.simplilearn.com/tutorials/nodejs-tutorial/what-is-nodejs",
                                            "type": "article"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Why Node",
                                    "url": "https://www.simplilearn.com/tutorials/nodejs-tutorial/what-is-nodejs",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "What can you do with Node.js?",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "frontend-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "beginner",
                            "numberOfHours": 1,
                            "tags": [
                                "Enumerate common Node.js project types",
                                "Map project ideas to core Node modules",
                                "Define a simple, executable Node.js exercise"
                            ],
                            "description": "Node.js is incredibly versatile. You can build web servers that handle HTTP requests and return JSON data—the foundation of modern APIs. You can create real‑time applications like chat rooms or collaborative editing tools using WebSockets. Node.js is also a great tool for writing command‑line utilities: scripts that process files, download data, or automate repetitive tasks. In full‑stack development, Node.js often serves as the backend layer that talks to a database, runs business logic, and authenticates users. Even front‑end build tools like webpack and Vite are built on Node.js. By starting with a small, concrete project, you’ll quickly understand how a Node.js program is structured, how to import modules, and how to handle input and output. This hands‑on experience is the best way to internalize the concepts and prepare for more complex projects.",
                            "whatToSearch": "node js project ideas for beginners",
                            "preparationSteps": [
                                {
                                    "title": "Define a minimal project scope for practice",
                                    "description": "Choose a small project you can complete in one sitting. For example, create a simple REST API that returns a list of items from a hardcoded array, or a command‑line tool that reads a text file and outputs the number of lines. Write down exactly what the project will do: what is the input (e.g., a URL path, a command‑line argument), what is the output (e.g., JSON, a printed message), and what core modules you will need (e.g., `http`, `fs`, `path`). Then, list the steps to verify it works: start the server, call it with a browser or `curl`, check the response. Also plan how to handle errors, like a missing file or an invalid request. This planning exercise helps you move from vague ideas to executable code and ensures you have a clear path forward when you start writing the actual script.",
                                    "whatToSearch": "easy node js project ideas for portfolio",
                                    "resources": [
                                        {
                                            "title": "Use Cases",
                                            "url": "https://www.geeksforgeeks.org/nodejs-use-cases/",
                                            "type": "article"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Use Cases",
                                    "url": "https://www.geeksforgeeks.org/nodejs-use-cases/",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Setting up Node.js Environment",
                    "preparationSlug": "nodejs/environment-setup",
                    "goals": [
                        "backend-dev",
                        "fullstack-dev",
                        "frontend-dev",
                        "backend-interviews"
                    ],
                    "difficulty": "beginner",
                    "numberOfHours": 4,
                    "tags": [
                        "Install Node.js with a reliable, repeatable checklist",
                        "Pin and switch Node versions per project without confusion",
                        "Configure runtime settings using argv, env, and dotenv safely"
                    ],
                    "whatToSearch": "how to install node js and npm on windows step by step",
                    "preparationIntro": {
                        "intro": "Install Node.js and npm, use the REPL for quick tests, and create your first HTTP server.",
                        "points": [
                            "Install Node from nodejs.org or nvm.",
                            "npm comes with Node for package management.",
                            "Use the built-in http module for a simple server."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Install Node.js LTS and confirm node -v and npm -v",
                            "description": "Open a fresh terminal and install Node.js LTS (or your chosen baseline) using the official installer or a version manager. Immediately run `node -v` and `npm -v` in that same terminal and record the versions. If your next command fails, treat it as a learning event: copy the exact error text into notes (for example, command not found, EACCES, or permission prompts) and identify whether PATH, shell integration, or an antivirus restriction is the cause. Then run one harmless npm command such as `npm config get prefix` to confirm npm is pointing at the expected folder. Finally, add a short “setup checklist” note: OS, install method, expected install location, and the two version strings. That note becomes your fast reference when a future project tutorial says “run npm install” and your environment behaves differently. This step builds the foundation for all later topics because Express, testing, and deployment depend on a consistent toolchain.",
                            "whatToSearch": "node -v npm -v not working fix",
                            "resources": [
                                {
                                    "title": "Installation",
                                    "url": "https://nodejs.org/en/download/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Switch Node versions with nvm/fnm and verify .nvmrc behavior",
                            "description": "Install `nvm` or `fnm`, then install two separate Node versions (one you will keep and one you will switch away from). Create a small test project folder and add a `.nvmrc` (or the supported equivalent) that pins the version you want for that folder. In one terminal session, switch to the pinned version and run `node -v` to prove you are using the expected runtime. Switch to the other installed version and run `node -v` again to see the change. If your shell does not pick up version changes, record the exact troubleshooting steps you took (for example, reloading the terminal, enabling shell integration, or adjusting how the tool hooks into your prompt). Repeat once more and verify that the project-level pin stays correct after you reopen the terminal. This practice prevents environment drift and makes it safe to follow tutorials that require specific Node versions.",
                            "whatToSearch": "node js create simple http server example",
                            "resources": [
                                {
                                    "title": "First Server",
                                    "url": "https://nodejs.org/en/learn/getting-started/introduction-to-nodejs",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Complete a short REPL exercise and exit cleanly",
                            "description": "Start the Node REPL, run a simple expression (such as checking a function result or doing a small calculation), and then require or import one core module to confirm what it exports. Use the REPL to try one or two “tiny questions” you would otherwise search for, like how `path.join` behaves or what `os.cpus()` returns in your machine. Make sure you exit cleanly using the REPL exit command and then reopen it once more to confirm you can repeat the process quickly. Finally, write a tiny script file that repeats one REPL action (for example, a script that prints the same `path` result). This connects interactive exploration to real code, so you can confidently move from experimenting in the terminal to committing a script you can run later.",
                            "whatToSearch": "how to use dotenv in node js express",
                            "resources": [
                                {
                                    "title": "dotenv",
                                    "url": "https://www.npmjs.com/package/dotenv",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Run a minimal HTTP server and troubleshoot one listener error",
                            "description": "Create `server.js` using Node’s built-in `http` module: create a listener, choose a port, and respond with a message. Start the server, open `http://localhost:PORT` in a browser or use `curl`, and verify the response body matches what you coded. Change the message once and confirm hot reload is not happening automatically (so you learn the need to restart when you edit). Next, intentionally reproduce a common issue by reusing a port that is already in use, then stop the server and fix the problem by changing ports or stopping the competing process. Write down what the error message said and how you solved it. Close the server with Ctrl+C. This creates a practical mental model for what Express later layers on top: HTTP request routing and response sending."
                        },
                        {
                            "title": "Write a CLI that prints argv and reads PORT from env",
                            "description": "Create a small Node script that prints a subset of `process.argv` values (such as the arguments after the script name) and reads a configuration value from `process.env`, for example `PORT` or `NODE_ENV`. Run the script multiple times: once with different CLI arguments, once with the environment variable set, and once without it to confirm the fallback behavior. Make sure you run commands in the terminal where you expect those env vars to exist, and document the differences if you use a different terminal window or IDE shell. If you encounter issues, copy the exact error output and adjust your command syntax. The deliverable is simple but important: you should be able to explain which values came from argv versus which came from env, and you should be confident that you can pass flags and keep runtime configuration out of the code."
                        },
                        {
                            "title": "Wire dotenv and verify .env.example plus gitignore",
                            "description": "Install `dotenv`, create a `.env` file with placeholder values, and create a `.env.example` file containing the required keys so teammates know what to create. Add `.env` to `.gitignore` and verify it is not tracked. Then wire dotenv into your entry file so the app loads the `.env` values at startup, and print a non-secret value (such as `PORT`) to prove that configuration is coming from the environment. Run your script at least twice: once with `.env` present and once after temporarily changing a value to confirm it really updates. If something fails, capture the error (missing file, encoding issues, or ordering problems) and note what you changed. Finally, write a short rule for yourself: dotenv is for local development, while production platforms inject environment variables directly. This prevents accidental secret leakage and keeps configuration predictable across environments."
                        }
                    ],
                    "resources": [
                        {
                            "title": "Installation",
                            "url": "https://nodejs.org/en/download/",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Installing Node.js and npm",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "frontend-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "beginner",
                            "numberOfHours": 1,
                            "tags": [
                                "Select the correct Node.js version (LTS) for stability",
                                "Verify installation with terminal commands",
                                "Troubleshoot common PATH and permission errors"
                            ],
                            "description": "Installing Node.js and npm is the first step toward building any Node.js application. It’s important to choose the right version: LTS (Long Term Support) is recommended for most learners because it’s stable, well‑tested, and what most tutorials and companies use. After downloading the installer from nodejs.org or using a package manager, you must verify that `node` and `npm` are accessible from your terminal. Run `node -v` and `npm -v` to confirm the installed versions. A common pitfall is that your terminal’s PATH may not include the Node binaries, leading to “command not found” errors. You can check by opening a new terminal window and repeating the commands. If you encounter permission errors, you may need to adjust folder ownership or reinstall using a version manager like nvm. This verification step ensures you have a solid foundation before you start coding, and it’s a skill you’ll use on every new machine you set up.",
                            "whatToSearch": "how to install node js and npm on windows mac linux",
                            "preparationSteps": [
                                {
                                    "title": "Verify installation with a two-command checklist",
                                    "description": "Open your terminal and run `node -v` and `npm -v`. Write down the exact version numbers you see. Next, run `npm config get prefix` to see where npm installs global packages. If any of these commands produce an error, copy the error message exactly and try to diagnose the cause. Common issues include: the terminal not being restarted after installation, the Node installation not being added to PATH, or permission problems. If everything works, create a small text file called `setup-notes.txt` and record the steps you took, the versions, and any errors you encountered. This checklist will help you later when you need to reproduce the setup on another computer or when you encounter a similar problem in a CI environment.",
                                    "whatToSearch": "npm command not found after installing node",
                                    "resources": [
                                        {
                                            "title": "Setup Guide",
                                            "url": "https://www.w3schools.com/nodejs/nodejs_get_started.asp",
                                            "type": "article"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Setup Guide",
                                    "url": "https://www.w3schools.com/nodejs/nodejs_get_started.asp",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using nvm or fnm for version management",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "frontend-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "beginner",
                            "numberOfHours": 1,
                            "tags": [
                                "Install multiple Node versions with a version manager",
                                "Switch between versions per project using .nvmrc",
                                "Resolve version‑related dependency conflicts"
                            ],
                            "description": "Different projects often require different versions of Node.js. For example, an older project might need Node 14, while a newer one works best with Node 18. Version managers like nvm (Node Version Manager) for macOS/Linux or fnm (fast Node Manager) for all platforms let you install and switch between versions easily without uninstalling the global one. The key skill is making version selection project‑specific: by creating a `.nvmrc` file in your project root containing the desired version, you can run `nvm use` (or `fnm use`) to automatically switch to that version. This ensures that every developer on the team uses the same runtime, avoiding the “works on my machine” problem. Practicing this workflow now will save you hours of debugging when you encounter version mismatches later, especially when following tutorials that assume a specific Node version.",
                            "whatToSearch": "how to switch node version per project nvm",
                            "preparationSteps": [
                                {
                                    "title": "Practice installing and selecting one extra Node version",
                                    "description": "If you haven’t already, install nvm or fnm using the instructions from their official repositories. Then install two Node versions: for example, `nvm install 18` and `nvm install 20`. Use `nvm list` to see all installed versions. Switch to version 18 with `nvm use 18` and run `node -v` to confirm. Then switch back to 20. Next, create a new folder and add a file named `.nvmrc` containing the text `18`. In that folder, run `nvm use` (or `fnm use`) and verify that the terminal automatically switches to Node 18. Close the terminal, reopen it, navigate to the folder, and run `nvm use` again to ensure the version sticks. This exercise gives you hands‑on experience with version management, a skill that is crucial when collaborating on projects with specific runtime requirements.",
                                    "whatToSearch": "nvm use vs nvm install difference",
                                    "resources": [
                                        {
                                            "title": "nvm",
                                            "url": "https://github.com/nvm-sh/nvm",
                                            "type": "documentation"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "nvm",
                                    "url": "https://github.com/nvm-sh/nvm",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Understanding the REPL",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "frontend-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "beginner",
                            "numberOfHours": 1,
                            "tags": [
                                "Use the REPL to quickly test JavaScript expressions",
                                "Inspect module exports interactively",
                                "Transition from REPL experiments to script files"
                            ],
                            "description": "The Node.js REPL (Read‑Eval‑Print Loop) is an interactive environment where you can type JavaScript code and see the result immediately. It’s perfect for experimenting with syntax, testing small snippets, and exploring built‑in modules without creating files. You can start it by simply typing `node` in your terminal. Inside the REPL, you can run any JavaScript expression, assign variables, and require modules. For example, `const os = require('os');` followed by `os.cpus()` will show your CPU info. This tool helps you build confidence with Node.js and understand how modules behave before you write them into a script. A common workflow is to prototype a few lines in the REPL, then copy the working code into a `.js` file. Mastering the REPL makes you more productive and reduces the need to search for simple answers online.",
                            "whatToSearch": "node repl tutorial and examples",
                            "preparationSteps": [
                                {
                                    "title": "Complete a short REPL-only exercise list",
                                    "description": "Open your terminal and run `node`. Now perform the following tasks: 1) Compute 15 * 3.5 and see the result. 2) Define a function that adds two numbers and call it. 3) Require the `path` module and use `path.join()` to combine 'users', 'documents', and 'file.txt'. 4) Require the `os` module and print the system’s total memory using `os.totalmem()`. After each step, note what you see. When you finish, type `.exit` to leave the REPL. Then, reopen the REPL and repeat the same steps to ensure you remember how to do them. Finally, create a file named `repl-experiments.js` and copy the code you ran in the REPL (except the `require` lines) into it. Run the file with `node repl-experiments.js` and compare the output to what you saw in the REPL. This connects interactive learning to reusable scripts.",
                                    "whatToSearch": "node repl require module example",
                                    "resources": [
                                        {
                                            "title": "REPL",
                                            "url": "https://www.geeksforgeeks.org/node-js-repl-read-eval-print-loop/",
                                            "type": "article"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "REPL",
                                    "url": "https://www.geeksforgeeks.org/node-js-repl-read-eval-print-loop/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Creating Your First Server",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "frontend-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "beginner",
                            "numberOfHours": 1,
                            "tags": [
                                "Build a basic HTTP server using Node's `http` module",
                                "Understand request/response lifecycle",
                                "Diagnose and fix common server errors like EADDRINUSE"
                            ],
                            "description": "Creating an HTTP server with Node’s built‑in `http` module is the first step toward building web applications. The `http` module allows you to create a server that listens for incoming requests and sends back responses. This exercise strips away the complexity of frameworks like Express and shows you the raw mechanics: a request object containing details about the client’s request, and a response object you use to set headers and send data. You’ll learn how to specify a port, start the server, and handle a simple GET request. This is also a great opportunity to practice troubleshooting: what happens when you try to start two servers on the same port? You’ll encounter the “EADDRINUSE” error and learn how to resolve it. Mastering these basics makes you much more confident when you later use Express, because you’ll understand what’s happening under the hood.",
                            "whatToSearch": "node js create simple http server example",
                            "preparationSteps": [
                                {
                                    "title": "Implement and break your server on purpose",
                                    "description": "Create a file called `server.js`. Write code that uses `require('http')` to create a server that responds with a plain text message “Hello World”. Make the server listen on port 3000. Run the server with `node server.js` and open `http://localhost:3000` in a browser to see the message. Now, change the response text to something else, save the file, and refresh the browser—notice that the change does not appear because the server doesn’t auto‑reload. Kill the server with `Ctrl+C` and restart it to see the update. Next, intentionally try to run the same server again while it’s still running (open a second terminal and run `node server.js` again). Observe the error message about the port being in use. Practice stopping the original server (or choose a different port) to fix the error. Document the exact error message and how you resolved it. This exercise teaches you how to handle a common real‑world problem and gives you confidence in debugging.",
                                    "whatToSearch": "eaddrinuse node js how to fix",
                                    "resources": [
                                        {
                                            "title": "First Server",
                                            "url": "https://nodejs.org/en/learn/getting-started/introduction-to-nodejs",
                                            "type": "documentation"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "First Server",
                                    "url": "https://nodejs.org/en/learn/getting-started/introduction-to-nodejs",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Using process.argv and process.env",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "frontend-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "beginner",
                            "numberOfHours": 1,
                            "tags": [
                                "Read command‑line arguments with process.argv",
                                "Access environment variables with process.env",
                                "Separate configuration from code for security and portability"
                            ],
                            "description": "`process.argv` and `process.env` are two essential ways to pass information into a Node.js program without hardcoding values. `process.argv` is an array containing the command‑line arguments you pass when running a script. The first two elements are the Node executable and the script path; everything after that is what the user typed. This is how CLI tools receive inputs like filenames or flags. `process.env` holds environment variables set by the operating system or your shell. It’s the standard way to provide configuration that differs between environments, such as database URLs, API keys, or the server port. By learning to use these, you can write scripts that are flexible and secure—secrets never need to be written directly in your code. This is a fundamental skill for building production‑ready applications that run in different environments (development, testing, production) without changes to the source code.",
                            "whatToSearch": "how to use process.argv and process.env in node",
                            "preparationSteps": [
                                {
                                    "title": "Log argv and env in a throwaway script",
                                    "description": "Create a new file called `env-argv-demo.js`. Inside, write `console.log(process.argv);` and `console.log(process.env.HOME);` (or any common environment variable like `USER` or `PATH`). Run the script with `node env-argv-demo.js` and observe the output. Now run it again with some extra arguments: `node env-argv-demo.js hello --name=john 42`. Notice how the arguments appear in the `argv` array. Next, set an environment variable temporarily and run the script: on macOS/Linux use `MY_VAR=test node env-argv-demo.js`, on Windows use `set MY_VAR=test && node env-argv-demo.js`. Modify the script to also print `process.env.MY_VAR`. Observe that it prints the value you set. Try running the script without the variable and see that it prints `undefined`. This practice shows you how to get data from both sources and how to handle missing values. It’s a simple but powerful skill that will be used in every Node.js application you write.",
                                    "whatToSearch": "process.argv vs process.env node difference",
                                    "resources": [
                                        {
                                            "title": "process",
                                            "url": "https://nodejs.org/api/process.html",
                                            "type": "documentation"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "process",
                                    "url": "https://nodejs.org/api/process.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Managing config with dotenv",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "frontend-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "beginner",
                            "numberOfHours": 1,
                            "tags": [
                                "Load environment variables from a .env file for local development",
                                "Create a .env.example file to document required variables",
                                "Prevent committing secrets to version control with .gitignore"
                            ],
                            "description": "In development, it’s convenient to store environment variables in a file rather than setting them manually every time. The `dotenv` package reads a `.env` file and adds its contents to `process.env`. This allows you to keep configuration like API keys or database URLs in a file that is not committed to Git (by adding `.env` to `.gitignore`), while providing a `.env.example` file that lists all required variables with placeholder values. This practice is a security best practice: it prevents secrets from being accidentally pushed to public repositories. It also makes it easy for new developers to get started by copying `.env.example` to `.env` and filling in their own values. Learning to use dotenv is a small but critical step toward professional Node.js development, ensuring your application can be configured safely and consistently across different environments.",
                            "whatToSearch": "how to use dotenv in node js",
                            "preparationSteps": [
                                {
                                    "title": "Create .env, .env.example, and prove git ignores secrets",
                                    "description": "Create a new folder for this exercise. Run `npm init -y` to initialize a package.json. Install `dotenv` with `npm install dotenv`. Create a file named `.env` and add a variable: `PORT=4000`. Create another file named `.env.example` and add `PORT=3000` (a placeholder). Now, create a `index.js` file that does: `require('dotenv').config(); console.log(process.env.PORT);`. Run the script with `node index.js`. It should print `4000` (or whatever you set in .env). Delete the .env file and run the script again – it should print `undefined`. This shows that dotenv reads from .env. Next, create a `.gitignore` file and add `.env` to it. Use `git init` (if not already) and `git status` to see that `.env` is ignored while `.env.example` is not. This demonstrates the proper way to handle secrets. Finally, rename .env back, run the script, and note that it still works. This exercise gives you a complete workflow for managing configuration safely.",
                                    "whatToSearch": "should I commit .env to github node",
                                    "resources": [
                                        {
                                            "title": "dotenv",
                                            "url": "https://www.npmjs.com/package/dotenv",
                                            "type": "documentation"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "dotenv",
                                    "url": "https://www.npmjs.com/package/dotenv",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Understanding Node.js Modules",
                    "preparationSlug": "nodejs/modules",
                    "goals": [
                        "backend-dev",
                        "fullstack-dev",
                        "backend-interviews"
                    ],
                    "difficulty": "beginner",
                    "numberOfHours": 4,
                    "tags": [
                        "Learn Understanding Node.js Modules end to end with hands on preparation",
                        "Build a working Node.js workflow you can repeat locally",
                        "Turn concepts into runnable scripts and debuggable behavior"
                    ],
                    "whatToSearch": "node js require vs import which to use",
                    "preparationIntro": {
                        "intro": "Node.js uses CommonJS (require/exports) by default and supports ES modules (import/export). Core modules like fs, path, and http are built in.",
                        "points": [
                            "CommonJS: require() and module.exports.",
                            "ES Modules: import/export with \"type\": \"module\".",
                            "Core modules: fs, path, http, os, etc."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Use CommonJS require/exports",
                            "description": "CommonJS is Node’s original module style: you load another file with require and expose values with module.exports or the exports object. It is still the default for many .js files and appears throughout older blog posts and internal company code, so you should recognize it even if you prefer import syntax later. A practical skill is knowing relative paths (./file) versus packages in node_modules, and knowing that require caches the result so side effects run once. Use the preparation step on your machine—running the commands yourself is what locks in the skill, just like previewing HTML in a browser or tweaking CSS in DevTools. Start on your machine by creating a small file or script that demonstrates Using CommonJS require/exports. If there is a required setup (a runtime setting, an installed package, or an environment variable), do it first and verify with a safe command that does not destroy data. Then run the script and confirm the output matches your expectation. Use Using CommonJS require/exports Node.js tutorial example as your reference while you adjust the example, but always compare back to the exact output you observe locally. As a learning checkpoint, run a second test that represents an edge case (missing input, invalid data, or an intentionally wrong configuration) so you can see how failures look. Finally, summarize in 5-7 lines: what you learned, what error you saw (if any), how you fixed it, and what you would do differently next time. This habit turns the topic into a reliable tool you can apply during real Node.js development.",
                            "whatToSearch": "node js module.exports example multiple files",
                            "resources": [
                                {
                                    "title": "Modules",
                                    "url": "https://nodejs.org/api/modules.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Use ES6 import/export",
                            "description": "ES modules use import and export keywords that look like modern front-end JavaScript, which helps when you share types or utilities between client and server. In Node you typically opt in with \"type\": \"module\" in package.json or by naming files .mjs, depending on the tutorial you follow. There are subtle differences from CommonJS—some APIs feel stricter about file URLs and extensions in certain setups—so you learn by converting a tiny project and reading the error messages. Use the preparation step on your machine—running the commands yourself is what locks in the skill, just like previewing HTML in a browser or tweaking CSS in DevTools. Start on your machine by creating a small file or script that demonstrates Using ES6 import/export. If there is a required setup (a runtime setting, an installed package, or an environment variable), do it first and verify with a safe command that does not destroy data. Then run the script and confirm the output matches your expectation. Use Using ES6 import/export Node.js tutorial example as your reference while you adjust the example, but always compare back to the exact output you observe locally. As a learning checkpoint, run a second test that represents an edge case (missing input, invalid data, or an intentionally wrong configuration) so you can see how failures look. Finally, summarize in 5-7 lines: what you learned, what error you saw (if any), how you fixed it, and what you would do differently next time. This habit turns the topic into a reliable tool you can apply during real Node.js development.",
                            "whatToSearch": "node js es modules package.json type module",
                            "resources": [
                                {
                                    "title": "ES Modules",
                                    "url": "https://nodejs.org/api/esm.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Prepare Exploring Core Modules",
                            "description": "Node ships with built-in modules you can import or require by name, such as fs for files, path for string paths, http for servers, os for machine info, and events for emitters. They exist so basic server tasks do not require downloads, and they are maintained with the runtime you already installed. Learning a handful by name speeds up reading other people’s code because you will recognize require(\"fs\") instantly. This topic belongs in fundamentals because later sections lean on fs for uploads, path for safe joins, and http as the layer Express wraps. Use the preparation step on your machine—running the commands yourself is what locks in the skill, just like previewing HTML in a browser or tweaking CSS in DevTools. Start on your machine by creating a small file or script that demonstrates Exploring Core Modules. If there is a required setup (a runtime setting, an installed package, or an environment variable), do it first and verify with a safe command that does not destroy data. Then run the script and confirm the output matches your expectation. Use Exploring Core Modules Node.js tutorial example as your reference while you adjust the example, but always compare back to the exact output you observe locally. As a learning checkpoint, run a second test that represents an edge case (missing input, invalid data, or an intentionally wrong configuration) so you can see how failures look. Finally, summarize in 5-7 lines: what you learned, what error you saw (if any), how you fixed it, and what you would do differently next time. This habit turns the topic into a reliable tool you can apply during real Node.js development."
                        }
                    ],
                    "resources": [
                        {
                            "title": "Modules",
                            "url": "https://nodejs.org/api/modules.html",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Using CommonJS require/exports",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "beginner",
                            "numberOfHours": 1,
                            "tags": [
                                "Import code from other files using require",
                                "Export functions or objects with module.exports",
                                "Understand relative paths and caching behavior"
                            ],
                            "description": "CommonJS is the original module system used by Node.js. In this system, you use `require()` to import functionality from another file, and you assign what you want to share to `module.exports` or the `exports` object. This system is synchronous and caches modules after the first load, so repeated `require()` calls return the same object. Understanding CommonJS is important because you’ll encounter it in many existing projects, npm packages, and older documentation. The syntax is straightforward: `const myModule = require('./my-module.js');` and inside `my-module.js`, you define `module.exports = { myFunction };`. You’ll also learn the difference between relative paths (starting with `./` or `../`) and absolute paths or package names. Mastering CommonJS gives you a solid foundation for working with Node.js, especially before ES modules became fully supported, and it’s still the default for many applications today.",
                            "whatToSearch": "node js commonjs require exports example",
                            "preparationSteps": [
                                {
                                    "title": "Refactor duplicated code into a required helper file",
                                    "description": "Create two files: `math.js` and `app.js`. In `math.js`, write a function `add(a, b)` that returns the sum. Export it using `module.exports = { add }`. In `app.js`, require `math.js` and call the `add` function with two numbers, then print the result. Run `app.js` and confirm the output. Now, add a second function `multiply` in `math.js`, export it, and use it in `app.js`. Next, create a third file `utils.js` that contains a simple utility function like `formatDate`. Import it in `app.js` and use it. After everything works, introduce a common error: change the path in `require` to an incorrect one (e.g., `'./mathh.js'`) and run the script. Observe the error message. Correct the path and rerun. Write down what you learned about how `require` resolves paths and how module exports work. This exercise gives you hands‑on experience with modularizing code and understanding the basic module system.",
                                    "whatToSearch": "node js require relative path wrong",
                                    "resources": [
                                        {
                                            "title": "CommonJS",
                                            "url": "https://www.geeksforgeeks.org/node-js-modules/",
                                            "type": "article"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "CommonJS",
                                    "url": "https://www.geeksforgeeks.org/node-js-modules/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using ES6 import/export",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "beginner",
                            "numberOfHours": 1,
                            "tags": [
                                "Enable ES modules with package.json type field",
                                "Write and use import/export statements",
                                "Handle differences between CommonJS and ESM"
                            ],
                            "description": "ES modules (ESM) are the standard JavaScript module system, using `import` and `export` keywords. In Node.js, you can use ESM by setting `\"type\": \"module\"` in your package.json or by using the `.mjs` file extension. ESM is asynchronous and has some differences from CommonJS, such as requiring file extensions in imports (unless you configure resolvers) and a different handling of `__dirname`. Learning ESM is valuable because it’s the future of JavaScript modules and is widely used in front‑end code and modern Node.js libraries. By converting a small CommonJS project to ESM, you’ll learn the syntax and the configuration steps needed to make it work. You’ll also understand the common errors that arise when mixing the two systems and how to resolve them. This knowledge ensures you can work with both module styles and choose the appropriate one for your projects.",
                            "whatToSearch": "node js es modules import export tutorial",
                            "preparationSteps": [
                                {
                                    "title": "Migrate a two-file CommonJS demo to ESM",
                                    "description": "Start with a simple CommonJS project: create `math.js` exporting `add` and `multiply`, and `app.js` requiring it. Now convert it to ESM. First, add `\"type\": \"module\"` to your package.json. Then, in `math.js`, change `module.exports` to `export function add() {}` and `export function multiply() {}`. In `app.js`, change `require` to `import { add, multiply } from './math.js'`. Run the script with `node app.js`. If you get an error about missing file extensions, add `.js` to the import path. If you still get errors, check the Node version (ESM is fully supported from Node 12 onwards). Document each error you encountered and how you fixed it. This exercise teaches you the exact steps to use ESM and the common pitfalls, such as forgetting the file extension or not setting `\"type\": \"module\"`.",
                                    "whatToSearch": "cannot use import statement outside a module node fix",
                                    "resources": [
                                        {
                                            "title": "ES Modules",
                                            "url": "https://nodejs.org/api/esm.html",
                                            "type": "documentation"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "ES Modules",
                                    "url": "https://nodejs.org/api/esm.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Exploring Core Modules",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "beginner",
                            "numberOfHours": 1,
                            "tags": [
                                "Use built‑in modules like fs, path, http",
                                "Combine multiple core modules in a script",
                                "Recognize core modules in third‑party code"
                            ],
                            "description": "Node.js comes with a set of core modules that provide essential functionality without installing anything from npm. The `fs` module allows you to interact with the file system: read, write, and delete files. The `path` module helps you work with file and directory paths in a cross‑platform way. The `http` module lets you create servers or make HTTP requests. The `os` module gives information about the operating system. By exploring these modules, you’ll see how to perform common tasks that are not possible in browser JavaScript. For instance, you can read a configuration file from disk, join paths safely, and start a simple web server. Knowing these modules is crucial because many higher‑level libraries (like Express) are built on top of them. Even if you use a framework, understanding the underlying core modules helps you debug issues and write efficient code when frameworks aren’t necessary.",
                            "whatToSearch": "node js core modules tutorial",
                            "preparationSteps": [
                                {
                                    "title": "Build a script that uses fs, path, and http together",
                                    "description": "Create a file called `core-demo.js`. First, use the `fs` module to read a small text file (create a file named `data.txt` with some content). Use `path` to construct the full path to the file so the script works on any OS. Print the file content to the console. Next, use the `http` module to create a simple server that responds with the content of that file when a request is made. The server should listen on a port like 3000. Run the script and open `http://localhost:3000` in a browser. You should see the file content. Add error handling: if the file does not exist, respond with a 404 status and a friendly message. Test this by renaming `data.txt` temporarily. Document each step: how you used `fs.readFile`, `path.join`, and `http.createServer`. This exercise combines three core modules in a realistic scenario—serving file content over HTTP—which is a common pattern in web applications.",
                                    "whatToSearch": "node js fs readfile path join example",
                                    "resources": [
                                        {
                                            "title": "Core Modules",
                                            "url": "https://www.w3schools.com/nodejs/nodejs_modules.asp",
                                            "type": "article"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Core Modules",
                                    "url": "https://www.w3schools.com/nodejs/nodejs_modules.asp",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Working with NPM",
                    "preparationSlug": "nodejs/npm",
                    "goals": [
                        "backend-dev",
                        "fullstack-dev",
                        "backend-interviews"
                    ],
                    "difficulty": "beginner",
                    "numberOfHours": 3,
                    "tags": [
                        "Learn Working with NPM end to end with hands on preparation",
                        "Build a working Node.js workflow you can repeat locally",
                        "Turn concepts into runnable scripts and debuggable behavior"
                    ],
                    "whatToSearch": "npm init and npm install difference explained",
                    "preparationIntro": {
                        "intro": "npm is the Node Package Manager. Use it to install packages, manage dependencies in package.json, and run scripts. npx runs packages without global install.",
                        "points": [
                            "npm install for dependencies.",
                            "package.json stores metadata and scripts.",
                            "npx runs packages on demand."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Prepare Managing Packages with npm",
                            "description": "npm install records libraries your app needs under dependencies or devDependencies so teammates and servers can run the same tree. Updates and uninstalls should be intentional because they change what code ships; reading the diff in package.json and lockfiles is part of professional workflow. You will use devDependencies for test runners, linters, and build tools that are not needed in production images if you configure deploys carefully. This topic supports everything later: Express, ORMs, and test frameworks all arrive through npm. Use the preparation step on your machine—running the commands yourself is what locks in the skill, just like previewing HTML in a browser or tweaking CSS in DevTools. Start on your machine by creating a small file or script that demonstrates Managing Packages with npm. If there is a required setup (a runtime setting, an installed package, or an environment variable), do it first and verify with a safe command that does not destroy data. Then run the script and confirm the output matches your expectation. Use Managing Packages with npm Node.js tutorial example as your reference while you adjust the example, but always compare back to the exact output you observe locally. As a learning checkpoint, run a second test that represents an edge case (missing input, invalid data, or an intentionally wrong configuration) so you can see how failures look. Finally, summarize in 5-7 lines: what you learned, what error you saw (if any), how you fixed it, and what you would do differently next time. This habit turns the topic into a reliable tool you can apply during real Node.js development.",
                            "whatToSearch": "what is package-lock.json should I commit",
                            "resources": [
                                {
                                    "title": "NPM Guide",
                                    "url": "https://docs.npmjs.com/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Understand package.json",
                            "description": "package.json is the contract for your Node project: readable name, version, entry behavior through scripts, dependency lists, and sometimes engine hints so the wrong Node version fails fast with a clear message. Scripts are especially important because they encode how to start, test, and lint so newcomers do not guess commands. As you grow, you might add fields for type module, private repositories, or workspaces; the underlying idea stays the same—one file that tools read first. Use the preparation step on your machine—running the commands yourself is what locks in the skill, just like previewing HTML in a browser or tweaking CSS in DevTools. Start on your machine by creating a small file or script that demonstrates Understanding package.json. If there is a required setup (a runtime setting, an installed package, or an environment variable), do it first and verify with a safe command that does not destroy data. Then run the script and confirm the output matches your expectation. Use Understanding package.json Node.js tutorial example as your reference while you adjust the example, but always compare back to the exact output you observe locally. As a learning checkpoint, run a second test that represents an edge case (missing input, invalid data, or an intentionally wrong configuration) so you can see how failures look. Finally, summarize in 5-7 lines: what you learned, what error you saw (if any), how you fixed it, and what you would do differently next time. This habit turns the topic into a reliable tool you can apply during real Node.js development.",
                            "whatToSearch": "how to run npm scripts vs npx",
                            "resources": [
                                {
                                    "title": "package.json",
                                    "url": "https://nodejs.org/en/learn/getting-started/an-introduction-to-the-npm-package-manager",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Use npx for Package Execution",
                            "description": "npx downloads or finds a package binary and runs it in a one-off way, which is ideal for generators, migrations, and CLIs you do not want globally on every machine. It can execute the version pinned in your project’s dependencies, which helps teams stay aligned when a tutorial says “run this initializer.” Understanding npx reduces pollution from dozens of global npm installs and avoids permission issues on shared laptops. Documentation for testing and formatting tools frequently uses npx; you should treat that invocation style as standard. Use the preparation step on your machine—running the commands yourself is what locks in the skill, just like previewing HTML in a browser or tweaking CSS in DevTools. Start on your machine by creating a small file or script that demonstrates Using npx for Package Execution. If there is a required setup (a runtime setting, an installed package, or an environment variable), do it first and verify with a safe command that does not destroy data. Then run the script and confirm the output matches your expectation. Use Using npx for Package Execution Node.js tutorial example as your reference while you adjust the example, but always compare back to the exact output you observe locally. As a learning checkpoint, run a second test that represents an edge case (missing input, invalid data, or an intentionally wrong configuration) so you can see how failures look. Finally, summarize in 5-7 lines: what you learned, what error you saw (if any), how you fixed it, and what you would do differently next time. This habit turns the topic into a reliable tool you can apply during real Node.js development."
                        }
                    ],
                    "resources": [
                        {
                            "title": "NPM Guide",
                            "url": "https://docs.npmjs.com/",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Managing Packages with npm",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "beginner",
                            "numberOfHours": 1,
                            "tags": [
                                "Install, update, and remove packages using npm",
                                "Distinguish between dependencies and devDependencies",
                                "Understand the role of package-lock.json"
                            ],
                            "description": "npm (Node Package Manager) is the default package manager for Node.js. It allows you to install third‑party libraries and tools that your project depends on. When you run `npm install`, it reads your `package.json` file and downloads the specified packages into a `node_modules` folder, and also generates or updates a `package-lock.json` file that locks the exact versions of every installed package. You can install packages as regular dependencies (for runtime) using `npm install <package> --save`, or as development dependencies (for testing, linting, etc.) using `--save-dev`. Learning to manage packages correctly is essential because it ensures that your project works on any machine with the same dependencies. You’ll also learn how to update packages safely and how to remove packages you no longer need. This skill is used in every Node.js project, from small scripts to large applications.",
                            "whatToSearch": "npm install save dev difference explained",
                            "preparationSteps": [
                                {
                                    "title": "Practice install, update, and uninstall on a throwaway folder",
                                    "description": "Create a new folder and run `npm init -y` to create a package.json. Install a package like `lodash` with `npm install lodash`. Look at the package.json and package-lock.json to see the changes. Next, install a development dependency like `nodemon` using `npm install --save-dev nodemon`. Notice how it appears under `devDependencies` in package.json. Now, update lodash to a newer version (if available) by running `npm update lodash` and observe the version change in package-lock.json. Then, uninstall lodash with `npm uninstall lodash` and verify that it is removed from package.json and node_modules. Try installing a package globally with `npm install -g cowsay` (optional) and then run it from the command line. This gives you hands‑on experience with all the basic npm operations you’ll need in real projects.",
                                    "whatToSearch": "npm uninstall package remove from package.json",
                                    "resources": [
                                        {
                                            "title": "NPM Basics",
                                            "url": "https://www.geeksforgeeks.org/node-js-npm-node-package-manager/",
                                            "type": "article"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "NPM Basics",
                                    "url": "https://www.geeksforgeeks.org/node-js-npm-node-package-manager/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Understanding package.json",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "beginner",
                            "numberOfHours": 1,
                            "tags": [
                                "Create and interpret package.json fields",
                                "Add and run custom npm scripts",
                                "Use engines field to enforce Node version"
                            ],
                            "description": "`package.json` is the central configuration file for any Node.js project. It contains metadata like the project name, version, description, and author, as well as the list of dependencies and scripts. The `scripts` field is particularly powerful: you can define custom commands like `start`, `test`, or `lint` that can be run with `npm run <script>`. This standardizes how to run common tasks across different development environments. Other important fields include `engines` to specify the Node version your project expects, `type` to choose CommonJS or ES modules, and `private` to prevent accidental publishing. Understanding `package.json` is essential because it’s the first file any developer looks at when joining a project. You’ll learn to add and remove dependencies, and to write scripts that automate repetitive tasks, making your development workflow smoother.",
                            "whatToSearch": "package.json scripts and fields explained",
                            "preparationSteps": [
                                {
                                    "title": "Design three scripts your future you will thank you for",
                                    "description": "Create a new project folder and run `npm init -y`. Open the generated package.json. Add a `start` script that runs a simple `console.log('Hello')` by creating a file `index.js` with that line and setting `\"start\": \"node index.js\"`. Run it with `npm start`. Next, add a `test` script that echoes \"No tests yet\" (e.g., `\"test\": \"echo 'No tests yet'\"`). Run it with `npm test`. Finally, add a `lint` script that runs a linter (you can install `eslint` first) or simply echoes a message. After that, add an `engines` field specifying a Node version like `\"node\": \">=14.0.0\"`. If you are using Git, commit these changes. This exercise shows you how to use scripts to document and automate common tasks, which is a practice you’ll see in almost every Node.js project.",
                                    "whatToSearch": "how to add custom npm scripts",
                                    "resources": [
                                        {
                                            "title": "package.json",
                                            "url": "https://nodejs.org/en/learn/getting-started/an-introduction-to-the-npm-package-manager",
                                            "type": "documentation"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "package.json",
                                    "url": "https://nodejs.org/en/learn/getting-started/an-introduction-to-the-npm-package-manager",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Using npx for Package Execution",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "beginner",
                            "numberOfHours": 1,
                            "tags": [
                                "Run command‑line tools without global installation",
                                "Execute a specific version of a package",
                                "Use npx to quickly scaffold projects or run scripts"
                            ],
                            "description": "npx is a tool that comes with npm (since version 5.2). It allows you to run Node packages without installing them globally. When you run `npx <command>`, it looks for the command in your local `node_modules/.bin` folder; if not found, it temporarily downloads the package, runs it, and then discards it. This is extremely useful for running tools like `create-react-app`, `express-generator`, or `eslint` only once, without polluting your global environment. It also ensures that you use the exact version of the package that is specified in your project’s dependencies. Learning npx helps you follow tutorials and documentation that often use it, and it keeps your system clean. It’s especially handy when you want to quickly test a package or generate boilerplate code.",
                            "whatToSearch": "npx vs npm exec difference node",
                            "preparationSteps": [
                                {
                                    "title": "Execute the same CLI with npx twice and compare cache behavior",
                                    "description": "First, run `npx cowsay 'Hello'` to see a message from a cow. Notice that the first time, npx downloads the package; the second time you run it, it should be much faster because it caches the package. Now, create a project with a `package.json` and add `eslint` as a dev dependency (`npm install --save-dev eslint`). Run `npx eslint --init` to set up a configuration file. This uses the locally installed version. After that, try running `npx cowsay 'Again'` again and note how it still works without global install. Delete the cache by removing the `~/.npm/_npx` folder (if you want) and run `npx cowsay` again to see it redownload. This exercise shows you how npx works, its caching mechanism, and how it can run both locally installed and temporary packages. It’s a skill that will make you more efficient and keep your global package list clean.",
                                    "whatToSearch": "npx vs npm exec difference node",
                                    "resources": [
                                        {
                                            "title": "npx",
                                            "url": "https://www.geeksforgeeks.org/what-are-the-differences-between-npm-and-npx/",
                                            "type": "article"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "npx",
                                    "url": "https://www.geeksforgeeks.org/what-are-the-differences-between-npm-and-npx/",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            "section": 2,
            "title": "File System & Async Operations",
            "description": "File System APIs, Asynchronous Patterns, and the Event Loop",
            "topics": [
                {
                    "title": "Using the File System Module",
                    "preparationSlug": "nodejs/file-system",
                    "goals": [
                        "backend-dev",
                        "fullstack-dev",
                        "backend-interviews"
                    ],
                    "difficulty": "beginner",
                    "numberOfHours": 5,
                    "tags": [
                        "Learn Using the File System Module end to end with hands on preparation",
                        "Build a working Node.js workflow you can repeat locally",
                        "Turn concepts into runnable scripts and debuggable behavior"
                    ],
                    "whatToSearch": "node js read file and write file example async",
                    "preparationIntro": {
                        "intro": "The fs module handles file and directory operations. Use readFile/writeFile for small files and streams for large ones.",
                        "points": [
                            "Sync vs async: readFileSync vs readFile.",
                            "Streams for large files (memory efficient).",
                            "Directories: mkdir, readdir, rmdir."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Practice reading and writing files with both callbacks and promises",
                            "description": "Create a new folder for this exercise. Inside, create a file named `data.txt` with some sample text. Write a script `file-demo.js` that reads this file asynchronously using `fs.readFile` with a callback. Print the content to the console. Then modify the script to use `fs.promises.readFile` with async/await and try/catch. Write the content back to a new file `copy.txt` using `fs.writeFile`. Observe the order of execution and note how async code does not block the program. Next, intentionally provide a wrong file path to trigger an error. Handle the error gracefully by logging a user-friendly message instead of crashing. Run the script multiple times and document the outputs. This exercise will give you hands-on experience with the two most common patterns for file I/O in Node.js, which you will use in almost every back-end project.",
                            "whatToSearch": "node js read file async example with error handling",
                            "resources": [
                                {
                                    "title": "fs Module",
                                    "url": "https://nodejs.org/api/fs.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Create, list, and delete directories safely",
                            "description": "Write a script `directories.js` that creates a nested directory structure like `uploads/images/2024`. Use `fs.mkdir` with the `recursive: true` option to create all missing parent directories in one call. After creation, list the contents of the `uploads` directory using `fs.readdir` and print them. Then, for each item, use `fs.stat` to determine if it is a file or directory. Finally, clean up by deleting the entire `uploads` folder using `fs.rm` with `recursive: true` and `force: true`. Run the script multiple times to ensure it works even if the directories already exist. Add error handling to catch permission issues or missing paths. This exercise teaches you how to manage folders—a crucial skill for handling file uploads, organizing logs, or cleaning up temporary files.",
                            "whatToSearch": "node js create directory recursively and delete",
                            "resources": [
                                {
                                    "title": "fs Module",
                                    "url": "https://nodejs.org/api/fs.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Stream a large file to see memory efficiency",
                            "description": "Create a large file (e.g., 100 MB) for testing. Write a script `stream-copy.js` that copies this file to a new location using `fs.createReadStream` and `fs.createWriteStream` with the `pipe` method. Add event listeners to log the start, each chunk, and completion. Compare memory usage (e.g., using the system monitor or `process.memoryUsage()`) with a version that uses `fs.readFile` and `fs.writeFile` on the same large file. Observe that the streaming version uses much less memory because it processes data in chunks. Introduce an error by trying to copy a non‑existent file and handle the error with the `error` event on the streams. This hands‑on comparison will solidify why streams are essential for handling large files in production systems.",
                            "whatToSearch": "node js pipe stream large file copy example",
                            "resources": [
                                {
                                    "title": "Streams",
                                    "url": "https://nodejs.org/api/stream.html",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "fs Module",
                            "url": "https://nodejs.org/api/fs.html",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Reading and Writing Files",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": [
                                "Read files asynchronously using callbacks and promises",
                                "Write files safely and handle write errors",
                                "Choose between synchronous and asynchronous methods based on context"
                            ],
                            "description": "Reading and writing files is a daily backend task: loading templates, persisting uploads to disk, writing logs, or importing CSV-style data for jobs. Node’s fs module offers callback, promise, and synchronous variants; in servers you usually avoid synchronous calls on hot paths because they pause your JavaScript thread until the disk answers. You choose an encoding such as utf8 for text or work with buffers for binary. Errors like ENOENT (file missing) should become user-friendly messages or logged context, not silent failures. Understanding how to read and write files correctly is fundamental to building reliable applications, and it’s the first step toward working with databases and other storage systems. By practicing both the callback and promise versions, you’ll be prepared to maintain older codebases as well as write modern async/await code.",
                            "whatToSearch": "node js read file async write file promises example",
                            "preparationSteps": [
                                {
                                    "title": "Build a CLI tool that reads a file, transforms it, and writes the result",
                                    "description": "Create a Node.js script that accepts two command-line arguments: an input file path and an output file path. The script should read the input file asynchronously using `fs.promises.readFile`, convert the content to uppercase (or perform a simple JSON parse if the file is JSON), and then write the transformed content to the output file using `fs.promises.writeFile`. Use `process.argv` to capture the paths. Add try/catch to handle errors such as the input file not existing (ENOENT) or permission issues. If an error occurs, print a clear message to the console and exit with a non‑zero code. Test your script with a valid file, a missing file, and a file with no read permissions (if possible). This exercise simulates a real‑world data transformation task and reinforces proper error handling in file operations.",
                                    "whatToSearch": "node js read file async example write file error handling",
                                    "resources": [
                                        {
                                            "title": "File Operations",
                                            "url": "https://www.geeksforgeeks.org/node-js-file-system/",
                                            "type": "article"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "File Operations",
                                    "url": "https://www.geeksforgeeks.org/node-js-file-system/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Working with Directories",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": [
                                "Create directories recursively to ensure paths exist",
                                "Read directory contents and filter by file type",
                                "Safely delete directories and their contents"
                            ],
                            "description": "Directory operations let you ensure an upload folder exists before saving, list files for an admin tool, or clean temporary directories during tests. You will use mkdir (often with recursive: true), readdir, and sometimes rm or unlink patterns depending on Node version and APIs you choose. fs.stat tells you whether a path is a file, directory, or symlink, which matters before you delete or read. Always combine directory work with path.join or path.resolve so Windows and Unix separators do not break your code. Mastering these operations allows you to build robust file management features, such as user‑uploaded content storage or automated backup systems, and ensures your code runs consistently across different operating systems.",
                            "whatToSearch": "node js create directory recursively and list files example",
                            "preparationSteps": [
                                {
                                    "title": "Script a folder cleanup tool that removes empty directories",
                                    "description": "Write a script that takes a directory path as an argument. It should recursively scan all subdirectories, delete any that are empty, and log which directories were removed. Use `fs.readdir` with the `withFileTypes` option to efficiently get directory entries. For each entry, if it’s a directory, call the same function recursively. After processing children, check if the current directory contains any files or non‑empty subdirectories; if not, delete it using `fs.rmdir` (or `fs.rm` with `recursive: false`). Implement error handling for permission issues or locked files. Test the script on a nested test folder you create, ensuring it removes only empty directories. This exercise mimics real‑world cleanup tasks and gives you practice with recursion, directory reading, and deletion.",
                                    "whatToSearch": "node js remove empty directories recursively",
                                    "resources": [
                                        {
                                            "title": "Directories",
                                            "url": "https://www.w3schools.com/nodejs/nodejs_filesystem.asp",
                                            "type": "article"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Directories",
                                    "url": "https://www.w3schools.com/nodejs/nodejs_filesystem.asp",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using Streams for Large Files",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": [
                                "Stream large files efficiently with createReadStream and createWriteStream",
                                "Chain streams using pipe and handle errors",
                                "Compare memory usage between streaming and non‑streaming approaches"
                            ],
                            "description": "Streams process data in chunks instead of loading an entire file into memory at once, which keeps memory stable when you copy videos, parse huge logs, or accept large uploads. In Node you often pair fs.createReadStream with createWriteStream and use pipe to connect them, optionally inserting transform steps later in the roadmap. This topic matters before advanced streams because you should recognize the shape: readable source, writable sink, and backpressure handling that pipe manages for you in simple cases. By learning streams, you’ll be able to handle files of any size without crashing your application, which is essential for high‑performance backends.",
                            "whatToSearch": "node js stream large file copy with pipe example",
                            "preparationSteps": [
                                {
                                    "title": "Implement a file upload endpoint that streams to disk",
                                    "description": "Create a simple HTTP server using Express (or the built‑in `http` module) that accepts file uploads. Instead of using a middleware that buffers the entire file in memory, write a custom handler that pipes the incoming request stream directly to a writable file stream using `fs.createWriteStream`. Use the `pipe` method and listen for `finish` and `error` events. Limit the file size by checking the `content-length` header and rejecting files larger than a certain threshold. Test your server with a large file (e.g., 500 MB) using a tool like `curl` or Postman. Observe that memory usage remains low even for large uploads. This exercise demonstrates a real‑world streaming pattern used in production applications to handle file uploads efficiently.",
                                    "whatToSearch": "node js stream file upload pipe example",
                                    "resources": [
                                        {
                                            "title": "Streams",
                                            "url": "https://nodejs.org/api/stream.html",
                                            "type": "documentation"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Streams",
                                    "url": "https://nodejs.org/api/stream.html",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Understanding Asynchronous Patterns",
                    "preparationSlug": "nodejs/async-patterns",
                    "goals": [
                        "backend-dev",
                        "fullstack-dev",
                        "backend-interviews"
                    ],
                    "difficulty": "beginner",
                    "numberOfHours": 5,
                    "tags": [
                        "Learn Understanding Asynchronous Patterns end to end with hands on preparation",
                        "Build a working Node.js workflow you can repeat locally",
                        "Turn concepts into runnable scripts and debuggable behavior"
                    ],
                    "whatToSearch": "node js async await vs promises vs callbacks",
                    "preparationIntro": {
                        "intro": "Node.js is non-blocking. Use callbacks, Promises, or async/await for async operations. Avoid callback hell; prefer async/await.",
                        "points": [
                            "Callbacks: (err, data) => { } convention.",
                            "Promises: .then() and .catch().",
                            "async/await for readable async code."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Write callback-based code and refactor it to avoid nesting",
                            "description": "Create a script that reads three files sequentially using the callback style `fs.readFile`. Chain them so that the second read starts after the first finishes, and the third after the second. You’ll quickly encounter “callback hell” with deeply nested functions. Refactor the code by extracting each callback into a named function, or by using a helper that flattens the nesting. Compare the readability of both versions. Then, convert the same logic to use promises with `fs.promises` and async/await. Observe how the async/await version reads like synchronous code. This exercise helps you understand the evolution of asynchronous patterns in Node.js and prepares you to work with codebases of any age.",
                            "whatToSearch": "node js callback hell refactor example",
                            "resources": [
                                {
                                    "title": "Async Programming",
                                    "url": "https://nodejs.org/en/learn/asynchronous-work/overview-of-blocking-vs-non-blocking",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Convert a callback-based API to promises using util.promisify",
                            "description": "Take an existing callback-based function (e.g., `fs.readFile`) and convert it to a promise-based version using `util.promisify`. Write a script that reads a file and then writes it to another file, using the promisified versions. Compare the code with the native `fs.promises` API. Then, write a custom function that accepts a callback and uses `new Promise` to create a promise‑based wrapper. This will deepen your understanding of how promises work under the hood. Finally, introduce an intentional error (e.g., wrong file path) and handle it with `.catch` or try/catch. This exercise is crucial for working with older Node.js modules that still use callbacks.",
                            "whatToSearch": "node js util promisify example",
                            "resources": [
                                {
                                    "title": "Promises",
                                    "url": "https://nodejs.org/en/learn/asynchronous-work/understanding-javascript-promises",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Implement parallel and sequential async operations with async/await",
                            "description": "Write a script that fetches data from two different APIs (you can mock them with `setTimeout`). First, implement sequential fetching: fetch API A, wait for it, then fetch API B. Measure the total time. Then, implement parallel fetching using `Promise.all` and compare the time. Use async/await with try/catch to handle errors in both scenarios. Also, practice running multiple independent operations in parallel but waiting for all to complete, and also handling the case where one fails. This exercise mimics real‑world scenarios like fetching user data from multiple sources and gives you confidence in orchestrating async flows.",
                            "whatToSearch": "node js async await parallel promise all example",
                            "resources": [
                                {
                                    "title": "Async Await",
                                    "url": "https://www.geeksforgeeks.org/async-await-in-node-js/",
                                    "type": "article"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Async Programming",
                            "url": "https://nodejs.org/en/learn/asynchronous-work/overview-of-blocking-vs-non-blocking",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Using Callbacks",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": [
                                "Understand the error-first callback pattern",
                                "Handle nested callbacks without creating deep nesting",
                                "Recognize callback hell and apply refactoring techniques"
                            ],
                            "description": "Callbacks are functions you pass into an API so it can call you later when work finishes. In Node the convention is error-first: the first argument is an error or null, the second is data. You still see this in older modules and in low-level examples, so recognition matters even if you prefer async/await. Nested callbacks can become hard to read, which is why the ecosystem moved toward promises, but you should practice the pattern enough to debug it when maintenance work lands on your desk. By understanding callbacks, you’ll be able to work with legacy codebases and also appreciate the improvements that promises and async/await bring.",
                            "whatToSearch": "node js error first callback pattern example",
                            "preparationSteps": [
                                {
                                    "title": "Chain three file reads with callbacks and flatten the structure",
                                    "description": "Write a script that reads `file1.txt`, then reads `file2.txt`, then reads `file3.txt` in sequence, using the callback style. Start with nested callbacks (three levels deep). After it works, refactor it by moving each callback into a separate named function. Compare the readability. Then, use a utility function that handles the chaining without deep nesting. Finally, intentionally cause an error in one of the reads and observe how the error propagates through the callback chain. This exercise shows you the pitfalls of callbacks and how to structure them to avoid “callback hell,” a skill that remains relevant when maintaining older Node.js projects.",
                                    "whatToSearch": "node js callback hell how to avoid",
                                    "resources": [
                                        {
                                            "title": "Callbacks",
                                            "url": "https://www.geeksforgeeks.org/node-js-callbacks/",
                                            "type": "article"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Callbacks",
                                    "url": "https://www.geeksforgeeks.org/node-js-callbacks/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Working with Promises",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": [
                                "Create and consume promises with .then and .catch",
                                "Chain multiple promises and handle failures",
                                "Convert callback-based functions to promises with util.promisify"
                            ],
                            "description": "A Promise represents a value that will exist later, which lets you attach .then for success and .catch for failure, or await it inside an async function. Node’s fs.promises and utilities like util.promisify help you work with callback APIs in a promise style without rewriting the library. Understanding Promises is the bridge between old tutorials and modern Express handlers that use async. You should also know that floating Promises without catch can crash or warn in newer Node versions, so you always return the promise from a route or wrap awaits in try/catch. Mastering promises is essential for writing clean, error‑resistant asynchronous code.",
                            "whatToSearch": "node js promises tutorial with examples",
                            "preparationSteps": [
                                {
                                    "title": "Build a promise chain that simulates a data pipeline",
                                    "description": "Write a script that reads a JSON file, parses it, extracts a list of URLs, fetches data from each URL (use `fetch` or a mock with `setTimeout`), and finally writes the combined results to a new file. Implement the whole pipeline using promises with `.then` and `.catch`. Handle errors at each step appropriately (e.g., if a URL fetch fails, log the error but continue with the rest). Add a final `.catch` at the end to log any unhandled errors. After the promise chain works, rewrite the same logic using `async/await` and try/catch to see the difference. This exercise gives you hands‑on experience with composing asynchronous operations in a robust way.",
                                    "whatToSearch": "node js promise chain multiple async operations",
                                    "resources": [
                                        {
                                            "title": "Promises",
                                            "url": "https://nodejs.org/en/learn/asynchronous-work/understanding-javascript-promises",
                                            "type": "documentation"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Promises",
                                    "url": "https://nodejs.org/en/learn/asynchronous-work/understanding-javascript-promises",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Using Async/Await",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": [
                                "Write asynchronous code that reads like synchronous code",
                                "Handle errors in async functions with try/catch",
                                "Run multiple async operations in parallel with Promise.all"
                            ],
                            "description": "Async/await is syntax on top of Promises: you mark a function async and use await inside it to pause until a Promise settles, while still not blocking the whole process for unrelated work. It reads top-to-bottom, which helps teams review route code quickly. You must still handle errors—try/catch around awaits or a central error middleware in Express—because thrown errors in async functions become rejected Promises. Common beginner mistakes include forgetting return on res. By using async/await, you’ll write more maintainable and bug‑free asynchronous code, which is the standard in modern Node.js development.",
                            "whatToSearch": "node js async await error handling try catch",
                            "preparationSteps": [
                                {
                                    "title": "Refactor a complex promise chain into an async function",
                                    "description": "Take the promise chain from the previous exercise (reading a JSON file, fetching multiple URLs, writing output). Convert it into a single async function. Use `await` for each asynchronous step, and wrap the entire function body in a try/catch block. Handle errors by logging them and possibly returning a default value. Add a `Promise.all` to fetch URLs in parallel. Measure the time and compare with sequential fetching. This exercise solidifies your understanding of async/await and shows you how to write clean, linear asynchronous code, which is the preferred style in most Node.js projects today.",
                                    "whatToSearch": "node js async await parallel fetch example",
                                    "resources": [
                                        {
                                            "title": "Async Await",
                                            "url": "https://www.geeksforgeeks.org/async-await-in-node-js/",
                                            "type": "article"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Async Await",
                                    "url": "https://www.geeksforgeeks.org/async-await-in-node-js/",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Understanding the Event Loop",
                    "preparationSlug": "nodejs/event-loop",
                    "goals": [
                        "backend-dev",
                        "fullstack-dev",
                        "backend-interviews"
                    ],
                    "difficulty": "intermediate",
                    "numberOfHours": 4,
                    "tags": [
                        "Learn Understanding the Event Loop end to end with hands on preparation",
                        "Build a working Node.js workflow you can repeat locally",
                        "Turn concepts into runnable scripts and debuggable behavior"
                    ],
                    "whatToSearch": "how does the node js event loop work simple explanation",
                    "preparationIntro": {
                        "intro": "Node.js uses a single-threaded event loop. I/O is non-blocking; callbacks run when operations complete. Understand timers and microtasks.",
                        "points": [
                            "Single thread; event loop schedules callbacks.",
                            "setTimeout, setImmediate, process.nextTick.",
                            "Microtasks run before macrotasks."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Visualize the event loop with setTimeout, setImmediate, and nextTick",
                            "description": "Write a script that schedules multiple timers: `setTimeout` with 0ms, `setImmediate`, and `process.nextTick`. Also include a `Promise.resolve().then()` microtask. Log each callback with a distinct message. Run the script and observe the order of logs. Research why `setTimeout(0)` might be delayed and how `nextTick` and microtasks differ. Repeat the experiment with `setTimeout` with a small positive delay (e.g., 10ms) and note any changes. This exercise will help you understand the phases of the event loop and the relative priorities of different types of callbacks, which is essential for debugging performance issues and race conditions.",
                            "whatToSearch": "node js event loop order setTimeout setImmediate nextTick",
                            "resources": [
                                {
                                    "title": "Event Loop",
                                    "url": "https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Measure event loop lag and simulate a blocking operation",
                            "description": "Create a script that starts a setInterval that logs the time difference between expected and actual runs (event loop lag). Then, introduce a synchronous blocking operation (e.g., a `while` loop that runs for 2 seconds). Observe how the setInterval calls are delayed during the blocking operation. Then, replace the blocking operation with an asynchronous one (e.g., `setTimeout`) and see that the lag disappears. This demonstrates how blocking the event loop affects all pending operations and why you should never perform CPU-intensive tasks on the main thread.",
                            "whatToSearch": "node js event loop lag measurement example",
                            "resources": [
                                {
                                    "title": "Event Loop",
                                    "url": "https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Event Loop",
                            "url": "https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Learning Non-Blocking I/O",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 1,
                            "tags": [
                                "Explain how non‑blocking I/O allows concurrency",
                                "Differentiate between I/O-bound and CPU-bound work",
                                "Demonstrate the impact of blocking the event loop"
                            ],
                            "description": "Non-blocking input and output means your JavaScript file keeps running while the operating system works on disk or network in parallel; when data is ready, Node runs your callback or resolves your Promise. That is how one Node process can juggle many open connections without assigning one thread per connection like some older server models. It does not make heavy CPU work free—if you compress huge data in pure JavaScript on the main thread, other requests still wait—so the mental model has two parts: great for waiting, careful for compute. Understanding this concept is crucial for building high‑performance applications and for knowing when to offload heavy computation to worker threads or external services.",
                            "whatToSearch": "node js non blocking i/o vs blocking example",
                            "preparationSteps": [
                                {
                                    "title": "Simulate concurrent I/O operations and a blocking task",
                                    "description": "Write a script that starts three asynchronous timers (`setTimeout` with different delays) and also a long‑running synchronous loop that takes a few seconds. Log the start and end of each timer. Observe that the timers are delayed until the blocking loop finishes. Then, replace the blocking loop with a `setTimeout` that simulates an I/O operation. Now the timers run concurrently. Write a brief explanation of why this happens and how the event loop manages the two scenarios. This hands‑on exercise makes the abstract concept of non‑blocking I/O tangible and prepares you to avoid common pitfalls.",
                                    "whatToSearch": "node js event loop blocking example",
                                    "resources": [
                                        {
                                            "title": "Non-Blocking",
                                            "url": "https://www.geeksforgeeks.org/node-js-event-loop/",
                                            "type": "article"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Non-Blocking",
                                    "url": "https://www.geeksforgeeks.org/node-js-event-loop/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using setImmediate and process.nextTick",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 1,
                            "tags": [
                                "Distinguish between setImmediate and process.nextTick",
                                "Schedule callbacks in specific phases of the event loop",
                                "Avoid recursion with nextTick"
                            ],
                            "description": "setImmediate schedules a callback to run after the current poll phase work, while process.nextTick runs before the event loop continues to the next phase, which makes nextTick more urgent but easier to misuse if you recurse accidentally. Libraries sometimes use nextTick to ensure a function sees fully initialized state; application code more often reaches for setImmediate or setTimeout(0) to break up work. You do not need to memorize every phase diagram on day one, but you should run official examples and observe ordering. Knowing these timers helps you control the execution order of callbacks and optimize for responsiveness.",
                            "whatToSearch": "node js setImmediate vs process.nextTick differences",
                            "preparationSteps": [
                                {
                                    "title": "Build an ordering puzzle and explain the output",
                                    "description": "Write a script that contains: `console.log('start');` then `setImmediate(() => console.log('immediate'));` then `process.nextTick(() => console.log('nextTick'));` then `setTimeout(() => console.log('timeout'), 0);` then `Promise.resolve().then(() => console.log('promise'));` then `console.log('end');`. Run the script multiple times and record the order of logs. Write a short explanation of why the order is always the same, referencing the event loop phases and microtask queue. This exercise demystifies the internal scheduling of Node.js and is a common interview topic.",
                                    "whatToSearch": "node js event loop order of execution example",
                                    "resources": [
                                        {
                                            "title": "Timers",
                                            "url": "https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick",
                                            "type": "documentation"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Timers",
                                    "url": "https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            "section": 3,
            "title": "Events & Error Handling",
            "description": "Event Emitters, Event-Driven Code, and Structured Error Handling",
            "topics": [
                {
                    "title": "Using the Events Module",
                    "preparationSlug": "nodejs/events",
                    "goals": [
                        "backend-dev",
                        "fullstack-dev",
                        "backend-interviews"
                    ],
                    "difficulty": "intermediate",
                    "numberOfHours": 4,
                    "tags": [
                        "Learn Using the Events Module end to end with hands on preparation",
                        "Build a working Node.js workflow you can repeat locally",
                        "Turn concepts into runnable scripts and debuggable behavior"
                    ],
                    "whatToSearch": "node js EventEmitter example extend class",
                    "preparationIntro": {
                        "intro": "The events module provides EventEmitter for event-driven code. Emit and listen for custom events.",
                        "points": [
                            "on() and once() to register listeners.",
                            "emit() to fire events.",
                            "removeListener() to clean up."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create a custom event emitter class and emit events with data",
                            "description": "Start by creating a new file `emitter-demo.js`. Import the `EventEmitter` class from the `events` module. Create a class that extends `EventEmitter`, for example `OrderProcessor`. Add methods like `process(orderId)` that emit events such as `'start'`, `'progress'`, and `'complete'` with relevant data. Instantiate the class and attach listeners to these events using `.on()`. Emit events from inside the methods and verify that the listeners are called with the correct data. Next, use `.once()` to listen to an event that should fire only once, such as `'initialized'`. Run the script multiple times and observe that the `once` listener fires only the first time. Also experiment with passing additional arguments in `emit()`. This exercise gives you a solid foundation in creating event-driven components, which is a core pattern in Node.js for decoupling code.",
                            "whatToSearch": "node js event emitter custom class example",
                            "resources": [
                                {
                                    "title": "Events",
                                    "url": "https://nodejs.org/api/events.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Attach multiple listeners and control execution order",
                            "description": "Write a script that creates an `EventEmitter` instance. Register two listeners for the same event (e.g., `'data'`) using `.on()`. Inside the listeners, log a message and modify a shared variable. Run the event and observe the order of execution (they run in registration order). Now, add a third listener that uses `.prependListener()` to add it at the front of the queue. Emit the event again and note the changed order. Next, register a listener with `.once()` for the same event and emit it multiple times to see that it fires only once. Also try using `.on()` and then `.removeListener()` to remove a specific listener (you’ll need to keep a reference to the function). Finally, emit an event with no listeners and see that it does nothing. This exercise demonstrates how listener registration order affects behavior and how to manage multiple handlers effectively.",
                            "whatToSearch": "node js event listener order prependListener",
                            "resources": [
                                {
                                    "title": "Events",
                                    "url": "https://nodejs.org/api/events.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Simulate a connection lifecycle with proper cleanup",
                            "description": "Create a class `Connection` that extends `EventEmitter`. In its constructor, accept a socket ID. Add methods `connect()` that emits a `'connected'` event, `send(data)` that emits `'data'` events, and `disconnect()` that emits `'disconnected'`. In a test script, instantiate a connection, attach listeners for these events, and simulate a short session. After disconnecting, verify that no further events are emitted. Then, implement a cleanup function that removes all listeners using `removeAllListeners()` or by saving references and using `removeListener()`. Create a second connection and ensure that listeners from the first do not interfere. Introduce a memory leak by forgetting to remove listeners and then simulate many connections; use `process.memoryUsage()` to see the leak. Finally, properly clean up and confirm memory stabilizes. This hands‑on exercise teaches you how to prevent memory leaks in long‑running event‑driven applications, a critical skill for production systems.",
                            "whatToSearch": "node js event emitter memory leak cleanup example",
                            "resources": [
                                {
                                    "title": "Remove Listeners",
                                    "url": "https://nodejs.org/api/events.html#emitterremovelistenereventname-listener",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Events",
                            "url": "https://nodejs.org/api/events.html",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Creating Event Emitters",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 1,
                            "tags": [
                                "Create custom event emitters by extending EventEmitter",
                                "Emit events with data payloads",
                                "Distinguish between direct instantiation and subclassing"
                            ],
                            "description": "An EventEmitter is an object that can announce named happenings such as \"connected\", \"data\", or \"error\" so other parts of your program can react without tight imports everywhere. You can instantiate EventEmitter directly or extend it with a class to add methods that emit at the right times. This pattern appears inside Node’s streams and networking stacks, which is why tutorials suddenly say .on(\"data\"). Designing your own emitter for a toy service—like notifying when a cache refreshes—builds intuition for larger systems. By subclassing EventEmitter, you can encapsulate the event logic inside a domain object, making your code more maintainable and testable. This approach is widely used in Node.js libraries and frameworks, and mastering it allows you to build reactive systems that are both flexible and decoupled.",
                            "whatToSearch": "node js event emitter subclass example",
                            "preparationSteps": [
                                {
                                    "title": "Create a custom event emitter class that emits start, tick, and stop events",
                                    "description": "Write a class `Timer` that extends `EventEmitter`. In the constructor, accept a duration in milliseconds. Add a `start()` method that emits a `'start'` event, then sets an interval that every second emits a `'tick'` event with the remaining time, and after the duration, emits a `'stop'` event. Also add a `stop()` method that clears the interval and emits a `'stop'` event manually. Instantiate the timer, attach listeners for `'start'`, `'tick'`, and `'stop'` that log messages. Start the timer and observe the output. Then, create a second timer instance with a different duration and attach its own listeners; verify they run independently. Also test the `stop()` method to see that it prevents further ticks. This exercise reinforces how to encapsulate event-driven behavior in a class, a pattern you'll see in many real‑world Node.js applications.",
                                    "whatToSearch": "node js extend event emitter class example",
                                    "resources": [
                                        {
                                            "title": "EventEmitter",
                                            "url": "https://www.geeksforgeeks.org/node-js-events/",
                                            "type": "article"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "EventEmitter",
                                    "url": "https://www.geeksforgeeks.org/node-js-events/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Listening to Events",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 1,
                            "tags": [
                                "Register listeners with on and once",
                                "Control execution order with prependListener",
                                "Understand the difference between persistent and one‑time listeners"
                            ],
                            "description": "Listening means registering a function that runs when an event fires. on registers every time until removed; once automatically unsubscribes after the first call, which helps for bootstrapping tasks. Multiple listeners on the same event run in registration order, which matters when one handler mutates shared state another relies on. In real servers you often attach listeners during connection setup and remove them when sockets close. Mastering the nuances of listener registration—such as using prependListener to prioritize critical handlers—gives you fine‑grained control over event processing. Knowing when to use `once` vs `on` can prevent accidental repeated executions and memory leaks.",
                            "whatToSearch": "node js event listener on vs once",
                            "preparationSteps": [
                                {
                                    "title": "Register duplicate handlers and use once to prevent double execution",
                                    "description": "Create an EventEmitter instance. Register two separate listeners for the same event using `.on()`. Both should log a message. Emit the event and confirm both fire. Now, intentionally register the same function twice using `.on()`—you’ll see it called twice. To avoid this, either keep a flag or use `.once()` if you only need one execution. Next, register a listener with `.once()` for the event and emit the event multiple times; verify it fires only once. Then, use `.prependListener()` to add a listener that runs before existing ones. Emit the event and observe the order. Finally, use `.listeners()` to inspect the current listener array and `.listenerCount()` to see how many are attached. This exercise helps you manage listener registration precisely, which is essential for building robust event-driven systems.",
                                    "whatToSearch": "node js once event listener example",
                                    "resources": [
                                        {
                                            "title": "Event Listeners",
                                            "url": "https://www.w3schools.com/nodejs/nodejs_events.asp",
                                            "type": "article"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Event Listeners",
                                    "url": "https://www.w3schools.com/nodejs/nodejs_events.asp",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Removing Event Listeners",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 1,
                            "tags": [
                                "Remove specific listeners using removeListener",
                                "Clean up all listeners with removeAllListeners",
                                "Prevent memory leaks by managing listener lifecycle"
                            ],
                            "description": "Removing listeners is how you avoid retaining closures and objects after a client disconnects or a job ends, which otherwise leaks memory in long-running Node services. removeListener needs the same function reference you passed to on, which is why anonymous inline functions are harder to clean up than named handlers. removeAllListeners exists but is a blunt tool; prefer targeted removal in real apps. Tests also benefit: teardown should reset emitters so one test does not hear another’s events. Proper listener cleanup is a fundamental practice for building scalable, long‑running applications like web servers or background workers. Failing to remove listeners can cause memory usage to grow indefinitely, eventually crashing the process.",
                            "whatToSearch": "node js remove event listener example",
                            "preparationSteps": [
                                {
                                    "title": "Implement a connection pool with proper cleanup",
                                    "description": "Create a class `ConnectionPool` that extends `EventEmitter`. It should have methods `addConnection(id)` that emits a `'connection'` event and stores the connection, and `removeConnection(id)` that emits a `'disconnect'` event and removes it. In a test script, add several connections and attach listeners for `'connection'` and `'disconnect'` using named functions. After removing a connection, verify that its `'disconnect'` listener is still attached if not removed—this would cause a leak. Then, modify `removeConnection` to also call `removeListener` on the `'disconnect'` listener for that connection. Use `listenerCount` to confirm the listener count decreases. Finally, create a scenario where a listener is accidentally attached multiple times and demonstrate that `removeListener` only removes the first occurrence, while `removeAllListeners` removes all. This exercise gives you practical tools to manage listener lifecycles and avoid memory leaks in production applications.",
                                    "whatToSearch": "node js removeAllListeners vs removeListener",
                                    "resources": [
                                        {
                                            "title": "Remove Listeners",
                                            "url": "https://nodejs.org/api/events.html#emitterremovelistenereventname-listener",
                                            "type": "documentation"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Remove Listeners",
                                    "url": "https://nodejs.org/api/events.html#emitterremovelistenereventname-listener",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Handling Errors Gracefully",
                    "preparationSlug": "nodejs/errors",
                    "goals": [
                        "backend-dev",
                        "fullstack-dev",
                        "backend-interviews"
                    ],
                    "difficulty": "intermediate",
                    "numberOfHours": 4,
                    "tags": [
                        "Learn Handling Errors Gracefully end to end with hands on preparation",
                        "Build a working Node.js workflow you can repeat locally",
                        "Turn concepts into runnable scripts and debuggable behavior"
                    ],
                    "whatToSearch": "how to handle errors in async await node js express",
                    "preparationIntro": {
                        "intro": "Handle sync errors with try/catch and async errors in .catch() or try/catch with await. Follow error-first callback convention.",
                        "points": [
                            "try/catch for sync and await.",
                            "Error-first: (err, data) => { }.",
                            "Throw meaningful errors."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Practice catching synchronous errors in a JSON parsing function",
                            "description": "Create a script that reads a JSON string from a file or user input. Use `JSON.parse` inside a `try` block to convert it to an object. If the JSON is invalid, the `catch` block should log a friendly error message and continue execution without crashing. Also include a `finally` block that logs that parsing attempt finished. Test the script with valid JSON, malformed JSON, and an empty string. Next, wrap a piece of synchronous code that might throw an error (e.g., accessing a property of `undefined`) in try/catch and handle it. Write down the error object properties (name, message, stack) and log them appropriately. This exercise teaches you how to gracefully handle runtime errors that would otherwise crash your application, a fundamental skill for building robust servers.",
                            "whatToSearch": "node js try catch json parse example",
                            "resources": [
                                {
                                    "title": "Error Handling",
                                    "url": "https://nodejs.org/en/learn/asynchronous-work/javascript-asynchronous-programming-and-callbacks",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Handle async errors in promises and async/await",
                            "description": "Write a function that returns a Promise that rejects after a delay (simulate a network error). Call it using `.then().catch()` and handle the rejection gracefully. Then, rewrite the same code using `async/await` inside a `try/catch`. Ensure that the error is caught and a fallback value is returned. Also, create a scenario where multiple promises are run in parallel with `Promise.all`, and one of them rejects. Handle the error and continue processing the successful results if possible. Finally, add a `process.on('unhandledRejection')` listener and deliberately cause an unhandled rejection to see the warning. This exercise demonstrates the importance of always handling promise rejections to avoid silent failures and process crashes.",
                            "whatToSearch": "node js promise rejection handling best practices",
                            "resources": [
                                {
                                    "title": "Promises",
                                    "url": "https://nodejs.org/en/learn/asynchronous-work/understanding-javascript-promises",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Work with error-first callbacks in file system operations",
                            "description": "Use `fs.readFile` with an error‑first callback to read a file. Inside the callback, check for `err`. If an error occurs (e.g., file not found), log the error and return without trying to use the data. If no error, process the data. Convert this pattern into a custom function that accepts a callback and uses the error-first convention. Then, use `util.promisify` to convert that function into a promise‑based one and handle errors with `.catch` or try/catch. This exercise bridges the gap between old‑style callbacks and modern error‑handling patterns, ensuring you can work with any Node.js API effectively.",
                            "whatToSearch": "node js error first callback pattern",
                            "resources": [
                                {
                                    "title": "Error First",
                                    "url": "https://www.geeksforgeeks.org/error-first-callback-in-node-js/",
                                    "type": "article"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Error Handling",
                            "url": "https://nodejs.org/en/learn/asynchronous-work/javascript-asynchronous-programming-and-callbacks",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Using try/catch for Sync Errors",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 1,
                            "tags": [
                                "Catch synchronous exceptions with try/catch",
                                "Prevent process termination from uncaught errors",
                                "Log error details for debugging"
                            ],
                            "description": "Synchronous code that throws—JSON.parse on bad input, undefined property access if you slipped—can be surrounded with try/catch so your process keeps running and you can respond with a controlled message. This is the same JavaScript mechanism you might know from browsers, but in servers uncaught exceptions can terminate the entire process depending on context, so discipline matters. try/catch does not magically wrap async functions unless you await inside the try; that is covered in the async topic. By wrapping potentially dangerous synchronous operations, you can provide fallback behavior and detailed logs, making your application more resilient. This practice is essential for handling user input, configuration parsing, and any code that might throw unexpectedly.",
                            "whatToSearch": "node js try catch synchronous error example",
                            "preparationSteps": [
                                {
                                    "title": "Parse unsafe JSON inside try/catch and branch accordingly",
                                    "description": "Create a function `safeParse(jsonString)` that returns the parsed object or a default value if parsing fails. Inside, use try/catch around `JSON.parse`. In the catch block, log the error and return `null` or a default object. Test the function with valid JSON, invalid JSON, and empty string. Next, write a function that accesses a property of a potentially undefined object (e.g., `config.database.port`). Wrap it in try/catch and provide a default port if the path is missing. Add logging to distinguish between different error types. Finally, create an error and re‑throw it after logging (so the caller can handle it). This exercise teaches you how to gracefully recover from unexpected errors and maintain application stability.",
                                    "whatToSearch": "node js try catch json parse best practice",
                                    "resources": [
                                        {
                                            "title": "Try Catch",
                                            "url": "https://www.geeksforgeeks.org/node-js-error-handling/",
                                            "type": "article"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Try Catch",
                                    "url": "https://www.geeksforgeeks.org/node-js-error-handling/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Handling Async Errors",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 1,
                            "tags": [
                                "Catch promise rejections with .catch or try/catch",
                                "Avoid unhandled rejections in production",
                                "Use async error handling in Express routes"
                            ],
                            "description": "Asynchronous errors may appear as rejected Promises, which async/await turns into exceptions you can catch with try/catch inside an async function, or as err arguments in callbacks. Unhandled rejections in newer Node versions warn loudly because they often indicate missing error middleware in Express or a forgotten return after res.status. During learning, temporarily attach process.on(\"unhandledRejection\") to log stacks while you fix sources—not as a permanent bandage. Proper async error handling is critical for preventing server crashes and providing meaningful feedback to clients. It also enables you to build reliable systems that degrade gracefully when external services fail.",
                            "whatToSearch": "node js async await error handling best practices",
                            "preparationSteps": [
                                {
                                    "title": "Simulate an API call that fails and handle the error",
                                    "description": "Write an async function `fetchUser(id)` that returns a promise which rejects if the id is not found (use `setTimeout` to mimic network). Call it inside an async function with try/catch. In the catch, return a user object with an error flag or a default user. Then, use `Promise.all` to fetch multiple users concurrently and handle any rejection by logging it and continuing with the successful ones. Also, attach a `process.on('unhandledRejection')` listener and intentionally create an unhandled rejection (e.g., a promise without a catch) to observe the warning. Finally, convert the error handling to use `.then().catch()` and compare the readability with async/await. This exercise gives you a comprehensive understanding of managing asynchronous errors.",
                                    "whatToSearch": "node js promise all error handling",
                                    "resources": [
                                        {
                                            "title": "Async Errors",
                                            "url": "https://nodejs.org/en/learn/asynchronous-work/javascript-asynchronous-programming-and-callbacks",
                                            "type": "documentation"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Async Errors",
                                    "url": "https://nodejs.org/en/learn/asynchronous-work/javascript-asynchronous-programming-and-callbacks",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Using Error-First Callbacks",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 1,
                            "tags": [
                                "Implement functions using error-first callback pattern",
                                "Handle errors in callback‑based APIs",
                                "Convert callbacks to promises with util.promisify"
                            ],
                            "description": "Error-first callbacks always receive err as the first parameter; if it is not null or undefined, you must handle the failure and avoid reading data that never arrived. This convention is baked into older fs APIs and many tutorials, so skipping the check produces classic bugs like reading undefined files. Early return after handling err keeps indentation shallow compared to nested else branches. When you promisify such APIs, the convention disappears into rejections, but maintenance work still requires reading the original style. Knowing how to work with error‑first callbacks allows you to use a vast array of Node.js core modules and many npm packages that still follow this pattern, and to convert them to promises for cleaner code.",
                            "whatToSearch": "node js error first callback example",
                            "preparationSteps": [
                                {
                                    "title": "Write a function that uses error-first callback and then promisify it",
                                    "description": "Create a function `readConfig(path, callback)` that reads a file and parses JSON. It should follow the error‑first pattern: if the file does not exist or JSON is invalid, call `callback(err)` with an error; otherwise call `callback(null, data)`. Test it by passing a valid file, a missing file, and a file with invalid JSON. Then, use `util.promisify` to convert `readConfig` into a promise‑based function. Handle errors with `.catch` and try/catch. Also, write a small wrapper that uses the callback version inside a promise constructor to understand how promisify works under the hood. This exercise bridges the gap between older and modern Node.js code, making you versatile in any codebase.",
                                    "whatToSearch": "node js util promisify error first callback",
                                    "resources": [
                                        {
                                            "title": "Error First",
                                            "url": "https://www.geeksforgeeks.org/error-first-callback-in-node-js/",
                                            "type": "article"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Error First",
                                    "url": "https://www.geeksforgeeks.org/error-first-callback-in-node-js/",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            "section": 4,
            "title": "Building Web Servers with Express",
            "description": "Express Setup, Middleware, Routing, and HTTP Request Handling",
            "topics": [
                {
                    "title": "Getting Started with Express",
                    "preparationSlug": "nodejs/express-intro",
                    "goals": [
                        "backend-dev",
                        "fullstack-dev",
                        "backend-interviews"
                    ],
                    "difficulty": "intermediate",
                    "numberOfHours": 5,
                    "tags": [
                        "Learn Getting Started with Express end to end with hands on preparation",
                        "Build a working Node.js workflow you can repeat locally",
                        "Turn concepts into runnable scripts and debuggable behavior"
                    ],
                    "whatToSearch": "express js hello world example step by step",
                    "preparationIntro": {
                        "intro": "Express is the most popular Node.js web framework. Install, define routes for HTTP methods, and use route parameters for dynamic URLs.",
                        "points": [
                            "app.get, app.post, app.put, app.delete.",
                            "Route params: /users/:id.",
                            "res.json, res.send, res.status."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Install Express and create a basic server with a start script",
                            "description": "Create a new folder for this exercise and run `npm init -y` to initialize a package.json. Install Express with `npm install express`. Create a file `server.js` and write code that imports Express, creates an app, and listens on a port (e.g., 3000). Add a simple `app.get('/')` route that responds with a message. Modify the `scripts` section of package.json to add `\"start\": \"node server.js\"`. Run the server with `npm start` and test it in your browser. Then, intentionally cause an error by trying to start the server again while it's running (open a second terminal and run `npm start` again). Observe the port-in-use error and fix it by stopping the first server or using a different port. Write down the steps and the error message for future reference. This exercise gives you a repeatable Express setup that you'll use in every project.",
                            "whatToSearch": "how to install express and create a server with npm start",
                            "resources": [
                                {
                                    "title": "Express Guide",
                                    "url": "https://expressjs.com/en/starter/installing.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Add multiple route handlers and understand route matching order",
                            "description": "In your `server.js`, add several routes: a GET `/` that returns a simple HTML message, a GET `/about` that returns JSON, and a GET `/users` that returns an array of user objects. Add a route for `app.get('/users/:id')` that returns a single user by ID. Also add a `app.all('*')` catch-all route that returns a 404 JSON response. Reorder the routes so the catch-all is last. Test each route with your browser or `curl`. Now, add a second handler for `/` that also matches but does not call `next()`. Observe that the second handler never runs. This demonstrates that the first matching route wins and you need `next()` to pass control. This exercise teaches you how Express matches routes and the importance of handler order.",
                            "whatToSearch": "express route order and next function example",
                            "resources": [
                                {
                                    "title": "Routing",
                                    "url": "https://expressjs.com/en/guide/routing.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Refactor monolithic routes into separate routers",
                            "description": "Start with a single `server.js` that contains all routes for users and products. Create a new folder `routes`. Inside, create `users.js` and `products.js`. In each file, use `express.Router()` to define related routes (e.g., `router.get('/')`, `router.get('/:id')`, `router.post('/')`). Export the router. In `server.js`, import these routers and mount them with `app.use('/users', usersRouter)` and `app.use('/products', productsRouter)`. Test that all endpoints work as before. Then, add a middleware that logs request details only for the users router (using `router.use`). Verify that it does not affect products routes. This exercise shows how to organize code by feature, which is essential for maintainable applications.",
                            "whatToSearch": "express modular routing with express.Router example",
                            "resources": [
                                {
                                    "title": "Router",
                                    "url": "https://expressjs.com/en/4x/api.html#router",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Work with route parameters and add basic validation",
                            "description": "Create a route `/items/:id` that reads the `id` from `req.params`. Return a JSON object with the id and a message. Add a second route `/search/:category?` where the parameter is optional (use `?`). Test both. Now, add a simple middleware function that validates the `id` parameter: if it's not a number, return a 400 error with a JSON message. Use `app.param()` to apply validation to any route with `:id`. Test with a valid number and with a string. Then, add a query parameter `?limit=10` and read it from `req.query`. Return the limit in the response. This exercise gives you hands-on experience with dynamic routes, optional parameters, and basic validation.",
                            "whatToSearch": "express route params validation middleware",
                            "resources": [
                                {
                                    "title": "Params",
                                    "url": "https://www.geeksforgeeks.org/express-js-req-params-property/",
                                    "type": "article"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Express Guide",
                            "url": "https://expressjs.com/en/starter/installing.html",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Installing and Setting Up Express",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 2,
                            "tags": [
                                "Initialize an Express project with npm",
                                "Create a basic Express server and start it",
                                "Add a start script to package.json for repeatable runs"
                            ],
                            "description": "Installing Express adds a dependency your code imports, typically creating an app by calling express() and later calling listen with a port. The setup is intentionally small so you can see how Node’s HTTP server is wrapped with routing helpers. Most teams keep server startup in one file—sometimes server.js—and gradually move routes out as the app grows. You should confirm package.json lists express under dependencies, not devDependencies, because production containers need it. By following this setup, you establish a solid foundation for any Express project. You'll also learn to handle common issues like port conflicts and environment variables, which are essential for local development and deployment.",
                            "whatToSearch": "how to set up express project from scratch",
                            "preparationSteps": [
                                {
                                    "title": "Create an Express project with a start script and test it",
                                    "description": "Create a new folder and run `npm init -y` to create a package.json. Install Express with `npm install express`. Create a file `server.js` and write the minimal code: `const express = require('express'); const app = express(); const PORT = process.env.PORT || 3000; app.get('/', (req, res) => res.send('Hello Express')); app.listen(PORT, () => console.log(`Server running on port ${PORT}`));`. In package.json, add `\"start\": \"node server.js\"`. Run `npm start` and open `http://localhost:3000` in a browser to see the message. Next, change the port in the code to 3001 and run `npm start` again, but before stopping the first process, run it in a second terminal—you'll get an error because the port is already in use. Kill the first server with Ctrl+C and restart. Finally, set an environment variable `PORT=4000` and run `npm start` again to see that the server uses that port. Document the steps and the error messages you encountered. This exercise gives you a repeatable Express setup and teaches you about process management and environment configuration.",
                                    "whatToSearch": "express app listen port environment variable",
                                    "resources": [
                                        {
                                            "title": "Express Setup",
                                            "url": "https://www.geeksforgeeks.org/express-js/",
                                            "type": "article"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Express Setup",
                                    "url": "https://www.geeksforgeeks.org/express-js/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Understanding Routing",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 2,
                            "tags": [
                                "Define routes for different HTTP methods",
                                "Use route parameters and query strings",
                                "Understand route matching order and fallback routes"
                            ],
                            "description": "Routing is how Express decides which function runs for a given HTTP method and URL path combination. app.get handles reads, app.post often creates resources, put/patch update, delete removes—though you still design specifics. You can stack multiple handlers on one route for small pipelines before larger middleware sections. Understanding order matters: the first matching route wins unless you call next. By mastering routing, you'll be able to build RESTful APIs that are easy to understand and maintain. You'll also learn to structure routes logically, handle optional segments, and provide meaningful responses for unmatched paths, which is a key skill for any back-end developer.",
                            "whatToSearch": "express routing methods and order examples",
                            "preparationSteps": [
                                {
                                    "title": "Implement a CRUD API with in-memory storage and test all methods",
                                    "description": "Create an Express server with an array to store items (e.g., `let items = [{ id: 1, name: 'item1' }]`). Implement the following routes: GET `/items` to list all items, GET `/items/:id` to get a single item (return 404 if not found), POST `/items` to add a new item (accept JSON body, assign a new id, return 201), PUT `/items/:id` to replace an item (return 404 if not found), PATCH `/items/:id` to partially update (return 404 if not found), DELETE `/items/:id` to delete an item (return 204 on success). For POST and PUT/PATCH, validate that the request body has a `name` property; if missing, return 400. Use `curl` or Postman to test each endpoint. Write down the responses for success and error cases. This exercise builds a complete REST API from scratch and reinforces the relationship between HTTP methods and resource operations.",
                                    "whatToSearch": "express rest api tutorial with in memory array",
                                    "resources": [
                                        {
                                            "title": "Routing",
                                            "url": "https://expressjs.com/en/guide/routing.html",
                                            "type": "documentation"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Routing",
                                    "url": "https://expressjs.com/en/guide/routing.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Using express.Router for modular routes",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 2,
                            "tags": [
                                "Organize routes into separate files using express.Router",
                                "Mount routers at specific paths with app.use",
                                "Apply middleware scoped to a router"
                            ],
                            "description": "express.Router creates a mini-app you mount with app.use(\"/prefix\", router), which keeps users.js, orders.js, and auth.js separate while sharing one main application instance. Routers can define their own middleware that runs only for that subtree—handy before you add authentication checks per area. This pattern is what employers expect when they say “feature-based structure.” Refactoring from a monolithic app.js to routers is a common mid-project milestone. By adopting this pattern, you'll create codebases that are easier to navigate, test, and scale. You'll also be able to add features like authentication or logging to specific groups of routes without affecting others.",
                            "whatToSearch": "express router modular routing example",
                            "preparationSteps": [
                                {
                                    "title": "Extract user routes into a separate router and add router‑specific logging",
                                    "description": "Start with a single `server.js` that contains routes for users (GET, POST, etc.). Create a new file `routes/users.js`. In it, use `express.Router()` to define all user-related routes. Export the router. In `server.js`, import it and mount it with `app.use('/users', usersRouter)`. Test that all endpoints still work. Now, in `users.js`, add a middleware using `router.use()` that logs every request to the user routes with a timestamp. Verify that this middleware only runs for paths starting with `/users`. Then, create another router for products and mount it at `/products` with its own logging middleware. This exercise demonstrates how to keep your application organized and how to apply cross-cutting concerns to specific parts of your API.",
                                    "whatToSearch": "express router middleware per route example",
                                    "resources": [
                                        {
                                            "title": "Router",
                                            "url": "https://expressjs.com/en/4x/api.html#router",
                                            "type": "documentation"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Router",
                                    "url": "https://expressjs.com/en/4x/api.html#router",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Using Route Parameters",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 2,
                            "tags": [
                                "Extract parameters from URLs with req.params",
                                "Differentiate between route parameters and query strings",
                                "Validate and coerce parameter types before use"
                            ],
                            "description": "Route parameters are named segments in the path such as /users/:userId that Express captures into req.params as strings. They are ideal for resource identifiers in REST APIs, while query strings like ?page=2 usually handle filters or pagination. Because params are always strings, you must validate or parse them before using them as numbers or ObjectIds in Mongo. Missing validation leads to confusing database errors instead of clean 400 responses—validation middleware comes later, but awareness starts here. By learning to handle route parameters correctly, you'll be able to build intuitive, RESTful endpoints and provide meaningful error messages when clients supply invalid data.",
                            "whatToSearch": "express route parameters validation example",
                            "preparationSteps": [
                                {
                                    "title": "Add route parameter validation with a custom middleware and app.param",
                                    "description": "Create an Express server with a route `/users/:userId`. Write a middleware that checks if `req.params.userId` is a valid integer (use `Number.isInteger(Number(req.params.userId))`). If not, respond with a 400 JSON error. Use `app.param('userId', callback)` to apply this validation automatically to any route with `:userId`. Add a second route `/posts/:postId` and use `app.param('postId', ...)` to validate it as well. Test both with valid and invalid inputs. Then, add a query parameter `?limit=10` to a list route and parse it to a number, defaulting to 10 if missing or invalid. This exercise shows you how to keep your route handlers clean by centralizing validation and how to work with both path and query parameters.",
                                    "whatToSearch": "express app.param validation example",
                                    "resources": [
                                        {
                                            "title": "Params",
                                            "url": "https://www.geeksforgeeks.org/express-js-req-params-property/",
                                            "type": "article"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Params",
                                    "url": "https://www.geeksforgeeks.org/express-js-req-params-property/",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Working with Middleware",
                    "preparationSlug": "nodejs/express-middleware",
                    "goals": [
                        "backend-dev",
                        "fullstack-dev",
                        "backend-interviews"
                    ],
                    "difficulty": "intermediate",
                    "numberOfHours": 5,
                    "tags": [
                        "Learn Working with Middleware end to end with hands on preparation",
                        "Build a working Node.js workflow you can repeat locally",
                        "Turn concepts into runnable scripts and debuggable behavior"
                    ],
                    "whatToSearch": "express middleware order express.json where to put",
                    "preparationIntro": {
                        "intro": "Middleware functions process requests before route handlers. Use express.json() for body parsing, express.static for files.",
                        "points": [
                            "(req, res, next) => { next(); }.",
                            "Order matters; call next().",
                            "Error middleware: (err, req, res, next)."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create logging and timing middleware to understand the flow",
                            "description": "Write a middleware function that logs the request method and URL, then records the start time. After the route handler, log the elapsed time. To do this, you'll need to use `res.on('finish')` or store the start time in a variable and log it after the route handler runs. Add this middleware at the beginning of your app and test it with a few routes. Then, add another middleware that modifies the request object (e.g., adds a timestamp to `req`) and passes it to the next handler. Observe that order matters: if you place the logging middleware after a route that doesn't call `next()`, it won't run. Also, intentionally forget to call `next()` in a middleware and see that the request hangs. This exercise solidifies how middleware works and why proper ordering and `next()` calls are critical.",
                            "whatToSearch": "express middleware request logging and timing example",
                            "resources": [
                                {
                                    "title": "Middleware",
                                    "url": "https://expressjs.com/en/guide/using-middleware.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Configure built‑in middleware for JSON parsing and static files",
                            "description": "Create an Express server that uses `express.json()` to parse incoming JSON bodies. Add a POST route that reads `req.body` and returns the data. Test it with Postman sending a JSON payload. Then, create a `public` folder with an `index.html` file. Add `express.static('public')` middleware. Access `http://localhost:3000/index.html` and see that it serves the file. Now, change the order: place the static middleware before the JSON parser and see that it doesn't break, but try to serve a file with the same name as a route and observe which takes precedence. This exercise teaches you to use Express's built‑in middleware for common tasks and how their placement affects request processing.",
                            "whatToSearch": "express json static middleware order",
                            "resources": [
                                {
                                    "title": "Built-in",
                                    "url": "https://expressjs.com/en/guide/using-middleware.html#middleware.built-in",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Write custom middleware for authentication and attach user to request",
                            "description": "Create a middleware function `authenticate` that checks for an `Authorization` header. If the header equals a hardcoded token (e.g., 'secret'), attach a user object to `req.user` and call `next()`. Otherwise, send a 401 JSON error. Apply this middleware to a set of protected routes using `app.use('/api', authenticate)` or on individual routes. Test with and without the header. Next, create a middleware factory that takes a required role and returns a middleware that checks `req.user.role`. Apply it to specific routes. This exercise shows how to build reusable security middleware, a fundamental pattern in real‑world applications.",
                            "whatToSearch": "express custom authentication middleware example",
                            "resources": [
                                {
                                    "title": "Custom Middleware",
                                    "url": "https://www.geeksforgeeks.org/how-to-create-custom-middleware-in-express/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Implement error-handling middleware for centralized error responses",
                            "description": "Write an Express app with several routes that may throw errors (e.g., simulate a database error). Add an error-handling middleware with four parameters: `(err, req, res, next)`. In this middleware, log the error and send a JSON response with a 500 status and a generic message. Place it after all routes. Test by making requests that trigger errors and verify that the error middleware catches them and sends a consistent response. Then, add a route that calls `next(err)` with a custom error object. In the error middleware, examine the error type and send appropriate status codes (e.g., 404 for not found). This exercise gives you a robust way to handle errors across your entire application without repeating code.",
                            "whatToSearch": "express error handling middleware example",
                            "resources": [
                                {
                                    "title": "Error Handling",
                                    "url": "https://www.geeksforgeeks.org/error-handling-in-express-js/",
                                    "type": "article"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Middleware",
                            "url": "https://expressjs.com/en/guide/using-middleware.html",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Understanding Middleware Functions",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 2,
                            "tags": [
                                "Explain how middleware functions process requests",
                                "Use next() to pass control to the next middleware",
                                "Understand that order of registration matters"
                            ],
                            "description": "Middleware functions sit between the raw HTTP request and your final route handler, each able to read or mutate req/res and then either call next() to continue or end the response. Typical uses include logging, authentication, parsing bodies, and attaching user context. Forgetting next() leaves browsers spinning; calling next after res.send can double-send and throw. Order is not cosmetic: authentication before business logic, parsers before routes that read req.body. Mastering middleware is essential for building modular, maintainable Express applications, as it allows you to separate cross-cutting concerns into reusable pieces.",
                            "whatToSearch": "express middleware next function order explained",
                            "preparationSteps": [
                                {
                                    "title": "Build a chain of middleware that modifies the request and logs steps",
                                    "description": "Create an Express server with three middleware functions registered with `app.use()`. The first middleware adds a property `req.requestTime = Date.now()`. The second middleware adds `req.requestId = Math.random().toString(36)`. The third middleware logs `req.requestTime` and `req.requestId` and then calls `next()`. After these, add a route that returns a JSON object with the requestTime and requestId. Run the server and send a request. Observe that the route receives the modified request object. Now, reorder the middlewares and see how the logs change. Finally, add a middleware that sends a response before the route (e.g., if a certain header is present) and verify that the route never runs. This exercise demonstrates how middleware can be used to augment the request, how order affects execution, and how early responses can short‑circuit the chain.",
                                    "whatToSearch": "express middleware modify request object example",
                                    "resources": [
                                        {
                                            "title": "Middleware Basics",
                                            "url": "https://www.geeksforgeeks.org/middleware-in-express-js/",
                                            "type": "article"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Middleware Basics",
                                    "url": "https://www.geeksforgeeks.org/middleware-in-express-js/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using Built-in Middleware",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 2,
                            "tags": [
                                "Parse JSON bodies with express.json()",
                                "Serve static files with express.static()",
                                "Handle URL-encoded form data with express.urlencoded()"
                            ],
                            "description": "Express ships helpers like express.json for application/json bodies, express.urlencoded for HTML forms, and express.static for serving files from a folder—each registered with app.use. Without json parsing, req.body is undefined and beginners assume Postman is broken. Static middleware is how many full-stack setups serve built React bundles from /dist. You should know where to place these: generally near the top after security headers if you add them later. By using built-in middleware, you can quickly add essential functionality without installing extra packages, and you'll understand how to integrate them with your own custom logic.",
                            "whatToSearch": "express built in middleware json static urlencoded",
                            "preparationSteps": [
                                {
                                    "title": "Configure an API that accepts JSON and form data, and serves static files",
                                    "description": "Create an Express app. Add `app.use(express.json())` to parse JSON bodies. Add a POST route `/api/data` that echoes the received JSON. Test with Postman. Add `app.use(express.urlencoded({ extended: true }))` to parse form data. Add a POST route `/api/form` that echoes the parsed fields. Test by sending a form-urlencoded request. Now, create a `public` folder with an `index.html` and a `style.css`. Add `app.use(express.static('public'))`. Access `http://localhost:3000/index.html` and `http://localhost:3000/style.css`. Verify they are served. Change the order: move the static middleware above the JSON parser and see that the routes still work, but try to send a POST request to `/api/data` with a body that is not JSON; you'll see the static middleware might not interfere. This exercise shows you how to configure Express for the most common data formats and file serving.",
                                    "whatToSearch": "express json urlencoded static middleware example",
                                    "resources": [
                                        {
                                            "title": "Built-in",
                                            "url": "https://expressjs.com/en/guide/using-middleware.html#middleware.built-in",
                                            "type": "documentation"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Built-in",
                                    "url": "https://expressjs.com/en/guide/using-middleware.html#middleware.built-in",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Creating Custom Middleware",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 2,
                            "tags": [
                                "Write reusable middleware functions",
                                "Create middleware factories with parameters",
                                "Use middleware to add data to the request object"
                            ],
                            "description": "Custom middleware is just a function you reuse: validate API keys, attach req.user from a header, or enforce feature flags. Factory functions that return middleware let you parameterize rules, such as role checks. Keep side effects obvious and avoid surprising async behavior—if you await, handle errors with next(err). This topic bridges to Passport and JWT sections where “is the user logged in?” becomes middleware. By creating your own middleware, you can encapsulate repeated logic and keep your route handlers lean and focused on business logic.",
                            "whatToSearch": "express custom middleware function example",
                            "preparationSteps": [
                                {
                                    "title": "Build a role-based access control middleware using a factory function",
                                    "description": "Create an Express app with a few routes that represent different resources. Write a middleware factory `requireRole(role)` that returns a function `(req, res, next) => { if (req.user && req.user.role === role) next(); else res.status(403).json({ error: 'Forbidden' }); }`. For this to work, you need a middleware that sets `req.user` first (e.g., from an API key). Implement a simple `authenticate` middleware that reads an API key from a header and sets `req.user = { role: 'admin' }` for a specific key. Apply `authenticate` globally, then apply `requireRole('admin')` on some routes and `requireRole('user')` on others. Test with different keys. Also, try to combine the two into a single middleware factory that accepts both authentication and authorization logic. This exercise shows how to create flexible, reusable security middleware.",
                                    "whatToSearch": "express role based middleware factory",
                                    "resources": [
                                        {
                                            "title": "Custom Middleware",
                                            "url": "https://www.geeksforgeeks.org/how-to-create-custom-middleware-in-express/",
                                            "type": "article"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Custom Middleware",
                                    "url": "https://www.geeksforgeeks.org/how-to-create-custom-middleware-in-express/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Advanced Middleware Patterns",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 2,
                            "tags": [
                                "Use arrays of middleware for route-specific logic",
                                "Implement async error handling wrappers",
                                "Build a centralized error-handling middleware"
                            ],
                            "description": "Advanced patterns include passing arrays of middleware to a route, composing small functions, and using error middleware with four arguments placed after all routes. Async route handlers should never throw directly without a catch—wrappers exist to call next(err) automatically. Understanding this prevents production 500s that bypass your JSON error format. Some teams adopt util packages for asyncHandler; others write a one-liner. By adopting these patterns, you'll write more robust and maintainable Express applications, handling errors consistently and organizing middleware effectively.",
                            "whatToSearch": "express advanced middleware patterns async handler",
                            "preparationSteps": [
                                {
                                    "title": "Create an asyncHandler wrapper and use it with error middleware",
                                    "description": "Write an `asyncHandler` function that takes an async route handler and returns a function that catches any promise rejection and passes it to `next(err)`. Use it to wrap several async routes that may throw errors (e.g., `throw new Error('DB error')`). Add a central error-handling middleware that logs the error and sends a JSON response with the appropriate status. Test that errors from async routes are correctly caught and passed to the error middleware. Then, create a route that uses an array of middleware: first a validation middleware, then the async handler. Demonstrate that the error middleware works for errors from the validation middleware as well. This exercise gives you a production‑ready pattern for handling asynchronous errors in Express.",
                                    "whatToSearch": "express async handler wrapper error handling",
                                    "resources": [
                                        {
                                            "title": "Middleware Patterns",
                                            "url": "https://www.geeksforgeeks.org/error-handling-in-express-js/",
                                            "type": "article"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Middleware Patterns",
                                    "url": "https://www.geeksforgeeks.org/error-handling-in-express-js/",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Handling Requests and Responses",
                    "preparationSlug": "nodejs/express-requests",
                    "goals": [
                        "backend-dev",
                        "fullstack-dev",
                        "backend-interviews"
                    ],
                    "difficulty": "intermediate",
                    "numberOfHours": 5,
                    "tags": [
                        "Learn Handling Requests and Responses end to end with hands on preparation",
                        "Build a working Node.js workflow you can repeat locally",
                        "Turn concepts into runnable scripts and debuggable behavior"
                    ],
                    "whatToSearch": "express req.body undefined after postman fix",
                    "preparationIntro": {
                        "intro": "req holds query params, body, headers, params. res sends responses with status, JSON, or HTML.",
                        "points": [
                            "req.query, req.body, req.params, req.headers.",
                            "res.json(), res.status(), res.send().",
                            "Check req.method for routing."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Extract and log all request data types in a debug route",
                            "description": "Create an Express server with a route that accepts GET, POST, PUT, and DELETE. For each method, log the URL, method, query parameters, route parameters, headers, and body (if any). Use `req.query`, `req.params`, `req.headers`, and `req.body`. Test with a variety of requests using Postman: send JSON bodies, form data (after adding `express.urlencoded`), and query strings. For POST, try sending an invalid JSON to see what happens. Then, add a middleware that logs the raw request body as a string (using a stream) to debug encoding issues. This exercise gives you a complete picture of what information is available in the request object and how to access it, which is crucial for debugging and building APIs.",
                            "whatToSearch": "express log request body headers params query",
                            "resources": [
                                {
                                    "title": "Request Response",
                                    "url": "https://expressjs.com/en/4x/api.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Send different response types and status codes",
                            "description": "Create several routes that demonstrate different response methods: `res.send()` with a string, `res.json()` with an object, `res.status(201).json()` for created, `res.status(400).json()` for bad request, `res.sendFile()` to send an image, and `res.download()` to prompt a file download. Also implement a route that sets a custom header with `res.setHeader()`. Test each route and observe the network tab in the browser or use `curl -v` to see headers. Then, implement a route that sometimes fails and sends a 500 error. Finally, write a middleware that adds a custom response header to every response (e.g., `X-Powered-By`). This exercise covers the most common response patterns and teaches you how to control every aspect of the HTTP response.",
                            "whatToSearch": "express send json file download status code",
                            "resources": [
                                {
                                    "title": "Response Object",
                                    "url": "https://www.geeksforgeeks.org/express-js-res-object/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Handle file uploads with multer including validation and error handling",
                            "description": "Install multer (`npm install multer`). Create a route that accepts a single file upload. Configure multer to store files on disk (or in memory) and set a size limit (e.g., 2MB). Add a `fileFilter` to only allow certain file types (e.g., images). Handle errors using multer's error handling (e.g., if file size exceeds limit, return a 400 response). Test by uploading a valid image, a file that is too large, and a file with an invalid type. Also upload a file with a field name that doesn't match. After a successful upload, move the file to a permanent location and return a success message. This exercise gives you practical experience with handling multipart data, a common requirement in web applications.",
                            "whatToSearch": "multer file upload express validation example",
                            "resources": [
                                {
                                    "title": "multer",
                                    "url": "https://www.npmjs.com/package/multer",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Request Response",
                            "url": "https://expressjs.com/en/4x/api.html",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Accessing Request Data",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 2,
                            "tags": [
                                "Read query strings with req.query",
                                "Access URL parameters with req.params",
                                "Parse request bodies with middleware and read req.body",
                                "Inspect request headers with req.headers"
                            ],
                            "description": "req.query holds URL search parameters, req.params holds route segments, req.body holds parsed bodies when middleware ran, and req.headers exposes metadata like authorization, content type, and custom tracing ids. Confusing these produces subtle bugs: pagination belongs in query, ids often in params, and create payloads in body. Headers are lowercased in Node’s object, but clients may send mixed case—know how to read authorization for Bearer tokens later. This topic sits before validation chapters: your job now is accurate access, not full schemas. By mastering request data extraction, you'll be able to build APIs that correctly interpret client input and provide appropriate responses.",
                            "whatToSearch": "express req query params body headers difference",
                            "preparationSteps": [
                                {
                                    "title": "Build a debug endpoint that returns a structured summary of the request",
                                    "description": "Create an Express route `/debug` that responds with a JSON object containing: `method`, `url`, `query`, `params`, `headers` (filter out sensitive ones like authorization), and `body` (only if present and after ensuring body parser middleware is applied). Use `req.method`, `req.url`, `req.query`, `req.params`, `req.headers`, and `req.body`. Add middleware `express.json()` and `express.urlencoded({ extended: true })` to parse bodies. Test the endpoint with various requests: GET with query, POST with JSON body, POST with form data, and a route that has parameters (e.g., `/debug/123`). Also test with a request that includes an `Authorization` header. In production, you would disable such debug endpoints, but for learning it's invaluable to see exactly what Express receives. This exercise gives you a comprehensive understanding of the request object and helps you debug client-server communication.",
                                    "whatToSearch": "express debug request info endpoint",
                                    "resources": [
                                        {
                                            "title": "Request Object",
                                            "url": "https://www.geeksforgeeks.org/express-js-req-object/",
                                            "type": "article"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Request Object",
                                    "url": "https://www.geeksforgeeks.org/express-js-req-object/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Sending Responses",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 2,
                            "tags": [
                                "Send JSON responses with res.json()",
                                "Set HTTP status codes with res.status()",
                                "Send files and download attachments",
                                "Add custom headers to responses"
                            ],
                            "description": "Responses combine an HTTP status code, headers, and a body. res.status(201).json({...}) is the common create pattern; res.send can emit strings or buffers; res.download streams files. Clients and proxies rely on correct status codes for caching and retries, so guessing 200 for everything hurts tooling. Always ensure one response path fires—early returns help. By understanding the response object, you can craft APIs that are both correct and efficient, setting the right expectations for clients and improving the overall developer experience.",
                            "whatToSearch": "express res status json send download",
                            "preparationSteps": [
                                {
                                    "title": "Create a set of helper functions to standardize API responses",
                                    "description": "Write an Express application with several routes. Instead of calling `res.json()` directly, create two helper functions: `sendSuccess(res, data, status = 200)` and `sendError(res, message, status = 500)`. The success helper returns a JSON object with `{ success: true, data }` and the error helper returns `{ success: false, error: message }`. Use these helpers in all routes. For example, in a GET route, if the resource is found, call `sendSuccess`; if not found, call `sendError(res, 'Not found', 404)`. In a POST route, on success, call `sendSuccess` with status 201. Test the routes with a client and ensure the response format is consistent. Then, add a custom header `X-API-Version` to all responses using a middleware. This exercise enforces a consistent API response format, which is a best practice for maintainable APIs.",
                                    "whatToSearch": "express consistent api response format helper",
                                    "resources": [
                                        {
                                            "title": "Response Object",
                                            "url": "https://www.geeksforgeeks.org/express-js-res-object/",
                                            "type": "article"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Response Object",
                                    "url": "https://www.geeksforgeeks.org/express-js-res-object/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Handling file uploads with multer",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 2,
                            "tags": [
                                "Configure multer for single and multiple file uploads",
                                "Set file size limits and file type filters",
                                "Handle upload errors and clean up files on failure"
                            ],
                            "description": "Multer middleware parses multipart/form-data, which browsers and mobile clients use for file fields alongside text fields. You configure disk or memory storage, field names, and limits so users cannot upload multi-gigabyte surprises. Always validate file types beyond trusting extensions—magic byte checks or allowlists reduce malware risk. In production you often push buffers or streams to S3-like storage instead of keeping files on the web server disk. By mastering multer, you'll be able to build features like profile picture uploads, document submissions, and file attachments, handling them securely and efficiently.",
                            "whatToSearch": "multer file upload with validation and error handling",
                            "preparationSteps": [
                                {
                                    "title": "Build a file upload API with size and type validation using multer",
                                    "description": "Install multer. Create an Express server with a POST route `/upload`. Configure multer with storage (disk or memory), set `limits: { fileSize: 2 * 1024 * 1024 }` (2 MB), and add a `fileFilter` that only allows `image/jpeg` and `image/png`. In the route, use `upload.single('avatar')` and handle the request. If upload fails due to size or file type, multer will pass an error to the route; catch it and send a 400 response with a clear message. On success, save the file to a `uploads` folder (if using disk storage) or process the buffer (if memory). Return a JSON response with the file information. Test by uploading a valid image, a text file, and a file larger than 2 MB. Also try to upload without a file or with the wrong field name. Finally, add a route that accepts multiple files using `upload.array('photos', 5)` and test accordingly. This exercise covers all the common file upload scenarios you'll encounter.",
                                    "whatToSearch": "multer file size limit filefilter error handling",
                                    "resources": [
                                        {
                                            "title": "multer",
                                            "url": "https://www.npmjs.com/package/multer",
                                            "type": "documentation"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "multer",
                                    "url": "https://www.npmjs.com/package/multer",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            "section": 5,
            "title": "Database Integration",
            "description": "MongoDB with Mongoose, SQL Clients, ORMs, Migrations, and Transactions",
            "topics": [
                {
                    "title": "Working with MongoDB",
                    "preparationSlug": "nodejs/mongodb",
                    "goals": [
                        "backend-dev",
                        "fullstack-dev",
                        "backend-interviews"
                    ],
                    "difficulty": "intermediate",
                    "numberOfHours": 6,
                    "tags": [
                        "Learn Working with MongoDB end to end with hands on preparation",
                        "Build a working Node.js workflow you can repeat locally",
                        "Turn concepts into runnable scripts and debuggable behavior"
                    ],
                    "whatToSearch": "mongoose connect mongodb atlas node js example",
                    "preparationIntro": {
                        "intro": "Mongoose is the ODM for MongoDB in Node.js. Connect, define schemas and models, and perform CRUD operations.",
                        "points": [
                            "Connect with mongoose.connect(uri).",
                            "Schema defines fields; Model is constructor.",
                            "Model.create, find, findById, updateOne, deleteOne."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Set up MongoDB connection with Mongoose and handle connection events",
                            "description": "Create a new Node project, install Mongoose, and write a script that connects to a local MongoDB instance or an Atlas cluster. Store the connection string in an environment variable. Add event listeners for 'connected', 'error', and 'disconnected' to log the connection status. Use an async function with try/catch to handle connection errors. After a successful connection, perform a simple operation like listing database names to confirm connectivity. Then, intentionally cause a connection error by using an invalid URI and observe how the error event is triggered. Finally, implement graceful shutdown: listen for SIGINT, close the Mongoose connection, and exit the process. This exercise gives you a production-ready connection pattern that you'll reuse in all your MongoDB projects.",
                            "whatToSearch": "mongoose connect with event listeners and graceful shutdown",
                            "resources": [
                                {
                                    "title": "Mongoose",
                                    "url": "https://mongoosejs.com/docs/index.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Define Mongoose schemas with validation and middleware",
                            "description": "Create a schema for a User with fields: name (required string), email (required unique string, lowercase), age (minimum 0), and createdAt (default Date.now). Add built-in validation (e.g., match email regex) and custom validation for age. Enable timestamps. Write a pre-save middleware that hashes a password field (if present) using bcrypt. Register the model. Then, write a separate schema for a Post that references the User via ObjectId. Add a virtual property `fullName` that combines first and last name. Test the schema by creating a user and a post, and then query with populate to get the user details. This exercise covers all the essential schema features you'll need in real applications.",
                            "whatToSearch": "mongoose schema validation pre save hook and virtuals",
                            "resources": [
                                {
                                    "title": "Schemas",
                                    "url": "https://www.geeksforgeeks.org/mongoose-schema/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Implement CRUD operations using Mongoose models",
                            "description": "Write a script that performs the following operations using the User model: create a new user, find all users, find a user by id, update a user's email, and delete a user. Use async/await and handle errors (e.g., duplicate key). Also use `lean()` to return plain objects for a read-heavy query and measure the difference. Implement pagination using `.skip()` and `.limit()` based on query parameters. Use projection to exclude sensitive fields like password. This exercise gives you a complete toolkit for interacting with MongoDB from Node.js and prepares you for building REST APIs.",
                            "whatToSearch": "mongoose crud operations with pagination and projection",
                            "resources": [
                                {
                                    "title": "CRUD",
                                    "url": "https://www.geeksforgeeks.org/crud-operations-in-mongoose/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Use populate to join related documents and virtuals for computed fields",
                            "description": "Create a schema for Author and Book, where each book references an author. Insert a few authors and books. Write a query that finds all books and populates the author field, and then use `.select()` to limit fields. Also, add a virtual to the Author schema that returns a count of books (using a `ref` and `count`). Use `populate` with `match` to filter populated documents. Experiment with `populate` chaining and handling deep nesting. This exercise demonstrates how to work with relationships in MongoDB, a common requirement for real-world applications.",
                            "whatToSearch": "mongoose populate nested fields and virtuals example",
                            "resources": [
                                {
                                    "title": "Populate",
                                    "url": "https://mongoosejs.com/docs/populate.html",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "MongoDB",
                            "url": "https://www.mongodb.com/docs/drivers/node/current/",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Connecting to MongoDB",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 2,
                            "tags": [
                                "Establish a MongoDB connection using Mongoose",
                                "Handle connection events and errors gracefully",
                                "Secure connection strings with environment variables"
                            ],
                            "description": "Connecting means your Node process knows how to reach a MongoDB deployment—local daemon, Docker container, or hosted Atlas cluster—and handles the fact that networks fail. Mongoose’s connect call is usually paired with event listeners for connected, error, and disconnected so you can delay HTTP listening until the database is ready. Connection strings belong in environment variables, never in source control, and should use users with least privilege. A robust connection setup is the foundation of any database-backed application; without it, your app cannot function. By practicing with both local and cloud databases, you’ll learn to handle different environments and troubleshoot common issues like network timeouts or authentication failures.",
                            "whatToSearch": "mongoose connection best practices with dotenv and events",
                            "preparationSteps": [
                                {
                                    "title": "Set up MongoDB connection with environment variables and graceful shutdown",
                                    "description": "Create a `.env` file with `MONGODB_URI=mongodb://localhost:27017/testdb`. In your script, load `dotenv`, then call `mongoose.connect(process.env.MONGODB_URI)`. Attach listeners: `mongoose.connection.on('connected', () => console.log('Connected'))`, `on('error', (err) => console.error('Connection error:', err))`, and `on('disconnected', () => console.log('Disconnected'))`. After connection, run `mongoose.connection.db.listCollections().toArray()` to verify. Then, intentionally break the connection by using a wrong URI or stopping the database; observe the error event. Finally, implement a graceful shutdown: `process.on('SIGINT', async () => { await mongoose.connection.close(); process.exit(0); })`. This gives you a reusable connection pattern that you’ll use in all your MongoDB projects.",
                                    "whatToSearch": "mongoose connect with event listeners and graceful shutdown",
                                    "resources": [
                                        {
                                            "title": "Mongoose",
                                            "url": "https://mongoosejs.com/docs/index.html",
                                            "type": "documentation"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Mongoose",
                                    "url": "https://mongoosejs.com/docs/index.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Defining Schemas and Models",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 2,
                            "tags": [
                                "Define Mongoose schemas with field types and validation",
                                "Use built-in and custom validators",
                                "Add middleware (pre/post hooks) for data transformation",
                                "Create models from schemas"
                            ],
                            "description": "A schema describes the shape and rules of documents in a collection: strings, numbers, nested objects, references to other documents, required fields, defaults, and simple validation. A model is the compiled constructor you call to create queries and documents. timestamps: true is a common convenience for createdAt and updatedAt fields that help debugging and sorting. Middleware hooks let you normalize data or trigger side effects around saves, which pairs with the auth section when hashing passwords. By designing schemas well, you ensure data consistency, reduce bugs, and make your code more self-documenting. This skill is essential for any application that uses MongoDB.",
                            "whatToSearch": "mongoose schema validation and pre save hook",
                            "preparationSteps": [
                                {
                                    "title": "Build a user schema with validation, password hashing middleware, and a virtual",
                                    "description": "Create a User schema with fields: firstName (string, required), lastName (string, required), email (string, required, unique, lowercase, match regex), password (string, required, minlength 6), and age (number, min 0). Add timestamps. Write a pre('save') hook that checks if the password is modified, then hashes it using bcrypt (install bcrypt). Add a virtual `fullName` that returns `${firstName} ${lastName}`. Create a Post schema that references the User via `author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }`. Test by creating a user with valid data, then with missing fields to trigger validation errors, and then with duplicate email to see the unique index error. Also test the pre‑save hook by logging the hashed password. This exercise covers all the core schema features you'll use in real projects.",
                                    "whatToSearch": "mongoose pre save hook password hashing virtuals",
                                    "resources": [
                                        {
                                            "title": "Schemas",
                                            "url": "https://www.geeksforgeeks.org/mongoose-schema/",
                                            "type": "article"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Schemas",
                                    "url": "https://www.geeksforgeeks.org/mongoose-schema/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Performing CRUD Operations",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 2,
                            "tags": [
                                "Create documents with Model.create or new Model().save()",
                                "Read documents with find, findById, and query modifiers",
                                "Update documents with updateOne, findByIdAndUpdate",
                                "Delete documents with deleteOne, findByIdAndDelete",
                                "Use lean() for performance and select for field projection"
                            ],
                            "description": "Create inserts new documents; find variants read one or many; update helpers modify fields; delete helpers remove. lean() returns plain JavaScript objects instead of Mongoose documents, which can speed read-heavy JSON APIs. select and projection limit fields for privacy and bandwidth. In Express you will map “not found” to 404 and validation failures to 400 with consistent JSON. Mastering CRUD operations is the core of any data‑driven application. By practicing all variations, you’ll be able to implement any API endpoint confidently.",
                            "whatToSearch": "mongoose findbyidandupdate select projection example",
                            "preparationSteps": [
                                {
                                    "title": "Build a repository module that performs all CRUD operations with error mapping",
                                    "description": "Create a file `userRepository.js` that exports async functions: `createUser(userData)`, `getUsers({ page, limit })`, `getUserById(id)`, `updateUser(id, updates)`, `deleteUser(id)`. In each function, use Mongoose methods (`create`, `find`, `findById`, `findByIdAndUpdate`, `findByIdAndDelete`). For pagination, accept `page` and `limit` and apply `.skip((page-1)*limit).limit(limit)`. Use `select('-password')` to exclude sensitive fields. For updates, use `{ new: true }` to return the updated document. Map errors: if a document is not found, throw a custom `NotFoundError`; if validation fails, throw a `ValidationError`. Then, in a separate script, call these functions and handle errors appropriately. This exercise gives you a clean, reusable data layer that you can plug into an Express app.",
                                    "whatToSearch": "mongoose repository pattern with pagination and error handling",
                                    "resources": [
                                        {
                                            "title": "CRUD",
                                            "url": "https://www.geeksforgeeks.org/crud-operations-in-mongoose/",
                                            "type": "article"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "CRUD",
                                    "url": "https://www.geeksforgeeks.org/crud-operations-in-mongoose/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using Mongoose populate and virtuals",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 2,
                            "tags": [
                                "Populate references to load related documents",
                                "Use virtuals to add computed fields to documents",
                                "Optimize queries with select and lean in populated results"
                            ],
                            "description": "populate replaces ObjectId references with loaded documents when you query, similar to a join in SQL though with different performance tradeoffs. Virtuals expose derived properties—like a full name from first and last—without persisting redundant columns. Both features improve how JSON looks to clients but can hide N+1 query problems if used carelessly inside loops. Middleware on schemas still runs around saves; combining hooks with populate means you should test order and side effects. Understanding populate and virtuals allows you to build rich, efficient APIs that return exactly the data clients need, without over-fetching or manual joins.",
                            "whatToSearch": "mongoose populate nested and virtuals example",
                            "preparationSteps": [
                                {
                                    "title": "Create a blog API with authors and posts, using populate and virtuals for computed fields",
                                    "description": "Define Author and Post schemas, where Post has `author` field referencing Author. Insert a few authors and posts. Write an Express route `/posts` that returns all posts with populated author details, using `.populate('author', 'name email')` and `.lean()`. Add a virtual `postCount` on the Author schema that returns the number of posts written by that author. In a route `/authors/:id`, return the author with the virtual `postCount`. To test performance, enable Mongoose debug mode (`mongoose.set('debug', true)`) and observe the queries executed. Also experiment with `populate` inside a loop and see how many queries are fired (N+1). Use `populate` with `match` to filter populated documents (e.g., only published posts). This exercise prepares you for real‑world data modeling and querying.",
                                    "whatToSearch": "mongoose populate with match and virtuals example",
                                    "resources": [
                                        {
                                            "title": "Populate",
                                            "url": "https://mongoosejs.com/docs/populate.html",
                                            "type": "documentation"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Populate",
                                    "url": "https://mongoosejs.com/docs/populate.html",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Working with SQL Databases",
                    "preparationSlug": "nodejs/sql-databases",
                    "goals": [
                        "backend-dev",
                        "fullstack-dev",
                        "backend-interviews"
                    ],
                    "difficulty": "intermediate",
                    "numberOfHours": 6,
                    "tags": [
                        "Learn Working with SQL Databases end to end with hands on preparation",
                        "Build a working Node.js workflow you can repeat locally",
                        "Turn concepts into runnable scripts and debuggable behavior"
                    ],
                    "whatToSearch": "node js postgresql connection pool example",
                    "preparationIntro": {
                        "intro": "Connect to MySQL or PostgreSQL with mysql2/pg. Use Knex for query building or Sequelize as ORM.",
                        "points": [
                            "mysql2 or pg for raw connections.",
                            "Knex: query builder, migrations.",
                            "Sequelize: ORM with models and associations."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Connect to PostgreSQL using pg pool and handle connection errors",
                            "description": "Install the `pg` package. Create a pool with connection details from environment variables. Write a function `query` that uses the pool to execute SQL. Test with a simple `SELECT NOW()`. Add error handling for connection failures. Then, intentionally provide wrong credentials and observe the error. Also implement graceful shutdown: close the pool on SIGINT. This exercise gives you a reliable connection pattern for PostgreSQL in Node.js.",
                            "whatToSearch": "node postgres pool connection example with env variables",
                            "resources": [
                                {
                                    "title": "SQL in Node",
                                    "url": "https://www.npmjs.com/package/mysql2",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Use Knex query builder to perform CRUD operations",
                            "description": "Install Knex with the appropriate database driver. Write a Knexfile and use it to connect. Then write a script that creates a table (users) using Knex schema builder. Insert a user, select users with where conditions, update a user, and delete a user. Use `.returning('*')` to get the inserted/updated row. Also experiment with joins and transactions. This exercise introduces you to a flexible query builder that avoids raw SQL injection.",
                            "whatToSearch": "knex js query builder crud example",
                            "resources": [
                                {
                                    "title": "Knex",
                                    "url": "http://knexjs.org/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Model relationships with Sequelize ORM",
                            "description": "Install Sequelize and the appropriate database driver. Define a User model and a Post model with a one‑to‑many relationship. Use migrations to create the tables. Then write a script that creates a user, creates a post associated with that user, and fetches users with their posts using eager loading. Also use hooks (e.g., beforeCreate to hash passwords). This exercise shows how an ORM can simplify data modeling and reduce boilerplate.",
                            "whatToSearch": "sequelize associations and migrations example",
                            "resources": [
                                {
                                    "title": "Sequelize",
                                    "url": "https://sequelize.org/docs/v6/getting-started/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Write and run database migrations with Knex or Sequelize CLI",
                            "description": "Initialize migrations using Knex or Sequelize CLI. Create a migration to add a `users` table with columns: id, name, email, created_at, updated_at. Create a second migration to add a `posts` table with a foreign key to users. Run the migrations, then create a rollback script to revert them. Practice adding a new column (e.g., age) with a migration, then roll it back. This gives you version control for your database schema, essential for team collaboration.",
                            "whatToSearch": "knex migrations example rollback",
                            "resources": [
                                {
                                    "title": "Migrations",
                                    "url": "https://knexjs.org/guide/migrations.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Implement transactions to ensure data consistency",
                            "description": "Write a script that transfers funds between two accounts. Use Sequelize transactions or Knex transactions. Perform two updates inside a transaction. Test both success and failure (by throwing an error after the first update). Verify that on error, no changes are committed. This teaches you how to maintain ACID properties in your SQL operations.",
                            "whatToSearch": "sequelize transaction example rollback",
                            "resources": [
                                {
                                    "title": "Transactions",
                                    "url": "https://sequelize.org/docs/v6/other-topics/transactions/",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "SQL in Node",
                            "url": "https://www.npmjs.com/package/mysql2",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Connecting to MySQL/PostgreSQL",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 2,
                            "tags": [
                                "Set up a connection pool for MySQL or PostgreSQL",
                                "Securely manage credentials with environment variables",
                                "Handle connection errors and implement graceful shutdown"
                            ],
                            "description": "Drivers like mysql2 and pg talk to relational databases over TCP using credentials from environment variables. Pools reuse connections instead of opening a new one per request, which matters under concurrent Express traffic. You handle errors for refused connections, SSL requirements on managed databases, and maximum connection limits shared across app instances. This topic parallels Mongo connection work but adds SQL-specific ideas like schemas living in the database itself. A robust connection pool is the foundation of any SQL-based Node.js application; it ensures efficient resource usage and resilience.",
                            "whatToSearch": "node postgres pool connection string with ssl",
                            "preparationSteps": [
                                {
                                    "title": "Create a connection pool with PostgreSQL and add graceful shutdown",
                                    "description": "Install `pg`. Create a `.env` file with `DATABASE_URL=postgresql://user:pass@localhost:5432/mydb`. In your script, load `dotenv`, then create a pool: `new Pool({ connectionString: process.env.DATABASE_URL, ssl: process.env.NODE_ENV === 'production' })`. Write a function `query(sql, params)` that uses `pool.query()`. Test with `SELECT NOW()`. Add error handling: if the pool emits an error, log it. For graceful shutdown, listen to `SIGINT`, call `pool.end()`, then exit. Intentionally break the connection (e.g., wrong password) and see how the error is captured. This gives you a production-ready connection setup.",
                                    "whatToSearch": "node pg pool graceful shutdown example",
                                    "resources": [
                                        {
                                            "title": "MySQL",
                                            "url": "https://www.geeksforgeeks.org/how-to-use-mysql-with-node-js/",
                                            "type": "article"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "MySQL",
                                    "url": "https://www.geeksforgeeks.org/how-to-use-mysql-with-node-js/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using Query Builders",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 2,
                            "tags": [
                                "Build parameterized SQL queries with Knex",
                                "Perform CRUD operations using a query builder",
                                "Use joins and subqueries safely"
                            ],
                            "description": "Knex-style query builders chain methods that compile to parameterized SQL, reducing string-concatenation bugs and injection risk compared to ad hoc queries. They pair with migration tooling so schema and query code evolve together. You still need SQL literacy to understand plans and indexes; the builder is not a substitute for knowing what a join does. This path appeals when you want control without raw string noise everywhere. Query builders strike a balance between raw SQL and full ORMs, giving you flexibility and safety.",
                            "whatToSearch": "knex query builder join example",
                            "preparationSteps": [
                                {
                                    "title": "Recreate a hand-written SQL query in Knex and add pagination",
                                    "description": "Assume you have a `users` table and a `posts` table. Write a raw SQL query that selects posts with the author name, ordered by date, and limited to 10. Then translate it to Knex: `knex('posts').join('users', 'posts.user_id', 'users.id').select('posts.*', 'users.name').orderBy('posts.created_at', 'desc').limit(10)`. Now add pagination: accept `page` and `limit` from an object and apply `.offset((page-1)*limit).limit(limit)`. Use the Knex debug mode to log the generated SQL and verify it matches your expectation. This exercise shows how to build safe, dynamic queries without string concatenation.",
                                    "whatToSearch": "knex pagination offset limit example",
                                    "resources": [
                                        {
                                            "title": "Knex",
                                            "url": "http://knexjs.org/",
                                            "type": "documentation"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Knex",
                                    "url": "http://knexjs.org/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Using ORMs like Sequelize",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 2,
                            "tags": [
                                "Define models with Sequelize and set up associations",
                                "Perform eager loading to fetch related data",
                                "Use hooks for lifecycle events like password hashing"
                            ],
                            "description": "ORMs such as Sequelize represent rows as objects with class methods for create, associations like hasMany, and hooks for lifecycle events. They speed CRUD-heavy apps and help teams share vocabulary around models. Downsides include learning curve and occasional surprise SQL—logging queries during development reduces that fog. This topic complements query builders: some teams mix ORM for most code with raw SQL for reports. Understanding an ORM like Sequelize can dramatically accelerate development and reduce boilerplate, especially for applications with complex relationships.",
                            "whatToSearch": "sequelize associations include nested example",
                            "preparationSteps": [
                                {
                                    "title": "Model User and Post with one-to-many association and use eager loading",
                                    "description": "Define a User model with `name`, `email`. Define a Post model with `title`, `content`, and a foreign key `userId`. Set up associations: `User.hasMany(Post)`, `Post.belongsTo(User)`. Create a migration to create these tables. Then, in a script, create a user and a few posts. Fetch all users with their posts using `User.findAll({ include: [Post] })`. Enable Sequelize logging to see the generated SQL. Then, add a beforeCreate hook to the User model to hash a password (install bcrypt). Test the hook by creating a user and verifying the password is hashed. This exercise gives you a full ORM workflow, from model definition to data retrieval.",
                                    "whatToSearch": "sequelize include and hooks example",
                                    "resources": [
                                        {
                                            "title": "Sequelize",
                                            "url": "https://sequelize.org/docs/v6/getting-started/",
                                            "type": "documentation"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Sequelize",
                                    "url": "https://sequelize.org/docs/v6/getting-started/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Using database migrations",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 2,
                            "tags": [
                                "Create and run migrations to version the database schema",
                                "Write reversible up/down methods",
                                "Use migration CLI tools (Knex, Sequelize)"
                            ],
                            "description": "Migrations are timestamped scripts that alter tables—add columns, indexes, constraints—in an ordered, repeatable way so every environment matches. Knex and Sequelize CLI both generate files you commit to git; running migrate:latest applies pending steps. This replaces emailing SQL files or clicking manually in production. Learn to write up and down methods or reversible equivalents so rollbacks are possible when deploys fail. Migrations are the industry standard for managing database schema changes in a team environment.",
                            "whatToSearch": "knex migrations up down example",
                            "preparationSteps": [
                                {
                                    "title": "Create a users table with a migration, then add an email column in a second migration",
                                    "description": "Using Knex, initialize a migration folder with `knex init`. Create a migration to create a `users` table with `id`, `name`, and timestamps. Run it. Then create a second migration to add an `email` column with a unique constraint. Write the `up` method to add the column, and the `down` method to drop it. Run both migrations. Check the database. Then, roll back the last migration and verify the email column is gone. Finally, run the migration again. This exercise teaches you how to evolve your schema safely and collaborate with others.",
                                    "whatToSearch": "knex migration add column rollback",
                                    "resources": [
                                        {
                                            "title": "Migrations",
                                            "url": "https://knexjs.org/guide/migrations.html",
                                            "type": "documentation"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Migrations",
                                    "url": "https://knexjs.org/guide/migrations.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Managing transactions",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 2,
                            "tags": [
                                "Use transactions to group multiple queries",
                                "Commit or rollback based on success or failure",
                                "Handle concurrency and isolation levels"
                            ],
                            "description": "A transaction groups multiple SQL statements so they commit together or roll back together, which prevents half-updated money transfers or inventory counts. In Node you open a transaction from Sequelize or Knex, pass a transaction object into queries, and ensure errors bubble so the framework rolls back. Without transactions, intermittent failures corrupt data silently. Isolation levels matter for advanced race conditions; beginners should still practice the happy path and forced failure path. Transactions are essential for maintaining data integrity in operations that involve multiple steps.",
                            "whatToSearch": "sequelize transaction with rollback example",
                            "preparationSteps": [
                                {
                                    "title": "Simulate a funds transfer between two accounts using a transaction",
                                    "description": "Assume you have an `accounts` table with `id` and `balance`. Write a function that transfers an amount from one account to another. Use `Sequelize.transaction` to wrap two update queries. First, reduce the balance of the sender (if sufficient funds), then increase the balance of the receiver. If any error occurs (e.g., insufficient funds), roll back. Test the success path and a failure path (e.g., transfer amount larger than balance). Also test with a database error, like a constraint violation. After the transaction, verify the balances are correct. This exercise gives you a solid understanding of ACID in SQL.",
                                    "whatToSearch": "knex transaction rollback example",
                                    "resources": [
                                        {
                                            "title": "Transactions",
                                            "url": "https://sequelize.org/docs/v6/other-topics/transactions/",
                                            "type": "documentation"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Transactions",
                                    "url": "https://sequelize.org/docs/v6/other-topics/transactions/",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            "section": 6,
            "title": "Authentication & Security",
            "description": "JWT and Sessions, Password Hashing, Passport, and Application Hardening",
            "topics": [
                {
                    "title": "Implementing Authentication",
                    "preparationSlug": "nodejs/authentication",
                    "goals": [
                        "backend-dev",
                        "fullstack-dev",
                        "backend-interviews"
                    ],
                    "difficulty": "intermediate",
                    "numberOfHours": 6,
                    "tags": [
                        "Learn Implementing Authentication end to end with hands on preparation",
                        "Build a working Node.js workflow you can repeat locally",
                        "Turn concepts into runnable scripts and debuggable behavior"
                    ],
                    "whatToSearch": "how to implement jwt authentication in node js express",
                    "preparationIntro": {
                        "intro": "Implement auth with JWT for stateless tokens, bcrypt for password hashing, and Passport for strategies.",
                        "points": [
                            "JWT: sign on login; verify on protected routes.",
                            "bcrypt: hash passwords; never store plain text.",
                            "Passport: local, JWT, OAuth strategies."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create a JWT sign and verify flow with expiration and error handling",
                            "description": "Install jsonwebtoken and create a script that signs a token with a user id and an expiration (e.g., 1 hour). Store the secret in an environment variable. Then write a verification function that decodes the token and handles expired or invalid tokens. Test by generating a token, verifying it, then tampering with the token (change a character) and see the error. Also test with an expired token by setting a very short expiration. Finally, wrap the verification in a middleware function that attaches the decoded user to the request object if valid, or returns a 401 response if not. This gives you a complete JWT workflow ready for Express routes.",
                            "whatToSearch": "jsonwebtoken sign verify middleware express",
                            "resources": [
                                {
                                    "title": "JWT",
                                    "url": "https://www.geeksforgeeks.org/jwt-authentication-with-node-js/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Hash passwords with bcrypt and compare during login",
                            "description": "Install bcrypt. Write a registration function that hashes a user’s password with a salt rounds of 10. Store the hash in a mock database (an array or a JSON file). Then write a login function that retrieves the stored hash and uses bcrypt.compare to verify the password. Test with correct and incorrect passwords. Also test by hashing the same password twice to see that the hashes are different. Handle errors like missing user or compare failures gracefully. This exercise teaches you to never store plain passwords, a critical security practice.",
                            "whatToSearch": "bcrypt hash compare node js async example",
                            "resources": [
                                {
                                    "title": "bcrypt",
                                    "url": "https://www.npmjs.com/package/bcrypt",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Set up Passport with local and JWT strategies",
                            "description": "Install passport, passport-local, and passport-jwt. Configure a local strategy that validates email/password using bcrypt. Then configure a JWT strategy that extracts the token from the Authorization header and verifies it. Use passport.authenticate in your login and protected routes. Test by sending credentials to a login endpoint that returns a JWT, then use that JWT to access a protected profile route. Also test with invalid credentials and missing tokens to see how Passport handles failures. This exercise gives you a reusable authentication layer that supports multiple strategies.",
                            "whatToSearch": "passport local jwt strategy express example",
                            "resources": [
                                {
                                    "title": "Passport",
                                    "url": "http://www.passportjs.org/docs/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Implement refresh token rotation and compare session vs JWT",
                            "description": "Design a token system with short-lived access tokens (15 minutes) and long-lived refresh tokens (7 days) stored in a database (or in‑memory). Create endpoints: /login returns both tokens, /refresh accepts a refresh token and issues a new access token, and /logout invalidates the refresh token. Compare this to a session‑based system by building a simple session store (e.g., using express-session with a memory store). Discuss the tradeoffs: stateless JWT scales easily but revocation is hard; sessions allow instant revocation but require a shared store. This exercise helps you understand when to choose each approach.",
                            "whatToSearch": "jwt refresh token rotation express example",
                            "resources": [
                                {
                                    "title": "Refresh Tokens",
                                    "url": "https://auth0.com/blog/refresh-tokens-what-are-they-and-when-to-use-them/",
                                    "type": "article"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Authentication",
                            "url": "https://www.npmjs.com/package/passport",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Using JWT for Token-Based Auth",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 2,
                            "tags": [
                                "Sign JSON Web Tokens with a secret key",
                                "Verify tokens and handle expiration",
                                "Build middleware to protect routes with JWT"
                            ],
                            "description": "JSON Web Tokens bundle claims such as user id and expiry into a string that your server signs with a secret or private key so clients cannot forge them. After login you issue a token; on later requests middleware verifies signature and expiry before running business logic. Stateless verification scales horizontally because any app instance with the secret can validate without hitting a session store—at the cost of harder revocation until you add blocklists or short lifetimes. Learning JWT gives you a foundation for building scalable, stateless authentication systems that work across domains and devices. You'll also understand the importance of token expiration, secret management, and secure transmission (HTTPS).",
                            "whatToSearch": "jwt sign verify express middleware example",
                            "preparationSteps": [
                                {
                                    "title": "Build a login endpoint that returns a JWT and a protected profile route",
                                    "description": "Create an Express server with a POST /login route that accepts a username and password (mock validation). On success, sign a JWT containing the user id and an expiration of 1 hour, using a secret from environment variables. Return the token to the client. Then create a GET /profile route protected by a middleware that checks the Authorization header for a Bearer token, verifies it, and attaches the decoded user to req.user. Test by sending a valid token and an invalid token. Also test with an expired token by setting a short expiration (e.g., 5 seconds). Log the error messages to understand the different failure modes. This exercise gives you a complete, hands‑on JWT authentication flow that you can integrate into any API.",
                                    "whatToSearch": "express jwt authentication middleware example",
                                    "resources": [
                                        {
                                            "title": "JWT",
                                            "url": "https://www.geeksforgeeks.org/jwt-authentication-with-node-js/",
                                            "type": "article"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "JWT",
                                    "url": "https://www.geeksforgeeks.org/jwt-authentication-with-node-js/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Hashing Passwords with bcrypt",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 2,
                            "tags": [
                                "Hash user passwords with bcrypt before storing",
                                "Compare plain text passwords with stored hashes",
                                "Handle bcrypt errors and async operations"
                            ],
                            "description": "Password hashing turns user secrets into stored strings that are slow to guess even if your database leaks. bcrypt includes a salt per password and a work factor you increase over years as CPUs get faster. On register you hash once; on login you bcrypt.compare the submitted password to the stored hash. Plain text or reversible encryption for passwords is unacceptable in modern backends. Understanding bcrypt not only protects user data but also teaches you about cryptographic hashing, salting, and the importance of choosing appropriate work factors. This is a non‑negotiable skill for any backend developer handling user credentials.",
                            "whatToSearch": "bcrypt hash password node js example",
                            "preparationSteps": [
                                {
                                    "title": "Implement user registration and login with bcrypt hashing and timing‑safe comparison",
                                    "description": "Create a user registration endpoint that accepts a password, hashes it with bcrypt (salt rounds = 10), and stores the hash in a database (in‑memory array). Then create a login endpoint that retrieves the hash by email, uses bcrypt.compare to check the password, and returns a success message or an error. To avoid user enumeration, return the same error message for non‑existent email and wrong password. Also test by registering two users with the same password and observing that the hashes are different. Finally, intentionally try a very long password or a hash that fails due to malformed input, and handle the error gracefully. This exercise ensures you never store plain‑text passwords and protect against timing attacks.",
                                    "whatToSearch": "bcrypt compare wrong password handling",
                                    "resources": [
                                        {
                                            "title": "bcrypt",
                                            "url": "https://www.npmjs.com/package/bcrypt",
                                            "type": "documentation"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "bcrypt",
                                    "url": "https://www.npmjs.com/package/bcrypt",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Using Passport.js Strategies",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 2,
                            "tags": [
                                "Set up Passport with local strategy for email/password",
                                "Configure JWT strategy for token‑based authentication",
                                "Handle authentication success and failure callbacks"
                            ],
                            "description": "Passport is middleware that standardizes how different authentication mechanisms—local credentials, bearer JWT, OAuth with Google or GitHub—plug into Express routes through passport.authenticate. Strategies encapsulate provider-specific details so your route code stays smaller. You still own password hashing for local strategy and token verification for JWT strategy; Passport orchestrates success and failure callbacks. Many codebases mix Passport with session stores or issue JWT after OAuth success. Learning Passport gives you a unified way to handle authentication, making it easy to add new providers (like GitHub or Google) later without rewriting your core logic.",
                            "whatToSearch": "passport local strategy and jwt strategy example",
                            "preparationSteps": [
                                {
                                    "title": "Implement Passport local and JWT strategies together in one app",
                                    "description": "Create an Express app. Configure Passport with a local strategy that uses bcrypt to validate email/password and returns a user object. Configure a JWT strategy that extracts the token from the Authorization header, verifies it, and loads the user. Set up a login route that uses passport.authenticate('local') and, on success, returns a signed JWT. Set up a protected route that uses passport.authenticate('jwt') and returns the user profile. Test by first hitting /login with credentials, getting a token, then using that token in the Authorization header to access the protected route. Also test with invalid credentials and invalid tokens to see the 401 responses. This exercise shows how Passport decouples authentication strategies from route logic.",
                                    "whatToSearch": "passport local jwt express example",
                                    "resources": [
                                        {
                                            "title": "Passport",
                                            "url": "http://www.passportjs.org/docs/",
                                            "type": "documentation"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Passport",
                                    "url": "http://www.passportjs.org/docs/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Refresh tokens and session vs JWT",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 2,
                            "tags": [
                                "Implement access token and refresh token rotation",
                                "Compare session‑based authentication with stateless JWT",
                                "Evaluate tradeoffs for scalability and revocation"
                            ],
                            "description": "Short-lived access tokens limit damage if leaked, while refresh tokens let clients obtain new access tokens without asking the user to log in every few minutes—often stored in httpOnly cookies or secure storage with rotation to detect theft. Server-side sessions store session ids in cookies and keep user state in memory or Redis, which makes revocation instant but adds infrastructure. Pure stateless JWT avoids session storage but complicates “log out everywhere” until you maintain a deny list or accept short expiries. Understanding these patterns helps you choose the right approach based on your application’s requirements for security, scalability, and user experience.",
                            "whatToSearch": "jwt refresh token vs session authentication",
                            "preparationSteps": [
                                {
                                    "title": "Build a refresh token flow with token rotation and compare to session‑based auth",
                                    "description": "Implement a token system: on login, generate a short‑lived access token (15 min) and a refresh token (7 days) stored in a database with a user id. Create endpoints: /refresh accepts a refresh token, validates it, issues a new access token and a new refresh token (rotating), and invalidates the old one. /logout invalidates the refresh token. Also build a simple session‑based authentication using express‑session with a memory store. Compare the two: test how many requests per second each can handle (use a load tool), and try to revoke access instantly. Write a summary of when you would choose each approach. This exercise gives you practical insight into real‑world authentication design.",
                                    "whatToSearch": "refresh token rotation node js example",
                                    "resources": [
                                        {
                                            "title": "Refresh Tokens",
                                            "url": "https://auth0.com/blog/refresh-tokens-what-are-they-and-when-to-use-them/",
                                            "type": "article"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Refresh Tokens",
                                    "url": "https://auth0.com/blog/refresh-tokens-what-are-they-and-when-to-use-them/",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Securing Node.js Applications",
                    "preparationSlug": "nodejs/security",
                    "goals": [
                        "backend-dev",
                        "fullstack-dev",
                        "backend-interviews"
                    ],
                    "difficulty": "intermediate",
                    "numberOfHours": 5,
                    "tags": [
                        "Learn Securing Node.js Applications end to end with hands on preparation",
                        "Build a working Node.js workflow you can repeat locally",
                        "Turn concepts into runnable scripts and debuggable behavior"
                    ],
                    "whatToSearch": "express helmet cors rate limit production setup",
                    "preparationIntro": {
                        "intro": "Protect against common vulnerabilities: SQL injection, XSS, CSRF. Use Helmet for headers and rate limiting for abuse.",
                        "points": [
                            "Helmet: secure HTTP headers.",
                            "Rate limiting: limit requests per IP.",
                            "Validate input; escape output."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Demonstrate SQL injection and fix it with parameterized queries",
                            "description": "Create a vulnerable Express app that concatenates user input into a SQL query (e.g., with sqlite3). Use it to show how a malicious input can alter the query. Then replace the query with a parameterized version (using placeholders). Test again with the same input and see that the injection fails. Also demonstrate XSS by rendering user input without escaping, and then use a library like `escape-html` to escape it. This exercise makes the consequences of insecure coding tangible and teaches you to sanitize all user inputs.",
                            "whatToSearch": "sql injection example node express parameterized queries",
                            "resources": [
                                {
                                    "title": "Security Best Practices",
                                    "url": "https://nodejs.org/en/learn/getting-started/security-best-practices",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Configure CORS properly for development and production",
                            "description": "Install the `cors` package. Create two separate Express servers: one for the API (port 4000) and one to simulate a frontend (port 3000) that fetches from the API. Without CORS, the fetch fails. Add `cors()` middleware to the API and see the fetch succeed. Then restrict origins to only your frontend's origin. Also enable credentials (with cookies) and test with a wildcard vs a specific origin. Finally, configure the API to respond correctly to preflight OPTIONS requests. This exercise teaches you how to securely share resources across origins, a must for modern web apps.",
                            "whatToSearch": "express cors credentials and specific origin example",
                            "resources": [
                                {
                                    "title": "cors",
                                    "url": "https://www.npmjs.com/package/cors",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Secure HTTP headers with Helmet and observe the changes",
                            "description": "Install helmet. Start an Express server without helmet and use `curl -v` to inspect the response headers. Then add `app.use(helmet())` and repeat. Note the new headers like `X-Content-Type-Options`, `X-Frame-Options`, and `Content-Security-Policy`. Then try to embed your site in an iframe and see it's blocked. Customize the CSP to allow scripts from a specific domain, and test. This exercise shows how simple middleware can protect against many browser-based attacks.",
                            "whatToSearch": "express helmet headers example",
                            "resources": [
                                {
                                    "title": "Helmet",
                                    "url": "https://www.npmjs.com/package/helmet",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Implement rate limiting on an Express API and test with a script",
                            "description": "Install `express-rate-limit`. Create a simple route that returns a message. Apply a global limiter (100 requests per 15 minutes per IP). Write a simple script using `axios` or `fetch` that sends 150 requests in a loop. Observe that after the limit, responses become 429. Then create a more aggressive limiter only for a login route (5 attempts per minute). Test brute‑force login attempts. Also configure `trust proxy` to handle requests behind a reverse proxy. This exercise gives you a practical way to mitigate brute‑force attacks and DoS.",
                            "whatToSearch": "express-rate-limit per route example",
                            "resources": [
                                {
                                    "title": "Rate Limit",
                                    "url": "https://www.npmjs.com/package/express-rate-limit",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Security Best Practices",
                            "url": "https://nodejs.org/en/learn/getting-started/security-best-practices",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Preventing Common Vulnerabilities",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 2,
                            "tags": [
                                "Prevent SQL injection with parameterized queries",
                                "Mitigate XSS by escaping user input",
                                "Protect against CSRF using tokens and same‑site cookies"
                            ],
                            "description": "Injection attacks trick your app into running unintended database commands or rendering attacker HTML in another user’s browser. Parameterized queries or ORM methods with bound values stop SQL injection by separating structure from data. Cross-site scripting is limited by escaping output, sanitizing rich text carefully, and content security policies that restrict script sources. Cross-site request forgery fools browsers into sending cookies to your API; mitigations include CSRF tokens, SameSite cookies, and avoiding sensitive actions via simple GET. Understanding these vulnerabilities and their fixes is essential for building secure applications that protect user data and trust.",
                            "whatToSearch": "prevent sql injection xss csrf node express",
                            "preparationSteps": [
                                {
                                    "title": "Fix a string‑concatenated SQL query and an XSS vulnerability in a demo app",
                                    "description": "Build a simple search endpoint that uses `req.query.q` directly in a SQL string (e.g., `SELECT * FROM products WHERE name LIKE '%' + req.query.q + '%'`). Show how a malicious input like `' OR 1=1; --` can leak all data. Then rewrite using parameterized queries (e.g., with `?` placeholders) and retest – the injection fails. Next, create a route that renders user‑submitted text without escaping. Inject a `<script>` tag and observe it executed. Then use a library like `escape-html` to escape the output. Also add a CSRF token (using `csurf` or similar) to a form and test. Document the steps and the fixes. This exercise directly correlates code patterns with security consequences.",
                                    "whatToSearch": "fix sql injection xss csrf node express example",
                                    "resources": [
                                        {
                                            "title": "Security",
                                            "url": "https://www.geeksforgeeks.org/node-js-security-best-practices/",
                                            "type": "article"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Security",
                                    "url": "https://www.geeksforgeeks.org/node-js-security-best-practices/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Configuring CORS",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 2,
                            "tags": [
                                "Enable CORS with the cors middleware",
                                "Restrict allowed origins and methods",
                                "Handle credentials and preflight requests"
                            ],
                            "description": "Browsers block JavaScript on https://app.example.com from calling https://api.example.com unless the API opts in with CORS headers. The cors middleware sets Access-Control-Allow-Origin and related headers; with credentials, you cannot use wildcard origins—you must list real hosts. Misconfigured CORS shows up as confusing browser console errors that look like server bugs but are client security rules. Development often whitelists localhost ports; production should enumerate known front-end domains. Correct CORS configuration is critical for enabling secure cross‑origin requests, especially in modern frontend‑backend architectures.",
                            "whatToSearch": "cors express allow credentials specific origin",
                            "preparationSteps": [
                                {
                                    "title": "Configure CORS for a frontend on localhost:3000 and a production domain",
                                    "description": "Set up two Express apps: one for API (port 4000), one serving a simple HTML page that makes fetch requests (port 3000). Without CORS, the fetch fails. Add `cors()` middleware to the API and see success. Then restrict to `origin: 'http://localhost:3000'`. Test with `credentials: true` and include cookies. Verify that a request from another origin (e.g., port 3001) is blocked. Then simulate production: set `origin: process.env.ALLOWED_ORIGIN.split(',')` and test. Also handle preflight OPTIONS requests automatically. This hands‑on exercise teaches you to configure CORS securely for both development and production environments.",
                                    "whatToSearch": "express cors multiple origins credentials",
                                    "resources": [
                                        {
                                            "title": "cors",
                                            "url": "https://www.npmjs.com/package/cors",
                                            "type": "documentation"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "cors",
                                    "url": "https://www.npmjs.com/package/cors",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Using Helmet for HTTP Headers",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 2,
                            "tags": [
                                "Apply Helmet middleware to set secure HTTP headers",
                                "Understand the purpose of each security header",
                                "Customize Helmet for specific needs (e.g., CSP)"
                            ],
                            "description": "Helmet sets a bundle of HTTP headers that harden browsers against common attacks: MIME sniffing tricks, clickjacking via iframes, leaking referrer data, and more. Content-Security-Policy is powerful but can break SPAs with inline scripts until you adjust policy or move scripts external. Applying Helmet early prevents shipping an API with missing security headers simply because you forgot them. You still validate input—headers are not a substitute. Using Helmet is a quick win for improving the security posture of any Express application.",
                            "whatToSearch": "helmet js express secure headers",
                            "preparationSteps": [
                                {
                                    "title": "Compare security headers with and without Helmet and customize CSP",
                                    "description": "Create a simple Express server. Use `curl -v` to list response headers. Note the absence of `X-Content-Type-Options`, `X-Frame-Options`, etc. Then add `app.use(helmet())` and repeat – observe new headers. Try to embed your page in an iframe; it will be blocked because of `X-Frame-Options: SAMEORIGIN`. Next, modify the CSP to allow inline scripts by setting `helmet.contentSecurityPolicy({ directives: { defaultSrc: [\"'self'\"], scriptSrc: [\"'self'\", \"'unsafe-inline'\"] } })`. Test with a simple HTML page that includes an inline script. Document the tradeoffs of unsafe-inline. This exercise shows how Helmet secures your app out of the box and how to fine‑tune it.",
                                    "whatToSearch": "helmet custom csp express example",
                                    "resources": [
                                        {
                                            "title": "Helmet",
                                            "url": "https://www.npmjs.com/package/helmet",
                                            "type": "documentation"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Helmet",
                                    "url": "https://www.npmjs.com/package/helmet",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Implementing Rate Limiting",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 2,
                            "tags": [
                                "Add rate limiting middleware to Express",
                                "Configure different limits for different routes",
                                "Handle proxied IP addresses with trust proxy"
                            ],
                            "description": "Rate limiting tracks how many requests a key—often IP or user id—makes in a window and returns 429 Too Many Requests when exceeded. It reduces brute-force login attempts, scrapers, and accidental infinite client loops. express-rate-limit is common in tutorials; production setups may use Redis stores for limits shared across instances. Behind reverse proxies you configure trust proxy so the real client IP is read correctly. Implementing rate limiting is a straightforward yet highly effective way to protect your API from abuse.",
                            "whatToSearch": "express rate limiting per route trust proxy",
                            "preparationSteps": [
                                {
                                    "title": "Apply different rate limits for public and login routes",
                                    "description": "Install express-rate-limit. Create a global limiter (e.g., 100 requests per 15 minutes per IP) and apply it to all routes. Then create a stricter limiter for a login route (5 attempts per minute). Test by writing a small script that sends 150 requests to the public route and observe 429 after 100. Then send 10 login requests and verify the stricter limit triggers a 429 after 5. If running behind a reverse proxy (e.g., nginx), set `app.set('trust proxy', 1)` and ensure the limiter reads the correct IP. This exercise prepares you to protect your application against brute‑force attacks and resource exhaustion.",
                                    "whatToSearch": "express rate limit login route different limits",
                                    "resources": [
                                        {
                                            "title": "Rate Limit",
                                            "url": "https://www.npmjs.com/package/express-rate-limit",
                                            "type": "documentation"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Rate Limit",
                                    "url": "https://www.npmjs.com/package/express-rate-limit",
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
            "title": "RESTful API Design",
            "description": "REST Conventions, API Documentation, Validation, and Real-Time APIs",
            "topics": [
                {
                    "title": "Designing RESTful APIs",
                    "preparationSlug": "nodejs/rest-apis",
                    "goals": [
                        "backend-dev",
                        "fullstack-dev",
                        "backend-interviews"
                    ],
                    "difficulty": "intermediate",
                    "numberOfHours": 5,
                    "tags": [
                        "Learn Designing RESTful APIs end to end with hands on preparation",
                        "Build a working Node.js workflow you can repeat locally",
                        "Turn concepts into runnable scripts and debuggable behavior"
                    ],
                    "whatToSearch": "rest api put vs patch which to use with examples",
                    "preparationIntro": {
                        "intro": "REST uses HTTP methods (GET, POST, PUT, DELETE) and status codes. Use resource-based URLs and pagination for lists.",
                        "points": [
                            "GET for read; POST for create; PUT/PATCH for update; DELETE for delete.",
                            "200, 201, 400, 404, 500 status codes.",
                            "Pagination: ?page=1&limit=10."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Build a resource API following REST principles with correct HTTP methods and status codes",
                            "description": "Create an Express server that manages a collection of books. Implement endpoints: GET /books to list all books, GET /books/:id to get a single book, POST /books to add a new book (return 201 with location header), PUT /books/:id to replace an entire book (return 200 or 204), PATCH /books/:id to partially update (return 200), and DELETE /books/:id to remove a book (return 204). Use in‑memory storage. Test each endpoint with curl or Postman and verify that the status codes match REST conventions. Also test idempotency by sending the same PUT or DELETE request twice and observing that the second request returns the same response without errors. This exercise teaches you the correct usage of HTTP methods and status codes, which is the foundation of RESTful API design.",
                            "whatToSearch": "rest api http methods status codes example",
                            "resources": [
                                {
                                    "title": "REST API Design",
                                    "url": "https://restfulapi.net/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Design resource URLs with nested resources and avoid deep nesting",
                            "description": "Build an API for a blog: resources include users, posts, and comments. Use URLs like /users/:userId/posts for posts belonging to a user, and /posts/:postId/comments for comments on a post. Also provide top‑level endpoints: /posts and /comments for cases where the resource can be accessed independently. Implement all routes using Express routers. Test with a client to ensure that you can fetch posts by user and comments by post. Then add a new resource category and try to nest it three levels deep (e.g., /users/:userId/posts/:postId/comments/:commentId). Discuss why such deep nesting might be problematic and consider alternative designs like top‑level comments with a postId query parameter. This exercise gives you practical experience in URL design, balancing clarity with scalability.",
                            "whatToSearch": "rest api nested resource url design best practices",
                            "resources": [
                                {
                                    "title": "API Structure",
                                    "url": "https://restfulapi.net/resource-naming/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Implement API versioning using URL path prefixes and test backward compatibility",
                            "description": "Create two versions of the same API: v1 and v2. In v1, return a user object with fields id, name, and email. In v2, rename 'name' to 'fullName' and add a 'createdAt' field. Mount the two routers under /api/v1 and /api/v2. Write a client script that makes requests to both versions. Ensure that v1 clients continue to work after you deploy v2. Then simulate a breaking change by removing the 'email' field in v2 and see how it affects clients. Also try using a custom header for versioning (e.g., Accept: application/vnd.myapi.v2+json) and compare the tradeoffs. This exercise shows you how to evolve an API without breaking existing clients, a critical skill for public APIs.",
                            "whatToSearch": "express api versioning url prefix example",
                            "resources": [
                                {
                                    "title": "API Versioning",
                                    "url": "https://restfulapi.net/versioning/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Add offset-based pagination with metadata to a list endpoint",
                            "description": "Take your existing GET /books endpoint and add support for page and limit query parameters. Parse them, default to page=1 and limit=10, and enforce a maximum limit (e.g., 100). Use these to compute skip and limit in your database query (or in‑memory slice). Also return metadata: total count, current page, total pages, and links to next and previous pages (if applicable). Test with different page and limit values, and verify that you cannot request page 0 or negative page numbers. Also test when page exceeds the total pages. This exercise ensures that your API can handle large datasets efficiently and provides clients with navigation information, improving usability.",
                            "whatToSearch": "node js rest api pagination offset limit metadata",
                            "resources": [
                                {
                                    "title": "Pagination",
                                    "url": "https://www.geeksforgeeks.org/pagination-in-nodejs/",
                                    "type": "article"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "REST API Design",
                            "url": "https://restfulapi.net/",
                            "type": "article"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Following REST Principles",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 2,
                            "tags": [
                                "Use HTTP methods correctly (GET, POST, PUT, PATCH, DELETE)",
                                "Return appropriate HTTP status codes (200, 201, 400, 404, 204)",
                                "Ensure idempotency for safe and idempotent methods"
                            ],
                            "description": "Representational State Transfer constrains how HTTP is used to manipulate resources: safe reads with GET, resource creation with POST, full or partial updates with PUT or PATCH, and removal with DELETE. Each operation should return status codes that communicate outcome unambiguously to intermediaries and clients, including caches and API gateways. Idempotent requests—those that can be repeated without changing the end state beyond the first application—reduce accidental duplication in unreliable networks. By following these principles, you build APIs that are predictable, cacheable, and easy to use. This foundation is essential for any public or internal API, as it aligns with standard HTTP semantics that clients and tooling understand.",
                            "whatToSearch": "rest api principles http methods status codes",
                            "preparationSteps": [
                                {
                                    "title": "Create a RESTful resource with correct method usage and test idempotency",
                                    "description": "Build an Express server with an in‑memory array for items. Implement all five methods as described in the preparation step. Use curl or Postman to send multiple identical PUT and DELETE requests and verify that the second request doesn't change the state. Also test that POST always creates a new resource even if the payload is identical, and that GET never modifies state. Log the status codes and headers for each response. Finally, write a short summary explaining why each method is appropriate for its operation. This exercise reinforces the core REST contract and helps you internalize the correct use of HTTP.",
                                    "whatToSearch": "rest api idempotent methods example",
                                    "resources": [
                                        {
                                            "title": "REST Basics",
                                            "url": "https://www.geeksforgeeks.org/rest-api-introduction/",
                                            "type": "article"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "REST Basics",
                                    "url": "https://www.geeksforgeeks.org/rest-api-introduction/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Structuring API Endpoints",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 2,
                            "tags": [
                                "Design resource URLs using plural nouns",
                                "Use URL parameters for resource identifiers",
                                "Apply nesting for owned resources while avoiding deep nesting"
                            ],
                            "description": "URL design expresses your domain model: collections use plural nouns (/orders), instances use identifiers (/orders/:orderId), and owned resources nest under their parent (/users/:userId/roles). Consistent naming reduces client bugs because SDKs and documentation can follow one pattern. Deep nesting should be avoided when a resource can be addressed independently; shallow hierarchies with query filters often scale better. This topic connects directly to Express routers mounted at path prefixes and to database keys you expose or hide. A well‑structured URL schema makes your API intuitive, reduces documentation burden, and simplifies client code.",
                            "whatToSearch": "rest api url design best practices",
                            "preparationSteps": [
                                {
                                    "title": "Design and implement a URL structure for a library system with books, authors, and genres",
                                    "description": "Sketch out the resources: authors, books, genres. Books belong to an author and may have multiple genres. Design URLs that allow: listing all authors, getting an author's books, listing all books, getting a book's details, listing all genres, and filtering books by genre using query parameters. Implement these routes with Express routers, using path parameters and query parameters where appropriate. Write integration tests (using Supertest) that verify each endpoint returns the correct data. Then, try adding a nested endpoint like /authors/:authorId/books/:bookId/genres and discuss with a peer whether this adds value or introduces unnecessary complexity. This exercise gives you a practical framework for making URL design decisions.",
                                    "whatToSearch": "how to structure rest api endpoints with relationships",
                                    "resources": [
                                        {
                                            "title": "API Structure",
                                            "url": "https://restfulapi.net/resource-naming/",
                                            "type": "article"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "API Structure",
                                    "url": "https://restfulapi.net/resource-naming/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Implementing API versioning",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 2,
                            "tags": [
                                "Implement versioning via URL path prefix",
                                "Compare versioning strategies (path, header, accept header)",
                                "Maintain backward compatibility while evolving APIs"
                            ],
                            "description": "Public APIs change when fields are renamed, semantics shift, or authentication requirements tighten; versioning allows old mobile apps and partner integrations to continue operating while new consumers adopt improved contracts. Common strategies include path prefixes (/v1), custom headers, or Accept header MIME types; each has tradeoffs for caching, CDN configuration, and developer ergonomics. This topic prepares you to implement versioned routers in Express and to document sunset policies. Proper versioning is essential for managing API evolution without breaking existing clients, a responsibility of any maintainable API.",
                            "whatToSearch": "api versioning strategies express",
                            "preparationSteps": [
                                {
                                    "title": "Create two API versions with different response shapes and test client compatibility",
                                    "description": "Build an Express app with routers for v1 and v2. In v1, return user object with id, name, email. In v2, rename name to fullName and add createdAt. Write a client script that uses both endpoints. Simulate a client that only knows v1 and ensure it continues to work after v2 is added. Then, add a new field in v2 without breaking v1. Finally, try deprecating v1 after a period and observe how a client that hasn't been updated would behave. Document the tradeoffs of each versioning approach (path vs header) based on caching, developer convenience, and API discoverability. This exercise gives you hands‑on experience with a real‑world API lifecycle.",
                                    "whatToSearch": "express api versioning example with multiple versions",
                                    "resources": [
                                        {
                                            "title": "API Versioning",
                                            "url": "https://restfulapi.net/versioning/",
                                            "type": "article"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "API Versioning",
                                    "url": "https://restfulapi.net/versioning/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Implementing Pagination",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 2,
                            "tags": [
                                "Implement offset/limit pagination with default and maximum limits",
                                "Return pagination metadata (total, page, totalPages, links)",
                                "Compare offset and cursor pagination strategies"
                            ],
                            "description": "List endpoints must not return unbounded arrays; pagination divides results into pages using offset and limit, keyset (cursor) navigation, or seek methods depending on dataset size and consistency requirements. Offset pagination is simple but can slow on very large tables; cursor pagination follows an opaque marker from the previous response and scales better for live feeds. This topic ties Mongoose or SQL queries to Express handlers: you compute skip, apply sort, and return metadata (total, nextPage, or nextCursor) alongside the items array. Pagination improves performance, reduces load on the server and network, and gives clients control over data fetching.",
                            "whatToSearch": "rest api pagination best practices",
                            "preparationSteps": [
                                {
                                    "title": "Implement offset pagination with metadata and then add cursor-based pagination",
                                    "description": "Start with a simple in‑memory array of 100 items. Create a GET /items endpoint that accepts page and limit. Use default values and enforce a max limit. Return the sliced array along with metadata: total count, current page, total pages, and links to next and previous pages. Test with various inputs. Then, add cursor‑based pagination: accept a `cursor` parameter (e.g., the last seen id) and a `limit`. Implement sorting by `id` and use `filter` to get items with id greater than the cursor. Return the next cursor in the response. Compare the two approaches in terms of complexity and performance for large datasets. Write a short note on when you would choose one over the other. This exercise gives you a complete understanding of pagination options.",
                                    "whatToSearch": "offset vs cursor pagination nodejs",
                                    "resources": [
                                        {
                                            "title": "Pagination",
                                            "url": "https://www.geeksforgeeks.org/pagination-in-nodejs/",
                                            "type": "article"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Pagination",
                                    "url": "https://www.geeksforgeeks.org/pagination-in-nodejs/",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "API Documentation and Validation",
                    "preparationSlug": "nodejs/api-docs-validation",
                    "goals": [
                        "backend-dev",
                        "fullstack-dev",
                        "backend-interviews"
                    ],
                    "difficulty": "intermediate",
                    "numberOfHours": 5,
                    "tags": [
                        "Learn API Documentation and Validation end to end with hands on preparation",
                        "Build a working Node.js workflow you can repeat locally",
                        "Turn concepts into runnable scripts and debuggable behavior"
                    ],
                    "whatToSearch": "swagger openapi express setup step by step",
                    "preparationIntro": {
                        "intro": "Document APIs with Swagger/OpenAPI. Validate request data with Joi or express-validator.",
                        "points": [
                            "Swagger: interactive API docs.",
                            "Joi or express-validator for schemas.",
                            "Validate before processing."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Set up Swagger UI with OpenAPI 3 specification for an existing Express API",
                            "description": "Install swagger-ui-express and yamljs or js-yaml. Write an OpenAPI 3 specification file (in YAML or JSON) describing your API endpoints: paths, parameters, request bodies, responses. Mount the Swagger UI middleware at a route like /api-docs. Ensure that the documentation is automatically generated and interactive. Test by opening the UI and executing a request against your running server. Also add security schemes (e.g., Bearer auth) if your API uses JWT. This exercise demonstrates how to keep documentation in sync with code, a huge win for team productivity.",
                            "whatToSearch": "swagger ui express openapi 3 example",
                            "resources": [
                                {
                                    "title": "Swagger Setup",
                                    "url": "https://www.npmjs.com/package/swagger-ui-express",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Add request validation with Joi middleware to a POST endpoint",
                            "description": "Install Joi. Write a validation schema for a user creation endpoint: name (required string), email (required email), age (number, min 0). Create a middleware that validates req.body against the schema and, if invalid, returns a 400 response with detailed error messages. Apply it to the POST /users route. Test with valid and invalid payloads. Also add validation for query parameters (e.g., page and limit) and path parameters (e.g., user id). This exercise ensures that invalid data never reaches your business logic, reducing bugs and improving security.",
                            "whatToSearch": "joi validation express middleware example",
                            "resources": [
                                {
                                    "title": "Validation",
                                    "url": "https://www.npmjs.com/package/joi",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Compare REST and GraphQL by implementing a simple GraphQL server",
                            "description": "Install Apollo Server Express. Define a GraphQL schema with types for User and Post, including queries for user list, single user, and posts. Implement resolvers that fetch data from an in‑memory store. Run the server and use GraphQL Playground to test queries that request only specific fields. Compare the network traffic and payload size with a REST endpoint that returns the same data. Also experiment with nested queries and observe the resolver calls. This exercise gives you a clear understanding of the benefits and tradeoffs of GraphQL versus REST.",
                            "whatToSearch": "apollo server express graphql example",
                            "resources": [
                                {
                                    "title": "GraphQL",
                                    "url": "https://graphql.org/learn/",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Swagger",
                            "url": "https://swagger.io/docs/",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Documenting APIs with Swagger",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 2,
                            "tags": [
                                "Write OpenAPI specification for endpoints",
                                "Serve interactive Swagger UI",
                                "Keep documentation in sync with code changes"
                            ],
                            "description": "OpenAPI (formerly Swagger) describes HTTP operations, parameters, request bodies, responses, and security schemes in a structured format consumable by humans and tooling. Serving Swagger UI alongside your Express application gives partners and internal teams an executable catalog of endpoints without maintaining duplicate wikis. Specifications may be authored manually, generated from decorators, or derived from JSDoc via swagger-jsdoc; each approach differs in maintenance cost. Good API documentation reduces onboarding time, improves client integration, and serves as a living contract between frontend and backend teams.",
                            "whatToSearch": "openapi 3.0 express swagger ui example",
                            "preparationSteps": [
                                {
                                    "title": "Document your existing CRUD API with OpenAPI and serve Swagger UI",
                                    "description": "Take the REST API you built in the previous topic. Create an OpenAPI 3.0 specification file (e.g., openapi.yaml) that describes all endpoints, including path parameters, query parameters, request bodies, and response schemas. Use reusable components for common error responses. Install swagger-ui-express and serve the spec. Verify that the UI shows all endpoints and that you can execute requests against your running server. Then, intentionally change a response schema and update the spec to match. Document the process of keeping the spec up‑to‑date. This exercise teaches you how to create and maintain professional API documentation.",
                                    "whatToSearch": "openapi components schema reuse example",
                                    "resources": [
                                        {
                                            "title": "Swagger Setup",
                                            "url": "https://www.npmjs.com/package/swagger-ui-express",
                                            "type": "documentation"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Swagger Setup",
                                    "url": "https://www.npmjs.com/package/swagger-ui-express",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Validating Request Data",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 2,
                            "tags": [
                                "Validate request body, query, and params with Joi",
                                "Return structured validation errors",
                                "Integrate validation middleware with Express"
                            ],
                            "description": "Untrusted input arrives through req.body, req.query, and req.params; validation libraries express constraints as schemas or middleware chains and produce detailed errors when constraints fail. Joi offers composable object schemas; express-validator mirrors express middleware style; both integrate with async route handlers. Early validation prevents invalid data from reaching database drivers where errors are harder to interpret. This topic complements security: rejecting unexpected keys and coercing types closes entire classes of bugs. Consistent validation also makes your API more robust and provides clear feedback to clients.",
                            "whatToSearch": "joi validation express example req body",
                            "preparationSteps": [
                                {
                                    "title": "Build a validation middleware that checks all incoming request sources",
                                    "description": "Create a validation schema for a user update endpoint: name (string, min 3), email (email, optional), age (number, min 0, max 120). Write a middleware that validates req.body using Joi. Also create a separate schema for query parameters (e.g., page and limit) and a schema for path parameter (e.g., userId as integer). Apply all three middlewares to the same route. Test by sending requests with invalid data in body, query, and path. Return a 400 with a JSON object listing each validation error. Use Joi's `abortEarly: false` to collect all errors. This exercise gives you a reusable validation pattern that you can apply to any route.",
                                    "whatToSearch": "joi validate body query params express",
                                    "resources": [
                                        {
                                            "title": "Validation",
                                            "url": "https://www.npmjs.com/package/joi",
                                            "type": "documentation"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Validation",
                                    "url": "https://www.npmjs.com/package/joi",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Understanding GraphQL as an alternative",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 2,
                            "tags": [
                                "Define GraphQL schemas and types",
                                "Implement resolvers with data fetching",
                                "Compare GraphQL with REST for flexibility and performance"
                            ],
                            "description": "GraphQL exposes a typed schema and allows clients to request exactly the fields they need through a single HTTP POST endpoint, which can reduce over-fetching compared to rigid REST payloads. Servers implement resolvers that fetch underlying data from databases or downstream REST services; batching and DataLoader patterns address classic N+1 query problems. Complexity limits, depth limits, and authentication are first-class operational concerns because arbitrary queries can stress backends. Understanding GraphQL gives you an alternative tool for API design, especially when clients have varying data requirements or when you need to aggregate data from multiple sources.",
                            "whatToSearch": "graphql vs rest api comparison",
                            "preparationSteps": [
                                {
                                    "title": "Implement a GraphQL server with nested resolvers and compare performance with REST",
                                    "description": "Set up Apollo Server with Express. Define types: User (id, name, email) and Post (id, title, content, authorId). Add a field `posts` on User that resolves to the posts of that user. Implement resolvers that fetch data from an in‑memory store. Test a query that asks for a user's name and their posts' titles. Use a tool like Chrome DevTools to measure the network payload size and the number of resolver calls. Then, implement the same data access pattern using REST endpoints: GET /users/:id and GET /posts?userId=:id. Compare the number of round trips and the amount of data transferred. This exercise helps you understand when GraphQL is a better fit and when REST might be simpler.",
                                    "whatToSearch": "apollo server express nested resolver example",
                                    "resources": [
                                        {
                                            "title": "GraphQL",
                                            "url": "https://graphql.org/learn/",
                                            "type": "documentation"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "GraphQL",
                                    "url": "https://graphql.org/learn/",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Working with Real-Time (Socket.io)",
                    "preparationSlug": "nodejs/socket-io",
                    "goals": [
                        "backend-dev",
                        "fullstack-dev",
                        "backend-interviews"
                    ],
                    "difficulty": "intermediate",
                    "numberOfHours": 5,
                    "tags": [
                        "Learn Working with Real-Time (Socket.io) end to end with hands on preparation",
                        "Build a working Node.js workflow you can repeat locally",
                        "Turn concepts into runnable scripts and debuggable behavior"
                    ],
                    "whatToSearch": "socket.io with express same server example",
                    "preparationIntro": {
                        "intro": "Socket.io enables real-time, bidirectional communication. Use for chat, live updates, notifications, and collaborative features.",
                        "points": [
                            "Socket.io builds on WebSockets.",
                            "Emit and listen for events.",
                            "Rooms and namespaces for scaling."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Set up a basic Socket.io server and client with custom events",
                            "description": "Install socket.io and create an Express server that also serves a simple HTML page. Attach Socket.io to the same HTTP server. In the HTML page, include the Socket.io client library and connect to the server. Implement a 'chat message' event: the client emits a message with some text, the server logs it and broadcasts it to all connected clients. Test with multiple browser tabs to see messages appear in all tabs. This exercise gives you a working real‑time application skeleton that you can extend.",
                            "whatToSearch": "socket.io express chat example",
                            "resources": [
                                {
                                    "title": "Socket.io",
                                    "url": "https://socket.io/docs/v4/server-integration/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Add rooms for private messaging and namespace for separation",
                            "description": "Extend the chat app to support rooms. Allow clients to join a room by emitting a 'join' event with a room name. Messages sent to a specific room should only go to clients in that room. Also create separate namespaces (e.g., /admin) that have their own connection logic and rooms. Test by having multiple clients in different rooms and namespaces. This exercise teaches you how to isolate groups of connections, which is essential for scaling real‑time applications.",
                            "whatToSearch": "socket.io rooms and namespaces example",
                            "resources": [
                                {
                                    "title": "Rooms",
                                    "url": "https://socket.io/docs/v4/rooms/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Implement acknowledgment callbacks and handle disconnections",
                            "description": "Modify the chat app so that when a client sends a message, the server acknowledges receipt with a callback. Use `socket.emit('message', data, (ack) => { ... })` on the client side and call the callback on the server side. Also add a 'disconnect' event handler that logs when a user leaves and optionally broadcasts a 'user left' message. This exercise teaches you to ensure message delivery and clean up resources on disconnection.",
                            "whatToSearch": "socket.io acknowledgment and disconnect example",
                            "resources": [
                                {
                                    "title": "Socket.io Events",
                                    "url": "https://socket.io/docs/v4/emitting-events/",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Socket.io",
                            "url": "https://socket.io/docs/v4/",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Understanding WebSockets vs Socket.io",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 2,
                            "tags": [
                                "Explain the differences between WebSocket and Socket.io",
                                "Identify use cases for WebSocket vs Socket.io",
                                "Handle fallback transports and connection issues"
                            ],
                            "description": "The WebSocket protocol provides a full-duplex channel over a single TCP connection after an HTTP upgrade handshake; managing heartbeats, reconnects, and binary framing yourself is possible but verbose. Socket.io layers a higher-level event API, automatic reconnection, and HTTP long-polling fallbacks when proxies block upgrades, which accelerates product delivery for chat and live dashboards. Understanding both layers helps you debug sticky sessions, load balancer timeouts, and TLS termination issues in production. Knowing when to use raw WebSockets (low‑latency, binary) vs Socket.io (ease of use, fallbacks) is crucial for building robust real‑time features.",
                            "whatToSearch": "websocket vs socket.io differences",
                            "preparationSteps": [
                                {
                                    "title": "Build a simple WebSocket server with ws and compare to Socket.io",
                                    "description": "Install the `ws` package. Create a simple WebSocket server that echoes messages back to clients. Write a client HTML page that uses the native WebSocket API. Observe that you need to handle reconnection and message framing manually. Then rebuild the same functionality using Socket.io. Compare the amount of code and the handling of reconnections, rooms, and fallbacks. Document the tradeoffs in terms of complexity, browser support, and ease of use. This exercise gives you a concrete understanding of what Socket.io abstracts and when you might choose one over the other.",
                                    "whatToSearch": "ws vs socket.io example",
                                    "resources": [
                                        {
                                            "title": "Socket.io Intro",
                                            "url": "https://socket.io/docs/v4/",
                                            "type": "documentation"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Socket.io Intro",
                                    "url": "https://socket.io/docs/v4/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Emitting and listening for events",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 2,
                            "tags": [
                                "Send and receive custom events with Socket.io",
                                "Use broadcast and rooms to control message distribution",
                                "Implement acknowledgments for reliable delivery"
                            ],
                            "description": "Socket.io models communication as named events carrying serializable payloads; servers listen with io.on(\"connection\") and sockets register socket.on handlers for inbound events while emitting outbound events to one client, a room, or the entire namespace. Broadcasting requires care: io.emit reaches every connected socket unless filtered, which can leak messages across tenants if authorization is missing. Acknowledgement callbacks provide request-response semantics over the event channel for operations that must confirm delivery. Mastering event‑based communication is key to building scalable real‑time applications where you need fine control over who receives which messages.",
                            "whatToSearch": "socket.io emit broadcast rooms acknowledgments",
                            "preparationSteps": [
                                {
                                    "title": "Create a collaborative drawing app with rooms and acknowledgments",
                                    "description": "Build a simple drawing app where multiple users can draw on a shared canvas in real time. Use Socket.io to broadcast drawing events (x, y coordinates) to all users in the same room. Implement a `joinRoom` event that puts the client into a specific room. Add an acknowledgment when a drawing event is processed so the sender knows it was received. Also implement a `saveDrawing` event that triggers a server‑side save and returns a success acknowledgment. Test with multiple browser tabs in different rooms to ensure events are isolated. This exercise gives you a realistic scenario for using rooms and acknowledgments.",
                                    "whatToSearch": "socket.io collaborative drawing example",
                                    "resources": [
                                        {
                                            "title": "Rooms",
                                            "url": "https://socket.io/docs/v4/rooms/",
                                            "type": "documentation"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Rooms",
                                    "url": "https://socket.io/docs/v4/rooms/",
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
            "title": "Advanced Streams & Buffers",
            "description": "Binary Data, Buffer APIs, Encodings, and Stream Pipelines",
            "topics": [
                {
                    "title": "Understanding Buffers",
                    "preparationSlug": "nodejs/buffers",
                    "goals": [
                        "backend-dev",
                        "fullstack-dev",
                        "backend-interviews"
                    ],
                    "difficulty": "intermediate",
                    "numberOfHours": 4,
                    "tags": [
                        "Learn Understanding Buffers end to end with hands on preparation",
                        "Build a working Node.js workflow you can repeat locally",
                        "Turn concepts into runnable scripts and debuggable behavior"
                    ],
                    "whatToSearch": "nodejs buffer vs string performance",
                    "preparationIntro": {
                        "intro": "Buffers hold raw binary data. Used for file I/O, network, and encoding conversions.",
                        "points": [
                            "Buffer.alloc(), Buffer.from().",
                            "toString(encoding) for text.",
                            "utf8, base64, hex encodings."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create and manipulate buffers to understand binary data",
                            "description": "Start by creating buffers using `Buffer.alloc` and `Buffer.from`. Use `Buffer.alloc(10)` to allocate a zero‑filled buffer and inspect its contents with `console.log`. Notice that all bytes are zero. Then create a buffer from a string: `Buffer.from('Hello', 'utf8')`. Print it and observe the hexadecimal representation. Try to modify individual bytes by assigning to an index: `buf[0] = 72` (the ASCII code for 'H'). Convert the buffer back to a string using `.toString()`. Next, create a buffer from an array of numbers: `Buffer.from([72, 101, 108, 108, 111])`. Verify it produces the same string. Experiment with `Buffer.allocUnsafe` and see that it may contain old data; note why it is faster but less safe. Finally, write a small function that takes a buffer and prints its content in hex, ASCII, and decimal to deepen your understanding of how bytes map to characters. This hands‑on practice builds the mental model for working with binary data in Node.js.",
                            "whatToSearch": "nodejs buffer.alloc vs buffer.from example",
                            "resources": [
                                {
                                    "title": "Buffers",
                                    "url": "https://nodejs.org/api/buffer.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Convert between encodings (utf8, base64, hex) in a file processing script",
                            "description": "Write a script that reads a text file (UTF‑8) using `fs.readFile` and then encodes its content to base64 and to hex. Print the original length and the encoded lengths. Then, decode the base64 back to a buffer and compare with the original to ensure no data loss. Next, simulate receiving a base64‑encoded string from an API (you can hardcode one) and decode it to a buffer, then write it to a new file. Also try converting a hex string back to binary. Handle encoding errors: use a non‑UTF‑8 file (e.g., a binary image) and see what happens when you try to convert it to string with wrong encoding. Finally, write a helper function that takes a buffer and returns a base64 string, and another that does the reverse. This exercise shows how to safely move data between different representations, which is common in file uploads, email attachments, and API payloads.",
                            "whatToSearch": "nodejs buffer base64 hex conversion example",
                            "resources": [
                                {
                                    "title": "Encodings",
                                    "url": "https://nodejs.org/api/buffer.html#buffers-and-character-encodings",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Buffers",
                            "url": "https://nodejs.org/api/buffer.html",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Working with Binary Data",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 1,
                            "tags": [
                                "Create buffers using alloc, from, and fromString",
                                "Read and modify buffer bytes individually",
                                "Differentiate between safe and unsafe allocation"
                            ],
                            "description": "In Node.js, the Buffer class represents a fixed-size region of raw memory outside the JavaScript heap. Buffers are used when dealing with binary data from files, networks, or cryptographic operations. You create them with `Buffer.alloc(size)` which initializes all bytes to zero, or `Buffer.from(data)` which creates a buffer from existing data like a string, array, or another buffer. `Buffer.allocUnsafe` is faster but may contain sensitive leftover data, so it should be used with caution. Once you have a buffer, you can read and write individual bytes using array indexing. Understanding buffers is essential for working with protocols, file I/O, and efficient data processing because strings are not suitable for arbitrary binary data.",
                            "whatToSearch": "nodejs buffer tutorial for beginners",
                            "preparationSteps": [
                                {
                                    "title": "Create and manipulate buffers with different allocation methods",
                                    "description": "Write a script that does the following: allocate a 16‑byte buffer with `Buffer.alloc` and print its contents as hex and as a string (you'll see empty/zero bytes). Then allocate a buffer with `Buffer.allocUnsafe(16)` and print it – you might see random data because it is not cleared. Create a buffer from a string `'Node.js'` using `Buffer.from` and print it. Modify the first byte to change the letter 'N' to 'n' (ASCII code 110) and print the resulting string. Create a buffer from an array of numbers [65, 66, 67] and convert it to a string. Try to write beyond the buffer length (e.g., `buf[20] = 1`) – note that it does not throw an error but does nothing. Finally, create a large buffer (e.g., 1MB) and measure the time to allocate it with `alloc` vs `allocUnsafe` to see the performance difference. Document your observations and explain why you would use each method. This exercise builds a solid foundation for working with raw binary data.",
                                    "whatToSearch": "nodejs buffer alloc vs allocunsafe example",
                                    "resources": [
                                        {
                                            "title": "Buffer Basics",
                                            "url": "https://www.geeksforgeeks.org/node-js-buffer/",
                                            "type": "article"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Buffer Basics",
                                    "url": "https://www.geeksforgeeks.org/node-js-buffer/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Converting Between Encodings",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 1,
                            "tags": [
                                "Encode strings to buffers with specific encodings",
                                "Decode buffers to strings using toString",
                                "Convert between UTF‑8, base64, and hex for data transport"
                            ],
                            "description": "Character encodings define how strings are represented as bytes. Node.js supports several encodings: 'utf8' (the default), 'base64', 'hex', and more. When you need to send binary data over text‑based protocols (like JSON or email), you often encode it as base64. Hex is used for debugging or storing byte values as a readable string. Converting between encodings is done with `Buffer.from(string, encoding)` and `buf.toString(encoding)`. Mis‑specifying an encoding can lead to corrupted data (mojibake) or data loss. Mastering these conversions is critical for handling file uploads, working with cryptographic hashes, and interacting with APIs that require specific string representations.",
                            "whatToSearch": "nodejs buffer encoding conversion example",
                            "preparationSteps": [
                                {
                                    "title": "Build a utility that reads a file, encodes it to base64, and decodes it back",
                                    "description": "Write a script that accepts a file path as a command‑line argument. Use `fs.readFile` to read the file into a buffer. Then, convert that buffer to a base64 string using `buf.toString('base64')` and print it. Also convert it to a hex string and print. Next, take the base64 string, convert it back to a buffer with `Buffer.from(base64String, 'base64')`, and write that buffer to a new file. Use `diff` or `cmp` to verify the new file is identical to the original. Add error handling: if the file does not exist, print a friendly message. Then, test with both a text file and a binary file (like an image). Observe the difference in the base64 string length. Finally, implement a small function that checks if a given string is valid base64 (by trying to decode and catching errors). This exercise gives you practical experience with encoding conversions that you will use in real‑world applications like API payloads and file uploads.",
                                    "whatToSearch": "nodejs read file to base64 and back example",
                                    "resources": [
                                        {
                                            "title": "Encodings",
                                            "url": "https://nodejs.org/api/buffer.html#buffers-and-character-encodings",
                                            "type": "documentation"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Encodings",
                                    "url": "https://nodejs.org/api/buffer.html#buffers-and-character-encodings",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Mastering Streams",
                    "preparationSlug": "nodejs/streams",
                    "goals": [
                        "backend-dev",
                        "fullstack-dev",
                        "backend-interviews"
                    ],
                    "difficulty": "advanced",
                    "numberOfHours": 5,
                    "tags": [
                        "Learn Mastering Streams end to end with hands on preparation",
                        "Build a working Node.js workflow you can repeat locally",
                        "Turn concepts into runnable scripts and debuggable behavior"
                    ],
                    "whatToSearch": "nodejs streams pipe vs pipeline error handling",
                    "preparationIntro": {
                        "intro": "Streams process data in chunks. Readable, Writable, Transform. Pipe for chaining.",
                        "points": [
                            "Readable: createReadStream, Transform.",
                            "pipe() chains streams.",
                            "Use for large files and processing."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create readable and writable streams and pipe a large file",
                            "description": "Write a script that copies a large file (e.g., a 500 MB video) using `fs.createReadStream` and `fs.createWriteStream`. Use the `pipe` method to connect them. Add event listeners for `'data'` (to count chunks), `'end'`, and `'error'`. Observe the memory usage with `process.memoryUsage()` before and after – it should stay low because only chunks are buffered. Compare with a version that uses `fs.readFile` and `fs.writeFile` – that version will likely run out of memory on very large files. Also, intentionally cause an error (e.g., read from a non‑existent file) and handle it with the `'error'` event on the readable stream. This exercise demonstrates why streams are essential for handling large data.",
                            "whatToSearch": "nodejs fs createReadStream createWriteStream pipe example",
                            "resources": [
                                {
                                    "title": "Streams",
                                    "url": "https://nodejs.org/api/stream.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Build a transform stream that modifies data in flight",
                            "description": "Implement a custom transform stream that converts all text to uppercase. Use `stream.Transform` and override the `_transform` method. In `_transform`, call `push(chunk.toString().toUpperCase())` and then the callback. Pipe a readable file stream through this transform and then to a writable stream. Test with a small text file. Then extend the transform to also count the number of bytes processed and emit an event when done. Next, create a transform that buffers incomplete lines (e.g., for CSV parsing) and emits complete lines. Use the `_flush` method to handle leftover data. This exercise gives you the skills to create data processing pipelines that can compress, encrypt, or reformat data on the fly.",
                            "whatToSearch": "nodejs custom transform stream example",
                            "resources": [
                                {
                                    "title": "Transform",
                                    "url": "https://nodejs.org/api/stream.html#class-streamtransform",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Use pipeline instead of pipe for robust error handling",
                            "description": "Take your file copy script and replace `pipe` with `stream.pipeline` from the `stream` module. Add a callback that logs any errors and cleans up resources. Test by introducing a read error (e.g., make the source file unreadable) and a write error (e.g., make the destination directory read‑only). Observe that the pipeline automatically destroys both streams and calls the callback, preventing memory leaks. Then rewrite the pipeline using the promise‑based version (`require('stream').promises.pipeline`) and use `await` with try/catch. Compare the error handling with a simple `pipe` chain where errors might go unnoticed. This exercise shows the modern, safer way to compose streams.",
                            "whatToSearch": "nodejs stream pipeline vs pipe example",
                            "resources": [
                                {
                                    "title": "Piping",
                                    "url": "https://www.geeksforgeeks.org/node-js-stream-pipe-method/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Simulate backpressure and handle it manually",
                            "description": "Create a writable stream that writes very slowly (e.g., using `setTimeout` in `_write`). Write a readable stream that produces data quickly. Use `pipe` and observe how the writable stream’s internal buffer fills up and eventually the readable stream pauses (you can log the `highWaterMark` and `drain` events). Then, manually write a loop that reads from the readable and writes to the writable, respecting the return value of `write`. When `write` returns `false`, wait for the `'drain'` event before continuing. This exercise deepens your understanding of backpressure and how to implement it correctly when building custom stream consumers.",
                            "whatToSearch": "nodejs writable stream backpressure example",
                            "resources": [
                                {
                                    "title": "Backpressure",
                                    "url": "https://nodejs.org/en/learn/getting-started/backpressuring-in-streams",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Streams",
                            "url": "https://nodejs.org/api/stream.html",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Using Readable and Writable Streams",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "advanced",
                            "numberOfHours": 2,
                            "tags": [
                                "Create readable streams from files",
                                "Create writable streams to files",
                                "Pipe streams together to transfer data",
                                "Handle stream events (data, end, error)"
                            ],
                            "description": "Readable streams are sources of data that can be consumed piece by piece. In Node.js, `fs.createReadStream` creates a readable stream from a file. Writable streams are sinks where data is written; `fs.createWriteStream` creates one for files. The `pipe` method connects a readable to a writable, automatically managing flow and backpressure. This pattern is fundamental for efficient file copying, HTTP response handling, and log processing because it keeps memory usage constant regardless of file size. You also need to handle stream events like `'error'` to avoid crashes, and `'end'` to know when the readable is exhausted.",
                            "whatToSearch": "nodejs readable writable stream pipe events",
                            "preparationSteps": [
                                {
                                    "title": "Copy a large file with progress reporting using readable and writable streams",
                                    "description": "Write a script that copies a large file (e.g., 500 MB) using `fs.createReadStream` and `fs.createWriteStream` with `pipe`. Add event listeners: on the readable stream, listen for `'data'` to count bytes transferred and log progress every 10 MB. On the writable stream, listen for `'drain'` to see when backpressure is relieved. On both, listen for `'error'` and print a user‑friendly message. Use `process.memoryUsage()` before and after to confirm memory stays low. Then, intentionally cause a read error by making the source file unreadable and observe that the error event fires. Finally, modify the script to also compress the file using a transform stream (like `zlib.createGzip`) in the pipeline. This exercise gives you a complete, production‑ready pattern for handling large files.",
                                    "whatToSearch": "nodejs stream copy file with progress",
                                    "resources": [
                                        {
                                            "title": "Stream Types",
                                            "url": "https://www.geeksforgeeks.org/node-js-streams/",
                                            "type": "article"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Stream Types",
                                    "url": "https://www.geeksforgeeks.org/node-js-streams/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Creating Transform Streams",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "advanced",
                            "numberOfHours": 2,
                            "tags": [
                                "Implement custom transform streams by extending Transform",
                                "Process data chunk by chunk",
                                "Use _flush to output trailing data"
                            ],
                            "description": "Transform streams sit between a readable and a writable, modifying the data as it passes through. They are both readable and writable. You implement `_transform(chunk, encoding, callback)` to process each incoming chunk, calling `push()` with the transformed data and then the callback. If you need to output data after all chunks have been processed, implement `_flush(callback)`. Transform streams are used for compression (zlib), encryption, line splitting, and many other on‑the‑fly modifications. Mastering them allows you to build composable processing pipelines.",
                            "whatToSearch": "nodejs transform stream custom example",
                            "preparationSteps": [
                                {
                                    "title": "Build a transform stream that replaces sensitive data and writes a log",
                                    "description": "Create a custom transform stream that replaces credit card numbers (a simple regex pattern) with `[REDACTED]` and counts how many replacements it made. In `_transform`, convert the chunk to a string, perform the replacement, push the result, and increment a counter. In `_flush`, emit a custom event or log the total number of replacements. Test by piping a readable file stream through this transform to a writable file. Also add error handling: if the chunk is not a string (e.g., binary data), pass it through unchanged. Then, extend the transform to also log the size of each chunk and the total bytes processed. This exercise prepares you for building real‑world data processing pipelines that need to sanitize or monitor data in transit.",
                                    "whatToSearch": "nodejs transform stream redact sensitive data",
                                    "resources": [
                                        {
                                            "title": "Transform",
                                            "url": "https://nodejs.org/api/stream.html#class-streamtransform",
                                            "type": "documentation"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Transform",
                                    "url": "https://nodejs.org/api/stream.html#class-streamtransform",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Piping Streams Together",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "advanced",
                            "numberOfHours": 2,
                            "tags": [
                                "Connect streams using pipe and pipeline",
                                "Handle errors correctly in stream chains",
                                "Use promises with pipeline for async/await"
                            ],
                            "description": "The `pipe` method is the traditional way to connect a readable to a writable, but it does not forward errors between streams, often leading to memory leaks and unhandled exceptions. The `stream.pipeline` function (and its promise‑based variant) correctly propagates errors, cleans up all streams, and is the recommended way to compose streams. It works with any number of streams and accepts a callback or returns a promise. Using pipeline ensures that your application does not crash or leak resources when something goes wrong in a stream chain.",
                            "whatToSearch": "nodejs pipeline vs pipe error handling",
                            "preparationSteps": [
                                {
                                    "title": "Create a pipeline that compresses a file and handles errors cleanly",
                                    "description": "Write a script that uses `stream.pipeline` to read a file, compress it with `zlib.createGzip`, and write to a new file. Use the callback version and test with a valid file. Then, introduce an error: make the source file read‑only (or delete it) and observe that the callback is called with an error, and all streams are properly destroyed. Next, rewrite the pipeline using the promise‑based version and use `try/catch` in an async function. Also test a write error (e.g., make the destination directory read‑only). Finally, add a second transform stream in the pipeline (e.g., a stream that logs each chunk) and see that errors still propagate correctly. This exercise gives you a robust, modern pattern for stream composition.",
                                    "whatToSearch": "nodejs stream pipeline with promises example",
                                    "resources": [
                                        {
                                            "title": "Piping",
                                            "url": "https://www.geeksforgeeks.org/node-js-stream-pipe-method/",
                                            "type": "article"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Piping",
                                    "url": "https://www.geeksforgeeks.org/node-js-stream-pipe-method/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Understanding backpressure",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "advanced",
                            "numberOfHours": 2,
                            "tags": [
                                "Explain backpressure and its role in flow control",
                                "Detect and react to backpressure in custom streams",
                                "Prevent memory overflow in stream pipelines"
                            ],
                            "description": "Backpressure occurs when a writable stream cannot keep up with the data being sent by a readable stream. To avoid overflowing memory, the readable stream automatically pauses when the writable's internal buffer exceeds its highWaterMark, and resumes when the writable emits a `'drain'` event. The `pipe` method handles this automatically, but when implementing your own streams or manual writes, you must respect the return value of `write`. Understanding backpressure is crucial for building efficient, non‑crashing data pipelines, especially when dealing with slow destinations like network requests or disk I/O.",
                            "whatToSearch": "nodejs stream backpressure explained",
                            "preparationSteps": [
                                {
                                    "title": "Create a slow writable stream and observe backpressure behavior",
                                    "description": "Implement a custom writable stream that artificially slows down by using `setTimeout` in its `_write` method. Write a readable stream that produces data quickly (e.g., by emitting chunks every millisecond). Use `pipe` to connect them. Add event listeners: log when the readable stream emits `'pause'` and `'resume'`, and when the writable stream emits `'drain'`. Observe that after the writable’s buffer fills, the readable pauses. Then, write a manual loop that reads from the readable and writes to the writable, checking the return value of `write` and waiting for `'drain'` when it returns `false`. This exercise demonstrates the mechanics of backpressure and how to implement it correctly in custom stream consumers.",
                                    "whatToSearch": "nodejs writable stream backpressure example",
                                    "resources": [
                                        {
                                            "title": "Backpressure",
                                            "url": "https://nodejs.org/en/learn/getting-started/backpressuring-in-streams",
                                            "type": "documentation"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Backpressure",
                                    "url": "https://nodejs.org/en/learn/getting-started/backpressuring-in-streams",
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
            "title": "Testing & Debugging",
            "description": "Unit and Integration Tests, Debugging, and Messaging Patterns",
            "topics": [
                {
                    "title": "Testing with Jest and Mocha",
                    "preparationSlug": "nodejs/testing",
                    "goals": [
                        "backend-dev",
                        "fullstack-dev",
                        "backend-interviews"
                    ],
                    "difficulty": "intermediate",
                    "numberOfHours": 6,
                    "tags": [
                        "Learn Testing with Jest and Mocha end to end with hands on preparation",
                        "Build a working Node.js workflow you can repeat locally",
                        "Turn concepts into runnable scripts and debuggable behavior"
                    ],
                    "whatToSearch": "jest supertest express app export pattern",
                    "preparationIntro": {
                        "intro": "Test with Jest or Mocha. Supertest for API testing. Use mocks to isolate units; stubs for controlled inputs; spies to verify calls. Prefer unit tests for logic; integration tests for APIs and DB.",
                        "points": [
                            "describe, it, expect for unit tests.",
                            "Supertest for HTTP endpoints.",
                            "Mocks vs stubs vs spies; unit vs integration."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Write unit tests for pure functions using Jest",
                            "description": "Create a simple module with pure functions (e.g., a math helper and a string formatter). Write a test file using Jest that imports these functions. Use `describe` to group related tests, `it` or `test` for individual cases. Use `expect` with matchers like `toBe`, `toEqual`, and `toThrow`. Also test edge cases: empty strings, negative numbers, invalid inputs. Run `npm test` and verify the output. Add a failing test intentionally to see how Jest reports failures. Then, introduce a test that uses `beforeEach` and `afterEach` to set up and clean up shared state. This exercise builds the foundation for unit testing in Node.js, showing you how to quickly validate business logic without starting a server or database.",
                            "whatToSearch": "jest unit test example for nodejs",
                            "resources": [
                                {
                                    "title": "Testing",
                                    "url": "https://jestjs.io/docs/getting-started",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Mock external dependencies using jest.mock and spies",
                            "description": "Create a module that calls an external API (or a simple function that does file I/O). In the test file, use `jest.mock` to replace the external module with a mock that returns controlled data. Also use `jest.spyOn` to spy on a method and assert it was called with expected arguments. Write a test that checks error handling by making the mock reject. Then, use `jest.fn()` to create a stub function and pass it as a dependency. Ensure that your tests run quickly and do not hit real networks or file systems. This exercise teaches you to isolate the code under test, making tests deterministic and fast.",
                            "whatToSearch": "jest mock module and spyOn example",
                            "resources": [
                                {
                                    "title": "Mocking",
                                    "url": "https://jestjs.io/docs/mock-functions",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Integration test an Express API with Supertest",
                            "description": "Set up an Express app that exports the app instance without calling `listen`. Write a test file that uses Supertest to send HTTP requests to the app. Test all endpoints: GET, POST, PUT, DELETE. Use `beforeAll` to seed a test database (or use an in‑memory database) and `afterAll` to clean up. Verify status codes and response bodies. Also test error paths (e.g., 404 for not found, 400 for invalid input). Ensure that your tests run in isolation and do not interfere with each other. This exercise shows you how to test the entire HTTP layer, ensuring your API behaves as expected.",
                            "whatToSearch": "supertest express integration test example",
                            "resources": [
                                {
                                    "title": "Supertest",
                                    "url": "https://www.npmjs.com/package/supertest",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Measure and improve test coverage with Jest",
                            "description": "Add a `--coverage` flag to your test script. Run tests and open the generated coverage report in your browser. Look for uncovered lines, branches, and functions. Add tests to cover those areas. For example, if an error handling branch is uncovered, write a test that forces that error. Set a coverage threshold (e.g., 80%) and see if the test fails when coverage drops. This exercise helps you understand what parts of your code are not being tested and encourages writing tests for edge cases and failure scenarios.",
                            "whatToSearch": "jest coverage threshold example",
                            "resources": [
                                {
                                    "title": "Coverage",
                                    "url": "https://jestjs.io/docs/configuration#collectcoverage-boolean",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Testing",
                            "url": "https://jestjs.io/docs/getting-started",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Writing Unit Tests",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 2,
                            "tags": [
                                "Write unit tests using Jest's describe/it/expect",
                                "Test pure functions with different inputs",
                                "Use lifecycle hooks for setup and teardown"
                            ],
                            "description": "Unit tests validate individual functions or classes without booting the full application stack, which keeps feedback cycles under seconds so developers run them continuously. Frameworks such as Jest supply describe and it blocks, lifecycle hooks, and expect matchers that compare objects deeply or snapshot serializable output. Pure functions—those without I/O—are ideal first targets because they require no test doubles. When modules import filesystem or network clients, jest.mock or manual dependency injection swaps fakes that record arguments. By writing unit tests, you ensure that each piece of logic works correctly in isolation, making it easier to refactor and catch regressions early. This practice also forces you to design modules with clear inputs and outputs, which improves code quality.",
                            "whatToSearch": "how to write unit tests in jest for nodejs",
                            "preparationSteps": [
                                {
                                    "title": "Cover a pricing module with table-driven cases",
                                    "description": "Create a module `pricing.js` that contains functions like `calculateTotal(items, taxRate)` and `applyDiscount(price, discountPercent)`. Write a test file `pricing.test.js` that imports these functions. Use `it.each` to run the same test with multiple input/output pairs (e.g., different item arrays, tax rates, and expected totals). Also add tests for edge cases: empty cart, negative discount, tax rate over 100%. After the tests pass, deliberately change the implementation to introduce a bug and watch the test fail. Then, fix it and rerun. This exercise gives you a reusable pattern for testing logic that has many input combinations, ensuring you catch regressions quickly.",
                                    "whatToSearch": "jest it.each table driven tests",
                                    "resources": [
                                        {
                                            "title": "Unit Testing",
                                            "url": "https://www.geeksforgeeks.org/unit-testing-in-node-js/",
                                            "type": "article"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Unit Testing",
                                    "url": "https://www.geeksforgeeks.org/unit-testing-in-node-js/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Mocks, stubs, and spies",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 2,
                            "tags": [
                                "Create mock functions with jest.fn",
                                "Spy on existing methods with jest.spyOn",
                                "Mock entire modules with jest.mock",
                                "Control return values and implementation"
                            ],
                            "description": "Test doubles stand in for real dependencies: stubs return canned values, spies wrap real functions to count invocations, and mocks combine preset behavior with expectation assertions. In Jest, jest.fn and jest.spyOn create spies; jest.mock hoists module factory replacements for entire packages. These tools let you simulate payment gateways, email senders, or databases during unit tests. The risk is excessive mocking that hides integration defects—balance by reserving doubles for boundaries that are slow, nondeterministic, or costly. By mastering mocks, you can write fast, reliable tests that don't depend on external services, and you can assert that your code interacts with those services correctly.",
                            "whatToSearch": "jest mock module and spyOn tutorial",
                            "preparationSteps": [
                                {
                                    "title": "Spy on logger.error without sending logs",
                                    "description": "Create a module `userService.js` that calls a logger (e.g., `console.error` or a custom logger) when a user is not found. In your test, use `jest.spyOn(logger, 'error')` to spy on the error method. Trigger the not‑found condition and assert that the spy was called with the expected message. Also restore the spy in `afterEach`. Then, mock the entire logger module using `jest.mock` and provide a fake implementation that records calls. Compare the two approaches. This exercise teaches you how to verify that your code handles errors correctly without polluting the test output with log messages.",
                                    "whatToSearch": "jest spyon console.error example",
                                    "resources": [
                                        {
                                            "title": "Mocking",
                                            "url": "https://jestjs.io/docs/mock-functions",
                                            "type": "documentation"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Mocking",
                                    "url": "https://jestjs.io/docs/mock-functions",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Testing APIs with Supertest",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 2,
                            "tags": [
                                "Write integration tests for Express routes",
                                "Test status codes and response bodies",
                                "Handle authentication in tests",
                                "Use before/after hooks to set up test data"
                            ],
                            "description": "Supertest wraps Node HTTP servers so tests can issue real HTTP requests without manually managing ports or race conditions from parallel workers. You typically import the Express app factory, call request(app).post(\"/login\").send(body), and await expectations on res.status and res.body. Async route handlers require awaiting Supertest promises; forgetting await is a common source of false greens. This topic covers content-type negotiation, multipart uploads with attachments, and following redirects. By testing your API with Supertest, you gain confidence that your endpoints work as expected under realistic conditions, and you can catch bugs in routing, middleware, and request/response handling before deployment.",
                            "whatToSearch": "supertest express api testing example",
                            "preparationSteps": [
                                {
                                    "title": "Integration-test CRUD with setup and teardown hooks",
                                    "description": "Build an Express app with a simple CRUD API (e.g., todos). Use a test database (e.g., SQLite in‑memory or MongoDB with a separate test database). In your test file, use `beforeAll` to connect to the test database and seed initial data. Use `afterAll` to close the connection and clean up. Write tests for each endpoint: GET /todos (list), POST /todos (create), GET /todos/:id (retrieve), PUT /todos/:id (update), DELETE /todos/:id (delete). Also test error cases: 404 for non‑existent ID, 400 for invalid data. Use Supertest to send requests and assert responses. Ensure that tests run in isolation by resetting the database between tests (using `beforeEach`). This exercise gives you a full‑stack testing workflow that you can reuse in any project.",
                                    "whatToSearch": "supertest express with database setup teardown",
                                    "resources": [
                                        {
                                            "title": "Supertest",
                                            "url": "https://www.npmjs.com/package/supertest",
                                            "type": "documentation"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Supertest",
                                    "url": "https://www.npmjs.com/package/supertest",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Using Test Coverage Tools",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 2,
                            "tags": [
                                "Run coverage reports with Jest",
                                "Interpret coverage metrics (lines, branches, functions)",
                                "Set coverage thresholds to enforce quality"
                            ],
                            "description": "Coverage tools instrument source files to record which lines executed during a test run, producing percentages for statements, branches, functions, and lines. Jest bundles Istanbul configuration; nyc wraps other runners like Mocha. High coverage can still miss meaningful assertions if tests do not check outputs, so treat coverage as a discovery aid rather than a quality score. This topic teaches you to open lcov or HTML reports, navigate to red-highlighted catch blocks, and add tests for failure modes insurers care about. By using coverage, you can identify untested parts of your codebase and ensure that new code is adequately tested, which reduces the risk of bugs in production.",
                            "whatToSearch": "jest coverage report and thresholds",
                            "preparationSteps": [
                                {
                                    "title": "Add a coverage job that uploads artifacts on failure",
                                    "description": "In your package.json, add a test script with `--coverage`. Run it and open the generated `coverage/lcov-report/index.html` in a browser. Identify a file or function that has low coverage. Write additional tests to cover the missing lines or branches. Then, add a coverage threshold to your Jest config (e.g., `coverageThreshold: { global: { branches: 80, functions: 80, lines: 80, statements: 80 } }`). Run tests again – if coverage falls below the threshold, the test run fails. This teaches you to enforce test quality as part of your CI pipeline, ensuring that all new code is properly covered.",
                                    "whatToSearch": "jest coverage threshold github actions",
                                    "resources": [
                                        {
                                            "title": "Coverage",
                                            "url": "https://jestjs.io/docs/configuration#coveragethreshold-object",
                                            "type": "documentation"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Coverage",
                                    "url": "https://jestjs.io/docs/configuration#coveragethreshold-object",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Debugging Node.js Applications",
                    "preparationSlug": "nodejs/debugging",
                    "goals": [
                        "backend-dev",
                        "fullstack-dev",
                        "backend-interviews"
                    ],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": [
                        "Learn Debugging Node.js Applications end to end with hands on preparation",
                        "Build a working Node.js workflow you can repeat locally",
                        "Turn concepts into runnable scripts and debuggable behavior"
                    ],
                    "whatToSearch": "nodejs --inspect-brk vs inspect difference",
                    "preparationIntro": {
                        "intro": "Use Node debugger or VS Code for breakpoints and inspection. Add debugger; or run with --inspect.",
                        "points": [
                            "node --inspect for debug mode.",
                            "VS Code: launch.json config.",
                            "Breakpoints, watch, call stack."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Use the Node.js Debugger with Chrome DevTools",
                            "description": "Create a simple Node.js script that has a few functions and a bug (e.g., incorrect calculation). Run the script with `node --inspect-brk script.js`. Open `chrome://inspect` in Chrome, click on the target, and set breakpoints. Step through the code, inspect variables, and watch expressions. Fix the bug while debugging. Also use the `debugger;` statement in the code to automatically pause execution. This exercise teaches you how to use the built‑in Node debugger, which is essential for diagnosing complex issues without adding console logs everywhere.",
                            "whatToSearch": "nodejs debug with chrome devtools",
                            "resources": [
                                {
                                    "title": "Debugging",
                                    "url": "https://nodejs.org/en/learn/getting-started/debugging",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Debugging with VS Code launch configurations",
                            "description": "Create a launch.json file for your Node.js project. Set up a configuration to start your application with `--inspect-brk`. Set breakpoints in your code, then press F5 to start debugging. Add a configuration to attach to a running process (e.g., a script started with `node --inspect`). Also set up a configuration for testing (e.g., debugging Jest tests). Use conditional breakpoints and logpoints to debug without stopping execution. This exercise gives you a powerful debugging environment integrated with your editor, saving time and making complex debugging tasks easier.",
                            "whatToSearch": "vscode debug nodejs launch.json",
                            "resources": [
                                {
                                    "title": "VS Code Debug",
                                    "url": "https://code.visualstudio.com/docs/nodejs/nodejs-debugging",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Debugging",
                            "url": "https://nodejs.org/en/learn/getting-started/debugging",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Using the Node.js Debugger",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 1,
                            "tags": [
                                "Launch Node.js with --inspect or --inspect-brk",
                                "Set breakpoints and step through code",
                                "Inspect variables and evaluate expressions",
                                "Use the debugger statement"
                            ],
                            "description": "The V8 inspector protocol exposes debugging capabilities to external clients such as Chrome DevTools or IDE adapters. Launching node with --inspect binds an HTTP endpoint that serves metadata and a WebSocket for breakpoint commands; --inspect-brk pauses on the first line, which helps debug short scripts that exit immediately. The debugger; statement acts as a hardcoded breakpoint when inspection is enabled. You can evaluate expressions in the console, watch object properties, and traverse the call stack to understand promise chains that obscure origins in logs. Mastering the built‑in debugger reduces reliance on `console.log` and helps you solve problems faster, especially in complex asynchronous code.",
                            "whatToSearch": "how to use node js inspector",
                            "preparationSteps": [
                                {
                                    "title": "Catch a race by breaking inside an async IIFE",
                                    "description": "Create a script that sets a timer and a promise that resolves later, with shared state that can lead to a race condition. Place a `debugger;` statement inside the async function. Run with `node --inspect-brk` and open Chrome DevTools. Set a conditional breakpoint that only triggers when a certain condition is met (e.g., `counter > 5`). Step through the code and observe how the event loop schedules callbacks. This exercise helps you understand async flow and practice advanced debugging techniques.",
                                    "whatToSearch": "nodejs conditional breakpoint v8",
                                    "resources": [
                                        {
                                            "title": "Debugger",
                                            "url": "https://www.geeksforgeeks.org/node-js-debugging/",
                                            "type": "article"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Debugger",
                                    "url": "https://www.geeksforgeeks.org/node-js-debugging/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Debugging with VS Code",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 1,
                            "tags": [
                                "Create launch.json configurations",
                                "Debug Node.js applications and tests",
                                "Use breakpoints, watch, and call stack",
                                "Attach to running processes"
                            ],
                            "description": "Visual Studio Code integrates the Node debugger through a launch.json file that describes how to start or attach to processes, which arguments to pass, and which environment variables to load from .env files. The JavaScript Debug Terminal automatically attaches to child node processes, simplifying Jest or npm script workflows. You can set function breakpoints, logpoints that print without stopping, and conditional breakpoints that only fire when expressions hold. This topic includes configuring outFiles so TypeScript stack traces map to original sources. Using VS Code's debugger gives you a seamless debugging experience with visual controls, making it easy to inspect complex state and navigate code.",
                            "whatToSearch": "vscode nodejs debug configuration",
                            "preparationSteps": [
                                {
                                    "title": "Attach to a nodemon child process with restart debugging",
                                    "description": "Set up a project that uses nodemon for automatic restarts. Create a launch.json configuration with `\"restart\": true` and `\"runtimeExecutable\": \"nodemon\"`. Place breakpoints in your code and start debugging. When you change a file, nodemon restarts and the debugger reattaches, preserving breakpoints. Also try debugging a Jest test by creating a configuration with `\"program\": \"${workspaceFolder}/node_modules/.bin/jest\"` and appropriate arguments. This exercise shows how to debug long‑running processes and test runners, a common need in real‑world development.",
                                    "whatToSearch": "vscode nodemon debug launch.json",
                                    "resources": [
                                        {
                                            "title": "VS Code Debug",
                                            "url": "https://code.visualstudio.com/docs/nodejs/nodejs-debugging",
                                            "type": "documentation"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "VS Code Debug",
                                    "url": "https://code.visualstudio.com/docs/nodejs/nodejs-debugging",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Microservices & Messaging",
                    "preparationSlug": "nodejs/microservices",
                    "goals": [
                        "backend-dev",
                        "fullstack-dev",
                        "backend-interviews"
                    ],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": [
                        "Learn Microservices & Messaging end to end with hands on preparation",
                        "Build a working Node.js workflow you can repeat locally",
                        "Turn concepts into runnable scripts and debuggable behavior"
                    ],
                    "whatToSearch": "microservices vs modular monolith when to split",
                    "preparationIntro": {
                        "intro": "Microservices are small, independent services. Use message queues for async communication.",
                        "points": [
                            "RabbitMQ, Redis for queues.",
                            "API Gateway: routing, auth.",
                            "Event-driven communication."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Understand Microservices Architecture",
                            "description": "Set up two simple microservices (e.g., a user service and an order service) that communicate via HTTP. Each service has its own in‑memory data store. Implement a simple API gateway that routes requests to the appropriate service. Measure the latency and compare with a monolithic version. Introduce a failure in one service and see how the other behaves. Also try to run multiple instances of a service behind a load balancer. This exercise gives you hands‑on experience with the core concepts of microservices: service boundaries, independent deployment, and inter‑service communication.",
                            "whatToSearch": "microservices architecture example nodejs",
                            "resources": [
                                {
                                    "title": "Microservices",
                                    "url": "https://microservices.io/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Use Message Queues (RabbitMQ/Redis)",
                            "description": "Install RabbitMQ using Docker. Write a producer service that publishes messages to a queue when a new order is created. Write a consumer service that processes those messages (e.g., sends a confirmation email). Use acknowledgments to ensure messages are not lost. Test with multiple consumers to see how messages are distributed. Introduce a crash in the consumer and observe that messages remain in the queue until a consumer comes back. This exercise shows how message queues decouple services and improve reliability.",
                            "whatToSearch": "rabbitmq nodejs producer consumer example",
                            "resources": [
                                {
                                    "title": "Message Queues",
                                    "url": "https://www.geeksforgeeks.org/redis-pub-sub/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Implement API Gateways",
                            "description": "Use Express to build a simple API gateway that proxies requests to two backend services (e.g., products and orders). Add middleware to validate JWT tokens, log requests, and enforce rate limits. Use `http-proxy-middleware` or `express-http-proxy` to forward requests. Test with both valid and invalid tokens. This exercise gives you a concrete understanding of how gateways centralize cross‑cutting concerns in a microservices architecture.",
                            "whatToSearch": "express api gateway microservices example",
                            "resources": [
                                {
                                    "title": "API Gateway",
                                    "url": "https://microservices.io/patterns/apigateway.html",
                                    "type": "article"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Microservices",
                            "url": "https://microservices.io/",
                            "type": "article"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Understanding Microservices Architecture",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "advanced",
                            "numberOfHours": 1,
                            "tags": [
                                "Define microservices and their characteristics",
                                "Compare with monolithic architecture",
                                "Identify when to split a monolith",
                                "Design service boundaries"
                            ],
                            "description": "Microservices structure an application as a set of small services that own narrow business capabilities, communicate over well-defined network interfaces, and deploy independently, often motivated by scaling teams or heterogeneous technology choices. Each service typically encapsulates its own database to avoid hidden coupling through shared tables, which shifts complexity toward distributed transactions and sagas. Understanding microservices helps you build systems that can scale independently and evolve faster, but also introduces challenges in networking, data consistency, and operational complexity. By learning the tradeoffs, you can make informed decisions about when to adopt this architecture.",
                            "whatToSearch": "microservices vs monolith advantages disadvantages",
                            "preparationSteps": [
                                {
                                    "title": "Compare a monolith route split to two fake services",
                                    "description": "Start with a simple monolithic Express app that handles both user and order requests. Then split it into two separate apps: user-service and order-service. Add a simple API gateway (another Express app) that forwards requests. Measure the latency of both architectures with a tool like `autocannon`. Also simulate a failure in the order service and observe how the user service remains unaffected. Document the added complexity (extra HTTP calls, error handling) and decide whether the split is worth it for your scenario. This exercise helps you weigh the tradeoffs before committing to a microservices architecture.",
                                    "whatToSearch": "strangler fig pattern microservices migration",
                                    "resources": [
                                        {
                                            "title": "Microservices Basics",
                                            "url": "https://www.geeksforgeeks.org/microservices-architecture/",
                                            "type": "article"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Microservices Basics",
                                    "url": "https://www.geeksforgeeks.org/microservices-architecture/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using Message Queues (RabbitMQ/Redis)",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "advanced",
                            "numberOfHours": 1,
                            "tags": [
                                "Publish and consume messages with RabbitMQ",
                                "Handle acknowledgments and retries",
                                "Use exchanges and queues for routing",
                                "Implement idempotent consumers"
                            ],
                            "description": "Message queues decouple producers from consumers by persisting or buffering work items until workers acknowledge processing, which smooths traffic spikes and allows background retries. RabbitMQ offers exchanges, routing keys, and acknowledgements suitable for complex routing; Redis Streams or Lists provide lighter-weight options when durability requirements differ; Apache Kafka targets high-throughput log-style topics. At-least-once delivery means consumers must tolerate duplicates via idempotent handlers or deduplication keys. Using message queues is a key pattern for building resilient, scalable systems where services don't need to be always online.",
                            "whatToSearch": "rabbitmq nodejs tutorial with ack",
                            "preparationSteps": [
                                {
                                    "title": "Run a RabbitMQ consumer with manual ack and retry limit",
                                    "description": "Set up a RabbitMQ container. Write a producer that sends messages with a counter. Write a consumer that processes messages, but for every third message, intentionally fails (throws an error) after receiving it. Use manual acknowledgments: only `ack()` when processing succeeds, otherwise `nack()` with `requeue: false` to move the message to a dead letter queue. Also implement a retry limit: if a message has been retried more than 3 times, send it to a dead letter exchange. Observe the dead‑letter queue and document your retry policy. This exercise prepares you for building robust, failure‑tolerant event‑driven systems.",
                                    "whatToSearch": "rabbitmq dead letter exchange nodejs",
                                    "resources": [
                                        {
                                            "title": "Message Queues",
                                            "url": "https://www.geeksforgeeks.org/redis-pub-sub/",
                                            "type": "article"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Message Queues",
                                    "url": "https://www.geeksforgeeks.org/redis-pub-sub/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Implementing API Gateways",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "advanced",
                            "numberOfHours": 1,
                            "tags": [
                                "Route requests to multiple services",
                                "Add authentication middleware at the gateway",
                                "Aggregate responses from multiple services",
                                "Handle cross-cutting concerns centrally"
                            ],
                            "description": "An API gateway sits in front of multiple microservices to provide a single entry point for clients, handling cross-cutting concerns such as TLS termination, JWT validation, request routing, rate limiting, and sometimes response aggregation for mobile clients that prefer one round trip. Implementations range from managed cloud gateways to self-hosted Kong or Traefik configurations to a dedicated Express service acting as a reverse proxy with middleware. Gateways must remain stateless or externalize session data so they scale horizontally behind load balancers. By using a gateway, you simplify client code and enforce security and operational policies consistently.",
                            "whatToSearch": "api gateway nodejs express example",
                            "preparationSteps": [
                                {
                                    "title": "Route two services behind one Express gateway",
                                    "description": "Create two simple Express apps: `serviceA` (port 3001) and `serviceB` (port 3002). Then create a gateway Express app (port 3000) that uses `http-proxy-middleware` to forward requests. For example, `/service-a/*` routes to serviceA, `/service-b/*` routes to serviceB. Add a middleware to the gateway that validates a hardcoded API key in the `x-api-key` header; if missing or wrong, return 401. Also add request logging middleware. Test with both valid and invalid keys. This exercise shows how a gateway can unify authentication and routing, reducing duplication across services.",
                                    "whatToSearch": "express http-proxy-middleware microservices example",
                                    "resources": [
                                        {
                                            "title": "API Gateway",
                                            "url": "https://microservices.io/patterns/apigateway.html",
                                            "type": "article"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "API Gateway",
                                    "url": "https://microservices.io/patterns/apigateway.html",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            "section": 10,
            "title": "Deployment & Performance",
            "description": "Deployment, Containers, CI/CD, Performance Tuning, and Portfolio Projects",
            "topics": [
                {
                    "title": "Deploying Node.js Apps",
                    "preparationSlug": "nodejs/deployment",
                    "goals": [
                        "backend-dev",
                        "fullstack-dev",
                        "backend-interviews"
                    ],
                    "difficulty": "intermediate",
                    "numberOfHours": 6,
                    "tags": [
                        "Learn Deploying Node.js Apps end to end with hands on preparation",
                        "Build a working Node.js workflow you can repeat locally",
                        "Turn concepts into runnable scripts and debuggable behavior"
                    ],
                    "whatToSearch": "nodejs production deployment checklist pm2 docker",
                    "preparationIntro": {
                        "intro": "Deploy with PM2 for process management, Docker for containers, and CI/CD for automation.",
                        "points": [
                            "PM2: process manager, restart, logs.",
                            "Docker: containerize app.",
                            "GitHub Actions for CI/CD."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Run a Node.js app with PM2, enable clustering, and monitor logs",
                            "description": "Install PM2 globally with npm. Start your application using `pm2 start app.js`. Check the status with `pm2 list`. Use `pm2 logs` to see real‑time output. Add a `ecosystem.config.js` file that defines the app, environment variables, and cluster mode (number of instances equal to CPU cores). Start the app with the ecosystem file. Simulate a crash by killing a worker process (using `pm2 kill` or `kill -9` on a process) and verify that PM2 automatically restarts it. Also set up a cron job inside PM2 to restart the app periodically. Finally, use `pm2 save` and `pm2 startup` to persist the process list across system reboots. This exercise gives you a production‑grade process manager that handles crashes, logging, and scaling.",
                            "whatToSearch": "pm2 ecosystem file cluster mode nodejs",
                            "resources": [
                                {
                                    "title": "PM2",
                                    "url": "https://pm2.keymetrics.io/docs/usage/quick-start/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Containerize a Node.js app with a multi‑stage Dockerfile and optimize image size",
                            "description": "Create a Dockerfile that uses a builder stage to install dependencies and a final stage based on a slim Node image. Copy only the necessary files (package.json, lockfile, and the built application). Use `.dockerignore` to exclude `node_modules` and other local files. Build the image with `docker build -t myapp .`. Compare the image size with a naïve single‑stage build. Run the container and test that the app works. Also add a `HEALTHCHECK` instruction to the Dockerfile. Push the image to a registry (Docker Hub or GitHub Container Registry) and pull it on another machine to verify reproducibility. This exercise shows you how to create lightweight, portable containers that run identically everywhere.",
                            "whatToSearch": "nodejs multi-stage dockerfile example",
                            "resources": [
                                {
                                    "title": "Docker Node",
                                    "url": "https://nodejs.org/en/docs/guides/nodejs-docker-webapp/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Deploy a Node.js app to Railway, Render, or Fly.io with environment variables",
                            "description": "Choose a free tier platform (e.g., Railway or Render). Push your code to a Git repository. Connect the repository to the platform and configure the build command (e.g., `npm install && npm run build`) and start command (`node server.js`). Set environment variables (like `DATABASE_URL`, `PORT`) in the platform's dashboard. Deploy and test the live URL. Use the platform’s logs to troubleshoot any errors. Also try to scale the app manually or enable auto‑scaling. Add a simple database (like PostgreSQL) and connect it via environment variables. This exercise gives you a real‑world deployment workflow without managing servers.",
                            "whatToSearch": "deploy nodejs app to render",
                            "resources": [
                                {
                                    "title": "Railway",
                                    "url": "https://railway.app/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Implement health check endpoints and test with a load balancer",
                            "description": "Add two endpoints to your Express app: `/health` (liveness) and `/ready` (readiness). The `/health` endpoint always returns 200. The `/ready` endpoint checks database connectivity (or other critical dependencies) with a timeout; if the database is unreachable, return 503. Use a local load balancer (like HAProxy or a simple script that polls the endpoints) to simulate a cluster. Configure the load balancer to only send traffic to instances that return 200 on `/ready`. Also implement graceful shutdown: on SIGTERM, stop accepting new requests and finish existing ones before exiting. This exercise ensures your app can be safely managed by orchestrators like Kubernetes or Docker Swarm.",
                            "whatToSearch": "express health check readiness probe",
                            "resources": [
                                {
                                    "title": "Health Checks",
                                    "url": "https://nodejs.org/en/docs/guides/diagnostics/health-check/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Set up a GitHub Actions CI/CD pipeline that tests and deploys on push",
                            "description": "Create a `.github/workflows/deploy.yml` file. Configure it to run on push to the main branch. Define jobs: first, checkout code, install dependencies, run linter, run unit tests, and run integration tests (using a test database). Then, if tests pass, build a Docker image and push it to a registry (Docker Hub or GHCR). Finally, deploy to a cloud platform using its CLI or API (e.g., with `flyctl` or `railway`). Use secrets for credentials and API keys. Also add a matrix strategy to test on Node 18 and 20. This exercise gives you a fully automated deployment pipeline that ensures only tested code reaches production.",
                            "whatToSearch": "github actions nodejs docker deploy",
                            "resources": [
                                {
                                    "title": "CI/CD",
                                    "url": "https://www.geeksforgeeks.org/ci-cd-pipeline/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Replace console.log with structured logging (Pino or Winston) and correlate logs with request IDs",
                            "description": "Install a logging library (e.g., Pino or Winston). In your Express app, create a middleware that generates a unique request ID (using `uuid` or `crypto`) and attaches it to the request object. Create a child logger for each request that includes the request ID. Use that child logger for all log entries within that request. Log the method, URL, status code, and duration. Also add serializers to redact sensitive fields (e.g., passwords, tokens) from logs. Run the app and send requests, then view the logs – each entry should have the same request ID for a given request. This exercise improves debugging and observability in production.",
                            "whatToSearch": "pino express request id correlation",
                            "resources": [
                                {
                                    "title": "Winston",
                                    "url": "https://github.com/winstonjs/winston",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Deployment",
                            "url": "https://nodejs.org/en/learn/getting-started/nodejs-the-difference-between-development-and-production",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Using Process Managers (PM2)",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 2,
                            "tags": [
                                "Start and manage Node.js processes with PM2",
                                "Use ecosystem files to configure apps",
                                "Set up cluster mode for multi-core scaling",
                                "Monitor logs and automatically restart crashed processes"
                            ],
                            "description": "Process managers supervise Node.js applications on virtual machines by respawning crashed workers, aggregating stdout and stderr into rotated files, and optionally clustering across CPU cores. PM2 provides an ecosystem file format to declare environment variables, interpreter paths, and cron-like restarts for memory leak mitigation. Unlike naive nohup usage, managers integrate with init systems and expose remote dashboards for operations teams. Mastering PM2 is essential for running Node.js apps reliably in production, as it handles crashes, log rotation, and zero‑downtime reloads, and it gives you insight into resource usage through its monitoring interface. You'll also learn how to persist processes across reboots using `pm2 startup`, a critical step for server deployment.",
                            "whatToSearch": "pm2 process management tutorial",
                            "preparationSteps": [
                                {
                                    "title": "Add graceful shutdown on SIGINT and SIGTERM",
                                    "description": "Write an Express app that accepts a shutdown signal, closes the HTTP server gracefully, and logs the reason. Then use PM2 to start the app. Send a SIGINT signal (e.g., `pm2 restart app` or `kill -2 <pid>`) and observe that the app finishes existing requests before exiting. Also test with a worker that has an open WebSocket connection to ensure it drains correctly. Document the steps and verify that PM2 restarts the app without dropping active connections. This exercise ensures your application handles termination signals properly, preventing data loss and client timeouts during deployments.",
                                    "whatToSearch": "nodejs graceful shutdown pm2",
                                    "resources": [
                                        {
                                            "title": "PM2",
                                            "url": "https://pm2.keymetrics.io/docs/usage/quick-start/",
                                            "type": "documentation"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "PM2",
                                    "url": "https://pm2.keymetrics.io/docs/usage/quick-start/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Dockerizing Node.js Apps",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 2,
                            "tags": [
                                "Write Dockerfiles with multi‑stage builds",
                                "Optimize image size by using slim base images",
                                "Use .dockerignore to exclude unnecessary files",
                                "Run containers with environment variables"
                            ],
                            "description": "Docker packages your application with its filesystem dependencies into an image that runs identically in CI, staging, and production, reducing “works on my machine” variance. A typical Node Dockerfile installs production dependencies in a builder stage, copies the pruned node_modules tree into a slim runtime stage, and sets CMD to node dist/server.js. You must understand layer caching: ordering COPY package*.json before COPY . accelerates rebuilds. Containerization is the industry standard for deploying Node.js applications because it guarantees consistency, simplifies dependency management, and enables scaling through orchestration tools like Kubernetes.",
                            "whatToSearch": "dockerize nodejs app best practices",
                            "preparationSteps": [
                                {
                                    "title": "Build and run a multi-stage image locally",
                                    "description": "Create a Dockerfile with two stages: `builder` (using node:alpine) and `runner` (using node:alpine or node:slim). In the builder stage, copy package.json, run `npm ci`, and copy source code. Then run `npm run build` if needed. In the runner stage, copy only the built application and production `node_modules`. Use a `.dockerignore` file to exclude local node_modules and Git files. Build the image with `docker build -t myapp .`. Run it with `docker run -p 3000:3000 myapp`. Use `docker images` to compare the size with a single‑stage build. Also add a `HEALTHCHECK` instruction that uses `curl` to check the `/health` endpoint. Document the size reduction and the benefits of multi‑stage builds.",
                                    "whatToSearch": "docker multi-stage nodejs alpine example",
                                    "resources": [
                                        {
                                            "title": "Docker",
                                            "url": "https://nodejs.org/en/docs/guides/nodejs-docker-webapp/",
                                            "type": "documentation"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Docker",
                                    "url": "https://nodejs.org/en/docs/guides/nodejs-docker-webapp/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Deploying to cloud platforms",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 2,
                            "tags": [
                                "Deploy Node.js apps to PaaS providers",
                                "Configure environment variables and build commands",
                                "Manage database connections in production",
                                "Monitor logs and scale instances"
                            ],
                            "description": "Platform-as-a-service hosts such as Railway, Render, Fly.io, or Vercel (for serverless functions) automate provisioning, TLS certificates, and Git-triggered deploys so teams focus on application code. Each platform exposes environment variable UIs, log tailing, and horizontal scaling knobs with different pricing models. You must distinguish build commands (npm ci && npm run build) from start commands (node server.js) and know which variables are available at each phase. Some platforms expect apps to read PORT from the environment rather than hardcoding 3000. Learning to deploy on these platforms removes the complexity of server management, letting you iterate faster and get real‑world feedback on your applications.",
                            "whatToSearch": "deploy nodejs app to render railway",
                            "preparationSteps": [
                                {
                                    "title": "Deploy a sample API with DATABASE_URL only in prod",
                                    "description": "Create a simple Express API that connects to a PostgreSQL database. Use a free tier of a cloud database (e.g., Render PostgreSQL or Railway). In your code, read the connection string from `process.env.DATABASE_URL`. Deploy the app to a PaaS (e.g., Render). Set the `DATABASE_URL` as a secret environment variable. In the deployment settings, define the build command (`npm ci && npm run build` if needed) and start command (`node server.js`). After deployment, verify that the health endpoint returns 200 only when the database is reachable. Also check that the migration runs as part of the release phase (if supported). Document the steps and note any differences between development and production environments. This exercise gives you a practical, end‑to‑end deployment that includes a database.",
                                    "whatToSearch": "render nodejs postgres deployment",
                                    "resources": [
                                        {
                                            "title": "Railway",
                                            "url": "https://railway.app/",
                                            "type": "documentation"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Railway",
                                    "url": "https://railway.app/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Implementing health checks",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 2,
                            "tags": [
                                "Create liveness and readiness endpoints",
                                "Test dependency checks with timeouts",
                                "Integrate health checks with orchestrators"
                            ],
                            "description": "Health endpoints allow load balancers and orchestrators to remove unhealthy instances from rotation before users observe errors. Liveness probes answer “should this container be restarted,” while readiness probes answer “should traffic be sent here yet,” which matters during slow startup when migrations or cache warming run. Implementations often expose /health for shallow process checks and /ready that pings databases or message brokers with timeouts. Returning 503 during maintenance windows signals upstream systems without crashing the process. Proper health checks are a non‑negotiable part of production deployments because they ensure that only fully functional instances serve traffic, and they enable automated recovery.",
                            "whatToSearch": "nodejs health check readiness liveness",
                            "preparationSteps": [
                                {
                                    "title": "Add /live and /ready with different dependency checks",
                                    "description": "In your Express app, add a GET `/live` endpoint that always returns 200. Add a GET `/ready` endpoint that attempts to connect to the database with a 2‑second timeout; if the connection succeeds, return 200; otherwise return 503. Use a database that you can stop (e.g., a local PostgreSQL container) to test the failure scenario. Also simulate a slow startup by adding a 5‑second sleep before the database check, and observe that the `/ready` endpoint only returns 200 after the database becomes available. Finally, configure a local load balancer (e.g., using `haproxy` or a simple Node script) to check `/ready` before routing traffic. This exercise gives you a hands‑on understanding of how orchestrators decide which instances are safe to use.",
                                    "whatToSearch": "express readiness probe database check",
                                    "resources": [
                                        {
                                            "title": "Health Checks",
                                            "url": "https://nodejs.org/en/docs/guides/diagnostics/health-check/",
                                            "type": "documentation"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Health Checks",
                                    "url": "https://nodejs.org/en/docs/guides/diagnostics/health-check/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Setting up CI/CD Pipelines",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 2,
                            "tags": [
                                "Write GitHub Actions workflows for Node.js",
                                "Run linting, tests, and security scans",
                                "Cache dependencies for faster builds",
                                "Automate deployment after successful tests"
                            ],
                            "description": "Continuous integration pipelines execute automated linting, unit tests, integration tests, and sometimes security scans whenever code merges or opens a pull request, providing rapid feedback. Continuous delivery extends that pipeline to deploy passing builds to staging or production with manual or automatic promotion gates. GitHub Actions, GitLab CI, and CircleCI express workflows as YAML with job matrices for Node versions. Caching node_modules or pnpm store layers speeds pipelines. Setting up CI/CD is essential for modern development because it catches bugs early, enforces code quality, and reduces manual errors during deployment.",
                            "whatToSearch": "github actions nodejs ci cd pipeline",
                            "preparationSteps": [
                                {
                                    "title": "Author a workflow with matrix Node 18 and 20",
                                    "description": "Create a `.github/workflows/ci.yml` file. Define a job that runs on `ubuntu-latest`. Use a matrix strategy to test on Node 18 and 20. Steps: checkout code, cache `node_modules`, run `npm ci`, run `npm run lint`, run `npm test` (with coverage). After tests pass, run `npm run build` and then upload the build artifacts (if any). Add a `workflow_dispatch` manual trigger and a second job that deploys to a staging environment after tests pass, using secrets for credentials. Test the workflow by pushing a commit and observing the runs in the Actions tab. This exercise gives you a complete CI/CD pipeline that you can adapt for your own projects.",
                                    "whatToSearch": "github actions node matrix strategy deploy",
                                    "resources": [
                                        {
                                            "title": "CI/CD",
                                            "url": "https://www.geeksforgeeks.org/ci-cd-pipeline/",
                                            "type": "article"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "CI/CD",
                                    "url": "https://www.geeksforgeeks.org/ci-cd-pipeline/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using structured logging (Winston or Pino)",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 2,
                            "tags": [
                                "Configure structured logging with Pino or Winston",
                                "Add request‑scoped context (request ID)",
                                "Redact sensitive information from logs",
                                "Send logs to external aggregators"
                            ],
                            "description": "Structured logging libraries format each log entry as JSON containing timestamp, level, message, and arbitrary fields, which log aggregators such as ELK, Datadog, or CloudWatch can index and query. Pino prioritizes extreme throughput with minimal overhead; Winston offers flexible transports and formats. Replacing console.log ensures consistent severity routing and enables redaction of tokens or credit card patterns via serializers. This topic ties to observability: include requestId from middleware on every line to trace distributed calls. Structured logging turns raw logs into actionable data, making debugging and monitoring much easier in production.",
                            "whatToSearch": "pino structured logging express",
                            "preparationSteps": [
                                {
                                    "title": "Add request-scoped child loggers in Express",
                                    "description": "Install Pino and `pino-http`. Create an Express middleware that generates a unique request ID (using `crypto.randomUUID`). Use `pino-http` to attach a child logger to each request. In your route handlers, log using `req.log.info(...)`. Also add a custom serializer to redact any field named `password`. Run the app and send several requests; observe the logs in the console, which should be JSON lines with consistent request IDs. Use a tool like `jq` to filter logs by request ID. This exercise shows you how to correlate logs across a distributed request and keep sensitive data out of log streams.",
                                    "whatToSearch": "pino-http request id correlation",
                                    "resources": [
                                        {
                                            "title": "Winston",
                                            "url": "https://github.com/winstonjs/winston",
                                            "type": "documentation"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Winston",
                                    "url": "https://github.com/winstonjs/winston",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Optimizing Performance",
                    "preparationSlug": "nodejs/performance",
                    "goals": [
                        "backend-dev",
                        "fullstack-dev",
                        "backend-interviews"
                    ],
                    "difficulty": "advanced",
                    "numberOfHours": 5,
                    "tags": [
                        "Learn Optimizing Performance end to end with hands on preparation",
                        "Build a working Node.js workflow you can repeat locally",
                        "Turn concepts into runnable scripts and debuggable behavior"
                    ],
                    "whatToSearch": "nodejs event loop lag monitoring clinic doctor",
                    "preparationIntro": {
                        "intro": "Scale with cluster for multi-core. Use Redis for caching. Profile to find bottlenecks.",
                        "points": [
                            "cluster module for multi-core.",
                            "Redis for caching.",
                            "Profiling and monitoring."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Scale a Node.js app using the cluster module and compare throughput",
                            "description": "Write a simple Express server that does a CPU‑intensive task (e.g., computing Fibonacci). Run it with `node server.js` and benchmark with `autocannon -c 100 -d 10 http://localhost:3000`. Note the requests per second. Then modify the app to use the cluster module: fork workers equal to the number of CPU cores. Use `cluster.isMaster` to fork workers and handle worker crashes. Re‑run the benchmark and compare the RPS. Also simulate a worker crash by killing one worker and observe that the master restarts it. This exercise demonstrates how to fully utilize multi‑core CPUs and improve throughput under load.",
                            "whatToSearch": "nodejs cluster module benchmark",
                            "resources": [
                                {
                                    "title": "Cluster",
                                    "url": "https://nodejs.org/api/cluster.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Implement Redis caching for a slow database query and measure performance gain",
                            "description": "Create an Express endpoint that performs a slow database query (or simulates one with a `setTimeout`). Add Redis (or a simple in‑memory cache) as a cache layer. First, measure the response time without cache. Then, on the first request, fetch the data and store it in Redis with a TTL. On subsequent requests, serve from Redis. Use `autocannon` to send many concurrent requests and compare the latency and throughput. Also implement cache invalidation: add a POST endpoint that updates the data and clears the cache. This exercise shows how caching can drastically reduce load on your database and improve response times.",
                            "whatToSearch": "redis caching nodejs express example",
                            "resources": [
                                {
                                    "title": "Redis",
                                    "url": "https://www.npmjs.com/package/redis",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Profile a Node.js app with clinic.js and diagnose a performance bottleneck",
                            "description": "Install clinic.js (`npm install -g clinic`). Create a simple app that has a CPU‑heavy loop or an inefficient regex. Run `clinic doctor -- node server.js` and generate a report. Open the report in your browser and identify the bottleneck. Then, fix the bottleneck (e.g., offload work to a worker thread or optimize the regex). Re‑run the profiler and confirm the improvement. Also use `node --inspect` with Chrome DevTools to take a CPU profile and a heap snapshot. This exercise gives you hands‑on experience with profiling tools that reveal real‑world performance issues.",
                            "whatToSearch": "clinic.js nodejs profiling tutorial",
                            "resources": [
                                {
                                    "title": "Performance",
                                    "url": "https://nodejs.org/en/learn/getting-started/profiling",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Performance",
                            "url": "https://nodejs.org/en/learn/getting-started/profiling",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Using Clustering for Multi-Core",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "advanced",
                            "numberOfHours": 2,
                            "tags": [
                                "Fork multiple worker processes with the cluster module",
                                "Distribute incoming requests across workers",
                                "Handle worker crashes gracefully",
                                "Benchmark performance improvement"
                            ],
                            "description": "Node.js runs JavaScript on a single thread per process, which utilizes one CPU core for compute-heavy tasks unless you offload work. The cluster module forks child processes that share server ports via the operating system’s SO_REUSEPORT or handoff mechanisms, allowing horizontal scaling on a single machine before you add more VMs. Each worker has its own event loop and memory space, so in-memory sessions require sticky load balancing or external stores. Clustering is a simple way to increase throughput on multi‑core machines, making your application more resilient to high traffic and preventing a single‑core bottleneck.",
                            "whatToSearch": "nodejs cluster module scaling tutorial",
                            "preparationSteps": [
                                {
                                    "title": "Load-test clustered Express with autocannon",
                                    "description": "Build a simple Express app that does a `for` loop (e.g., 1 million iterations) on a GET endpoint. Run a benchmark with `autocannon` against a single‑process version. Then implement clustering: in the master, fork a worker for each CPU core, and handle the `'exit'` event to respawn crashed workers. Run the same benchmark again and compare RPS and latency. Also try to simulate a worker crash by killing a worker process manually; verify that the master restarts it and that the overall service remains available. Document your findings and explain how clustering improves availability and performance.",
                                    "whatToSearch": "autocannon nodejs cluster benchmark",
                                    "resources": [
                                        {
                                            "title": "Cluster",
                                            "url": "https://nodejs.org/api/cluster.html",
                                            "type": "documentation"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Cluster",
                                    "url": "https://nodejs.org/api/cluster.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Implementing Caching Strategies",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "advanced",
                            "numberOfHours": 2,
                            "tags": [
                                "Use Redis for distributed caching",
                                "Implement cache‑aside pattern",
                                "Set TTL and handle cache invalidation",
                                "Avoid cache stampede with single‑flight"
                            ],
                            "description": "Caching stores expensive computation or database reads in faster tiers—process memory, Redis, or CDN edge nodes—to reduce latency and cost. Cache-aside pattern loads data on miss, populates the store, and serves subsequent hits until TTL expiry. Write-through or write-behind variants trade consistency for complexity. Redis provides distributed eviction, pub/sub invalidation, and atomic counters; in-process caches suit single-instance dev servers but diverge in clustered production. Effective caching is one of the most impactful performance optimizations you can apply, reducing database load and response times significantly.",
                            "whatToSearch": "redis caching nodejs best practices",
                            "preparationSteps": [
                                {
                                    "title": "Wrap a slow query with Redis GET SETEX",
                                    "description": "Create an Express endpoint that retrieves a user profile from a database (or a mock with a 500ms delay). Add Redis: before querying the database, try to `GET` a key like `user:${id}`. If it exists, return the cached JSON. If not, query the database, store the result in Redis with `SETEX` (set expiration, e.g., 60 seconds), and then return the data. Use `autocannon` to send many concurrent requests for the same user ID, and compare the average response time with and without cache. Also simulate a cache stampede by having many requests for a cold key simultaneously, and implement a single‑flight pattern to prevent multiple database queries. Document the improvements.",
                                    "whatToSearch": "nodejs redis caching single flight",
                                    "resources": [
                                        {
                                            "title": "Redis",
                                            "url": "https://www.npmjs.com/package/redis",
                                            "type": "documentation"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Redis",
                                    "url": "https://www.npmjs.com/package/redis",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Profiling and Monitoring",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "advanced",
                            "numberOfHours": 2,
                            "tags": [
                                "Profile CPU usage with clinic.js",
                                "Analyze heap snapshots to find memory leaks",
                                "Monitor event loop lag",
                                "Use flame graphs to identify bottlenecks"
                            ],
                            "description": "Profiling instruments the runtime to attribute CPU time to functions, revealing synchronous bottlenecks such as expensive JSON parsing or regex catastrophes. Heap snapshots compare object retention across requests to diagnose memory leaks from forgotten timers or global caches. Tools include node --inspect with Chrome Performance, clinic.js doctor, and APM agents that sample stack traces in production with acceptable overhead. Profiling is essential for optimizing performance and preventing memory leaks, turning guesswork into data‑driven improvements.",
                            "whatToSearch": "nodejs profiling clinic js",
                            "preparationSteps": [
                                {
                                    "title": "Capture a heap snapshot under load",
                                    "description": "Create an Express app that intentionally leaks memory (e.g., accumulates data in a global array for every request). Use `autocannon` to generate load. Meanwhile, take a heap snapshot using `node --inspect` and Chrome DevTools. Compare the snapshot before and after many requests to identify the leaked objects. Alternatively, use `clinic doctor` to get an overview of CPU and event loop issues. Then fix the leak (e.g., remove the global accumulation) and re‑test. Also use `clinic flame` to generate a flame graph of the CPU‑heavy function. Document the process and the tools used. This exercise gives you the skills to diagnose and fix performance issues in real applications.",
                                    "whatToSearch": "clinic.js doctor heap snapshot",
                                    "resources": [
                                        {
                                            "title": "Profiling",
                                            "url": "https://www.geeksforgeeks.org/node-js-performance-optimization/",
                                            "type": "article"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Profiling",
                                    "url": "https://www.geeksforgeeks.org/node-js-performance-optimization/",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Building Real-World Projects",
                    "preparationSlug": "nodejs/projects",
                    "goals": [
                        "backend-dev",
                        "fullstack-dev",
                        "backend-interviews"
                    ],
                    "difficulty": "intermediate",
                    "numberOfHours": 5,
                    "tags": [
                        "Learn Building Real-World Projects end to end with hands on preparation",
                        "Build a working Node.js workflow you can repeat locally",
                        "Turn concepts into runnable scripts and debuggable behavior"
                    ],
                    "whatToSearch": "nodejs portfolio project ideas production quality",
                    "preparationIntro": {
                        "intro": "Apply Node.js to full-stack apps. Follow best practices: structure, error handling, logging.",
                        "points": [
                            "MERN or similar stack.",
                            "Node best practices repo.",
                            "Build portfolio projects."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create a full‑stack MERN application with authentication and a database",
                            "description": "Set up a React frontend and an Express backend. Implement user registration and login with JWT. Store user data in MongoDB. Use environment variables for connection strings and secrets. Build a REST API for a resource (e.g., posts or tasks). On the frontend, use React Router for navigation and Axios to call the API. Add protected routes that require a valid token. Deploy the whole app to a PaaS (e.g., Render for backend and Netlify for frontend) or use a single platform like Railway. This exercise forces you to integrate all the pieces: authentication, database, API design, and deployment.",
                            "whatToSearch": "mern stack authentication example",
                            "resources": [
                                {
                                    "title": "Full Stack",
                                    "url": "https://www.geeksforgeeks.org/mern-stack/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Apply Node.js best practices to an existing project",
                            "description": "Take a previous project (or a sample repo) and audit it against the Node.js Best Practices checklist. Add ESLint and Prettier with rules. Set up Husky to run linting and tests on pre‑commit. Implement centralized error handling with an error‑handling middleware. Add Helmet and rate limiting. Replace `console.log` with a structured logger (Pino). Add a `health` endpoint. Write unit and integration tests for critical parts. Finally, add a CI/CD pipeline that runs tests and lints on every push. Document the changes in a README. This exercise makes your project robust, maintainable, and production‑ready.",
                            "whatToSearch": "nodejs best practices implementation",
                            "resources": [
                                {
                                    "title": "Best Practices",
                                    "url": "https://github.com/goldbergyoni/nodebestpractices",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Port a small Express API to Fastify and compare performance",
                            "description": "Take a simple Express CRUD API. Write the same API using Fastify. Compare the performance with `autocannon`. Also compare the code: how validation is done (Fastify uses JSON Schema), error handling, and plugin architecture. Write a short report on the differences in developer experience and performance. This exercise helps you choose the right framework for future projects.",
                            "whatToSearch": "fastify vs express benchmark",
                            "resources": [
                                {
                                    "title": "NestJS",
                                    "url": "https://nestjs.com/",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Project Ideas",
                            "url": "https://www.geeksforgeeks.org/top-node-js-project-ideas/",
                            "type": "article"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Creating Full-Stack Applications",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 2,
                            "tags": [
                                "Build a full‑stack app with React and Express",
                                "Integrate JWT authentication",
                                "Connect to a database (MongoDB or PostgreSQL)",
                                "Deploy both frontend and backend"
                            ],
                            "description": "Full-stack applications pair a Node.js service layer with a browser or mobile client, coordinating authentication, validation, and data synchronization across network boundaries. Typical stacks combine Express or Fastify with React or Vue, using REST or GraphQL for transport and PostgreSQL or MongoDB for persistence. You should separate concerns into routers, services, and repositories so UI refactors do not entangle with SQL. Environment-specific configuration, feature flags, and error boundaries on the client improve resilience. Building a full‑stack project ties together everything you've learned, giving you a complete application that you can showcase in your portfolio.",
                            "whatToSearch": "mern stack project tutorial",
                            "preparationSteps": [
                                {
                                    "title": "Deliver one vertical slice with tests and deploy",
                                    "description": "Pick a domain (e.g., a task manager). Implement a single feature end‑to‑end: user signup (with email verification stub), login, creating a task, listing tasks, and deleting a task. Write Supertest integration tests for the API. Add a React frontend that consumes the API. Use environment variables to separate development and production. Deploy the backend to a PaaS (e.g., Render) and the frontend to Netlify or Vercel. Set up a CI/CD pipeline that runs tests and deploys on push. Document the entire process in a README. This exercise forces you to think about the whole system and ensures you can deliver a complete, working product.",
                                    "whatToSearch": "full stack node react deployment",
                                    "resources": [
                                        {
                                            "title": "Full Stack",
                                            "url": "https://www.geeksforgeeks.org/mern-stack/",
                                            "type": "article"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Full Stack",
                                    "url": "https://www.geeksforgeeks.org/mern-stack/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Following Best Practices",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 2,
                            "tags": [
                                "Adopt the Node.js Best Practices checklist",
                                "Implement code quality tools (ESLint, Prettier)",
                                "Add error handling and logging",
                                "Set up security headers and rate limiting"
                            ],
                            "description": "Industry checklists such as Node.js Best Practices catalog recommendations for project layout, layered architecture, security headers, async error handling, and operational hygiene. Adopting them means enforcing eslint and prettier in CI, running npm audit or pnpm audit with waivers documented, and using helmet alongside rate limiting for public APIs. Structured folders—config, routes, services, models—scale better than giant app.js files. This topic includes documenting runbooks for on-call engineers and maintaining CHANGELOG entries. Following best practices turns your code into a professional‑grade product that is easier to maintain, secure, and ready for production.",
                            "whatToSearch": "nodejs best practices checklist",
                            "preparationSteps": [
                                {
                                    "title": "Audit an existing repo against ten checklist items",
                                    "description": "Pick a project you’ve built or a sample repository. Go through the Node.js Best Practices repository and select ten items (e.g., use environment variables, add health checks, use a linter, add error handling middleware, use Helmet, add rate limiting, write unit tests, use async/await, keep a CHANGELOG, and set up CI). For each item, write a short issue describing the gap and then implement the fix. Create a pull request for each change, and after merging, verify that the project now meets those practices. Document the before/after and the benefits. This exercise makes you familiar with the checklist and teaches you how to systematically improve code quality.",
                                    "whatToSearch": "nodejs best practices implementation guide",
                                    "resources": [
                                        {
                                            "title": "Best Practices",
                                            "url": "https://github.com/goldbergyoni/nodebestpractices",
                                            "type": "article"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "Best Practices",
                                    "url": "https://github.com/goldbergyoni/nodebestpractices",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Exploring alternate frameworks (NestJS, Fastify)",
                            "goals": [
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 2,
                            "tags": [
                                "Build a simple API with Fastify and JSON Schema validation",
                                "Create a modular application with NestJS",
                                "Compare performance and developer experience",
                                "Understand when to choose an alternative to Express"
                            ],
                            "description": "After mastering Express’s minimalist middleware model, exploring NestJS introduces Angular-inspired modules, dependency injection, and first-class support for microservice transports, which appeals to large teams seeking conventions. Fastify prioritizes performance and schema-driven validation, compiling JSON Schema into fast serializers that reduce runtime overhead. Both frameworks interoperate with existing npm ecosystems and can mount Express apps as plugins when migrating incrementally. Understanding these alternatives broadens your toolset, allowing you to select the right framework for the job based on performance needs, team size, or architectural preferences.",
                            "whatToSearch": "fastify vs nestjs comparison",
                            "preparationSteps": [
                                {
                                    "title": "Port one Express router to Nest controller and Fastify route",
                                    "description": "Take a single route from an Express project (e.g., a user profile endpoint). Implement the same endpoint in NestJS using a controller and service. Implement it again in Fastify with JSON Schema validation. Compare the code structure, the steps needed to add validation, the performance using `autocannon`, and the learning curve. Write a short decision memo for a hypothetical team explaining which framework you would choose for a new project and why. This exercise helps you make informed decisions when starting a new application and prepares you for jobs that use frameworks other than Express.",
                                    "whatToSearch": "fastify json schema validation example",
                                    "resources": [
                                        {
                                            "title": "NestJS",
                                            "url": "https://nestjs.com/",
                                            "type": "documentation"
                                        }
                                    ]
                                }
                            ],
                            "resources": [
                                {
                                    "title": "NestJS",
                                    "url": "https://nestjs.com/",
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
