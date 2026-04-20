import { Roadmap } from '@/types/roadmap';

export const backendRoadmap: Roadmap = {
    slug: 'backend',
    title: 'Backend Developer Roadmap',
    description: 'Practical guide to becoming a backend developer in 2026. A 13-step path from basics to system design; build real APIs and deploy to the cloud.',
    type: 'career',
    introduction: {
        whatIs: "Backend development focuses on the 'server-side' of applications. It's the engine under the hood that handles logic, database interactions, and authentication.",
        whyNeeded: "Without a backend, websites would be static. The backend provides the persistence, security, and complex processing needed for modern digital experiences.",
        technologies: ["Java", "Go", "Node.js", "Python", "PostgreSQL", "MongoDB", "Docker"],
        introStatement: "Master the logic, data, and infrastructure that power the web. This path guides you through everything from databases to scalable APIs."
    },
    seo: {
        title: 'Backend Developer Roadmap That Actually Gets You Hired | Coders.sh',
        description: 'Follow this backend developer roadmap to master APIs, databases, system design, and real projects that companies hire for.',
        keywords: [
            'backend developer roadmap',
            'backend developer get hired',
            'backend development',
            'learn backend',
            'API development',
            'database backend',
            'system design backend',
            'backend engineer career',
            'Node.js Python Java backend',
            'backend job ready',
        ],
        timeRequired: 'P13W',
        educationalLevel: 'Beginner to Intermediate',
        dateModified: '2026-04-01',
        faqs: [
            {
                question: 'What is backend development?',
                answer: "Backend development is the server-side of applications. It handles business logic, database operations, authentication, and APIs. Backend code runs on servers, not in the user's browser, and powers everything from data storage to security."
            },
            {
                question: 'How long does the backend roadmap take?',
                answer: "This backend roadmap is a 13-step path from internet basics to system design. Most learners take 4–8 months with consistent practice. If you are already comfortable with programming, it can take less; if you are new, expect closer to the upper end."
            },
            {
                question: 'What will I learn in the backend roadmap?',
                answer: "You will learn how the internet works, OS and networking basics, one backend language (such as Node.js, Go, Java with Spring Boot, or Python with Django), SQL and NoSQL databases, REST and GraphQL APIs, authentication, security basics, testing, caching, Docker, CI/CD, and introductory system design."
            },
            {
                question: 'Do I need to know frontend before backend?',
                answer: "No. You can start with backend directly. However, basic knowledge of HTTP, JSON, and how a frontend consumes APIs is helpful. Many backend developers learn just enough frontend to test and validate their APIs."
            },
            {
                question: 'What programming language should I choose for backend?',
                answer: "Choose based on your goals. Node.js is common for web products, Java (Spring Boot) is widely used in enterprises, Python is popular for rapid development, and Go is used for high-performance services. The roadmap works with any one language—focus on mastering one first."
            },
            {
                question: 'Do I need to learn everything in this backend roadmap?',
                answer: "No. The roadmap shows the full backend landscape. You should prioritize core topics: one language, databases, APIs, authentication, and deployment. Advanced topics like microservices and deep system design become important later or for senior roles."
            },
            {
                question: 'Is backend development harder than frontend?',
                answer: "Backend is not harder, but it is different. It focuses more on data modeling, performance, security, and reliability. Many developers find backend concepts challenging at first because there is less visual feedback, but it becomes easier with real projects."
            },
            {
                question: 'Do I need to know DevOps to be a backend developer?',
                answer: "You don’t need to be a DevOps expert, but you should understand basics like Docker, environment variables, logging, and deployment. Most backend roles expect you to deploy and maintain your own services."
            },
            {
                question: 'What projects should I build while learning backend?',
                answer: "Start with a CRUD API, then build an authentication-based API (login, roles, permissions). After that, build a real-world project such as a blog API, task manager, or e-commerce backend with payments and caching."
            },
            {
                question: 'Is backend development still in demand?',
                answer: "Yes. Backend developers are needed in startups, enterprises, and product companies. As systems grow more complex, strong backend skills in APIs, databases, and system design remain highly valuable."
            },
            {
                question: 'Can I get a job after completing this backend roadmap?',
                answer: "The roadmap prepares you with the required skills, but jobs depend on practice. You should have 2–3 solid backend projects, clean code, deployed APIs, and a basic understanding of system design to be job-ready."
            },
            {
                question: 'What should I learn after finishing the backend roadmap?',
                answer: "After completing the roadmap, focus on advanced system design, scalability patterns, message queues, distributed systems, and deeper database optimization. These skills help you grow into senior backend roles."
            }
        ]
    },
    sections: [
        // =========================================================================
        // STEP 1: WELCOME & CORE CONCEPTS
        // =========================================================================
        {
            "section": 1,
            "title": "Welcome to Backend Development",
            "description": "Understanding the engine of the web",
            "topics": [
                {
                    "title": "What is Backend Development?",
                    "description": "Backend development is the server‑side of applications. While the frontend is what users see and interact with in the browser, the backend runs on servers and handles everything that happens behind the scenes: storing and retrieving data in databases, enforcing business rules, authenticating and authorizing users, and exposing APIs that the frontend (or other clients) call. Your backend code never runs in the user's browser—it runs in a runtime (Node.js, Python, Java, Go, etc.) on a machine you or your company control. Backend developers design and implement these systems, choose the right databases and caches, secure APIs, and deploy and scale services. Understanding what the backend is and where it fits in the request‑response cycle is the first step before you dive into languages, frameworks, and infrastructure. By the end of this topic, you'll be able to explain the difference between frontend and backend and describe the main responsibilities of a backend developer.",
                    "preparationIntro": {
                        "intro": "Backend is the engine behind the UI. Data is processed, stored, and secured on the server. Your code never runs in the user's browser—it runs in a runtime on a machine you control.",
                        "points": [
                            "Backend = server-side logic, databases, and APIs.",
                            "Frontend talks to backend over HTTP (requests and responses).",
                            "You choose a language (Node, Python, Go, Java, etc.) and a framework."
                        ]
                    },
                    "whatToSearch": "what is backend development server side explained",
                    "resources": []
                },
                {
                    "title": "Why Do We Need It?",
                    "description": "Without a backend, websites would be limited to static content: fixed HTML, CSS, and JavaScript. As soon as you need to remember who a user is, save their data, or perform operations that must be secure or consistent across many users, you need server‑side code. The backend provides persistence: databases store users, orders, and content so that data survives reloads and is shared across devices. It provides security: authentication (who are you?) and authorization (what can you do?) are enforced on the server, and sensitive logic and secrets never live in the browser. It also enables scale: one backend can serve many frontend instances and millions of users, with load balancing and caching. Almost every modern product—from social apps to e‑commerce to dashboards—relies on a backend. Understanding why it is necessary helps you see the value of what you are building. After this, you'll be able to argue why a backend is essential for any dynamic application and identify features that would be impossible without it.",
                    "preparationIntro": {
                        "intro": "Websites that only show fixed content need no backend. As soon as you need user accounts, saved data, or dynamic content, you need a backend to store and process it securely.",
                        "points": [
                            "Persistence: databases store users, orders, and content.",
                            "Security: secrets and validation live on the server.",
                            "Scale: one backend can serve many frontends and users."
                        ]
                    },
                    "whatToSearch": "why do we need backend persistence security",
                    "resources": [
                        {
                            "title": "The Role of Backend",
                            "url": "https://www.freecodecamp.org/news/what-is-backend-development/",
                            "type": "article"
                        }
                    ]
                },
                {
                    "title": "Frontend vs. Backend Connection",
                    "description": "The frontend runs in the user's browser and is responsible for the UI and client‑side interactions. The backend runs on a server and is responsible for data, business logic, and security. They connect over the network using HTTP: the frontend sends a request (for example, GET /api/users or POST /api/orders with a JSON body), and the backend responds with a status code, headers, and a body (often JSON or HTML). APIs are the contract between the two: they define the endpoints, methods, request shapes, and response shapes. As a backend developer you design and implement these APIs so that the frontend (or mobile apps, or third‑party integrations) can reliably get and send data. Understanding how the request‑response cycle works, how authentication is passed (cookies, tokens), and how errors are communicated (status codes, error payloads) is essential for building and debugging full‑stack applications. After this, you'll be able to describe the flow of a typical HTTP request and explain the role of APIs in connecting frontend and backend.",
                    "preparationIntro": {
                        "intro": "The frontend runs in the browser; the backend runs on your server. They communicate over HTTP: the frontend sends a request (e.g. GET /api/users), the backend responds with data (e.g. JSON). APIs define the endpoints and payloads.",
                        "points": [
                            "Frontend: HTML, CSS, JavaScript in the browser.",
                            "Backend: code on a server; exposes APIs (REST, GraphQL).",
                            "Connection: HTTP requests and responses, often JSON."
                        ]
                    },
                    "whatToSearch": "frontend backend connection http api request response",
                    "resources": [
                        {
                            "title": "How Frontend & Backend Connect",
                            "url": "https://www.geeksforgeeks.org/frontend-vs-backend-connection/",
                            "type": "article"
                        }
                    ]
                },
                {
                    "title": "Backend Technology Stack",
                    "description": "The backend technology stack is the set of languages, frameworks, databases, and tools you use to build and run server‑side applications. You will choose a programming language (Node.js, Python, Go, Java, PHP, etc.) and a framework (Express, Django, Spring Boot, Laravel) that make it easier to handle HTTP, routing, and business logic. You will add a database for persistence—often a relational database like PostgreSQL or a document store like MongoDB—and sometimes an ORM or query builder to work with it. As your app grows you will add caching (e.g. Redis), background job queues (e.g. RabbitMQ), and deployment tooling (Docker, CI/CD, cloud providers like AWS or GCP). This roadmap gives you an overview of the ecosystem and lets you pick one language track to follow through databases, APIs, and deployment, so you can build a complete backend without trying to learn everything at once. After this, you'll have a mental map of the technologies involved in modern backend development and be ready to choose a starting point.",
                    "preparationIntro": {
                        "intro": "You will pick a language and framework, a database, and later add auth, caching, and deployment. The roadmap helps you choose one language track and follow it through databases and APIs.",
                        "points": [
                            "Language + framework: e.g. Node/Express, Python/Django, Java/Spring.",
                            "Database: relational (PostgreSQL) or document (MongoDB).",
                            "Later: Redis, Docker, CI/CD, cloud."
                        ]
                    },
                    "whatToSearch": "backend technology stack languages databases frameworks",
                    "resources": [
                        {
                            "title": "Backend Tech Stack Guide",
                            "url": "https://medium.com/codex/the-modern-backend-stack-2024-fb5d5a896d8e",
                            "type": "article"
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
            "title": "Internet & OS Basics",
            "description": "How the web and servers work",
            "topics": [
                {
                    "title": "Getting Started with Backend",
                    "description": "Before writing any backend code, you need a solid development environment and a clear mental model of how the internet works. This topic covers setting up your terminal, code editor, and API testing tools, then dives into DNS (how domain names become IP addresses), HTTP/HTTPS (the protocol that powers the web), and hosting options. By the end, you'll have a fully configured workspace and understand the foundational concepts that make backend development possible.",
                    "preparationIntro": {
                        "intro": "Before writing backend code, you need a dev environment (editor, terminal, optional Postman for APIs) and a mental model of how the internet works: DNS, HTTP, and where your server will eventually run.",
                        "points": [
                            "Environment: terminal, VS Code, Postman for testing APIs.",
                            "DNS: how domain names resolve to IP addresses.",
                            "HTTP/HTTPS: request/response cycle; where backend fits in.",
                            "Hosting: shared, VPS, or cloud when you deploy."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Set up your terminal and code editor",
                            "description": "Open your terminal (on Mac/Linux, use the built‑in terminal; on Windows, use WSL or PowerShell). Install Visual Studio Code from code.visualstudio.com. Create a new folder called `backend-playground` and open it in VS Code. In the terminal, navigate to that folder. Run `touch hello.js` (or `echo > hello.js` on Windows) to create a file, then open it in VS Code. Install the runtime for your chosen language (e.g., Node.js from nodejs.org). Run a simple `console.log('Hello')` from the terminal to verify everything works. This gives you a professional development environment that you'll use throughout the roadmap.",
                            "whatToSearch": "vs code terminal setup backend development",
                            "resources": [
                                {
                                    "title": "Setup",
                                    "url": "https://code.visualstudio.com/docs/setup/setup-overview",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Trace a DNS lookup for a real domain",
                            "description": "Open your terminal and run `nslookup google.com` (or `dig google.com` on Mac/Linux). You'll see the IP address that your computer resolves. Now, open your browser's DevTools (F12) and go to the Network tab. Visit any website and look at the first request; you'll see a 'DNS Resolution' time in the timing breakdown. To simulate a DNS problem, edit your hosts file (`/etc/hosts` on Mac/Linux, `C:\\Windows\\System32\\drivers\\etc\\hosts` on Windows) and add a line `127.0.0.1 example.com`. Save the file (admin rights may be needed), then try to visit `example.com`—it will redirect to your local machine. Remove the line afterward. This exercise shows you how DNS maps names to IPs and how misconfigurations break sites.",
                            "whatToSearch": "how to check dns lookup using nslookup and hosts file",
                            "resources": []
                        },
                        {
                            "title": "Inspect an HTTP request and response in DevTools",
                            "description": "Open your browser's DevTools and go to the Network tab. Visit a website like `jsonplaceholder.typicode.com/posts/1`. Click on the request to see its details. Look at the Request Headers (e.g., `User-Agent`, `Accept`) and the Response Headers (e.g., `Content-Type`). Observe the status code (200 OK). Now, use the Console tab to run a simple `fetch` request: type `fetch('https://jsonplaceholder.typicode.com/posts/1').then(res => console.log(res.status))`. You'll see the status code logged. This hands‑on task teaches you to read the network traffic, understand what browsers send and receive, and prepares you for debugging APIs later.",
                            "whatToSearch": "how to inspect http requests chrome devtools network tab",
                            "resources": []
                        },
                        {
                            "title": "Explore different hosting options by deploying a simple static page",
                            "description": "Create a simple `index.html` file with a heading. Sign up for a free account on a platform like Render, Railway, or Vercel (for static sites). Follow their quickstart to deploy that HTML file. Notice how you get a public URL. Then, compare with a traditional shared hosting (like a simple FTP upload) if you have access, or read about the differences between shared hosting, VPS, and cloud platforms. This exercise gives you a feel for where your backend code will eventually run and the trade‑offs between simplicity and control.",
                            "whatToSearch": "free hosting for static site render vs vercel",
                            "resources": []
                        }
                    ],
                    "whatToSearch": "backend dev environment dns http hosting",
                    "resources": [
                        {
                            "title": "HTTP",
                            "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Environment Setup",
                            "description": "Your backend development environment consists of tools you'll use daily. A code editor (VS Code is the most popular) with extensions for your language (e.g., Python, Node.js) speeds up coding. The terminal (Bash, Zsh, or PowerShell) is where you run servers, install packages, and manage processes. Install the runtime for your chosen language (Node.js, Python, Java, etc.) and verify it works by running a simple script. Optionally, install Postman or Insomnia to test API endpoints without writing frontend code. A consistent environment across your local machine, CI, and servers reduces 'works on my machine' bugs. After this, you'll be able to set up a new project and start coding in minutes.",
                            "whatToSearch": "backend development environment setup vs code terminal",
                            "resources": [
                                {
                                    "title": "Setup",
                                    "url": "https://code.visualstudio.com/docs/setup/setup-overview",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "DNS & Domains",
                            "description": "DNS (Domain Name System) is the phonebook of the internet. When you type `api.example.com`, a DNS resolver translates that name into an IP address like `93.184.216.34` so your computer can connect to the server. This happens through a cascade: browser cache → OS cache → router cache → DNS server. As a backend developer, you rarely run DNS servers, but you'll configure DNS records when deploying: A records point a domain to an IP, CNAME records alias one domain to another. Understanding DNS helps you debug 'cannot resolve host' errors, set up custom domains for your API, and work with CDNs and load balancers. After this, you'll be able to explain what happens behind the scenes when someone visits your backend and how to configure domain names for production.",
                            "whatToSearch": "dns how it works a record cname resolution",
                            "resources": [
                                {
                                    "title": "DNS",
                                    "url": "https://howdns.works/",
                                    "type": "course"
                                }
                            ]
                        },
                        {
                            "title": "HTTP/HTTPS",
                            "description": "HTTP is the protocol that browsers and servers use to communicate. A request includes a method (GET, POST, PUT, DELETE), a URL, headers (like `Content-Type`), and optionally a body (e.g., JSON). The server responds with a status code (200 OK, 404 Not Found, 500 Server Error), headers, and a body. HTTPS adds TLS encryption, so data is secure in transit. As a backend developer, you'll design and implement HTTP APIs, choose appropriate status codes, and set headers like `Cache-Control` and `CORS`. A common pitfall is using the wrong status code (e.g., returning 200 for an error). After this, you'll be able to read network logs, debug API failures, and understand the request‑response cycle that powers the web.",
                            "whatToSearch": "http https methods status codes headers",
                            "resources": [
                                {
                                    "title": "HTTP",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Hosting",
                            "description": "Hosting is where your backend code lives. Shared hosting puts many websites on one server; it's cheap but limited. A Virtual Private Server (VPS) gives you a dedicated virtual machine with full control—you install the runtime, configure firewalls, and run your app. Cloud providers (AWS, GCP, Azure) offer VPS‑like instances plus managed databases, load balancers, and serverless options. For learning, start with a simple VPS from DigitalOcean or a platform like Railway/Render that abstracts some operations. As you progress, explore containerization (Docker) and orchestration (Kubernetes). Understanding hosting helps you choose the right environment for your project and eventually scale. After this, you'll be able to select a hosting option based on your needs and deploy a simple backend.",
                            "whatToSearch": "vps vs shared hosting vs cloud backend",
                            "resources": [
                                {
                                    "title": "Hosting",
                                    "url": "https://www.codecademy.com/article/what-is-web-hosting",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "OS & Terminal",
                    "description": "Backend work happens in the terminal: running servers, installing dependencies, and managing processes. This topic teaches you essential command‑line skills—navigating the filesystem, working with processes, and writing simple scripts—so you can work efficiently on any Linux server or local machine. Mastering the terminal is a superpower for backend developers.",
                    "preparationIntro": {
                        "intro": "The terminal is your main interface for running backend code, installing packages, and managing processes. You will use it daily for starting servers, running tests, and deploying.",
                        "points": [
                            "Terminal basics: cd, ls, grep, curl to navigate and test.",
                            "Process management: see what is running (ps, top), stop it (kill).",
                            "Scripting: simple Bash scripts to automate tasks."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Practice essential terminal commands",
                            "description": "Open your terminal. Use `cd` to move to your home directory. Use `ls` to list files. Create a new directory with `mkdir terminal-practice`. Change into it with `cd terminal-practice`. Create an empty file with `touch test.txt`. Use `echo \"Hello\" > test.txt` to add content. Use `cat test.txt` to view it. Use `grep \"Hello\" test.txt` to search. Finally, use `curl https://jsonplaceholder.typicode.com/posts/1` to make an HTTP request and see the response. Practice these until they become muscle memory. This set of commands is what you'll use daily to navigate, edit, and test.",
                            "whatToSearch": "linux terminal commands cd ls grep curl",
                            "resources": [
                                {
                                    "title": "Command Line",
                                    "url": "https://linuxcommand.org/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Manage a background process with ps and kill",
                            "description": "Run a long‑running process in the background, such as `ping google.com > /dev/null &`. Use `ps aux | grep ping` to find its PID. Use `kill <PID>` to stop it. Now start a simple HTTP server (e.g., `python -m http.server 8000` in one terminal). In another terminal, use `lsof -i :8000` (or `netstat -tulpn`) to find the process. Use `kill` to stop it. Understand the difference between `kill` (SIGTERM, graceful) and `kill -9` (SIGKILL, immediate). This skill is essential when you need to restart a hung server or clean up leftover processes.",
                            "whatToSearch": "linux ps kill process management",
                            "resources": [
                                {
                                    "title": "Processes",
                                    "url": "https://www.digitalocean.com/community/tutorials/how-to-use-ps-kill-and-nice-to-manage-processes-in-linux",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Write a Bash script to automate a task",
                            "description": "Create a file named `backup.sh`. Add the following lines: `#!/bin/bash`, `echo \"Starting backup\"`, `mkdir -p ~/backups`, `cp -r . ~/backups/$(date +%Y-%m-%d)`, `echo \"Backup complete\"`. Make it executable with `chmod +x backup.sh`. Run it with `./backup.sh`. Now modify it to accept a directory as an argument (using `$1`). For example, `cp -r $1 ~/backups/...`. Run it with `./backup.sh myfolder`. This exercise teaches you to automate repetitive tasks, which is crucial for CI/CD and deployment scripts.",
                            "whatToSearch": "bash script example backup automation",
                            "resources": [
                                {
                                    "title": "Bash Scripting",
                                    "url": "https://devhints.io/bash",
                                    "type": "article"
                                }
                            ]
                        }
                    ],
                    "whatToSearch": "terminal command line backend linux bash",
                    "resources": [
                        {
                            "title": "Linux",
                            "url": "https://ubuntu.com/tutorials/command-line-for-beginners",
                            "type": "course"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Terminal Basics",
                            "description": "The terminal (or shell) is a text‑based interface to your operating system. Essential commands: `cd` changes directory; `ls` lists contents; `pwd` prints current path; `mkdir` creates a folder; `touch` creates an empty file; `cat` prints file contents; `grep` searches within files; `curl` makes HTTP requests from the command line. You'll use these to navigate your file system, inspect logs, test endpoints, and run your backend server. A common pitfall is using the terminal as a black box—take time to understand paths, permissions, and redirection (`>` for output, `|` for piping). After this, you'll be able to confidently perform everyday tasks without relying on a graphical interface.",
                            "whatToSearch": "terminal commands cd ls grep curl",
                            "resources": [
                                {
                                    "title": "Command Line",
                                    "url": "https://linuxcommand.org/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Process Management",
                            "description": "When you run a server, it becomes a process. Use `ps` to list running processes; `ps aux` shows all users. `top` (or `htop`) gives a live view of CPU and memory usage. To stop a process, use `kill <PID>`. The default signal (SIGTERM) asks the process to terminate gracefully. If it doesn't respond, use `kill -9 <PID>` (SIGKILL) to force stop. In production, you'll use process managers like `systemd` or `pm2` to keep services running and restart them on failure. Understanding processes helps you debug why your server is not responding and how to restart it safely. After this, you'll be able to manage any backend service running on a Linux server.",
                            "whatToSearch": "linux process management ps top kill",
                            "resources": [
                                {
                                    "title": "Processes",
                                    "url": "https://www.digitalocean.com/community/tutorials/how-to-use-ps-kill-and-nice-to-manage-processes-in-linux",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Scripting",
                            "description": "Bash (or Zsh) scripting automates repetitive tasks. A script is a text file with commands; the first line `#!/bin/bash` tells the system which interpreter to use. Make it executable with `chmod +x script.sh`. Scripts can use variables, conditionals (`if`), loops (`for`), and command substitution (`$(command)`). For example, a deploy script might run `git pull`, `npm install`, `npm run build`, and `pm2 restart app`. You don't need to be a Bash expert, but knowing enough to write simple automation saves hours. A common mistake is not handling errors; use `set -e` to make scripts exit on any error. After this, you'll be able to create scripts that streamline your development and deployment workflows.",
                            "whatToSearch": "bash scripting basics automation",
                            "resources": [
                                {
                                    "title": "Bash Scripting",
                                    "url": "https://devhints.io/bash",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            "section": 3,
            "title": "Programming Languages",
            "description": "Choosing a backend language",
            "choiceTitle": "Pick any one language to build backends and go to next step",
            "topics": [
                {
                    "title": "Spring Boot (Java)",
                    "description": "Spring Boot is the leading framework for building backend applications in Java. It provides convention‑over‑configuration, an embedded server (so you can run a single JAR), and a rich ecosystem: Spring Web for REST APIs, Spring Data for databases and ORM, and Spring Security for authentication and authorization. Large enterprises often standardize on Java and Spring for backends because of strong typing, long‑term support, and the ability to hire developers who know the stack. You will write controllers that map HTTP requests to methods, services that hold business logic, and repositories that talk to the database. The Spring Boot roadmap on this site walks you through setup, building your first API, connecting to PostgreSQL, and adding security. If you prefer a statically typed, enterprise‑oriented path with a huge job market, Spring Boot is an excellent choice. After this, you'll be able to explain the core components of a Spring Boot application and decide if this stack aligns with your career goals.",
                    "preparationIntro": {
                        "intro": "Spring Boot is the leading Java framework for backends. It provides auto-configuration, embedded servers, and a rich ecosystem for APIs, security, and data access. Follow the Spring Boot roadmap for a full path.",
                        "points": [
                            "Java + Spring Boot: REST APIs, Spring Data, Spring Security.",
                            "Best for: enterprise backends, large teams, strong typing.",
                            "Prerequisite: complete the Spring Boot roadmap for depth."
                        ]
                    },
                    "whatToSearch": "spring boot java backend rest api tutorial",
                    "resources": [
                        {
                            "title": "Spring Boot",
                            "url": "https://spring.io/projects/spring-boot",
                            "type": "documentation"
                        }
                    ],
                    "prerequisites": [
                        {
                            "title": "Spring Boot",
                            "roadmapSlug": "spring-boot"
                        }
                    ]
                },
                {
                    "title": "Go (Golang)",
                    "description": "Go (Golang) is a compiled language designed for simplicity, fast builds, and strong concurrency support. It has a small, readable syntax and a standard library that includes an HTTP server, so you can build APIs and microservices without heavy frameworks. Go is widely used for cloud‑native backends, DevOps tooling (Docker, Kubernetes, Terraform are written in Go), and high‑throughput services where performance and low latency matter. The language encourages straightforward code and makes it easy to run many goroutines (lightweight threads) for concurrent I/O. There is no inheritance or generics in the old sense—you compose with interfaces and structs. The Go roadmap on this site covers the language basics, HTTP handlers, and connecting to databases. If you want a fast, simple backend language with a growing job market in infra and APIs, Go is a strong option. After this, you'll be able to describe Go's strengths and decide whether it fits your projects.",
                    "preparationIntro": {
                        "intro": "Go is a compiled language with a small, clear syntax. It is great for concurrent backends and microservices. Follow the Go roadmap for the full learning path.",
                        "points": [
                            "Go: fast, simple, great for APIs and services.",
                            "Best for: performance, concurrency, DevOps tooling.",
                            "Prerequisite: complete the Go roadmap for depth."
                        ]
                    },
                    "whatToSearch": "go golang backend rest api microservices",
                    "resources": [
                        {
                            "title": "Go",
                            "url": "https://go.dev/",
                            "type": "documentation"
                        }
                    ],
                    "prerequisites": [
                        {
                            "title": "Go",
                            "roadmapSlug": "golang"
                        }
                    ]
                },
                {
                    "title": "Node.js (JavaScript)",
                    "description": "Node.js runs JavaScript on the server using the V8 engine. If you already know JavaScript from frontend development, Node lets you reuse that skill set for the backend and build full‑stack applications in one language. You typically use a framework like Express or Fastify to handle routing, middleware, and HTTP; npm gives you access to a massive ecosystem of packages for databases, auth, validation, and more. Node is non‑blocking and event‑driven by default, which suits I/O‑heavy workloads like APIs and real‑time applications. Many startups and product teams choose Node for speed of development and the ability to share types and utilities between frontend and backend when using TypeScript. The Node.js roadmap on this site walks you through setting up a project, building REST APIs, and connecting to databases. It is an ideal choice if you want to stay in the JavaScript ecosystem and move quickly. After this, you'll be able to evaluate whether Node.js aligns with your existing skills and project needs.",
                    "preparationIntro": {
                        "intro": "Node.js runs JavaScript on the server. You use Express or Fastify for HTTP, and npm for packages. Ideal if you already know JavaScript from frontend. Follow the Node.js roadmap for the full path.",
                        "points": [
                            "Node.js + Express/Fastify: REST APIs, async I/O.",
                            "Best for: full-stack JS, real-time, large ecosystem.",
                            "Prerequisite: complete the Node.js roadmap for depth."
                        ]
                    },
                    "whatToSearch": "node js express backend rest api tutorial",
                    "resources": [
                        {
                            "title": "Node.js",
                            "url": "https://nodejs.org/",
                            "type": "documentation"
                        }
                    ],
                    "prerequisites": [
                        {
                            "title": "Node.js",
                            "roadmapSlug": "nodejs"
                        }
                    ]
                },
                {
                    "title": "PHP",
                    "description": "PHP has powered the web for decades and still runs a large share of sites, including WordPress and many custom applications. Modern PHP (7+) is fast and has a solid type system and tooling. The two dominant frameworks are Laravel and Symfony: Laravel offers an expressive syntax, Eloquent ORM, and a rich ecosystem (auth, queues, APIs); Symfony is more enterprise‑oriented and modular. PHP runs on almost every shared host, so deployment can be simple and cheap. The job market for PHP remains strong in agencies, e‑commerce, and content‑heavy products. You will typically build server‑rendered pages or JSON APIs, connect to MySQL or PostgreSQL, and use Composer for dependencies. This roadmap does not have a dedicated PHP sub‑roadmap—use the official Laravel or Symfony docs and a general PHP tutorial to get started. PHP is a practical choice if you want broad hosting options and a mature ecosystem. After this, you'll understand where PHP fits in the backend landscape and whether it matches your goals.",
                    "preparationIntro": {
                        "intro": "PHP runs on most hosts and has mature frameworks like Laravel and Symfony. You can build APIs and full web apps. A good choice if you want broad hosting support and a large job market.",
                        "points": [
                            "PHP + Laravel/Symfony: MVC, APIs, Eloquent/Doctrine.",
                            "Best for: WordPress, Laravel apps, shared hosting.",
                            "No separate roadmap here—use official docs and courses."
                        ]
                    },
                    "whatToSearch": "php laravel symfony backend rest api",
                    "resources": [
                        {
                            "title": "PHP",
                            "url": "https://www.php.net/manual/en/intro-whatis.php",
                            "type": "documentation"
                        }
                    ]
                },
                {
                    "title": "Django (Python)",
                    "description": "Django is a batteries‑included Python web framework that gives you an ORM, migrations, an automatic admin panel, authentication, and a clear structure (models, views, templates, URLs) out of the box. You can go from zero to a working CRUD app with a few commands and some Python code. Django REST Framework (DRF) extends Django for building JSON APIs with serializers, viewsets, and permissions. Django is popular for content‑heavy sites, internal tools, and startups that want to move fast without choosing and gluing many libraries. The Python roadmap on this site covers the language; after that, the official Django tutorial is the best next step. You will define models, run migrations, create views and URL routes, and optionally add DRF for an API. If you like Python and want a single framework that handles most backend concerns, Django is an excellent fit. After this, you'll be able to assess whether Django's philosophy matches your development style.",
                    "preparationIntro": {
                        "intro": "Django is a batteries-included Python framework. You get an ORM, admin panel, auth, and migrations out of the box. Follow the Python roadmap first if you are new to Python.",
                        "points": [
                            "Django: ORM, admin, auth, REST with DRF.",
                            "Best for: rapid development, content-heavy apps.",
                            "Prerequisite: Python roadmap for language basics."
                        ]
                    },
                    "whatToSearch": "django python backend rest api tutorial",
                    "resources": [
                        {
                            "title": "Django",
                            "url": "https://www.djangoproject.com/",
                            "type": "documentation"
                        }
                    ],
                    "prerequisites": [
                        {
                            "title": "Python",
                            "roadmapSlug": "python"
                        }
                    ]
                },
                {
                    "title": "Flask (Python)",
                    "description": "Flask is a minimal Python web framework that gives you routing and request handling without imposing a large structure. You add what you need: Flask‑SQLAlchemy for the database, Flask‑JWT or similar for auth, and so on. This makes Flask a good fit for small APIs, microservices, and learning how web frameworks work under the hood. You write routes as Python functions that return responses; you can render templates or return JSON. Flask is often compared to Django: Django is more opinionated and full‑featured; Flask is lighter and more flexible. Many developers start with Flask to understand the basics, then move to Django or FastAPI for larger apps. The Python roadmap on this site covers the language; after that, the Flask quickstart and documentation are enough to build a simple API. Choose Flask if you want minimalism and control, or if you are building a small service that does not need an admin panel or built‑in auth. After this, you'll know when Flask is the right tool and how it compares to Django.",
                    "preparationIntro": {
                        "intro": "Flask is a minimal Python web framework. You add extensions for DB, auth, and APIs. Good for small services and learning how frameworks work. Python roadmap first if you are new to Python.",
                        "points": [
                            "Flask: minimal, flexible, add extensions as needed.",
                            "Best for: small APIs, learning, flexibility.",
                            "Prerequisite: Python roadmap for language basics."
                        ]
                    },
                    "whatToSearch": "flask python backend rest api tutorial",
                    "resources": [
                        {
                            "title": "Flask",
                            "url": "https://flask.palletsprojects.com/",
                            "type": "documentation"
                        }
                    ],
                    "prerequisites": [
                        {
                            "title": "Python",
                            "roadmapSlug": "python"
                        }
                    ]
                },
                {
                    "title": "Version Control",
                    "description": "Version control is non‑negotiable in professional backend development. Git tracks every change, lets you experiment on branches, and makes collaboration seamless. This topic teaches you the essential Git workflow: initializing repositories, staging and committing changes, pushing to remote hosts like GitHub, and working with branches. By the end, you'll be able to manage your own projects and contribute to team codebases with confidence.",
                    "preparationIntro": {
                        "intro": "Git tracks changes to your code. You commit locally, push to a remote (e.g. GitHub), and use branches for features. Every backend developer needs Git for collaboration and deployment.",
                        "points": [
                            "Git: init, add, commit, push, pull.",
                            "Branches: create, merge, resolve conflicts.",
                            "GitHub: remotes, Pull Requests, collaboration."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Initialize a Git repository and make your first commits",
                            "description": "Create a new folder for a dummy project. Inside, run `git init` to turn it into a Git repository. Create a file `README.md` with some content. Run `git status` to see the untracked file. Stage it with `git add README.md` and commit with `git commit -m \"Add README\"`. Make a change to the file, stage it, and commit again. Use `git log` to see the history. This gives you the core workflow you'll use every day: make changes → stage → commit.",
                            "whatToSearch": "git init add commit log tutorial",
                            "resources": [
                                {
                                    "title": "Git",
                                    "url": "https://git-scm.com/doc",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Push commits to a remote repository and pull updates",
                            "description": "Create a new empty repository on GitHub (do not add a README). Back in your local repo, add the remote: `git remote add origin https://github.com/yourname/repo.git`. Push your commits: `git push -u origin main`. Now, on GitHub, edit the README directly and commit. Back in your terminal, run `git pull` to fetch and merge the remote changes. Observe the merge commit (or fast‑forward). Practice with a second branch: push a branch to GitHub and then pull it on a different machine (or in a different folder) to simulate collaboration.",
                            "whatToSearch": "git push pull remote upstream",
                            "resources": []
                        },
                        {
                            "title": "Create a branch, merge it, and resolve a conflict",
                            "description": "In your repository, create a new branch: `git checkout -b feature-login`. Add a new file `login.html` and commit. Switch back to main: `git checkout main`. Now create a file `README.md` on main (or modify an existing one) and commit. Merge the feature branch: `git merge feature-login`. If there's no conflict, you're done. To practice conflicts, create a branch `feature-conflict`, change the same line in a file, commit, switch to main, change the same line differently, commit, then merge. Git will mark the conflict. Open the file, decide which version to keep, then `git add` and `git commit` to finish. This prepares you for real‑world team workflows.",
                            "whatToSearch": "git branch merge conflict resolution",
                            "resources": []
                        }
                    ],
                    "whatToSearch": "git version control backend collaboration",
                    "resources": [
                        {
                            "title": "Git",
                            "url": "https://git-scm.com/doc",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Git Basics",
                            "description": "Git is a distributed version control system that tracks changes to your code over time. You start by creating a repository with `git init` inside your project folder. The `.git` folder stores all the history—never delete it. To record changes, you first stage them with `git add` (e.g., `git add .` to stage all modified files) and then create a snapshot with `git commit -m \"message\"`. Each commit gets a unique hash, allowing you to revisit any point in history. Use `git status` to see what’s staged or unstaged, and `git log` to view the commit history. A good commit is small and focused, describing one logical change. Avoid committing large, unrelated changes together. A common mistake is committing too early (missing files) or too late (mixing features). Mastering these basics lets you safely experiment and track your progress, forming the foundation of collaborative work.",
                            "whatToSearch": "git basics init add commit log",
                            "resources": [
                                {
                                    "title": "Git Guide",
                                    "url": "https://github.com/git-guides",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Push, Pull & Remotes",
                            "description": "A remote is a copy of your repository hosted elsewhere—often on GitHub, GitLab, or Bitbucket. It serves as a backup and a hub for collaboration. To link your local repository to a remote, use `git remote add origin <url>`. Then push your commits with `git push -u origin main`. The `-u` sets the upstream so later pushes can be just `git push`. When you want to fetch and integrate changes from the remote, run `git pull`. This fetches the remote commits and merges them into your current branch. If you only want to see what’s changed without merging, use `git fetch`. Always pull before starting new work to avoid conflicts. If your local and remote have diverged, Git will create a merge commit or, if you prefer a linear history, you can use `git pull --rebase`. Understanding remotes and push/pull is essential for backing up your code, collaborating with others, and deploying your backend.",
                            "whatToSearch": "git push pull remote upstream",
                            "resources": [
                                {
                                    "title": "Remotes",
                                    "url": "https://git-scm.com/book/en/v2/Git-Basics-Working-with-Remotes",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Branches & Merge Workflow",
                            "description": "Branches let you work on features or fixes without affecting the stable `main` branch. Create a branch with `git checkout -b feature-name`. The new branch starts from your current state; you can make commits there independently. When the feature is ready, switch back to `main` (`git checkout main`) and merge with `git merge feature-name`. If the branches have diverged, Git creates a merge commit. Merge conflicts happen when the same lines were changed differently on both branches. Git will mark the conflicting files; you must manually resolve them, then `git add` and `git commit`. A common workflow is: keep `main` always deployable, create short‑lived feature branches, and merge via pull requests after code review. After merging, delete the branch with `git branch -d feature-name`. Mastering branches and merges enables you to work on multiple features concurrently, collaborate without stepping on each other’s code, and maintain a clean history.",
                            "whatToSearch": "git branches merge workflow conflict resolution",
                            "resources": [
                                {
                                    "title": "Branches",
                                    "url": "https://git-scm.com/book/en/v2/Git-Branching-Branching-Workflows",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            "section": 4,
            "title": "Relational Databases",
            "description": "Store and query structured data with SQL. You will design schemas, run queries, and use an ORM so your backend can persist data reliably.",
            "topics": [
                {
                    "title": "PostgreSQL",
                    "description": "PostgreSQL is a powerful open‑source relational database that forms the backbone of countless applications. This topic teaches you the essentials: writing SQL queries (SELECT, INSERT, UPDATE, DELETE, JOINs), understanding ACID transactions, designing normalized schemas, creating indexes for performance, connecting your backend to Postgres, and managing schema changes with migrations. By the end, you'll be able to build and maintain a reliable data layer for your backend projects.",
                    "preparationIntro": {
                        "intro": "Relational databases store data in tables with rows and columns. You define schemas (tables, columns, keys), write SQL to query and update data, and use transactions to keep data consistent. PostgreSQL is a great first choice.",
                        "points": [
                            "SQL: SELECT, INSERT, UPDATE, DELETE, JOINs.",
                            "ACID: transactions guarantee consistency.",
                            "Normalization: design schemas to avoid duplication and anomalies."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Install PostgreSQL and run basic SQL commands",
                            "description": "Install PostgreSQL locally (or use a cloud instance like ElephantSQL). After installation, open the terminal and run `psql -U postgres` to start the PostgreSQL command line. Create a new database with `CREATE DATABASE testdb;`. Connect to it with `\\c testdb;`. Create a `users` table: `CREATE TABLE users (id SERIAL PRIMARY KEY, name VARCHAR(100), email VARCHAR(100) UNIQUE);`. Insert a few rows with `INSERT INTO users (name, email) VALUES ('Alice', 'alice@example.com');`. Query them with `SELECT * FROM users;`. Update a row with `UPDATE users SET name = 'Bob' WHERE id = 1;`. Delete a row with `DELETE FROM users WHERE id = 2;`. This step gives you hands‑on experience with the core SQL operations you'll use every day.",
                            "whatToSearch": "postgresql install psql create table insert select",
                            "resources": [
                                {
                                    "title": "Postgres",
                                    "url": "https://www.postgresql.org/docs/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Design a normalized schema for a small e‑commerce domain",
                            "description": "Open a text editor and sketch out tables for a simple e‑commerce system: users, orders, and order_items. Define primary keys (e.g., `user_id`), foreign keys (e.g., `order_items.order_id` referencing `orders.id`), and appropriate data types. Write the CREATE TABLE statements in SQL. Apply normalization: ensure no repeating groups (1NF), no partial dependencies (2NF), and no transitive dependencies (3NF). For example, separate product details into their own table if they appear in multiple orders. After designing, run the SQL to create the tables in PostgreSQL and verify the relationships with a few INSERTs. This exercise teaches you to think in terms of relational schema design, a crucial skill for building maintainable data models.",
                            "whatToSearch": "database normalization 3nf schema design example",
                            "resources": []
                        },
                        {
                            "title": "Experiment with transactions and ACID behavior",
                            "description": "In `psql`, start a transaction with `BEGIN;`. Insert a new user and then run `SELECT * FROM users;` to see the uncommitted change. Now, in another terminal session, run the same SELECT – you won't see the new row because of isolation. Commit the transaction with `COMMIT;`. Now the second session will see it. Next, intentionally cause an error inside a transaction: `BEGIN; INSERT INTO users (name) VALUES ('Charlie');` (missing email) and then `ROLLBACK;`. Observe that the transaction is rolled back. This demonstrates atomicity and isolation. You can also experiment with different isolation levels (e.g., `SET TRANSACTION ISOLATION LEVEL READ COMMITTED;`). After this, you'll understand how transactions protect data consistency and when to use them in your backend code.",
                            "whatToSearch": "postgresql transaction acid begin commit rollback",
                            "resources": []
                        },
                        {
                            "title": "Add indexes and analyze query performance with EXPLAIN",
                            "description": "Create a large test table with at least 100,000 rows (e.g., `CREATE TABLE logs (id SERIAL, user_id INT, message TEXT);` and populate it with a loop in a script). Run a query like `SELECT * FROM logs WHERE user_id = 123;` and observe the execution time. Now create an index: `CREATE INDEX idx_user_id ON logs (user_id);`. Rerun the same query and notice the speed improvement. Use `EXPLAIN (ANALYZE, BUFFERS) SELECT ...` to see the query plan and verify that the index is used. Try a query that would be slow without an index, like `WHERE user_id = 123 AND message LIKE '%error%'`, and consider a composite index. This step teaches you how indexes work and how to use `EXPLAIN` to debug performance bottlenecks.",
                            "whatToSearch": "postgresql create index explain analyze performance",
                            "resources": []
                        },
                        {
                            "title": "Connect your backend app to PostgreSQL and run a query",
                            "description": "Pick your language (Node.js, Python, etc.) and install the appropriate PostgreSQL driver (`pg` for Node, `psycopg2` for Python, or use your framework's ORM). Write a simple script that connects to your local Postgres instance using a connection string (e.g., `postgresql://user:pass@localhost:5432/testdb`). Execute a `SELECT` query and log the results. Then implement a connection pool (e.g., `new Pool()` in Node) and run a few concurrent queries to see how the pool reuses connections. Store your database credentials in environment variables (e.g., `.env`) and never commit them to Git. This exercise bridges the gap between raw SQL and your application, preparing you to integrate a database into your backend.",
                            "whatToSearch": "postgresql connection pool node python example",
                            "resources": []
                        },
                        {
                            "title": "Write and run a database migration",
                            "description": "Create a `migrations` folder. Write an SQL file `001_create_users.sql` that creates a `users` table. Write another file `002_add_email_index.sql` that adds an index to the `email` column. Manually apply them in order by running `psql -d testdb -f 001_create_users.sql`. Then, write a tool (or use a migration library like `node-pg-migrate`, `alembic` for Python, or your ORM's built‑in system) that tracks which migrations have been applied. Apply the second migration and verify the index exists. Finally, simulate a rollback by writing a migration `002_remove_email_index.sql` and apply it. This step teaches you to manage schema changes safely, an essential practice for any production backend.",
                            "whatToSearch": "database migrations postgresql node python",
                            "resources": []
                        }
                    ],
                    "whatToSearch": "postgresql sql relational database backend",
                    "resources": [
                        {
                            "title": "Postgres",
                            "url": "https://www.postgresql.org/docs/",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "SQL Basics",
                            "description": "SQL (Structured Query Language) is the language you use to communicate with a relational database. At its core, SQL lets you retrieve data with `SELECT`, add new rows with `INSERT`, modify existing ones with `UPDATE`, and remove rows with `DELETE`. You can filter rows using `WHERE`, sort them with `ORDER BY`, and limit the number of results with `LIMIT`. When you need data from multiple tables, you use `JOIN`s to combine them based on a common column—for example, linking `users.id` to `orders.user_id`. Aggregation functions like `COUNT`, `SUM`, and `AVG`, combined with `GROUP BY`, let you summarize data across groups. You'll use SQL both directly in database tools and indirectly through ORMs. A common mistake is writing queries that accidentally scan entire tables; always test with realistic data and use `EXPLAIN` to see the execution plan. By mastering the basics, you'll be able to retrieve, insert, update, and delete data with precision—a fundamental skill for any data‑driven backend.",
                            "whatToSearch": "sql basics select insert update delete join",
                            "resources": [
                                {
                                    "title": "SQL",
                                    "url": "https://www.w3schools.com/sql/",
                                    "type": "course"
                                }
                            ]
                        },
                        {
                            "title": "ACID Properties",
                            "description": "ACID stands for Atomicity, Consistency, Isolation, and Durability—the four guarantees that make database transactions reliable. Atomicity means a transaction either fully succeeds or fully rolls back; if any part fails, the entire transaction is undone. Consistency ensures that any transaction leaves the database in a valid state, respecting all constraints like foreign keys and unique indexes. Isolation controls how concurrent transactions interact; with proper isolation, they behave as if they ran one after another, preventing dirty reads and other anomalies. Durability guarantees that once a transaction is committed, its changes survive a system crash. In practice, you'll wrap multiple writes (e.g., creating an order and updating inventory) in a transaction so they either all apply or none do. Understanding ACID helps you design operations that maintain data integrity even under high concurrency.",
                            "whatToSearch": "acid transactions database consistency isolation",
                            "resources": [
                                {
                                    "title": "ACID",
                                    "url": "https://www.databricks.com/glossary/acid-transactions",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Normalization",
                            "description": "Normalization is a systematic way to structure your database tables to reduce redundancy and avoid update anomalies. The process is usually described in normal forms. First normal form (1NF) requires that each column hold atomic values and that there are no repeating groups. Second normal form (2NF) eliminates partial dependencies: every non‑key column must depend on the whole primary key, not just part of it. Third normal form (3NF) removes transitive dependencies: non‑key columns should not depend on other non‑key columns. In practice, you'll often aim for 3NF, then selectively denormalize for performance—for example, storing a calculated total instead of computing it on the fly. Good normalization makes your data consistent and your queries simpler, but over‑normalization can make reads slower. Learn the rules so you can design schemas that are both maintainable and performant.",
                            "whatToSearch": "database normalization 1nf 2nf 3nf examples",
                            "resources": [
                                {
                                    "title": "Normalization",
                                    "url": "https://www.geeksforgeeks.org/dbms-normalization-of-database-systems/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Indexes & Query Performance",
                            "description": "Indexes are special data structures (usually B‑trees) that dramatically speed up data retrieval. When you create an index on a column, the database builds a sorted structure that it can use to locate rows quickly, just like an index in a book. Without an index, a query may have to scan every row—a full table scan—which becomes painfully slow as data grows. You can create indexes with `CREATE INDEX idx_name ON table (column);`. Use `EXPLAIN ANALYZE` to see the query plan and verify that an index is used. The trade‑off is that indexes speed up reads but slow down writes (INSERT, UPDATE, DELETE) because the index must be updated. Common best practices: index columns used in `WHERE`, `JOIN`, and `ORDER BY` clauses; create composite indexes for queries that filter on multiple columns; and avoid over‑indexing. Understanding indexes is essential for keeping your backend fast as data volumes increase.",
                            "whatToSearch": "postgresql indexes explain analyze performance",
                            "resources": [
                                {
                                    "title": "Postgres Indexes",
                                    "url": "https://www.postgresql.org/docs/current/indexes.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Connecting from Your App",
                            "description": "Your backend application connects to PostgreSQL using a driver or client library—for example, `pg` for Node.js, `psycopg2` for Python, or the JDBC driver for Java. You'll need a connection string that includes the host, port, database name, user, and password. Instead of opening a new connection for every request, you should use a connection pool (e.g., `pg.Pool` in Node, `psycopg2.pool` in Python). The pool maintains a set of reusable connections, significantly improving performance. Store your database credentials in environment variables (e.g., `DATABASE_URL`) and never commit them to version control. In development, you might run Postgres locally or in Docker; in production, you'll often use a managed service like Amazon RDS that handles backups, failover, and scaling. By the end, you'll be able to integrate PostgreSQL seamlessly into any backend application.",
                            "whatToSearch": "postgresql connection pool node python",
                            "resources": [
                                {
                                    "title": "Postgres",
                                    "url": "https://www.postgresql.org/docs/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Migrations & Schema Changes",
                            "description": "As your application evolves, your database schema must change too—adding columns, creating tables, or altering constraints. Migrations are version‑controlled scripts that apply these changes in a repeatable way. Each migration typically contains an `UP` statement (e.g., `ALTER TABLE users ADD COLUMN age INT`) and a `DOWN` statement to revert it. Tools like `node-pg-migrate`, `alembic` (Python), or your ORM's migration system track which migrations have been applied, ensuring every environment (dev, staging, production) stays in sync. Never edit a migration after it has been applied in production—instead, create a new migration. Always back up your database before applying a migration, and test on a staging environment first. By mastering migrations, you'll be able to evolve your schema safely and confidently, a key part of maintaining a production backend.",
                            "whatToSearch": "database migrations postgresql node python",
                            "resources": [
                                {
                                    "title": "Postgres",
                                    "url": "https://www.postgresql.org/docs/current/ddl.html",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "ORMs",
                    "description": "Object‑Relational Mappers (ORMs) let you work with databases using your programming language's objects and methods instead of raw SQL. They handle query generation, connection pooling, and migrations, speeding up development. However, you still need to understand SQL to optimize performance and debug. This topic introduces the key concepts of ORMs—models, migrations, relationships, and when to fall back to raw SQL—so you can use them effectively in your projects.",
                    "preparationIntro": {
                        "intro": "An ORM maps database tables to classes or types in your code. You create, read, update, and delete records using methods; the ORM generates SQL. Migrations help you evolve the schema over time. ORMs speed up development but you still need to understand SQL for performance and complex queries.",
                        "points": [
                            "ORMs: Prisma (Node), TypeORM, Hibernate (Java), Django ORM (Python).",
                            "Benefits: type safety, migrations, less raw SQL.",
                            "Know SQL so you can optimize and debug ORM output."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Set up an ORM and define your first model",
                            "description": "Choose an ORM for your language (e.g., Prisma for Node, SQLAlchemy for Python, or Hibernate for Java). Install it and initialize a project. Define a `User` model with fields: `id` (auto‑increment), `name` (string), `email` (string, unique). Run the migration to create the corresponding table in your database. Write a script to create a new user using the ORM's API (e.g., `prisma.user.create({ data: { name, email } })`). Query for the user using the ORM. This gives you the basic workflow: define model → migrate → use in code.",
                            "whatToSearch": "prisma sqlalchemy orm model migration tutorial",
                            "resources": []
                        },
                        {
                            "title": "Generate and inspect a migration",
                            "description": "Modify your model: add a new field, e.g., `age` (integer). Use your ORM's migration tool to generate a migration file (e.g., `prisma migrate dev`). Open the generated migration file and inspect the SQL it would run. It should contain `ALTER TABLE ... ADD COLUMN ...`. Run the migration and verify the column appears. Now add a unique constraint to `email`. Generate another migration and review the SQL—it should include an `ALTER TABLE ... ADD CONSTRAINT ...`. This step teaches you to review and understand what your ORM is doing to your schema.",
                            "whatToSearch": "orm migration inspect sql",
                            "resources": []
                        },
                        {
                            "title": "Define and query a one‑to‑many relationship",
                            "description": "Add a `Post` model that belongs to a `User` (i.e., a user has many posts). Define the foreign key (e.g., `userId`). Create a few users and posts using the ORM. Write a query that loads a user and includes their posts (eager loading). For example, in Prisma: `prisma.user.findUnique({ where: { id }, include: { posts: true } })`. Observe the SQL that is executed (you can log it). Compare the number of queries. Learn how to avoid the N+1 problem by using `include` or `join`. This gives you experience with relationships, a core feature of ORMs.",
                            "whatToSearch": "orm one to many relation eager loading",
                            "resources": []
                        },
                        {
                            "title": "Write a raw SQL query for a complex report",
                            "description": "Suppose you need a report that sums post counts per user, grouped by user role, and you find the ORM's query builder too awkward. Use your ORM's raw SQL capability (e.g., `prisma.$queryRaw` in Prisma, `session.execute` in SQLAlchemy). Write a query with a window function or a complex aggregation. Map the results to objects. Compare the performance with an ORM‑built equivalent (if possible). This step shows you when to drop down to raw SQL and how to do it safely using parameterized queries.",
                            "whatToSearch": "orm raw sql query example",
                            "resources": []
                        }
                    ],
                    "whatToSearch": "orm object relational mapping backend",
                    "resources": [
                        {
                            "title": "ORMs",
                            "url": "https://stackoverflow.com/questions/1279613/what-is-an-orm-how-does-it-work-and-how-should-i-use-one",
                            "type": "article"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Understanding ORMs",
                            "description": "An Object‑Relational Mapper (ORM) bridges your application code and your database by letting you work with database records as native objects. Instead of writing SQL, you define models (e.g., a `User` class) and then call methods like `user.save()` or `User.find()`. The ORM translates these operations into SQL, executes it, and maps the results back to objects. Popular ORMs include Prisma and TypeORM for Node.js, Hibernate for Java, and Django ORM and SQLAlchemy for Python. ORMs dramatically reduce boilerplate and often include schema migrations, which version‑control your database structure. However, they can hide performance pitfalls like the N+1 query problem and may generate inefficient SQL if you're not careful. You'll still need to understand SQL to debug and optimize. By understanding what ORMs do under the hood, you'll be able to use them productively without losing control.",
                            "whatToSearch": "orm definition how it works",
                            "resources": [
                                {
                                    "title": "Prisma",
                                    "url": "https://www.prisma.io/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Models & Migrations",
                            "description": "In an ORM, a model is a class that maps to a database table. Its fields correspond to table columns, and its instances represent rows. Migrations are the mechanism for evolving the schema as your models change. When you add a field to a model, you generate a migration—a file containing SQL statements like `ALTER TABLE ... ADD COLUMN`. The migration system tracks which migrations have been applied, ensuring that every environment (development, staging, production) stays consistent. The typical workflow is: change the model, generate a migration, review the generated SQL, then apply it. Never edit a migration after it's been run in production—instead, create a new one. This approach gives you a safe, repeatable way to evolve your database alongside your application code.",
                            "whatToSearch": "orm models migrations best practices",
                            "resources": [
                                {
                                    "title": "Prisma Migrate",
                                    "url": "https://www.prisma.io/docs/concepts/components/prisma-migrate",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Relations & Querying",
                            "description": "ORMs make it easy to define relationships between models, such as a `User` having many `Post`s or a `Post` belonging to a `User`. You can then query related data using eager loading—fetching a user and all their posts in a single query, or at least in a few optimized queries. Without eager loading, you risk the N+1 problem: one query to get a list of users and then one additional query per user to fetch their posts. Learning how to use `include`, `join`, or `select_related` is essential to keep your application fast. ORMs also provide methods for filtering, sorting, pagination, and transactions. By mastering these, you'll write expressive, concise data access code while avoiding common performance traps.",
                            "whatToSearch": "orm relations eager loading n+1",
                            "resources": [
                                {
                                    "title": "Prisma Relations",
                                    "url": "https://www.prisma.io/docs/concepts/components/prisma-schema/relations",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "When to Use Raw SQL",
                            "description": "While ORMs handle most CRUD operations well, there are times when raw SQL is the right choice. Complex reports with window functions, bulk updates that affect thousands of rows, and database‑specific features like PostgreSQL's `jsonb` operators often cannot be expressed efficiently in an ORM's query builder. In those cases, you can execute raw SQL directly (e.g., `prisma.$queryRaw` in Prisma, `session.execute` in SQLAlchemy). Always use parameterized queries to prevent SQL injection. The best practice is to start with the ORM for simplicity, then drop to raw SQL only when necessary—after measuring performance and confirming that the ORM is the bottleneck. Knowing both approaches makes you a versatile backend developer who can handle any database task.",
                            "whatToSearch": "orm raw sql when to use",
                            "resources": [
                                {
                                    "title": "Prisma Raw",
                                    "url": "https://www.prisma.io/docs/concepts/components/prisma-client/raw-database-access",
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
            "title": "NoSQL Databases",
            "description": "Use document stores and caches when structure or speed demands it. You will learn when to choose MongoDB or Redis and how they fit alongside relational DBs.",
            "topics": [
                {
                    "title": "Document Stores",
                    "description": "Document stores like MongoDB store data as flexible, JSON‑like documents instead of fixed tables. This makes them ideal for schemas that evolve quickly, for nested data, and for rapid iteration. You'll learn how to model data in collections, write queries, use indexes, and build aggregation pipelines. By the end, you'll know when a document database is the right tool and how to use it effectively alongside a relational database.",
                    "preparationIntro": {
                        "intro": "Document databases store records as documents (e.g. JSON). Each document can have different fields; you do not need to define a rigid schema up front. MongoDB is the most common; you query by field and use aggregation pipelines for complex logic.",
                        "points": [
                            "MongoDB: collections, documents, queries, aggregation.",
                            "Use when: flexible schema, nested data, rapid iteration.",
                            "Trade-off: fewer guarantees than relational; learn both."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Install MongoDB and perform basic CRUD operations",
                            "description": "Install MongoDB locally (or use MongoDB Atlas free tier). Start the MongoDB server and open the shell with `mongosh`. Create a database `test` and a collection `users`. Insert a few documents with `db.users.insertOne({ name: \"Alice\", age: 30 })` and `db.users.insertMany([{ name: \"Bob\", age: 25 }, { name: \"Charlie\", age: 35 }])`. Query all documents with `db.users.find()`. Use filters: `db.users.find({ age: { $gt: 30 } })`. Update a document: `db.users.updateOne({ name: \"Alice\" }, { $set: { age: 31 } })`. Delete one: `db.users.deleteOne({ name: \"Charlie\" })`. This step gives you hands‑on experience with the core document operations that are analogous to SQL but with more flexibility.",
                            "whatToSearch": "mongodb install mongosh insert find update delete",
                            "resources": [
                                {
                                    "title": "MongoDB",
                                    "url": "https://www.mongodb.com/docs/manual/introduction/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Model a blog schema with embedded documents and references",
                            "description": "Design a simple blog data model. Create a collection `posts` where each document has `title`, `content`, `author` (embedded as an object with `name` and `email`), and `comments` (an array of comment objects with `user` and `text`). Insert a few posts. Then model a second scenario: users and orders, where each user can have many orders. Use references (store `userId` in order documents) instead of embedding. Compare the two approaches: embedding is good for data that is always read together, references are better when the related data grows unbounded or is updated independently. This exercise teaches you the key trade‑offs in document modeling.",
                            "whatToSearch": "mongodb embedded documents vs references",
                            "resources": []
                        },
                        {
                            "title": "Create indexes and analyze query performance with explain()",
                            "description": "Create a collection `logs` and insert 100,000 documents with fields `userId` (random integer) and `message`. Run a query `db.logs.find({ userId: 12345 })` and note the execution time. Now create an index: `db.logs.createIndex({ userId: 1 })`. Run the same query again—it should be much faster. Use `db.logs.find({ userId: 12345 }).explain(\"executionStats\")` to see the index usage and the number of documents scanned. Try a compound index: `db.logs.createIndex({ userId: 1, message: 1 })` and test a query that filters on both fields. Understand the trade‑off: indexes speed up reads but slow down writes. This step gives you practical knowledge of indexing in document stores.",
                            "whatToSearch": "mongodb create index explain query performance",
                            "resources": []
                        },
                        {
                            "title": "Build an aggregation pipeline to generate a sales report",
                            "description": "Create a collection `sales` with documents containing `product`, `category`, `amount`, and `date`. Insert a variety of documents. Build an aggregation pipeline that: (1) filters sales from the last month with `$match`, (2) groups by category to sum the amounts with `$group`, (3) sorts by total descending with `$sort`, and (4) limits to the top 5 categories with `$limit`. Then add a `$lookup` stage to join with a `products` collection (e.g., to fetch product names). Run the pipeline and inspect the output. This step teaches you how to use MongoDB's aggregation framework, which is essential for reporting and data transformations that would be complex in SQL.",
                            "whatToSearch": "mongodb aggregation pipeline group lookup example",
                            "resources": []
                        }
                    ],
                    "whatToSearch": "mongodb document database nosql",
                    "resources": [
                        {
                            "title": "MongoDB",
                            "url": "https://www.mongodb.com/docs/manual/introduction/",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "MongoDB",
                            "description": "MongoDB is the most popular document database. It stores data in JSON‑like documents, grouped into collections. Each document can have its own structure—there's no fixed schema. You can embed related data directly (e.g., an order containing an array of line items) or use references (e.g., storing a user ID in an order document). MongoDB supports rich queries, including filters, projections, sorting, and geospatial queries. For complex transformations, you use the aggregation pipeline, which chains stages like `$match`, `$group`, `$lookup` (similar to SQL JOIN), and `$project`. MongoDB is well‑suited for content management, catalogs, real‑time analytics, and applications where the schema evolves quickly. However, you lose ACID transactions across multiple documents (though MongoDB now supports multi‑document transactions) and strict referential integrity. Many backends use both PostgreSQL for transactional data and MongoDB for flexible, high‑volume documents. Understanding MongoDB’s strengths and trade‑offs will help you choose the right database for each part of your system.",
                            "whatToSearch": "mongodb document database overview",
                            "resources": [
                                {
                                    "title": "MongoDB University",
                                    "url": "https://learn.mongodb.com/",
                                    "type": "course"
                                }
                            ]
                        },
                        {
                            "title": "Collections & Documents",
                            "description": "In MongoDB, a collection is analogous to a table in SQL, but with a crucial difference: documents in the same collection can have varying fields. This flexibility lets you iterate quickly—you can add a new field without a migration. When designing documents, you decide whether to embed related data or reference it. Embedding is efficient when you always read the data together and the embedded array doesn’t grow indefinitely (e.g., an order with line items). References are better for data that is updated independently or can grow unbounded (e.g., a user's posts). MongoDB uses BSON (Binary JSON) as its storage format, supporting types like ObjectId, dates, and binary data. Each document must have a unique `_id` field. Good document modeling involves thinking about your application’s access patterns: what data do you read together? What can you afford to duplicate? By mastering these decisions, you'll design schemas that are both performant and maintainable.",
                            "whatToSearch": "mongodb collections documents schema design",
                            "resources": [
                                {
                                    "title": "MongoDB Data Modeling",
                                    "url": "https://www.mongodb.com/docs/manual/core/data-modeling-introduction/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Queries & Indexing",
                            "description": "MongoDB’s query language is rich and expressive. You can filter with operators like `$eq`, `$in`, `$gt`, `$regex`, and `$exists`. Use projection to return only the fields you need. Without indexes, queries may scan every document—a collection scan. Indexes dramatically speed up lookups. Create a single‑field index with `db.collection.createIndex({ field: 1 })`; composite indexes support queries on multiple fields; text indexes enable full‑text search; geospatial indexes support location queries. Use `explain()` to see the query plan and confirm that your index is used. Indexes improve read performance but add overhead to writes (INSERT, UPDATE, DELETE) and consume storage. A common best practice is to index fields used in `WHERE`, `JOIN` (`$lookup`), and `ORDER BY` clauses. Monitoring slow queries (using the `system.profile` collection) helps you identify missing indexes. After learning to query and index, you'll be able to build fast, responsive data access layers in MongoDB.",
                            "whatToSearch": "mongodb queries indexing explain",
                            "resources": [
                                {
                                    "title": "MongoDB Indexes",
                                    "url": "https://www.mongodb.com/docs/manual/indexes/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Aggregation Pipeline",
                            "description": "The aggregation pipeline is MongoDB’s answer to complex data processing. You pass a document through a sequence of stages, each transforming the data. `$match` filters documents; `$group` aggregates values (e.g., summing totals); `$sort` orders results; `$project` reshapes documents; `$lookup` performs a left outer join with another collection. You can also use `$unwind` to flatten arrays, `$bucket` for histogram‑like grouping, and `$facet` to run multiple pipelines in parallel. The pipeline is expressed as an array of stage objects, making it both powerful and composable. Use the aggregation framework for reporting, analytics, and any transformation that would be awkward or inefficient with multiple queries. While learning, start with simple pipelines that filter and group, then gradually add `$lookup` and `$unwind`. Understanding the aggregation pipeline allows you to extract insights from your data efficiently, directly within the database.",
                            "whatToSearch": "mongodb aggregation pipeline stages",
                            "resources": [
                                {
                                    "title": "MongoDB Aggregation",
                                    "url": "https://www.mongodb.com/docs/manual/aggregation/",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Key-Value Stores",
                    "description": "Key‑value stores like Redis are designed for extremely fast read and write access. They store data as a simple key‑value pair, with values that can be strings, hashes, lists, sets, or sorted sets. Redis is the standard choice for caching, session storage, rate limiting, and real‑time features. You'll learn how to set and retrieve data, use TTL, leverage data structures, and implement common patterns like caching and leaderboards.",
                    "preparationIntro": {
                        "intro": "Redis is an in-memory key-value store. You set and get values by key; it supports strings, hashes, lists, and sets. Use it to cache expensive queries, store sessions, or implement rate limiters. It is fast because data lives in memory.",
                        "points": [
                            "Redis: get/set, expiry, hashes, lists.",
                            "Use for: caching, sessions, rate limiting, pub/sub.",
                            "Persistence: Redis can optionally persist to disk."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Install Redis and perform basic key-value operations",
                            "description": "Install Redis (on Linux/macOS use `brew install redis`; on Windows use WSL or Docker). Start the Redis server with `redis-server`. In another terminal, start the CLI with `redis-cli`. Set a string key: `SET user:1 \"Alice\"`. Retrieve it: `GET user:1`. Set a key with expiry: `SET session:123 \"data\" EX 60`. Check the remaining TTL with `TTL session:123`. Delete a key with `DEL user:1`. This gives you the core Redis operations that you'll use for caching and simple state storage.",
                            "whatToSearch": "redis install redis-cli set get expire",
                            "resources": [
                                {
                                    "title": "Redis",
                                    "url": "https://redis.io/docs/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Use Redis hashes to store user profiles",
                            "description": "In `redis-cli`, use a hash to store a user profile: `HSET user:1 name \"Alice\" age 30 email \"alice@example.com\"`. Retrieve a single field: `HGET user:1 name`. Get all fields: `HGETALL user:1`. Increment a field: `HINCRBY user:1 age 1`. Now write a small script in your language of choice (e.g., Node.js using `ioredis` or Python using `redis-py`) that stores a user hash and retrieves it. This teaches you how to model objects in Redis, which is useful for session storage or caching user data.",
                            "whatToSearch": "redis hash hset hgetall example",
                            "resources": []
                        },
                        {
                            "title": "Implement a rate limiter using Redis strings and expiry",
                            "description": "Create a simple rate limiter that allows at most 10 requests per minute per IP. In your script, for a given IP, generate a key like `rate:ip:192.168.1.1`. Use `INCR` to increment the counter, then `EXPIRE` to set a 60‑second TTL. If the counter exceeds 10, return an error (HTTP 429). Test by making many requests in a loop. This pattern is used in production APIs to prevent abuse. Extend it to support sliding windows using sorted sets. This step gives you hands‑on experience with a common real‑world Redis use case.",
                            "whatToSearch": "redis rate limiting incr expire",
                            "resources": []
                        },
                        {
                            "title": "Build a real‑time leaderboard with Redis sorted sets",
                            "description": "Use Redis sorted sets to implement a game leaderboard. Add scores with `ZADD leaderboard 1500 \"Alice\" 2000 \"Bob\" 1800 \"Charlie\"`. Get top players with `ZREVRANGE leaderboard 0 2 WITHSCORES`. Get a player's rank with `ZREVRANK leaderboard \"Bob\"`. Increment a score with `ZINCRBY leaderboard 100 \"Bob\"`. Write a script that periodically updates scores and retrieves the top N. This demonstrates how Redis can power real‑time features that would be slow with a relational database.",
                            "whatToSearch": "redis sorted set leaderboard zadd zrange",
                            "resources": []
                        }
                    ],
                    "whatToSearch": "redis key-value cache backend",
                    "resources": [
                        {
                            "title": "Redis",
                            "url": "https://redis.io/docs/",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Caching",
                            "description": "Caching is one of the most common uses of Redis. You store the result of an expensive operation (like a database query or API call) in Redis with a key and an expiration (TTL). On subsequent requests, you check the cache first—if present, you return it; if not (a cache miss), you perform the expensive operation and store the result. This pattern is called cache‑aside. Choose a TTL that balances freshness and performance; for data that rarely changes, a longer TTL works. Use Redis for caching because it’s fast (data is in memory) and supports expiration. When the underlying data changes, you can delete or update the cache key. Redis also supports caching of full API responses, session data, and computed aggregates. By using caching wisely, you can reduce database load, lower latency, and scale your backend to handle more traffic.",
                            "whatToSearch": "redis caching strategy cache aside ttl",
                            "resources": [
                                {
                                    "title": "Redis Cache",
                                    "url": "https://aws.amazon.com/caching/redis/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Redis Data Structures",
                            "description": "Beyond simple strings, Redis offers powerful data structures. Hashes are ideal for storing objects: each hash can store multiple field‑value pairs, letting you update individual fields without rewriting the whole object. Lists are ordered collections, useful for queues (LPUSH / RPOP). Sets store unique members and support set operations like union and intersection—great for tags or unique visitors. Sorted sets (ZSET) associate a score with each member, enabling leaderboards, range queries, and time‑series data. Each structure has its own set of commands; learning them allows you to pick the right tool for the job. For example, use a hash for user profiles, a list for a job queue, a set for unique email addresses, and a sorted set for ranking. Redis’s data structures are efficient and atomic, making them perfect for real‑time applications.",
                            "whatToSearch": "redis data structures hashes lists sets sorted sets",
                            "resources": [
                                {
                                    "title": "Redis Data Types",
                                    "url": "https://redis.io/docs/data-types/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Sessions & State",
                            "description": "Redis is a natural choice for storing user sessions in a distributed environment. When a user logs in, you generate a session ID and store the session data (user ID, permissions, cart contents) as a hash or string in Redis, with a TTL corresponding to the session timeout. You then send the session ID to the client as a cookie (preferably httpOnly and secure). On subsequent requests, the server retrieves the session from Redis using the session ID. This works across multiple server instances because Redis is shared. Redis is also ideal for temporary state like password‑reset tokens, email verification codes, and rate‑limiting counters. A consistent key naming convention (e.g., `session:<id>`, `reset:<email>`) helps with organization and expiration. By centralizing state in Redis, your backend becomes stateless, simplifying scaling.",
                            "whatToSearch": "redis session storage distributed",
                            "resources": [
                                {
                                    "title": "Redis",
                                    "url": "https://redis.io/docs/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Pub/Sub & Real-Time",
                            "description": "Redis Pub/Sub is a messaging system where publishers send messages to channels, and subscribers receive them. It’s fire‑and‑forget—messages are not stored, and if a subscriber is not connected, the message is lost. Use it for real‑time notifications (e.g., a chat app, broadcasting a cache invalidation event). For more durable messaging, Redis Streams (introduced in Redis 5) provide a persistent, consumer‑group model similar to Kafka. Another real‑time pattern is using sorted sets with scores as timestamps to implement sliding windows for rate limiting. For leaderboards, sorted sets give you instant ranking updates. Redis also supports Lua scripting to run atomic operations. By mastering these patterns, you can add real‑time features to your backend without introducing complex message brokers.",
                            "whatToSearch": "redis pub sub streams leaderboard",
                            "resources": [
                                {
                                    "title": "Redis Pub/Sub",
                                    "url": "https://redis.io/docs/manual/pubsub/",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        // =========================================================================
        // PHASE 2: BUILDING APIS (Steps 6-9)
        // =========================================================================
        {
            "section": 6,
            "title": "API Design",
            "description": "Design and implement REST and GraphQL APIs so clients and services can talk to your backend. You will learn resource design, versioning, and performance patterns.",
            "topics": [
                {
                    "title": "REST",
                    "description": "REST (Representational State Transfer) is the dominant architectural style for web APIs. It relies on HTTP methods and status codes to define operations, uses URLs to identify resources, and favors stateless communication. By following REST conventions, you make your APIs predictable, self‑describing, and easy for clients to consume. This topic covers the core principles: resource naming, proper use of HTTP methods, status codes, versioning, and pagination. By the end, you'll be able to design and document RESTful APIs that scale and evolve cleanly.",
                    "preparationIntro": {
                        "intro": "REST uses HTTP methods and status codes consistently. GET reads, POST creates, PUT/PATCH updates, DELETE removes. URLs represent resources (e.g. /users, /users/1). Responses use status codes (200, 201, 400, 404, 500) so clients can handle success and errors.",
                        "points": [
                            "Methods: GET (read), POST (create), PUT/PATCH (update), DELETE (remove).",
                            "Status codes: 200 OK, 201 Created, 400 Bad Request, 404 Not Found, 500 Server Error.",
                            "Stateless: each request has everything the server needs; no server-side session required."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Design a REST API for a task manager on paper",
                            "description": "Open a blank document or whiteboard. Define a resource `tasks`. List all the endpoints you would need: `GET /tasks` to list tasks, `POST /tasks` to create a new task, `GET /tasks/{id}` to retrieve one task, `PUT /tasks/{id}` to update it, `DELETE /tasks/{id}` to delete it. For each endpoint, specify the HTTP method, expected request body (if any), and possible status codes (e.g., 200 OK, 201 Created, 400 Bad Request, 404 Not Found). Add query parameters for filtering and pagination, e.g., `GET /tasks?status=completed&limit=10&offset=20`. Also design a related resource, e.g., `GET /tasks/{id}/comments` to retrieve comments for a task. This exercise gives you a concrete mental model of resource‑oriented design.",
                            "whatToSearch": "rest api design example tasks",
                            "resources": []
                        },
                        {
                            "title": "Implement a simple REST API in your chosen framework",
                            "description": "Using the language and framework you've been practicing (e.g., Express for Node, Flask for Python, Spring Boot for Java), implement the task manager API from the previous step. Write route handlers that return appropriate status codes and JSON responses. For now, store tasks in memory (e.g., an array or list). Test your API using Postman or `curl`. For `POST /tasks`, send a JSON body like `{\"title\": \"Buy milk\"}` and return the created task with status 201. For `GET /tasks/{id}`, return 404 if the task doesn't exist. This hands‑on step bridges the gap between design and implementation.",
                            "whatToSearch": "express rest api tutorial",
                            "resources": []
                        }
                    ],
                    "whatToSearch": "rest api design http methods status codes",
                    "resources": [
                        {
                            "title": "REST",
                            "url": "https://restfulapi.net/",
                            "type": "article"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "What is REST",
                            "description": "REST (Representational State Transfer) is an architectural style for designing networked applications. It leverages HTTP as the underlying protocol: resources (e.g., users, orders) are identified by URLs, and operations are performed using standard HTTP methods (GET, POST, PUT, PATCH, DELETE). The server responds with status codes (200, 404, 500) and a representation of the resource (usually JSON). A key principle is statelessness: each request from the client must contain all the information the server needs to process it; no session state is stored on the server between requests. This makes RESTful services easy to scale and cache. While REST isn't a strict standard, following these conventions produces APIs that are predictable and interoperable. Understanding REST helps you design APIs that frontend developers and other services can consume without friction.",
                            "whatToSearch": "what is rest api architectural style",
                            "resources": [
                                {
                                    "title": "REST",
                                    "url": "https://restfulapi.net/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Methods & Status Codes",
                            "description": "HTTP methods define the intended action. `GET` retrieves a resource and should be idempotent and safe (no side effects). `POST` creates a new resource; it is not idempotent. `PUT` replaces an entire resource; it is idempotent. `PATCH` applies partial updates; it is not necessarily idempotent. `DELETE` removes a resource; it is idempotent. Status codes tell the client the outcome. 2xx success: `200 OK` for successful GET/PUT/PATCH/DELETE, `201 Created` for successful POST, `204 No Content` when there is no response body. 4xx client errors: `400 Bad Request` for malformed input, `401 Unauthorized` when authentication is missing, `403 Forbidden` for insufficient permissions, `404 Not Found` when a resource doesn't exist. 5xx server errors: `500 Internal Server Error` for unexpected failures. Using the right method and status code makes your API self‑documenting and enables clients to handle errors correctly.",
                            "whatToSearch": "http methods status codes rest api",
                            "resources": [
                                {
                                    "title": "Status Codes",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Status",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Resource Naming",
                            "description": "Resource naming is about making URLs intuitive and consistent. Use nouns, not verbs: `/users` instead of `/getUsers`. Use plural nouns for collections: `/tasks` and `/tasks/123`. For nested resources, reflect the hierarchy: `/users/456/tasks` for tasks belonging to a user. Avoid camelCase or underscores in paths; use kebab‑case if needed (e.g., `/project-milestones`). Use query parameters for filtering, sorting, and pagination: `/tasks?status=active&sort=dueDate`. This keeps the URL structure clean and the API self‑descriptive. Good naming reduces the need for extensive documentation and makes your API feel familiar to any developer who has worked with REST before.",
                            "whatToSearch": "rest resource naming best practices",
                            "resources": [
                                {
                                    "title": "Naming",
                                    "url": "https://restfulapi.net/resource-naming/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Versioning & Pagination",
                            "description": "APIs evolve, and versioning allows you to introduce breaking changes without disrupting existing clients. Common approaches: URL path (`/v1/users`), query parameter (`?version=1`), or custom header (`Accept-version: v1`). URL path is the most visible and straightforward. Pagination prevents large responses that could overwhelm clients and servers. Two common methods: offset‑based (`limit` and `offset`) which is simple but can be inefficient for large offsets; and cursor‑based (`after` and `before`) which is more performant for infinite scrolling. Include metadata in the response: `{ \"data\": [...], \"next_cursor\": \"...\", \"total\": 100 }` or use `Link` headers. Plan versioning and pagination early—they are much harder to add later.",
                            "whatToSearch": "rest api versioning pagination cursor",
                            "resources": [
                                {
                                    "title": "Versioning",
                                    "url": "https://restfulapi.net/versioning/",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "GraphQL",
                    "description": "GraphQL is a query language and runtime for APIs that gives clients the power to ask for exactly what they need, nothing more, nothing less. Instead of multiple endpoints, you expose a single endpoint where clients send queries that specify the shape of the response. This eliminates over‑fetching and under‑fetching. You'll learn to define a schema, write resolvers, handle relationships, and optimize performance. GraphQL is especially useful for complex UIs and mobile applications where bandwidth and round trips matter.",
                    "preparationIntro": {
                        "intro": "GraphQL has a single endpoint; clients send a query or mutation with the shape of the response they want. The server resolves each field (often against a DB or services). No over-fetching; the client controls the response. You need a schema and resolvers.",
                        "points": [
                            "Schema: types, Query, Mutation (and Subscription for real-time).",
                            "Queries: read data; mutations: change data.",
                            "Resolvers: backend logic for each field."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Explore a public GraphQL API in a playground",
                            "description": "Go to the SpaceX GraphQL API playground (e.g., https://spacex-api.vercel.app/ or another public one). Write a query that fetches a list of launches and returns only the mission name and launch date. Run it. Then add a nested field (e.g., the rocket name) and observe how the response changes. Compare with what a REST endpoint would return. This gives you a feel for GraphQL's flexibility and how clients can shape responses.",
                            "whatToSearch": "graphql public api playground spacex",
                            "resources": []
                        },
                        {
                            "title": "Set up a GraphQL server and implement a simple query",
                            "description": "Using your language and framework (e.g., Apollo Server with Node.js, Graphene with Python, or graphql‑java), create a new project. Define a `User` type with fields `id`, `name`, `email`. Define a `Query` type with a field `user(id: ID!)` that returns a user. Implement the resolver to return a mock user. Run the server and test the query `{ user(id: \"1\") { name email } }` in the GraphQL playground. Observe that the resolver only runs for the fields requested. This step gives you the core GraphQL workflow: schema → resolvers → execution.",
                            "whatToSearch": "apollo server graphql tutorial",
                            "resources": []
                        }
                    ],
                    "whatToSearch": "graphql api schema queries mutations",
                    "resources": [
                        {
                            "title": "GraphQL",
                            "url": "https://graphql.org/learn/",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "What is GraphQL",
                            "description": "GraphQL is a query language for APIs that gives clients the power to ask for exactly what they need. Instead of multiple REST endpoints, you expose a single endpoint (usually `/graphql`). The client sends a query that describes the shape of the response; the server returns a JSON object matching that shape. This solves two common problems with REST: over‑fetching (getting more data than needed) and under‑fetching (needing multiple requests to get related data). The schema acts as a contract between client and server, defining types, fields, and operations. Strong typing enables powerful tooling like autocomplete and validation. GraphQL is a good fit for complex frontends, mobile apps, and any scenario where client data requirements vary significantly.",
                            "whatToSearch": "what is graphql query language",
                            "resources": [
                                {
                                    "title": "GraphQL",
                                    "url": "https://graphql.org/learn/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Schema & Types",
                            "description": "The GraphQL schema defines the shape of your API. It is written in the Schema Definition Language (SDL) and consists of types. Every GraphQL service has a `Query` type (for reads) and may have a `Mutation` type (for writes) and a `Subscription` type (for real‑time). Object types represent domain objects (e.g., `User` with fields `id`, `name`, `email`). Fields can have arguments (e.g., `user(id: ID!)`). Scalar types include `String`, `Int`, `Float`, `Boolean`, and `ID`. You can also define enums, interfaces, and unions. The schema is the source of truth—it documents all possible operations. By designing a schema first, you align frontend and backend on a common contract before implementing resolvers.",
                            "whatToSearch": "graphql schema types definition",
                            "resources": [
                                {
                                    "title": "Schema",
                                    "url": "https://graphql.org/learn/schema/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Queries & Mutations",
                            "description": "Queries are used to fetch data. They resemble the structure of the response: `{ user(id: \"1\") { name } }`. You can alias fields, use variables, and fragment common fields. Mutations are for modifying data; they also return a result, often the updated resource. The naming convention is to use verbs for mutations, e.g., `createUser`, `updateUser`. Resolvers are functions that resolve each field. For a query like `user(id: 1) { name }`, the resolver for `user` runs, fetches the user from the database, and then the resolver for `name` returns the name from that object. Resolvers can be asynchronous and can call other services. Understanding the resolver execution model helps you avoid performance pitfalls, such as the N+1 problem.",
                            "whatToSearch": "graphql queries mutations resolvers",
                            "resources": [
                                {
                                    "title": "Queries",
                                    "url": "https://graphql.org/learn/queries/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Performance & N+1",
                            "description": "A common performance problem in GraphQL is the N+1 query issue. When you query a list of objects and each object requires a separate resolver call to fetch related data, you might end up with one query for the list and one query per item—N+1 queries. The solution is batching: collect all the IDs needed and run a single batched query. DataLoader is a popular utility that batches requests and caches results within a request context. Another consideration is query complexity: malicious or poorly written queries can overload the server. You can limit depth, query size, and use persisted queries or allowlists. Good practices include using DataLoader, adding query complexity analysis, and monitoring resolver timings. Understanding these patterns ensures your GraphQL API remains fast and scalable.",
                            "whatToSearch": "graphql n+1 dataloader batching",
                            "resources": [
                                {
                                    "title": "DataLoader",
                                    "url": "https://github.com/graphql/dataloader",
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
            "title": "Authentication & Security",
            "description": "Secure your APIs with authentication, authorization, and best practices. You will implement login flows, RBAC, rate limiting, and secrets management.",
            "topics": [
                {
                    "title": "Authentication",
                    "description": "Authentication answers 'who are you?'—usually with username/password, tokens, or OAuth. Your backend must verify identity securely and then issue a session or token so subsequent requests are trusted. Learn the main patterns used in production.",
                    "preparationIntro": {
                        "intro": "Users prove identity (e.g. login); the server issues a session (cookie) or a token (JWT). JWTs are stateless and work well for APIs; sessions are stored on the server. OAuth is for 'login with Google' style delegation.",
                        "points": [
                            "JWT: stateless tokens; sign and verify; store in header or cookie.",
                            "OAuth 2.0: delegated auth (e.g. login with Google).",
                            "Sessions: server-side store; cookie holds session ID."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Implement a simple JWT login",
                            "description": "Create a new endpoint `POST /login` in your backend. Accept a JSON body with `username` and `password`. For simplicity, hardcode a valid user (e.g., `{ username: 'admin', password: 'secret' }`). If credentials match, generate a JWT using a library like `jsonwebtoken` (Node) or `PyJWT` (Python). The token should contain a payload like `{ userId: 1, exp: Date.now() + 3600 }` and sign it with a strong secret (store the secret in an environment variable). Return the token in the response body. Next, create a protected endpoint `GET /profile`. In its middleware, extract the token from the `Authorization` header (expected format: `Bearer <token>`). Verify the token signature and decode it; if valid, attach the user object to the request (e.g., `req.user = decoded`) and proceed. If the token is missing or invalid, return 401. Test by sending a POST to `/login`, copying the token, and using it in the Authorization header of a GET to `/profile`. This exercise gives you hands‑on experience with stateless token‑based authentication, widely used in modern APIs.",
                            "whatToSearch": "JWT login implementation backend",
                            "resources": [
                                {
                                    "title": "JWT",
                                    "url": "https://jwt.io/introduction",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Set up OAuth login with a provider",
                            "description": "Choose a provider like Google or GitHub and create an OAuth application to obtain a client ID and secret. Install an OAuth library such as Passport.js (Node) or OAuthlib (Python). Configure the strategy with your client credentials and a redirect URI (e.g., `http://localhost:3000/auth/callback`). Create two routes: one to redirect the user to the provider's authorization page (e.g., `GET /auth/google`), and a callback route that the provider will call after user approval. In the callback, exchange the authorization code for an access token (and possibly a refresh token). Use the access token to fetch the user's profile from the provider's API. Then create a local session or generate a JWT to authenticate future requests. Redirect the user to your frontend. Test by clicking the login button and completing the OAuth flow. This step teaches you the OAuth 2.0 authorization code flow, essential for social logins and delegated access.",
                            "whatToSearch": "oauth2 login with google example",
                            "resources": []
                        },
                        {
                            "title": "Implement session‑based authentication with cookies",
                            "description": "Set up a session store; for development you can use an in‑memory store, but for production use Redis or a database. Install a session middleware (e.g., `express-session` for Node, `Flask‑Session` for Python) and configure it with a secret key, cookie options (`httpOnly`, `secure` in production), and the session store. In your login endpoint, after verifying credentials, store the user ID in the session object: `req.session.userId = 1`. The middleware will automatically set a cookie with the session ID. Create a middleware that reads the session (via `req.session.userId`), fetches the user from the database, and attaches it to `req.user`. Use this middleware on protected routes. Add a logout endpoint that calls `req.session.destroy()` to remove the session. Test by logging in, accessing a protected route (the session should persist), and then logging out. This exercise gives you practical experience with stateful, server‑side session management, ideal for web apps needing fine‑grained session control.",
                            "whatToSearch": "session based authentication express redis",
                            "resources": []
                        }
                    ],
                    "whatToSearch": "Backend authentication JWT OAuth session",
                    "resources": [
                        {
                            "title": "Auth",
                            "url": "https://auth0.com/intro-to-iam/what-is-authentication/",
                            "type": "article"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "JWT",
                            "description": "JSON Web Tokens (JWT) are a compact, URL‑safe way to represent claims between parties. A typical JWT contains a header (algorithm), a payload (e.g., user ID, role, expiry), and a signature. After a successful login, the server issues a signed JWT; the client stores it (often in memory or a cookie) and sends it with every request, usually in the `Authorization: Bearer <token>` header. The server verifies the signature—if valid, it trusts the claims. JWTs are stateless, so they scale easily and are ideal for APIs and microservices. However, you cannot revoke a JWT before its expiry without maintaining a blocklist. To mitigate this, use short‑lived tokens (e.g., 15 minutes) combined with a refresh token. Never put secrets in the payload; the payload is base64‑encoded, not encrypted, so anyone can read it. Always use a well‑audited library (e.g., `jsonwebtoken` in Node, `PyJWT` in Python) to sign and verify, and keep the signing key secure. After this, you'll be able to implement stateless authentication for your APIs.",
                            "whatToSearch": "jwt json web token authentication",
                            "resources": [
                                {
                                    "title": "JWT",
                                    "url": "https://jwt.io/introduction",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "OAuth 2.0",
                            "description": "OAuth 2.0 is an authorization framework that lets users grant third‑party applications access to their resources without sharing passwords. The most common flow for backend developers is the authorization code flow: the client redirects the user to the authorization server (e.g., Google, GitHub), the user approves, and the server returns an authorization code. Your backend exchanges that code (plus a client secret) for an access token (and optionally a refresh token). You then use the access token to call the provider’s API on behalf of the user. OAuth is complex—you must manage redirect URIs, state parameters to prevent CSRF, and token storage. Use established libraries (e.g., Passport.js for Node, OAuthlib for Python) rather than building from scratch. For login, you'll often combine OAuth with JWT or session auth to create a local session after the OAuth flow. Understanding OAuth is essential for modern apps that offer \"Login with Google\" or need to access external APIs.",
                            "whatToSearch": "oauth 2.0 authorization code flow backend",
                            "resources": [
                                {
                                    "title": "OAuth",
                                    "url": "https://oauth.net/2/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Session Auth",
                            "description": "Session‑based authentication stores the user's identity on the server. When a user logs in, the server creates a session record (often in memory, a database, or Redis) and sends a session ID to the client as a cookie. The browser automatically includes the cookie with each subsequent request, and the server looks up the session. This approach makes revocation trivial—you can delete the session record to log a user out immediately. However, it requires a shared session store if you run multiple server instances, which adds complexity. In contrast, JWTs are stateless but harder to revoke. For web applications where you need strict control over sessions (e.g., logout everywhere, concurrent session limits), sessions are a solid choice. Ensure your session cookies are `HttpOnly` (inaccessible to JavaScript) and `Secure` (sent only over HTTPS). Use a robust storage like Redis for performance and persistence. After learning session auth, you'll be able to build traditional web apps or APIs where the client is a browser and you need fine‑grained session management.",
                            "whatToSearch": "session based authentication cookies backend",
                            "resources": [
                                {
                                    "title": "Sessions",
                                    "url": "https://supertokens.com/blog/cookies-vs-localstorage-for-sessions",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Authorization & Access Control",
                    "description": "Authorization answers 'what can you do?'—roles, permissions, and policies that limit access to resources. After authentication, every request should be checked against these rules so users only access what they are allowed to.",
                    "preparationIntro": {
                        "intro": "Once you know who the user is, you need to decide what they can access. RBAC uses roles (admin, user); ABAC uses attributes (department, resource owner). Scopes and permissions define fine-grained access for APIs.",
                        "points": [
                            "RBAC: roles (e.g. admin, user) with permissions.",
                            "ABAC: rules based on attributes (user, resource, context).",
                            "Scopes: OAuth/permission strings (e.g. read:users)."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Read authorization concepts",
                            "description": "Understand RBAC vs ABAC and when to use each. See how middleware or decorators enforce 'user must have role X' or 'user can only access own resources'.",
                            "whatToSearch": "RBAC ABAC authorization backend",
                            "resources": [
                                {
                                    "title": "Authz Guide",
                                    "url": "https://auth0.com/intro-to-iam/what-is-authorization/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Implement a role-based middleware",
                            "description": "In your existing API project, add a middleware that checks the user's role. Assume you have an authentication middleware that attaches `req.user` with a `role` property (e.g., 'admin', 'user'). Write a function `requireRole(role)` that returns a middleware. Inside, it checks `req.user.role === role`; if not, responds with 403. Use it on two endpoints: one for admins only (e.g., `DELETE /users/:id`) and one for any authenticated user (e.g., `GET /profile`). Test by logging in as a regular user and as an admin. The admin should be able to delete a user; the regular user should receive a 403. This gives you hands‑on experience with RBAC in code.",
                            "whatToSearch": "express role based middleware example",
                            "resources": []
                        },
                        {
                            "title": "Add resource‑level permissions (ABAC)",
                            "description": "Extend the previous example to allow users to edit only their own posts. Add a `userId` field to the `posts` table (or collection). In the update endpoint for a post (e.g., `PATCH /posts/:id`), load the post from the database. Compare `req.user.id` (from authentication) with `post.userId`. If they don't match, return 403. This implements a simple attribute‑based rule. For more complex scenarios, consider using a policy engine like Open Policy Agent (OPA) or Casbin, but start with this manual check to understand the concept. Test by creating two users, having one create a post, and then attempting to update it with the other user's token. This step shows how ABAC can enforce fine‑grained access beyond simple roles.",
                            "whatToSearch": "abac resource based access control",
                            "resources": []
                        }
                    ],
                    "whatToSearch": "Authorization RBAC permissions backend",
                    "resources": [
                        {
                            "title": "Authz Guide",
                            "url": "https://auth0.com/intro-to-iam/what-is-authorization/",
                            "type": "article"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "RBAC",
                            "description": "Role‑Based Access Control (RBAC) is the most common authorization model. You define roles (e.g., admin, editor, viewer) and assign permissions to those roles. Users are then assigned one or more roles. In your backend, after authentication, you load the user's roles (from the database or JWT) and check them before allowing access to an endpoint or resource. For example, a `DELETE /users/:id` endpoint might require the `admin` role. RBAC is simple to implement and understand, and it works well for many applications where roles map neatly to user categories. Common implementation patterns include middleware that checks a `roles` array on the request object, or decorators that guard controllers. A pitfall is making roles too coarse (e.g., only admin/user) when you need finer control. When that happens, you may augment RBAC with permissions or move to ABAC. After learning RBAC, you'll be able to secure your API endpoints based on user roles, which is the first step in protecting sensitive operations.",
                            "whatToSearch": "rbac role-based access control backend",
                            "resources": [
                                {
                                    "title": "RBAC",
                                    "url": "https://auth0.com/glossary/role-based-access-control/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "ABAC",
                            "description": "Attribute‑Based Access Control (ABAC) uses attributes of the user, resource, and environment to make access decisions. Policies can be complex: \"allow if user.department equals resource.department and time is between 9am and 5pm.\" ABAC is flexible and can express fine‑grained rules that RBAC cannot, such as a user editing only their own posts (user.id == post.authorId). However, it's harder to implement, audit, and reason about. In practice, many systems combine RBAC (coarse roles) with ABAC for resource‑level rules. You might enforce that only admin can delete any user, but any user can delete only their own comments. You can implement ABAC with custom middleware that compares user attributes to resource attributes loaded from the database, or use a policy engine like Open Policy Agent (OPA). Understanding ABAC helps you design systems where access rules go beyond simple roles, and you can choose the right approach for your use case.",
                            "whatToSearch": "abac attribute-based access control",
                            "resources": [
                                {
                                    "title": "ABAC",
                                    "url": "https://auth0.com/glossary/attribute-based-access-control/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Scopes & Permissions",
                            "description": "Scopes and permissions are fine‑grained strings that represent the ability to perform an action on a resource. For example, `read:users`, `write:orders`. In OAuth 2.0, scopes are requested by the client during authorization and included in the access token. Your backend then checks the token's scopes before allowing the request. For internal APIs, you might assign a list of permissions to each user (e.g., stored in the database or JWT) and check them per endpoint. This is more granular than roles alone. You can define a permission for each API operation (e.g., `user:update`, `user:delete`) and then assign sets of permissions to roles. Tools like Casbin or Oso can help manage permissions. A common mistake is creating too many permissions, leading to complexity; start with a small set and expand only when needed. After mastering scopes and permissions, you'll be able to design APIs that support granular access control, essential for multi‑tenant applications and public APIs.",
                            "whatToSearch": "oauth scopes permissions api",
                            "resources": [
                                {
                                    "title": "Scopes",
                                    "url": "https://oauth.net/2/scope/",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Security Best Practices",
                    "description": "Backend security includes input validation, sanitization (to prevent injection), rate limiting (to prevent abuse), and following OWASP guidelines. Defend against SQL injection, XSS in API responses, and excessive traffic.",
                    "preparationIntro": {
                        "intro": "Never trust client input. Validate and sanitize all inputs; use parameterized queries to prevent SQL injection. Rate limit endpoints to prevent abuse and DDoS. Follow OWASP Top 10 and API Security guidelines.",
                        "points": [
                            "Rate limiting: cap requests per IP or user (e.g. 100/min).",
                            "Sanitization: parameterized queries, escape output, validate types.",
                            "HTTPS, secure cookies, and least-privilege access."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Skim OWASP API Security",
                            "description": "Read the OWASP API Security Top 10. Focus on injection, broken auth, and rate limiting. Apply the checklist to a small API you build.",
                            "whatToSearch": "OWASP API security best practices",
                            "resources": [
                                {
                                    "title": "OWASP API",
                                    "url": "https://owasp.org/www-project-api-security/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Add rate limiting to an endpoint",
                            "description": "Use a rate limiting middleware (e.g., `express-rate-limit` for Node, `flask-limiter` for Python) to cap requests per IP. Configure it to allow 100 requests per minute on all routes. For a login endpoint, set a stricter limit (e.g., 5 attempts per minute). When the limit is exceeded, return 429 with a `Retry-After` header. Write a simple script that loops and sends many requests to test the behavior. Observe how the server responds after hitting the limit. This exercise demonstrates how rate limiting protects against brute‑force attacks and denial‑of‑service.",
                            "whatToSearch": "Rate limiting backend API implementation",
                            "resources": [
                                {
                                    "title": "Rate Limiting",
                                    "url": "https://www.cloudflare.com/learning/bots/what-is-rate-limiting/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Secure secrets and enable HTTPS",
                            "description": "Identify all secrets in your codebase: database password, JWT secret, API keys. Move them to environment variables. Create a `.env` file (add it to `.gitignore`) and use a library like `dotenv` to load them at runtime. In production, use a secrets manager (e.g., AWS Secrets Manager, Vault). Next, obtain a free TLS certificate from Let's Encrypt (or use a hosting platform that provides HTTPS automatically). Configure your server (or proxy) to listen on port 443 and redirect HTTP to HTTPS. Test by accessing your API over `https://` and verifying the padlock in the browser. Also, if you use session cookies, set the `Secure` flag so they are only sent over HTTPS. This step ensures that your secrets are not exposed and that traffic is encrypted, protecting against eavesdropping.",
                            "whatToSearch": "environment variables secrets management https",
                            "resources": []
                        }
                    ],
                    "whatToSearch": "Backend security OWASP rate limiting",
                    "resources": [
                        {
                            "title": "OWASP API",
                            "url": "https://owasp.org/www-project-api-security/",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Rate Limiting",
                            "description": "Rate limiting protects your backend from abuse, brute‑force attacks, and unintentional traffic spikes. You set a cap on the number of requests a client (identified by IP, user ID, or API key) can make within a time window—for example, 100 requests per minute. When the limit is exceeded, the server responds with status 429 (Too Many Requests) and a `Retry-After` header. Rate limiting can be implemented at the application level (e.g., with a middleware that uses Redis to store counters) or at the reverse proxy level (e.g., Nginx, Cloudflare). Common strategies include fixed window (reset every minute), sliding window (more accurate), and token bucket (allows bursts). For critical endpoints like login, you might apply stricter limits (e.g., 5 attempts per minute). After implementing rate limiting, you'll reduce the risk of denial‑of‑service and resource exhaustion.",
                            "whatToSearch": "rate limiting api backend implementation",
                            "resources": [
                                {
                                    "title": "Rate Limiting",
                                    "url": "https://www.cloudflare.com/learning/bots/what-is-rate-limiting/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Sanitization",
                            "description": "Input validation and sanitization are your first line of defense against injection attacks. Never trust data from the client. Validate types, formats, and ranges—for example, ensure an email field contains a valid email address. Use parameterized queries (or an ORM) to prevent SQL injection; never concatenate user input into SQL strings. When outputting data, escape it appropriately to prevent XSS (if your API returns HTML). Use allowlists (e.g., only allow specific characters or values) rather than blocklists. Apply validation at the boundary—as soon as data enters your system. Tools like JSON Schema, Joi, or Pydantic can help. A common mistake is validating only in the frontend; always re‑validate on the backend. After mastering sanitization, your backend will be resilient against injection attacks, a top OWASP vulnerability.",
                            "whatToSearch": "input validation sanitization sql injection prevention",
                            "resources": [
                                {
                                    "title": "Validation",
                                    "url": "https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Secrets & HTTPS",
                            "description": "Never hard‑code secrets (database passwords, API keys, JWT secrets) in your source code. Use environment variables (e.g., via `.env` files for development) and, in production, use a secrets manager (e.g., AWS Secrets Manager, HashiCorp Vault). Always serve your API over HTTPS to encrypt traffic in transit; get a free TLS certificate from Let’s Encrypt. For session cookies, set the `Secure` flag (only sent over HTTPS), `HttpOnly` (inaccessible to JavaScript), and `SameSite` (to mitigate CSRF). Use strong, unique secrets for JWT signing and session storage. Regularly rotate secrets and audit who has access. After learning these practices, you'll be able to deploy backends safely and avoid the common pitfalls of exposed secrets and insecure communication.",
                            "whatToSearch": "secrets management https tls backend",
                            "resources": [
                                {
                                    "title": "Secrets",
                                    "url": "https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            "section": 8,
            "title": "Testing & Quality",
            "description": "Testing is how you ensure your backend works correctly and stays reliable as you add features. The test pyramid guides you to write many fast unit tests, fewer integration tests that verify components together, and a small number of end‑to‑end (E2E) tests that simulate real user flows. This topic introduces the tools and practices for each level—unit testing with frameworks like Jest or pytest, integration tests with real databases, and E2E tests with Supertest or Postman. By the end, you'll be able to build a test suite that gives you confidence to deploy.",
            "topics": [
                {
                    "title": "Testing Strategies",
                    "description": "Tests catch bugs before production and give you confidence when refactoring. Unit tests cover individual functions; integration tests cover DB and API interactions. Learn the test pyramid and how to write maintainable backend tests.",
                    "preparationIntro": {
                        "intro": "The test pyramid suggests many unit tests (fast, isolated) and fewer integration tests (slower, hit DB or HTTP). Unit tests mock dependencies; integration tests use a real DB or test server. Aim for good coverage on critical paths.",
                        "points": [
                            "Unit tests: test one function or class; mock DB and external calls.",
                            "Integration tests: test API endpoints or DB layer with a test DB.",
                            "Use the framework for your language (Jest, pytest, JUnit, etc.)."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Write a unit test for a business logic function",
                            "description": "Identify a pure function in your backend that doesn’t depend on external services—for example, a function that calculates the total price of an order given an array of items. If your project doesn’t have such a function, create a simple utility file (e.g., `utils.js` or `helpers.py`) with a function `calculateTotal(items)`. Install your language’s testing framework: for Node.js, run `npm install --save-dev jest`; for Python, `pip install pytest`; for Java, use JUnit. Create a test file (e.g., `utils.test.js`). Write a test that imports the function, calls it with a known array of items (like `[{ price: 10, quantity: 2 }, { price: 5, quantity: 1 }]`), and asserts the result equals `25`. Run the test and confirm it passes. Then deliberately break the function (e.g., change the calculation) and rerun to see the test fail. This exercise gives you hands‑on experience with the fastest, most isolated kind of test, which forms the base of the test pyramid.",
                            "whatToSearch": "unit test example backend jest pytest",
                            "resources": []
                        },
                        {
                            "title": "Write an integration test that hits a real database",
                            "description": "Set up a separate test database (e.g., `yourdb_test`). In your test framework, use a `beforeEach` hook to clear the database or start a transaction, and an `afterEach` hook to roll back. Write a test that inserts a user using your repository or ORM (e.g., `User.create({ name: 'Alice', email: 'alice@example.com' })`). Then query the database to retrieve the user and assert that it exists with the correct data. Alternatively, you can test the database connection directly by running a raw query and checking the result. Use the same database client your application uses but point it to the test database. Run the test and verify it passes. This step teaches you to validate your data layer independently, catching issues like incorrect SQL, missing constraints, or migration errors before they affect production.",
                            "whatToSearch": "integration test database backend example",
                            "resources": []
                        },
                        {
                            "title": "Write an API test that sends an HTTP request and validates the response",
                            "description": "Start your backend in a test environment (use a test database and configuration). Install a library like Supertest (Node) or use your framework’s test client (e.g., Flask’s `test_client`, Django’s `APIClient`). Write a test that sends a POST request to your user creation endpoint with a valid JSON payload. Assert that the response status code is 201 (Created) and that the response body contains the expected fields (e.g., `id`, `name`). Optionally, query the test database to confirm the record was actually created. Then write a test for a GET endpoint, asserting the response shape. Run the test suite and watch it pass. This test verifies the full request flow through the HTTP router, middleware, business logic, and database, giving you confidence that your API works end‑to‑end.",
                            "whatToSearch": "api test supertest python requests",
                            "resources": []
                        }
                    ],
                    "whatToSearch": "backend testing unit integration test pyramid",
                    "resources": [
                        {
                            "title": "Testing",
                            "url": "https://martinfowler.com/articles/practical-test-pyramid.html",
                            "type": "article"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Unit Tests",
                            "description": "Unit tests focus on the smallest pieces of your application—a single function, a class method—in complete isolation. You mock or stub any external dependencies (like a database or an HTTP client) so the test only runs the code under test. Unit tests are fast (milliseconds), cheap to write, and pinpoint exactly where a failure occurs. Write them for your business logic, validation rules, and any transformation logic. For example, you might test a function that calculates the total of a shopping cart: you pass in a list of items, call the function, and assert that the total is correct. Use your language's testing framework (Jest, pytest, JUnit) and run them on every commit. A good unit test avoids testing implementation details—it tests behavior. High coverage on core logic reduces regressions and makes refactoring safe. After mastering unit tests, you'll be able to verify your logic without spinning up a database or network.",
                            "whatToSearch": "unit testing backend mock dependencies",
                            "resources": [
                                {
                                    "title": "Unit",
                                    "url": "https://www.atlassian.com/continuous-delivery/software-testing/types-of-software-testing",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Integration Tests",
                            "description": "Integration tests verify that multiple components work together correctly—for example, your API endpoint, service layer, and database. Unlike unit tests, they use real dependencies: a test database, a real HTTP client, and often a test server. You send a request to an endpoint, and then assert on the response and possibly the state of the database. Integration tests are slower than unit tests but catch issues that unit tests miss, such as incorrect SQL, missing migrations, or misconfigured middleware. Run them in a separate test database that you can reset between tests (e.g., using transactions or a fresh schema). A common pattern is to spin up a test server (in‑process) that connects to a test database. Integration tests are crucial for any backend that talks to a database or external service. After writing integration tests, you'll have confidence that your API works as a whole, not just in isolation.",
                            "whatToSearch": "integration testing api database backend",
                            "resources": [
                                {
                                    "title": "Integration",
                                    "url": "https://www.guru99.com/integration-testing.html",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "E2E / API Tests",
                            "description": "End‑to‑end (E2E) or API tests simulate real client interactions. They send actual HTTP requests to your running application (often in a test environment) and assert on status codes, headers, and response bodies. They test the full request flow through middleware, handlers, business logic, and database. While integration tests often call handlers in‑process, E2E tests hit the network stack, making them closer to what a real client experiences. Use tools like Supertest (Node), `requests` with a test client (Python), or Postman/Newman (collections + CLI). Keep your E2E suite small and focused on critical user journeys (e.g., login → create resource → retrieve resource). They are slower and can be flaky, so you don't want to test every edge case here. Use them to validate that the system works together and to catch configuration errors. After adding E2E tests, you'll have a safety net that ensures your application works end‑to‑end before every deploy.",
                            "whatToSearch": "e2e api testing supertest postman",
                            "resources": [
                                {
                                    "title": "API Testing",
                                    "url": "https://www.postman.com/api-platform/api-testing/",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            "section": 9,
            "title": "Caching & Queues",
            "description": "Speed up responses with caching and offload work with message queues. You will use HTTP caching, Redis, and async patterns so your API scales.",
            "topics": [
                {
                    "title": "Caching Strategies",
                    "description": "Caching improves latency and reduces load on the database. Use HTTP cache headers for client and CDN caching, and Redis or Memcached for server-side caching of queries or computed results. Choose what to cache and when to invalidate.",
                    "preparationIntro": {
                        "intro": "Cache where it helps most: frequently read, rarely changed data. Client and CDN use Cache-Control headers; your backend can cache in memory or Redis. Invalidate or set TTL so users do not see stale data.",
                        "points": [
                            "Client/CDN: Cache-Control, ETag, conditional requests.",
                            "Server: Redis or Memcached for query results or sessions.",
                            "Invalidation: TTL, or invalidate on write."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Read Cache-Control headers and implement ETag for an API endpoint",
                            "description": "Start by reading the MDN documentation on Cache-Control and ETag. Then, in your backend, pick an endpoint that returns semi‑static data (e.g., a list of products or categories). Add a middleware that computes an ETag based on the response body (e.g., using a hash like `etag = sha256(JSON.stringify(responseBody))`). Set the `ETag` header in the response. Also add `Cache-Control: public, max-age=60` to allow caching for 60 seconds. Then, implement conditional request handling: if the incoming request includes an `If-None-Match` header with the same ETag, return a 304 Not Modified without the body. Test with `curl` by sending a first request to see the ETag, then a second request with `-H 'If-None-Match: <etag>'` to confirm you get a 304. This exercise teaches you how to reduce bandwidth and server load for clients and CDNs.",
                            "whatToSearch": "HTTP Cache-Control ETag caching",
                            "resources": [
                                {
                                    "title": "Headers",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Cache-Control",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Cache one endpoint with Redis",
                            "description": "Install Redis locally or use a cloud instance (e.g., Redis Labs free tier). In your backend, pick an endpoint that performs an expensive database query or computation (e.g., a list of top products). Install a Redis client library for your language (e.g., `ioredis` for Node, `redis-py` for Python). In the endpoint handler, first try to fetch the data from Redis using a fixed key, e.g., `top_products`. If the key exists, return the cached value. If not, perform the expensive operation, store the result in Redis with a TTL (e.g., 60 seconds), and then return it. Write a test script that calls the endpoint multiple times and measures the response time—the first call should be slow, subsequent calls fast. Then, simulate an update to the underlying data by manually deleting the cache key and verifying the next request recomputes. This gives you hands‑on experience with the cache‑aside pattern, which is fundamental to scaling read‑heavy backends.",
                            "whatToSearch": "Redis cache backend API",
                            "resources": [
                                {
                                    "title": "Caching",
                                    "url": "https://aws.amazon.com/caching/",
                                    "type": "article"
                                }
                            ]
                        }
                    ],
                    "whatToSearch": "Backend caching Redis HTTP Cache-Control",
                    "resources": [
                        {
                            "title": "Caching",
                            "url": "https://aws.amazon.com/caching/",
                            "type": "article"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Client-side Caching",
                            "description": "Client and CDN caching rely on HTTP headers. Cache-Control tells the browser and CDN how long to cache (max-age), whether to revalidate (stale-while-revalidate), and if the response is public or private. ETag and If-None-Match enable conditional requests: the server returns 304 Not Modified when the resource has not changed. Use strong caching for static assets and weak or no caching for user-specific or dynamic data. Proper headers reduce load on your backend and improve perceived performance for users.",
                            "whatToSearch": "HTTP Cache-Control ETag client caching",
                            "resources": [
                                {
                                    "title": "Headers",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Cache-Control",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Server-side Caching",
                            "description": "Server-side caching stores computed results or query results in a fast store (Redis, Memcached) so repeated requests do not hit the database. Cache-aside: the app checks the cache first and on a miss loads from DB and writes to cache. Set a TTL so data expires; or invalidate the cache when the underlying data changes. Use for read-heavy, slowly changing data—product catalogs, config, session data. Avoid caching user-specific data with long TTL unless you have a clear invalidation strategy. Redis is the default choice; it supports multiple structures and is widely used in production.",
                            "whatToSearch": "Server-side caching Redis Memcached",
                            "resources": [
                                {
                                    "title": "Redis",
                                    "url": "https://redis.io/docs/manual/client-side-caching/",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Message Brokers",
                    "description": "Message queues and brokers decouple producers and consumers so you can process work asynchronously. Use them for background jobs, event-driven flows, and scaling. RabbitMQ and Kafka are the most common.",
                    "preparationIntro": {
                        "intro": "Producers send messages to a queue or topic; consumers process them. Queues buffer work and allow multiple workers to share load. Use for email, notifications, image processing, or any task that can run in the background.",
                        "points": [
                            "RabbitMQ: traditional message queue; exchanges, queues, consumers.",
                            "Kafka: event log; high throughput, replay, streaming.",
                            "Choose by use case: job queue (RabbitMQ) vs event streaming (Kafka)."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Read about message queuing",
                            "description": "Read articles and tutorials that explain the concepts of message queuing: why you need to decouple components, how queues buffer requests, and how they enable asynchronous processing. Focus on the difference between a simple task queue (where a producer pushes a job and a consumer pulls it) and a publish/subscribe system (where messages are broadcast to multiple consumers). Understand the trade‑offs: queues improve reliability (if a consumer fails, the message stays) and scalability (you can add more consumers). Make notes on when you might use a queue (e.g., sending emails after registration) versus when you might not (e.g., real‑time user interactions). This conceptual foundation is essential before you start working with actual brokers.",
                            "whatToSearch": "Message queue RabbitMQ Kafka when to use",
                            "resources": [
                                {
                                    "title": "Message Queues",
                                    "url": "https://www.cloudamqp.com/blog/what-is-message-queuing.html",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Run RabbitMQ and send a message",
                            "description": "Run RabbitMQ using Docker: `docker run -d --name rabbitmq -p 5672:5672 -p 15672:15672 rabbitmq:management`. Access the management UI at `http://localhost:15672` (guest/guest). Install a RabbitMQ client library for your language (e.g., `amqplib` for Node, `pika` for Python). Write a producer script that connects to RabbitMQ, declares a queue named `tasks`, and publishes a message (e.g., `{ \"task\": \"send_email\", \"to\": \"user@example.com\" }`). Write a consumer script that listens to the same queue, receives the message, and prints it. Run the consumer first, then the producer, and confirm the message is received. Experiment with multiple consumers to see how messages are distributed. This hands‑on step gives you a working message queue and teaches the basic publish/consume pattern, which you can later use for background jobs.",
                            "whatToSearch": "RabbitMQ tutorial publish consume",
                            "resources": [
                                {
                                    "title": "RabbitMQ",
                                    "url": "https://www.rabbitmq.com/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Run Kafka and produce/consume events",
                            "description": "Run Kafka using Docker Compose (e.g., the Confluent platform quickstart). Start Zookeeper and Kafka brokers. Install a Kafka client library for your language (e.g., `kafkajs` for Node, `confluent-kafka-python` for Python). Create a topic: `kafka-topics --create --topic orders --bootstrap-server localhost:9092 --partitions 1 --replication-factor 1`. Write a producer that sends a few events (e.g., `{ \"orderId\": 123, \"amount\": 99.99 }`). Write a consumer that subscribes to the `orders` topic and prints each message. Run the consumer first, then the producer, and verify messages are received. Experiment with partitions by adding more partitions and producing messages with keys to see distribution. This step teaches you the fundamentals of Kafka, including topics, partitions, and consumer groups.",
                            "whatToSearch": "Kafka tutorial produce consume",
                            "resources": [
                                {
                                    "title": "Kafka",
                                    "url": "https://kafka.apache.org/quickstart",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "whatToSearch": "Message broker RabbitMQ Kafka backend",
                    "resources": [
                        {
                            "title": "Message Queues",
                            "url": "https://www.cloudamqp.com/blog/what-is-message-queuing.html",
                            "type": "article"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "RabbitMQ",
                            "description": "RabbitMQ is a message broker that implements AMQP. Producers publish messages to exchanges; exchanges route to queues based on rules; consumers read from queues. Use it for task queues (e.g. send email, process image): the API pushes a job to a queue and returns immediately; a worker consumes and processes. RabbitMQ supports patterns like work queues, pub/sub, and routing. It is reliable, widely supported, and easier to operate than Kafka for classic job-queue use cases. Learn the concepts of exchange, queue, and binding; then use a client library in your language to publish and consume.",
                            "whatToSearch": "RabbitMQ message queue backend",
                            "resources": [
                                {
                                    "title": "RabbitMQ",
                                    "url": "https://www.rabbitmq.com/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Kafka",
                            "description": "Apache Kafka is a distributed event log. Producers write events to topics; consumers read in order from partitions. Kafka is built for high throughput and retention: you can replay events and have many consumers with different offsets. Use it for event sourcing, stream processing, and large-scale event pipelines. It is more complex to run and tune than RabbitMQ; choose Kafka when you need ordering, replay, or very high throughput. Concepts: topic, partition, offset, consumer group. Managed offerings (e.g. Confluent, AWS MSK) reduce operational burden.",
                            "whatToSearch": "Kafka event streaming backend",
                            "resources": [
                                {
                                    "title": "Kafka",
                                    "url": "https://kafka.apache.org/intro",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        // =========================================================================
        // PHASE 3: SCALE & DEVOPS (Steps 10-13)
        // =========================================================================
        {
            "section": 10,
            "title": "Containerization",
            "description": "Package and run your backend in containers with Docker, then orchestrate them with Kubernetes. You will learn images, Ingress, and ConfigMaps and Secrets.",
            "topics": [
                {
                    "title": "Docker",
                    "description": "Containers package your app and its dependencies into a single runnable unit. Docker is the standard tool to build and run containers. Use it for consistent dev and production environments and as the base for orchestration.",
                    "preparationIntro": {
                        "intro": "A container runs your app in an isolated environment with its own filesystem and network. You define the image with a Dockerfile; you run it with docker run. Same image runs on your laptop and in production.",
                        "points": [
                            "Containers vs VMs: lighter, share the OS kernel.",
                            "Dockerfile: FROM, COPY, RUN, CMD to build an image.",
                            "Docker Compose: run app + DB + cache with one command."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Install Docker and run a container to understand isolation",
                            "description": "Download and install Docker Desktop (or Docker Engine on Linux). Open your terminal and run `docker run -d -p 8080:80 --name my-nginx nginx`. This pulls the nginx image and starts a container listening on port 8080. Open your browser to `http://localhost:8080` to see the welcome page. Then run `docker ps` to see running containers, `docker stop my-nginx` to stop it, and `docker rm my-nginx` to remove it. Next, run `docker run -it ubuntu bash` to start an interactive Ubuntu container, explore its filesystem with `ls`, and notice it’s isolated from your host. Type `exit` to leave. This exercise gives you hands‑on experience with pulling images, running containers, and understanding the isolation containers provide, which is fundamental to containerization.",
                            "whatToSearch": "Docker get started run container",
                            "resources": [
                                {
                                    "title": "Docker",
                                    "url": "https://docs.docker.com/get-started/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Write a Dockerfile for your backend",
                            "description": "Create a file named `Dockerfile` in your backend project root. Start with `FROM node:20-slim` (or `python:3.11-slim` for Python). Set the working directory: `WORKDIR /app`. Copy only the dependency files first: `COPY package*.json ./` (or `requirements.txt`). Run `RUN npm install` (or `pip install`). Then copy the rest of your code: `COPY . .`. Set the command to start your server: `CMD [\"node\", \"index.js\"]` (or `CMD [\"python\", \"app.py\"]`). Create a `.dockerignore` file with `node_modules` and `.env`. Build the image: `docker build -t my-backend .`. Run it: `docker run -p 3000:3000 my-backend`. Test your API with `curl`. Experiment with optimizing: use multi‑stage builds if you have build dependencies, or use a smaller base image like `alpine`. This step teaches you to package your application into a portable image that runs identically anywhere.",
                            "whatToSearch": "Dockerfile backend Node Python",
                            "resources": [
                                {
                                    "title": "Dockerfile",
                                    "url": "https://docs.docker.com/engine/reference/builder/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Use Docker Compose for app + DB",
                            "description": "Create a `docker-compose.yml` file. Define a service for your backend using the image you built (or build context). Define another service for PostgreSQL: `image: postgres:15`, with environment variables for `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB`. Add a volume to persist database data. Connect the backend service to the database using a shared network (compose does this automatically). In your backend, use `db` as the hostname for the database (compose DNS resolves service names). Run `docker-compose up -d` to start both services. Access your API and verify it can connect to the database. Use `docker-compose logs` to see logs. Stop everything with `docker-compose down`. This step teaches you to run multi‑container applications with one command, a pattern you'll use for local development and testing.",
                            "whatToSearch": "Docker Compose multi-container",
                            "resources": [
                                {
                                    "title": "Compose",
                                    "url": "https://docs.docker.com/compose/",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "whatToSearch": "Docker container backend Dockerfile",
                    "resources": [
                        {
                            "title": "Docker",
                            "url": "https://docs.docker.com/get-started/",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Containers vs VMs",
                            "description": "Containers and virtual machines both provide isolation, but containers share the host kernel and are much lighter. A VM runs a full OS; a container runs processes in isolated namespaces and with a layered filesystem. Containers start quickly and use less memory, so you can run many on one host. They are ideal for packaging a single service (your API, a worker) and running it the same way everywhere. Understanding the difference helps you choose when to use containers (almost always for app workloads) and when you might still need VMs (legacy or strict isolation).",
                            "whatToSearch": "Containers vs virtual machines difference",
                            "resources": [
                                {
                                    "title": "Containers",
                                    "url": "https://www.docker.com/resources/what-container/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Dockerfile",
                            "description": "A Dockerfile defines how to build a container image. You start from a base image (e.g. node:20, python:3.11), COPY your code, RUN install commands (e.g. npm install), and set CMD or ENTRYPOINT to run your app. Each instruction adds a layer; order matters for cache efficiency. Keep images small: use multi-stage builds if you need build tools only at build time, and avoid copying unnecessary files. The same Dockerfile should produce a runnable image for local dev and production. Use .dockerignore to exclude node_modules and other local artifacts.",
                            "whatToSearch": "Dockerfile build image best practices",
                            "resources": [
                                {
                                    "title": "Dockerfile",
                                    "url": "https://docs.docker.com/engine/reference/builder/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Docker Compose",
                            "description": "Docker Compose lets you define and run multi-container setups in one file. You specify services (e.g. app, db, redis), their images or build context, ports, environment variables, and dependencies. Run docker-compose up and all services start in order. Use it for local development (app + PostgreSQL + Redis) and for small production setups. Compose files are a simple way to document and run the full stack. For larger production you may move to Kubernetes, but Compose is the standard for dev and small deploys.",
                            "whatToSearch": "Docker Compose multi-container app",
                            "resources": [
                                {
                                    "title": "Compose",
                                    "url": "https://docs.docker.com/compose/",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Kubernetes (K8s)",
                    "description": "Kubernetes orchestrates containers across a cluster: it schedules pods, keeps them running, and provides service discovery and load balancing. Learn the basics so you can deploy and operate backends on K8s.",
                    "preparationIntro": {
                        "intro": "Kubernetes manages containerized workloads. You define Pods (one or more containers), Deployments (desired state and rollout), and Services (network access to pods). The control plane schedules and restarts pods; you declare what you want, not how to do it.",
                        "points": [
                            "Pods: smallest deployable unit; one or more containers.",
                            "Deployments: desired replicas, rolling updates.",
                            "Services: expose pods (ClusterIP, LoadBalancer, Ingress)."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Read Kubernetes concepts",
                            "description": "Read the official Kubernetes documentation to understand the core building blocks: Pods (the smallest deployable unit, one or more containers), Deployments (manage replicas and rolling updates), Services (stable network endpoints for Pods), and Namespaces (virtual clusters). Also familiarize yourself with the control plane components (API server, scheduler, controller manager) and the kubelet that runs on each node. Pay attention to how YAML files define these resources. This conceptual foundation is essential before you start deploying to a local cluster. After reading, write down the purpose of each component so you can refer back when you create your first Deployment and Service.",
                            "whatToSearch": "Kubernetes concepts Pod Deployment Service",
                            "resources": [
                                {
                                    "title": "Kubernetes",
                                    "url": "https://kubernetes.io/docs/home/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Run a minimal app on local K8s",
                            "description": "Install a local Kubernetes cluster using minikube (`minikube start`) or kind. Deploy a simple nginx application by creating a Deployment YAML: `apiVersion: apps/v1; kind: Deployment; spec: replicas: 2; template: spec: containers: - name: nginx; image: nginx`. Apply it with `kubectl apply -f deployment.yaml`. Expose it with a Service: `kubectl expose deployment nginx --type=LoadBalancer --port=80`. Use `minikube service nginx` to open the app in your browser. Then, delete the pod manually (`kubectl delete pod <name>`) and watch Kubernetes recreate it automatically, demonstrating self‑healing. This step gives you practical experience with the core Kubernetes workflow.",
                            "whatToSearch": "Kubernetes minikube deploy first app",
                            "resources": [
                                {
                                    "title": "Concepts",
                                    "url": "https://kubernetes.io/docs/concepts/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Store configuration and secrets in ConfigMaps and Secrets",
                            "description": "Create a ConfigMap to hold non‑sensitive configuration: `kubectl create configmap app-config --from-literal=DB_HOST=postgres --from-literal=LOG_LEVEL=debug`. Create a Secret to store a database password: `kubectl create secret generic db-secret --from-literal=password=mysecret`. In your Deployment YAML, add environment variables that reference these: `envFrom: - configMapRef: {name: app-config}; - secretRef: {name: db-secret}`. Apply the updated Deployment and verify the variables are set inside the pod with `kubectl exec <pod> -- env`. Then, change the password by creating a new Secret and updating the Deployment to use it, observing how pods are rolled out with the new secret. This step teaches you to keep configuration separate from images, a key practice for secure, flexible deployments.",
                            "whatToSearch": "Kubernetes ConfigMap Secrets env volume",
                            "resources": []
                        }
                    ],
                    "whatToSearch": "Kubernetes basics Pod Deployment Service",
                    "resources": [
                        {
                            "title": "Kubernetes",
                            "url": "https://kubernetes.io/docs/home/",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Basics",
                            "description": "Kubernetes basics revolve around Pods, Services, and Deployments. A Pod is one or more containers that share network and storage; it is the smallest unit you deploy. A Deployment manages a set of Pods—you specify the image, replicas, and rollout strategy; Kubernetes keeps the desired state. A Service gives Pods a stable network identity and load-balances traffic to them. You typically create a Deployment and a Service for each backend microservice. Learn to write YAML for these resources (or use helm/kustomize). In production you will also use ConfigMaps, Secrets, and Ingress for routing. Start with a single Deployment and Service, then add scaling and health checks.",
                            "whatToSearch": "Kubernetes Pods Services Deployments",
                            "resources": [
                                {
                                    "title": "Concepts",
                                    "url": "https://kubernetes.io/docs/concepts/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Ingress & Routing",
                            "description": "Ingress exposes HTTP/HTTPS traffic from outside the cluster to Services inside. Unlike LoadBalancer (one external IP per Service) or NodePort (port on each node), a single Ingress can route many hostnames or paths to different Services. You define an Ingress resource with rules (host, path → backend Service) and optionally TLS. An Ingress controller (e.g. NGINX, Traefik) implements the rules. Use Ingress for public APIs and web apps; use LoadBalancer when you need a dedicated external IP. Basic TLS is done by referencing a Secret that holds the certificate.",
                            "whatToSearch": "Kubernetes Ingress HTTP HTTPS TLS routing",
                            "resources": [
                                {
                                    "title": "Ingress",
                                    "url": "https://kubernetes.io/docs/concepts/services-networking/ingress/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "ConfigMaps & Secrets",
                            "description": "ConfigMaps hold non-sensitive configuration (e.g. feature flags, URLs); Secrets hold sensitive data (passwords, API keys). Both can be injected into Pods as environment variables or as files in a volume. Never bake secrets into images—use Secrets so they can be rotated and are not in the image layer history. Mount ConfigMaps and Secrets read-only where possible. In production, consider external secret managers (e.g. Vault) synced into K8s Secrets. Understanding how to inject config and secrets keeps your deployments flexible and secure.",
                            "whatToSearch": "Kubernetes ConfigMap Secrets env volume",
                            "resources": [
                                {
                                    "title": "ConfigMaps",
                                    "url": "https://kubernetes.io/docs/concepts/configuration/configmap/",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            "section": 11,
            "title": "CI/CD & Deployment",
            "description": "Automate build, test, and deployment so you can ship changes safely. You will set up pipelines and deploy to the cloud.",
            "topics": [
                {
                    "title": "CI/CD Pipelines",
                    "description": "CI/CD automates build, test, and deployment so every change can be shipped safely. Pipelines run on push or PR: run tests, build artifacts, and deploy to staging or production. GitHub Actions and Jenkins are common choices.",
                    "preparationIntro": {
                        "intro": "Continuous Integration runs tests and builds on every commit. Continuous Deployment (or Delivery) pushes passing builds to environments. A pipeline is a series of steps: lint, test, build image, push to registry, deploy.",
                        "points": [
                            "GitHub Actions: workflows in YAML; triggers on push/PR.",
                            "Jenkins: flexible pipelines; plugins for every tool.",
                            "Typical steps: checkout, install deps, test, build, deploy."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Read what CI/CD is",
                            "description": "Read introductory articles on CI/CD to understand the core concepts: continuous integration (automatically building and testing code on every commit) and continuous delivery/deployment (automatically deploying passing builds). Focus on the benefits: catching bugs early, reducing manual errors, enabling frequent releases, and providing a safety net for refactoring. Look at real-world examples of CI/CD pipelines (e.g., in GitHub Actions, GitLab CI, or Jenkins) to see how they are structured. Understand the difference between continuous delivery (deploy to staging automatically, production manually) and continuous deployment (fully automated to production). By the end, you should be able to explain why CI/CD is essential for modern software development and what stages a typical pipeline includes.",
                            "whatToSearch": "CI CD pipeline DevOps",
                            "resources": [
                                {
                                    "title": "CI/CD",
                                    "url": "https://www.redhat.com/en/topics/devops/what-is-ci-cd",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Add a GitHub Actions workflow",
                            "description": "In your GitHub repository, create a directory `.github/workflows` and add a file `ci.yml`. Define a workflow that triggers on `push` to `main` and on `pull_request`. Use the `actions/checkout@v4` action to fetch your code. Set up your language runtime (e.g., `actions/setup-node@v4` for Node.js, `actions/setup-python@v5` for Python). Run your test suite (e.g., `npm test` or `pytest`). If you have a Dockerfile, add steps to build and push the image to a registry (like Docker Hub or GitHub Container Registry) using `docker/build-push-action`. For deployment, you can add steps to deploy to a cloud provider (e.g., using `aws-actions/configure-aws-credentials`). Commit and push the file. Go to the Actions tab to see the workflow run. This step gives you a working CI pipeline that runs tests on every change, and optionally builds images and deploys.",
                            "whatToSearch": "GitHub Actions workflow backend test",
                            "resources": [
                                {
                                    "title": "Actions",
                                    "url": "https://docs.github.com/en/actions",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Set up a Jenkins pipeline",
                            "description": "Install Jenkins (e.g., using Docker: `docker run -p 8080:8080 -p 50000:50000 -v jenkins_home:/var/jenkins_home jenkins/jenkins:lts`). Follow the setup wizard to install suggested plugins and create an admin user. Create a new pipeline job. In the job configuration, select 'Pipeline script from SCM', point to your Git repository, and specify a `Jenkinsfile`. Write a `Jenkinsfile` (declarative pipeline) with stages: `Checkout`, `Install Dependencies`, `Run Tests`, `Build Docker Image`, `Push Image`, and `Deploy`. Use environment variables for credentials (store secrets in Jenkins Credentials). Run the job and watch the output. This step teaches you to set up a self‑hosted CI/CD server and define pipelines as code, a common pattern in enterprise environments.",
                            "whatToSearch": "Jenkins pipeline CI CD",
                            "resources": [
                                {
                                    "title": "Jenkins",
                                    "url": "https://www.jenkins.io/",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "whatToSearch": "CI CD pipeline GitHub Actions Jenkins",
                    "resources": [
                        {
                            "title": "CI/CD",
                            "url": "https://www.redhat.com/en/topics/devops/what-is-ci-cd",
                            "type": "article"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "GitHub Actions",
                            "description": "GitHub Actions runs workflows defined in YAML in your repo. Triggers include push, pull_request, and schedule. A job has steps: checkout code, set up a language runtime, run tests, build artifacts, and optionally deploy. You can use hosted runners (Linux, Windows, macOS) or self-hosted. The marketplace offers actions for Docker, AWS, Slack, and more. Actions are free for public repos and have generous limits for private repos. Learning GitHub Actions is valuable because many teams use GitHub and want CI/CD close to the code. Start with a simple test job, then add build and deploy steps.",
                            "whatToSearch": "GitHub Actions workflow CI CD",
                            "resources": [
                                {
                                    "title": "Actions",
                                    "url": "https://docs.github.com/en/actions",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Jenkins",
                            "description": "Jenkins is an open-source automation server that runs pipelines. You define pipelines in Jenkinsfile (declarative or scripted) or in the UI. Jenkins has a large plugin ecosystem for building, testing, and deploying to almost any platform. It runs on your own infrastructure (or in a container) and is highly customizable. Many enterprises use Jenkins for legacy and complex pipelines. Learning Jenkins is useful for roles that use it; for new projects, GitHub Actions or GitLab CI are often simpler. Understand the concepts of stages, agents, and post actions.",
                            "whatToSearch": "Jenkins pipeline CI CD",
                            "resources": [
                                {
                                    "title": "Jenkins",
                                    "url": "https://www.jenkins.io/",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Cloud Providers",
                    "description": "Cloud providers (AWS, GCP, Azure) offer compute, storage, databases, and managed services. Deploy your backend on VMs, containers, or serverless, and use managed DBs and queues to reduce ops.",
                    "preparationIntro": {
                        "intro": "You can run your backend on virtual machines (EC2, Compute Engine), managed Kubernetes (EKS, GKE), or serverless (Lambda, Cloud Functions). Use managed RDS, ElastiCache, SQS, etc. to avoid running every piece yourself.",
                        "points": [
                            "Compute: EC2, ECS, Lambda (AWS); similar on GCP/Azure.",
                            "Storage: S3, RDS, ElastiCache.",
                            "Start with one provider; concepts transfer."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Skim a cloud provider overview",
                            "description": "Choose one cloud provider (AWS is a good start) and read their getting‑started guide. Understand the core concepts: regions and availability zones (where your resources run), VPCs (virtual private cloud for networking), compute services (EC2 for VMs, ECS/EKS for containers, Lambda for serverless), storage services (S3 for object storage, RDS for relational databases, DynamoDB for NoSQL), and networking (load balancers, API Gateway). Also skim IAM (identity and access management) to understand how permissions work. This high‑level overview will help you navigate the cloud console and make informed decisions when deploying your backend.",
                            "whatToSearch": "AWS getting started backend deploy",
                            "resources": [
                                {
                                    "title": "AWS Getting Started",
                                    "url": "https://aws.amazon.com/getting-started/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Deploy a small backend to AWS (EC2 or ECS)",
                            "description": "Sign up for an AWS free tier account. Launch an EC2 instance (t2.micro) with Ubuntu. SSH into the instance, install your runtime (Node.js or Python), and copy your backend code. Run your server manually to verify it works. Then, to make it production‑ready, set up a systemd service to auto‑start, open the appropriate port in the security group, and optionally attach an Elastic IP. Alternatively, deploy your containerized backend to Amazon ECS using Fargate: push your image to Amazon ECR, define a task definition, create a service, and expose it with a load balancer. Test by accessing the public URL. This step gives you hands‑on experience deploying to the largest cloud provider.",
                            "whatToSearch": "Deploy backend AWS EC2 or ECS",
                            "resources": [
                                {
                                    "title": "AWS",
                                    "url": "https://aws.amazon.com/getting-started/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Deploy a containerized backend to Azure",
                            "description": "Create a free Azure account. Use the Azure portal to create a resource group. Deploy your containerized backend to Azure Container Instances (ACI) for a simple serverless container experience: specify your Docker image, ports, and environment variables. Or, use Azure App Service to deploy a container from a registry, with automatic HTTPS and scaling. Optionally, add a managed PostgreSQL database (Azure Database for PostgreSQL) and connect your app using connection strings stored in Azure Key Vault. Use the Azure CLI or portal to monitor logs and metrics. This step teaches you to deploy to Microsoft’s cloud, which is widely used in enterprise environments.",
                            "whatToSearch": "Azure backend deploy container app",
                            "resources": [
                                {
                                    "title": "Azure",
                                    "url": "https://learn.microsoft.com/en-us/azure/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Deploy a backend to Google Cloud Platform (GCP)",
                            "description": "Create a GCP free tier account. Enable the Cloud Run API. Build your container image and push it to Google Container Registry (GCR) or Artifact Registry. Deploy the image to Cloud Run, which automatically scales your container to zero when idle and gives you a public HTTPS URL. For a database, use Cloud SQL (managed PostgreSQL) and connect via private networking or environment variables. Alternatively, deploy to Compute Engine (VM) or GKE (Kubernetes). Test by hitting the endpoint. This step gives you experience with GCP’s serverless container platform, which is simple and cost‑effective for many backends.",
                            "whatToSearch": "GCP Cloud Run backend deploy",
                            "resources": [
                                {
                                    "title": "GCP",
                                    "url": "https://cloud.google.com/docs",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "whatToSearch": "Cloud AWS GCP backend deployment",
                    "resources": [
                        {
                            "title": "AWS Getting Started",
                            "url": "https://aws.amazon.com/getting-started/",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "AWS",
                            "description": "Amazon Web Services is the largest cloud provider. For backends you will use EC2 (VMs), ECS or EKS (containers), or Lambda (serverless). Storage: S3 for objects, RDS for relational DB, ElastiCache for Redis. Networking: VPC, load balancers, API Gateway. IAM controls who can do what. Start with the free tier: launch an EC2 instance, deploy your app, and optionally put a managed RDS behind it. Learn the basics of regions, availability zones, and security groups. As you grow, use managed services to reduce operational load. Many companies run on AWS, so familiarity is valuable.",
                            "whatToSearch": "AWS EC2 RDS S3 backend",
                            "resources": [
                                {
                                    "title": "AWS",
                                    "url": "https://aws.amazon.com/getting-started/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Azure",
                            "description": "Microsoft Azure is a major cloud provider with strong integration for Windows and .NET but full support for Linux, containers, and open-source backends. Compute options include Virtual Machines, Azure Container Apps, AKS (Kubernetes), and Azure Functions (serverless). Storage: Blob Storage for objects, Azure SQL Database or Cosmos DB for data, Azure Cache for Redis. Networking: VNet, load balancers, API Management. Identity uses Azure AD and managed identities. Azure is common in enterprises already using Microsoft tools and in hybrid setups. Start with the free tier: create a resource group, deploy a VM or container app, and connect to a managed database. Concepts like regions, scaling, and IAM translate from AWS; the portal and CLI are different but the mental model is similar.",
                            "whatToSearch": "Azure backend deploy VM containers serverless",
                            "resources": [
                                {
                                    "title": "Azure",
                                    "url": "https://learn.microsoft.com/en-us/azure/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "GCP",
                            "description": "Google Cloud Platform (GCP) offers compute, storage, and data services with strong offerings in data and ML. For backends you use Compute Engine (VMs), Cloud Run (containers, serverless), GKE (Kubernetes), or Cloud Functions. Storage: Cloud Storage for objects, Cloud SQL or Firestore for data, Memorystore for Redis. Networking: VPC, load balancers, API Gateway. IAM and resource hierarchy (org, folder, project) control access. GCP is popular for data-heavy and modern app workloads; Cloud Run is simple for containerized backends. Start with the free tier: create a project, deploy a service to Cloud Run or a VM to Compute Engine, and optionally use Cloud SQL. Learning GCP broadens your cloud skills and is useful for roles at companies that standardize on Google Cloud.",
                            "whatToSearch": "GCP Cloud Run Compute Engine backend",
                            "resources": [
                                {
                                    "title": "GCP",
                                    "url": "https://cloud.google.com/docs",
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
            "title": "Microservices",
            "description": "Understand when and how to split systems into services. You will learn communication patterns, service discovery, and health checks.",
            "topics": [
                {
                    "title": "Architecture Patterns",
                    "description": "Microservices split an application into small, independent services that communicate over the network. Learn the trade-offs vs monoliths and when to introduce an API gateway and service boundaries.",
                    "preparationIntro": {
                        "intro": "A monolith is one deployable unit; microservices are many. Microservices allow independent scaling and deployment but add complexity: distributed tracing, eventual consistency, and operational overhead. Choose based on team size and scale.",
                        "points": [
                            "Monolith: simpler to start; can scale with modular code.",
                            "Microservices: independent deploy and scale; need discovery, resilience.",
                            "API Gateway: single entry point, routing, auth."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Read monolith vs microservices",
                            "description": "Read Martin Fowler's article on microservices and other resources that explain the trade‑offs. Understand that a monolith is a single deployable unit where all logic resides; it's easier to develop, test, and deploy early on. Microservices split the system into small, independently deployable services that communicate over the network. Benefits include independent scaling, team autonomy, and technology diversity. Drawbacks include network latency, distributed transactions, and operational complexity. Make a list of criteria that would justify splitting a monolith into microservices (e.g., different scaling requirements, team boundaries, need for independent deployment). This conceptual exercise ensures you don't prematurely introduce microservices complexity before it's needed.",
                            "whatToSearch": "Monolith vs microservices when to use",
                            "resources": [
                                {
                                    "title": "Microservices",
                                    "url": "https://microservices.io/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Understand API Gateway role",
                            "description": "Research the API Gateway pattern: it's a single entry point for all client requests, routing them to appropriate backend services. It can handle cross‑cutting concerns like authentication, rate limiting, logging, and response aggregation. Sketch a diagram showing a client (e.g., a frontend app) sending all requests to an API Gateway, which then forwards to services like User Service, Order Service, etc. Then, set up a simple API Gateway locally using a tool like Nginx or Kong. Configure it to route requests to two different backend services (e.g., two Express apps running on different ports). Test by sending requests through the gateway and verify routing works. This gives you hands‑on experience with the pattern that simplifies microservice client interactions.",
                            "whatToSearch": "API Gateway microservices",
                            "resources": [
                                {
                                    "title": "Trade-offs",
                                    "url": "https://martinfowler.com/articles/microservices.html",
                                    "type": "article"
                                }
                            ]
                        }
                    ],
                    "whatToSearch": "Microservices vs monolith API Gateway",
                    "resources": [
                        {
                            "title": "Microservices",
                            "url": "https://microservices.io/",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Monolith vs Microservices",
                            "description": "A monolith is a single codebase and deployable unit. It is easier to develop, debug, and deploy when the team and system are small. Microservices split the system into many small services, each with its own deployment and often its own database. Benefits: independent scaling, technology diversity, and team ownership. Costs: distributed tracing, network failures, eventual consistency, and more operational moving parts. Do not default to microservices—many successful products run as modular monoliths. Split when you need independent scaling or team boundaries, and when you are willing to invest in observability and resilience.",
                            "whatToSearch": "Monolith vs microservices trade-offs",
                            "resources": [
                                {
                                    "title": "Trade-offs",
                                    "url": "https://martinfowler.com/articles/microservices.html",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "API Gateway",
                            "description": "An API Gateway sits in front of your backend services and is the single entry point for clients. It routes requests to the right service, can handle authentication and rate limiting, and can aggregate responses. This simplifies the client (one host, one auth flow) and centralizes cross-cutting concerns. Implementations include Kong, AWS API Gateway, and Nginx. In a microservices architecture, the gateway knows how to route by path or header to the appropriate service. It can also do request/response transformation and caching. Learn the pattern so you can design and operate systems that use it.",
                            "whatToSearch": "API Gateway pattern microservices",
                            "resources": [
                                {
                                    "title": "Gateway",
                                    "url": "https://microservices.io/patterns/apigateway.html",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Communication",
                    "description": "Services communicate via HTTP (REST), gRPC (binary, typed), or message queues. Choose by latency, contract strictness, and ecosystem. gRPC is popular for service-to-service where performance and schemas matter.",
                    "preparationIntro": {
                        "intro": "REST over HTTP is common and easy to debug. gRPC uses HTTP/2 and protocol buffers for efficient, typed RPC—good for internal service-to-service calls. Message queues (RabbitMQ, Kafka) are for async, event-driven communication.",
                        "points": [
                            "REST: simple, widely used; JSON over HTTP.",
                            "gRPC: binary, schema-first; good for internal APIs.",
                            "Async: queues and events for decoupling."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Read gRPC vs REST",
                            "description": "Read articles that compare gRPC and REST. Understand that REST uses HTTP methods and JSON, is human‑readable, and is widely adopted for public APIs. gRPC uses Protocol Buffers and HTTP/2, offering strong typing, code generation, and better performance for internal services. Consider when you would use each: REST for external APIs (ease of use), gRPC for high‑performance internal communication. Write a simple gRPC service definition (`.proto` file) and generate client/server code in your language. Implement a simple greeter service and test it with a client. This gives you practical experience with gRPC's tooling and binary protocol.",
                            "whatToSearch": "gRPC vs REST when to use",
                            "resources": [
                                {
                                    "title": "gRPC",
                                    "url": "https://grpc.io/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Implement service discovery and health checks",
                            "description": "Set up a local Kubernetes cluster (minikube). Create a simple Deployment for your backend with `livenessProbe` and `readinessProbe`. Configure the probes to check an endpoint like `/health` (which returns 200 when the service is ready). Apply the Deployment and observe that Kubernetes will not send traffic to pods that fail readiness probes, and will restart pods that fail liveness probes. Alternatively, use a service registry like Consul: run Consul in dev mode, register a service, and query the catalog. Write a script that periodically checks health and deregisters unhealthy services. This step teaches you how services discover each other and how to build resilient microservice architectures.",
                            "whatToSearch": "Service discovery health checks Kubernetes Consul",
                            "resources": [
                                {
                                    "title": "K8s Probes",
                                    "url": "https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "whatToSearch": "gRPC REST service communication",
                    "resources": [
                        {
                            "title": "gRPC",
                            "url": "https://grpc.io/",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "gRPC vs REST",
                            "description": "REST uses HTTP verbs and JSON (or XML); it is human-readable and has broad tooling. gRPC uses HTTP/2 and Protocol Buffers: binary payloads, strong typing, and code generation from a .proto file. gRPC is faster and more efficient for service-to-service calls and supports streaming. Use REST for public APIs and when you want simplicity and wide compatibility. Use gRPC for internal microservices when you want performance, strict contracts, and streaming. Many teams use both: REST at the edge (API Gateway to clients) and gRPC between backend services. Learn the basics of defining a service in .proto and generating client/server code.",
                            "whatToSearch": "gRPC vs REST comparison backend",
                            "resources": [
                                {
                                    "title": "Comparison",
                                    "url": "https://cloud.google.com/blog/products/api-management/understanding-grpc-openapi-and-rest-and-when-to-use-them",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Service Discovery & Health",
                            "description": "Service discovery is how services find each other. Options include DNS (simple, K8s Services provide DNS names like my-svc.namespace.svc.cluster.local), dedicated registries (e.g. Consul, etcd), or platform-built-in (K8s, ECS). Health checks determine if an instance is fit to receive traffic: liveness (is the process up?) and readiness (is it ready to serve?). Failed liveness restarts the container; failed readiness removes it from the load balancer. Use readiness for warm-up and dependency checks. Service discovery and health checks are essential for reliable microservices.",
                            "whatToSearch": "Service discovery health checks Kubernetes Consul",
                            "resources": [
                                {
                                    "title": "K8s Probes",
                                    "url": "https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/",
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
            "title": "System Design Basics",
            "description": "Design systems that scale and tolerate failure. You will learn scalability, load balancing, sharding, and availability and resilience.",
            "topics": [
                {
                    "title": "Scalability",
                    "description": "Scalability is the ability to handle more load by adding resources. Learn vertical vs horizontal scaling, load balancing to distribute traffic, and sharding to partition data. These concepts appear in system design interviews and in production.",
                    "preparationIntro": {
                        "intro": "Vertical scaling: bigger machine. Horizontal scaling: more machines. Load balancers distribute requests across instances. Sharding splits data across DBs so no single node holds everything. Combine these to design systems that grow.",
                        "points": [
                            "Vertical: add CPU/RAM to one server; limit is hardware.",
                            "Horizontal: add more servers; need load balancer and stateless app.",
                            "Sharding: partition data by key (e.g. user_id) across DBs."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Implement vertical vs horizontal scaling with a stateless app",
                            "description": "Build a simple HTTP server that returns a random number or a timestamp (stateless). Run it locally on two different ports (e.g., `server.js` listening on 3000 and 3001). Use a tool like Apache Bench (`ab`) to send 1000 requests to one instance and measure throughput. Then, simulate vertical scaling by increasing the performance (e.g., by adding caching or optimizing code) and re‑measure. To simulate horizontal scaling, run two instances and use a simple load balancer (like Nginx) to distribute requests. Compare the throughput increase. This hands‑on exercise shows the difference between making a single machine more powerful versus adding more machines, and highlights the need for statelessness when scaling horizontally.",
                            "whatToSearch": "vertical vs horizontal scaling example",
                            "resources": [
                                {
                                    "title": "Scalability",
                                    "url": "https://github.com/donnemartin/system-design-primer",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Set up a load balancer with multiple backend instances",
                            "description": "Create two instances of your backend app (e.g., running on ports 3000 and 3001). Install Nginx and configure it as a load balancer with an upstream block pointing to both servers, using round‑robin. Set up a simple health check to mark an instance as down if it fails. Run a script that sends many requests to the Nginx endpoint and verify that requests are distributed between the two instances. Then, stop one backend instance and observe that Nginx stops sending traffic to it. Add a sticky session (ip_hash) and test. This gives you practical experience with load balancing, a core component of horizontal scaling.",
                            "whatToSearch": "Nginx load balancer configuration",
                            "resources": [
                                {
                                    "title": "Load Balancer",
                                    "url": "https://www.nginx.com/resources/glossary/load-balancing/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Implement a simple sharding logic for user data",
                            "description": "Create two separate databases (or in‑memory maps) named `shard1` and `shard2`. Write a function `getShardKey(userId)` that returns `shard1` if `userId % 2 == 0` else `shard2`. Write a simple user service that, on `POST /user`, assigns an ID and stores the user in the appropriate shard. On `GET /user/:id`, it uses the same function to locate the user. Test by creating users with different IDs and retrieving them. Then, simulate adding a new shard by updating the function and migrating data, discussing the challenges. This exercise teaches you the concept of sharding and its implications for data distribution and queries.",
                            "whatToSearch": "database sharding implementation example",
                            "resources": [
                                {
                                    "title": "Sharding",
                                    "url": "https://www.digitalocean.com/community/tutorials/understanding-database-sharding",
                                    "type": "article"
                                }
                            ]
                        }
                    ],
                    "whatToSearch": "Scalability load balancing sharding system design",
                    "resources": [
                        {
                            "title": "Scalability",
                            "url": "https://github.com/donnemartin/system-design-primer",
                            "type": "documentation"
                        }
                    ],
                    "prerequisites": [
                        {
                            "title": "System Design",
                            "roadmapSlug": "system-design"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Vertical vs Horizontal Scaling",
                            "description": "Vertical scaling means adding more CPU, RAM, or disk to a single server. It is simple but has a ceiling—you cannot grow one machine forever. Horizontal scaling means adding more servers and distributing load across them. It scales further but requires your application to be stateless (or use shared state) and you need a load balancer and often a distributed database. For backends, design for horizontal scaling from the start: avoid in-memory state that cannot be replicated, use external caches and DBs, and run behind a load balancer. Start with one instance and scale out when traffic grows.",
                            "whatToSearch": "Vertical horizontal scaling backend",
                            "resources": [
                                {
                                    "title": "Scaling",
                                    "url": "https://www.digitalocean.com/community/tutorials/horizontal-vs-vertical-scaling-what-is-the-difference",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Load Balancing",
                            "description": "A load balancer distributes incoming requests across multiple backend instances so no single server is overwhelmed. It can be hardware or software (e.g. Nginx, HAProxy, cloud load balancers). Strategies: round-robin, least connections, or hash-based (e.g. by user id for sticky behavior). Health checks remove unhealthy instances from the pool. Load balancing is essential for horizontal scaling and high availability. In production you often have a load balancer in front of your app tier and optionally in front of your database (read replicas). Understand the concept so you can design and debug multi-instance deployments.",
                            "whatToSearch": "Load balancing backend distributed",
                            "resources": [
                                {
                                    "title": "Load Balancer",
                                    "url": "https://www.nginx.com/resources/glossary/load-balancing/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Sharding",
                            "description": "Sharding partitions data across multiple database instances. Each shard holds a subset of the data (e.g. by user_id range or hash). Reads and writes for a key go to the same shard. Sharding allows the database to scale horizontally when a single node cannot hold all data or handle all traffic. Challenges: cross-shard queries are hard, rebalancing when adding shards is complex, and you must choose a good shard key. Use sharding when you have outgrown a single DB and have a clear partition key. Many managed DBs (e.g. Vitess, Citus) offer sharding; understand the concept for system design discussions.",
                            "whatToSearch": "Database sharding horizontal scaling",
                            "resources": [
                                {
                                    "title": "Sharding",
                                    "url": "https://www.digitalocean.com/community/tutorials/understanding-database-sharding",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Availability & Resilience",
                    "description": "Availability is how often your system is up; resilience is how it handles failures. Learn redundancy, failover, circuit breakers, and idempotency so your backend can tolerate faults and stay reliable.",
                    "preparationIntro": {
                        "intro": "Systems fail: networks partition, DBs go down, dependencies time out. Design for failure with redundancy (multiple instances), failover (automatic switch to a healthy node), circuit breakers (stop calling a failing dependency), and idempotency (safe retries).",
                        "points": [
                            "Redundancy: run multiple instances so one failure does not take down the service.",
                            "Failover: automatic or manual switch to a standby when primary fails.",
                            "Circuit breaker: stop calling a failing service; fail fast and recover.",
                            "Idempotency: same request twice has the same effect; safe retries."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Simulate redundancy and failover with two database replicas",
                            "description": "Set up two PostgreSQL instances (or use Docker containers). Configure one as primary and one as a streaming replica. Write a simple script that writes to the primary and reads from the replica. Simulate a primary failure by stopping the primary container, then promote the replica to primary (using `pg_ctl promote`). Update your application to connect to the new primary. Observe that writes can continue after failover. Alternatively, for an app tier, run two instances of your backend behind a load balancer. Stop one instance and confirm that the load balancer stops sending traffic to it (health check), and the remaining instance handles all requests. This gives you hands‑on experience with redundancy and failover, essential for high availability.",
                            "whatToSearch": "PostgreSQL replication failover",
                            "resources": [
                                {
                                    "title": "Failover",
                                    "url": "https://www.digitalocean.com/community/tutorials/what-is-failover",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Implement a circuit breaker and idempotency key in an API",
                            "description": "Write a function that calls an external API (or simulate a flaky service). Implement a circuit breaker with three states: closed (calls allowed), open (calls blocked), half‑open (test call allowed). Use a library like `opossum` (Node) or `circuitbreaker` (Python). Add a retry mechanism that respects the breaker. Then, add an idempotency key to a payment endpoint: accept an `Idempotency-Key` header, store the result of the first successful request, and return the same result for subsequent requests with the same key. Test by sending duplicate requests with the same key and verify that only one order is created. This step teaches you two critical patterns for building resilient, safe systems.",
                            "whatToSearch": "circuit breaker idempotency key implementation",
                            "resources": [
                                {
                                    "title": "Circuit Breaker",
                                    "url": "https://martinfowler.com/bliki/CircuitBreaker.html",
                                    "type": "article"
                                }
                            ]
                        }
                    ],
                    "whatToSearch": "Availability resilience circuit breaker idempotency",
                    "resources": [
                        {
                            "title": "System Design Primer",
                            "url": "https://github.com/donnemartin/system-design-primer",
                            "type": "documentation"
                        }
                    ],
                    "prerequisites": [
                        {
                            "title": "System Design",
                            "roadmapSlug": "system-design"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Redundancy & Failover",
                            "description": "Redundancy means running more than one instance of a component so a single failure does not take down the system. Failover is the process of switching to a standby when the primary fails—can be automatic (e.g. DB replica promotion) or manual. Multi-AZ and multi-region deployments increase availability. For backends, run at least two instances behind a load balancer and use a database with replicas. Understand the trade-off between cost and availability so you can discuss failure modes in system design.",
                            "whatToSearch": "Redundancy failover high availability",
                            "resources": [
                                {
                                    "title": "Failover",
                                    "url": "https://www.digitalocean.com/community/tutorials/what-is-failover",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Circuit Breakers & Idempotency",
                            "description": "A circuit breaker stops calling a failing dependency (e.g. another service or DB) after repeated failures, failing fast instead of timing out. It can later allow a test request to see if the dependency recovered. This prevents cascading failures. Idempotency means performing the same operation multiple times has the same effect as once—critical for retries. Use idempotency keys for payments and mutations so clients can safely retry. Libraries like resilience4j or Polly implement circuit breakers; design your APIs to be idempotent where possible.",
                            "whatToSearch": "Circuit breaker idempotency API retry",
                            "resources": [
                                {
                                    "title": "Circuit Breaker",
                                    "url": "https://martinfowler.com/bliki/CircuitBreaker.html",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                }
            ]
        }
    ]
};
