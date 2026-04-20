import { Roadmap } from '@/types/roadmap';

export const angularRoadmap: Roadmap = {
    slug: 'angular',
    title: 'Angular Roadmap',
    description: 'Follow a complete Angular roadmap from beginner to advanced. Learn components, TypeScript, RxJS, state management, and build production-ready apps.',
    type: 'technology',
    introduction: {
        whatIs: 'Angular is a TypeScript-based framework for building dynamic single-page applications (SPAs). It provides component-based architecture, two-way data binding, dependency injection, and a comprehensive CLI. Angular is used by enterprises and startups to build scalable, maintainable web apps.',
        whyNeeded: 'Angular is a robust choice for large-scale applications. It offers strong typing with TypeScript, built-in testing support, RxJS for reactive programming, and a full ecosystem (routing, forms, HTTP, animations). Learning Angular opens doors to enterprise front-end roles and full-stack positions.',
        technologies: ['Components & Templates', 'Directives & Pipes', 'Dependency Injection', 'Routing', 'Reactive Forms', 'RxJS & HTTP', 'State Management', 'Animations'],
        introStatement: 'Follow this 10-week roadmap from Angular basics to testing, performance, and production—with preparation steps, extended descriptions, and curated resources for each topic.',
    },
    seo: {
        title: 'Angular Roadmap 2026: Beginner to Advanced Learning Path | Coders.sh',
        description: 'Follow a complete Angular roadmap from beginner to advanced. Learn components, TypeScript, RxJS, state management, and build production-ready apps.',
        dateModified: '2026-03-27',
        keywords: [
            'Angular roadmap',
            'learn Angular',
            'Angular tutorial',
            'Angular course',
            'Angular framework',
            'TypeScript Angular',
            'Angular CLI',
            'Angular learning path',
            'Angular developer roadmap',
            'Angular interview roadmap',
            'Angular learning roadmap',
            'Angular roadmap for beginners',
            'enterprise Angular roadmap',
            'Angular Material',
            'NgRx',
            'Angular Signals',
            'Angular standalone',
        ],
        faqs: [
            {
                question: 'What is Angular?',
                answer: 'Angular is a TypeScript-based frontend framework developed by Google for building scalable, high-performance single-page applications. It offers a component-based architecture, dependency injection, powerful routing, forms, HttpClient, and a robust CLI for enterprise-grade development.'
            },
            {
                question: 'Who should learn Angular?',
                answer: 'Angular is ideal for frontend developers, full-stack developers, and software engineers working on large-scale or enterprise applications. It is especially valuable for developers targeting structured projects, long-term maintainability, and corporate or enterprise roles.'
            },
            {
                question: 'How long does it take to learn Angular?',
                answer: 'The actual time required depends on your goals, current experience level, and weekly time commitment. Learners focusing on core concepts may progress faster, while those aiming for job readiness, enterprise patterns, and real-world projects may take longer. Adjust the pace based on how deeply you want to learn and how much time you can consistently dedicate each week.'
            },
            {
                question: 'Does the Angular roadmap time depend on weekly effort and goals?',
                answer: 'Yes. The roadmap timeline is based on how much time you can spend per week and your learning goals. Beginners aiming for fundamentals may move faster, while job-focused learners targeting enterprise readiness, testing, and state management may spend extra time on advanced topics.'
            },
            {
                question: 'Do I need to know TypeScript before learning Angular?',
                answer: 'Yes, basic TypeScript knowledge is highly recommended. You should understand types, interfaces, classes, and modules. This roadmap assumes basic JavaScript or TypeScript familiarity, and many learners successfully pick up TypeScript concepts alongside Angular.'
            },
            {
                question: 'Should I learn everything in the Angular roadmap?',
                answer: 'No, you don’t need to master every topic at once. Focus first on core concepts like components, templates, routing, forms, and HTTP. Advanced topics such as NgRx, Signals, testing, and performance optimization can be learned later based on your role, project needs, and career goals.'
            },
            {
                question: 'What will I learn in the Angular roadmap?',
                answer: 'You will learn components, templates, data binding, directives, pipes, services, dependency injection, routing, template-driven and reactive forms, HttpClient, RxJS fundamentals, state management (Signals and NgRx), testing strategies, performance optimization, and production deployment.'
            },
            {
                question: 'Angular vs React: which should I learn?',
                answer: 'Angular is a full-featured, opinionated framework with built-in routing, forms, and HTTP, making it ideal for enterprise and large teams. React is a flexible library with a larger ecosystem and lighter core. Choose Angular for structured, enterprise apps; React for flexibility and rapid UI development.'
            },
            {
                question: 'Angular vs Vue: which should I learn?',
                answer: 'Angular is opinionated and enterprise-focused, while Vue is progressive and lightweight. Angular suits large teams and complex applications; Vue works well for smaller projects and gradual adoption. Both support TypeScript and modern frontend workflows.'
            },
            {
                question: 'Is Angular good for beginners?',
                answer: 'Angular has a steeper learning curve than some frameworks due to its structure and concepts, but it is beginner-friendly with a clear roadmap. Beginners who follow a structured learning path often gain strong fundamentals in frontend architecture.'
            },
            {
                question: 'Is Angular good for small projects?',
                answer: 'Angular can be used for small projects, but its structure may feel heavy for simple apps. It shines in medium-to-large applications where scalability, consistency, and long-term maintenance matter.'
            },
            {
                question: 'What is the Angular release cycle?',
                answer: 'Angular follows a predictable release schedule with major versions released annually and minor updates in between. Each major version receives approximately 18 months of support. The Angular CLI provides ng update to simplify upgrades.'
            },
            {
                question: 'Can I get a job after learning Angular?',
                answer: 'Yes. Angular is widely used in enterprise environments, especially in finance, healthcare, and large SaaS companies. Completing this roadmap, building real projects, and understanding best practices significantly improves job readiness.'
            },
            {
                question: 'Do I need RxJS to use Angular?',
                answer: 'Yes, RxJS is an important part of Angular, especially for handling asynchronous data with HttpClient, forms, and state management. You don’t need deep RxJS expertise initially—this roadmap focuses on practical, commonly used operators.'
            }
        ],
    },
    goalWhy: {
        'frontend-dev': 'As a frontend developer, Angular can significantly strengthen your ability to build scalable, high-quality user-facing web applications. This roadmap focuses on practical Angular concepts such as components, templates, routing, forms, state management, and performance optimization. By following it, you will gain implementation-level understanding, build portfolio-ready projects, and learn patterns commonly used in real-world and enterprise frontend applications.',        'backend-dev': 'As a backend developer, you do not need Angular because it is a frontend framework. However, basic Angular knowledge helps you collaborate with frontend teams, understand how APIs are consumed, and make better architectural decisions in production systems.',
        'fullstack-dev': 'As a fullstack developer, Angular helps you connect product requirements across frontend and backend boundaries by providing a structured, scalable frontend architecture. This roadmap teaches you core Angular patterns such as components, services, routing, forms, state management, and API integration, enabling you to ship complete, end-to-end features and collaborate effectively across the full product stack.',        'mobile-dev': 'As a mobile developer, you do not need Angular for native app development. Angular is a frontend web framework, but understanding it can be useful when working on hybrid apps, admin dashboards, or web-based tools that support mobile workflows.',
        'data-analyst': 'As a data analyst, you do not need Angular because it is designed for frontend application development. Learning a small subset can help when building internal dashboards, collaborating with frontend engineers, or understanding how data is visualized in web products.',
        'data-engineer': 'As a data engineer, you do not need Angular since it is a frontend-only framework. However, basic familiarity can be helpful when supporting data platforms, monitoring tools, or internal UIs that expose pipeline metrics and operational insights.',
        'ml-engineer': 'As an ML engineer, you do not need Angular for model development or research. Angular becomes useful only when deploying models into frontend applications, building internal tools, or collaborating with product and frontend teams.',
        'frontend-interviews': 'For frontend interviews, understanding how Angular is used in real-world projects helps you give confident, experience-driven answers and explain technical trade-offs clearly. This roadmap prepares you with interview-relevant knowledge across components, data binding, routing, forms, RxJS, state management, performance optimization, and testing—so you can discuss architecture decisions, best practices, and production scenarios effectively.',        'backend-interviews': 'For backend interviews, you do not need Angular expertise because it is a frontend framework. Still, understanding how frontend frameworks like Angular consume APIs can strengthen discussions around system design, performance, and scalability.',
        'data-interviews': 'For data interviews, Angular is not required because it is a frontend technology. Learning only the relevant parts can help with system-level reasoning, dashboard design discussions, and cross-team collaboration scenarios.'
    },
    sections: [
        // =========================================================================
        // PHASE 1: ANGULAR BASICS (Weeks 1-4)
        // =========================================================================
        {
            "section": 1,
            "title": "Angular Fundamentals",
            "description": "Introduction to Angular Framework",
            "topics": [
                {
                    "title": "Getting started with Angular",
                    "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": ["Exploring Angular Overview", "Hands-on with Angular Basics", "Applying Angular Fundamentals"],
                    "whatToSearch": "angular framework introduction for beginners",
                    "preparationIntro": {
                        "intro": "Angular is a TypeScript-based framework for building dynamic single-page applications. Before writing code, understand what Angular is, how it compares to other frameworks, and what you can build with it.",
                        "points": [
                            "Angular is component-based and uses TypeScript.",
                            "It offers dependency injection, routing, and forms out of the box.",
                            "You can build SPAs, PWAs, and enterprise apps."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Read the Angular introduction",
                            "description": "Open the official Angular documentation and go through the 'What is Angular?' section. Pay attention to the architecture diagram that shows modules, components, services, and templates. Compare AngularJS (the older version) with the modern Angular – note that Angular is a complete rewrite, not just an upgrade. Focus on the core concepts: components are the building blocks, dependency injection lets you share code, and the CLI automates most tooling. Take notes on key terms like directives, pipes, and routing. After reading, you should be able to explain what Angular is and list three main features that differentiate it from other front‑end libraries.",
                            "whatToSearch": "What is Angular framework overview",
                            "resources": [{ "title": "Angular Introduction", "url": "https://angular.io/guide/what-is-angular" }]
                        },
                        {
                            "title": "Explore Angular use cases",
                            "description": "Visit the GeeksforGeeks article on Angular use cases and look at the real‑world examples. See how companies use Angular for SPAs like Gmail, PWAs like Starbucks, and dashboards like internal admin panels. Think about your own interests – do you want to build an e‑commerce site, a data dashboard, or a mobile app with Ionic? Make a list of three types of applications you could build. This exercise will help you connect the framework's features to actual projects and motivate you to learn the specific pieces you'll need later.",
                            "whatToSearch": "Angular use cases single page application",
                            "resources": [{ "title": "Use Cases", "url": "https://www.geeksforgeeks.org/angular-use-cases/" }]
                        },
                        {
                            "title": "Check Node.js and npm",
                            "description": "Open your terminal (Command Prompt on Windows, Terminal on macOS/Linux) and type `node -v` then `npm -v`. If you see version numbers (e.g., v18.12.0 for Node, 8.19.2 for npm), you're ready. If not, go to nodejs.org and download the LTS version. During installation, ensure the option to add Node to your PATH is checked. After installation, restart your terminal and verify again. Having the correct versions ensures that the Angular CLI will install and run without errors. This is a one‑time setup, but it's crucial – skip it and you'll hit mysterious errors later.",
                            "whatToSearch": "Node.js npm install Angular requirements",
                            "resources": [{ "title": "Setup", "url": "https://angular.io/guide/setup-local" }]
                        },
                        {
                            "title": "Set up a mental model of Angular's architecture",
                            "description": "Draw a simple diagram on paper or a whiteboard: put 'Module' at the top, containing 'Components' (each with Template + Styles + Class). Add arrows from Component to 'Service' for business logic, and from Component to 'Router' for navigation. Label the lines: 'Inject service', 'Use routerLink'. This visual representation will help you understand how the pieces fit together before you write any code. Refer back to it when you start creating your first app – you'll see how the CLI generates exactly those building blocks. By the end of this step, you should be able to sketch the core Angular architecture and explain the role of each part.",
                            "whatToSearch": "Angular architecture diagram explained",
                            "resources": []
                        }
                    ],
                    "resources": [{ "title": "What is Angular?", "url": "https://angular.io/docs", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "What is Angular?",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Understanding Angular Framework"],
                            "whatToSearch": "angular framework explained with examples",
                            "resources": [{ "title": "Angular Overview", "url": "https://www.geeksforgeeks.org/introduction-to-angularjs/", "type": "article" }],
                            "description": "Angular is a TypeScript‑based framework for building single‑page applications (SPAs). Every piece of the UI is a reusable component, and the framework handles dependency injection, declarative templates, and build tooling via the Angular CLI. Unlike older AngularJS (1.x), Angular is a complete rewrite with a component‑based architecture, better performance, and built‑in support for modern tools like RxJS and TypeScript. Its opinionated structure makes it especially suitable for large teams and long‑lived enterprise projects. You’ll use the CLI to generate components, services, and modules, and the framework provides everything you need out of the box: routing, forms, HTTP client, and testing utilities. For example, a simple component looks like this:\n\n`@Component({\n  selector: 'app-hero',\n  template: '<h1>{{name}}</h1>'\n})\nexport class HeroComponent { name = 'Angular'; }\n`\n\nAngular’s change detection ensures the UI updates automatically when data changes. By the end of this topic, you’ll be able to explain Angular’s architecture and identify its core building blocks."
                        },
                        {
                            "title": "Why use Angular?",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Evaluating Angular Benefits"],
                            "whatToSearch": "angular advantages over react vue",
                            "resources": [{ "title": "Why Angular", "url": "https://angular.io/guide/what-is-angular", "type": "documentation" }],
                            "description": "Angular catches errors early because it uses TypeScript – a statically typed superset of JavaScript. This means you get compile‑time checks for things like misspelled property names or wrong argument types. It also includes built‑in modules for forms, routing, and HTTP, reducing the need for third‑party libraries. The CLI (ng) automates scaffolding, building, and testing, which speeds up development and ensures consistency. Angular’s reactive programming model, powered by RxJS, makes handling asynchronous data streams (like HTTP responses or user input) predictable. For teams, the framework’s strong conventions (one component per file, clear folder structure) keep projects maintainable over years. Regular releases and an upgrade tool (ng update) help you stay current without breaking everything. After studying this, you’ll be able to argue for Angular’s use in enterprise settings and understand how it compares to alternatives like React or Vue."
                        },
                        {
                            "title": "What can you build?",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Identifying Angular Project Types"],
                            "whatToSearch": "real world applications built with angular",
                            "resources": [{ "title": "Use Cases", "url": "https://www.geeksforgeeks.org/angular-use-cases/", "type": "article" }],
                            "description": "Angular is versatile enough for single‑page applications (SPAs), progressive web apps (PWAs), dashboards, and even mobile apps when paired with Ionic. Common use cases include e‑commerce platforms (like a product catalog with real‑time inventory), internal admin panels (with complex forms and data tables), and data‑heavy dashboards that display live metrics. Because Angular enforces a modular structure, it scales well for large teams and long‑term maintenance. Enterprises often choose it for mission‑critical applications where stability and developer productivity matter. The ecosystem includes Angular Material for pre‑built, accessible UI components, and tools like NgRx for state management in complex apps. You can also build a PWA by adding a service worker with `ng add @angular/pwa`. By the end, you’ll be able to describe at least five types of applications you could create with Angular and evaluate whether it fits your project."
                        }
                    ]
                },
                {
                    "title": "Setting up Angular",
                    "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": ["Installing Angular CLI", "Creating First Angular App", "Exploring Project Structure"],
                    "whatToSearch": "angular cli install and create project",
                    "preparationIntro": {
                        "intro": "The Angular CLI is the primary tool for creating and managing Angular projects. It generates components, services, modules, and runs the development server.",
                        "points": [
                            "Install CLI globally: npm install -g @angular/cli",
                            "Create app: ng new my-app",
                            "Run: ng serve and open localhost:4200"
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Install Angular CLI",
                            "description": "Open your terminal and run `npm install -g @angular/cli`. The `-g` flag installs it globally, so you can use the `ng` command from anywhere. Wait for the installation to finish – it might take a minute. Once done, type `ng version`. You should see the Angular CLI version and the versions of Node and npm. If you get a 'command not found' error, try restarting your terminal or reinstalling Node.js. The CLI requires Node.js 18 or higher; if yours is older, upgrade first. After verifying, you're ready to create projects. This step ensures you have the official tool that manages the entire Angular development workflow.",
                            "whatToSearch": "Angular CLI install global npm",
                            "resources": [{ "title": "Setup", "url": "https://angular.io/guide/setup-local" }]
                        },
                        {
                            "title": "Create your first Angular app",
                            "description": "Run `ng new my-first-app` in your terminal. The CLI will prompt you: 'Would you like to add Angular routing?' – answer Yes (type Y). Then choose a stylesheet format – pick CSS for simplicity. The CLI will generate a folder named `my-first-app` with all necessary files. Navigate into it with `cd my-first-app`. Now start the development server by running `ng serve`. Open your browser and go to `http://localhost:4200`. You should see the default Angular welcome page. Make a change in `src/app/app.component.html` (e.g., change the title text) and save – the page will reload automatically. This gives you a live playground to experiment with.",
                            "whatToSearch": "ng new Angular create first app",
                            "resources": [{ "title": "First App", "url": "https://angular.io/tutorial/first-app" }]
                        },
                        {
                            "title": "Explore project structure",
                            "description": "Open the `my-first-app` folder in your code editor. Look at `angular.json` – this is the workspace configuration file; it tells the CLI how to build and serve your app. Inside `src/`, you'll find `index.html` (the main HTML file), `main.ts` (the entry point that bootstraps Angular), and `styles.css` (global styles). The `src/app/` folder is where you'll spend most of your time. Open `app.component.ts` – this is the root component. Its template is in `app.component.html`, and its styles in `app.component.css`. Notice how the `@Component` decorator links them together. Understanding this layout now will save you hours of confusion later when you need to add new components or services.",
                            "whatToSearch": "Angular project structure src app",
                            "resources": [{ "title": "Project Structure", "url": "https://www.geeksforgeeks.org/angular-project-structure/" }]
                        },
                        {
                            "title": "Run your first build and serve with hot reload",
                            "description": "With your terminal inside the project folder, run `ng serve --open`. The `--open` flag automatically opens a browser tab to `localhost:4200`. Now locate `src/app/app.component.html` and change the text inside the `<h1>` tag – for example, replace 'Welcome to' with 'Hello from Angular'. Save the file. Within a second or two, the browser updates without a full refresh. This hot reload is powered by webpack and is invaluable during development: you see changes instantly, keeping you in the flow. Keep the terminal running; when you're done, press `Ctrl+C` to stop the server. After this step, you'll have experienced the core development loop that you'll use every day.",
                            "whatToSearch": "angular ng serve hot reload demo",
                            "resources": []
                        }
                    ],
                    "resources": [{ "title": "Setup", "url": "https://angular.io/guide/setup-local", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Installing Angular CLI",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Installing Angular CLI"],
                            "whatToSearch": "how to install angular cli on windows mac linux",
                            "resources": [{ "title": "CLI Setup", "url": "https://www.geeksforgeeks.org/angular-cli-angular-project-setup/", "type": "article" }],
                            "description": "The Angular CLI is a command‑line interface that simplifies Angular development. You install it globally with `npm install -g @angular/cli`. After installation, the `ng` command becomes available. Run `ng version` to confirm the installation and see the version of Node.js, npm, and Angular packages. The CLI requires Node.js 18 or later, so ensure your system meets that requirement. Once installed, you can generate new projects (`ng new`), components (`ng generate component`), services, and more. It also handles building, testing, and serving your application. Using the CLI ensures your project follows Angular’s best practices and keeps tooling consistent across teams. By the end, you’ll have the CLI ready and be able to verify it with `ng version`."
                        },
                        {
                            "title": "Creating Your First App",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Creating First Angular App"],
                            "whatToSearch": "angular ng new command options",
                            "resources": [{ "title": "First App", "url": "https://angular.io/tutorial/first-app", "type": "documentation" }],
                            "description": "To create a new Angular project, run `ng new my-app`. The CLI will prompt you to choose whether to include Angular routing (usually yes for multi‑view apps) and which stylesheet format to use (CSS, SCSS, Less, etc.). This command generates a complete folder structure with all necessary configuration files (`angular.json`, `tsconfig.json`, etc.). Inside the `src/` folder, you’ll find `index.html` (the entry point), `main.ts` (bootstraps the app), and `app/` (where your code lives). After creation, navigate into the folder and run `ng serve` to start a development server at `http://localhost:4200`. The server watches for file changes and automatically reloads the browser. For production, you’d use `ng build`. By the end, you’ll have a runnable Angular app and understand the basic flow from creation to serving."
                        },
                        {
                            "title": "Understanding Project Structure",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Navigating Angular Project Structure"],
                            "whatToSearch": "angular project folder structure explained",
                            "resources": [{ "title": "Project Structure", "url": "https://www.geeksforgeeks.org/angular-project-structure/", "type": "article" }],
                            "description": "After creating a project, you’ll see a root folder containing `angular.json` (the workspace configuration), `package.json` (dependencies), and `src/`. Inside `src/`, the most important folder is `app/`. It holds your components, services, and modules. By default, there’s an `app.component.ts` (the root component), its template `app.component.html`, and its styles `app.component.css`. The `main.ts` file bootstraps the root module (`AppModule`), which in turn bootstraps the root component. The `index.html` contains a `<app-root>` tag where the root component gets rendered. Understanding this structure helps you locate where to add new features and how the application starts. For example, if you want to add a new component, you’d typically place it under `app/` and register it in a module. After this topic, you’ll be able to navigate the project and identify key files."
                        }
                    ]
                },
                {
                    "title": "Components Basics",
                    "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": ["Creating Angular Components", "Understanding Templates", "Applying Component Styles", "Using Standalone Components"],
                    "whatToSearch": "angular components tutorial",
                    "preparationIntro": {
                        "intro": "Components are the building blocks of Angular apps. Each component has a class (logic), a template (HTML), and styles. Components are reusable and composable.",
                        "points": [
                            "Component = class + template + styles",
                            "Use ng generate component name to create",
                            "Parent components render child components via selectors"
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create a component with the CLI",
                            "description": "In your terminal, run `ng generate component hero` (or `ng g c hero` for short). Watch the output: the CLI creates four files: `hero.component.ts` (the class), `hero.component.html` (the template), `hero.component.css` (the styles), and `hero.component.spec.ts` (a test file). It also automatically updates the nearest module to declare the new component. Open `hero.component.ts` and inspect the `@Component` decorator – notice the selector `app-hero`, the template URL, and the style URLs. This is the standard structure you'll use for every component. After this step, you'll be comfortable generating components and know where to find the generated files.",
                            "whatToSearch": "ng generate component Angular",
                            "resources": [{ "title": "Component Overview", "url": "https://angular.io/guide/component-overview" }]
                        },
                        {
                            "title": "Add the component to a template",
                            "description": "Open `app.component.html` (the root component's template). Inside it, add the selector of your new component: `<app-hero></app-hero>`. Save the file. If you have `ng serve` running, you'll see the content of `hero.component.html` appear on the page. Now modify the `hero.component.ts` class by adding a property, e.g., `heroName = 'Batman';`. In `hero.component.html`, use interpolation to display it: `<p>{{ heroName }}</p>`. Refresh the page and see the text appear. This demonstrates how components are composed and how data flows from the class to the template.",
                            "whatToSearch": "Angular component selector template",
                            "resources": [{ "title": "Component Basics", "url": "https://www.geeksforgeeks.org/angular-components/" }]
                        },
                        {
                            "title": "Write a simple template",
                            "description": "Open `hero.component.html` and replace its content with a simple form: an input field and a paragraph. Use property binding to disable the input when a boolean is true: add a property `isDisabled = false` in the class, then in the template write `<input [disabled]=\"isDisabled\">`. Add an event binding: a button that toggles `isDisabled` when clicked: `<button (click)=\"isDisabled = !isDisabled\">Toggle</button>`. Finally, add two‑way binding to an input that displays the value in real time: import `FormsModule` in your module, then add `<input [(ngModel)]=\"heroName\">` and a paragraph `{{ heroName }}`. This exercise forces you to use the three main binding types together, solidifying your understanding.",
                            "whatToSearch": "Angular template interpolation binding",
                            "resources": [{ "title": "Template Syntax", "url": "https://angular.io/guide/template-syntax" }]
                        },
                        {
                            "title": "Create a standalone component",
                            "description": "Run `ng generate component user-profile --standalone`. This creates a component with `standalone: true` in its decorator and an `imports` array. Open the generated file: you'll see that it imports `CommonModule` and other dependencies directly. To use it, you don't need to declare it in a module; simply add its selector `<app-user-profile>` to any template (including the root `app.component.html`). Also, try loading it lazily in a route: in your routes array, add `{ path: 'profile', loadComponent: () => import('./user-profile/user-profile.component').then(m => m.UserProfileComponent) }`. This step introduces you to the modern Angular way of building apps, which reduces boilerplate and is especially handy for lazy loading.",
                            "whatToSearch": "angular standalone component example",
                            "resources": []
                        }
                    ],
                    "resources": [{ "title": "Components", "url": "https://angular.io/guide/component-overview", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Creating Components",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Creating Components"],
                            "whatToSearch": "angular create component using cli",
                            "resources": [{ "title": "Component Basics", "url": "https://www.geeksforgeeks.org/angular-components/", "type": "article" }],
                            "description": "A component in Angular is a TypeScript class decorated with `@Component`. The decorator provides metadata like the component’s HTML template, styles, and CSS selector. The class contains the logic: properties, methods, and lifecycle hooks. To create a component, use the CLI: `ng generate component hero` (or `ng g c hero`). This generates four files: the component class, template, styles, and a test file. The selector, by default `app-hero`, allows you to embed the component in other templates like `<app-hero></app-hero>`. Components are the primary way to build UI, and they can be composed to create complex interfaces. For example:\n\n`@Component({\n  selector: 'app-hero',\n  templateUrl: './hero.component.html',\n  styleUrls: ['./hero.component.css']\n})\nexport class HeroComponent {\n  heroName = 'Batman';\n}\n`\n\nAfter this, you’ll be able to create new components and understand their basic anatomy."
                        },
                        {
                            "title": "Understanding Templates",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Working with Templates"],
                            "whatToSearch": "angular template syntax guide",
                            "resources": [{ "title": "Templates", "url": "https://angular.io/guide/template-syntax", "type": "documentation" }],
                            "description": "A component’s template is the HTML that defines its view. Angular enhances HTML with powerful features: interpolation (`{{ value }}`), property binding (`[disabled]=\"isDisabled\"`), event binding (`(click)=\"onClick()\"`), and two‑way binding (`[(ngModel)]=\"name\"`). You can also use directives like `*ngIf` and `*ngFor` to conditionally render or loop over data. Template expressions run in the context of the component class, so you can call methods or access properties directly. However, avoid side effects (like changing component state) inside expressions, because they run on every change detection cycle. Use template reference variables (`#myInput`) to access DOM elements or components directly. For example:\n\n`<input #nameInput (keyup)=\"0\">\n<p>Hello {{ nameInput.value }}</p>\n`\n\nBy the end, you’ll be able to write templates that bind data, respond to events, and render dynamic content."
                        },
                        {
                            "title": "Using Component Styles",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Styling Components"],
                            "whatToSearch": "angular component styles encapsulation",
                            "resources": [{ "title": "Styles", "url": "https://www.geeksforgeeks.org/angular-component-styles/", "type": "article" }],
                            "description": "Each component can have its own styles, either inline or via external files. By default, Angular uses view encapsulation to scope styles to the component – meaning styles defined in a component’s CSS won’t leak to other components. This emulates Shadow DOM behavior. You can target the component’s host element with `:host`, and its states with `:host(.active)`. If you need global styles, put them in `styles.css`. Encapsulation can be changed with `ViewEncapsulation.None`, but this is rarely needed. For example:\n\n`css\n:host {\n  display: block;\n  border: 1px solid #ccc;\n}\n:host(.highlight) {\n  background-color: yellow;\n}\n`\n\nYou can also use preprocessors like SCSS by setting the style extension when creating the project. After this, you’ll be able to style components without worrying about collisions and use advanced selectors like `:host` and `::ng-deep` (deprecated) when necessary."
                        },
                        {
                            "title": "Using Standalone Components (Angular 14+)",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Using Standalone Components"],
                            "whatToSearch": "angular standalone components tutorial",
                            "resources": [{ "title": "Standalone", "url": "https://angular.io/guide/standalone-components", "type": "documentation" }],
                            "description": "Standalone components, introduced in Angular 14, do not need to be declared in an NgModule. Instead, they are self‑contained: you mark a component with `standalone: true` and import any required directives, pipes, or other standalone components directly. This simplifies the application structure and reduces boilerplate. For example:\n\n`@Component({\n  selector: 'app-user',\n  standalone: true,\n  imports: [CommonModule, FormsModule],\n  template: `<input [(ngModel)]=\"name\">`\n})\nexport class UserComponent { name = ''; }\n`\n\nYou can use a standalone component in routes via `loadComponent` or directly in another standalone component’s template. The Angular team now recommends using standalone components for new projects because they make lazy loading and tree‑shaking easier. After this topic, you’ll be able to create and use standalone components and decide when to use them over module‑based ones."
                        }
                    ]
                },
                {
                    "title": "Data Binding",
                    "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": ["Using Interpolation", "Using Property Binding", "Using Event Binding", "Using Two-Way Binding"],
                    "whatToSearch": "angular data binding types explained",
                    "preparationIntro": {
                        "intro": "Data binding connects the component class to the template. Interpolation displays values; property and event binding connect to DOM properties and events; two-way binding syncs model and view.",
                        "points": [
                            "Interpolation: {{ value }} for display",
                            "Property: [prop]=\"expr\" for one-way to DOM",
                            "Event: (click)=\"handler()\" for user actions",
                            "Two-way: [(ngModel)] for forms (requires FormsModule)"
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Use interpolation in a template",
                            "description": "Open your component's template file (e.g., `app.component.html`). Add a property in the component class, like `pageTitle = 'Welcome to Angular';`. In the template, write `<h1>{{ pageTitle }}</h1>`. Save and see the title appear. Now try an expression: `<p>{{ 5 + 3 }}</p>` or `<p>{{ pageTitle.length }}</p>`. Interpolation converts the result to a string and inserts it. Notice that if you use a method call, like `getTitle()`, that method runs on every change detection cycle – avoid heavy logic there. This step shows you the simplest way to display dynamic data.",
                            "whatToSearch": "Angular interpolation display data",
                            "resources": [{ "title": "Binding Syntax", "url": "https://angular.io/guide/binding-syntax" }]
                        },
                        {
                            "title": "Bind to element properties",
                            "description": "In your component, add a boolean property `isButtonDisabled = true` and a string `imageUrl = 'https://angular.io/assets/images/logos/angular/angular.png'`. In the template, add a button with `[disabled]=\"isButtonDisabled\"` and an image with `[src]=\"imageUrl\"`. Save and observe that the button is disabled and the image appears. Now change `isButtonDisabled` to `false` in the code – the button becomes enabled. Property binding is one‑way from component to template. Use it for any DOM property, not just `disabled` and `src`. If you need to bind to an attribute that doesn't have a corresponding property, use `[attr.aria-label]=\"label\"`.",
                            "whatToSearch": "Angular property binding bracket",
                            "resources": [{ "title": "Property Binding", "url": "https://angular.io/guide/property-binding" }]
                        },
                        {
                            "title": "Handle events",
                            "description": "Add a method to your component: `logClick() { console.log('Button clicked'); }`. In the template, add a button with `(click)=\"logClick()\"`. Click the button and watch the console. Now add an input field and bind to the `keyup` event: `<input (keyup)=\"onKeyUp($event)\">`. Define `onKeyUp(event: KeyboardEvent) { console.log(event.key); }`. Type into the input and see each key logged. You can also use template variables: `<input #myInput (keyup)=\"logKey(myInput.value)\">` and `logKey(value: string) { console.log(value); }`. Event binding lets you respond to any user interaction. Remember to call `$event.stopPropagation()` if needed.",
                            "whatToSearch": "Angular event binding click",
                            "resources": [{ "title": "Event Binding", "url": "https://www.geeksforgeeks.org/angular-event-binding/" }]
                        },
                        {
                            "title": "Add two-way binding with ngModel",
                            "description": "Import `FormsModule` in your module (or add it to imports if using standalone). In your component, add a property `userName = ''`. In the template, add `<input [(ngModel)]=\"userName\">` and a paragraph `<p>Hello, {{ userName }}!</p>`. Type in the input and see the paragraph update live. Two‑way binding is syntactic sugar for `[ngModel]=\"userName\" (ngModelChange)=\"userName = $event\"`. It works with inputs, selects, and textareas. For a select, use `<select [(ngModel)]=\"selectedOption\">` with `<option *ngFor=\"let opt of options\">`. This step gives you a quick way to build editable forms.",
                            "whatToSearch": "Angular ngModel two-way binding FormsModule",
                            "resources": [{ "title": "Two-Way Binding", "url": "https://angular.io/guide/two-way-binding" }]
                        },
                        {
                            "title": "Combine all bindings in a small form",
                            "description": "Create a component with a form that collects a user's name and email. Use two‑way binding for both inputs. Add a button that is disabled until both fields are non‑empty (use property binding with an expression like `[disabled]=\"!name || !email\"`). When the button is clicked, emit an event (using `@Output`) that passes the data to a parent component. In the parent, display the submitted data using interpolation. This exercise forces you to use all four binding types together and see how they interact. After completing it, you'll have a solid grasp of Angular's data binding system.",
                            "whatToSearch": "angular data binding example form",
                            "resources": []
                        }
                    ],
                    "resources": [{ "title": "Data Binding", "url": "https://angular.io/guide/binding-syntax", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Using Interpolation",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Using Interpolation"],
                            "whatToSearch": "angular interpolation syntax and examples",
                            "resources": [{ "title": "Interpolation", "url": "https://www.geeksforgeeks.org/angular-interpolation/", "type": "article" }],
                            "description": "Interpolation is the simplest form of data binding: you embed expressions inside double curly braces `{{ }}` in the template. Angular evaluates the expression and converts the result to a string, then inserts it into the DOM. You can use any valid expression that doesn’t have side effects – like property access, arithmetic, or method calls. For example:\n\n`<p>{{ user.name }}</p>\n<p>{{ 2 + 2 }}</p>\n<p>{{ getGreeting() }}</p>\n`\n\nInterpolation escapes HTML by default, preventing XSS attacks. Use safe navigation (`{{ user?.name }}`) to avoid errors when the property is null or undefined. A common pitfall is using complex logic inside expressions – keep them simple and move heavy calculations to component methods. After this topic, you’ll be able to display dynamic data in your templates safely and efficiently."
                        },
                        {
                            "title": "Using Property Binding",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Using Property Binding"],
                            "whatToSearch": "angular property binding vs interpolation",
                            "resources": [{ "title": "Property Binding", "url": "https://angular.io/guide/property-binding", "type": "documentation" }],
                            "description": "Property binding sets a property of a DOM element, directive, or component to a component expression. It uses square brackets: `[property]=\"expression\"`. This is one‑way binding from the component to the template. Use it for properties like `disabled`, `src`, `href`, `value`, etc. Unlike interpolation, property binding can set non‑string values (booleans, numbers, objects). For example:\n\n`<button [disabled]=\"isDisabled\">Save</button>\n<img [src]=\"imageUrl\">\n<div [style.background]=\"bgColor\">...</div>\n`\n\nIf you need to bind to an attribute that doesn’t have a corresponding DOM property, use `[attr.aria-label]=\"label\"`. Avoid calling methods that cause side effects inside property bindings, as they run on every change detection cycle. After this, you’ll be able to control element properties dynamically based on component state."
                        },
                        {
                            "title": "Using Event Binding",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Using Event Binding"],
                            "whatToSearch": "angular event binding example",
                            "resources": [{ "title": "Event Binding", "url": "https://www.geeksforgeeks.org/angular-event-binding/", "type": "article" }],
                            "description": "Event binding lets you respond to user actions like clicks, key presses, or mouse movements. It uses parentheses: `(event)=\"handler()\"`. The handler is a method defined in the component class. You can access the native DOM event using `$event`. For example:\n\n`<button (click)=\"onSave()\">Save</button>\n<input (keyup)=\"onKeyUp($event)\">\n`\n\nYou can also use template variables to pass values without `$event`:\n\n`<input #phone (keyup)=\"onKeyUp(phone.value)\">\n`\n\nEvent binding is one‑way from template to component. Common events include `click`, `submit`, `blur`, `keyup.enter`, etc. Remember to call `$event.stopPropagation()` if needed. After this topic, you’ll be able to handle user interactions and update component state accordingly."
                        },
                        {
                            "title": "Using Two-Way Binding",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Using Two-Way Binding"],
                            "whatToSearch": "angular two way data binding ngmodel",
                            "resources": [{ "title": "Two-Way", "url": "https://angular.io/guide/two-way-binding", "type": "documentation" }],
                            "description": "Two‑way binding keeps the component property and the DOM element in sync. It’s a combination of property binding and event binding, expressed with the `[(ngModel)]` syntax. To use it, you need to import `FormsModule` (or `ReactiveFormsModule`) into your module or standalone component. For example:\n\n`<input [(ngModel)]=\"user.name\">\n<p>Hello {{ user.name }}</p>\n`\n\nWhen the user types, `user.name` updates automatically, and the interpolation reflects the change. Two‑way binding is syntactic sugar for:\n\n`<input [ngModel]=\"user.name\" (ngModelChange)=\"user.name = $event\">\n`\n\nIt’s most useful for form inputs. Be careful not to overuse it; sometimes one‑way binding with explicit events is clearer. After this, you’ll be able to implement editable forms with minimal code."
                        }
                    ]
                }
            ]
        },
        {
            "section": 2,
            "title": "Directives & Pipes",
            "description": "Manipulating the DOM and Transforming Data",
            "topics": [
                {
                    "title": "Using Built-in Directives",
                    "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": ["Conditional Rendering with *ngIf", "Looping with *ngFor", "Dynamic Styling with ngClass/ngStyle", "Multi-way Conditions with *ngSwitch"],
                    "whatToSearch": "angular built-in directives examples",
                    "preparationIntro": {
                        "intro": "Directives add behavior to elements. Structural directives (*ngIf, *ngFor) change the DOM structure. Attribute directives (ngClass, ngStyle) change appearance.",
                        "points": [
                            "*ngIf: show or hide based on condition",
                            "*ngFor: loop over arrays",
                            "ngClass, ngStyle: dynamic classes and styles"
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Use *ngIf for conditional display",
                            "description": "Open a component template and add a button that toggles a boolean `isLoggedIn`. Use `*ngIf=\"isLoggedIn\"` to show a welcome message, and `*ngIf=\"!isLoggedIn\"` to show a login prompt. Then extend it with an `else` block: create an `<ng-template #loginPrompt>` with the login form, and use `*ngIf=\"isLoggedIn; else loginPrompt\"`. Observe that the elements are added/removed from the DOM, not just hidden. This ensures that components inside the condition are destroyed when false, freeing resources. After this, you'll be able to conditionally render parts of your UI efficiently.",
                            "whatToSearch": "Angular ngIf directive conditional",
                            "resources": [{ "title": "ngIf", "url": "https://www.geeksforgeeks.org/angular-ngif-directive/" }]
                        },
                        {
                            "title": "Use *ngFor to render lists",
                            "description": "Create an array of items in your component, e.g., `users = [{ id: 1, name: 'Alice' }, { id: 2, name: 'Bob' }]`. In the template, use `*ngFor=\"let user of users\"` to generate a list. Display `user.name` and add a button to remove an item. After removal, notice that Angular re-renders the list but might recreate all DOM elements unless you add `trackBy`. Implement `trackById(index, user) { return user.id; }` and add `trackBy: trackById` to the `*ngFor`. This prevents DOM thrashing and improves performance, especially with large or frequently updated lists. You'll learn to render dynamic lists efficiently.",
                            "whatToSearch": "Angular ngFor loop list",
                            "resources": [{ "title": "ngFor", "url": "https://angular.io/api/common/NgForOf" }]
                        },
                        {
                            "title": "Apply ngClass and ngStyle",
                            "description": "Add a property `isActive = true` to your component. In the template, use `[ngClass]=\"{'active': isActive, 'inactive': !isActive}\"` on a `<div>`. Watch the class change when you toggle `isActive`. Then try `[ngStyle]=\"{'background-color': isActive ? 'green' : 'red'}\"`. Compare the two approaches: `ngClass` is better for toggling predefined CSS classes, while `ngStyle` is useful for dynamic values that can't be expressed in CSS (like calculated pixel sizes). You'll be able to style elements dynamically based on component state.",
                            "whatToSearch": "Angular ngClass ngStyle dynamic",
                            "resources": [{ "title": "Built-in Directives", "url": "https://angular.io/guide/built-in-directives" }]
                        },
                        {
                            "title": "Use *ngSwitch for multi-way conditionals",
                            "description": "Create a component with a `status` variable that can be 'pending', 'approved', or 'rejected'. In the template, wrap a container with `[ngSwitch]=\"status\"`. Inside, add `*ngSwitchCase=\"'pending'\"`, `*ngSwitchCase=\"'approved'\"`, and `*ngSwitchDefault`. Fill each case with a different message. Change the status via buttons to see the content switch. Compare this with using three separate `*ngIf` directives—`*ngSwitch` is cleaner and more readable. You'll learn to implement tabbed interfaces or status-based views effectively.",
                            "whatToSearch": "Angular ngSwitch directive",
                            "resources": [{ "title": "ngSwitch", "url": "https://angular.io/api/common/NgSwitch" }]
                        },
                        {
                            "title": "Combine directives in a real scenario",
                            "description": "Build a product list component: display an array of products using `*ngFor`, with each product having a price. Use `*ngIf` to show a 'sale' badge only when a product is on sale. Use `[ngClass]` to add a 'discounted' class when price is reduced. Use `*ngSwitch` to display different icons based on product category. This exercise forces you to combine all built-in directives in one cohesive component. You'll finish with a practical understanding of how these directives work together to create dynamic, interactive UIs.",
                            "whatToSearch": "angular directives example product list",
                            "resources": []
                        }
                    ],
                    "resources": [{ "title": "Directives", "url": "https://angular.io/guide/built-in-directives", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Using *ngIf for Conditionals",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Conditional Rendering with *ngIf"],
                            "whatToSearch": "angular ngif with else and then example",
                            "resources": [{ "title": "ngIf", "url": "https://www.geeksforgeeks.org/angular-ngif-directive/", "type": "article" }],
                            "description": "`*ngIf` is a structural directive that adds or removes an element from the DOM based on a condition. Unlike `[hidden]`, which keeps the element in the DOM, `*ngIf` destroys and recreates it, saving memory and preventing unnecessary event listeners. You can use it with an `else` block to show a fallback template, or with `then` to specify a custom template. For example:\n\n`<div *ngIf=\"isLoggedIn; else loginForm\">\n  Welcome back!\n</div>\n<ng-template #loginForm>\n  <input placeholder=\"Username\">\n</ng-template>\n`\n\nYou can also assign the condition result to a template variable using `as`: `*ngIf=\"user$ | async as user\"`. This avoids multiple subscriptions. A common pitfall is forgetting that `0`, `''`, and `false` are falsy – use explicit checks when needed (e.g., `*ngIf=\"count !== null\"`). After this topic, you'll be able to conditionally render content and manage DOM efficiently."
                        },
                        {
                            "title": "Using *ngFor for Lists",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Looping with *ngFor"],
                            "whatToSearch": "angular ngfor trackby performance",
                            "resources": [{ "title": "ngFor", "url": "https://angular.io/api/common/NgForOf", "type": "documentation" }],
                            "description": "`*ngFor` repeats a template for each item in an array. It provides context variables like `index`, `first`, `last`, `even`, and `odd`. For performance, always use `trackBy` when the list can change. Without `trackBy`, Angular removes and recreates all DOM elements when the array changes, causing poor performance and losing focus or state. With `trackBy`, Angular only updates the elements whose identifier changed. Example:\n\n`<li *ngFor=\"let user of users; trackBy: trackById; let i = index\">\n  {{ i }}: {{ user.name }}\n</li>\n`\n\n`trackById(index: number, user: User) { return user.id; }\n`\n\nAvoid using `*ngIf` and `*ngFor` on the same element – wrap the `*ngFor` inside an `<ng-container>` and put the `*ngIf` on that container. After this, you'll be able to render lists efficiently and use advanced loop features."
                        },
                        {
                            "title": "Using [ngClass] and [ngStyle]",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Dynamic Styling with ngClass/ngStyle"],
                            "whatToSearch": "angular ngclass vs ngstyle",
                            "resources": [{ "title": "ngClass ngStyle", "url": "https://www.geeksforgeeks.org/angular-ngclass-directive/", "type": "article" }],
                            "description": "`[ngClass]` and `[ngStyle]` are attribute directives for dynamic styling. `[ngClass]` accepts an object with class names as keys and booleans as values, an array of strings, or a string/expression. It's ideal for toggling CSS classes based on component state. Example:\n\n`<div [ngClass]=\"{'active': isActive, 'disabled': isDisabled}\">\n  Status\n</div>\n`\n\n`[ngStyle]` sets inline styles via an object, e.g., `[ngStyle]=\"{'color': textColor, 'font-size': fontSize + 'px'}\"`. Prefer `ngClass` over `ngStyle` whenever possible, as CSS classes are more performant and maintainable. A common pitfall is using `[ngStyle]` for static styles – define those in CSS instead. Both directives update automatically when their expressions change. After this, you'll be able to apply dynamic styling with precision."
                        },
                        {
                            "title": "Using *ngSwitch for Multi-Way Conditionals",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Multi-way Conditions with *ngSwitch"],
                            "whatToSearch": "angular ngswitch example",
                            "resources": [{ "title": "ngSwitch", "url": "https://angular.io/api/common/NgSwitch", "type": "documentation" }],
                            "description": "`*ngSwitch` is a set of directives that display one of several possible templates based on a value. It's cleaner than multiple `*ngIf` statements for mutually exclusive conditions. Use `[ngSwitch]` on a container, then `*ngSwitchCase` for each matching value, and `*ngSwitchDefault` as a fallback. For example:\n\n`<div [ngSwitch]=\"currentTab\">\n  <div *ngSwitchCase=\"'profile'\">Profile content</div>\n  <div *ngSwitchCase=\"'settings'\">Settings content</div>\n  <div *ngSwitchDefault>Select a tab</div>\n</div>\n`\n\n`*ngSwitch` only renders the matching case, so it's efficient. It's perfect for tab interfaces, status indicators, or any scenario where you have a small set of possible values. A common mistake is forgetting the asterisk on `*ngSwitchCase`. After this, you'll be able to implement clean, readable multi‑way conditional rendering."
                        }
                    ]
                },
                {
                    "title": "Creating Custom Directives",
                    "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": ["Building Attribute Directives", "Building Structural Directives"],
                    "whatToSearch": "angular custom directive tutorial",
                    "preparationIntro": {
                        "intro": "Custom directives extend HTML with reusable behavior. Attribute directives change element appearance or behavior. Structural directives add or remove DOM elements.",
                        "points": [
                            "Attribute: @Directive with @HostListener, @HostBinding",
                            "Structural: manipulate ViewContainerRef and TemplateRef",
                            "Generate with ng g d name"
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create an attribute directive",
                            "description": "Run `ng generate directive highlight`. Open the generated file. Add `@HostBinding('style.backgroundColor') bgColor: string;` and `@HostListener('mouseenter') onMouseEnter() { this.bgColor = 'yellow'; }`. Similarly, handle `mouseleave` to reset the color. Apply the directive to a `<p>` element with `<p appHighlight>Hover me</p>`. Test it. Then extend it by adding an `@Input()` color, so you can customize the highlight color from the template (`<p appHighlight=\"lightblue\">`). This gives you a reusable tooltip‑like effect without writing JavaScript in every component.",
                            "whatToSearch": "Angular attribute directive HostListener",
                            "resources": [{ "title": "Attribute Directives", "url": "https://angular.io/guide/attribute-directives" }]
                        },
                        {
                            "title": "Create a structural directive",
                            "description": "Run `ng generate directive unless`. Open the generated file. Inject `ViewContainerRef` and `TemplateRef`. Create an `@Input()` setter that takes a boolean. In the setter, if the condition is false, call `this.vcRef.createEmbeddedView(this.templateRef)`; if true, call `this.vcRef.clear()`. Use the directive in a template: `<div *appUnless=\"isHidden\">This is visible when isHidden is false</div>`. Test it with a toggle button. This mimics the built‑in `*ngIf` but with reversed logic. You'll understand how structural directives manipulate the DOM and how the asterisk syntax expands to `<ng-template>`.",
                            "whatToSearch": "Angular structural directive ViewContainerRef",
                            "resources": [{ "title": "Structural Directives", "url": "https://angular.io/guide/structural-directives" }]
                        },
                        {
                            "title": "Build a directive that logs element clicks",
                            "description": "Create a new directive `appLogClick`. Use `@HostListener('click')` to log the element's tag name to the console. Apply it to a few elements (button, div, anchor) and observe the logs. This exercise reinforces `@HostListener` and the selector syntax. After this, you'll be able to create simple cross‑cutting behavior that can be attached to any element.",
                            "whatToSearch": "angular directive hostlistener example",
                            "resources": []
                        },
                        {
                            "title": "Create a permission-based directive",
                            "description": "Build an attribute directive `appIfPermission` that takes a permission string. Use a service to check if the user has that permission. If not, set `display: none` on the host element (using `@HostBinding('style.display')`). This is a real‑world example of how directives can handle UI visibility based on user roles. You'll see how directives can encapsulate complex logic and keep templates clean.",
                            "whatToSearch": "angular directive permission based",
                            "resources": []
                        },
                        {
                            "title": "Extend a structural directive with inputs",
                            "description": "Modify the `unless` directive to accept a `then` template and an `else` template, similar to `*ngIf`. Use `@Input('appUnlessThen')` and `@Input('appUnlessElse')` with `TemplateRef`. This will teach you how to pass multiple templates to a structural directive and how to manage multiple embedded views. After this, you'll have built a directive that is as flexible as the built‑in ones.",
                            "whatToSearch": "angular structural directive multiple inputs",
                            "resources": []
                        }
                    ],
                    "resources": [{ "title": "Custom Directives", "url": "https://angular.io/guide/attribute-directives", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Building Attribute Directives",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Building Attribute Directives"],
                            "whatToSearch": "angular attribute directive example",
                            "resources": [{ "title": "Attribute Directives", "url": "https://www.geeksforgeeks.org/angular-custom-directives/", "type": "article" }],
                            "description": "Attribute directives change the appearance or behavior of an existing element. They are applied as attributes, like `<div appHighlight>`. To create one, use `@Directive({ selector: '[appHighlight]' })`. Inside, you can use `@HostBinding` to bind to host properties (e.g., `style.backgroundColor`) and `@HostListener` to react to host events (e.g., `mouseenter`). For example:\n\n`@Directive({ selector: '[appHighlight]' })\nexport class HighlightDirective {\n  @HostBinding('style.backgroundColor') bgColor: string;\n  @HostListener('mouseenter') onMouseEnter() {\n    this.bgColor = 'yellow';\n  }\n  @HostListener('mouseleave') onMouseLeave() {\n    this.bgColor = '';\n  }\n}\n`\n\nYou can also pass parameters via `@Input()` to make the directive configurable. Attribute directives are perfect for cross‑cutting concerns like tooltips, permissions, or logging. After this, you'll be able to create reusable behavior that can be attached to any element without duplicating code."
                        },
                        {
                            "title": "Building Structural Directives",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Building Structural Directives"],
                            "whatToSearch": "angular structural directive example",
                            "resources": [{ "title": "Structural", "url": "https://angular.io/guide/structural-directives", "type": "documentation" }],
                            "description": "Structural directives change the DOM structure by adding or removing elements. They are prefixed with `*` in templates. To build one, you need `ViewContainerRef` (the place where the template will be embedded) and `TemplateRef` (the template to render). The directive typically has an `@Input()` that receives a condition. For example, a simplified `*appUnless` directive:\n\n`@Directive({ selector: '[appUnless]' })\nexport class UnlessDirective {\n  private hasView = false;\n\n  constructor(private templateRef: TemplateRef<any>, private vcRef: ViewContainerRef) {}\n\n  @Input() set appUnless(condition: boolean) {\n    if (!condition && !this.hasView) {\n      this.vcRef.createEmbeddedView(this.templateRef);\n      this.hasView = true;\n    } else if (condition && this.hasView) {\n      this.vcRef.clear();\n      this.hasView = false;\n    }\n  }\n}\n`\n\nThe `*` syntax expands to `<ng-template [appUnless]=\"condition\">`. Structural directives are powerful but require understanding of Angular's view container. After this, you'll be able to create custom structural directives for advanced layout control."
                        }
                    ]
                },
                {
                    "title": "Using Pipes",
                    "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": ["Using Built-in Pipes", "Creating Custom Pipes"],
                    "whatToSearch": "angular pipes tutorial",
                    "preparationIntro": {
                        "intro": "Pipes transform data in templates without changing the source. Use the pipe operator | and chain multiple pipes.",
                        "points": [
                            "Built-in: date, currency, uppercase, lowercase, json",
                            "Custom: create with @Pipe and transform method",
                            "Pure vs impure pipes for change detection"
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Use built-in pipes",
                            "description": "Add a `today` property set to `new Date()` in your component. In the template, display it with `{{ today | date }}`. Then try `{{ today | date:'fullDate' }}` and other formats. Add a `price` property and format it with `{{ price | currency:'EUR' }}`. Chain pipes: `{{ 'hello' | uppercase | slice:0:2 }}`. The `async` pipe is special: if you have an Observable `time$`, use `{{ time$ | async }}` to subscribe and display the latest value. This step shows you how to format data directly in templates, keeping component code clean.",
                            "whatToSearch": "Angular date currency pipe",
                            "resources": [{ "title": "Pipes Overview", "url": "https://angular.io/guide/pipes-overview" }]
                        },
                        {
                            "title": "Create a custom pipe",
                            "description": "Run `ng generate pipe truncate`. Open the generated file; it already contains a `transform` method. Implement it to truncate strings: if `value.length > limit`, return `value.substring(0, limit) + '...'`, else return `value`. Use it in a template: `{{ longText | truncate:50 }}`. Add a second optional argument for the ellipsis string. This pipe will help you keep templates concise and reusable. You'll learn how to encapsulate data transformation logic and reuse it across your app.",
                            "whatToSearch": "Angular custom pipe transform",
                            "resources": [{ "title": "Custom Pipes", "url": "https://angular.io/guide/pipes-custom-data-trans" }]
                        },
                        {
                            "title": "Create a pipe that filters an array by a property",
                            "description": "Build a custom pipe `filterBy` that takes an array and a search term, returning only items whose name property includes the term (case‑insensitive). Use it with `*ngFor=\"let item of items | filterBy:searchTerm\"`. This is a common need, but note: for performance, avoid using impure pipes for filtering large lists (they run on every change detection). Better to filter in the component using a computed property or a service. However, building this pipe will teach you about pipe parameters and the `pure` flag.",
                            "whatToSearch": "angular custom pipe filter array",
                            "resources": []
                        },
                        {
                            "title": "Understand pure vs impure pipes",
                            "description": "Create a pipe that returns a random number. Set `pure: false`. Notice that the random number changes on every mouse movement or input change – because impure pipes run on every change detection. Change it to `pure: true` and see that the value stabilizes. This experiment will help you understand when to use pure (default) and when you might need impure (very rare, e.g., for arrays where the reference doesn't change but content does). After this, you'll be able to make informed decisions about pipe performance.",
                            "whatToSearch": "angular pipe pure vs impure",
                            "resources": []
                        },
                        {
                            "title": "Chain pipes with parameters",
                            "description": "In a template, take a date, pass it through `date:'short'`, then `uppercase`, then `slice:0:5`. See how the result changes. This demonstrates that pipes can be chained, and the output of one pipe becomes the input to the next. You'll learn to combine built‑in and custom pipes for complex formatting in a readable way.",
                            "whatToSearch": "angular pipe chaining example",
                            "resources": []
                        }
                    ],
                    "resources": [{ "title": "Pipes", "url": "https://angular.io/guide/pipes-overview", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Using Built-in Pipes",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Using Built-in Pipes"],
                            "whatToSearch": "angular built-in pipes list with examples",
                            "resources": [{ "title": "Built-in Pipes", "url": "https://www.geeksforgeeks.org/angular-pipes/", "type": "article" }],
                            "description": "Angular provides several built‑in pipes for common data transformations. The `date` pipe formats dates (`{{ today | date:'fullDate' }}`). `currency` formats numbers as money (`{{ price | currency:'USD':'symbol':'1.2-2' }}`). `uppercase`, `lowercase`, `titlecase` change string casing. `json` is useful for debugging (`{{ obj | json }}`). The `async` pipe subscribes to an Observable or Promise and renders the latest value, automatically unsubscribing when the component is destroyed, preventing memory leaks. You can chain pipes: `{{ text | uppercase | slice:0:10 }}`. Pipes are pure by default, meaning they only re‑run when the input reference changes, which is efficient. After this, you'll be able to format data directly in templates without cluttering component code."
                        },
                        {
                            "title": "Creating Custom Pipes",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Creating Custom Pipes"],
                            "whatToSearch": "angular custom pipe example with parameters",
                            "resources": [{ "title": "Custom Pipes", "url": "https://angular.io/guide/pipes-custom-data-trans", "type": "documentation" }],
                            "description": "Custom pipes allow you to encapsulate reusable data transformations. They implement the `PipeTransform` interface with a `transform` method. For example, a pipe that truncates text:\n\n`@Pipe({ name: 'truncate' })\nexport class TruncatePipe implements PipeTransform {\n  transform(value: string, limit: number = 50, ellipsis: string = '...'): string {\n    return value.length > limit ? value.substring(0, limit) + ellipsis : value;\n  }\n}\n`\n\nUse it in a template: `{{ longText | truncate:30:'...read more' }}`. Pipes can be pure (default) or impure (`pure: false`). Pure pipes run only when the input value or parameters change, which is usually what you want. Impure pipes run on every change detection, so use them sparingly (e.g., for filtering where the array reference may stay the same but its content changes). After this, you'll be able to create reusable transformation logic for your templates."
                        }
                    ]
                }
            ]
        },
        {
            "section": 3,
            "title": "Services & Dependency Injection",
            "description": "Sharing Data and Logic",
            "topics": [
                {
                    "title": "Creating Services",
                    "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": ["Building Reusable Services", "Using @Injectable for DI"],
                    "whatToSearch": "angular service example with dependency injection",
                    "preparationIntro": {
                        "intro": "Services encapsulate business logic and shared state. They are injectable and typically provided at root or module level. Use for API calls, logging, and shared data.",
                        "points": [
                            "Create with ng g s name",
                            "@Injectable({ providedIn: 'root' }) for app-wide",
                            "Inject in constructor for use"
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Generate a service",
                            "description": "Open your terminal and run `ng generate service hero` (or `ng g s hero`). The CLI creates a `hero.service.ts` file with a class decorated with `@Injectable({ providedIn: 'root' })`. Open the file – you'll see the service is empty. Add a method `getHeroes()` that returns an array of strings like `['Batman', 'Superman']`. This service can now be injected anywhere in your app. This step gives you a concrete service that you can use in components.",
                            "whatToSearch": "Angular generate service",
                            "resources": [{ "title": "Services", "url": "https://angular.io/guide/architecture-services" }]
                        },
                        {
                            "title": "Inject and use the service",
                            "description": "Open a component (e.g., `app.component.ts`). Add the service to the constructor: `constructor(private heroService: HeroService) {}`. In the component's `ngOnInit`, call `this.heroService.getHeroes()` and assign the result to a component property. Display the heroes in the template using `*ngFor`. Notice that you never call `new HeroService()` – Angular provides it automatically. This demonstrates how dependency injection works and keeps your component clean. You'll be able to use any service in any component without manual instantiation.",
                            "whatToSearch": "Angular inject service constructor",
                            "resources": [{ "title": "Service Basics", "url": "https://www.geeksforgeeks.org/angular-services/" }]
                        },
                        {
                            "title": "Create a service with a private property and a public getter",
                            "description": "Extend the `HeroService` by adding a private array `private heroes = ['Batman', 'Superman']`. Add a public method `addHero(hero: string)` that pushes the new hero to the array. In your component, add an input field and a button that calls the service's `addHero` method. After adding, the list should update. Because the service is a singleton, any component that injects it will see the same list. This exercise shows how services can hold and share state across components. After this, you'll be able to build services that manage shared data.",
                            "whatToSearch": "angular service with state example",
                            "resources": []
                        },
                        {
                            "title": "Use the service to fetch data asynchronously",
                            "description": "Modify the `getHeroes` method to return an Observable using `of(heroes)` from RxJS. In the component, subscribe to the observable and assign the result. Then change the method to simulate an HTTP call with `delay(2000)` to see loading states. This prepares you for real HTTP services. You'll learn to handle asynchronous data in services and components.",
                            "whatToSearch": "angular service observable example",
                            "resources": []
                        }
                    ],
                    "resources": [{ "title": "Services", "url": "https://angular.io/guide/architecture-services", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Building Services",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Building Reusable Services"],
                            "whatToSearch": "angular service best practices and examples",
                            "resources": [{ "title": "Service Basics", "url": "https://www.geeksforgeeks.org/angular-services/", "type": "article" }],
                            "description": "Services in Angular are classes that focus on business logic, data fetching, or shared state, keeping components lean. You generate a service with `ng generate service hero`. The generated class is decorated with `@Injectable({ providedIn: 'root' })`, which makes it a singleton available throughout the app. For example, a service that fetches heroes:\n\n`@Injectable({ providedIn: 'root' })\nexport class HeroService {\n  getHeroes() { return ['Batman', 'Superman']; }\n}\n`\n\nComponents then inject the service via their constructor: `constructor(private heroService: HeroService) {}`. This keeps components focused on presentation, while services handle logic. Services are also the perfect place for HTTP requests, logging, or sharing data between components. A common pitfall is putting too much logic in components – instead, move it to services for reusability and testability. After this, you’ll be able to extract logic from components into reusable services."
                        },
                        {
                            "title": "Using @Injectable Decorator",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Using @Injectable for DI"],
                            "whatToSearch": "angular injectable providedin root vs providers array",
                            "resources": [{ "title": "@Injectable", "url": "https://angular.io/api/core/Injectable", "type": "documentation" }],
                            "description": "The `@Injectable` decorator marks a class as available for dependency injection. The `providedIn` property tells Angular where to provide the service. `providedIn: 'root'` makes it a singleton for the entire application – the most common choice. You can also provide it at the module level (in `providers` array of a module) to limit its scope, or at the component level (in `providers` array of a component) to get a new instance per component. For example, if you want a separate instance for each component, you’d omit `providedIn` and add the service to the component’s `providers` array:\n\n`@Component({\n  selector: 'app-user',\n  providers: [UserService]\n})\n`\n\nThis ensures each component gets its own `UserService` instance. The `@Injectable` decorator also allows you to specify dependencies that the service itself needs, which Angular then resolves recursively. After this topic, you’ll understand the different ways to control service scope and the purpose of the `@Injectable` decorator."
                        }
                    ]
                },
                {
                    "title": "Understanding Dependency Injection",
                    "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": ["Injecting Services", "Configuring Providers"],
                    "whatToSearch": "angular dependency injection providers explained",
                    "preparationIntro": {
                        "intro": "Angular's DI system provides instances of services to components. Constructor injection is the standard approach. Providers control how and where instances are created.",
                        "points": [
                            "Constructor injection: constructor(private svc: MyService)",
                            "providedIn: 'root' vs module vs component",
                            "Inject tokens for non-class dependencies"
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Inject a service via constructor",
                            "description": "In a component, add a constructor that takes a service parameter: `constructor(private heroService: HeroService) {}`. Now you can call `this.heroService.getHeroes()` anywhere in the component. Notice that you never create an instance with `new`. Angular's injector looks up the service in its hierarchy and provides it. This is called constructor injection. To see the injector in action, try injecting a service that is not provided – you'll get a null injector error. This step teaches you the standard way to get dependencies.",
                            "whatToSearch": "Angular constructor inject service",
                            "resources": [{ "title": "DI", "url": "https://angular.io/guide/dependency-injection" }]
                        },
                        {
                            "title": "Understand providedIn scope",
                            "description": "Create a service `LocalService` without the `providedIn` property. In a component, add it to the `providers` array of the component's decorator. Inject it into that component and into a child component. Notice that both components get the same instance because the provider is at the parent level. Now move the provider to the child only – each component gets its own instance. This experiment shows how scope affects instance sharing. You'll understand when to use root, module, or component providers.",
                            "whatToSearch": "Angular providedIn root vs providers",
                            "resources": [{ "title": "Providers", "url": "https://angular.io/guide/providers" }]
                        },
                        {
                            "title": "Create a component‑scoped service",
                            "description": "Create a service `ScopedCounter` that holds a `count` property. In a parent component, add it to `providers: [ScopedCounter]`. Also inject it into the parent and a child component. Increment the count in the parent and check the child's count – they share the same instance. Now create another sibling component that does NOT have the service in its providers – it will not have access. This demonstrates that providers create a new instance for each component branch when placed in the component's providers array. After this, you'll be able to design component‑scoped services for isolated state.",
                            "whatToSearch": "angular component scope service example",
                            "resources": []
                        },
                        {
                            "title": "Use the inject function (Angular 14+)",
                            "description": "Replace constructor injection with the `inject` function. In a component, add `private heroService = inject(HeroService);` inside the class, not in the constructor. This is especially useful for services that need to be used in lifecycle hooks or in injection contexts. Also try injecting an optional service with `inject(OptionalService, { optional: true })`. This step introduces the modern functional injection style.",
                            "whatToSearch": "angular inject function example",
                            "resources": []
                        }
                    ],
                    "resources": [{ "title": "DI", "url": "https://angular.io/guide/dependency-injection", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Injecting Services",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Injecting Services"],
                            "whatToSearch": "angular constructor injection vs inject function",
                            "resources": [{ "title": "DI Basics", "url": "https://www.geeksforgeeks.org/angular-dependency-injection/", "type": "article" }],
                            "description": "Dependency injection is a design pattern where a class receives its dependencies from an external source rather than creating them itself. In Angular, you inject services via the constructor. For example:\n\n`constructor(private heroService: HeroService) {}\n`\n\nAngular looks up the service in its injector hierarchy and provides an instance. You can also use the `inject` function (Angular 14+): `heroService = inject(HeroService);`. This can be more convenient in certain contexts, especially when you need to inject inside a service or a guard. The injector hierarchy mirrors the component tree: if a service is provided at the root, it’s a singleton; if provided at a component, that component and its children get the same instance, but different component branches get different instances. A common mistake is to create a new instance with `new MyService()` – this bypasses DI and leads to hard‑to‑test code. After this, you’ll be able to inject services properly and understand how instances are shared or isolated."
                        },
                        {
                            "title": "Understanding Providers",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Configuring Providers"],
                            "whatToSearch": "angular providers useclass usevalue example",
                            "resources": [{ "title": "Providers", "url": "https://angular.io/guide/providers", "type": "documentation" }],
                            "description": "Providers tell Angular how to create an instance of a dependency. The simplest form is the `providedIn` property. But you can also explicitly define providers using an object with `provide` (the injection token) and `useClass`, `useValue`, `useFactory`, or `useExisting`. For example, to provide a mock service in tests:\n\n`{ provide: HeroService, useClass: MockHeroService }\n`\n\n`useValue` is useful for constants or configuration objects:\n\n`{ provide: API_URL, useValue: 'https://api.example.com' }\n`\n\n`useFactory` allows you to create the service dynamically, with dependencies:\n\n`{ provide: Logger, useFactory: (config: ConfigService) => new Logger(config.level), deps: [ConfigService] }\n`\n\n`useExisting` aliases one token to another. Providers can be scoped at the root, module, or component level. Understanding providers gives you fine‑grained control over how dependencies are instantiated. After this topic, you’ll be able to configure advanced DI scenarios like mocking, multi‑providers, and factory‑based creation."
                        }
                    ]
                },
                {
                    "title": "Communicating Between Components",
                    "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": ["Using @Input and @Output", "Using Services for Communication", "Using ViewChild and ContentChild"],
                    "whatToSearch": "angular component communication patterns",
                    "preparationIntro": {
                        "intro": "Components communicate via @Input (parent to child), @Output (child to parent with events), or shared services (any-to-any). Choose based on relationship.",
                        "points": [
                            "@Input: pass data down",
                            "@Output + EventEmitter: emit events up",
                            "Service: share state across siblings or distant components"
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Pass data with @Input",
                            "description": "Create a child component `HeroDetail`. Add an `@Input() hero: string;`. In the parent component template, use `<app-hero-detail [hero]=\"selectedHero\"></app-hero-detail>`. When `selectedHero` changes, the child receives the new value. Inside the child, you can use `hero` in its template. This is the primary way to pass data from a parent to a child. Add an `ngOnChanges` lifecycle hook to see when the input changes. After this, you'll be able to create reusable child components that receive data from their parents.",
                            "whatToSearch": "Angular Input parent child data",
                            "resources": [{ "title": "Component Interaction", "url": "https://angular.io/guide/component-interaction" }]
                        },
                        {
                            "title": "Emit events with @Output",
                            "description": "Extend the `HeroDetail` child to have a delete button. In the child, add `@Output() delete = new EventEmitter<string>();`. When the button is clicked, call `this.delete.emit(this.hero);`. In the parent template, listen for the event: `<app-hero-detail (delete)=\"onDelete($event)\"></app-hero-detail>`. The parent's `onDelete` method receives the hero name. This pattern allows the child to notify the parent of user actions without needing to know the parent's logic. You'll learn to build components that can communicate upwards.",
                            "whatToSearch": "Angular Output EventEmitter",
                            "resources": [{ "title": "Input Output", "url": "https://www.geeksforgeeks.org/angular-input-output/" }]
                        },
                        {
                            "title": "Share state via service",
                            "description": "Create a `DataService` with a `BehaviorSubject`. In one component, call `dataService.updateData('new value')`. In another component, subscribe to `dataService.data$` using the async pipe in the template. This enables communication between unrelated components (siblings, cousins). Make sure to clean up subscriptions to avoid memory leaks. You can also use `takeUntilDestroyed` (Angular 16+) for automatic cleanup. This step shows you the most flexible communication method.",
                            "whatToSearch": "Angular service share state components",
                            "resources": [{ "title": "Service Communication", "url": "https://angular.io/guide/component-interaction#parent-and-children-communicate-using-a-service" }]
                        },
                        {
                            "title": "Use ViewChild to call a child component method",
                            "description": "In a parent component, add a template reference to a child component: `<app-child #childComp></app-child>`. In the parent class, use `@ViewChild('childComp') child: ChildComponent;`. In `ngAfterViewInit`, call `this.child.someMethod()`. This is useful when you need to imperatively control a child (e.g., focusing an input or resetting a form). Be cautious with this pattern; prefer data binding when possible. After this, you'll be able to access child components directly when needed.",
                            "whatToSearch": "angular viewchild example",
                            "resources": []
                        },
                        {
                            "title": "Use ContentChild to access projected content",
                            "description": "Create a `CardComponent` that uses `<ng-content></ng-content>`. In the parent, use `<app-card> <h2 #header>Title</h2> </app-card>`. In the `CardComponent`, use `@ContentChild('header') header: ElementRef;` to access the projected element. This is useful for creating layout components that need to interact with projected content. You'll understand the difference between ViewChild (template children) and ContentChild (projected children).",
                            "whatToSearch": "angular contentchild example",
                            "resources": []
                        }
                    ],
                    "resources": [{ "title": "Component Interaction", "url": "https://angular.io/guide/component-interaction", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Using @Input and @Output",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Using @Input and @Output"],
                            "whatToSearch": "angular input output example",
                            "resources": [{ "title": "Input Output", "url": "https://www.geeksforgeeks.org/angular-input-output/", "type": "article" }],
                            "description": "`@Input` and `@Output` are the standard way for parent and child components to communicate. `@Input` allows a parent to pass data to a child. For example:\n\n`// child component\n@Input() hero: Hero;\n`\n\n`<app-hero-detail [hero]=\"selectedHero\"></app-hero-detail>\n`\n\n`@Output` allows the child to emit events to the parent. It uses an `EventEmitter`:\n\n`@Output() delete = new EventEmitter<Hero>();\n`\n\n`<button (click)=\"delete.emit(hero)\">Delete</button>\n`\n\n`<app-hero-detail (delete)=\"onDelete($event)\"></app-hero-detail>\n`\n\nThis pattern keeps the component hierarchy predictable. Use `@Input` for configuration, and `@Output` for notifying parents of user actions. A common pitfall is forgetting to declare `@Output` as an event emitter or using the wrong variable name. After this, you’ll be able to build reusable components that interact with their parents cleanly."
                        },
                        {
                            "title": "Using Services for Communication",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Using Services for Communication"],
                            "whatToSearch": "angular service subject behavior subject communication",
                            "resources": [{ "title": "Service Communication", "url": "https://angular.io/guide/component-interaction#parent-and-children-communicate-using-a-service", "type": "documentation" }],
                            "description": "For components that are not directly related (siblings, cousins, or deeply nested), a shared service is the best approach. The service holds state and exposes an Observable (like a `BehaviorSubject`) that components can subscribe to. For example:\n\n`@Injectable({ providedIn: 'root' })\nexport class DataService {\n  private dataSubject = new BehaviorSubject<string>('initial');\n  data$ = this.dataSubject.asObservable();\n\n  updateData(newData: string) { this.dataSubject.next(newData); }\n}\n`\n\nComponents inject the service and subscribe to `data$` (often with the `async` pipe). They can also call `updateData` to push new values. This pattern decouples components and makes state management predictable. A common pitfall is forgetting to unsubscribe from Observables, which can cause memory leaks. Use `async` pipe or `takeUntilDestroyed` (Angular 16+) to handle cleanup. After this topic, you’ll be able to share data between any components using a service."
                        },
                        {
                            "title": "Using ViewChild and ContentChild",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Using ViewChild and ContentChild"],
                            "whatToSearch": "angular viewchild vs contentchild",
                            "resources": [{ "title": "ViewChild", "url": "https://angular.io/api/core/ViewChild", "type": "documentation" }],
                            "description": "`@ViewChild` and `@ContentChild` give a parent component direct access to a child component, directive, or DOM element in its template or content. `@ViewChild` queries elements that are directly in the component’s template. For example, to get a reference to a child component:\n\n`@ViewChild(ChildComponent) child: ChildComponent;\nngAfterViewInit() { this.child.someMethod(); }\n`\n\n`@ContentChild` queries elements that are projected via `<ng-content>`. Use `@ViewChildren` and `@ContentChildren` for multiple references. This is useful when you need to imperatively control a child (e.g., focus an input, reset a form). However, use this sparingly; prefer data binding and events when possible. The references are available only after the view/content has been initialized (`ngAfterViewInit` / `ngAfterContentInit`). After this, you’ll be able to access child components directly when needed."
                        }
                    ]
                }
            ]
        },
        {
            "section": 4,
            "title": "Routing & Navigation",
            "description": "Building Multi-Page Applications",
            "topics": [
                {
                    "title": "Setting up Routing",
                    "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Configuring Routes", "Using RouterLink", "Using Router Outlet"],
                    "whatToSearch": "angular routing setup with routerlink and routeroutlet",
                    "preparationIntro": {
                        "intro": "Angular Router enables client-side navigation. Define routes, add RouterOutlet for rendering, and use RouterLink for navigation links.",
                        "points": [
                            "Define routes in app-routing.module or routes array",
                            "RouterOutlet: placeholder for routed component",
                            "RouterLink: navigation without full reload"
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Configure routes",
                            "description": "Open your terminal and create a new Angular app with routing: `ng new routing-demo --routing`. The CLI generates an `app-routing.module.ts` file. Open it and define a few routes: `{ path: '', component: HomeComponent }`, `{ path: 'about', component: AboutComponent }`, and `{ path: '**', component: NotFoundComponent }`. Register the routes with `RouterModule.forRoot(routes)`. This sets up the router to match URL paths to components. After this step, you'll have a working routing configuration.",
                            "whatToSearch": "Angular RouterModule routes config",
                            "resources": [{ "title": "Routing Overview", "url": "https://angular.io/guide/routing-overview" }]
                        },
                        {
                            "title": "Add RouterOutlet and RouterLink",
                            "description": "In `app.component.html`, replace the default content with `<router-outlet></router-outlet>` – this is where routed components will render. Add a navigation menu with links: `<a routerLink=\"/\">Home</a>` and `<a routerLink=\"/about\">About</a>`. Use `routerLinkActive=\"active\"` to highlight the current link. Test by clicking the links – the URL changes and the component renders without a full page reload. This demonstrates client‑side navigation and the role of `RouterOutlet`. You'll now have a functional multi‑page app.",
                            "whatToSearch": "Angular RouterOutlet RouterLink",
                            "resources": [{ "title": "RouterLink", "url": "https://angular.io/api/router/RouterLink" }]
                        },
                        {
                            "title": "Create a 404 page and a default route",
                            "description": "Generate a `NotFoundComponent` with `ng g c not-found`. In the routes array, add `{ path: '**', component: NotFoundComponent }` as the last route. Also add an empty path redirect: `{ path: '', redirectTo: '/home', pathMatch: 'full' }`. Create a `HomeComponent` and set it as the target. Test by navigating to a non‑existent URL – you should see the 404 page. This ensures your app handles unknown URLs gracefully and sets a default entry point.",
                            "whatToSearch": "angular wildcard route 404",
                            "resources": []
                        },
                        {
                            "title": "Configure named outlets",
                            "description": "Create a layout component with two `<router-outlet>`: one primary and one named `name=\"sidebar\"`. Define routes with `outlet` property: `{ path: 'sidebar', component: SidebarComponent, outlet: 'sidebar' }`. Link to it with `[routerLink]=\"[{ outlets: { sidebar: ['sidebar'] } }]\"`. This step introduces auxiliary routes, useful for split‑screen layouts. You'll learn how to manage multiple view outlets simultaneously.",
                            "whatToSearch": "angular named router outlet example",
                            "resources": []
                        }
                    ],
                    "resources": [{ "title": "Routing", "url": "https://angular.io/guide/routing-overview", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Configuring Routes",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Configuring Routes"],
                            "whatToSearch": "angular route configuration with redirects and wildcards",
                            "resources": [{ "title": "Route Config", "url": "https://www.geeksforgeeks.org/angular-routing/", "type": "article" }],
                            "description": "Routing in Angular is defined via a `Routes` array where each object maps a URL path to a component. For example:\n\n`const routes: Routes = [\n  { path: 'home', component: HomeComponent },\n  { path: 'heroes', component: HeroesComponent },\n  { path: '', redirectTo: '/home', pathMatch: 'full' },\n  { path: '**', component: PageNotFoundComponent }\n];\n`\n\nThe order matters – the router uses the first match. The empty path redirect is common to set a default route. The wildcard `**` should be last to catch any undefined paths. In a module‑based app, you register routes with `RouterModule.forRoot(routes)`. For standalone apps, use `provideRouter(routes)`. You can also lazily load modules or components with `loadChildren` or `loadComponent`. A common pitfall is forgetting `pathMatch: 'full'` on empty path redirects, which can cause unexpected matches. After this, you’ll be able to set up routing for your app and understand the basic routing configuration."
                        },
                        {
                            "title": "Using RouterLink",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Using RouterLink"],
                            "whatToSearch": "angular routerlink active and parameters",
                            "resources": [{ "title": "RouterLink", "url": "https://angular.io/api/router/RouterLink", "type": "documentation" }],
                            "description": "`RouterLink` is a directive that creates a link to a route. It replaces the standard `href` and enables client‑side navigation without page reloads. Use it as `routerLink=\"/path\"` for static paths, or `[routerLink]=\"['/path', id]\"` for dynamic segments. You can also include query parameters and fragments:\n\n`<a [routerLink]=\"['/hero', hero.id]\" [queryParams]=\"{edit: true}\" fragment=\"details\">Edit</a>\n`\n\n`routerLinkActive` applies a CSS class when the link is active (e.g., `routerLinkActive=\"active\"`). For exact matching, add `[routerLinkActiveOptions]=\"{exact: true}\"`. This is useful for highlighting the current menu item. A common mistake is using `href` instead of `routerLink`, which causes a full page reload. After this, you’ll be able to create navigation links that work seamlessly with the router."
                        },
                        {
                            "title": "Using Router Outlet",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Using Router Outlet"],
                            "whatToSearch": "angular router outlet nested and named",
                            "resources": [{ "title": "Router Outlet", "url": "https://www.geeksforgeeks.org/angular-router-outlet/", "type": "article" }],
                            "description": "`<router-outlet>` is the placeholder where the routed component is rendered. You typically place it in your main app template (e.g., `app.component.html`). For nested routes, you need additional outlets. For example, if you have a parent component with its own `<router-outlet>`, you can define child routes:\n\n`{\n  path: 'dashboard',\n  component: DashboardComponent,\n  children: [\n    { path: 'stats', component: StatsComponent },\n    { path: 'settings', component: SettingsComponent }\n  ]\n}\n`\n\nThen in `DashboardComponent`'s template, you place another `<router-outlet>` where the children will render. Named outlets (e.g., `<router-outlet name=\"sidebar\">`) allow multiple independent outlets. A common pitfall is forgetting to add the outlet in the parent template, resulting in nothing rendering. After this, you’ll be able to structure your app with nested views and multiple outlets."
                        }
                    ]
                },
                {
                    "title": "Advanced Routing",
                    "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Using Route Parameters", "Using Child Routes", "Using Route Guards"],
                    "whatToSearch": "angular route parameters child routes and guards",
                    "preparationIntro": {
                        "intro": "Advanced routing covers route parameters, child routes, lazy loading, and guards. Use ActivatedRoute to read params; guards to protect routes.",
                        "points": [
                            ":id in path for params; ActivatedRoute to read",
                            "children array for nested routes",
                            "CanActivate, CanDeactivate for guards"
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Read route parameters",
                            "description": "Define a route with a parameter: `{ path: 'hero/:id', component: HeroDetailComponent }`. In `HeroDetailComponent`, inject `ActivatedRoute`. Read the parameter in `ngOnInit` using `this.route.snapshot.params['id']`. For reactive updates (e.g., when navigating to a different hero without reloading the component), subscribe to `this.route.params` and unsubscribe in `ngOnDestroy`. Display the id in the template. This step gives you the ability to build dynamic pages that respond to URL segments.",
                            "whatToSearch": "Angular ActivatedRoute params",
                            "resources": [{ "title": "Route Params", "url": "https://www.geeksforgeeks.org/angular-route-parameters/" }]
                        },
                        {
                            "title": "Create child routes",
                            "description": "Create a parent component `DashboardComponent` with a sidebar and a `<router-outlet>`. Define child routes under a parent path: `{ path: 'dashboard', component: DashboardComponent, children: [ { path: 'stats', component: StatsComponent }, { path: 'settings', component: SettingsComponent } ] }`. Now when you navigate to `/dashboard/stats`, the `StatsComponent` renders inside the `DashboardComponent`'s outlet. This is perfect for tabbed interfaces or nested layouts. You'll learn to build complex UI hierarchies.",
                            "whatToSearch": "Angular child routes nested",
                            "resources": [{ "title": "Child Routes", "url": "https://angular.io/guide/router#child-routing" }]
                        },
                        {
                            "title": "Implement a route guard",
                            "description": "Generate an `AuthGuard` service that implements `CanActivate`. In `canActivate`, return `true` if the user is logged in, else redirect to `/login` by returning `this.router.parseUrl('/login')`. Apply the guard to a protected route: `{ path: 'admin', component: AdminComponent, canActivate: [AuthGuard] }`. Test it by trying to access the admin route when logged out. This step secures your routes and shows how guards control access.",
                            "whatToSearch": "Angular CanActivate route guard",
                            "resources": [{ "title": "Guards", "url": "https://www.geeksforgeeks.org/angular-route-guards/" }]
                        },
                        {
                            "title": "Use Resolve to pre‑fetch data",
                            "description": "Create a resolver service that implements `Resolve`. In the `resolve` method, fetch data (e.g., from an API) and return it. In the route config, add `resolve: { hero: HeroResolver }`. In the component, access the resolved data via `this.route.snapshot.data['hero']`. This prevents the component from loading without data and improves the user experience by showing a loading spinner until data is ready. You'll learn to prefetch data before activating a route.",
                            "whatToSearch": "angular route resolver example",
                            "resources": []
                        },
                        {
                            "title": "Implement CanDeactivate to prevent accidental navigation",
                            "description": "Create a guard that implements `CanDeactivate` with a generic type for your component. In the guard, call a method on the component (e.g., `canExit()`) that returns `true` or a confirmation dialog. Add the guard to a route that contains a form: `canDeactivate: [CanDeactivateGuard]`. This prevents users from leaving the page with unsaved changes. You'll build a user‑friendly guard that asks for confirmation.",
                            "whatToSearch": "angular candeactivate guard example",
                            "resources": []
                        }
                    ],
                    "resources": [{ "title": "Advanced Routing", "url": "https://angular.io/guide/router", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Using Route Parameters",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Using Route Parameters"],
                            "whatToSearch": "angular get route params from activatedroute",
                            "resources": [{ "title": "Route Params", "url": "https://www.geeksforgeeks.org/angular-route-parameters/", "type": "article" }],
                            "description": "Route parameters are defined in the path using a colon, like `hero/:id`. To access them, inject `ActivatedRoute`. You can use `snapshot.params` for one‑time access (e.g., on initial load) or subscribe to `params` for reactive updates (e.g., when the user navigates to another hero without leaving the component). For example:\n\n`constructor(private route: ActivatedRoute) {\n  this.route.params.subscribe(params => {\n    const id = params['id'];\n    this.loadHero(id);\n  });\n}\n`\n\nRemember to unsubscribe if you subscribe manually; use `async` pipe or `takeUntilDestroyed` to avoid memory leaks. You can also read query parameters via `route.queryParams`. A common pitfall is using snapshot when the component is reused (e.g., navigating from `/hero/1` to `/hero/2` without leaving the component) – snapshot will not update, so you need the observable. After this, you’ll be able to build routes that respond to dynamic segments and fetch corresponding data."
                        },
                        {
                            "title": "Using Child Routes",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Using Child Routes"],
                            "whatToSearch": "angular nested routes example",
                            "resources": [{ "title": "Child Routes", "url": "https://angular.io/guide/router#child-routing", "type": "documentation" }],
                            "description": "Child routes allow you to nest components within a parent layout. Define them using the `children` property of a route. The parent component must contain a `<router-outlet>` where the child components will render. For example:\n\n`{\n  path: 'dashboard',\n  component: DashboardComponent,\n  children: [\n    { path: 'stats', component: StatsComponent },\n    { path: 'settings', component: SettingsComponent }\n  ]\n}\n`\n\nThen in `DashboardComponent`'s template:\n\n`<h2>Dashboard</h2>\n<router-outlet></router-outlet>\n`\n\nWhen the user navigates to `/dashboard/stats`, the `StatsComponent` renders inside the outlet. Child routes are ideal for tabbed interfaces, wizards, or any scenario where you have a consistent parent layout. A common mistake is forgetting to add the outlet in the parent, causing the child component to never appear. After this, you’ll be able to build complex multi‑level navigation."
                        },
                        {
                            "title": "Using Route Guards",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Using Route Guards"],
                            "whatToSearch": "angular route guards canactivate candeactivate resolve",
                            "resources": [{ "title": "Guards", "url": "https://www.geeksforgeeks.org/angular-route-guards/", "type": "article" }],
                            "description": "Route guards control whether a user can navigate to or away from a route. Common guards include `CanActivate` (check if user is allowed to enter), `CanDeactivate` (confirm leaving, e.g., unsaved changes), `Resolve` (fetch data before activation), and `CanLoad` (prevent lazy loading). They can return a boolean, a `UrlTree`, or an Observable/Promise. For example, an auth guard:\n\n`@Injectable({ providedIn: 'root' })\nexport class AuthGuard implements CanActivate {\n  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {\n    return this.authService.isLoggedIn() ? true : this.router.parseUrl('/login');\n  }\n}\n`\n\nAdd it to routes: `{ path: 'admin', component: AdminComponent, canActivate: [AuthGuard] }`. Guards are run before the route is activated, so they can prevent access or redirect. Functional guards using the `inject` function are now preferred. A common pitfall is returning a simple boolean without considering async checks. After this, you’ll be able to secure your routes and implement pre‑navigation checks."
                        }
                    ]
                }
            ]
        },

        // =========================================================================
        // PHASE 2: INTERMEDIATE ANGULAR (Weeks 5-7)
        // =========================================================================
        {
            "section": 5,
            "title": "Forms & Validation",
            "description": "Handling User Input",
            "topics": [
                {
                    "title": "Using Template-Driven Forms",
                    "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Building Template-Driven Forms", "Adding Template Validation"],
                    "whatToSearch": "angular template driven forms with validation example",
                    "preparationIntro": {
                        "intro": "Template-driven forms use ngModel and directives in the template. Simpler for basic forms. Import FormsModule. Validation uses template directives.",
                        "points": [
                            "FormsModule for ngModel",
                            "ngModel with name for form control",
                            "Validation: required, minlength, pattern in template"
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create a form with ngModel",
                            "description": "Open your component template and add an HTML form. Import `FormsModule` in your module or standalone component. For each input, add `[(ngModel)]` and a `name` attribute. Wrap the form in an `<form #myForm=\"ngForm\">` element to capture the entire form state. Add a submit button with `(ngSubmit)=\"onSubmit(myForm)\"`. In the component class, define an `onSubmit` method that logs the form value. This gives you a two-way bound form with access to the form's validity and values.",
                            "whatToSearch": "Angular template form ngModel FormsModule",
                            "resources": [{ "title": "Template Forms", "url": "https://angular.io/guide/forms-overview#template-driven-forms" }]
                        },
                        {
                            "title": "Add validation",
                            "description": "Extend the form by adding validation directives: `required`, `minlength=\"3\"`, `pattern=\"[a-zA-Z]+\"`. For each input, add a template reference variable like `#name=\"ngModel\"`. In the template, use `*ngIf=\"name.invalid && name.touched\"` to show error messages. Disable the submit button with `[disabled]=\"myForm.invalid\"`. Test by submitting empty or invalid values. This teaches you how to display user-friendly validation feedback and prevent invalid submissions.",
                            "whatToSearch": "Angular form validation required",
                            "resources": [{ "title": "Validation", "url": "https://angular.io/guide/form-validation" }]
                        },
                        {
                            "title": "Create a custom validator directive for password confirmation",
                            "description": "Generate a directive `ng g directive confirmPassword`. Implement a validator that checks if the password and confirm password fields match. Use `@Directive({ selector: '[appConfirmPassword]', providers: [{ provide: NG_VALIDATORS, useExisting: ConfirmPasswordDirective, multi: true }] })`. In the `validate` method, get the values from the form control's parent and compare. Apply the directive to the confirm password input: `<input [(ngModel)]=\"confirm\" name=\"confirm\" appConfirmPassword>`. This step gives you hands‑on experience building reusable template‑driven validators.",
                            "whatToSearch": "angular template driven custom validator directive",
                            "resources": []
                        }
                    ],
                    "resources": [{ "title": "Template Forms", "url": "https://angular.io/guide/forms-overview#template-driven-forms", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Creating Forms with ngModel",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Building Template-Driven Forms"],
                            "whatToSearch": "angular template driven form example with ngmodel",
                            "resources": [{ "title": "Template Forms", "url": "https://www.geeksforgeeks.org/angular-template-driven-forms/", "type": "article" }],
                            "description": "Template‑driven forms let you build forms mainly in the HTML template, using directives like `ngModel` and `ngForm`. You import `FormsModule`, then add `[(ngModel)]` to inputs with a `name` attribute. The `ngModel` directive creates a `FormControl` automatically and registers it with the parent `NgForm`. You can grab a reference to the whole form with `#myForm=\"ngForm\"` and access its state (`myForm.valid`, `myForm.value`). Submission is handled with `(ngSubmit)`. This approach is quick for simple forms, but it mixes logic with the template and can be harder to unit test than reactive forms. For example:\n\n`<form #loginForm=\"ngForm\" (ngSubmit)=\"onSubmit(loginForm.value)\">\n  <input name=\"email\" [(ngModel)]=\"user.email\" required>\n  <button type=\"submit\" [disabled]=\"loginForm.invalid\">Login</button>\n</form>\n`\n\nA common pitfall is forgetting the `name` attribute – without it, `ngModel` won’t register. After this, you’ll be able to build simple forms quickly using Angular’s two‑way binding and built‑in form tracking."
                        },
                        {
                            "title": "Adding Validation",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Adding Template Validation"],
                            "whatToSearch": "angular template driven form validation error messages",
                            "resources": [{ "title": "Validation", "url": "https://angular.io/guide/form-validation", "type": "documentation" }],
                            "description": "Validation in template‑driven forms uses HTML5 attributes like `required`, `minlength`, `maxlength`, and `pattern`. Angular adds corresponding validators automatically. To display errors, you need a template reference on each input: `#email=\"ngModel\"`. Then you can check `email.invalid` and `email.touched` (or `dirty`) to show messages. You can also create custom validators as directives that implement `Validator` and provide them via `NG_VALIDATORS`. For asynchronous validation (e.g., checking if a username is taken), you can create an async validator directive. A typical pattern:\n\n`<input name=\"email\" [(ngModel)]=\"user.email\" #email=\"ngModel\" required email>\n<div *ngIf=\"email.invalid && email.touched\">\n  <div *ngIf=\"email.errors?.['required']\">Email is required</div>\n  <div *ngIf=\"email.errors?.['email']\">Enter a valid email</div>\n</div>\n`\n\nA common mistake is showing errors before the user has touched the field – use `touched` or `dirty` to avoid that. After this, you’ll be able to add robust client‑side validation with clear error messaging."
                        }
                    ]
                },
                {
                    "title": "Using Reactive Forms",
                    "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Building Reactive Forms", "Using FormControl & FormGroup", "Using Typed Forms", "Building Dynamic Forms"],
                    "whatToSearch": "angular reactive forms tutorial with formbuilder",
                    "preparationIntro": {
                        "intro": "Reactive forms are built in the component class. Use FormBuilder, FormGroup, FormControl. More control and testability. Import ReactiveFormsModule.",
                        "points": [
                            "FormBuilder, FormGroup, FormControl",
                            "formControlName, formGroupName in template",
                            "Validators for validation"
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create a form with FormBuilder",
                            "description": "Import `ReactiveFormsModule` into your module or standalone component. In your component, inject `FormBuilder` via the constructor. Create a form group: `profileForm = this.fb.group({ name: ['', Validators.required], email: ['', [Validators.required, Validators.email]] });`. In the template, bind with `[formGroup]=\"profileForm\"` and `formControlName=\"name\"`. Display the form validity with `profileForm.valid`. This gives you a fully typed, reactive form with validation built in the component class.",
                            "whatToSearch": "Angular FormBuilder FormGroup",
                            "resources": [{ "title": "Reactive Forms", "url": "https://angular.io/guide/reactive-forms" }]
                        },
                        {
                            "title": "Add validators",
                            "description": "Extend the previous form by adding more validators: `Validators.minLength(3)`, `Validators.pattern('[a-zA-Z ]*')`. For cross‑field validation (e.g., password confirmation), create a custom validator function that takes a `FormGroup` and returns an error object if the fields don't match. Apply it with `{ validators: passwordMatchValidator }` in the group config. In the template, show error messages by checking `profileForm.get('name')?.errors` and `profileForm.get('name')?.touched`. This step teaches you how to implement both built‑in and custom synchronous validators.",
                            "whatToSearch": "Angular ReactiveFormsModule Validators",
                            "resources": [{ "title": "Form Controls", "url": "https://angular.io/api/forms/FormControl" }]
                        },
                        {
                            "title": "Use typed forms (Angular 14+)",
                            "description": "Rewrite your form using typed forms: `profileForm = new FormGroup({ name: new FormControl<string>('', { nonNullable: true }), age: new FormControl<number>(0) });`. Notice the type safety – when you call `patchValue`, TypeScript enforces the correct types. You can also use `FormBuilder` with a typed config: `fb.group({ name: ['', Validators.required], age: [0] })` and TypeScript will infer the types. This step introduces you to compile‑time safety, preventing many runtime bugs.",
                            "whatToSearch": "angular typed forms example",
                            "resources": [{ "title": "Typed Forms", "url": "https://angular.io/guide/typed-forms", "type": "documentation" }]
                        },
                        {
                            "title": "Build a dynamic form with FormArray",
                            "description": "Create a form that can have multiple addresses. Use `fb.array([])` to initialize an empty array. Add methods `addAddress()` that pushes a new address `FormGroup` to the array, and `removeAddress(index)` that calls `this.addresses.removeAt(index)`. In the template, use `formArrayName=\"addresses\"` and `*ngFor=\"let address of addresses.controls; let i=index\"` to loop over the array. Inside, bind to form controls with `formGroupName=\"i\"`. This gives you a fully dynamic, repeatable section that users can add or remove at runtime.",
                            "whatToSearch": "angular dynamic form formarray example",
                            "resources": [{ "title": "Dynamic Forms", "url": "https://angular.io/guide/dynamic-form", "type": "documentation" }]
                        }
                    ],
                    "resources": [{ "title": "Reactive Forms", "url": "https://angular.io/guide/reactive-forms", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Creating Forms with FormBuilder",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Building Reactive Forms"],
                            "whatToSearch": "angular formbuilder group example",
                            "resources": [{ "title": "Reactive Forms", "url": "https://www.geeksforgeeks.org/angular-reactive-forms/", "type": "article" }],
                            "description": "Reactive forms are built programmatically in the component class, giving you full control and better testability. You use `FormBuilder` to simplify creating `FormGroup` and `FormControl` instances. For example:\n\n`profileForm = this.fb.group({\n  firstName: ['', Validators.required],\n  lastName: ['', Validators.required],\n  email: ['', [Validators.required, Validators.email]]\n});\n`\n\nIn the template, you bind with `[formGroup]=\"profileForm\"` and `formControlName=\"firstName\"`. The form state, validity, and values are available in the component as properties. This approach makes it easy to add dynamic controls, custom validators, and react to value changes with observables. A common mistake is forgetting to import `ReactiveFormsModule`. After this, you’ll be able to create strongly typed, scalable forms that separate logic from the template."
                        },
                        {
                            "title": "Using FormControl and FormGroup",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Using FormControl & FormGroup"],
                            "whatToSearch": "angular formcontrol setvalue patchvalue",
                            "resources": [{ "title": "Form Controls", "url": "https://angular.io/api/forms/FormControl", "type": "documentation" }],
                            "description": "`FormControl` tracks the value and validity of an individual input. `FormGroup` groups multiple controls into a single unit. You can access controls via `form.get('controlName')` or `form.controls.controlName`. To update values, use `setValue()` (requires all controls to be provided) or `patchValue()` (only updates provided controls). Subscribe to `valueChanges` to react to every change, or `statusChanges` to react to validity changes. For example:\n\n`this.profileForm.get('email')?.valueChanges.subscribe(value => console.log(value));\n`\n\nYou can also mark controls as touched (`markAsTouched()`) to trigger validation errors after submission. A common pitfall is forgetting that `setValue` will throw if you omit any control – use `patchValue` when you only want to update a subset. After this, you’ll be able to programmatically manipulate form data and react to user input in a reactive manner."
                        },
                        {
                            "title": "Using Typed Forms (Angular 14+)",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Using Typed Forms"],
                            "whatToSearch": "angular typed forms tutorial",
                            "resources": [{ "title": "Typed Forms", "url": "https://angular.io/guide/typed-forms", "type": "documentation" }],
                            "description": "Typed forms, introduced in Angular 14, add compile‑time type safety to reactive forms. You declare `FormControl<string>` or `FormGroup<{name: string}>`. The `FormBuilder` infers types from the configuration, so `fb.group({ name: '' })` yields a `FormGroup<{name: string}>`. This catches errors like setting a numeric value to a string‑only control, or accessing a control that doesn’t exist. For example:\n\n`profileForm = new FormGroup({\n  name: new FormControl('', { nonNullable: true }),\n  age: new FormControl(0)\n});\n// TypeScript ensures `profileForm.value.age` is `number`.\n`\n\nWith `nonNullable: true`, the control never becomes null. Typed forms make refactoring safer and reduce runtime errors. After this, you’ll be able to build forms with full TypeScript support, improving reliability."
                        },
                        {
                            "title": "Building Dynamic Forms",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Building Dynamic Forms"],
                            "whatToSearch": "angular formarray dynamic controls",
                            "resources": [{ "title": "Dynamic Forms", "url": "https://angular.io/guide/dynamic-form", "type": "documentation" }],
                            "description": "Dynamic forms are essential when the number of form controls is not known at compile time – for example, a list of addresses or tags. Use `FormArray` to manage a dynamic list of controls. You can add new groups with `push()`, remove with `removeAt()`. In the template, use `formArrayName` and `*ngFor` to iterate. For instance:\n\n`addresses = this.fb.array([]);\n\naddAddress() {\n  this.addresses.push(this.fb.group({ street: '', city: '' }));\n}\n`\n\n`<div formArrayName=\"addresses\">\n  <div *ngFor=\"let addr of addresses.controls; let i=index\" [formGroupName]=\"i\">\n    <input formControlName=\"street\">\n    <input formControlName=\"city\">\n    <button (click)=\"removeAddress(i)\">Remove</button>\n  </div>\n</div>\n`\n\nDynamic forms are powerful for repeatable sections, but they require careful handling of indices and removal. A common pitfall is not using `trackBy` with `*ngFor` for large lists. After this, you’ll be able to build forms that adapt to user‑generated content."
                        }
                    ]
                }
            ]
        },
        {
            "section": 6,
            "title": "HTTP & Observables",
            "description": "Fetching Data from APIs",
            "topics": [
                {
                    "title": "Using HttpClient",
                    "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Making HTTP Requests", "Handling HTTP Responses", "Handling HTTP Errors", "Using HTTP Interceptors"],
                    "whatToSearch": "angular httpclient get post example with error handling",
                    "preparationIntro": {
                        "intro": "HttpClient is Angular's API for HTTP requests. It returns Observables. Import HttpClientModule and inject HttpClient in services.",
                        "points": [
                            "get, post, put, delete return Observables",
                            "Use pipe and operators for transform/error",
                            "Provide HttpClientModule in app config"
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Make GET and POST requests",
                            "description": "Create a service `DataService` and inject `HttpClient`. Add a method `getData()` that returns `this.http.get<any[]>('https://jsonplaceholder.typicode.com/posts')`. In your component, inject the service and call `this.dataService.getData().subscribe(data => this.items = data)`. For POST, add `postData(body)` that returns `this.http.post(url, body)`. Use `console.log` to verify the response. This step gives you hands‑on experience making requests and handling the returned Observables. After this, you'll be able to fetch and send data from your Angular app.",
                            "whatToSearch": "Angular HttpClient get post",
                            "resources": [{ "title": "HttpClient", "url": "https://angular.io/guide/http" }]
                        },
                        {
                            "title": "Handle errors",
                            "description": "Extend the previous service to handle errors. Import `catchError` from `rxjs/operators`. In the `getData` method, pipe `catchError(error => { console.error('Error:', error); return of([]); })`. Modify the component to use the `async` pipe or handle the empty array gracefully. Also add a `retry(2)` operator before `catchError` to automatically retry failed requests up to two times. This ensures your app doesn't crash on network errors and provides fallback data. You'll learn to build resilient HTTP calls.",
                            "whatToSearch": "Angular HttpClient catchError",
                            "resources": [{ "title": "HTTP Basics", "url": "https://www.geeksforgeeks.org/angular-httpclient/" }]
                        },
                        {
                            "title": "Create an HTTP interceptor",
                            "description": "Generate an interceptor with `ng g interceptor auth`. Implement `intercept(req, next)` to clone the request and add an authorization header: `const authReq = req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }); return next.handle(authReq);`. Register it in your app config with `provideHttpClient(withInterceptors([authInterceptor]))`. Test by making any HTTP request – you should see the header added. This step centralizes authentication, logging, or error handling across all requests.",
                            "whatToSearch": "Angular HTTP interceptor",
                            "resources": [{ "title": "Interceptors", "url": "https://angular.io/guide/http-intercept-requests-and-responses" }]
                        },
                        {
                            "title": "Handle full HTTP responses",
                            "description": "Modify your `getData` method to return the full `HttpResponse` by adding `{ observe: 'response' }` to the GET options: `this.http.get(url, { observe: 'response' })`. In the component, log the response status, headers, and body. Also try using `responseType: 'blob'` to download a file. This exercise teaches you how to access metadata beyond the response body, useful for pagination headers or file downloads.",
                            "whatToSearch": "Angular httpclient full response observe",
                            "resources": []
                        }
                    ],
                    "resources": [{ "title": "HttpClient", "url": "https://angular.io/guide/http", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Making HTTP Requests",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Making HTTP Requests"],
                            "whatToSearch": "angular httpclient get post put delete example",
                            "resources": [{ "title": "HTTP Basics", "url": "https://www.geeksforgeeks.org/angular-httpclient/", "type": "article" }],
                            "description": "`HttpClient` is Angular's HTTP client that returns Observables for each request. You inject it in a service and call methods like `get<T>`, `post`, `put`, `patch`, and `delete`. All methods accept a URL and optional options (headers, params, etc.). For typed responses, specify the expected type: `this.http.get<Hero[]>(url)`. For query parameters, use `HttpParams`: `let params = new HttpParams().set('id', '5')`. The result is a cold Observable – it doesn't send the request until you subscribe. In components, you typically subscribe and assign data, or use the `async` pipe in the template. A common pitfall is forgetting to unsubscribe, which can cause memory leaks. Use `async` pipe or `takeUntilDestroyed` to avoid that. After this, you'll be able to perform all CRUD operations from your Angular app."
                        },
                        {
                            "title": "Handling Responses",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Handling HTTP Responses"],
                            "whatToSearch": "angular httpclient response headers status",
                            "resources": [{ "title": "Responses", "url": "https://angular.io/guide/http#reading-the-full-response", "type": "documentation" }],
                            "description": "By default, `HttpClient` returns the response body. To get the full HTTP response (status, headers, etc.), use the `observe: 'response'` option: `this.http.get(url, { observe: 'response' })`. The returned Observable emits `HttpResponse<T>` objects. You can then access `response.status`, `response.headers.get('X-Total-Count')`, and the body via `response.body`. For file downloads, set `responseType: 'blob'` and receive a Blob. You can also transform the response using `pipe(map(...))` before returning it from a service. For example, to extract pagination data from headers and map to a custom object. A common mistake is forgetting to specify the response type when needed. After this, you'll be able to handle all aspects of HTTP responses, not just the body."
                        },
                        {
                            "title": "Handling Errors",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Handling HTTP Errors"],
                            "whatToSearch": "angular httpclient error handling with retry and catcherror",
                            "resources": [{ "title": "Error Handling", "url": "https://www.geeksforgeeks.org/angular-error-handling/", "type": "article" }],
                            "description": "HTTP requests can fail due to network issues, server errors, or timeouts. Use RxJS operators to handle errors gracefully. The `catchError` operator lets you catch the error and return a fallback Observable (e.g., `of([])` or `throwError(() => new Error('custom'))`). Combine it with `retry` to automatically retry failed requests a few times before giving up: `pipe(retry(2), catchError(...))`. For app‑wide error handling, create an HTTP interceptor that catches all errors and shows a toast notification or redirects to a login page on 401. In components, you can also handle errors in the subscription callback: `subscribe({ next: data => ..., error: err => ... })`. A common pitfall is ignoring errors, leading to silent failures. After this, you'll be able to build robust apps that recover from network issues."
                        },
                        {
                            "title": "Using HTTP Interceptors",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Using HTTP Interceptors"],
                            "whatToSearch": "angular http interceptor example authentication logging",
                            "resources": [{ "title": "Interceptors", "url": "https://angular.io/guide/http-intercept-requests-and-responses", "type": "documentation" }],
                            "description": "Interceptors are middleware that run for every HTTP request or response. They implement the `HttpInterceptor` interface with an `intercept(req, next)` method. You can clone the request to add headers (e.g., Authorization token), log requests, or handle errors globally. For example:\n\n`intercept(req: HttpRequest<any>, next: HttpHandler) {\n  const authReq = req.clone({ setHeaders: { Authorization: `Bearer ${token}` } });\n  return next.handle(authReq).pipe(\n    catchError(error => {\n      if (error.status === 401) this.router.navigate(['/login']);\n      return throwError(() => error);\n    })\n  );\n}\n`\n\nRegister interceptors using `provideHttpClient(withInterceptors([authInterceptor]))`. Interceptors run in the order they are provided. A common pitfall is forgetting to clone the request – mutating the original request will break it. After this, you'll be able to centralize cross‑cutting concerns like authentication, logging, and error handling."
                        }
                    ]
                },
                {
                    "title": "Understanding RxJS Observables",
                    "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Using Observables", "Using Operators", "Using async Pipe"],
                    "whatToSearch": "rxjs angular tutorial with map switchmap async pipe",
                    "preparationIntro": {
                        "intro": "RxJS Observables represent asynchronous streams. Angular uses them for HTTP, routing, and forms. Operators transform and combine streams.",
                        "points": [
                            "Observable: subscribe to get values",
                            "map, filter, switchMap, catchError",
                            "async pipe for automatic subscribe/unsubscribe"
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Use map and filter",
                            "description": "Create an Observable from an array using `of([1,2,3,4,5])`. Pipe it through `map(x => x * 2)` and `filter(x => x > 5)`. Subscribe and log the results. Then, in an Angular component, use `HttpClient` to fetch data and apply `map` to transform the response (e.g., extract only needed fields). This exercise teaches you how to transform data streams declaratively.",
                            "whatToSearch": "RxJS map filter pipe",
                            "resources": [{ "title": "RxJS Overview", "url": "https://rxjs.dev/guide/overview" }]
                        },
                        {
                            "title": "Use switchMap for HTTP chaining",
                            "description": "In a component, create a search input that triggers an HTTP request when the user types. Use `valueChanges` on a `FormControl`, then `debounceTime(300)`, `distinctUntilChanged()`, and `switchMap(searchTerm => this.http.get(`/api/items?q=${searchTerm}`))`. The `switchMap` cancels previous requests if the user types faster than the response returns. This prevents out‑of‑order responses and reduces server load. You'll see how to compose async operations elegantly.",
                            "whatToSearch": "RxJS switchMap Angular",
                            "resources": [{ "title": "Operators", "url": "https://angular.io/guide/rx-library#operators" }]
                        },
                        {
                            "title": "Use async pipe in template",
                            "description": "In a component, expose an Observable `items$ = this.dataService.getItems()`. In the template, use `*ngIf=\"items$ | async as items\"` to loop over items. The `async` pipe subscribes automatically and unsubscribes when the component is destroyed, preventing memory leaks. Also use the `async` pipe with the `json` pipe for debugging. This step eliminates manual subscription code and simplifies your component.",
                            "whatToSearch": "Angular async pipe Observable",
                            "resources": [{ "title": "async Pipe", "url": "https://www.geeksforgeeks.org/angular-async-pipe/" }]
                        },
                        {
                            "title": "Combine multiple streams with combineLatest and forkJoin",
                            "description": "Create two independent HTTP requests (e.g., users and posts). Use `forkJoin` to wait for both to complete and combine their results: `forkJoin([this.http.get('/users'), this.http.get('/posts')])`. For streams that emit over time (like user input and selection), use `combineLatest` to react to the latest values of both. This step gives you tools to orchestrate parallel requests and reactive dependencies.",
                            "whatToSearch": "rxjs forkjoin combinelatest angular example",
                            "resources": []
                        }
                    ],
                    "resources": [{ "title": "RxJS", "url": "https://rxjs.dev/guide/overview", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Using Observables",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Using Observables"],
                            "whatToSearch": "angular observable subscribe and unsubscribe",
                            "resources": [{ "title": "Observables", "url": "https://www.geeksforgeeks.org/angular-observables/", "type": "article" }],
                            "description": "Observables are lazy collections of values over time. In Angular, many APIs return Observables: `HttpClient`, `ActivatedRoute.params`, `FormControl.valueChanges`. To consume an Observable, you call `subscribe()` with an object containing `next`, `error`, and `complete` callbacks. However, manual subscriptions require cleanup in `ngOnDestroy` to avoid memory leaks. You can unsubscribe using the `unsubscribe()` method, or better, use the `async` pipe in templates, which handles it automatically. Alternatively, use `takeUntil` or `takeUntilDestroyed` (Angular 16+). Observables are cold by default – they start emitting only when subscribed. After this, you'll be able to work with Observables correctly and safely."
                        },
                        {
                            "title": "Using Operators",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Using Operators"],
                            "whatToSearch": "rxjs operators map switchmap catcherror tutorial",
                            "resources": [{ "title": "Operators", "url": "https://angular.io/guide/rx-library#operators", "type": "documentation" }],
                            "description": "Operators are functions that enable complex manipulation of Observables. You use them inside `pipe()`. `map` transforms each emitted value. `filter` skips values that don't match. `switchMap` maps to an inner Observable and cancels previous ones – ideal for search‑as‑you‑type. `mergeMap` runs inner Observables in parallel, while `concatMap` runs them sequentially. `catchError` handles errors and can return a fallback Observable. `retry` resubscribes on error. For combining multiple streams, `combineLatest` emits when any source emits, and `forkJoin` emits when all complete. Operators are pure and composable. After this, you'll be able to handle complex async scenarios with clean, declarative code."
                        },
                        {
                            "title": "Using async Pipe",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Using async Pipe"],
                            "whatToSearch": "angular async pipe with ngif and ngfor",
                            "resources": [{ "title": "async Pipe", "url": "https://www.geeksforgeeks.org/angular-async-pipe/", "type": "article" }],
                            "description": "The `async` pipe is a built‑in pipe that subscribes to an Observable or Promise and returns the latest value. It automatically unsubscribes when the component is destroyed, eliminating manual subscription code. You can use it directly in expressions: `{{ time$ | async }}`. Combined with `*ngIf`, you can assign the result to a variable: `*ngIf=\"user$ | async as user\"`. This pattern avoids multiple subscriptions and keeps templates clean. The `async` pipe also works with Promises, though Angular mostly uses Observables. A common mistake is using it inside a loop without tracking – it creates a new subscription each time, which can be inefficient. For large lists, consider using a single subscription. After this, you'll be able to write reactive templates that safely handle async data."
                        }
                    ]
                }
            ]
        },
        {
            "section": 7,
            "title": "State Management",
            "description": "Managing Application State",
            "topics": [
                {
                    "title": "Using Services for State",
                    "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": [
                        "Creating State Services with BehaviorSubject",
                        "Using Signals for Reactivity",
                        "Managing Local State with ComponentStore"
                    ],
                    "whatToSearch": "angular state management with behavior subject and signals",
                    "preparationIntro": {
                        "intro": "State can live in services (BehaviorSubject) or in Signals (Angular 16+). ComponentStore offers local component state. NgRx for global Redux-style state.",
                        "points": [
                            "BehaviorSubject for shared mutable state",
                            "Signals for fine-grained reactivity (Angular 16+)",
                            "ComponentStore for component-level state"
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create a state service",
                            "description": "Run `ng generate service counter`. Inside, create a private `BehaviorSubject<number>` with initial value 0. Expose it as an observable with `asObservable()`. Add methods `increment()` and `decrement()` that call `.next()` on the subject. In a component, inject the service and subscribe to the observable (use `async` pipe in template). Add buttons to call the service methods. This demonstrates how services can hold shared state and notify multiple components. After this step, you'll have a working state service that components can use to read and update state.",
                            "whatToSearch": "Angular BehaviorSubject state service",
                            "resources": [{ "title": "State Management", "url": "https://angular.io/guide/architecture-services#providing-services" }]
                        },
                        {
                            "title": "Try Signals",
                            "description": "Update the same service to use Angular Signals. Import `signal` and `computed` from `@angular/core`. Replace the `BehaviorSubject` with `count = signal(0)`. Add a `double = computed(() => this.count() * 2)`. In the component, directly read `counterService.count()` in the template – no subscription needed. Add buttons that call `this.counterService.count.update(v => v + 1)`. This step introduces you to the new reactive primitive that simplifies change detection and reduces boilerplate. After this, you'll be able to manage state with signals.",
                            "whatToSearch": "Angular Signals signal computed",
                            "resources": [{ "title": "Signals", "url": "https://angular.io/guide/signals" }]
                        },
                        {
                            "title": "Create a state service with BehaviorSubject",
                            "description": "In a new service, set up a `BehaviorSubject` for a user profile (name, email). Expose the observable and provide update methods that call `next()` with new data. In a component, subscribe to the observable and display the profile. Add a sibling component that also subscribes – both will react to updates. This practice solidifies how services enable communication between unrelated components. You'll see that the service acts as a central store, and subscribers receive the latest value automatically. After this step, you'll be confident in building shared state services.",
                            "whatToSearch": "angular state service behavior subject",
                            "resources": []
                        },
                        {
                            "title": "Use Signals with computed and effect",
                            "description": "Extend your signal service to include a `computed` value that depends on the count. Add an `effect` that logs whenever the count changes. See that the effect runs only when the signal value changes, not on every change detection. This teaches you fine‑grained reactivity and side‑effect handling. After this, you'll be able to build reactive systems with signals.",
                            "whatToSearch": "angular signals effect example",
                            "resources": []
                        },
                        {
                            "title": "Implement ComponentStore for a feature",
                            "description": "Install `@ngrx/component-store` with `npm install @ngrx/component-store`. Create a service that extends `ComponentStore<State>`. Define `updaters` (methods that call `patchState` or `setState`) and `selectors` (methods returning `this.select(...)`). Use it in a component to manage local state (e.g., a todo list). This step gives you a lightweight alternative to NgRx for component‑scoped state. After this, you'll be able to choose between different state management strategies based on scope.",
                            "whatToSearch": "ngrx componentstore tutorial",
                            "resources": []
                        }
                    ],
                    "resources": [{ "title": "State Management", "url": "https://angular.io/guide/architecture-services#providing-services", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Creating State Services",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Creating State Services with BehaviorSubject"],
                            "whatToSearch": "angular service with behavior subject for state management",
                            "resources": [{ "title": "State Services", "url": "https://www.geeksforgeeks.org/state-management-in-angular/", "type": "article" }],
                            "description": "A state service uses a `BehaviorSubject` to hold the current state and expose it as an observable. `BehaviorSubject` retains the latest value, so new subscribers immediately receive the current state. You keep the subject private and expose only the observable (`asObservable()`) to prevent external modifications. Provide update methods that call `next()` with new state. For example:\n\n`@Injectable({ providedIn: 'root' })\nexport class CartService {\n  private itemsSubject = new BehaviorSubject<Item[]>([]);\n  items$ = this.itemsSubject.asObservable();\n\n  addItem(item: Item) {\n    const current = this.itemsSubject.value;\n    this.itemsSubject.next([...current, item]);\n  }\n}\n`\n\nComponents inject the service and subscribe (often via `async` pipe) to receive updates. To avoid memory leaks, use `takeUntilDestroyed` (Angular 16+) or unsubscribe manually. This pattern is simple and effective for application‑wide state. A common pitfall is mutating the state object instead of replacing it – always create a new copy to trigger change detection. After this, you’ll be able to build scalable state management without external libraries."
                        },
                        {
                            "title": "Using Signals (Angular 16+)",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Using Signals for Reactivity"],
                            "whatToSearch": "angular signals state management tutorial",
                            "resources": [{ "title": "Signals", "url": "https://angular.io/guide/signals", "type": "documentation" }],
                            "description": "Signals are Angular's reactive primitive introduced in version 16. A signal holds a value and notifies consumers when that value changes. You create a signal with `signal(initialValue)`, read it as a function (`count()`), and update it with `set()` or `update()`. Derived state uses `computed()`, which automatically recalculates when its dependencies change. Side effects use `effect()`, which runs when any signal it reads changes. Unlike Observables, signals integrate directly with change detection: reading a signal in a template automatically marks the component for update when the signal changes. This eliminates manual subscription and reduces boilerplate. For example:\n\n`count = signal(0);\ndouble = computed(() => this.count() * 2);\nincrement() { this.count.update(v => v + 1); }\n`\n\nIn the template, simply use `{{ count() }}` and `{{ double() }}`. Signals are perfect for component‑level and service‑level state, and they work seamlessly with RxJS via `toObservable` and `toSignal`. After this, you’ll be able to write reactive code with less overhead and better performance."
                        },
                        {
                            "title": "Using NgRx ComponentStore",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Managing Local State with ComponentStore"],
                            "whatToSearch": "ngrx component store example",
                            "resources": [{ "title": "ComponentStore", "url": "https://ngrx.io/guide/component-store", "type": "documentation" }],
                            "description": "NgRx ComponentStore is a lightweight state management library designed for component‑scoped or feature‑scoped state. It provides a `store` that you extend with updaters and selectors. Updaters are methods that modify the state using `patchState` or `setState`. Selectors derive data from the state and can be memoized. Unlike the global NgRx store, ComponentStore does not require actions, reducers, or effects – you simply write methods that update the state. For example:\n\n`@Injectable()\nexport class TodosStore extends ComponentStore<TodosState> {\n  constructor() { super({ todos: [] }); }\n\n  readonly todos$ = this.select(state => state.todos);\n\n  readonly addTodo = this.updater((state, todo: string) => ({\n    ...state,\n    todos: [...state.todos, todo]\n  }));\n}\n`\n\nYou inject the store in a component and use `todos$` with the async pipe, and call `addTodo` to update. ComponentStore is ideal for managing local UI state, form state, or any state that doesn't need to be shared globally. It reduces boilerplate compared to full NgRx while still offering reactivity and immutability. After this, you’ll be able to choose ComponentStore for localized state management."
                        }
                    ]
                },
                {
                    "title": "Using NgRx (Optional)",
                    "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": [
                        "Understanding Redux Pattern",
                        "Setting Up NgRx Store",
                        "Using NgRx Effects"
                    ],
                    "whatToSearch": "ngrx angular store tutorial",
                    "preparationIntro": {
                        "intro": "NgRx implements Redux for Angular. Centralized store, actions, reducers, effects, selectors. Use when app state is complex and shared across many components.",
                        "points": [
                            "Store: single source of truth",
                            "Actions + reducers: immutable updates",
                            "Effects: side effects (HTTP, routing)"
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Install and configure NgRx",
                            "description": "Run `ng add @ngrx/store@latest` and `ng add @ngrx/effects@latest`. This sets up the store and effects modules. Define the shape of your state (e.g., `interface AppState { counter: number }`). Create actions using `createAction` and a reducer with `createReducer` and `on`. Register the reducer with `StoreModule.forRoot({ counter: counterReducer })`. This step gives you a minimal NgRx store. After this, you'll have a working Redux‑like architecture.",
                            "whatToSearch": "NgRx store setup Angular",
                            "resources": [{ "title": "NgRx Store", "url": "https://ngrx.io/guide/store" }]
                        },
                        {
                            "title": "Dispatch actions and select state",
                            "description": "Inject the `Store` into a component. Dispatch actions: `store.dispatch(increment())`. Select state: `store.select(state => state.counter)`. Use the `async` pipe in the template to display the counter. Also use `createSelector` to create memoized selectors. This step teaches you how to interact with the store. After this, you'll be able to read and update global state from components.",
                            "whatToSearch": "NgRx dispatch select createAction",
                            "resources": [{ "title": "NgRx Basics", "url": "https://www.geeksforgeeks.org/ngrx-in-angular/" }]
                        },
                        {
                            "title": "Implement effects for HTTP calls",
                            "description": "Create an effect that listens for a load‑data action. Use `createEffect(() => this.actions$.pipe(ofType(loadData), switchMap(() => this.http.get('/api/data').pipe(map(data => loadDataSuccess({ data })), catchError(err => of(loadDataFailure({ error: err.message })))))))`. Register effects with `EffectsModule.forRoot([DataEffects])`. This moves side effects out of components and into effects. After this, you'll be able to handle async operations cleanly.",
                            "whatToSearch": "ngrx effect with http example",
                            "resources": []
                        },
                        {
                            "title": "Use feature state with lazy loading",
                            "description": "Create a feature module with its own state. Use `StoreModule.forFeature('feature', featureReducer)` and `EffectsModule.forFeature([FeatureEffects])`. In a lazy‑loaded route, import this module. This step demonstrates how to scale NgRx across large applications without bloating the root state. After this, you'll understand modular state management.",
                            "whatToSearch": "ngrx feature state lazy loading",
                            "resources": []
                        }
                    ],
                    "resources": [{ "title": "NgRx", "url": "https://ngrx.io/docs", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Understanding Redux Pattern",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Understanding Redux Pattern"],
                            "whatToSearch": "redux pattern explained ngrx",
                            "resources": [{ "title": "NgRx Basics", "url": "https://www.geeksforgeeks.org/ngrx-in-angular/", "type": "article" }],
                            "description": "The Redux pattern centralizes application state into a single store. State is immutable and can only be changed by dispatching actions. Reducers are pure functions that take the current state and an action, and return a new state. Selectors derive data from the store. Effects handle side effects like HTTP requests or routing, keeping reducers pure. This pattern provides predictability, traceability (time‑travel debugging), and easier testing. NgRx is Angular's implementation of Redux. Use it when your app has complex, shared state that many components need to read and update, and when you need powerful developer tools. A common pitfall is overusing NgRx for simple state that could be handled by services or signals. After this, you'll understand when to adopt Redux and the core concepts of NgRx."
                        },
                        {
                            "title": "Setting up NgRx Store",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Setting Up NgRx Store"],
                            "whatToSearch": "ngrx store setup with createaction createreducer",
                            "resources": [{ "title": "NgRx Store", "url": "https://ngrx.io/guide/store", "type": "documentation" }],
                            "description": "To set up NgRx Store, you define actions using `createAction`, reducers using `createReducer` and `on`, and register them with `StoreModule.forRoot()` or `forFeature()`. For example:\n\n`export const increment = createAction('[Counter] Increment');\nconst initialState = 0;\nconst counterReducer = createReducer(\n  initialState,\n  on(increment, state => state + 1)\n);\n`\n\nIn your app module (or standalone config), add `StoreModule.forRoot({ counter: counterReducer })`. Provide `provideStoreDevtools()` for the Redux DevTools extension. For feature modules, use `StoreModule.forFeature('feature', featureReducer)`. After setup, you can inject `Store` and dispatch actions. This gives you a fully functional global store. After this, you'll be able to configure NgRx Store and understand the role of each piece."
                        },
                        {
                            "title": "Using NgRx Effects",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Using NgRx Effects"],
                            "whatToSearch": "ngrx effects tutorial",
                            "resources": [{ "title": "Effects", "url": "https://ngrx.io/guide/effects", "type": "documentation" }],
                            "description": "Effects handle side effects like HTTP calls, WebSocket messages, or routing. They listen for actions using `ofType` and then perform async operations, dispatching new actions when done. Effects are created with `createEffect` and are registered with `EffectsModule.forRoot()` or `forFeature()`. For example:\n\n`loadData$ = createEffect(() =>\n  this.actions$.pipe(\n    ofType(loadData),\n    switchMap(() =>\n      this.http.get('/api/data').pipe(\n        map(data => loadDataSuccess({ data })),\n        catchError(err => of(loadDataFailure({ error: err.message })))\n      )\n    )\n  )\n);\n`\n\nEffects keep components lean – they dispatch actions and let effects handle the async work. A common mistake is forgetting to return an observable from an effect. After this, you'll be able to manage asynchronous flows cleanly in NgRx."
                        }
                    ]
                }
            ]
        },

        // =========================================================================
        // PHASE 3: ADVANCED ANGULAR (Weeks 8-10)
        // =========================================================================
        {
            "section": 8,
            "title": "Testing Angular Apps",
            "description": "Ensuring Code Quality",
            "topics": [
                {
                    "title": "Writing Unit Tests",
                    "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": [
                        "Writing Component Tests with Jasmine",
                        "Mocking Services and HTTP",
                        "Configuring TestBed for Angular Tests"
                    ],
                    "whatToSearch": "angular unit testing with jasmine and testbed",
                    "preparationIntro": {
                        "intro": "Angular uses Jasmine and Karma for unit tests. TestBed configures the testing module. Test components in isolation with mocked dependencies.",
                        "points": [
                            "TestBed: configure testing module",
                            "ComponentFixture for component instance and DOM",
                            "Mock services with Jasmine spies"
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Run the default tests and understand the test output",
                            "description": "Open your terminal and navigate to your Angular project. Run `ng test`. This launches Karma, opens a browser, and executes all `*.spec.ts` files. Watch the output in the terminal – you'll see a summary of passed and failed tests. Open a test file, e.g., `app.component.spec.ts`. Notice the `describe` block that groups tests, and `it` blocks that define individual tests. Inside, you'll see `expect` statements that make assertions. Modify an assertion to make it fail (e.g., change `expect(app).toBeTruthy()` to `expect(app).toBeFalsy()`) and see the red output. This step gives you a live feedback loop and helps you understand the structure of a test suite.",
                            "whatToSearch": "Angular ng test Karma",
                            "resources": [{ "title": "Testing", "url": "https://angular.io/guide/testing" }]
                        },
                        {
                            "title": "Write a test for a component with inputs and outputs",
                            "description": "Create a component `HeroDetailComponent` that takes an `@Input() hero: string` and has an `@Output() delete = new EventEmitter<string>()`. In its `hero-detail.component.spec.ts`, set up `TestBed.configureTestingModule` with declarations: `[HeroDetailComponent]`. Use `TestBed.createComponent(HeroDetailComponent)` to get a fixture. Access the component instance with `fixture.componentInstance`. Set the input: `component.hero = 'Batman'` and call `fixture.detectChanges()` to render the template. To test the output, spy on the `delete` event emitter: `spyOn(component.delete, 'emit')`. Find the delete button using `fixture.debugElement.query(By.css('button'))` and trigger a click with `.triggerEventHandler('click', null)`. Assert that `emit` was called with `'Batman'`. This exercise teaches you how to test component interactions and DOM events in isolation.",
                            "whatToSearch": "Angular TestBed component test",
                            "resources": [{ "title": "Component Tests", "url": "https://www.geeksforgeeks.org/angular-unit-testing/" }]
                        },
                        {
                            "title": "Mock an HTTP service in a service test",
                            "description": "Create a `HeroService` that uses `HttpClient` to fetch heroes. In its `hero.service.spec.ts`, import `HttpClientTestingModule` and inject `HttpTestingController`. In a test, call `service.getHeroes()` and subscribe to the result. Use `httpTestingController.expectOne('/api/heroes')` to assert the request URL and method. Respond with mock data using `req.flush(['Batman', 'Superman'])`. Verify that the service returns the mock data. Also test error handling: in another test, use `req.error(new ErrorEvent('network'))` and assert that the service returns a fallback value. Don't forget to call `httpTestingController.verify()` in `afterEach` to ensure no outstanding requests. This step gives you confidence in testing asynchronous services without real HTTP calls.",
                            "whatToSearch": "Angular service unit test mock",
                            "resources": [{ "title": "Service Tests", "url": "https://angular.io/guide/testing-services" }]
                        },
                        {
                            "title": "Test a component that uses a service by mocking the service",
                            "description": "Create a component that injects `HeroService`. In the test, use `TestBed.overrideProvider` to replace the real service with a mock. Create a mock object with `jasmine.createSpyObj('HeroService', ['getHeroes'])` and return a test value. Configure the TestBed with the mock. Then create the component, call `fixture.detectChanges()`, and verify that the component displays the mock data. Also test what happens when the service fails (return an error). This step isolates the component from its dependencies, making tests fast and focused.",
                            "whatToSearch": "angular test component mock service",
                            "resources": []
                        },
                        {
                            "title": "Test asynchronous behavior with fakeAsync and tick",
                            "description": "Write a component that uses a service returning an observable that delays (e.g., `of(data).pipe(delay(1000))`). In the test, wrap the test in `fakeAsync`. Call the component method that triggers the async operation, then call `tick(1000)` to advance time. After `tick`, assert that the component's data property has been set and the view updated. Also test an error scenario: simulate a delayed error and verify that an error flag is set. This technique keeps your tests fast and deterministic, avoiding real timeouts.",
                            "whatToSearch": "angular fakeasync tick example",
                            "resources": []
                        }
                    ],
                    "resources": [{ "title": "Testing", "url": "https://angular.io/guide/testing", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Testing Components with Jasmine",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Writing Component Tests with Jasmine"],
                            "whatToSearch": "angular component test with jasmine and testbed",
                            "resources": [{ "title": "Component Tests", "url": "https://www.geeksforgeeks.org/angular-unit-testing/", "type": "article" }],
                            "description": "Component tests verify that a component renders correctly, responds to user input, and integrates with its template. You use `TestBed` to configure a testing module that mimics the component's environment. After calling `TestBed.createComponent`, you get a `ComponentFixture` that holds the component instance and its DOM. Use `fixture.detectChanges()` to apply updates, then query the DOM with `fixture.debugElement.query(By.css(...))` or `fixture.nativeElement.querySelector`. To test `@Input()`, set the property on the component before calling `detectChanges`. For `@Output()`, spy on the event emitter: `spyOn(component.event, 'emit')`, then trigger the action and verify `emit` was called with the expected value. For example:\n\n`it('should emit delete event when button clicked', () => {\n  spyOn(component.delete, 'emit');\n  const button = fixture.debugElement.query(By.css('button')).nativeElement;\n  button.click();\n  expect(component.delete.emit).toHaveBeenCalledWith('test');\n});\n`\n\nA common pitfall is forgetting to call `detectChanges()` after setting input values or after asynchronous operations. Use `fixture.whenStable()` or `fakeAsync` for async flows. After this, you’ll be able to write comprehensive component tests that cover template interactions, data binding, and event handling."
                        },
                        {
                            "title": "Testing Services",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Mocking Services and HTTP"],
                            "whatToSearch": "angular service testing with httpclienttestingmodule",
                            "resources": [{ "title": "Service Tests", "url": "https://angular.io/guide/testing-services", "type": "documentation" }],
                            "description": "Services often contain business logic and HTTP calls. Test them in isolation by injecting the service via `TestBed` or instantiating it directly. For services that depend on `HttpClient`, use `HttpClientTestingModule` and `HttpTestingController`. This creates a mock backend that lets you assert that requests were made and respond with fake data. For example:\n\n`let service: DataService;\nlet httpMock: HttpTestingController;\n\nbeforeEach(() => {\n  TestBed.configureTestingModule({\n    imports: [HttpClientTestingModule],\n    providers: [DataService]\n  });\n  service = TestBed.inject(DataService);\n  httpMock = TestBed.inject(HttpTestingController);\n});\n\nit('should fetch data', () => {\n  service.getData().subscribe(data => expect(data).toEqual(mockData));\n  const req = httpMock.expectOne('/api/data');\n  req.flush(mockData);\n});\n`\n\nAlso test error paths by responding with an error and verifying the service returns a fallback. For synchronous services, you can use Jasmine spies (`spyOn(service, 'method').and.returnValue(...)`) to isolate dependencies. A common mistake is forgetting to call `httpMock.verify()` in `afterEach` to ensure no outstanding requests. After this, you’ll be able to test services confidently, including those that make HTTP calls."
                        },
                        {
                            "title": "Using TestBed",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Configuring TestBed for Angular Tests"],
                            "whatToSearch": "angular testbed configuretestingmodule example",
                            "resources": [{ "title": "TestBed", "url": "https://www.geeksforgeeks.org/angular-testbed/", "type": "article" }],
                            "description": "`TestBed` is the primary API for configuring and creating Angular tests. It creates a dynamic NgModule that mirrors your application's module. Use `TestBed.configureTestingModule` to specify `declarations`, `imports`, and `providers` for the test. For component tests, you often need to declare the component under test and possibly mock its dependencies. You can override providers using `overrideProvider` to replace real services with mocks. For components that use external templates or styles, call `TestBed.compileComponents()` before creating the component to compile them asynchronously. For asynchronous operations, use `fakeAsync` and `tick` to control time, or `async` and `fixture.whenStable()`. For example:\n\n`beforeEach(() => {\n  TestBed.configureTestingModule({\n    declarations: [MyComponent],\n    providers: [\n      { provide: MyService, useClass: MockMyService }\n    ]\n  });\n});\n`\n\nAfter configuring, call `TestBed.createComponent` to get a fixture. Remember to call `fixture.detectChanges()` after each change to update the DOM. A common pitfall is not resetting the TestBed between tests; Angular automatically does this if you use the default configuration. After this, you’ll master the TestBed API and be able to set up complex test environments with ease."
                        }
                    ]
                },
                {
                    "title": "Writing E2E Tests",
                    "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": [
                        "Setting Up Cypress for Angular",
                        "Writing E2E Test Scenarios",
                        "Organizing E2E Tests in CI"
                    ],
                    "whatToSearch": "angular e2e testing with cypress",
                    "preparationIntro": {
                        "intro": "E2E tests run the app in a browser and simulate user interactions. Angular previously used Protractor; Cypress or Playwright are modern alternatives.",
                        "points": [
                            "Cypress or Playwright for E2E",
                            "Test real user flows: login, form submit",
                            "Run against dev or staging build"
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Set up Cypress with an Angular project",
                            "description": "In your Angular project, run `npm install cypress --save-dev`. Then add a script in `package.json`: `\"cypress:open\": \"cypress open\"`. Start your Angular dev server with `ng serve`. In a separate terminal, run `npm run cypress:open`. This launches the Cypress Test Runner. Cypress automatically creates a `cypress` folder with examples. Write your first test in `cypress/e2e/home.cy.js`: `cy.visit('http://localhost:4200')` and `cy.contains('Welcome').should('be.visible')`. Run the test and see it pass. This step gives you a working E2E setup and shows the basic flow.",
                            "whatToSearch": "Cypress Angular E2E setup",
                            "resources": [{ "title": "E2E Testing", "url": "https://angular.io/guide/testing#end-to-end-testing" }]
                        },
                        {
                            "title": "Write an E2E test for a complete user flow",
                            "description": "Create a test that simulates a user logging in. Use `cy.visit('/login')`. Find the username and password inputs with `cy.get('[data-testid=\"username\"]')` and `cy.get('[data-testid=\"password\"]')`. Use `.type('user')` and `.type('pass')`. Submit the form with `cy.get('[data-testid=\"submit\"]').click()`. Assert that the URL changes to `/dashboard` with `cy.url().should('include', '/dashboard')`. To avoid flakiness, use `cy.intercept()` to mock the API response or wait for a specific element. For example: `cy.intercept('POST', '/api/login', { fixture: 'login-success.json' }).as('login');` and then `cy.wait('@login')`. This step ensures your critical user journey works end‑to‑end.",
                            "whatToSearch": "Cypress E2E test click type",
                            "resources": [{ "title": "E2E Tests", "url": "https://www.geeksforgeeks.org/end-to-end-testing-in-angular/" }]
                        },
                        {
                            "title": "Organize E2E tests with page objects",
                            "description": "Refactor your login test by creating a page object. In `cypress/support/page-objects/loginPage.js`, export a class with methods: `visit()`, `fillUsername(value)`, `fillPassword(value)`, `submit()`. Use these in your test: `const loginPage = new LoginPage(); loginPage.visit(); loginPage.fillUsername('user'); ...`. This makes tests more readable and maintainable. Also group related tests in separate spec files (e.g., `login.spec.js`, `checkout.spec.js`). Use `describe` blocks to organize. This practice scales well for large applications.",
                            "whatToSearch": "cypress page object pattern",
                            "resources": []
                        },
                        {
                            "title": "Run E2E tests in CI and tag smoke tests",
                            "description": "Add a script to your `package.json`: `\"e2e:ci\": \"ng serve --port 4200 & npx cypress run\"`. In your CI pipeline (GitHub Actions, GitLab CI), run `npm run e2e:ci`. For faster feedback, tag some tests as `@smoke` using `it('should login', { tags: ['@smoke'] }, ...)`. In CI, run only smoke tests on pull requests with `npx cypress run --env grepTags=@smoke`. Also use the Cypress Dashboard or Playwright reports to track flaky tests. This ensures that your E2E suite doesn't slow down development while still catching critical regressions.",
                            "whatToSearch": "Cypress Playwright CI E2E organization",
                            "resources": [{ "title": "E2E CI", "url": "https://angular.io/guide/testing#end-to-end-testing", "type": "documentation" }]
                        }
                    ],
                    "resources": [{ "title": "E2E Testing", "url": "https://angular.io/guide/testing#end-to-end-testing", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Testing with Cypress or Playwright",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Writing E2E Test Scenarios"],
                            "whatToSearch": "angular e2e testing with cypress or playwright",
                            "resources": [{ "title": "E2E Tests", "url": "https://www.geeksforgeeks.org/end-to-end-testing-in-angular/", "type": "article" }],
                            "description": "End‑to‑end (E2E) tests run your entire application in a real browser, simulating actual user interactions. Unlike unit tests, they verify that components, services, and routes work together correctly. Cypress and Playwright are modern alternatives to the deprecated Protractor. You write tests that visit routes, click buttons, fill forms, and assert on the resulting DOM. For stable selectors, prefer `data-testid` attributes over CSS classes that may change. For example, in Cypress:\n\n`cy.visit('/login');\ncy.get('[data-testid=\"username\"]').type('user');\ncy.get('[data-testid=\"password\"]').type('pass');\ncy.get('[data-testid=\"submit\"]').click();\ncy.url().should('include', '/dashboard');\n`\n\nE2E tests can be slow, so you should focus on critical paths: login, checkout, navigation. They are invaluable for catching integration bugs that unit tests miss. A common pitfall is writing brittle tests that depend on exact text or IDs; use custom data attributes to decouple tests from implementation details. After this, you’ll be able to write reliable E2E tests that ensure your app works from the user’s perspective."
                        },
                        {
                            "title": "Organizing E2E Specs and CI",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Organizing E2E Tests in CI"],
                            "whatToSearch": "cypress e2e test organization ci",
                            "resources": [{ "title": "E2E CI", "url": "https://angular.io/guide/testing#end-to-end-testing", "type": "documentation" }],
                            "description": "Organizing E2E tests properly ensures they are maintainable and efficient. Group tests by user flow (e.g., `login.spec.js`, `checkout.spec.js`) and use page objects to encapsulate selectors and actions. For example:\n\n`class LoginPage {\n  visit() { cy.visit('/login'); }\n  fillUsername(value) { cy.get('[data-testid=\"username\"]').type(value); }\n  fillPassword(value) { cy.get('[data-testid=\"password\"]').type(value); }\n  submit() { cy.get('[data-testid=\"submit\"]').click(); }\n}\n`\n\nIn CI, run tests against a deployed staging environment. Use tags to separate smoke tests (fast, run on every push) from full regression suites (run nightly). With Cypress, you can use `--spec` to filter tests. Record test results with Cypress Dashboard or Playwright reports to identify flaky tests. A common mistake is running E2E tests on every commit without a staging environment, causing long feedback loops. After this, you’ll be able to structure your E2E suite and integrate it into your CI/CD pipeline for reliable releases."
                        }
                    ]
                }
            ]
        },
        {
            "section": 9,
            "title": "Performance & Optimization",
            "description": "Building Fast Applications",
            "topics": [
                {
                    "title": "Optimizing Performance",
                    "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": [
                        "Optimizing Change Detection with OnPush",
                        "Implementing Route Lazy Loading",
                        "Improving List Rendering with trackBy",
                        "Server-Side Rendering and Hydration",
                        "Using Deferrable Views"
                    ],
                    "whatToSearch": "angular performance optimization techniques onpush lazy loading",
                    "preparationIntro": {
                        "intro": "Angular performance: OnPush change detection, lazy loading, trackBy for ngFor, SSR, and deferrable views. Apply these to reduce bundle size and improve render speed.",
                        "points": [
                            "OnPush: change detection only on @Input or events",
                            "Lazy load routes with loadChildren",
                            "trackBy for *ngFor to avoid DOM thrashing",
                            "@defer for lazy template loading"
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Measure change detection cycles with Angular DevTools",
                            "description": "Install the Angular DevTools browser extension. Open your app and go to the Profiler tab. Perform a user action (like clicking a button) and record a profile. Examine the flame chart to see which components triggered change detection. Identify components that are checked unnecessarily – they will appear with their change detection time. This gives you a baseline before applying OnPush. After this step, you'll know exactly where to optimize.",
                            "whatToSearch": "Angular OnPush ChangeDetectionStrategy",
                            "resources": [{ "title": "Performance", "url": "https://angular.io/guide/performance-best-practices" }]
                        },
                        {
                            "title": "Lazy load a feature module and verify bundle splitting",
                            "description": "In your routing configuration, replace a component import with `loadChildren: () => import('./feature/feature.module').then(m => m.FeatureModule)`. Run `ng build --stats-json` and open the generated `dist/your-project/stats.json` in a bundle analyzer like webpack-bundle-analyzer. You'll see separate chunks for each lazy-loaded module. Start the app, open network tab, and navigate to the lazy route – confirm the chunk loads only on demand. This step reduces initial bundle size and speeds up first load.",
                            "whatToSearch": "Angular lazy loading loadChildren",
                            "resources": [{ "title": "Lazy Loading", "url": "https://angular.io/guide/lazy-loading-ngmodules" }]
                        },
                        {
                            "title": "Add trackBy to an ngFor list and measure DOM updates",
                            "description": "Create a component that displays a list of items with `*ngFor`. Add buttons to sort or filter the list, and use `setTimeout` to measure how long it takes to re‑render. Without `trackBy`, the entire list DOM will be destroyed and recreated. Add a method `trackById(index, item) { return item.id; }` and include `trackBy: trackById` in the `*ngFor`. Run the same operation again; you'll see a significant performance improvement, especially with complex list items. After this, you'll be able to prevent unnecessary DOM thrashing in dynamic lists.",
                            "whatToSearch": "Angular ngFor trackBy",
                            "resources": [{ "title": "TrackBy", "url": "https://www.geeksforgeeks.org/angular-trackby/" }]
                        },
                        {
                            "title": "Set up Server-Side Rendering with Angular Universal",
                            "description": "Run `ng add @angular/ssr` to add SSR support. After installation, build the app with `npm run build:ssr` and run the server with `npm run serve:ssr`. Open your browser and view the page source – you'll see fully rendered HTML. To handle browser‑only APIs, wrap code in `if (isPlatformBrowser(platformId))`. Use `TransferState` to pass data from server to client to avoid duplicate HTTP calls. This step improves first paint and SEO.",
                            "whatToSearch": "Angular SSR hydration",
                            "resources": [{ "title": "SSR", "url": "https://angular.io/guide/ssr", "type": "documentation" }]
                        },
                        {
                            "title": "Defer a heavy component with viewport trigger",
                            "description": "Add a large component (like a chart library) to your template inside `@defer (on viewport) { <heavy-chart /> }`. Provide a `@placeholder` with a simple skeleton. Run the app and use DevTools to verify that the heavy component's JavaScript is not loaded until it scrolls into view. Also try `@defer (on interaction)` for a modal that only loads when the button is clicked. This reduces initial load time and speeds up Time to Interactive.",
                            "whatToSearch": "Angular @defer lazy view",
                            "resources": [{ "title": "Deferrable Views", "url": "https://angular.io/guide/defer", "type": "documentation" }]
                        }
                    ],
                    "resources": [{ "title": "Performance", "url": "https://angular.io/guide/performance-best-practices", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Using OnPush Change Detection",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Optimizing Change Detection with OnPush"],
                            "whatToSearch": "angular onpush change detection strategy example",
                            "resources": [{ "title": "Change Detection", "url": "https://www.geeksforgeeks.org/angular-change-detection/", "type": "article" }],
                            "description": "OnPush is a change detection strategy that tells Angular to only check a component and its children when certain inputs change, when events originate from the component or its children, or when you manually trigger detection. By default, Angular uses the `Default` strategy, which checks the entire component tree on every possible event (clicks, timers, etc.). OnPush drastically reduces the number of checks, improving performance for large apps. To use it, set `changeDetection: ChangeDetectionStrategy.OnPush` in the component decorator. You must then ensure that inputs are immutable – either by passing new references (e.g., `[...array]` or `{ ...obj }`) or using signals. When you need to update the component from an observable, use `async` pipe (which triggers `markForCheck`) or inject `ChangeDetectorRef` and call `markForCheck()`. For example:\n\n`@Component({\n  changeDetection: ChangeDetectionStrategy.OnPush\n})\nexport class MyComponent {\n  @Input() items: Item[];\n  private cdr = inject(ChangeDetectorRef);\n  update() {\n    this.items = [...this.items, newItem]; // new reference triggers check\n    this.cdr.markForCheck(); // alternative when no input change\n  }\n}\n`\n\nA common pitfall is mutating inputs without creating a new reference – Angular will not detect the change. After this, you'll be able to significantly reduce change detection overhead in your applications."
                        },
                        {
                            "title": "Using Lazy Loading",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Implementing Route Lazy Loading"],
                            "whatToSearch": "angular lazy loading routes example",
                            "resources": [{ "title": "Lazy Loading", "url": "https://angular.io/guide/lazy-loading-ngmodules", "type": "documentation" }],
                            "description": "Lazy loading splits your application into separate chunks that are loaded only when the user navigates to a particular route. This reduces the initial bundle size and speeds up the first paint. To lazy load a route, replace the component property with `loadChildren` (for NgModules) or `loadComponent` (for standalone components). For a module: `{ path: 'admin', loadChildren: () => import('./admin/admin.module').then(m => m.AdminModule) }`. For a standalone component: `{ path: 'profile', loadComponent: () => import('./profile/profile.component').then(c => c.ProfileComponent) }`. You can also preload modules in the background using `PreloadAllModules` to balance initial load and navigation speed. In `app-routing.module`, add `preloadingStrategy: PreloadAllModules`. This is ideal for features that are likely to be used soon after load. A common mistake is to lazy load routes that are used immediately on page load – measure and use critical path analysis to decide. After this, you'll be able to structure your app for optimal loading performance."
                        },
                        {
                            "title": "Using TrackBy with ngFor",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Improving List Rendering with trackBy"],
                            "whatToSearch": "angular ngfor trackby performance example",
                            "resources": [{ "title": "TrackBy", "url": "https://www.geeksforgeeks.org/angular-trackby/", "type": "article" }],
                            "description": "When you use `*ngFor` to display a list, Angular tracks each item by its identity. By default, it uses object identity, which means that if you replace the array (e.g., after filtering or sorting), Angular destroys all DOM elements and recreates them. This causes a performance hit and can reset input states or animations. `trackBy` tells Angular to use a unique property (like an `id`) to track items. If the list changes, Angular only updates the changed items instead of re‑rendering everything. Example:\n\n`<li *ngFor=\"let user of users; trackBy: trackByUserId\">\n  {{ user.name }}\n</li>\n`\n\n`trackByUserId(index: number, user: User) { return user.id; }\n`\n\nThis is especially important for lists that update frequently (real‑time data, pagination, sorting) or contain complex components with their own state. A common pitfall is using `index` as the identifier, which breaks when items are added/removed from the middle of the list. Always use a stable, unique key. After this, you'll be able to render large dynamic lists efficiently."
                        },
                        {
                            "title": "Server-Side Rendering (SSR) & Hydration",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Server-Side Rendering and Hydration"],
                            "whatToSearch": "angular ssr hydration tutorial",
                            "resources": [{ "title": "SSR", "url": "https://angular.io/guide/ssr", "type": "documentation" }],
                            "description": "Server‑Side Rendering (SSR) pre‑renders your Angular application on the server, sending fully rendered HTML to the browser. This improves perceived load time, especially on slow networks, and boosts SEO because search engines can crawl the content without waiting for JavaScript to execute. Angular 17 introduced hydration, which reuses the server‑rendered DOM instead of re‑creating it, avoiding layout shifts and improving performance. To add SSR, run `ng add @angular/ssr`. This sets up a server (Node.js) that can render your app. You'll get a `server.ts` and configuration for Angular Universal. Use `TransferState` to pass data from server to client, avoiding duplicate HTTP requests. Be careful with browser‑only APIs like `window` or `localStorage` – wrap them in `isPlatformBrowser` checks. For example:\n\n`if (isPlatformBrowser(platformId)) {\n  const theme = localStorage.getItem('theme');\n}\n`\n\nHydration automatically reattaches event listeners to the server‑generated DOM, making the transition seamless. A common mistake is not handling browser globals, causing errors during server rendering. After this, you'll be able to implement SSR for faster initial loads and better SEO."
                        },
                        {
                            "title": "Using Deferrable Views (@defer)",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Using Deferrable Views"],
                            "whatToSearch": "angular @defer example",
                            "resources": [{ "title": "Deferrable Views", "url": "https://angular.io/guide/defer", "type": "documentation" }],
                            "description": "Deferrable views, introduced in Angular 17, allow you to lazily load parts of your template. You wrap a block of content with `@defer` and specify a trigger (e.g., `on viewport`, `on interaction`, `on hover`). The content is not rendered until the trigger condition is met, which reduces initial bundle size and improves perceived performance. You can also provide `@placeholder` (shown immediately) and `@loading` (shown while the chunk loads) for smooth user experience. Example:\n\n`@defer (on viewport) {\n  <heavy-component />\n} @placeholder {\n  <div class=\"skeleton\">Loading...</div>\n} @loading {\n  <div>Loading heavy component...</div>\n}\n`\n\nYou can also use `@defer (when condition)` for conditional lazy loading. This is perfect for below‑the‑fold content, modals, or tabs that the user might not open immediately. A common pitfall is placing `@defer` around very small components, adding overhead. Use it for components that are large or depend on heavy libraries. After this, you'll be able to further split your templates into lazily loaded blocks, making your app faster to interactive."
                        }
                    ]
                },
                {
                    "title": "Angular Animations",
                    "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": [
                        "Creating State-Based Animations",
                        "Building Complex Animations with Keyframes"
                    ],
                    "whatToSearch": "angular animations tutorial with trigger state transition",
                    "preparationIntro": {
                        "intro": "Angular animations use @angular/animations for transitions, state changes, and keyframes. Declarative API with trigger, state, transition.",
                        "points": [
                            "BrowserAnimationsModule or provideAnimations()",
                            "trigger, state, transition for state-based animations",
                            "animate, keyframes for complex animations"
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Add animations module and create a basic state transition",
                            "description": "Run `npm install @angular/animations`. In your app config, import `provideAnimations()` (standalone) or `BrowserAnimationsModule`. Create a component with a boolean `isOpen`. In the `@Component` metadata, add `animations: [trigger('openClose', [state('open', style({ height: '*' })), state('closed', style({ height: 0 })), transition('open <=> closed', animate('300ms ease-out'))])]`. In the template, use `[@openClose]=\"isOpen ? 'open' : 'closed'\"` on a div. Toggle the boolean with a button. Watch the animation. This step teaches you the core building blocks of Angular animations.",
                            "whatToSearch": "Angular BrowserAnimationsModule",
                            "resources": [{ "title": "Animations", "url": "https://angular.io/guide/animations" }]
                        },
                        {
                            "title": "Create a staggered list animation with query and stagger",
                            "description": "Create a component that displays a list of items. Define an animation with `query(':enter', stagger('50ms', animate('300ms', style({ opacity: 1 }))))`. Start with items hidden (`opacity: 0`) and transition to visible. Use `trigger('listAnimation')` on the container and `@listAnimation` in the template. Add items dynamically and watch them fade in sequentially. This step teaches you how to animate multiple elements in a coordinated way, perfect for dashboard widgets or notification lists.",
                            "whatToSearch": "Angular animation trigger transition",
                            "resources": [{ "title": "Transitions", "url": "https://angular.io/guide/transition-and-triggers" }]
                        }
                    ],
                    "resources": [{ "title": "Animations", "url": "https://angular.io/guide/animations", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Using trigger, state, and transition",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Creating State-Based Animations"],
                            "whatToSearch": "angular animation trigger state transition example",
                            "resources": [{ "title": "Animations", "url": "https://angular.io/guide/animations", "type": "documentation" }],
                            "description": "Angular animations are defined declaratively in the component metadata using `trigger`, `state`, and `transition`. A `trigger` defines a named animation that you bind to in the template. `state` defines styles for a specific state (e.g., 'open' or 'closed'). `transition` defines how the animation moves from one state to another, using `animate(duration, style)`. For example:\n\n`animations: [\n  trigger('openClose', [\n    state('open', style({ height: '200px', opacity: 1 })),\n    state('closed', style({ height: 0, opacity: 0 })),\n    transition('open <=> closed', animate('300ms ease-in-out'))\n  ])\n]\n`\n\nIn the template, you use `[@openClose]=\"condition ? 'open' : 'closed'\"`. You can also use wildcard (`*`) and `void` states for elements entering or leaving the DOM (e.g., for list animations). A common pitfall is forgetting to include `BrowserAnimationsModule` or `provideAnimations()`, causing no animations to run. After this, you'll be able to create smooth state‑based transitions for toggles, modals, and expandable sections."
                        },
                        {
                            "title": "Using animate and keyframes",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Building Complex Animations with Keyframes"],
                            "whatToSearch": "angular animation keyframes stagger",
                            "resources": [{ "title": "Keyframes", "url": "https://angular.io/guide/complex-animation-sequences", "type": "documentation" }],
                            "description": "For complex animations, you can use `keyframes` to define multiple intermediate steps. For example, a bouncing effect: `animate('500ms', keyframes([style({ transform: 'translateY(0)' }), style({ transform: 'translateY(-30px)' }), style({ transform: 'translateY(0)' })]))`. You can also use `query` to select child elements and `stagger` to animate them sequentially. For instance, to fade in a list of items one after another:\n\n`trigger('listAnimation', [\n  transition('* => *', [\n    query(':enter', style({ opacity: 0 }), { optional: true }),\n    query(':enter', stagger('100ms', [\n      animate('300ms', style({ opacity: 1 }))\n    ]), { optional: true })\n  ])\n])\n`\n\nThis is ideal for dashboards or dynamic lists. Easing functions like `cubic-bezier` can be used in `animate` for more natural motion. A common pitfall is using `keyframes` without proper timing, leading to jank. After this, you'll be able to build complex, multi‑step animations that enhance user experience."
                        }
                    ]
                },
                {
                    "title": "Building for Production",
                    "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": [
                        "Creating Optimized Production Builds",
                        "Deploying Angular Apps to Static Hosts"
                    ],
                    "whatToSearch": "angular production build deployment",
                    "preparationIntro": {
                        "intro": "Production builds optimize for size and speed. ng build --configuration production minifies, tree-shakes, and AOT compiles. Deploy the dist folder to a static host or CDN.",
                        "points": [
                            "ng build for production",
                            "Output in dist/ folder",
                            "Deploy to Vercel, Netlify, Firebase, or any static host"
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create a production build and analyze bundle size",
                            "description": "Run `ng build --configuration production --stats-json`. The output goes to `dist/your-project`. Install `webpack-bundle-analyzer` and run `npx webpack-bundle-analyzer dist/your-project/stats.json`. Examine the visualization to identify large dependencies. Configure `budgets` in `angular.json` to warn when bundle size exceeds thresholds. For example, set `\"maximumWarning\": \"500kb\"` for `anyComponentStyle`. This step ensures you ship the smallest possible bundle.",
                            "whatToSearch": "Angular ng build production",
                            "resources": [{ "title": "Deployment", "url": "https://angular.io/guide/deployment" }]
                        },
                        {
                            "title": "Deploy to Netlify with SPA redirects",
                            "description": "After building, take the `dist/your-project` folder and drag it to Netlify's deploy area, or connect your GitHub repo. Add a `_redirects` file inside `dist/your-project` with the content: `/* /index.html 200`. This ensures all routes return `index.html` for client‑side routing. Set the base href in `index.html` if you're deploying to a subpath (e.g., `/my-app`). You can also use `ng build --base-href=/my-app/`. This step makes your app live with proper routing support.",
                            "whatToSearch": "Angular deploy Vercel Netlify",
                            "resources": [{ "title": "Build", "url": "https://www.geeksforgeeks.org/angular-build-production/" }]
                        }
                    ],
                    "resources": [{ "title": "Production Build", "url": "https://angular.io/guide/deployment", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Creating Production Builds",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Creating Optimized Production Builds"],
                            "whatToSearch": "angular production build ng build",
                            "resources": [{ "title": "Build", "url": "https://www.geeksforgeeks.org/angular-build-production/", "type": "article" }],
                            "description": "Production builds are optimized for size and speed. Run `ng build --configuration production` (or `ng build` with default production settings in newer versions). This enables Ahead‑of‑Time (AOT) compilation, which pre‑compiles templates into JavaScript for faster rendering. It also minifies code, removes debug statements, and performs tree‑shaking to eliminate unused imports. The output goes into the `dist/` folder. To analyze bundle size, add `--stats-json` and use tools like `webpack-bundle-analyzer`. Configure `budgets` in `angular.json` to enforce size limits. For example, `\"budgets\": [{ \"type\": \"bundle\", \"name\": \"main\", \"maximumWarning\": \"500kb\" }]`. A common pitfall is not using `--configuration production` when deploying from CI, resulting in a development build with extra code. After this, you'll be able to ship optimized bundles that load quickly."
                        },
                        {
                            "title": "Deploying Angular Apps",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Deploying Angular Apps to Static Hosts"],
                            "whatToSearch": "angular deployment static hosting",
                            "resources": [{ "title": "Deployment", "url": "https://angular.io/guide/deployment", "type": "documentation" }],
                            "description": "Angular apps are static: you can host the `dist/` folder on any static web server or CDN. For platforms like Netlify, Vercel, or Firebase Hosting, you just upload the folder. However, because Angular uses client‑side routing, you must configure the server to always serve `index.html` for any route that doesn't match a static file. On Netlify, add a `_redirects` file: `/* /index.html 200`. On Firebase, the `firebase.json` should have `\"rewrites\": [ { \"source\": \"**\", \"destination\": \"/index.html\" } ]`. If your app is on a subpath (e.g., `example.com/my-app`), set the base href using `ng build --base-href=/my-app/` or edit `index.html`. Also consider enabling gzip or brotli compression on your server to further reduce transfer size. A common mistake is forgetting the redirect, resulting in 404 errors when users refresh a deep link. After this, you'll be able to deploy your app to any static host and ensure routing works correctly."
                        }
                    ]
                }
            ]
        },
        {
            "section": 10,
            "title": "Best Practices & Projects",
            "description": "Professional Angular Development",
            "topics": [
                {
                    "title": "Following Angular Best Practices",
                    "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": [
                        "Applying Angular Style Guide",
                        "Leveraging Angular CLI for Consistency"
                    ],
                    "whatToSearch": "angular style guide best practices",
                    "preparationIntro": {
                        "intro": "Angular has an official style guide for naming, structure, and patterns. Follow it for consistency and maintainability. Use the CLI for scaffolding and commands.",
                        "points": [
                            "Style guide: naming, file structure, one component per file",
                            "CLI: ng generate for consistent scaffolding",
                            "Linting: use Angular ESLint"
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Review and apply the Angular style guide conventions",
                            "description": "Open the Angular style guide at https://angular.io/guide/styleguide. Read the sections on naming conventions (PascalCase for class names, kebab-case for file names), folder structure (feature folders), and single responsibility (one component per file). Then inspect your current project: rename any files that don't follow the pattern, organize components into feature folders, and ensure each component has its own folder. Use the `ng generate` commands to create new files with the correct naming automatically. After this step, your codebase will follow the same patterns as millions of Angular projects, making it easier for others to understand and maintain.",
                            "whatToSearch": "Angular style guide conventions",
                            "resources": [{ "title": "Style Guide", "url": "https://angular.io/guide/styleguide" }]
                        },
                        {
                            "title": "Use CLI generators to scaffold a feature with consistent structure",
                            "description": "Open your terminal and navigate to your Angular project. Run `ng generate module admin` to create a feature module. Then `ng generate component admin/user-list --module=admin` to create a component inside that module. Notice how the CLI automatically updates the module declarations and uses kebab-case file names. For a service, run `ng generate service admin/user`. To create a standalone component, add `--standalone` to the command. This practice ensures that every new piece follows the official patterns, reduces typos, and saves time. After this, you'll be able to generate any Angular artifact consistently.",
                            "whatToSearch": "Angular CLI generate component",
                            "resources": [{ "title": "CLI", "url": "https://angular.io/cli" }]
                        }
                    ],
                    "resources": [{ "title": "Best Practices", "url": "https://angular.io/guide/styleguide", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Following Style Guide",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Applying Angular Style Guide"],
                            "whatToSearch": "angular style guide file structure naming",
                            "resources": [{ "title": "Style Guide", "url": "https://www.geeksforgeeks.org/angular-best-practices/", "type": "article" }],
                            "description": "Angular's official style guide establishes conventions that make codebases consistent, readable, and maintainable across teams. Key rules include: use PascalCase for class names (e.g., `HeroComponent`), kebab-case for file names (`hero.component.ts`), and keep one component per file. Organize code into feature folders (e.g., `heroes/` containing all related components, services, and models). Follow the smart (container) and dumb (presentational) component pattern – container components handle data and state, presentational components focus on UI. Prefer standalone components and the `inject()` function for new code to reduce NgModule boilerplate. Avoid logic in templates – move complex expressions to component methods. Document public APIs with JSDoc. For example:\n\n`/**\n * Displays a list of heroes.\n * @param heroes Input array of heroes.\n * @param delete Event emitted when a hero is deleted.\n */\n@Component({ ... })\nexport class HeroListComponent { ... }\n`\n\nA common pitfall is ignoring the style guide, leading to inconsistent naming and hard-to-navigate projects. After this, you'll be able to structure Angular apps for long‑term maintainability."
                        },
                        {
                            "title": "Using Angular CLI Effectively",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Leveraging Angular CLI for Consistency"],
                            "whatToSearch": "angular cli commands cheatsheet",
                            "resources": [{ "title": "CLI Tips", "url": "https://angular.io/cli", "type": "documentation" }],
                            "description": "The Angular CLI is more than just a project generator – it's a comprehensive tool for scaffolding, building, testing, and upgrading. Use `ng generate` (`ng g`) to create components, services, pipes, directives, and modules. Shortcuts like `ng g c` for component and `ng g s` for service save time and enforce naming conventions. For standalone components, add `--standalone`. The CLI also manages dependencies, updates with `ng update`, and runs linting with `ng lint` (if you add ESLint). Configure `angular.json` to set paths, assets, and budgets. For example, to add a path alias, modify `compilerOptions.paths` in `tsconfig.json` and then use it in imports. After building, use `ng build --stats-json` to analyze bundle size. The CLI's consistency ensures that every Angular project starts with the same structure and best practices. After this, you'll be able to leverage the full power of the CLI to speed up development and maintain consistency across your team."
                        }
                    ]
                },
                {
                    "title": "Building Real-World Projects",
                    "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": [
                        "Creating Complete Applications",
                        "Implementing Accessibility in Angular"
                    ],
                    "whatToSearch": "angular real world project ideas",
                    "preparationIntro": {
                        "intro": "Combine everything: components, routing, forms, HTTP, state management. Build a complete app: dashboard, todo app, or e-commerce front-end. Deploy and add to your portfolio.",
                        "points": [
                            "Choose a project: dashboard, CRUD app, or clone",
                            "Apply routing, forms, HTTP, testing",
                            "Deploy and document for portfolio"
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Plan and scaffold a full-stack Angular application",
                            "description": "Choose a project idea, such as a task management dashboard or an e-commerce product catalog. Define the features, routes, and data models. Use the CLI to create the project: `ng new task-dashboard --standalone --routing`. Then generate feature modules for each domain (e.g., `tasks`, `users`). Create components for each route. Set up a mock API using JSON Server or a service with `HttpClient`. Plan the state management – start with a service and `BehaviorSubject`, and consider NgRx only if needed. Write out the folder structure on paper. This planning phase ensures you don't end up with a messy codebase. After this step, you'll have a solid foundation for a real‑world application.",
                            "whatToSearch": "Angular project structure planning",
                            "resources": [{ "title": "Tour of Heroes", "url": "https://angular.io/tutorial/tour-of-heroes" }]
                        },
                        {
                            "title": "Implement accessibility features using Angular CDK",
                            "description": "Add semantic HTML to your components: use `<button>` instead of `<div>` for clickable elements, provide `alt` attributes for images, and use `aria-label` where needed. Install the Angular CDK: `ng add @angular/cdk`. Use `cdkTrapFocus` on modals to manage focus. Add a live announcer to notify screen reader users of dynamic changes: `inject(LiveAnnouncer).announce('Task added')`. Ensure color contrast meets WCAG guidelines by testing with browser tools or Lighthouse. Add keyboard navigation for dropdowns and menus. After this, your app will be usable by people with disabilities, which is often a legal requirement in enterprise projects. You'll also have a portfolio piece that demonstrates your commitment to inclusive design.",
                            "whatToSearch": "Angular accessibility a11y",
                            "resources": [{ "title": "Accessibility", "url": "https://angular.io/guide/accessibility", "type": "documentation" }]
                        }
                    ],
                    "resources": [{ "title": "Project Ideas", "url": "https://www.geeksforgeeks.org/angular-projects/", "type": "article" }],
                    "subtopics": [
                        {
                            "title": "Creating Complete Applications",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Creating Complete Applications"],
                            "whatToSearch": "angular complete application example",
                            "resources": [{ "title": "Projects", "url": "https://angular.io/tutorial/tour-of-heroes", "type": "documentation" }],
                            "description": "Building a complete application is where all the pieces come together: components, services, routing, forms, HTTP, and state management. Start with a real‑world idea like a task manager, e‑commerce store, or blog. Use the CLI to generate the structure, then implement features incrementally. Apply OnPush change detection for performance, lazy load feature modules, and use reactive forms for complex inputs. Add guards for authentication, and use HTTP interceptors to attach tokens. Write unit tests for components and services, and E2E tests for critical user flows. Deploy the app to a static host like Netlify, and include a detailed README with setup instructions, tech stack, and features. This project will serve as a portfolio piece that demonstrates your ability to build production‑ready Angular apps. A common mistake is to skip testing or ignore performance optimizations – ensure you include them to showcase best practices. After this, you'll have a deployable application that proves your skills."
                        },
                        {
                            "title": "Accessibility (a11y) in Angular",
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Implementing Accessibility in Angular"],
                            "whatToSearch": "angular cdk accessibility example",
                            "resources": [{ "title": "Accessibility", "url": "https://angular.io/guide/accessibility", "type": "documentation" }],
                            "description": "Accessibility ensures your app is usable by people with disabilities, including those using screen readers or keyboard navigation. Start with semantic HTML: use `<button>`, `<nav>`, `<main>` appropriately. Add `aria-label` to interactive elements that lack visible text. Angular CDK provides helpers: `LiveAnnouncer` for screen‑reader notifications, `FocusTrap` for modals, and `cdkTrapFocus` directive. For forms, associate labels with inputs using `for` attribute or `aria-labelledby`. Test with tools like Lighthouse, axe‑core, or the Chrome Accessibility DevTools. For keyboard navigation, ensure all interactive elements are reachable with `Tab` and operable with `Enter` and `Space`. A common pitfall is forgetting to manage focus after dynamic content changes, which can confuse screen reader users. After this, you'll be able to build inclusive applications that meet WCAG standards and are legally compliant in many jurisdictions."
                        }
                    ]
                }
            ]
        }
    ]
};
