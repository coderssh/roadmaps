import { Roadmap } from '@/types/roadmap';

export const typescriptRoadmap: Roadmap = {
    slug: 'typescript',
    title: 'TypeScript Roadmap',
    description: 'A practical TypeScript roadmap for frontend, backend, and fullstack roles. Learn real-world patterns, architecture, and best practices used in production projects.',
    type: 'technology',
    introduction: {
        whatIs: 'TypeScript is a typed superset of JavaScript that compiles to plain JavaScript. It adds static types, interfaces, generics, and advanced type system features—catching errors at compile-time instead of runtime. TypeScript is widely used in React, Node.js, Angular, and modern full-stack applications.',
        whyNeeded: 'TypeScript is the de facto standard for large-scale JavaScript projects. It improves code quality, enables better IDE support (autocomplete, refactoring), and makes codebases more maintainable. Most modern frameworks (Next.js, NestJS, Vue) use TypeScript by default. Learning it is essential for front-end, backend, and full-stack roles.',
        technologies: ['Basic Types', 'Functions & Interfaces', 'Classes & Generics', 'Utility Types', 'Modules & Declaration Files', 'Zod & Modern Tooling'],
        introStatement: 'Follow this 8-week roadmap from TypeScript fundamentals to advanced types, modules, and modern ecosystem—with preparation steps and curated resources for each topic.',
    },
    seo: {
        title: 'TypeScript Roadmap for Frontend, Backend & Fullstack Roles | Coders.sh',
        description: 'A practical TypeScript roadmap for frontend, backend, and fullstack roles. Learn real-world patterns, architecture, and best practices used in production projects.',
        keywords: [
            'TypeScript roadmap',
            'learn TypeScript',
            'TypeScript tutorial',
            'TypeScript for beginners',
            'TypeScript course',
            'TypeScript learning path',
            'TypeScript generics',
            'TypeScript interfaces',
            'TypeScript utility types',
            'TypeScript with React',
            'TypeScript with Next.js',
            'TypeScript strict mode',
        ],
        timeRequired: 'P8W',
        dateModified: '2026-03-24',
        faqs: [
            {
                question: 'What is TypeScript?',
                answer: 'TypeScript is a typed superset of JavaScript that compiles to plain JavaScript. It adds static types, interfaces, generics, and tooling-time checks so many bugs are caught before runtime. It runs wherever JavaScript runs and is widely used with React, Node.js, Angular, and full-stack frameworks like Next.js.',
            },
            {
                question: 'How long does it take to learn TypeScript?',
                answer: 'If you already know JavaScript, you can grasp core TypeScript syntax and everyday patterns in a few weeks with consistent practice. Moving from basic comfort to production-ready usage—covering strict mode, generics, utility types, modules, and real framework integration—varies based on your goals, current experience level, and the amount of time you can dedicate. Developers aiming for quick project adoption may progress faster, while those targeting deep type safety and large-scale architecture will take longer.',
            },
            {
                question: 'What will I learn in this TypeScript roadmap?',
                answer: 'You will move from fundamentals (types, functions, interfaces) through classes, generics, utility types, modules, and declaration files, plus modern ecosystem topics like validation with Zod and practical tooling. Content is framed for frontend, backend, and full-stack use so you can apply types where they matter in real products.',
            },
            {
                question: 'Do I need to know JavaScript before TypeScript?',
                answer: 'Yes. TypeScript builds on JavaScript; the compiler erases types and emits JS. You should be comfortable with JavaScript basics (syntax, functions, objects, async, modules) first. This roadmap lists JavaScript as a prerequisite so you are not learning two languages at once.',
            },
            {
                question: 'What is the best way to learn TypeScript?',
                answer: 'Use this roadmap in order, type real code in a small project or your usual stack, and fix compiler errors instead of reaching for `any`. Read the official handbook for edge cases, enable strict mode early when you can, and reuse patterns from your framework’s TypeScript docs so learning stays tied to shipping features.',
            },
            {
                question: 'When should I use TypeScript?',
                answer: 'Use TypeScript when you want safer refactors, clearer contracts between modules, and better editor support—especially in shared codebases, APIs, and UI components. It is optional for tiny scripts but pays off as teams and codebases grow; many employers expect it for modern frontend and Node.js roles.',
            },
            {
                question: 'Is TypeScript hard to learn?',
                answer: 'The basics are approachable if you know JavaScript. The type system has advanced features (conditional types, mapped types, inference edge cases) that take longer to internalize. You do not need to master everything on day one; focus on practical typing for your stack and deepen over time.',
            },
            {
                question: 'Do I need to learn everything in this roadmap?',
                answer: 'No. The roadmap is a full curriculum; your job is to prioritize. Solid fundamentals (types, functions, interfaces, and everyday patterns) matter for almost everyone. After that, follow topics that match your stack and role—for example, frontend developers can go deeper on component and API typing, while backend developers can emphasize modules, validation, and service boundaries. Use goal filters on the roadmap when available, skip or defer sections you will not use soon, and return to advanced topics like complex generics or declaration files when a real project demands them.',
            },
        ],
        coursePrerequisites: [{ name: 'JavaScript', roadmapSlug: 'javascript' }],
    },
    goalWhy: {
        'frontend-dev': 'As a frontend developer, TypeScript can significantly strengthen your ability to build high-quality, maintainable, and scalable user-facing products. This roadmap focuses on practical concepts that directly impact real-world frontend development rather than abstract type theory. You will learn how TypeScript improves component design, state management, API integration, and long-term maintainability in modern frameworks like React, Next.js, and Angular. Emphasis is placed on understanding types through usage—such as typing props, hooks, events, and async data—so your code becomes more predictable and self-documenting. The roadmap also helps you avoid common pitfalls like over-typing or misuse of any, guiding you toward balanced, production-ready patterns. By the end, you will be able to confidently use TypeScript to reduce runtime bugs, improve developer experience, and build portfolio projects that reflect real industry standards.',
        'backend-dev': 'As a backend developer, TypeScript is useful when your services, integrations, or platform decisions depend on long-term reliability and team scalability. This roadmap helps you build enough depth in TypeScript to apply it effectively in production backend scenarios without unnecessary complexity. You will focus on typing APIs, request and response models, database interactions, and service boundaries so contracts between systems remain clear and safe. The roadmap emphasizes real backend concerns such as error handling, validation, configuration management, and async workflows in Node.js environments. You will also learn how TypeScript improves refactoring confidence and collaboration in growing codebases. By following this roadmap, you gain the practical skills needed to design robust backend services, reason about trade-offs, and use TypeScript as a tool for building dependable systems rather than just adding types.',
        'fullstack-dev': 'As a fullstack developer, TypeScript helps you connect product requirements across frontend and backend boundaries using a shared language and consistent mental model. This roadmap gives you the core patterns needed to ship complete, end-to-end features with confidence. You will learn how to share types between frontend and backend, design APIs that align closely with UI needs, and reduce mismatches between data contracts and real usage. The focus remains on practical workflows such as authentication flows, CRUD operations, form handling, and async communication across the stack. The roadmap also highlights how TypeScript improves velocity by catching issues early and simplifying refactors across layers. By the end, you will be able to own features from UI to backend logic, making you more effective in product-driven teams and real-world development environments.',
        'mobile-dev': 'As a mobile developer, TypeScript is not required for native mobile development, but it is commonly used in modern mobile app stacks. Many cross-platform frameworks and tooling ecosystems rely on TypeScript, making it highly relevant in practice. This roadmap keeps your learning practical by focusing on how TypeScript is used in real mobile projects, especially with React Native, shared business logic, and API integration layers. You will learn how typed models improve reliability between mobile apps and backend services, reduce runtime crashes, and make refactoring safer. The emphasis is on transferable concepts that directly improve real app development, collaboration with web teams, and long-term maintainability, without shifting focus away from core mobile fundamentals.',
        'data-analyst': 'As a data analyst, TypeScript is not a core requirement for analysis or modeling, and you can perform most analytical tasks without ever using it. However, this roadmap helps you focus only on the parts of TypeScript that improve reporting, automation, and collaboration with engineering teams. You will learn how TypeScript is used in data-heavy dashboards, internal tools, and frontend-driven reporting systems where data accuracy and structure matter. The emphasis is on understanding typed data models, API responses, and basic scripting patterns that reduce errors in reports and visualizations. This roadmap avoids deep language internals and instead prioritizes practical usage that helps you communicate more effectively with frontend and backend engineers. By following it, TypeScript becomes a supporting skill that improves reliability, reduces misunderstandings around data contracts, and helps you contribute more confidently to production-facing analytics workflows.',
        'data-engineer': 'As a data engineer, TypeScript is not mandatory for building data pipelines, especially if your stack is centered around Python, SQL, or JVM-based tools. That said, this roadmap highlights where TypeScript becomes most valuable when supporting pipelines, services, or internal platform tooling. You will focus on practical TypeScript usage in Node.js services, data ingestion APIs, validation layers, and orchestration tooling where strong typing improves reliability. The roadmap emphasizes clear data contracts, error handling, and maintainable service boundaries rather than frontend-specific patterns. You will also learn how TypeScript helps with long-term maintainability, safer refactoring, and team collaboration in growing codebases. By the end, you gain a focused, job-relevant understanding of TypeScript that supports reliable delivery without distracting you from core data engineering responsibilities.',
        'ml-engineer': 'As an ML engineer, TypeScript is not required for model training, experimentation, or core machine learning workflows, which are typically Python-driven. This roadmap instead shows how TypeScript becomes useful for productionization, system integration, and collaboration with product and engineering teams. You will focus on how TypeScript is used to expose models through APIs, build inference services, validate inputs and outputs, and integrate ML systems into larger applications. The roadmap avoids shifting your focus away from ML fundamentals and instead teaches enough engineering depth to support real-world deployment scenarios. Emphasis is placed on clean interfaces, shared data contracts, and maintainable service code. By following this roadmap, TypeScript becomes a practical bridge between ML experimentation and production systems, helping you ship ML-powered features that are stable, understandable, and team-friendly.',
        'frontend-interviews': 'For frontend interviews, understanding how TypeScript is used in real projects improves your answers and trade-off discussions. This roadmap helps you prepare with practical and interview-relevant knowledge by focusing on real-world usage rather than abstract language features. You will learn how TypeScript is applied in modern frontend codebases to structure components, manage state, type API responses, and reduce runtime errors. The emphasis is on explaining design decisions, understanding when strict typing helps or hurts, and communicating clearly about maintainability and scalability. By following this roadmap, you will be better equipped to discuss real project experiences, justify technical choices, and demonstrate strong frontend engineering judgment during interviews.',
        'backend-interviews': 'For backend interviews, TypeScript knowledge helps when questions involve APIs, architecture, performance, or platform trade-offs. This roadmap strengthens your practical readiness by focusing on how TypeScript is used in real backend systems. You will gain experience reasoning about typed request and response models, service boundaries, async workflows, and error handling in Node.js environments. The roadmap also prepares you to discuss scalability concerns, refactoring strategies, and long-term maintainability with confidence. As a result, you can move beyond syntax-level answers and clearly explain why TypeScript is chosen in backend architectures and how it impacts real production systems.',
        'data-interviews': 'For data interviews, TypeScript is not required in most roles, but understanding the relevant parts can significantly improve your system-level reasoning and the clarity of your answers. This roadmap helps you prioritize only what is most useful for interview scenarios, avoiding unnecessary depth in frontend-specific or advanced language features. You will focus on how TypeScript is used around data systems, such as typing data models, API responses, and validation layers that interact with analytics pipelines or dashboards. The emphasis is on explaining data flow, trade-offs, and integration points with engineering systems rather than writing complex TypeScript code. By following this roadmap, TypeScript becomes a supportive tool that helps you reason about data contracts, collaboration with engineering teams, and real-world system design during interviews.'
    },

    sections: [
        // =========================================================================
        // PHASE 1: TYPESCRIPT BASICS (Weeks 1-3)
        // =========================================================================
        {
            "section": 1,
            "title": "TypeScript Fundamentals",
            "description": "Introduction to TypeScript and Basic Types",
            "topics": [
                {
                    "title": "Getting started with TypeScript",
                    "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": ["Learn Getting started with TypeScript", "Practice Getting started with TypeScript", "Apply Getting started with TypeScript"],
                    "whatToSearch": "What is TypeScript and why use it for JavaScript",
                    "prerequisites": [{ "title": "JavaScript", "roadmapSlug": "javascript" }],
                    "preparationIntro": {
                        "intro": "TypeScript adds static types to JavaScript. Before writing code, understand what it is, why it is popular, and how it fits into modern web development.",
                        "points": ["Understand TypeScript vs JavaScript.", "Learn why teams adopt TypeScript.", "Follow the steps below to prepare."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Read the TypeScript overview",
                            "description": "Start by reading the official TypeScript documentation's 'TypeScript from Scratch' guide. It explains what TypeScript is, how it compiles to JavaScript, and why static typing matters. Pay close attention to the examples that show how TypeScript catches common JavaScript mistakes like typos, missing properties, and incorrect argument types. As you read, try to relate the concepts to code you've written before—think about times you spent hours debugging a simple null error or a mis‑spelled variable. The overview also covers the relationship between TypeScript and JavaScript, emphasizing that any valid JavaScript is also valid TypeScript. This foundational understanding will help you appreciate why TypeScript has become the default choice for large‑scale applications and why it improves team productivity. Take notes on key terms like 'type inference', 'compilation', and 'editor tooling' because you'll encounter them frequently.",
                            "whatToSearch": "TypeScript official documentation overview",
                            "resources": [{ "title": "TypeScript from Scratch", "url": "https://www.typescriptlang.org/docs/handbook/typescript-from-scratch.html", "type": "documentation" }]
                        },
                        {
                            "title": "Explore TypeScript use cases",
                            "description": "Investigate real‑world applications of TypeScript by reading case studies and articles about how companies use it. Focus on how TypeScript is applied in different contexts: frontend frameworks like React and Vue, backend Node.js projects, full‑stack frameworks like Next.js, and even tooling scripts. Look for examples where TypeScript prevented bugs or made refactoring safer. While reading, think about your own projects—would TypeScript have helped avoid issues you encountered? Also explore how TypeScript is used in popular open‑source libraries; many have their types written in .d.ts files or included directly. Understanding the breadth of TypeScript's applicability will give you confidence that learning it is a valuable investment, whether you work on small scripts or large enterprise systems. Write down a few scenarios where you could introduce TypeScript in your current workflow.",
                            "whatToSearch": "TypeScript real world use cases benefits",
                            "resources": [{ "title": "Why TypeScript", "url": "https://www.w3schools.com/typescript/typescript_intro.php", "type": "article" }]
                        }
                    ],
                    "resources": [{ "title": "What is TypeScript?", "url": "https://www.typescriptlang.org/docs/handbook/typescript-from-scratch.html", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "What is TypeScript?",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Explain TypeScript's relationship to JavaScript", "Differentiate between compile‑time and runtime"],
                            "description": "TypeScript is a statically typed superset of JavaScript that compiles down to plain JavaScript. It adds optional type annotations, interfaces, generics, and modern ECMAScript features while keeping the runtime behavior identical to JavaScript. The main value of TypeScript lies in catching type‑related errors early during development, before you ever run the code. It also provides powerful editor tooling like auto‑completion, safe refactoring, and inline documentation. Because it’s a superset, any valid JavaScript code is already valid TypeScript, so you can adopt it incrementally. Large teams use TypeScript to improve code maintainability, reduce bugs, and make the codebase self‑documenting. It’s not a new language but a layer on top of JavaScript that helps you write more predictable and robust applications. The TypeScript compiler (tsc) erases all type information during compilation, so the output JavaScript is clean and runs anywhere JavaScript runs.",
                            "whatToSearch": "what exactly is TypeScript and how does it work",
                            "resources": [{ "title": "TS Overview", "url": "https://www.geeksforgeeks.org/introduction-to-typescript/", "type": "article" }],
                            "preparationSteps": [
                                {
                                    "title": "Watch a video that shows TypeScript in action",
                                    "description": "Find a 10‑15 minute explainer video where the presenter writes a small JavaScript function, then gradually adds types to demonstrate how the compiler catches mistakes like passing a string where a number is expected. Pay attention to how the editor provides instant feedback with red squiggles and suggestions. After watching, open a new folder, create a simple .ts file, and experiment by adding and removing types to see the errors change. This hands‑on approach solidifies the concept that TypeScript works at development time and doesn’t affect the final JavaScript output. The goal is to internalize that TypeScript is a tool for developers, not a runtime constraint.",
                                    "whatToSearch": "TypeScript for beginners video tutorial 2025",
                                    "resources": [{ "title": "TypeScript in 100 Seconds", "url": "https://www.youtube.com/watch?v=zQnBQ4tB3ZA", "type": "video" }]
                                }
                            ]
                        },
                        {
                            "title": "Why is TypeScript useful?",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Identify bugs that TypeScript prevents", "Articulate the benefits of static typing"],
                            "description": "TypeScript’s primary usefulness comes from catching errors at compile time that would otherwise only appear at runtime. Simple typos like mis‑spelling a variable name, passing the wrong argument type to a function, or forgetting to handle null values are caught immediately. This reduces the number of bugs that reach production and cuts down debugging time. Additionally, TypeScript serves as live documentation: the types tell other developers exactly what shape an object should have, what parameters a function expects, and what it returns. Refactoring becomes safer because the compiler will report everywhere that a change breaks existing code. For teams, this means fewer code review comments about missing edge cases and more confidence when merging large changes. Modern IDEs also use TypeScript to provide intelligent autocomplete, jump‑to‑definition, and find‑all‑references, making navigation and understanding of large codebases much easier.",
                            "whatToSearch": "why do developers use TypeScript benefits",
                            "resources": [{ "title": "Why TypeScript", "url": "https://www.w3schools.com/typescript/typescript_intro.php", "type": "article" }],
                            "preparationSteps": [
                                {
                                    "title": "Write a small JavaScript function and then add TypeScript",
                                    "description": "Start with a simple JavaScript function that takes a user object and returns a greeting. Introduce a typo (e.g., user.nam instead of user.name) and run the code to see it fail at runtime. Then rename the file to .ts, add type annotations for the parameter, and observe how the TypeScript compiler immediately flags the typo before you even run the code. Next, intentionally pass a number instead of an object and see the error. This exercise demonstrates how TypeScript catches mistakes early and improves developer confidence. After that, try refactoring the function’s parameter shape – TypeScript will highlight every place that needs updating, showing how it enables safe refactoring.",
                                    "whatToSearch": "TypeScript tutorial refactoring example",
                                    "resources": [{ "title": "TypeScript Playground", "url": "https://www.typescriptlang.org/play", "type": "interactive" }]
                                }
                            ]
                        },
                        {
                            "title": "What can you do with TypeScript?",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Apply TypeScript to real‑world projects", "Choose appropriate frameworks with TypeScript support"],
                            "description": "TypeScript is used everywhere JavaScript is used, but with added safety. You can build type‑safe web applications using frameworks like React, Vue, or Angular, where components, props, and state are fully typed. For backend development, Node.js frameworks like NestJS, Fastify, or Express with TypeScript give you end‑to‑end type safety across API endpoints. Full‑stack frameworks like Next.js and Remix have first‑class TypeScript support, allowing you to share types between server and client. You can also create shared libraries, SDKs, and CLI tools that are easier to maintain and document. TypeScript works great for configuration files (like ESLint, Vite) and even for scripting in build pipelines. It scales from small scripts to large enterprise monorepos, and many companies now adopt it as the default language for new projects because of the long‑term maintainability benefits.",
                            "whatToSearch": "what can I build with TypeScript examples",
                            "resources": [{ "title": "Use Cases", "url": "https://www.typescriptlang.org/", "type": "documentation" }],
                            "preparationSteps": [
                                {
                                    "title": "Build a tiny TypeScript project in your favorite framework",
                                    "description": "Choose a framework you already know (React, Node.js, or even plain HTML). Use the official starter that includes TypeScript (e.g., `create-react-app my-app --template typescript` or `npm init vite@latest my-app -- --template react-ts`). Create a simple component that accepts typed props and displays data fetched from a fake API. Define an interface for the API response and use it to type the state. This will give you hands‑on experience with TypeScript in a real development environment. Pay attention to how the IDE helps you write the code and how the compiler catches mistakes. After you’re comfortable, try adding a form with typed event handlers. This exercise shows you that TypeScript fits naturally into modern development workflows.",
                                    "whatToSearch": "create TypeScript React app step by step",
                                    "resources": [{ "title": "Vite + TypeScript", "url": "https://vitejs.dev/guide/", "type": "documentation" }]
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            "section": 2,
            "title": "Functions & Interfaces",
            "description": "Typing Functions and Object Shapes. This week covers Functions and Interfaces—learners may take 1.5–2 weeks to complete it comfortably.",
            "topics": [
                {
                    "title": "Typing Functions",
                    "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": ["Learn Typing Functions", "Practice Typing Functions", "Apply Typing Functions"],
                    "whatToSearch": "TypeScript function types parameters return",
                    "preparationIntro": {
                        "intro": "Type function parameters and return values. Use optional (?), default, and rest parameters. Function overloads let you define multiple signatures for the same function.",
                        "points": ["Type parameters and return values.", "Use optional, default, and rest parameters.", "Define function overloads when needed."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Write reusable function type aliases",
                            "description": "Start by defining a type alias for a function that takes a number and returns a string: `type Formatter = (value: number) => string`. Then create a function `formatCurrency` that matches this type, and assign it to a variable of type `Formatter`. Next, build a utility function `processNumbers` that accepts an array of numbers and a `Formatter` callback, and returns an array of formatted strings. Implement two different formatters (e.g., `toUSD` and `toPercentage`) and pass them to `processNumbers`. Observe how TypeScript enforces the callback signature. Finally, try passing a function that doesn’t match the signature and watch the compiler error. This exercise will teach you how to define function types, use them as callbacks, and keep your code flexible yet type‑safe.",
                            "whatToSearch": "TypeScript function type alias callback example",
                            "resources": [{ "title": "Function Types", "url": "https://www.typescriptlang.org/docs/handbook/2/functions.html#function-type-expressions", "type": "documentation" }]
                        },
                        {
                            "title": "Design functions with optional and default parameters",
                            "description": "Create a logging function `logMessage(message: string, level?: string, timestamp?: Date)` where `level` is optional and `timestamp` defaults to `new Date()`. Inside the function, use default parameter syntax to assign defaults. Call it with different combinations: only a message, message and level, all three. Notice that `undefined` is treated the same as omission. Then build a user formatting function `formatUser(name: string, age?: number, greeting = \"Hello\")` and test the parameter order (required, optional, default). Pay attention to how TypeScript checks that required parameters come first. This hands‑on practice will help you create APIs that are both flexible and intuitive, while avoiding common pitfalls with optional arguments.",
                            "whatToSearch": "TypeScript optional default parameters order",
                            "resources": [{ "title": "Optional Params", "url": "https://www.typescriptlang.org/docs/handbook/2/functions.html#optional-parameters", "type": "documentation" }]
                        },
                        {
                            "title": "Use rest parameters to handle variable arguments",
                            "description": "Implement a `sum` function that takes a rest parameter `...numbers: number[]` and returns the total. Test it with zero, one, and many arguments. Then write a `logAll` function that accepts a rest parameter of type `any[]` and logs each argument with its type. Combine rest parameters with regular parameters: create a `greetAll` function that takes a required `greeting` and a rest parameter `names: string[]`. Observe how the rest parameter collects all extra arguments. Finally, use the spread operator to pass an array to a rest parameter (e.g., `sum(...myNumbers)`). This will give you confidence in writing variadic functions and handling argument lists elegantly.",
                            "whatToSearch": "TypeScript rest parameters spread operator",
                            "resources": [{ "title": "Rest", "url": "https://www.typescriptlang.org/docs/handbook/2/functions.html#rest-parameters", "type": "documentation" }]
                        },
                        {
                            "title": "Implement function overloads for different input types",
                            "description": "Define an overloaded function `process` with two signatures: `process(x: string): string[]` and `process(x: number): number[]`. Write the implementation that checks the type of `x` and returns an array accordingly. Then call it with both types to see TypeScript infer the correct return type. Next, create an overload that accepts two numbers and returns a number, and another that accepts two strings and returns a string (e.g., addition vs concatenation). Write the implementation that handles both. Notice that the implementation signature must be broad enough to cover all overloads (e.g., `(x: any, y?: any): any`). This will show you how to model complex function behaviors while maintaining precise types.",
                            "whatToSearch": "TypeScript function overloads implementation",
                            "resources": [{ "title": "Overloads", "url": "https://www.typescriptlang.org/docs/handbook/2/functions.html#function-overloads", "type": "documentation" }]
                        },
                        {
                            "title": "Type asynchronous functions and promises",
                            "description": "Define an interface `User` with `id`, `name`, `email`. Write an async function `fetchUser(id: number): Promise<User>` that simulates an API call with `setTimeout` and returns a resolved promise with a user object. Then write another async function that calls `fetchUser` and uses `await` to get the user, wrapping the call in a try/catch for error handling. Next, create a promise‑based function without `async` that returns `Promise<string>` explicitly, and chain `.then()` on it. Observe how TypeScript knows the resolved type. Finally, use the `Awaited` utility type to extract the type of a nested promise. This practice will ensure you understand how to correctly annotate async functions and work with promises safely.",
                            "whatToSearch": "TypeScript async function return type Promise Awaited",
                            "resources": [{ "title": "Async Types", "url": "https://www.typescriptlang.org/docs/handbook/2/functions.html#async-functions", "type": "documentation" }]
                        }
                    ],
                    "resources": [{ "title": "Functions", "url": "https://www.typescriptlang.org/docs/handbook/2/functions.html", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Defining Function Types",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Write reusable function type aliases", "Use function types for callbacks"],
                            "description": "Function types describe the shape of a function: the types of its parameters and the return value. You can write them inline, like `(a: number, b: number) => number`, or create a type alias for reuse: `type MathFunc = (a: number, b: number) => number`. This is particularly useful for callbacks, where you want to enforce that a passed function matches a specific signature. For example, an event handler type might be `(event: MouseEvent) => void`. TypeScript can often infer the return type of a function from its body, but explicitly annotating it can serve as documentation and catch mistakes early. When you define a variable or parameter that should hold a function, using a function type ensures that the function is called correctly. Learning to define and use function types is a cornerstone of writing flexible, type‑safe APIs.",
                            "whatToSearch": "how to define function type in TypeScript",
                            "resources": [{ "title": "Function Types", "url": "https://www.geeksforgeeks.org/typescript-functions/", "type": "article" }]
                        },
                        {
                            "title": "Using Optional and Default Parameters",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Design flexible functions with optional parameters", "Set sensible default values"],
                            "description": "Optional parameters are denoted with a `?` after the parameter name, allowing callers to omit the argument. For example, `greet(name?: string)` means `name` can be a string or `undefined`. Default parameters provide a fallback value when no argument is given, like `greet(name = \"Guest\")`. They are useful for making functions more flexible and reducing overloads. When you use both optional and default parameters, remember that required parameters must come first, then optional ones, then default ones, and finally rest parameters. TypeScript will enforce that you handle optional values correctly, often using type guards or the optional chaining operator. Mastering these patterns helps you write APIs that are easy to use without sacrificing type safety.",
                            "whatToSearch": "TypeScript optional vs default parameters",
                            "resources": [{ "title": "Optional Params", "url": "https://www.w3schools.com/typescript/typescript_functions.php", "type": "article" }]
                        },
                        {
                            "title": "Using Rest Parameters",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Capture variable arguments with rest parameters", "Type‑safe variadic functions"],
                            "description": "Rest parameters allow a function to accept an indefinite number of arguments as an array. They are denoted by three dots (`...`) before the parameter name, like `...numbers: number[]`. Inside the function, the rest parameter is a true array, so you can use array methods like `.map()`, `.reduce()`, or `.forEach()`. This is ideal for functions like `sum` or `concat`. Rest parameters must be the last parameter in the function signature. TypeScript infers the type of the rest parameter as an array of the declared type. They are commonly used in utility functions, event handlers, and libraries that need to handle a variable number of arguments. Understanding rest parameters lets you create more flexible and expressive APIs.",
                            "whatToSearch": "TypeScript rest parameters tutorial",
                            "resources": [{ "title": "Rest", "url": "https://www.typescriptlang.org/docs/handbook/2/functions.html#rest-parameters", "type": "documentation" }]
                        },
                        {
                            "title": "Understanding Function Overloads",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Implement multiple call signatures for a single function", "Use overloads for complex type relationships"],
                            "description": "Function overloads let you define multiple type signatures for the same function implementation. This is useful when a function’s behavior varies based on the type or number of arguments it receives. You write one or more overload signatures (the “external” types) followed by a single implementation signature that must be compatible with all overloads. Overloads are common in libraries where a function can accept different parameter shapes, like `document.createElement` or `fetch`. When you call an overloaded function, TypeScript chooses the first matching signature. However, overloads can be overused; often union types or generic constraints provide a cleaner solution. Learning overloads will help you read complex library definitions and design APIs that are both flexible and precise.",
                            "whatToSearch": "TypeScript function overloads example",
                            "resources": [{ "title": "Overloads", "url": "https://www.geeksforgeeks.org/function-overloading-in-typescript/", "type": "article" }]
                        },
                        {
                            "title": "Typing Promise and Async Functions",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Type‑safe asynchronous code", "Work with Promises and async/await"],
                            "description": "Async functions always return a Promise. The return type of an async function is `Promise<T>`, where `T` is the type of the value you resolve. For example, `async function fetchUser(): Promise<User>` indicates the function returns a promise that resolves to a `User`. You can also type promise‑based functions using the `Promise` generic directly: `function getUser(): Promise<User>`. TypeScript’s `Awaited<T>` utility type can unwrap nested promises. Properly typing asynchronous code ensures that you handle errors and use the resolved values correctly. This is especially important when working with APIs, databases, or any I/O operation. Mastering promise types will make your async flows safer and more predictable.",
                            "whatToSearch": "TypeScript async function return type",
                            "resources": [{ "title": "Async Types", "url": "https://www.typescriptlang.org/docs/handbook/2/functions.html#async-functions", "type": "documentation" }]
                        }
                    ]
                },
                {
                    "title": "Creating Interfaces",
                    "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": ["Learn Creating Interfaces", "Practice Creating Interfaces", "Apply Creating Interfaces"],
                    "whatToSearch": "TypeScript interface object shape",
                    "preparationIntro": {
                        "intro": "Interfaces define object shapes—property names and types. Use optional (?) and readonly. Extend interfaces to build on existing types. Index signatures handle dynamic keys.",
                        "points": ["Define interfaces for object structures.", "Use optional and readonly.", "Extend interfaces and use index signatures."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Define an interface for a domain object",
                            "description": "Model a real‑world entity, like a `Product` with `id: number`, `name: string`, `price: number`, and `category: string`. Write an interface for it. Then write a function `displayProduct(product: Product): string` that formats the product details. Create two objects: one that matches the interface exactly, and one that misses a property or has the wrong type. Pass them to `displayProduct` and observe the errors. Next, create an interface `OrderItem` that references `Product` and adds a `quantity` field. This will show you how interfaces enforce structure and help you think about data shapes in your applications.",
                            "whatToSearch": "TypeScript interface example product",
                            "resources": [{ "title": "Interfaces", "url": "https://www.typescriptlang.org/docs/handbook/2/objects.html", "type": "documentation" }]
                        },
                        {
                            "title": "Add optional properties to handle partial data",
                            "description": "Create a `UserProfile` interface with required fields `username`, `id`, and optional fields `email`, `phone`, `avatar`. Write a function `getProfileInfo(profile: UserProfile)` that safely logs available fields using optional chaining (`?.`) and fallback values (`??`). Then create several objects: one with all fields, one with only required fields, and one with some optional fields. Pass them to the function and verify it works without errors. Try to access a property not defined in the interface and see the error. This teaches you how to design interfaces that reflect optional data and how to handle that data safely in your code.",
                            "whatToSearch": "TypeScript optional property interface optional chaining",
                            "resources": [{ "title": "Optional", "url": "https://www.typescriptlang.org/docs/handbook/2/objects.html#optional-properties", "type": "documentation" }]
                        },
                        {
                            "title": "Use readonly to prevent mutation",
                            "description": "Define an `AppConfig` interface with `readonly apiUrl: string`, `readonly timeout: number`, and `readonly retries: number`. Create a constant `config: AppConfig` with appropriate values. Try to assign a new value to `config.apiUrl` and see the error. Next, define a `Point` interface with `readonly x` and `y`. Write a function that creates a new `Point` with shifted coordinates (returning a new object) instead of mutating the original. Also experiment with `ReadonlyArray<number>` and observe that it prevents `push` and `pop`. This practice will help you build immutable data structures and avoid accidental mutations.",
                            "whatToSearch": "TypeScript readonly property interface",
                            "resources": [{ "title": "Readonly", "url": "https://www.typescriptlang.org/docs/handbook/2/objects.html#readonly-properties", "type": "documentation" }]
                        },
                        {
                            "title": "Extend interfaces to compose types",
                            "description": "Start with a `BaseUser` interface containing `id`, `name`, `email`. Extend it to create `AdminUser` that adds `permissions: string[]` and `role: \"admin\"`. Also extend to `RegularUser` that adds `lastLogin: Date`. Write functions that accept `BaseUser` and try passing both types – note how `AdminUser` can be used where `BaseUser` is expected. Then create a function that specifically accepts `AdminUser` and uses the `permissions` field. Finally, extend a third interface `AuditLog` that combines `AdminUser` with a `logHistory` property. This exercise demonstrates how extension models real‑world specialization and keeps your types DRY.",
                            "whatToSearch": "TypeScript extend interface multiple",
                            "resources": [{ "title": "Extends", "url": "https://www.typescriptlang.org/docs/handbook/2/objects.html#extending-types", "type": "documentation" }]
                        },
                        {
                            "title": "Use index signatures for dynamic keys",
                            "description": "Define a `Cache` interface with an index signature `[key: string]: string`. Implement functions `setCache(cache: Cache, key: string, value: string)` and `getCache(cache: Cache, key: string): string | undefined`. Test it by storing and retrieving values. Then add a known property like `defaultTTL: number` to the interface. Notice the conflict because the index signature expects string values – fix it by using a union `[key: string]: string | number`. This shows you how to handle objects with dynamic property names while still being type‑safe.",
                            "whatToSearch": "TypeScript index signature interface dictionary",
                            "resources": [{ "title": "Index Signatures", "url": "https://www.typescriptlang.org/docs/handbook/2/objects.html#index-signatures", "type": "documentation" }]
                        },
                        {
                            "title": "Combine call signatures with properties",
                            "description": "Create an interface `Multiplier` with a call signature `(a: number, b: number): number` and a property `factor: number`. Then implement an object `double` that satisfies this interface: it is a function that multiplies by 2, and it has a `factor` property set to 2. Use it both as a function (`double(5, 10)`) and as an object (`double.factor`). Extend the interface to include a `reset()` method, and implement an object that fulfills the extended contract. This will give you hands‑on experience with callable objects, which are common in middleware, factories, and utilities.",
                            "whatToSearch": "TypeScript interface call signature",
                            "resources": [{ "title": "Call Signatures", "url": "https://www.typescriptlang.org/docs/handbook/2/functions.html#call-signatures", "type": "documentation" }]
                        },
                        {
                            "title": "Create an interface for a dictionary with known and dynamic keys",
                            "description": "Combine index signatures with explicit properties. Define an interface `Settings` that has a known property `version: string` and an index signature `[key: string]: string | number | boolean`. Then create a settings object that includes `version` and any number of other settings. Write a function `getSetting(settings: Settings, key: string)` that returns the value if it exists. This exercise shows how to model configuration objects that have a fixed set of known keys but also allow arbitrary additional keys, a common pattern in library configurations.",
                            "whatToSearch": "TypeScript index signature with specific properties",
                            "resources": [{ "title": "Index Signatures", "url": "https://www.typescriptlang.org/docs/handbook/2/objects.html#index-signatures", "type": "documentation" }]
                        }
                    ],
                    "resources": [{ "title": "Interfaces", "url": "https://www.typescriptlang.org/docs/handbook/2/objects.html", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Defining Object Shapes",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Design clear contracts for objects", "Use interfaces to document data structures"],
                            "description": "Interfaces define the shape that an object must conform to. They list the names and types of properties, and can also include methods. For example, `interface User { id: number; name: string; }` says any object labeled as `User` must have a numeric `id` and a string `name`. TypeScript checks that objects you assign to that type have exactly those required properties (and no extra ones in certain contexts, like object literals). Interfaces are a fundamental tool for defining contracts in your code, especially when working with APIs, component props, or configuration objects. They are open to extension and can be implemented by classes. By using interfaces, you make your code more self‑documenting and catch mismatches early.",
                            "whatToSearch": "TypeScript interface basic syntax",
                            "resources": [{ "title": "Interface Basics", "url": "https://www.geeksforgeeks.org/typescript-interfaces/", "type": "article" }]
                        },
                        {
                            "title": "Using Optional Properties",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Model optional fields in interfaces", "Handle optional data gracefully"],
                            "description": "Optional properties are denoted with a `?` after the property name, like `email?: string`. This means the property may be present or may be `undefined`. They are essential for representing partial data, such as update payloads or API responses where some fields might be missing. When you work with optional properties, you must check for existence before using them, often with optional chaining (`?.`) or nullish coalescing (`??`). Using optional properties keeps your interfaces flexible without sacrificing type safety. They also help avoid the need for union types like `string | undefined` explicitly, though under the hood that’s what they represent.",
                            "whatToSearch": "TypeScript optional property interface",
                            "resources": [{ "title": "Optional", "url": "https://www.w3schools.com/typescript/typescript_object_types.php", "type": "article" }]
                        },
                        {
                            "title": "Using Readonly Properties",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Prevent accidental mutations with readonly", "Create immutable object shapes"],
                            "description": "Readonly properties are marked with the `readonly` modifier, e.g., `readonly id: number`. Once an object is created, you cannot reassign a readonly property. This is useful for fields that should never change after initialization, like IDs, timestamps, or configuration values. Readonly applies only to the property itself, not to nested objects (for deep immutability you need `Readonly<T>` or `ReadonlyArray<T>`). Using readonly improves code clarity and prevents bugs caused by unintended mutations. In interfaces, it signals that the property is meant to be constant.",
                            "whatToSearch": "TypeScript readonly property interface",
                            "resources": [{ "title": "Readonly", "url": "https://www.typescriptlang.org/docs/handbook/2/objects.html#readonly-properties", "type": "documentation" }]
                        },
                        {
                            "title": "Extending Interfaces",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Compose interfaces through extension", "Build specialized types from base types"],
                            "description": "Interfaces can extend other interfaces using the `extends` keyword. This allows you to build more specific types from a common base without repeating properties. For example, `interface Employee extends Person { salary: number; }` adds a `salary` field to all properties from `Person`. You can extend multiple interfaces by separating them with commas. Extension is a form of type composition and is preferable to deep hierarchies. It helps keep your types DRY and makes relationships between types explicit. Extending also works with classes (implements), but here we focus on interface extension.",
                            "whatToSearch": "TypeScript extend interface",
                            "resources": [{ "title": "Extends", "url": "https://www.geeksforgeeks.org/how-to-extend-an-interface-from-a-class-in-typescript/", "type": "article" }]
                        },
                        {
                            "title": "Using Index Signatures",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Handle dynamic property names", "Create dictionary‑like types"],
                            "description": "Index signatures let you define objects with dynamic property names. For example, `interface Dictionary { [key: string]: number }` means any string key maps to a number value. This is useful for dictionaries, maps, or objects where the set of keys is not known in advance. You can combine index signatures with known properties, but the known properties must be assignable to the index signature type. Index signatures are often used when working with dynamic data like JSON responses, configuration overrides, or caches. While powerful, they should be used carefully because they sacrifice some type safety – TypeScript can’t check individual key names.",
                            "whatToSearch": "TypeScript index signature interface",
                            "resources": [{ "title": "Index Signatures", "url": "https://www.typescriptlang.org/docs/handbook/2/objects.html#index-signatures", "type": "documentation" }]
                        },
                        {
                            "title": "Understanding Call Signatures",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Type callable objects", "Combine callable and property signatures"],
                            "description": "Call signatures allow you to describe functions within interfaces. They are written like `(param1: type, param2: type): returnType`. This is useful when an object is callable (like a function) but also has additional properties. For example, you might have a function `add` that also has a `description` property. Using a call signature, you can define that shape: `interface AddFunction { (a: number, b: number): number; description: string; }`. This is common in libraries where functions have attached utilities. Call signatures can also be used to describe constructor functions with `new` keyword. Mastering call signatures will help you model complex JavaScript patterns in TypeScript.",
                            "whatToSearch": "TypeScript call signature interface",
                            "resources": [{ "title": "Call Signatures", "url": "https://www.typescriptlang.org/docs/handbook/2/functions.html#call-signatures", "type": "documentation" }]
                        }
                    ]
                }
            ]
        },
        {
            "section": 3,
            "title": "Classes & Type Aliases",
            "description": "Object-Oriented TypeScript",
            "topics": [
                {
                    "title": "Using TypeScript Classes",
                    "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Learn Using TypeScript Classes", "Practice Using TypeScript Classes", "Apply Using TypeScript Classes"],
                    "whatToSearch": "TypeScript class access modifiers",
                    "preparationIntro": {
                        "intro": "TypeScript classes add type annotations to properties and methods. Use public, private, protected for visibility. Implement interfaces and use abstract classes for base types.",
                        "points": ["Define typed classes.", "Use access modifiers.", "Implement interfaces and abstract classes."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Build a typed class with constructor parameter properties",
                            "description": "Create a class `User` that takes `id: number` and `name: string` in the constructor. Instead of manually declaring properties and assigning them, use parameter properties: `constructor(public id: number, public name: string) {}`. This automatically creates and assigns the properties. Then add a method `greet(): string` that returns a greeting using `this.name`. Instantiate the class and call the method. Next, create a subclass `Admin` that extends `User` and adds a `permissions: string[]` property. Use `super` to pass the base parameters. Experiment with accessing properties from both classes. This will teach you how to define classes with types, use parameter properties for cleaner code, and leverage inheritance.",
                            "whatToSearch": "TypeScript parameter properties class example",
                            "resources": [{ "title": "Class Basics", "url": "https://www.geeksforgeeks.org/typescript-classes/", "type": "article" }]
                        },
                        {
                            "title": "Control visibility with access modifiers",
                            "description": "Enhance the `User` class by marking `id` as `private` and `name` as `protected`. Add a public method `getName()` that returns the name. Create an `Admin` subclass and try to access `id` and `name` from within the subclass – `id` should be inaccessible, `name` should be accessible. Then try to access them from an instance outside the class to see the errors. Also add a `private` method `validate()` that checks the name length, and call it from the constructor. Finally, experiment with TypeScript’s `#` private fields (e.g., `#secret`) to see the difference between compile‑time and runtime privacy. This exercise will help you understand encapsulation and the different levels of visibility.",
                            "whatToSearch": "TypeScript private protected public difference",
                            "resources": [{ "title": "Modifiers", "url": "https://www.w3schools.com/typescript/typescript_classes.php", "type": "article" }]
                        },
                        {
                            "title": "Enforce contracts with interface implementation",
                            "description": "Define an interface `Identifiable` with `id: number` and `getName(): string`. Then modify the `User` class to implement this interface. TypeScript will require the class to have both an `id` property and a `getName` method. Add them if they’re missing. Then create another class `Product` that also implements `Identifiable`. Write a function `printId(item: Identifiable)` that logs the item’s id. Pass instances of `User` and `Product` to it. Next, implement multiple interfaces: define `Timestamps` with `createdAt: Date` and have `User` implement both. This demonstrates how interfaces enforce contracts and make your code more flexible.",
                            "whatToSearch": "TypeScript class implements interface example",
                            "resources": [{ "title": "Implements", "url": "https://www.typescriptlang.org/docs/handbook/2/classes.html#implements-clauses", "type": "documentation" }]
                        },
                        {
                            "title": "Design a base structure with abstract classes",
                            "description": "Create an abstract class `Animal` with an abstract method `makeSound(): void` and a concrete method `move(): void` that logs a default message. Then create two subclasses `Dog` and `Cat` that implement `makeSound`. Try to instantiate `Animal` directly and see the error – you must use the subclasses. Add a constructor to `Animal` that takes a `name` and stores it as a protected property. In the subclasses, call `super(name)`. Then override `move` in one subclass to change behavior. This will teach you how abstract classes provide shared implementation while forcing subclasses to implement certain methods, a common pattern in frameworks and libraries.",
                            "whatToSearch": "TypeScript abstract class example",
                            "resources": [{ "title": "Abstract", "url": "https://www.geeksforgeeks.org/abstract-classes-in-typescript/", "type": "article" }]
                        }
                    ],
                    "resources": [{ "title": "Classes", "url": "https://www.typescriptlang.org/docs/handbook/2/classes.html", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Creating Classes with Types",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Define type‑safe classes with properties and methods", "Use parameter properties for concise initialization"],
                            "description": "In TypeScript, classes combine the traditional object‑oriented features with static typing. You can annotate class properties with types like `name: string;` and methods with typed parameters and return values. The constructor can use parameter properties (e.g., `constructor(public name: string)`) to automatically declare and assign properties, reducing boilerplate. TypeScript also enforces that you initialize properties either at declaration or in the constructor. When compiled, classes become standard JavaScript constructor functions and prototypes, so they work everywhere. Using typed classes gives you the benefits of encapsulation and type checking while still using familiar OOP patterns. Mastering this will help you structure large applications and integrate with frameworks like Angular or NestJS that heavily rely on classes.",
                            "whatToSearch": "TypeScript class with typed properties and constructor",
                            "resources": [{ "title": "Class Basics", "url": "https://www.geeksforgeeks.org/typescript-classes/", "type": "article" }]
                        },
                        {
                            "title": "Using Access Modifiers",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Control visibility of class members", "Distinguish between public, private, protected"],
                            "description": "Access modifiers in TypeScript control where a class member (property or method) can be accessed. `public` is the default and allows access from anywhere. `private` restricts access to the class itself, preventing subclasses or external code from touching it. `protected` allows access within the class and its subclasses but not from outside. These modifiers are enforced by the TypeScript compiler, not at runtime (except when targeting ES2022 and using `#` private fields). They are essential for encapsulation, ensuring that internal details are hidden and only the intended API is exposed. Using them makes your code more maintainable and reduces unintended dependencies. You can also use the `readonly` modifier to prevent reassignment after initialization. Understanding these will help you design clear and safe class interfaces.",
                            "whatToSearch": "TypeScript private protected public difference",
                            "resources": [{ "title": "Modifiers", "url": "https://www.w3schools.com/typescript/typescript_classes.php", "type": "article" }]
                        },
                        {
                            "title": "Implementing Interfaces",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Enforce class structure with interfaces", "Implement multiple interfaces for flexible contracts"],
                            "description": "When a class implements an interface, you’re telling TypeScript that the class must have all the members declared in that interface. This is a powerful way to enforce a contract across different classes. For example, you can define a `Repository` interface with `find(id: number): User` and then have a `UserRepository` class that implements it. The compiler will verify that the class has the required methods with the correct signatures. You can also implement multiple interfaces, which is useful when a class needs to fulfill several roles (e.g., `Serializable` and `Comparable`). Using interfaces with classes promotes loose coupling and makes it easier to swap implementations, especially in dependency injection scenarios. This is a foundational pattern in clean architecture and large‑scale TypeScript projects.",
                            "whatToSearch": "TypeScript class implements multiple interfaces",
                            "resources": [{ "title": "Implements", "url": "https://www.typescriptlang.org/docs/handbook/2/classes.html#implements-clauses", "type": "documentation" }]
                        },
                        {
                            "title": "Using Abstract Classes",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Share code with abstract base classes", "Force subclasses to implement specific methods"],
                            "description": "Abstract classes are base classes that cannot be instantiated directly. They can contain both concrete methods (with implementation) and abstract methods (without implementation). Subclasses must implement all abstract methods, but they inherit the concrete ones. This is useful when you have a common set of functionality that you want to share, but you need to leave some parts to be filled in by specific subclasses. Abstract classes are different from interfaces because they can hold state (properties) and provide default behavior. In TypeScript, abstract classes are often used in frameworks (like Angular services) and for defining common algorithms (Template Method pattern). They combine the benefits of inheritance with the flexibility of polymorphism.",
                            "whatToSearch": "TypeScript abstract class vs interface",
                            "resources": [{ "title": "Abstract", "url": "https://www.geeksforgeeks.org/abstract-classes-in-typescript/", "type": "article" }]
                        }
                    ]
                },
                {
                    "title": "Creating Type Aliases",
                    "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Learn Creating Type Aliases", "Practice Creating Type Aliases", "Apply Creating Type Aliases"],
                    "whatToSearch": "TypeScript type alias union intersection",
                    "preparationIntro": {
                        "intro": "Type aliases create reusable type names. Union (|) allows multiple types; intersection (&) combines types. Use for unions, primitives, and complex object types.",
                        "points": ["Define types with type.", "Use union (|) and intersection (&).", "Prefer type for unions, interface for objects (convention)."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create type aliases for reusable type definitions",
                            "description": "Start by defining a type alias for a primitive: `type UserId = string | number`. Use it as a parameter type in a function `fetchUser(id: UserId)`. Then define an object type: `type Point = { x: number; y: number }`. Create a function that calculates distance between two points. Next, define a type that combines them: `type UserLocation = { userId: UserId; location: Point }`. Experiment with using these aliases across multiple functions. This will show you how type aliases reduce duplication and make your code more expressive. Then create a recursive type: `type TreeNode = { value: number; children?: TreeNode[] }` and write a function to traverse it. This demonstrates the power of type aliases for complex data structures.",
                            "whatToSearch": "TypeScript type alias example",
                            "resources": [{ "title": "Type Aliases", "url": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#type-aliases", "type": "documentation" }]
                        },
                        {
                            "title": "Compare and contrast type aliases with interfaces",
                            "description": "Create both a type alias and an interface for the same object shape: `type UserType = { name: string }` and `interface UserInterface { name: string }`. Show that they can be used interchangeably. Then extend the interface using `extends` and the type using intersection (`&`). Try to add a property to the interface via declaration merging (re‑declare the interface with an extra field) – this works for interfaces but not for types. Then create a union type `type Status = \"active\" | \"inactive\"` and a tuple type `type Coordinate = [number, number]` – these cannot be expressed with interfaces. This exercise will help you understand the strengths of each and when to choose one over the other, a common interview question and practical design decision.",
                            "whatToSearch": "TypeScript type vs interface difference",
                            "resources": [{ "title": "Type vs Interface", "url": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#differences-between-type-aliases-and-interfaces", "type": "documentation" }]
                        },
                        {
                            "title": "Combine multiple possibilities with union types",
                            "description": "Define a union type `Response` as `{ status: \"success\"; data: string } | { status: \"error\"; error: Error }`. Write a function that handles this union: use a type guard with `response.status === \"success\"` to safely access `data` or `error`. Then create a union of primitive types: `type ID = string | number`. Write a function that accepts an ID and uses `typeof` to handle each case. Experiment with discriminated unions by adding a common `kind` property to different object shapes. This will teach you how to model scenarios where a value can be one of several types and how to narrow them safely, a pattern essential for handling API responses and complex state.",
                            "whatToSearch": "TypeScript union type discriminated union example",
                            "resources": [{ "title": "Union", "url": "https://www.w3schools.com/typescript/typescript_union_types.php", "type": "article" }]
                        },
                        {
                            "title": "Narrow types safely with type guards",
                            "description": "Write a function that takes a parameter of type `string | number` and uses `typeof` to decide whether to treat it as a string or number. Then create a custom type guard: `function isString(value: unknown): value is string { return typeof value === \"string\"; }`. Use it in an if block. Next, use `instanceof` to narrow between `Date` and `string`. Finally, build a discriminated union of shapes: `type Shape = { kind: \"circle\"; radius: number } | { kind: \"rectangle\"; width: number; height: number }`. Write a function that calculates area by checking `kind`. This will give you confidence in writing code that safely handles different types at runtime while keeping TypeScript happy.",
                            "whatToSearch": "TypeScript type guard custom discriminator",
                            "resources": [{ "title": "Narrowing", "url": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html", "type": "documentation" }]
                        },
                        {
                            "title": "Combine types with intersection types",
                            "description": "Define two types: `Person` with `name: string` and `Employee` with `salary: number`. Create an intersection type `EmployeePerson = Person & Employee`. Instantiate an object that satisfies both. Then write a function that takes `EmployeePerson` and accesses both properties. Next, use intersection to combine object types with a common property: `type Timestamped = { createdAt: Date }` and intersect it with `User`. Then try to intersect two types that have conflicting property types (e.g., `{ id: string }` and `{ id: number }`) and see that the resulting type is `never`. This will teach you how intersections are used to compose types, a common pattern for mixins and extending types.",
                            "whatToSearch": "TypeScript intersection type example",
                            "resources": [{ "title": "Intersection", "url": "https://www.typescriptlang.org/docs/handbook/2/objects.html#intersection-types", "type": "documentation" }]
                        }
                    ],
                    "resources": [{ "title": "Type Aliases", "url": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#type-aliases", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Defining Custom Types",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Create reusable type aliases for complex structures", "Distinguish between type and interface use cases"],
                            "description": "Type aliases give you a way to give a name to any type, whether it’s a primitive, union, tuple, function, or object. For example, `type Name = string;` or `type Coordinates = [number, number];`. They are especially useful for reducing repetition: instead of writing `string | number` everywhere, you can write `type ID = string | number`. Type aliases can be recursive (e.g., for trees) and can capture complex conditional types. They are not open to extension (unlike interfaces) but excel at representing unions, intersections, and mapped types. In the TypeScript community, a common convention is to use interfaces for object shapes that are meant to be extended, and types for everything else, especially unions and tuples. Mastering type aliases is key to writing clean, maintainable TypeScript code.",
                            "whatToSearch": "TypeScript type alias vs interface use cases",
                            "resources": [{ "title": "Type Alias", "url": "https://www.geeksforgeeks.org/typescript-type-aliases/", "type": "article" }]
                        },
                        {
                            "title": "Type vs Interface",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Choose between type and interface based on use case", "Understand declaration merging and extension"],
                            "description": "Both types and interfaces can describe objects, but they have different capabilities. Interfaces are extendable via `extends` and support declaration merging (adding properties later). This makes them ideal for public APIs and libraries. Types can represent unions, intersections, primitives, tuples, and mapped types, which interfaces cannot. For object types, the choice often comes down to preference, but knowing the differences helps you pick the right tool. In many codebases, interfaces are used for object shapes that are part of a public contract, while types are used for utility types, union types, and complex transformations. Understanding this distinction is important for writing expressive and future‑proof code.",
                            "whatToSearch": "TypeScript type alias vs interface performance",
                            "resources": [{ "title": "Type vs Interface", "url": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#differences-between-type-aliases-and-interfaces", "type": "documentation" }]
                        },
                        {
                            "title": "Using Union Types",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Model values that can be one of several types", "Narrow unions with type guards"],
                            "description": "Union types allow a value to be one of several types, separated by a pipe (`|`). They are perfect for representing states like loading/error/success, or inputs that can be either a string or a number. For example, `type Status = \"pending\" | \"completed\" | \"failed\"`. When you have a union, TypeScript will only let you access properties that are common to all types in the union. To use type‑specific properties, you need to narrow the union using `typeof`, `instanceof`, or a discriminated property. This encourages you to handle all cases explicitly, leading to more robust code. Union types are a cornerstone of TypeScript’s type system and are heavily used in error handling, API responses, and configuration.",
                            "whatToSearch": "TypeScript union type narrowing techniques",
                            "resources": [{ "title": "Union", "url": "https://www.w3schools.com/typescript/typescript_union_types.php", "type": "article" }]
                        },
                        {
                            "title": "Type Guards and Narrowing",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Write custom type predicates", "Use built‑in narrowing for safer code"],
                            "description": "Type narrowing is how TypeScript refines the type of a variable based on runtime checks. Built‑in narrowings include `typeof`, `instanceof`, `in`, and equality checks. For example, `if (typeof x === \"string\")` narrows `x` to `string`. You can also define custom type guards: functions that return `value is Type`. This is useful for checking complex shapes, like `function isUser(obj: any): obj is User { return \"name\" in obj; }`. Type guards allow you to create safe functions that assert types, and TypeScript uses them to narrow types in subsequent code. Discriminated unions combine a common literal property with type guards to create exhaustive checks, ensuring all cases are handled. Mastering narrowing is essential for writing code that handles dynamic data safely.",
                            "whatToSearch": "TypeScript custom type guard discriminated union",
                            "resources": [{ "title": "Narrowing", "url": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html", "type": "documentation" }]
                        },
                        {
                            "title": "Using Intersection Types",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Combine types with intersection (&)", "Create mixins and extended types"],
                            "description": "Intersection types combine multiple types into one. For object types, the resulting type has all properties from each constituent type. For example, `type Admin = Person & { permissions: string[] }` creates a type with all `Person` properties plus `permissions`. Intersections are often used to compose types, especially when you need to merge several interfaces. They also work with unions, but be cautious: `(A | B) & C` distributes. Intersection types can also be used to combine function types or to enforce that a value satisfies multiple constraints. They are a powerful tool for type composition and are frequently used in utility types and higher‑order functions. Understanding intersections helps you build flexible, reusable type definitions.",
                            "whatToSearch": "TypeScript intersection type vs extends",
                            "resources": [{ "title": "Intersection", "url": "https://www.typescriptlang.org/docs/handbook/2/objects.html#intersection-types", "type": "documentation" }]
                        }
                    ]
                }
            ]
        },

        // =========================================================================
        // PHASE 2: ADVANCED TYPES (Weeks 4-6)
        // =========================================================================
        {
            "section": 4,
            "title": "Generics",
            "description": "Creating Reusable Type-Safe Components",
            "topics": [
                {
                    "title": "Understanding Generics",
                    "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Learn Understanding Generics", "Practice Understanding Generics", "Apply Understanding Generics"],
                    "whatToSearch": "TypeScript generics type parameters",
                    "preparationIntro": {
                        "intro": "Generics let you write reusable, type-safe code that works with any type. Use type parameters <T> in functions, classes, and interfaces. Constrain types with extends when needed.",
                        "points": ["Create generic functions and classes.", "Use constraints (extends).", "Work with multiple type parameters."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Build a generic identity function and explore inference",
                            "description": "Start by writing a generic function `identity<T>(value: T): T { return value; }`. Call it with different types: a string, a number, an object. Notice that TypeScript infers `T` from the argument. Then try calling it with an explicit type: `identity<string>(\"hello\")`. Next, create a generic function that works with arrays: `function firstElement<T>(arr: T[]): T { return arr[0]; }`. Test it with arrays of different types. Then create a function that returns a tuple of two values: `function pair<A, B>(a: A, b: B): [A, B] { return [a, b]; }`. Observe how TypeScript preserves the types. This will give you a solid understanding of how generics capture and preserve type information across function boundaries, enabling you to write truly reusable utilities.",
                            "whatToSearch": "TypeScript generic function example with inference",
                            "resources": [{ "title": "Generics", "url": "https://www.typescriptlang.org/docs/handbook/2/generics.html", "type": "documentation" }]
                        },
                        {
                            "title": "Restrict generic parameters with constraints",
                            "description": "Create a generic function `logLength<T extends { length: number }>(item: T): T { console.log(item.length); return item; }`. This ensures that whatever type `T` is, it must have a `length` property. Test it with strings, arrays, and custom objects that have a length, then try with a number to see the error. Next, create a function that accesses a property key: `function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] { return obj[key]; }`. Use it with an object and a valid key, then try with an invalid key to see the error. This exercise will show you how constraints make generics both flexible and safe by allowing you to assume certain capabilities while still remaining generic.",
                            "whatToSearch": "TypeScript generic constraints keyof example",
                            "resources": [{ "title": "Constraints", "url": "https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints", "type": "documentation" }]
                        },
                        {
                            "title": "Create a generic class for a data container",
                            "description": "Define a generic class `Stack<T>` with a private array of `T[]`, and methods `push(item: T): void`, `pop(): T | undefined`, and `peek(): T | undefined`. Instantiate it as `Stack<number>` and `Stack<string>` and verify that types are enforced. Then create a generic repository class `Repository<T>` that stores items by id, with `find(id: number): T | undefined` and `save(item: T): void`. Use it with different entity types. Observe how the type parameter flows through the class methods. This will help you understand how generics make classes reusable without sacrificing type safety, a pattern common in data access layers and state management.",
                            "whatToSearch": "TypeScript generic class repository example",
                            "resources": [{ "title": "Generic Classes", "url": "https://www.w3schools.com/typescript/typescript_basic_generics.php", "type": "article" }]
                        },
                        {
                            "title": "Handle multiple type parameters in functions and interfaces",
                            "description": "Write a generic function `merge<A, B>(objA: A, objB: B): A & B { return { ...objA, ...objB }; }`. Use it to merge two objects with different shapes and see the resulting intersection type. Then create a generic function `mapArray<T, U>(arr: T[], fn: (item: T) => U): U[]`. Use it with an array of strings to convert to numbers, or with an array of objects to extract a property. Also create a generic interface `KeyValuePair<K, V>` with `key: K` and `value: V`. Then use it as `KeyValuePair<string, number>`. This practice will prepare you for scenarios where input and output types differ, common in API transformers and React components.",
                            "whatToSearch": "TypeScript multiple generic parameters map function",
                            "resources": [{ "title": "Multiple Generics", "url": "https://www.geeksforgeeks.org/typescript-generics/", "type": "article" }]
                        },
                        {
                            "title": "Understand and control generic inference",
                            "description": "Write a function `createTuple<T, U>(a: T, b: U): [T, U]`. Call it with mixed types and see how inference works. Then create a more complex case: `function combine<T, U>(a: T, b: U): { a: T; b: U }`. Observe that inference picks the most specific types. Next, deliberately make inference fail by writing a function that uses the generic type only in the return position but not in parameters. Then fix it by adding a parameter that uses the generic. Finally, use explicit type arguments: `combine<string, number>(\"hello\", 42)`. This will help you understand when TypeScript can infer types and when you need to be explicit, a key skill for debugging generic code.",
                            "whatToSearch": "TypeScript generic type inference rules",
                            "resources": [{ "title": "Type Inference", "url": "https://www.typescriptlang.org/docs/handbook/2/generics.html#inference", "type": "documentation" }]
                        }
                    ],
                    "resources": [{ "title": "Generics", "url": "https://www.typescriptlang.org/docs/handbook/2/generics.html", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Creating Generic Functions",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Write functions that preserve input types", "Use generics to create reusable utilities"],
                            "description": "Generic functions allow you to write code that works with any type while still maintaining type safety. The syntax `<T>(param: T): T` creates a type parameter `T` that captures the type of the argument and uses it for the return type. This is the foundation for many utility functions like identity, wrappers, and transformers. TypeScript usually infers `T` from the argument, so you rarely need to specify it explicitly. You can also have multiple type parameters, like `<T, U>(a: T, b: U): [U, T]` for swapping. Generic functions are essential for building libraries and reusable components because they adapt to the types of the callers without losing information. Mastering them will help you create APIs that are both flexible and strongly typed.",
                            "whatToSearch": "TypeScript generic function syntax and inference",
                            "resources": [{ "title": "Generic Functions", "url": "https://www.geeksforgeeks.org/typescript-generics/", "type": "article" }]
                        },
                        {
                            "title": "Creating Generic Classes",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Design reusable containers with generics", "Preserve type information across class methods"],
                            "description": "Generic classes allow you to define a class that works with a variety of types while ensuring consistency across all its methods. You declare the type parameter after the class name, e.g., `class Box<T> { value: T; constructor(v: T) { this.value = v; } }`. The type `T` is then used throughout the class. This is ideal for data structures like stacks, queues, or repositories. When you instantiate a generic class, you specify the type (or let inference work). Note that static members cannot reference the class type parameter because they exist outside the instance scope. Generic classes are a powerful way to encapsulate behavior that depends on a type, reducing duplication and increasing safety.",
                            "whatToSearch": "TypeScript generic class example",
                            "resources": [{ "title": "Generic Classes", "url": "https://www.w3schools.com/typescript/typescript_basic_generics.php", "type": "article" }]
                        },
                        {
                            "title": "Using Generic Constraints",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Limit generic types to specific shapes", "Access properties safely with keyof constraints"],
                            "description": "Generic constraints let you restrict what types can be used as type arguments. Use `T extends SomeType` to require that `T` is assignable to `SomeType`. This is useful when you need to access properties or methods that only exist on a certain subset of types. For example, `T extends { length: number }` ensures you can read `.length`. You can also use `keyof` to create constraints on property keys, like `K extends keyof T`, which is essential for typed property accessors. Constraints strike a balance between flexibility and safety, allowing you to write generic code that still knows something about the types it works with.",
                            "whatToSearch": "TypeScript generic constraints keyof",
                            "resources": [{ "title": "Constraints", "url": "https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints", "type": "documentation" }]
                        },
                        {
                            "title": "Using Multiple Type Parameters",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Transform one type to another with generics", "Handle independent generic parameters"],
                            "description": "Many functions need more than one generic parameter to capture relationships between inputs and outputs. For example, `map<T, U>(arr: T[], fn: (item: T) => U): U[]` uses `T` for the array element type and `U` for the transformed type. You can also have independent parameters that don’t interact, like `function pair<T, U>(a: T, b: U): [T, U]`. TypeScript infers each parameter separately. Multiple type parameters are common in React components (props and state), API clients (request and response), and functional programming utilities. They give you fine‑grained control over how types flow through your code.",
                            "whatToSearch": "TypeScript multiple generic parameters map",
                            "resources": [{ "title": "Multiple Generics", "url": "https://www.geeksforgeeks.org/typescript-generics/", "type": "article" }]
                        },
                        {
                            "title": "Generic Type Inference",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Understand when TypeScript infers generic types", "Use explicit type arguments when needed"],
                            "description": "TypeScript is usually very good at inferring generic type parameters from the arguments you pass. For example, calling `identity(\"hello\")` infers `T` as `string`. Inference works from parameters, return statements, and even contextual types. However, there are cases where inference fails, such as when the generic type appears only in the return position or when TypeScript can’t choose between two possible inferences. In those cases, you can provide explicit type arguments, like `identity<string>(\"hello\")`. Understanding inference helps you write generic code that just works without manual annotations, and also helps you debug when you get unexpected errors. It’s a key skill for effective TypeScript development.",
                            "whatToSearch": "TypeScript generic type inference rules",
                            "resources": [{ "title": "Type Inference", "url": "https://www.typescriptlang.org/docs/handbook/2/generics.html#inference", "type": "documentation" }]
                        }
                    ]
                },
                {
                    "title": "Using Generic Interfaces",
                    "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Learn Using Generic Interfaces", "Practice Using Generic Interfaces", "Apply Using Generic Interfaces"],
                    "whatToSearch": "TypeScript generic interface",
                    "preparationIntro": {
                        "intro": "Interfaces can have type parameters. Use for generic containers, API responses, and reusable contracts. Default type parameters provide fallbacks when not specified.",
                        "points": ["Define generic interfaces.", "Use default generic types."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Define a generic interface for API responses",
                            "description": "Create an interface `ApiResponse<T>` with `data: T`, `status: number`, and `message: string`. Then write a function `fetchData<T>(url: string): Promise<ApiResponse<T>>` that simulates fetching data. Use it with `User` and `Product` types. Notice how the interface preserves the type of the `data` field. Then extend the interface to `PaginatedResponse<T>` with `items: T[]` and `total: number`. This exercise will show you how generic interfaces can model recurring patterns in your application, reducing duplication and ensuring consistency.",
                            "whatToSearch": "TypeScript generic interface API response",
                            "resources": [{ "title": "Generic Interfaces", "url": "https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-types", "type": "documentation" }]
                        },
                        {
                            "title": "Add default generic types for convenience",
                            "description": "Define an interface `Optional<T = unknown>` with a property `value: T | null`. Then use it without specifying the generic, e.g., `const opt: Optional = { value: null }`. Provide a specific type when needed: `const strOpt: Optional<string> = { value: \"hello\" }`. Next, create an interface `Response<TData = any, TError = Error>` that defaults to `any` for data and `Error` for error. Use it in a function that returns `Response<User>`. Default types make your APIs more ergonomic by assuming sensible defaults while still allowing customization when needed.",
                            "whatToSearch": "TypeScript generic interface default type",
                            "resources": [{ "title": "Defaults", "url": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-3.html#generic-parameter-defaults", "type": "documentation" }]
                        }
                    ],
                    "resources": [{ "title": "Generic Interfaces", "url": "https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-types", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Defining Generic Interfaces",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Create flexible contracts with generic interfaces", "Model reusable patterns like Result and Optional"],
                            "description": "Generic interfaces allow you to define contracts that depend on one or more type parameters. For example, `interface Repository<T> { find(id: number): T; save(entity: T): void; }` creates a repository that works with any entity type. This is extremely powerful for building reusable components, libraries, and frameworks. Generic interfaces can extend other generic interfaces, inherit from them, and even be used in combination with type constraints. Common patterns include `Result<T, E>`, `Option<T>`, `ApiResponse<T>`, and `Mapper<Input, Output>`. By mastering generic interfaces, you’ll be able to design APIs that are both type‑safe and highly reusable, reducing boilerplate and increasing maintainability.",
                            "whatToSearch": "TypeScript generic interface design patterns",
                            "resources": [{ "title": "Interface Generics", "url": "https://www.geeksforgeeks.org/how-to-use-generic-types-with-interfaces-in-typescript/", "type": "article" }]
                        },
                        {
                            "title": "Using Default Generic Types",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Provide fallback types for optional generics", "Simplify generic usage with defaults"],
                            "description": "Default generic types allow you to specify a fallback type when the user doesn’t provide one. This is especially useful in libraries where you want to offer flexibility without forcing the user to specify a type for every use. For instance, `interface Options<T = Record<string, unknown>>` can be used with or without a type argument. Defaults also help with backwards compatibility when you introduce a new generic parameter. They can refer to other type parameters, like `interface Tree<T, U = T>`. Using default types correctly makes your APIs more approachable and reduces cognitive load for developers consuming your types.",
                            "whatToSearch": "TypeScript default generic type parameter",
                            "resources": [{ "title": "Defaults", "url": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-3.html#generic-parameter-defaults", "type": "documentation" }]
                        }
                    ]
                }
            ]
        },
        {
            "section": 5,
            "title": "Utility Types & Mapped Types",
            "description": "Advanced Type Transformations",
            "topics": [
                {
                    "title": "Using Built-in Utility Types",
                    "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Learn Using Built-in Utility Types", "Practice Using Built-in Utility Types", "Apply Using Built-in Utility Types"],
                    "whatToSearch": "TypeScript utility types Partial Pick Omit",
                    "preparationIntro": {
                        "intro": "Utility types transform existing types. Partial, Required, Pick, Omit, Record, ReturnType, Awaited, Exclude, and Extract are built-in. Use them to derive types without duplicating definitions.",
                        "points": ["Use Partial, Required, Pick, Omit.", "Use Record, Readonly, ReturnType, Parameters.", "Use Awaited for promises, Exclude and Extract for unions."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Make all properties optional with Partial and Required",
                            "description": "Start with an interface `User` containing `id`, `name`, `email`. Use `Partial<User>` to create a type suitable for updates. Write a function `updateUser(id: number, updates: Partial<User>)` that accepts only the fields you want to change. Inside, merge the updates with the existing user. Then use `Required<Partial<User>>` to ensure that after applying defaults, all fields become required. Experiment by passing an empty object to the update function and see that TypeScript allows it. Finally, try to use `Required<User>` on a user with optional fields and observe how it forces you to provide everything. This hands‑on approach will help you understand how Partial and Required are used in real‑world scenarios like form handling, PATCH requests, and configuration defaults.",
                            "whatToSearch": "TypeScript Partial vs Required real world example",
                            "resources": [{ "title": "Partial Required", "url": "https://www.geeksforgeeks.org/typescript-utility-types/", "type": "article" }]
                        },
                        {
                            "title": "Select or exclude specific properties with Pick and Omit",
                            "description": "Define a `User` interface with many fields: `id`, `name`, `email`, `password`, `createdAt`. Use `Pick<User, \"id\" | \"name\">` to create a public profile type. Write a function `displayPublicProfile(user: Pick<User, \"id\" | \"name\">)` that only uses those fields. Then use `Omit<User, \"password\">` to create a type for API responses that exclude sensitive data. Try to build a type that picks all fields except `password` and `createdAt` using `Omit`. Next, combine `Pick` and `Omit` with `keyof` to create dynamic subsets. This will teach you how to derive lean types from rich models, ensuring you never accidentally expose private data and that your functions only receive the data they need.",
                            "whatToSearch": "TypeScript Pick Omit example API response",
                            "resources": [{ "title": "Pick Omit", "url": "https://www.w3schools.com/typescript/typescript_utility_types.php", "type": "article" }]
                        },
                        {
                            "title": "Build dictionaries and immutable objects with Record and Readonly",
                            "description": "Use `Record<string, number>` to create a type for a mapping of employee names to their scores. Write a function that aggregates scores and returns a `Record<string, number>`. Then create a type `Readonly<Record<string, string>>` for a configuration object that cannot be mutated. Try to modify a property and see the error. Next, use `ReadonlyArray<number>` to create a read‑only array of numbers. Attempt to push to it and see the compiler complain. Also experiment with `Readonly<T>` on a nested object to understand that it only applies to the top level. This will help you create safe, immutable data structures and dictionary types that are common in state management and configuration.",
                            "whatToSearch": "TypeScript Record Readonly dictionary example",
                            "resources": [{ "title": "Record Readonly", "url": "https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type", "type": "documentation" }]
                        },
                        {
                            "title": "Extract function return types and parameter tuples",
                            "description": "Define a function `fetchUser(id: number): Promise<User>`. Use `ReturnType<typeof fetchUser>` to extract `Promise<User>` as a type. Then use `Awaited<ReturnType<typeof fetchUser>>` to get the resolved type `User`. Next, define a function `log(message: string, level: \"info\" | \"error\"): void`. Use `Parameters<typeof log>` to get the tuple `[string, \"info\" | \"error\"]`. Write a wrapper function that takes the same parameters and passes them through. This exercise is invaluable for building higher‑order functions, middleware, and utilities that wrap existing functions while preserving types. You’ll also learn how to type decorators, event handlers, and React components that accept callback props.",
                            "whatToSearch": "TypeScript ReturnType Parameters Awaited utility",
                            "resources": [{ "title": "Function Utilities", "url": "https://www.geeksforgeeks.org/typescript-returntype-utility-type/", "type": "article" }]
                        },
                        {
                            "title": "Filter unions and unwrap promises with Exclude, Extract, and Awaited",
                            "description": "Define a union type `Status = \"pending\" | \"success\" | \"error\"`. Use `Exclude<Status, \"error\">` to get `\"pending\" | \"success\"`. Write a function that only accepts non‑error statuses. Then use `Extract<Status, \"success\" | \"error\">` to get `\"success\" | \"error\"`. Next, create a nested promise type: `type Nested = Promise<Promise<User>>`. Use `Awaited<Nested>` to get `User` directly. Combine `Awaited` with `ReturnType` to extract the resolved type of an async function. This will show you how to work with union filtering and asynchronous types, which are essential when handling API responses, complex state machines, and type‑safe promise chains.",
                            "whatToSearch": "TypeScript Exclude Extract Awaited union filtering",
                            "resources": [{ "title": "Awaited Exclude Extract", "url": "https://www.typescriptlang.org/docs/handbook/utility-types.html", "type": "documentation" }]
                        }
                    ],
                    "resources": [{ "title": "Utility Types", "url": "https://www.typescriptlang.org/docs/handbook/utility-types.html", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Using Partial and Required",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Create optional versions of types for partial updates", "Enforce completeness with Required"],
                            "description": "Partial<T> is a utility type that makes all properties of T optional. It’s the go‑to for update operations, where you only want to change a subset of fields. For example, in a REST API PATCH request, you can type the payload as Partial<User>. Required<T> does the opposite—it strips away optionality, forcing every property to be present. This is useful when you’ve used Partial for inputs but need to guarantee that after processing, all fields exist. Together, these two utilities let you model the lifecycle of data from optional inputs to guaranteed outputs, making your code more expressive and reducing the chance of runtime errors due to missing fields.",
                            "whatToSearch": "TypeScript Partial and Required use cases",
                            "resources": [{ "title": "Partial Required", "url": "https://www.geeksforgeeks.org/typescript-utility-types/", "type": "article" }]
                        },
                        {
                            "title": "Using Pick and Omit",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Select a subset of properties with Pick", "Exclude properties with Omit"],
                            "description": "Pick<T, K> constructs a type by selecting a set of keys K from T. It’s perfect for creating lightweight versions of larger types, like a public API response that hides sensitive fields. Omit<T, K> does the reverse—it removes the specified keys, leaving everything else. Both are essential for maintaining a single source of truth (the original type) while deriving specialized versions for different contexts. For instance, you might have a User type with many fields, then use Omit to create a type for login requests that excludes fields like createdAt, and Pick to create a profile view that only includes name and avatar. Mastering Pick and Omit helps you avoid duplication and keep your types in sync.",
                            "whatToSearch": "TypeScript Pick vs Omit difference",
                            "resources": [{ "title": "Pick Omit", "url": "https://www.w3schools.com/typescript/typescript_utility_types.php", "type": "article" }]
                        },
                        {
                            "title": "Using Record and Readonly",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Create dictionary types with Record", "Enforce immutability with Readonly"],
                            "description": "Record<K, V> creates an object type where the keys are of type K and values of type V. It’s the standard way to define maps, dictionaries, or lookup tables in TypeScript. For example, `Record<string, number>` represents any object with string keys and number values. Readonly<T> makes all properties of T readonly, preventing reassignment. This is crucial for configuration objects, constants, and any data that should remain immutable after creation. While Readonly only affects top‑level properties, you can combine it with other utilities or use `as const` for deeper immutability. These utilities are foundational for building safe, predictable data structures.",
                            "whatToSearch": "TypeScript Record vs Readonly usage",
                            "resources": [{ "title": "Record Readonly", "url": "https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type", "type": "documentation" }]
                        },
                        {
                            "title": "Using ReturnType and Parameters",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Extract function return types", "Capture parameter tuples for higher‑order functions"],
                            "description": "ReturnType<T> extracts the return type of a function type T. Combined with `typeof`, you can get the return type of any function without having to duplicate it. This is invaluable for typing callbacks, promises, and decorators. Parameters<T> extracts the parameter types as a tuple, allowing you to wrap functions while preserving the exact signature. For instance, you can create a logging wrapper that accepts the same parameters as the original function and passes them through. These utilities are essential for advanced metaprogramming, middleware, and building type‑safe abstractions in frameworks like React or Express.",
                            "whatToSearch": "TypeScript ReturnType Parameters example",
                            "resources": [{ "title": "Function Utilities", "url": "https://www.geeksforgeeks.org/typescript-returntype-utility-type/", "type": "article" }]
                        },
                        {
                            "title": "Using Awaited, Exclude, and Extract",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Unwrap nested promises with Awaited", "Filter union members with Exclude and Extract"],
                            "description": "Awaited<T> is a utility that recursively unwraps Promise types, giving you the type of the resolved value. This is especially useful when working with async functions and complex promise chains. Exclude<T, U> removes from T any type that is assignable to U, while Extract<T, U> keeps only those types. Together they give you fine‑grained control over union types. For example, you can filter out error states from a union of possible API results, or extract specific variants from a discriminated union. Mastering these utilities allows you to manipulate unions with precision, a skill that becomes crucial when building type‑safe state machines or handling API responses.",
                            "whatToSearch": "TypeScript Awaited Exclude Extract tutorial",
                            "resources": [{ "title": "Awaited Exclude Extract", "url": "https://www.typescriptlang.org/docs/handbook/utility-types.html", "type": "documentation" }]
                        }
                    ]
                },
                {
                    "title": "Creating Mapped Types",
                    "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Learn Creating Mapped Types", "Practice Creating Mapped Types", "Apply Creating Mapped Types"],
                    "whatToSearch": "TypeScript mapped type keyof",
                    "preparationIntro": {
                        "intro": "Mapped types iterate over keys of a type and produce a new type. Use [K in keyof T] syntax. Key remapping with as lets you rename or filter keys.",
                        "points": ["Create mapped types with [K in keyof T].", "Use key remapping (as) for transformations."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Build a mapped type to make all properties optional or readonly",
                            "description": "Start by creating a mapped type `Partial<T>` yourself: `type MyPartial<T> = { [K in keyof T]?: T[K] }`. Use it on an interface and verify it works like the built‑in. Then create a `Readonly<T>` mapped type: `{ readonly [K in keyof T]: T[K] }`. Test it. Next, combine modifiers: `{ -readonly [K in keyof T]?: T[K] }` to remove readonly and make optional. Write a utility that makes all properties nullable: `type Nullable<T> = { [K in keyof T]: T[K] | null }`. This will teach you how mapped types are constructed, and how modifiers (`+`, `-`, `readonly`, `?`) work. You’ll gain the ability to create your own type transformations beyond the built‑in utilities.",
                            "whatToSearch": "TypeScript custom mapped type example",
                            "resources": [{ "title": "Mapping", "url": "https://www.geeksforgeeks.org/typescript-mapped-types/", "type": "article" }]
                        },
                        {
                            "title": "Filter and rename keys using key remapping",
                            "description": "Use key remapping with `as` to filter out specific keys. Create a mapped type `OmitByType<T, U>` that removes all properties whose value type is assignable to U. For example, `type WithoutFunctions<T> = { [K in keyof T as T[K] extends Function ? never : K]: T[K] }`. Then create a type that adds a prefix to all keys: `type Prefixed<T, P extends string> = { [K in keyof T as `${P}${K & string}`]: T[K] }`. Test these on an object with mixed property types. This advanced technique is used in libraries like `type‑fest` and is essential for building robust type utilities that work with generic inputs. It will also deepen your understanding of template literal types and conditional types.",
                            "whatToSearch": "TypeScript key remapping as clause",
                            "resources": [{ "title": "Remapping", "url": "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#key-remapping-via-as", "type": "documentation" }]
                        }
                    ],
                    "resources": [{ "title": "Mapped Types", "url": "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Transforming Object Types",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Iterate over object keys to create derived types", "Apply modifiers to all properties"],
                            "description": "Mapped types are the foundation of many utility types. They work by iterating over each key of a type using `[K in keyof T]` and producing a new property. You can change the property type, add modifiers like `readonly` or `?`, or even create entirely new properties. For instance, you can create a type that makes all properties optional, or one that wraps each value in a Promise. The iteration is done at compile time and the result is a new type that mirrors the shape of the original but with transformations. Mapped types are essential for creating flexible, reusable type utilities and are heavily used in library code and advanced TypeScript patterns.",
                            "whatToSearch": "TypeScript mapped type how it works",
                            "resources": [{ "title": "Mapping", "url": "https://www.geeksforgeeks.org/typescript-mapped-types/", "type": "article" }]
                        },
                        {
                            "title": "Using Key Remapping",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Rename keys dynamically", "Filter out keys based on type or name"],
                            "description": "Key remapping, introduced in TypeScript 4.1, allows you to change the key names in a mapped type using the `as` clause. You can filter keys by returning `never` to exclude them, or transform them using template literal types. For example, `type Getters<T> = { [K in keyof T as `get${Capitalize<K & string>}`]: () => T[K] }` creates a getter for each property. You can also exclude keys based on their type, e.g., remove all methods. Key remapping gives you complete control over the resulting keys, enabling powerful patterns like mapping over discriminated unions or creating strongly typed event handlers.",
                            "whatToSearch": "TypeScript key remapping as clause tutorial",
                            "resources": [{ "title": "Remapping", "url": "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#key-remapping-via-as", "type": "documentation" }]
                        }
                    ]
                }
            ]
        },
        {
            "section": 6,
            "title": "Conditional & Template Literal Types",
            "description": "Dynamic Type Creation. This week covers conditional, template literal, and advanced types—learners may take 1.5–2 weeks to complete it comfortably.",
            "topics": [
                {
                    "title": "Using Conditional Types",
                    "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Learn Using Conditional Types", "Practice Using Conditional Types", "Apply Using Conditional Types"],
                    "whatToSearch": "TypeScript conditional type extends infer",
                    "preparationIntro": {
                        "intro": "Conditional types use T extends U ? X : Y for type-level conditionals. The infer keyword extracts types from conditional branches. Essential for advanced type utilities.",
                        "points": ["Use T extends U ? X : Y.", "Use infer to extract types."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Write a conditional type to filter union members",
                            "description": "Start by defining a conditional type `IsString<T>` that returns `true` if `T` extends `string`, otherwise `false`. Test it with `string`, `number`, and a union like `string | number`. Notice how the type distributes over the union. Next, create a type `Flatten<T>` that checks if `T` is an array, and if so, returns the element type; otherwise returns `T`. For example, `Flatten<number[]>` should become `number`. Then implement a type `NonNullable<T>` that removes `null` and `undefined` from a union. This exercise will teach you how to write type‑level logic that adapts based on the shape of the input type, a fundamental skill for building utility types like the ones in the standard library.",
                            "whatToSearch": "TypeScript conditional type filtering union",
                            "resources": [{ "title": "Conditional Types", "url": "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html", "type": "documentation" }]
                        },
                        {
                            "title": "Extract function return types using infer",
                            "description": "Write a conditional type `ReturnType<T>` that uses `infer` to capture the return type of a function. For example: `type MyReturnType<T> = T extends (...args: any[]) => infer R ? R : never`. Test it on a function type, a class method, and a non‑function type (which should resolve to `never`). Then create a type `ElementType<T>` that extracts the element type of an array: `T extends (infer U)[] ? U : T`. Apply it to `string[]`, `number[]`, and a tuple. Finally, implement `Awaited<T>` that recursively unwraps promises: `T extends Promise<infer U> ? Awaited<U> : T`. This will show you how `infer` lets you extract pieces of complex types, enabling utilities like `Parameters`, `ConstructorParameters`, and `InstanceType`.",
                            "whatToSearch": "TypeScript infer keyword conditional type",
                            "resources": [{ "title": "infer", "url": "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types", "type": "documentation" }]
                        }
                    ],
                    "resources": [{ "title": "Conditional Types", "url": "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Creating Type Conditions",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Write conditional types to express complex type logic", "Use nested conditionals for type‑level programming"],
                            "description": "Conditional types let you express type relationships using the `T extends U ? X : Y` syntax. They are the backbone of many advanced utilities. You can chain them to create type‑level branching, similar to ternary operators in JavaScript. When `T` is a bare type parameter and appears in a union, the conditional distributes over each member of the union, enabling you to filter or transform unions. For example, you can build `Exclude<T, U>`, `Extract<T, U>`, and `NonNullable<T>`. Understanding conditional types is essential for writing complex type utilities, library typings, and generic components that adapt to different input types. They also lay the foundation for more advanced patterns like type‑level recursion and validation.",
                            "whatToSearch": "TypeScript conditional type advanced patterns",
                            "resources": [{ "title": "Conditionals", "url": "https://www.geeksforgeeks.org/typescript-conditional-types/", "type": "article" }]
                        },
                        {
                            "title": "Using infer Keyword",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Extract types from within larger types", "Build utilities like ReturnType and Parameters"],
                            "description": "The `infer` keyword can only be used within conditional types and allows you to capture a type from a position you're matching. For example, `(...args: any[]) => infer R` extracts the return type `R`. You can extract array element types, promise resolution types, and even deeply nested structures. Combining `infer` with recursion lets you write powerful type utilities that traverse types. Common uses include `ReturnType`, `Parameters`, `Awaited`, and custom utilities like `DeepReadonly`. Mastering `infer` is crucial for understanding how many built‑in utility types work and for creating your own advanced type transformations.",
                            "whatToSearch": "TypeScript infer keyword usage examples",
                            "resources": [{ "title": "infer", "url": "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types", "type": "documentation" }]
                        }
                    ]
                },
                {
                    "title": "Using Template Literal Types",
                    "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Learn Using Template Literal Types", "Practice Using Template Literal Types", "Apply Using Template Literal Types"],
                    "whatToSearch": "TypeScript template literal type",
                    "preparationIntro": {
                        "intro": "Template literal types build string types from patterns, like template literals for values. Use with union types for string combinations. Intrinsic helpers: Uppercase, Lowercase, Capitalize.",
                        "points": ["Create template literal types.", "Use Uppercase, Lowercase, Capitalize."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Generate string unions with template literals",
                            "description": "Define a union of event names: `type Event = \"click\" | \"hover\" | \"focus\"`. Use template literal types to create a union of event handler names: `type Handler = `on${Capitalize<Event>}``. This yields `\"onClick\" | \"onHover\" | \"onFocus\"`. Next, create a type for CSS class names based on a theme palette: `type Color = \"red\" | \"blue\" | \"green\"` and `type Modifier = \"light\" | \"dark\" | \"base\"`. Combine them: `type Class = `${Color}-${Modifier}``. This will produce all combinations like `\"red-light\"`, `\"blue-dark\"`, etc. Then use template literals to generate API route paths: `type Route = `/api/${\"users\" | \"products\"}/${string}``. This exercise shows how template literal types can create exhaustive string unions that stay in sync with your data.",
                            "whatToSearch": "TypeScript template literal type union",
                            "resources": [{ "title": "Template Literals", "url": "https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html", "type": "documentation" }]
                        }
                    ],
                    "resources": [{ "title": "Template Literals", "url": "https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Creating String Literal Types",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Generate precise string unions from other types", "Build type‑safe event handlers and routes"],
                            "description": "Template literal types allow you to build string literal types by interpolating other types inside a template literal. They distribute over unions, so if you interpolate a union, the result is a union of all possible combinations. This is incredibly useful for creating type‑safe event names, CSS class names, API route paths, or any string that follows a pattern. You can also use them in combination with `keyof` and mapped types to generate getters and setters. For example, `type Getters<T> = { [K in keyof T & string as `get${Capitalize<K>}`]: () => T[K] }` creates a type with getter methods. Mastering template literal types opens up a new level of string‑based type safety.",
                            "whatToSearch": "TypeScript template literal type patterns",
                            "resources": [{ "title": "String Literals", "url": "https://www.geeksforgeeks.org/typescript-template-literal-types/", "type": "article" }]
                        },
                        {
                            "title": "Using Intrinsic String Manipulation",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Transform string literals with Uppercase, Lowercase, Capitalize", "Create consistent naming conventions"],
                            "description": "TypeScript provides four intrinsic string manipulation types: `Uppercase<S>`, `Lowercase<S>`, `Capitalize<S>`, and `Uncapitalize<S>`. They work only on string literal types and are evaluated at compile time. These are invaluable when you need to enforce naming conventions, like converting a property name to a getter (`get` + `Capitalize<prop>`). They can be combined with template literals and mapped types to create powerful derived types. For instance, you can automatically generate event handler types from a list of events, or create a type for CSS variables with a consistent prefix. Understanding these utilities helps you build self‑documenting APIs and reduces manual typing of string literals.",
                            "whatToSearch": "TypeScript Uppercase Lowercase Capitalize examples",
                            "resources": [{ "title": "String Manipulation", "url": "https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html#intrinsic-string-manipulation-types", "type": "documentation" }]
                        }
                    ]
                },
                {
                    "title": "Advanced Type Features",
                    "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Learn Advanced Type Features", "Practice Advanced Type Features", "Apply Advanced Type Features"],
                    "whatToSearch": "TypeScript satisfies variadic tuple",
                    "preparationIntro": {
                        "intro": "The satisfies operator validates types without widening. Distributive conditionals apply per union member. Variadic tuple types enable precise typing of rest parameters and spreads.",
                        "points": ["Use satisfies for validation.", "Understand distributive conditionals.", "Use variadic tuple types."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Validate types without losing literal information using satisfies",
                            "description": "Define an interface `Config` with properties `port: number` and `host: string`. Create a constant `config` that uses `satisfies Config` instead of a type annotation. For example: `const config = { port: 3000, host: \"localhost\" } satisfies Config`. Notice that `config.port` is still inferred as `3000` (the literal) rather than `number`. Try adding a property not in `Config` and see the error. Next, use `as const` with `satisfies` to preserve even narrower literals. Then create an array of routes: `const routes = [\"/home\", \"/about\"] as const satisfies readonly string[]`. This ensures the array is read‑only and each element is a literal. This exercise teaches you how to get the best of both worlds: validation that your value matches a type, and the most specific type inference possible.",
                            "whatToSearch": "TypeScript satisfies operator vs as",
                            "resources": [{ "title": "satisfies", "url": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html#the-satisfies-operator", "type": "documentation" }]
                        }
                    ],
                    "resources": [{ "title": "Advanced Types", "url": "https://www.typescriptlang.org/docs/handbook/2/types-from-types.html", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Using the satisfies Operator",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Validate types while preserving precise inference", "Replace type assertions with safer checks"],
                            "description": "The `satisfies` operator, introduced in TypeScript 4.9, checks that a value conforms to a type without widening its inferred type. This is especially useful when you want to ensure a value matches a certain shape (like a configuration object) but still retain the narrowest possible type for autocompletion and safety. Unlike a type annotation, which would widen literals to their base types, `satisfies` keeps the literal. Unlike `as`, it doesn’t override the type; it only checks it. This makes it perfect for validating objects, arrays, or complex structures that should also benefit from exact types. It's now the recommended way to check types without losing information.",
                            "whatToSearch": "TypeScript satisfies operator when to use",
                            "resources": [{ "title": "satisfies", "url": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html#the-satisfies-operator", "type": "documentation" }]
                        },
                        {
                            "title": "Understanding Distributive Conditional Types",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Leverage conditional distribution over unions", "Prevent distribution when needed"],
                            "description": "When a conditional type acts on a bare type parameter that is a union, the condition distributes over each union member. This is what powers utilities like `Exclude` and `Extract`. For example, `type MyExclude<T, U> = T extends U ? never : T` will apply the condition to each member of `T` individually. Understanding this behavior is key to writing advanced utilities. However, sometimes you don’t want distribution; you can wrap the type parameter in a tuple (`[T]`) to prevent it. This distinction is critical when building types that should treat a union as a single unit, such as when checking if an entire union extends another type. Mastering distribution will allow you to build precise type filters and transformers.",
                            "whatToSearch": "TypeScript distributive conditional types explained",
                            "resources": [{ "title": "Distributive", "url": "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types", "type": "documentation" }]
                        },
                        {
                            "title": "Using Variadic Tuple Types",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Create flexible tuple types with spreads", "Build type‑safe variadic functions"],
                            "description": "Variadic tuple types, introduced in TypeScript 4.0, allow you to use spread syntax in tuple types. You can define types like `type Concat<T extends any[], U extends any[]> = [...T, ...U]` to concatenate two tuple types. This is particularly useful for typing higher‑order functions that operate on variadic arguments, such as `zip`, `curry`, or `pipe`. You can also use them to capture rest parameters in a function type and preserve the exact tuple shape. For instance, `function tail<T, U extends any[]>(head: T, ...rest: U): [...U]` returns the rest parameters as a tuple. Variadic tuples enable precise type inference for many functional programming patterns and are essential for building robust utility libraries.",
                            "whatToSearch": "TypeScript variadic tuple types tutorial",
                            "resources": [{ "title": "Variadic Tuples", "url": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types", "type": "documentation" }]
                        }
                    ]
                }
            ]
        },

        // =========================================================================
        // PHASE 3: TYPESCRIPT IN PRACTICE (Weeks 7-8)
        // =========================================================================
        {
            "section": 7,
            "title": "Modules & Declaration Files",
            "description": "Code Organization and Declaration Files",
            "topics": [
                {
                    "title": "Using ES6 Modules",
                    "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Learn Using ES6 Modules", "Practice Using ES6 Modules", "Apply Using ES6 Modules"],
                    "whatToSearch": "TypeScript ES modules import export type",
                    "preparationIntro": {
                        "intro": "TypeScript supports ES module syntax. Export and import types with type-only imports. Use import type and export type for type-only modules to avoid runtime imports.",
                        "points": ["Export and import types.", "Use type-only imports (import type)."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Set up a module with type‑only exports and imports",
                            "description": "Create two files: `types.ts` and `app.ts`. In `types.ts`, define an interface `User` and export it using `export type { User }`. Also export a type alias `ID = string | number` with `export type`. Then in `app.ts`, import only the types using `import type { User, ID } from \"./types\"`. Now write a function that uses these types. Compile the code and inspect the output JavaScript—notice that the `import type` statements are completely erased, leaving no runtime dependencies. This is essential for keeping your bundles small and avoiding circular dependencies. Next, try re‑exporting types from a barrel file `index.ts` with `export type { User } from \"./types\"` and import from the barrel. This exercise will teach you how to organize types cleanly and leverage type‑only imports for performance.",
                            "whatToSearch": "TypeScript import type vs import",
                            "resources": [{ "title": "Module Basics", "url": "https://www.geeksforgeeks.org/typescript-modules/", "type": "article" }]
                        },
                        {
                            "title": "Combine default and named exports in a module",
                            "description": "Create a file `logger.ts`. Export a default function `log(message: string): void` and named exports for `error` and `warn`. In another file, import the default as `log` and the named exports as `{ error, warn }` in one statement. Then create a barrel file `index.ts` that re‑exports everything from `logger.ts` both as default and named, using `export { default } from \"./logger\"` and `export * from \"./logger\"`. In a consumer file, import both default and named from the barrel. Observe how tree‑shaking works when you only import named exports. Also experiment with exporting types as default and as named. This will help you understand the trade‑offs between default and named exports, and how barrel files simplify imports in large projects.",
                            "whatToSearch": "TypeScript default vs named export barrel",
                            "resources": [{ "title": "Exports", "url": "https://www.w3schools.com/typescript/typescript_modules.php", "type": "article" }]
                        },
                        {
                            "title": "Configure module resolution for different environments",
                            "description": "Create a project with a `tsconfig.json` and experiment with different `moduleResolution` settings: `node`, `bundler`, and `node16`. Add `baseUrl` and `paths` to map imports like `@utils/*` to `./src/utils/*`. Write imports for both third‑party libraries (e.g., `lodash`) and local files. Observe how TypeScript resolves them differently based on the moduleResolution. Then set `module` to `ESNext` and try to run the output with a bundler like Vite. Change to `CommonJS` and run with Node. Note how the module format affects the output. This exercise will give you a deep understanding of how TypeScript resolves modules and how to configure it for different runtime environments, a crucial skill for building libraries, monorepos, and cross‑platform apps.",
                            "whatToSearch": "TypeScript moduleResolution node bundler node16",
                            "resources": [{ "title": "Module Resolution", "url": "https://www.typescriptlang.org/docs/handbook/module-resolution.html", "type": "documentation" }]
                        }
                    ],
                    "resources": [{ "title": "Modules", "url": "https://www.typescriptlang.org/docs/handbook/2/modules.html", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Exporting and Importing Types",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Organize shared types across files", "Use type‑only imports to reduce bundle size"],
                            "description": "Exporting and importing types in TypeScript uses the ES module syntax, but you can also use `export type` and `import type` to explicitly mark that an export or import is only for types. This is important because it tells the TypeScript compiler that the import can be safely erased during transpilation, preventing runtime dependencies that could cause circular references or bloated bundles. For example, you might have a `types.ts` file containing many interfaces and type aliases. By using `export type` and `import type`, you ensure that the final JavaScript doesn’t contain any import statements for those types. This is especially useful in large codebases where types are shared across many modules. Mastering this pattern allows you to build clean, decoupled architectures and maintainable type definitions.",
                            "whatToSearch": "TypeScript export type vs export",
                            "resources": [{ "title": "Module Basics", "url": "https://www.geeksforgeeks.org/typescript-modules/", "type": "article" }]
                        },
                        {
                            "title": "Using Default and Named Exports",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Choose between default and named exports", "Create barrel files for cleaner imports"],
                            "description": "TypeScript supports both default and named exports. Default exports are convenient for the primary export of a module, while named exports allow you to export multiple values. When writing libraries, named exports are often preferred because they enable tree‑shaking and make refactoring easier. You can also create barrel files (index.ts) that re‑export other modules, giving consumers a single entry point. For example, `export * from \"./user\"` and `export { default as User } from \"./user\"` allow importing everything from the barrel. Understanding when to use default vs named exports is a matter of project conventions and tools. This knowledge helps you design APIs that are both expressive and easy to consume.",
                            "whatToSearch": "TypeScript barrel file pattern",
                            "resources": [{ "title": "Exports", "url": "https://www.w3schools.com/typescript/typescript_modules.php", "type": "article" }]
                        },
                        {
                            "title": "Module Resolution",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Configure module resolution for Node, bundlers, and monorepos", "Use path mapping for clean imports"],
                            "description": "Module resolution is how TypeScript locates the files referenced by import statements. The `moduleResolution` option can be set to `node` (traditional Node resolution), `node16` (Node 16+ with ECMAScript modules), or `bundler` (for tools like Vite, Webpack). Additionally, you can customize resolution with `baseUrl` and `paths` to create aliases like `@/components`. Understanding resolution is vital when working with monorepos, third‑party libraries, or when you need to share types across multiple projects. Incorrect resolution can cause “Cannot find module” errors or unintended type mismatches. This subtopic teaches you how to configure TypeScript to work seamlessly with your build tools and project structure.",
                            "whatToSearch": "TypeScript paths alias baseUrl",
                            "resources": [{ "title": "Module Resolution", "url": "https://www.typescriptlang.org/docs/handbook/module-resolution.html", "type": "documentation" }]
                        }
                    ]
                },
                {
                    "title": "Creating Declaration Files",
                    "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Learn Creating Declaration Files", "Practice Creating Declaration Files", "Apply Creating Declaration Files"],
                    "whatToSearch": "TypeScript declaration file d.ts",
                    "preparationIntro": {
                        "intro": "Declaration files (.d.ts) provide types for JavaScript code. Use declare for ambient declarations. Install @types packages for popular libraries. Write .d.ts for untyped JS libraries.",
                        "points": ["Write .d.ts files.", "Use @types and declare."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Write a declaration file for an untyped JavaScript library",
                            "description": "Suppose you have a JavaScript library `my-math.js` that exports a function `add` and a constant `PI`. Create a file `my-math.d.ts` next to it. Inside, use `declare module \"my-math\" { export function add(a: number, b: number): number; export const PI: number; }`. Then import the library in a TypeScript file and verify that types are applied. Next, add a complex type like a class or an overloaded function. This exercise will teach you how to supply types for third‑party JavaScript without having to rewrite the library, a common need when working with legacy code or packages that don’t ship their own types.",
                            "whatToSearch": "TypeScript declare module example",
                            "resources": [{ "title": "Declaration Basics", "url": "https://www.geeksforgeeks.org/typescript-declaration-files/", "type": "article" }]
                        },
                        {
                            "title": "Install and use @types packages",
                            "description": "Create a new project and install a popular library like `lodash` that doesn’t bundle its own types. Run `npm install lodash` and then `npm install -D @types/lodash`. Now try using `_.chunk` or `_.merge` in a TypeScript file. Notice that you get full type information and autocompletion. Also explore how `@types` packages are structured by looking inside `node_modules/@types/lodash`. If you remove the `@types` package, you’ll see type errors. This practice will help you understand how DefinitelyTyped provides type definitions for thousands of libraries and how to manage them in your projects.",
                            "whatToSearch": "TypeScript @types lodash install",
                            "resources": [{ "title": "@types", "url": "https://www.typescriptlang.org/docs/handbook/declaration-files/consumption.html", "type": "documentation" }]
                        },
                        {
                            "title": "Create ambient declarations with the declare keyword",
                            "description": "Write a `.d.ts` file that declares a global variable `MY_API_KEY` available in the browser environment. Use `declare const MY_API_KEY: string`. Then use it in your code without importing. Next, declare a global function `logToConsole(message: string): void`. Also declare a module `\"my-config\"` that exports a configuration object. Test these declarations in a TypeScript file. This will show you how to augment the global scope or provide types for global scripts, which is useful when integrating with legacy JavaScript or defining environment‑specific variables.",
                            "whatToSearch": "TypeScript declare global variable",
                            "resources": [{ "title": "declare", "url": "https://www.geeksforgeeks.org/what-is-the-use-of-declare-keyword-in-typescript/", "type": "article" }]
                        },
                        {
                            "title": "Extend third‑party modules with module augmentation",
                            "description": "Suppose you use the `express` library and want to add a custom property to the `Request` object. Create a file `augmentations.ts` (or `.d.ts`) with: `declare module \"express\" { interface Request { user: { id: number; name: string }; } }`. Then in your Express route handler, you can access `req.user` with full type safety. Also try augmenting a library like `lodash` to add a custom method. This technique, called module augmentation, is essential when you need to extend types from external libraries without modifying their original definition files. It’s widely used in frameworks and plugins.",
                            "whatToSearch": "TypeScript module augmentation express",
                            "resources": [{ "title": "Module Augmentation", "url": "https://www.typescriptlang.org/docs/handbook/declaration-merging.html#module-augmentation", "type": "documentation" }]
                        }
                    ],
                    "resources": [{ "title": "Declaration Files", "url": "https://www.typescriptlang.org/docs/handbook/declaration-files/introduction.html", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Writing .d.ts Files",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Create type definitions for plain JavaScript", "Use declare to describe global variables and modules"],
                            "description": "Declaration files (.d.ts) are used to describe the shape of existing JavaScript code without providing an implementation. They allow you to bring type safety to libraries written in plain JS or to define global types. You can use `declare` for variables, functions, classes, and even modules. For example, `declare const process: { env: NodeJS.ProcessEnv }` tells TypeScript that there’s a global `process` object. Declaration files are also generated automatically by the TypeScript compiler when you use `declaration: true` in tsconfig. Writing them manually is a key skill for maintaining type definitions for libraries or when working on projects that mix JS and TS.",
                            "whatToSearch": "TypeScript d.ts file tutorial",
                            "resources": [{ "title": "Declaration Basics", "url": "https://www.geeksforgeeks.org/typescript-declaration-files/", "type": "article" }]
                        },
                        {
                            "title": "Using @types Packages",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Install and manage third‑party type definitions", "Understand DefinitelyTyped ecosystem"],
                            "description": "Many JavaScript libraries do not include their own TypeScript types. The DefinitelyTyped project (`@types/`) provides community‑maintained type definitions for thousands of packages. By installing the corresponding `@types/` package as a dev dependency, you automatically get type checking and autocompletion for those libraries. For example, `npm install -D @types/lodash` adds types for Lodash. Some packages bundle their own types (check the `types` field in package.json). Understanding when and how to use `@types` is essential for any TypeScript project that relies on external libraries. It also teaches you how to evaluate the quality of type definitions and how to fallback to writing your own if needed.",
                            "whatToSearch": "TypeScript @types vs bundled types",
                            "resources": [{ "title": "@types", "url": "https://www.typescriptlang.org/docs/handbook/declaration-files/consumption.html", "type": "documentation" }]
                        },
                        {
                            "title": "Using declare Keyword",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Declare ambient variables and functions", "Extend global types safely"],
                            "description": "The `declare` keyword is used in declaration files to tell TypeScript that a variable, function, or class exists somewhere else (e.g., in a JavaScript file or in the browser environment). It doesn’t generate any code; it only provides type information. Common uses include declaring global variables like `process.env`, defining the shape of external modules, and augmenting existing types. You can also use `declare global` to add new properties to the global namespace. Knowing how to use `declare` correctly allows you to type your entire environment, from browser APIs to custom runtime globals, ensuring that your TypeScript code has complete type coverage.",
                            "whatToSearch": "TypeScript declare vs export",
                            "resources": [{ "title": "declare", "url": "https://www.geeksforgeeks.org/what-is-the-use-of-declare-keyword-in-typescript/", "type": "article" }]
                        },
                        {
                            "title": "Module Augmentation",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Extend existing module types", "Add properties to third‑party library interfaces"],
                            "description": "Module augmentation allows you to add new members to existing modules without modifying the original declaration files. You write a `declare module \"module-name\"` block in your own .d.ts or .ts file and inside it, you can extend interfaces, add new exports, or even override existing ones. This is extremely useful when you need to add custom methods to frameworks like Express or when you want to add type information for environment variables to `process.env`. Module augmentation is a powerful but advanced technique that requires careful use to avoid conflicts. Understanding it opens the door to integrating TypeScript seamlessly with any JavaScript ecosystem.",
                            "whatToSearch": "TypeScript module augmentation example",
                            "resources": [{ "title": "Module Augmentation", "url": "https://www.typescriptlang.org/docs/handbook/declaration-merging.html#module-augmentation", "type": "documentation" }]
                        }
                    ]
                }
            ]
        },
        {
            "section": 8,
            "title": "Modern Ecosystem & Tooling",
            "description": "Monorepos, Validation, and Backend TypeScript",
            "topics": [
                {
                    "title": "Runtime Validation with Zod",
                    "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Learn Runtime Validation with Zod", "Practice Runtime Validation with Zod", "Apply Runtime Validation with Zod"],
                    "whatToSearch": "Zod TypeScript schema validation",
                    "preparationIntro": {
                        "intro": "Zod validates data at runtime and infers TypeScript types. Use for API inputs, env vars, and user data. Combines runtime checks with static types via z.infer.",
                        "points": ["Define Zod schemas.", "Infer types with z.infer<typeof schema>."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Validate user input with a Zod schema and parse errors safely",
                            "description": "Install Zod and create a schema for a user registration form: `const userSchema = z.object({ email: z.string().email(), password: z.string().min(8), age: z.number().int().positive() })`. Write a function `validateUser(data: unknown)` that calls `userSchema.parse(data)` inside a try/catch, logging the formatted error using `error.format()`. Then refactor to use `.safeParse()` instead, handling the result with a conditional. Add `.optional()` and `.default()` fields to understand how they affect parsing. Finally, simulate an API request with malformed data and see how Zod catches every issue. This exercise will teach you to replace runtime type checks with declarative schemas that produce both validation and static TypeScript types.",
                            "whatToSearch": "Zod schema validation example with safeParse",
                            "resources": [{ "title": "Zod", "url": "https://zod.dev/", "type": "documentation" }]
                        },
                        {
                            "title": "Infer TypeScript types directly from Zod schemas",
                            "description": "Take the `userSchema` from the previous step and extract its TypeScript type using `type User = z.infer<typeof userSchema>`. Write a function that expects `User` as a parameter, then call it with the parsed result from `safeParse`. Notice that you never need to duplicate the type definition – the schema is the single source of truth. Extend the schema with nested objects, arrays, and optional fields, then see how `z.infer` automatically generates the correct type. Also experiment with `z.infer<typeof schema>` on a union schema to understand how it captures the union. This skill eliminates the common pain point of maintaining both a validation layer and separate TypeScript types.",
                            "whatToSearch": "Zod infer type from schema",
                            "resources": [{ "title": "Type Inference", "url": "https://zod.dev/?id=type-inference", "type": "documentation" }]
                        },
                        {
                            "title": "Implement user‑friendly error handling with Zod’s safeParse",
                            "description": "Write an API endpoint handler that accepts a request body. Define a Zod schema for the expected shape. Use `safeParse` and, if validation fails, map the `ZodError` to a structured response with `error.issues` showing field‑specific messages. Create a form component that calls this endpoint, and on the client, use Zod again to pre‑validate before submission. Additionally, practice refining a schema with `.refine()` to add custom cross‑field validation (e.g., `password` and `confirmPassword` must match). This will prepare you to handle validation errors gracefully in both frontend and backend scenarios, ensuring a smooth user experience and secure data ingestion.",
                            "whatToSearch": "Zod error handling format issues",
                            "resources": [{ "title": "Error Handling", "url": "https://zod.dev/?id=error-handling", "type": "documentation" }]
                        }
                    ],
                    "resources": [{ "title": "Zod", "url": "https://zod.dev/", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Creating Schemas",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Define reusable validation schemas", "Chain modifiers like optional and default"],
                            "description": "Zod schemas are the core of runtime validation. You define them using simple functions like `z.string()`, `z.number()`, `z.object({})`, and then chain methods such as `.optional()`, `.default()`, `.refine()`, or `.transform()`. These schemas are fully composable: you can reuse them, extend them, and even create recursive schemas for nested data structures. Once defined, a schema can `.parse()` (throws on failure) or `.safeParse()` (returns a result object). The schema itself is a pure validation rule – it doesn’t require any external dependencies. Learning to design expressive schemas allows you to replace many manual checks with a declarative, type‑safe approach that works across your entire application stack.",
                            "whatToSearch": "Zod schema composition patterns",
                            "resources": [{ "title": "Schemas", "url": "https://www.geeksforgeeks.org/data-validation-with-zod-in-typescript/", "type": "article" }]
                        },
                        {
                            "title": "Inferring Types from Schemas",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Generate static TypeScript types from runtime schemas", "Maintain a single source of truth"],
                            "description": "One of Zod’s most powerful features is `z.infer<typeof mySchema>`. It extracts the TypeScript type that matches the schema’s validation logic. This means you can define your schema once and get both runtime validation and compile‑time type safety without duplication. For example, `const userSchema = z.object({ name: z.string() }); type User = z.infer<typeof userSchema>;` ensures that any `User` variable must satisfy the schema. This pattern is especially useful in APIs, database models, and form handling, where you often need to synchronize validation rules with type definitions. It reduces the risk of divergence and keeps your code DRY.",
                            "whatToSearch": "Zod infer vs manual types",
                            "resources": [{ "title": "Type Inference", "url": "https://zod.dev/?id=type-inference", "type": "documentation" }]
                        },
                        {
                            "title": "Error Handling with Zod",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Parse data safely without throwing", "Format validation errors for user feedback"],
                            "description": "Zod provides two ways to validate: `.parse()` which throws a `ZodError` on failure, and `.safeParse()` which returns `{ success: true, data }` or `{ success: false, error }`. The latter is preferable in most applications because it gives you full control over error handling. The `ZodError` object contains an `issues` array with detailed information about each failed field, including the path, expected type, and error code. You can use `.format()` to convert it into a human‑readable structure for form validation. Proper error handling is critical for building robust APIs and user interfaces that give clear feedback when input data is invalid.",
                            "whatToSearch": "Zod safeParse vs parse example",
                            "resources": [{ "title": "Error Handling", "url": "https://zod.dev/?id=error-handling", "type": "documentation" }]
                        }
                    ]
                },
                {
                    "title": "TypeScript in Modern Frameworks",
                    "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Learn TypeScript in Modern Frameworks", "Practice TypeScript in Modern Frameworks", "Apply TypeScript in Modern Frameworks"],
                    "whatToSearch": "TypeScript Next.js tRPC",
                    "preparationIntro": {
                        "intro": "Next.js, tRPC, and monorepo tools use TypeScript by default. Type pages, API routes, and shared packages. tRPC provides end-to-end type safety from server to client.",
                        "points": ["Use TypeScript with Next.js.", "Explore tRPC for type-safe APIs.", "Manage monorepos with Turborepo/Nx."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Build a fully typed Next.js app with TypeScript",
                            "description": "Create a new Next.js project with the TypeScript template: `npx create-next-app@latest my-app --ts`. Explore the automatically generated `tsconfig.json`. Create a new page with typed props using `NextPage`. Add an API route under `pages/api` and type the request and response with `NextApiRequest` and `NextApiResponse`. Implement `getServerSideProps` with `GetServerSideProps` and use `InferGetServerSidePropsType` to type the page props. Then, enable `strict` mode and fix any errors. This hands‑on will show you how Next.js integrates TypeScript at every level – from pages to API routes – making full‑stack development type‑safe and productive.",
                            "whatToSearch": "Next.js TypeScript getServerSideProps example",
                            "resources": [{ "title": "Next.js TS", "url": "https://nextjs.org/docs/app/building-your-application/configuring/typescript", "type": "documentation" }]
                        },
                        {
                            "title": "Create a full‑stack tRPC application with end‑to‑end type safety",
                            "description": "Set up a tRPC server with Next.js following the official starter. Define a router with queries and mutations, each with input validation using Zod. In the client, call the procedures and observe that you get full autocomplete and type checking for inputs and outputs. Add a context that includes authentication, and type it accordingly. Experiment with subscriptions if using WebSockets. Notice that there’s no code generation – the types flow directly from the server to the client. This exercise will demonstrate how tRPC eliminates the need for manual API contracts and keeps your frontend and backend types perfectly synchronized.",
                            "whatToSearch": "tRPC Next.js setup tutorial",
                            "resources": [{ "title": "tRPC", "url": "https://trpc.io/", "type": "documentation" }]
                        },
                        {
                            "title": "Set up a TypeScript monorepo with Turborepo and shared packages",
                            "description": "Use `npx create-turbo@latest` to bootstrap a monorepo. Inside, create a package `@repo/types` that exports shared TypeScript interfaces. Import this package into both a Next.js app and a Node.js API. Configure the `tsconfig.json` in each app to use the `types` package. Run `turbo build` and see how it caches builds. Then add a utility package with helper functions and reuse it across apps. This will teach you how to structure large codebases, share code safely, and leverage monorepo tooling to scale TypeScript projects across teams and applications.",
                            "whatToSearch": "Turborepo TypeScript shared packages",
                            "resources": [{ "title": "Monorepos", "url": "https://turbo.build/repo/docs/handbook/typescript", "type": "documentation" }]
                        }
                    ],
                    "resources": [{ "title": "Next.js TS", "url": "https://nextjs.org/docs/app/building-your-application/configuring/typescript", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Using TypeScript with Next.js",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Type pages, API routes, and data fetching", "Leverage Next.js built‑in TypeScript utilities"],
                            "description": "Next.js ships with first‑class TypeScript support. You can type page components with `NextPage`, API routes with `NextApiHandler`, and data‑fetching methods like `getServerSideProps` with the corresponding generic types. Using `InferGetServerSidePropsType` allows you to extract the props type from the function itself, eliminating duplication. Next.js also respects your tsconfig `paths` aliases and automatically generates `next-env.d.ts` to include types for browser APIs and Next.js specific globals. Properly typing a Next.js app ensures that navigation, routing, and data flows remain predictable, reducing runtime errors and improving developer experience.",
                            "whatToSearch": "Next.js TypeScript API route types",
                            "resources": [{ "title": "Next.js", "url": "https://www.geeksforgeeks.org/how-to-use-typescript-in-next-js/", "type": "article" }]
                        },
                        {
                            "title": "Type-Safe APIs with tRPC",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Build APIs with automatic type inference", "Share types seamlessly between server and client"],
                            "description": "tRPC allows you to define backend procedures (queries, mutations, subscriptions) that are automatically typed on the client. You write your server code once, and the client gets full autocompletion and compile‑time checks. It uses TypeScript’s powerful type inference to propagate the shapes of inputs and outputs without any code generation. Combined with Zod for input validation, tRPC provides a complete end‑to‑end type‑safe stack. This eliminates the need to maintain separate API contracts, reduces boilerplate, and catches breaking changes before they reach production. tRPC is ideal for full‑stack TypeScript applications where type safety across the network is a priority.",
                            "whatToSearch": "tRPC with Zod validation example",
                            "resources": [{ "title": "tRPC", "url": "https://trpc.io/", "type": "documentation" }]
                        },
                        {
                            "title": "Managing Monorepos (Turborepo/Nx)",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Organize multiple packages in a single repository", "Optimize builds with caching and task orchestration"],
                            "description": "Monorepos allow you to manage multiple applications and shared packages in one place. Tools like Turborepo and Nx provide task orchestration, remote caching, and dependency graph analysis to speed up CI and local development. TypeScript project references can be used to improve type‑checking performance across packages. You can share types, utilities, and configuration files without publishing to npm. Learning to set up and maintain a monorepo is essential for large‑scale applications and teams, as it promotes code reuse, consistent tooling, and streamlined workflows.",
                            "whatToSearch": "Turborepo TypeScript project references",
                            "resources": [{ "title": "Monorepos", "url": "https://turbo.build/repo/docs/handbook/typescript", "type": "documentation" }]
                        }
                    ]
                },
                {
                    "title": "Best Practices and Configuration",
                    "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Learn Best Practices and Configuration", "Practice Best Practices and Configuration", "Apply Best Practices and Configuration"],
                    "whatToSearch": "TypeScript strict mode ESLint",
                    "preparationIntro": {
                        "intro": "Enable strict mode for maximum type safety. Use ESLint and Prettier for consistency. Path aliases simplify imports. Follow conventions from the TypeScript handbook.",
                        "points": ["Enable strict mode.", "Configure ESLint and Prettier.", "Use path aliases."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Enable strict mode and gradually fix existing errors",
                            "description": "In an existing TypeScript project, set `\"strict\": true` in tsconfig.json. Run the compiler and note the new errors. Start by fixing the most severe ones: add proper `null` checks, specify types for `any` implicitly, and correct function signatures. Use `tsc --noEmit --strict` to track progress. Write a checklist of strict mode flags and experiment with toggling them individually (e.g., `strictNullChecks`, `noImplicitAny`) to understand their impact. Document the improvements in bug counts or code quality. This process teaches you how to enforce a high level of type safety across your codebase and how to migrate legacy code safely.",
                            "whatToSearch": "TypeScript strict mode migration guide",
                            "resources": [{ "title": "Strict Mode", "url": "https://www.geeksforgeeks.org/what-is-strict-mode-in-typescript/", "type": "article" }]
                        },
                        {
                            "title": "Configure ESLint and Prettier for consistent TypeScript code",
                            "description": "Set up ESLint with `@typescript-eslint/parser` and `@typescript-eslint/eslint-plugin`. Add rules like `@typescript-eslint/no-explicit-any` (set to error), `@typescript-eslint/consistent-type-imports`, and `@typescript-eslint/explicit-function-return-type` (for specific modules). Integrate Prettier and use `eslint-config-prettier` to avoid conflicts. Add a script `lint` to package.json and run it in CI. Format the entire codebase with Prettier and enforce formatting via `pre-commit` hooks (e.g., Husky). This will create a consistent style across your team, catch common TypeScript pitfalls, and reduce code review friction.",
                            "whatToSearch": "TypeScript ESLint Prettier setup 2025",
                            "resources": [{ "title": "Linting", "url": "https://typescript-eslint.io/", "type": "documentation" }]
                        },
                        {
                            "title": "Implement path aliases to simplify imports",
                            "description": "In tsconfig.json, set `\"baseUrl\": \".\"` and `\"paths\": { \"@/*\": [\"./src/*\"] }`. Change imports in your code from `../../../components/Button` to `@/components/Button`. Update your bundler (Webpack, Vite) to resolve the same aliases. Add type checking to ensure all aliased imports are valid. Then share this configuration across multiple apps in a monorepo. Path aliases reduce cognitive load during refactoring and make your codebase more maintainable. This practice is standard in modern TypeScript projects.",
                            "whatToSearch": "TypeScript path alias baseUrl example",
                            "resources": [{ "title": "Path Mapping", "url": "https://www.typescriptlang.org/docs/handbook/module-resolution.html#path-mapping", "type": "documentation" }]
                        }
                    ],
                    "resources": [{ "title": "Best Practices", "url": "https://www.typescriptlang.org/docs/handbook/declaration-files/do-s-and-don-ts.html", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Configuring Strict Mode",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Enable all strict checks for maximum safety", "Handle null and undefined explicitly"],
                            "description": "TypeScript’s strict mode is a set of compiler flags that catch common programming errors. The most impactful is `strictNullChecks`, which forces you to handle `null` and `undefined` before accessing properties. Other flags include `noImplicitAny` (prevents implicit `any`), `strictFunctionTypes` (ensures function parameter contravariance), and `noUncheckedIndexedAccess` (makes array and object property access safer). Enabling strict mode may reveal many existing issues, but fixing them leads to a much more reliable codebase. It’s recommended for all new projects and can be gradually adopted in existing ones. Learning to work within strict mode builds the discipline of writing defensive, explicit TypeScript.",
                            "whatToSearch": "TypeScript strict mode benefits",
                            "resources": [{ "title": "Strict Mode", "url": "https://www.geeksforgeeks.org/what-is-strict-mode-in-typescript/", "type": "article" }]
                        },
                        {
                            "title": "Using ESLint and Prettier",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Enforce coding standards with ESLint", "Automate formatting with Prettier"],
                            "description": "ESLint with the TypeScript plugin provides linting rules tailored for TypeScript. It can detect anti‑patterns like using `any`, missing return types, and unsafe property access. Prettier enforces a consistent code style, removing debates about formatting. Together, they ensure that all contributors write code that adheres to the same standards. Integrating them into your editor and CI pipeline catches style issues before they reach code review. Many organizations also use Husky and lint‑staged to run checks only on changed files. Mastering these tools makes your development workflow smooth and your codebase consistent.",
                            "whatToSearch": "TypeScript ESLint rules best practices",
                            "resources": [{ "title": "Linting", "url": "https://typescript-eslint.io/", "type": "documentation" }]
                        },
                        {
                            "title": "Path Mapping and Aliases",
                            "goals": ["frontend-dev", "backend-dev", "fullstack-dev", "frontend-interviews", "backend-interviews", "mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Configure import aliases for cleaner code", "Avoid relative path hell"],
                            "description": "Path aliases (also called module aliases) let you import modules using absolute‑like paths, e.g., `@/components/Button` instead of `../../components/Button`. They are defined in tsconfig.json with `baseUrl` and `paths`. To make them work with your build tool, you also need to configure the bundler (e.g., Vite, Webpack) or runtime environment accordingly. Path aliases improve readability, make refactoring easier, and prevent broken imports when moving files. In monorepos, they enable consistent imports across packages. This practice is widely adopted in scalable TypeScript projects.",
                            "whatToSearch": "TypeScript path alias Vite config",
                            "resources": [{ "title": "Path Mapping", "url": "https://www.typescriptlang.org/docs/handbook/module-resolution.html#path-mapping", "type": "documentation" }]
                        }
                    ]
                }
            ]
        }
    ]
};

