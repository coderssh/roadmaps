import { Roadmap } from '@/types/roadmap';

export const reactRoadmap: Roadmap = {
    slug: 'react',
    title: 'React Roadmap',
    description: 'Learn React from the basics to advanced patterns: components, state, hooks, routing, and more.',
    type: 'technology',
    introduction: {
        whatIs: 'React is a JavaScript library used to build user interfaces. Instead of manually updating the page, you describe how the UI should look for a given state, and React automatically updates the screen when that state changes. Applications are built using small, reusable pieces called components, which are combined to form complete interfaces. Behind the scenes, React uses a Virtual DOM to efficiently keep the actual page in sync with your UI description.',
        whyNeeded: 'React powers millions of websites and is the go-to choice for building modern web apps. Companies like Meta, Netflix, and Airbnb use it. Learning React opens doors to front-end roles and full-stack positions. With hooks and the component model, you can build complex UIs in a maintainable way.',
        technologies: ['Components & JSX', 'Hooks', 'State Management', 'Testing'],
        introStatement: 'Follow this step-by-step roadmap to master React from fundamentals to advanced patterns—with clear preparation steps and official React docs for each topic.',
    },
    seo: {
        title: 'This React Roadmap Is Enough to Get Your First Frontend Job | Coders.sh',
        description: 'Struggling to land your first frontend job? This job-ready React roadmap shows exactly what to learn, build, and prepare for interviews.',
        keywords: [
            'React roadmap',
            'learn React',
            'React tutorial',
            'React for beginners',
            'React course',
            'React hooks',
            'React components',
            'React state management',
            'React 18',
        ],
        faqs: [
            {
                question: 'What is React?',
                answer: 'React is a JavaScript library for building user interfaces. You build reusable components and compose them into full applications. React uses a virtual DOM to update the real DOM efficiently when your data changes.',
            },
            {
                question: 'How long does it take to learn React?',
                answer: 'This React roadmap is designed as an 11-section path from fundamentals to testing and performance. Most beginners can grasp the basics—components, props, state, hooks—in 3–4 weeks. Full mastery takes longer with practice and real projects.',
            },
            {
                question: 'Do I need to know JavaScript before learning React?',
                answer: 'Yes. React is a JavaScript library, so you need a solid grasp of modern JavaScript: arrow functions, destructuring, spread operator, template literals, and async/await. Learn JavaScript fundamentals first, then start React.',
            },
            {
                question: 'What will I learn in this React roadmap?',
                answer: 'You will learn components and JSX, props and state, hooks (useState, useEffect, useReducer, useContext), forms and events, routing, state management (Context, Zustand, Redux), data fetching (TanStack Query), styling, performance optimization, and testing.',
            },
            {
                question: 'How is this roadmap personalized for me?',
                answer: 'Unlike static guides, this roadmap is generated based on your specific Career Goal (e.g., Frontend, Fullstack, or Mobile), your current Experience Level, and your Weekly Time Commitment. Our algorithm prioritizes topics that yield the highest impact for your specific path, ensuring your learning is efficient and relevant.',
            },
            {
                question: 'Do I really need to learn everything in this roadmap?',
                answer: 'No. The roadmap is designed to be a comprehensive "Menu," but your personalized path filters it down to what matters most. For example, if you are a Beginner, we prioritize the fundamentals. You should focus on mastering the "Core" and then specialize in the advanced modules that align with your specific job search.',
            },
            {
                question: 'How long will it take to finish my roadmap?',
                answer: 'The duration is entirely dynamic. If you commit 20 hours a week, your path will be condensed and intensive. If you have a busy schedule and select 5 hours a week, the roadmap will automatically spread the modules over a longer period to prevent burnout. You set the pace; we provide the structure.',
            },
            {
                question: 'Can I change my goals or intensity mid-way?',
                answer: 'Yes. You can update your preferences at any time. If you decide to pivot from "Frontend" to "Fullstack," the roadmap will recalculate and inject the necessary backend and API modules into your remaining timeline while preserving the progress you’ve already made.',
            },
            {
                question: 'What information can I find in the "Details" section of a topic?',
                answer: 'The "Details" view is designed to give you full control over your study session. It provides the estimated "Number of Hours" required for mastery and specific "Deep Knowledge Search Terms." These curated terms help you navigate documentation and community tutorials to find the exact technical answers you need without getting lost in irrelevant information.',
            },
            {
                question: 'Will I learn the "Full Stack" or just the Frontend?',
                answer: 'That depends on the goal you set. If your goal is "Fullstack Dev," your roadmap will prioritize modern data-fetching (TanStack Query) and API integration. If you choose "Frontend Specialist," we dive much deeper into advanced styling, complex state patterns, and UI performance optimization.',
            },
            {
                question: 'Do I need a strong JavaScript background before starting?',
                answer: 'The roadmap assesses your JS level during setup. If you are a beginner, we inject "Bridge Modules" (ES6+, Async/Await) into your early weeks. If you are already a JS pro, the roadmap skips the basics and moves directly into React-specific architectural patterns and advanced hooks.',
            },
            {
                question: 'How does this roadmap prepare me for real-world engineering roles?',
                answer: 'We focus on "Professional-Grade" skills. Beyond basic syntax, your path emphasizes industry essentials like Testing (Vitest/Cypress), Performance Profiling, and modern State Management (Zustand/Jotai). Every milestone is designed to mirror the actual workflow of a professional engineering team.',
            },
            {
                question: 'Why are there specific "Search Terms" provided in the details?',
                answer: 'In 2026, knowing *how* to find information is as important as the code itself. We provide curated search terms that align with senior-level interview concepts—such as the Render/Commit phase or Race Conditions—ensuring that your self-study is targeted and professionally relevant.',
            }
        ]
    },
    goalWhy: {
        'frontend-dev': 'As a frontend developer, React is one of the most important tools you will use. You will build UIs with components, manage state with hooks, handle routing, data fetching, and performance. Strong React skills are expected in almost every frontend role. This roadmap takes you from basics to testing and optimization.',
        'backend-dev': 'As a backend developer, you do not need to master React. You may occasionally work with React for admin UIs or full-stack features. A high-level understanding of components and how the frontend consumes your APIs is useful, but deep React knowledge is not required for backend roles.',
        'fullstack-dev': 'As a fullstack developer, React is essential for the frontend part of your stack. You will build UIs with components, hooks, state management, and data fetching. This roadmap gives you the full picture from fundamentals to performance and testing so you can ship complete applications.',
        'mobile-dev': 'As a mobile developer, React Native is built on top of React, so understanding React fundamentals—components, state, props, hooks, and JSX—gives you a strong head start. The same mental model, component-driven architecture, and many patterns directly carry over to React Native, making the transition smoother and more intuitive. That said, you don’t have to learn React separately if your primary goal is mobile development. Everything essential—React basics, hooks, component design, and state management—can be learned as part of React Native preparation itself, with examples directly tied to mobile use cases. This roadmap keeps React concepts concise and practical, ensuring you learn only what’s needed while still being fully prepared for both web and React Native development when required.',
        'data-analyst': 'As a data analyst, React is not a core skill. Dashboards and reports are usually built with BI tools. A basic awareness of how web apps work can help you collaborate with developers, but learning React in depth is not required for data analyst roles.',
        'data-engineer': 'As a data engineer, React is not required. Your focus is on pipelines, storage, and data reliability. Internal tools often use pre-built UIs. A conceptual understanding of frontend is enough; deep React knowledge is not expected.',
        'ml-engineer': 'As an ML engineer, React is not a core requirement. Demo UIs and dashboards are often built with Streamlit, Gradio, or similar tools. A minimal understanding can help with small UI tweaks, but in-depth React learning is not necessary for ML roles.',
        'frontend-interviews': 'Frontend interviews frequently test React: components, hooks (useState, useEffect, useReducer, useContext), state management, performance (useMemo, useCallback), and data fetching. This roadmap prepares you for those questions and for building a portfolio project.',
        'backend-interviews': 'Backend interviews do not expect React knowledge. Focus is on APIs, databases, system design, and backend architecture. You may briefly discuss how the frontend consumes your API, but React specifics are not tested.',
        'data-interviews': 'Data interviews focus on analysis, SQL, statistics, and insights—not React. When dashboards or reporting are discussed, the emphasis is on data and decisions, not on implementing the UI. React knowledge is not required.',
    },
    sections: [
        {
            section: 1,
            title: 'React Fundamentals & First App',
            description: 'Core building blocks of React',
            topics: [
                {
                    title: 'Getting started with React',
                    goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                    difficulty: 'beginner',
                    numberOfHours: 5,
                    tags: ['Understanding React basics', 'Building with components', 'Managing the virtual DOM', 'Thinking in React'],
                    preparationIntro: {
                        intro: 'React is a JavaScript library for building what users see. You describe the screen; React updates it. You build components and put them together.',
                        points: [
                            'Components: small reusable pieces that return what to show.',
                            'State: data the component remembers; when it changes, React re-renders.',
                            'Virtual DOM: React updates the real page efficiently.',
                            'Data flow: parent passes data to children via props.',
                        ],
                    },
                    preparationSteps: [
                        {
                            title: 'Read the React documentation and "Thinking in React"',
                            description: 'Access the official React website and find the page named "Thinking in React" to see how the library functions. You must learn how to divide a visual design into separate parts and decide which data should stay inside a component. Look at common JavaScript patterns like arrow functions and how to extract data from objects, as you will use these to write your code. Study how data moves from a top component to a bottom component so that the information on the screen stays consistent everywhere. This process involves understanding how to structure your code before you begin writing a single line of logic to ensure the application remains organized as it grows in size. You should also pay attention to how React defines "one-way data flow" and why this makes debugging UI easier compared to traditional methods.',
                            whatToSearch: 'React.dev documentation thinking in react',
                            resources: [
                                { title: 'Thinking in React', url: 'https://react.dev/learn/thinking-in-react' },
                                { title: 'React Philosophy', url: 'https://react.dev/learn/describing-the-ui' }
                            ],
                        },
                        {
                            title: 'Create a new React project with Vite',
                            description: 'Open a terminal window on your computer and execute the command "npm create vite@latest" to initiate the project setup process. Select the React framework and the JavaScript variant when prompted by the command-line interface. Navigate into the newly created project folder using the change directory command and execute "npm install" to download the necessary dependencies from the package registry. After the installation is complete, run the command "npm run dev" to launch the local development server. Open your web browser to the address provided in the terminal output to confirm that the application is running correctly. Finally, open the project files in a text editor to examine how the entry point renders the main component onto the HTML page. Familiarize yourself with the file structure, specifically why "index.html" is in the root and how "main.jsx" targets the "root" div.',
                            whatToSearch: 'Vite guide starting a react project',
                            resources: [
                                { title: 'Start a New Project', url: 'https://react.dev/learn/start-a-new-react-project' },
                                { title: 'Vite Documentation', url: 'https://vitejs.dev/guide/' }
                            ],
                        },
                        {
                            title: 'Review Essential JavaScript (ES6+) for React',
                            description: 'Before writing your first component, you must be comfortable with the modern JavaScript features that React relies on. Focus on Arrow Functions for defining components, Object and Array Destructuring for handling props and state, and Template Literals for dynamic strings. Additionally, review the Map and Filter array methods, as these are the primary ways you will render lists and modify data in React. Understanding these concepts now will prevent syntax-related confusion once you start writing JSX. Try to write a small script that takes an array of objects and transforms it into a new array using these methods to verify your proficiency.',
                            whatToSearch: 'ES6 features for React developers 2026',
                            resources: [
                                { title: 'JavaScript for React', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/A_reintroduction_to_JavaScript' },
                                { title: 'ES6 Methods Cheatsheet', url: 'https://www.freecodecamp.org/news/javascript-es6-cheatsheet-for-beginners/' }
                            ],
                        },
                    ],
                    preparationSlug: 'react/intro',
                    resources: [{ title: 'Thinking in React', url: 'https://react.dev/learn/thinking-in-react', type: 'documentation' }],
                    subtopics: [
                        {
                            title: 'What is React?',
                            description: 'React is an open-source JavaScript library developed by Meta for the primary purpose of building user interfaces for single-page applications. In this section, you will explore the difference between a library and a framework, learning how React focus specifically on the view layer of an application. You will study the history of React and its transition from class-based components to the modern functional component model used today. The content covers the declarative nature of the library, which allows developers to describe the desired state of the user interface rather than writing the manual steps to change the document object model. By the end of this subtopic, you will be able to explain how React manages application efficiency and why it is a preferred choice for developers building dynamic web applications that require high levels of performance and a scalable code structure that is easy to maintain over time.',
                            whatToSearch: 'Official React documentation overview',
                            resources: [{ title: 'React Overview', url: 'https://react.dev/learn', type: 'documentation' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'beginner',
                            numberOfHours: 1,
                            tags: ['Understanding React basics']
                        },
                        {
                            title: 'Why use React?',
                            description: 'This subtopic investigates the specific technical advantages of using React over traditional imperative programming methods for the web. You will learn about the challenges of manual DOM manipulation, such as the complexity of keeping the data and the user interface synchronized as the application grows. The content explains how React solves these issues through a predictable data flow and a system that automatically updates the view whenever the underlying data changes. You will also examine the benefits of the massive ecosystem surrounding React, including the availability of community-built tools, libraries, and comprehensive documentation that accelerate the development process. Understanding these concepts is vital for explaining why large organizations choose React for their software products, focusing on its ability to handle complex user interactions while maintaining code readability and providing a consistent experience for developers across different project modules and professional teams.',
                            whatToSearch: 'Benefits of using React for web development',
                            resources: [{ title: 'Why React?', url: 'https://www.freecodecamp.org/news/why-use-react-for-web-development/', type: 'article' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'beginner',
                            numberOfHours: 1,
                            tags: ['Understanding React basics']
                        },
                        {
                            title: 'Learning Component-Based architecture',
                            description: 'Component-based architecture is the core philosophy of React, where the user interface is divided into small, independent, and reusable pieces of code called components. In this section, you will learn the technical process of identifying component boundaries in a user interface design and how to nest components within one another to create a complex application structure. You will study the "Single Responsibility Principle" to ensure that each component handles only one specific part of the functionality, which makes the code easier to test and debug. The content covers the creation of functional components and how they can be organized into a hierarchy where a root component contains multiple child components. Mastering this architecture allows you to build a system where changes to one part of the interface do not negatively affect other parts, providing a modular approach that is essential for collaborative software engineering and long-term project scalability.',
                            whatToSearch: 'React component hierarchy and modular design',
                            resources: [{ title: 'Key Concepts', url: 'https://react.dev/learn/thinking-in-react#step-1-break-the-ui-into-a-component-hierarchy', type: 'documentation' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'beginner',
                            numberOfHours: 1.5,
                            tags: ['Building with components', 'Hierarchy and organization']
                        },
                        {
                            title: 'The Virtual DOM',
                            description: 'The Virtual DOM is a key performance optimization in React that acts as a middle layer between the developer’s code and the actual browser DOM. In this subtopic, you will learn how React creates a lightweight JavaScript object that represents the structure of the user interface in memory. When the state of an application changes, React generates a new Virtual DOM tree and compares it with the previous version through a process known as diffing. You will explore how the library calculates the minimum number of changes required and applies only those specific updates to the real browser DOM, which prevents the expensive operation of re-rendering the entire page. This section explains why this mechanism is significantly faster than traditional methods and how it enables React to maintain a smooth and responsive user interface even when the application is processing frequent data updates or handling a large number of interactive elements simultaneously.',
                            whatToSearch: 'How React Virtual DOM reconciliation works',
                            resources: [{ title: 'Virtual DOM', url: 'https://legacy.reactjs.org/docs/faq-internals.html', type: 'documentation' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'beginner',
                            numberOfHours: 1.5,
                            tags: ['Managing the virtual DOM', 'Performance optimization']
                        }
                    ]
                },
                {
                    title: 'Building Components using JSX',
                    goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                    difficulty: 'beginner',
                    numberOfHours: 4,
                    tags: ['Writing markup with JSX', 'Building with components', 'Project setup with Vite'],
                    preparationIntro: {
                        intro: 'JSX lets you write HTML-like markup inside JavaScript. A component is a function that returns JSX.',
                        points: [
                            'Use className instead of class; put JavaScript in curly braces.',
                            'Components are the building blocks of every React app.',
                        ],
                    },
                    preparationSteps: [
                        {
                            title: 'Write and render a functional component using JSX',
                            description: 'Define a JavaScript function that begins with a capital letter to signify that it is a React component. Within the return statement of this function, write the desired user interface structure using JSX syntax, ensuring that you use "className" for CSS classes and "htmlFor" for labels to comply with JavaScript reserved word restrictions. Wrap any multi-line JSX in parentheses and ensure that the component returns only one top-level element or a fragment. Place JavaScript expressions or variables inside curly braces within the JSX to display dynamic content. Finally, export the component using the export statement so it can be imported and utilized in the main application file. Save the file and observe the browser to confirm that the text and structure you defined are displayed correctly on the screen. Understand that JSX is not a string, but a syntax extension that represents JavaScript objects.',
                            whatToSearch: 'Official React docs writing markup with JSX',
                            resources: [
                                { title: 'Writing Markup with JSX', url: 'https://react.dev/learn/writing-markup-with-jsx' },
                                { title: 'JavaScript in JSX with Curly Braces', url: 'https://react.dev/learn/javascript-in-jsx-with-curly-braces' }
                            ],
                        },
                        {
                            title: 'Organize and import components within a Vite project',
                            description: 'Create a new file with a .jsx extension inside the src directory for each individual component you build. Move the component function into this new file and add the export default statement at the bottom. In your main App.jsx file, use the import statement to bring the component into the file, providing the correct relative path. Place the component as a custom HTML tag within the return statement of the App component. Use the Vite development server to verify that the components are appearing in the correct order. Practice making changes to a child component and observing how Vite uses hot module replacement to update the specific part of the page without refreshing the entire browser window, allowing for a faster development cycle. Learn the difference between Default and Named exports and when to use each for better project organization.',
                            whatToSearch: 'Vite documentation react project structure',
                            resources: [
                                { title: 'Vite Guide', url: 'https://vitejs.dev/guide/' },
                                { title: 'Importing and Exporting Components', url: 'https://react.dev/learn/importing-and-exporting-components' }
                            ],
                        },
                        {
                            title: 'Master JSX Constraints and React Fragments',
                            description: 'Explore the technical reasons why a component must return a single root element. Practice using React Fragments (written as <> and </>) to group multiple elements together without adding unnecessary extra <div> nodes to the real browser DOM. Learn how to handle conditional logic inside JSX using ternary operators or logical AND (&&) operators, as standard if-else statements cannot be placed directly inside a return statement. Experiment with adding comments inside JSX, noting the specific {/* comment */} syntax required. This step ensures you can build complex, clean UI structures without cluttering your HTML output or running into common syntax errors.',
                            whatToSearch: 'React Fragments and conditional rendering in JSX',
                            resources: [
                                { title: 'React Fragments', url: 'https://react.dev/reference/react/Fragment' },
                                { title: 'Conditional Rendering', url: 'https://react.dev/learn/conditional-rendering' }
                            ],
                        },
                    ],
                    resources: [{ title: 'Start a New Project', url: 'https://react.dev/learn/start-a-new-react-project', type: 'documentation' }],
                    subtopics: [
                        {
                            title: 'Using JSX',
                            description: 'JSX, or JavaScript XML, is a syntax extension for JavaScript that allows you to write the structure of your user interface in a way that closely resembles HTML. In this section, you will learn the fundamental rules of JSX, such as the requirement to close all tags and the use of camelCase for naming attributes. You will explore how JSX is transformed into standard JavaScript function calls by a compiler before it reaches the browser. The content covers how to embed JavaScript logic directly into your markup using curly braces, enabling you to display variables, perform calculations, or call functions within the UI. You will also learn about the differences between standard HTML and JSX, such as the use of className instead of class, and why these differences exist due to the underlying JavaScript nature of the code. This knowledge is essential for writing clean, readable components that bridge the gap between application logic and visual representation.',
                            whatToSearch: 'Rules of JSX in React',
                            resources: [{ title: 'Writing Markup with JSX', url: 'https://react.dev/learn/writing-markup-with-jsx', type: 'documentation' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'beginner',
                            numberOfHours: 1.5,
                            tags: ['Writing markup with JSX']
                        },
                        {
                            title: 'Setting up projects using Vite',
                            description: 'Vite is a modern build tool that provides a fast and lightweight development experience for React projects. In this subtopic, you will learn how to use the Vite command-line interface to scaffold a new application and understand the purpose of the generated file structure, including the index.html, main.jsx, and App.jsx files. The content explains how Vite utilizes native ES modules in the browser to load code instantly, avoiding the slow bundling process associated with older tools. You will explore the configuration options in the vite.config.js file and learn how to manage project dependencies using a package manager. This section also covers the build process for production, where Vite optimizes your code for performance by minifying files and splitting code into smaller chunks. Understanding project setup with Vite is crucial for starting any professional React development work, as it ensures you have a high-performance environment that supports modern features like fast refresh and efficient module loading.',
                            whatToSearch: 'Vite build tool overview and react setup',
                            resources: [{ title: 'Vite Guide', url: 'https://vitejs.dev/guide/', type: 'documentation' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'beginner',
                            numberOfHours: 1,
                            tags: ['Project setup with Vite']
                        },
                        {
                            title: 'Creating Functional Components',
                            description: 'Functional components are the standard way to build user interfaces in modern React, consisting of plain JavaScript functions that return JSX. In this section, you will learn the exact syntax for defining these components and the importance of naming them with an initial capital letter to distinguish them from standard HTML tags. You will explore how to export components from one file and import them into another to build a modular application. The content explains the lifecycle of a functional component and how it executes every time the data it relies on is updated. You will practice building a variety of common UI elements, such as navigation bars, headers, and content cards, by abstracting their markup into separate functions. This subtopic emphasizes the benefits of functional components, including their simplicity, ease of testing, and their compatibility with React Hooks. Mastering functional components is the most important skill for a React developer, as they serve as the fundamental unit of construction for every application in the ecosystem.',
                            whatToSearch: 'React.dev your first component functional syntax',
                            resources: [{ title: 'Your First Component', url: 'https://react.dev/learn/your-first-component', type: 'documentation' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'beginner',
                            numberOfHours: 1.5,
                            tags: ['Building with components']
                        }
                    ]
                },
                {
                    title: 'Passing Data using Props',
                    goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                    difficulty: 'beginner',
                    numberOfHours: 4,
                    tags: ['Using props effectively', 'Rendering lists of data', 'Conditional rendering logic'],
                    preparationIntro: {
                        intro: 'Props pass data from parent to child. They are read-only.',
                        points: [
                            '.map() to render lists; each item needs a unique key.',
                            'Conditional rendering: show or hide UI based on a condition.',
                        ],
                    },
                    preparationSteps: [
                        {
                            title: 'Pass and destructure props in a child component',
                            description: 'In a parent component, define an attribute on a child component tag and assign it a value, such as a string, number, or object. Within the child component function definition, add a single parameter named "props" to receive the data object. For cleaner code, use JavaScript destructuring within the function parameters—placing property names inside curly braces—to extract specific values directly. Use these values within the child component’s JSX to display the data. Verify that the child component updates its output when you change the attribute value in the parent component. Crucially, understand that props are "read-only" (immutable) from the perspective of the child; any attempt to modify them will fail. This enforces a strict unidirectional data flow, making your application state predictable and easier to trace.',
                            whatToSearch: 'Passing props to a component react.dev',
                            resources: [
                                { title: 'Passing Props', url: 'https://react.dev/learn/passing-props-to-a-component' },
                                { title: 'Prop Types and Default Props', url: 'https://react.dev/reference/react/Component#static-defaultprops' }
                            ],
                        },
                        {
                            title: 'Iterate over an array to render a list of elements',
                            description: 'Create an array of objects where each object contains a unique identifier (like an ID from a database) and the data you wish to display. In the return statement of your component, use the .map() array method to transform each item into a JSX element or a custom component. You must apply a "key" attribute to the top-level element of the returned JSX. This key must be a stable, unique string or number that helps React identify which items have changed, been added, or been removed, which is vital for performance and preserving component state. Avoid using array indexes as keys for dynamic lists. Check the browser console to ensure no "unique key" warnings are present, and verify that the UI reflects the array order correctly.',
                            whatToSearch: 'Rendering lists with map in react',
                            resources: [
                                { title: 'Rendering Lists', url: 'https://react.dev/learn/rendering-lists' },
                                { title: 'Why keys are necessary', url: 'https://react.dev/learn/rendering-lists#why-does-react-need-keys' }
                            ],
                        },
                        {
                            title: 'Implement Conditional Rendering logic',
                            description: 'Learn how to show different UI outputs based on the data provided via props. Practice using the JavaScript ternary operator `condition ? true : false` for "either-or" scenarios, and the logical AND `&&` operator for "show-or-hide" scenarios directly inside your JSX. Understand when to return `null` to prevent a component from rendering anything at all. This is essential for handling common real-world cases, such as displaying a "No items found" message when an array is empty or showing a "Sale" badge on a product card only when a specific prop is true. Experiment with these patterns to see how they keep your components dynamic and responsive to varying data inputs.',
                            whatToSearch: 'React conditional rendering patterns 2026',
                            resources: [
                                { title: 'Conditional Rendering', url: 'https://react.dev/learn/conditional-rendering' },
                                { title: 'Ternary vs Logical AND in React', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Conditional_operator' }
                            ],
                        },
                    ],
                    resources: [{ title: 'Rendering Lists', url: 'https://react.dev/learn/rendering-lists', type: 'documentation' }],
                    subtopics: [
                        {
                            title: 'Using props',
                            description: 'Props, short for properties, are the mechanism used to pass data from a parent component down to its children. In this subtopic, you will learn how props function as the configuration for a component, allowing you to create flexible and reusable UI elements that display different information depending on the data received. You will explore the technical details of the props object and how to use JavaScript destructuring to extract values for cleaner, more readable code. The content emphasizes that props are read-only and immutable, meaning a child component cannot change the data it receives; it can only display it or pass it further down the tree. Understanding props is fundamental to the unidirectional data flow in React, ensuring that application state is predictable and that data changes follow a clear path from the top-level components down to the individual elements that render the user interface.',
                            whatToSearch: 'React.dev passing props instructions',
                            resources: [{ title: 'Passing Props', url: 'https://react.dev/learn/passing-props-to-a-component', type: 'documentation' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'beginner',
                            numberOfHours: 1.5,
                            tags: ['Using props effectively']
                        },
                        {
                            title: 'Displaying Lists with .map()',
                            description: 'Rendering lists of data is a common task in web development, and React utilizes the standard JavaScript .map() method to transform arrays of data into arrays of JSX elements. In this section, you will learn how to iterate through data collections to dynamically generate UI components. A critical technical requirement covered here is the use of "keys," which are unique identifiers that help React keep track of which items in a list have changed, been added, or been removed. You will learn why using the array index as a key is generally discouraged and how to use unique IDs from your data instead. This subtopic explains the reconciliation process that happens when a list is updated and how proper key management prevents performance issues and bugs in stateful components. Mastering list rendering allows you to build data-driven interfaces like product grids, message feeds, and user directories efficiently and accurately.',
                            whatToSearch: 'React keys in list rendering guide',
                            resources: [{ title: 'Rendering Lists', url: 'https://react.dev/learn/rendering-lists', type: 'documentation' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'beginner',
                            numberOfHours: 1.5,
                            tags: ['Rendering lists of data']
                        },
                        {
                            title: 'Conditional Rendering',
                            description: 'Conditional rendering allows you to display different parts of your user interface based on specific conditions or the current state of your application. In this subtopic, you will learn several techniques for making your UI dynamic, including the use of JavaScript if-statements, ternary operators, and the logical AND (&&) operator within JSX. The content covers common use cases such as showing a loading spinner while data is being fetched, displaying an error message if a process fails, or hiding certain buttons based on user permissions. You will explore how to return null from a component to prevent it from rendering anything at all. Understanding conditional rendering is essential for creating interactive and responsive applications that react to user input and changing data, providing a personalized experience by only showing the information that is relevant to the user at any given moment in the application’s lifecycle.',
                            whatToSearch: 'Conditional rendering logic in JSX',
                            resources: [{ title: 'Conditional Rendering', url: 'https://react.dev/learn/conditional-rendering', type: 'documentation' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'beginner',
                            numberOfHours: 1,
                            tags: ['Conditional rendering logic']
                        }
                    ]
                }
            ]
        },
        {
            section: 2,
            title: 'State & Component Lifecycle Basics',
            description: 'Managing data and side effects',
            topics: [
                {
                    title: 'Managing State using the useState Hook',
                    goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                    difficulty: 'beginner',
                    numberOfHours: 4,
                    tags: ['Using state for local memory', 'Sharing state by lifting it up', 'Updating data immutably'],
                    preparationIntro: {
                        intro: 'State is data a component remembers between renders. useState gives you the value and a setter to update it.',
                        points: [
                            'Never change state directly—always call the setter with a new value.',
                            'Update objects and arrays immutably (copy, then change).',
                            'Lift state up to share between components.',
                        ],
                    },
                    preparationSteps: [
                        {
                            title: 'Read the React documentation for state and the useState hook',
                            description: 'Access the official React documentation to learn how components store information in memory. You need to understand that state is "local" to a component and that updating it triggers a re-render cycle. Study the syntax of the useState hook, noting how it returns an array containing the current state value and a setter function. Practice creating a small piece of data, like a counter or a boolean toggle, and use the setter function to update it. Observe how React efficiently calculates the difference in the UI and updates only the necessary parts of the DOM. You must strictly follow the rule of never mutating state directly; instead, always treat state as read-only and use the provided setter to schedule an update.',
                            whatToSearch: 'React.dev documentation state component memory',
                            resources: [
                                { title: 'State: Component Memory', url: 'https://react.dev/learn/state-a-components-memory' },
                                { title: 'Render and Commit', url: 'https://react.dev/learn/render-and-commit' }
                            ],
                        },
                        {
                            title: 'Practice updating objects and arrays without changing the original data',
                            description: 'Learn the technical requirement of "Immutability" when handling complex state like lists or configuration objects. Because React uses identity comparison (referential equality) to determine if a re-render is needed, you cannot simply modify an existing array or object. You must create a new copy using the spread operator (`...`), modify the copy, and pass that new reference to the state setter. Practice common patterns like adding an item to an array (`[...items, newItem]`), filtering out an item, or updating a specific property in a nested object. This approach ensures that React detects the change and keeps the UI synchronized without causing subtle bugs related to stale data.',
                            whatToSearch: 'React documentation updating objects and arrays in state',
                            resources: [
                                { title: 'Updating Objects in State', url: 'https://react.dev/learn/updating-objects-in-state' },
                                { title: 'Updating Arrays in State', url: 'https://react.dev/learn/updating-arrays-in-state' }
                            ],
                        },
                        {
                            title: 'Learn to share state by Lifting State Up',
                            description: 'Understand how to manage data that needs to be accessed or modified by multiple sibling components. Since React has a unidirectional data flow, you must "lift" the state to the nearest common ancestor. Practice moving a state variable and its setter function from a child component up to its parent, then passing them back down via props. This ensures a "Single Source of Truth" for your data, preventing synchronization errors where different parts of the UI show conflicting information. This architectural pattern is foundational for building larger features like a search bar that filters a product list or a multi-step form where data is gathered across several screens.',
                            whatToSearch: 'React lifting state up vs prop drilling',
                            resources: [
                                { title: 'Sharing State Between Components', url: 'https://react.dev/learn/sharing-state-between-components' }
                            ],
                        },
                    ],
                    preparationSlug: 'react/state',
                    resources: [{ title: 'State: Component Memory', url: 'https://react.dev/learn/state-a-components-memory', type: 'documentation' }],
                    subtopics: [
                        {
                            title: 'Using useState for local memory',
                            description: 'The useState hook is the primary tool that allows a component to remember information as the user interacts with it. In this section, you will learn how to initialize state with a starting value and how to use the two items the hook provides: the current data and a function to change that data. You will explore how the system tracks these pieces of information even when the component function finishes running. The content explains that whenever you use the update function, the system schedules a task to run the component again with the new information. You will practice using this for simple tasks like keeping track of text typed into a box or whether a checkbox is marked. Understanding this is essential because it is the foundation for making a website feel alive and responsive to what the user does, ensuring that the screen always shows the most current information available in the program memory.',
                            whatToSearch: 'React.dev useState reference and examples',
                            resources: [{ title: 'useState', url: 'https://react.dev/reference/react/useState', type: 'documentation' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'beginner',
                            numberOfHours: 2,
                            tags: ['Using state for local memory']
                        },
                        {
                            title: 'Learning how to Lift State up',
                            description: 'Lifting state up is a technique used when two different parts of your website need to share and sync the same information. In this subtopic, you will learn that since data only moves from a top component to a bottom component, you must move the state to the closest common parent that contains both parts. You will explore how to pass the data down as a property to the components that need to show it, and pass the update function down to the components that need to change it. This ensures that when one part of the screen changes the data, the other part is updated automatically because they are both looking at the same source of truth. Mastering this process is vital for building clean and organized code where information is not duplicated in multiple places, which prevents errors where different parts of the screen show conflicting information to the user.',
                            whatToSearch: 'React.dev sharing state between components',
                            resources: [{ title: 'Sharing State', url: 'https://react.dev/learn/sharing-state-between-components', type: 'documentation' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'beginner',
                            numberOfHours: 2,
                            tags: ['Sharing state by lifting it up']
                        }
                    ]
                },
                {
                    title: 'Handling Side Effects using useEffect',
                    goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                    difficulty: 'beginner',
                    numberOfHours: 5,
                    tags: ['Synchronizing with effects', 'Managing component lifecycle', 'Cleaning up side effects'],
                    preparationIntro: {
                        intro: 'Side effects (data fetching, timers, DOM changes) go outside the component. useEffect runs after render.',
                        points: [
                            'Dependency array: controls when the effect runs again.',
                            'Return a cleanup function for timers, subscriptions, etc.',
                            'Use AbortController to cancel fetch when component unmounts.',
                        ],
                    },
                    preparationSteps: [
                        {
                            title: 'Read the documentation for synchronizing with effects',
                            description: 'Access the React documentation to understand how to handle tasks that happen outside of the component itself, such as requesting data from a server or setting up a timer. You will learn how the useEffect hook allows you to run this code at specific times, such as when the component first appears on the screen (mount) or when specific dependencies change. Study the dependency array in depth: understand the difference between an empty array `[]`, no array at all, and an array with variables `[data]`. Practice writing a basic fetch request inside an effect and saving the result into state. You must also implement "status state" logic to manage the user experience, showing a loading indicator or an error message based on the success of the external request.',
                            whatToSearch: 'React.dev synchronizing with effects guide',
                            resources: [
                                { title: 'Synchronizing with Effects', url: 'https://react.dev/learn/synchronizing-with-effects' },
                                { title: 'You Might Not Need an Effect', url: 'https://react.dev/learn/you-might-not-need-an-effect' }
                            ],
                        },
                        {
                            title: 'Learn to add a function to stop or remove side effects',
                            description: 'Understand that some tasks, like timers, window event listeners, or server connections, must be stopped when a component is "unmounted" to prevent memory leaks and unexpected behavior. You will learn to write a "cleanup function" — the function returned from inside your useEffect — which React executes automatically before the component disappears or before re-running the effect. Practice using `clearInterval` for timers and `removeEventListener` for global events. Additionally, study the use of the `AbortController` API to cancel network requests that are still in progress when a user navigates away from a page, ensuring your application remains performant and doesn\'t attempt to update state on a component that no longer exists.',
                            whatToSearch: 'React.dev useEffect cleanup function examples',
                            resources: [
                                { title: 'useEffect Reference', url: 'https://react.dev/reference/react/useEffect' },
                                { title: 'Cleaning up Effects', url: 'https://react.dev/learn/lifecycle-of-reactive-effects#each-effect-represents-a-separate-synchronization-process' }
                            ],
                        },
                        {
                            title: 'Master Strict Mode and Race Conditions',
                            description: 'In development, React "Strict Mode" intentionally runs your effects twice to help you find bugs related to missing cleanups. Learn to recognize this behavior and ensure your effect logic is "idempotent" (safe to run multiple times). You must also study the concept of "race conditions" in data fetching: learn how a slow network response from a previous request can overwrite a newer one if not handled correctly. Practice using a "boolean flag" or an `AbortController` inside your effect to ensure that only the result of the most recent request is applied to your state. This step is vital for building robust, professional applications that remain stable even under inconsistent network conditions.',
                            whatToSearch: 'React useEffect race conditions and strict mode double call',
                            resources: [
                                { title: 'Strict Mode', url: 'https://react.dev/reference/react/StrictMode' },
                                { title: 'Fixing Race Conditions in React', url: 'https://maxrozen.com/race-conditions-fetching-data-react-with-useeffect' }
                            ],
                        },
                    ],
                    resources: [{ title: 'Synchronizing with Effects', url: 'https://react.dev/learn/synchronizing-with-effects', type: 'documentation' }],
                    subtopics: [
                        {
                            title: 'Using useEffect for Data Fetching',
                            description: 'Fetching data is a common task where a component requests information from a server after it appears on the screen. In this section, you will learn how to use the useEffect hook to start this request and how to handle the information once it arrives. You will explore how to use state to keep track of whether the data is still loading, if it has arrived successfully, or if something went wrong. The content covers the use of the dependency array to ensure the request only happens once or only when specific data changes, which prevents the website from making thousands of unnecessary requests. Mastering this subtopic allows you to build pages that are dynamic and always show the latest information from a database, providing a professional experience where the user is kept informed of the progress through loading indicators and clear messages.',
                            whatToSearch: 'React.dev fetching data with effects',
                            resources: [{ title: 'useEffect', url: 'https://react.dev/reference/react/useEffect', type: 'documentation' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'beginner',
                            numberOfHours: 2,
                            tags: ['Synchronizing with effects']
                        },
                        {
                            title: 'Understanding the Component Lifecycle',
                            description: 'Every component goes through a specific set of stages: it appears on the screen, it updates when its data changes, and it finally disappears from the screen. In this subtopic, you will learn how to use the useEffect hook to run code at each of these stages. You will explore the concept of "mounting," which is when the component is first added to the page, and "unmounting," which is when it is removed. The content explains how the system decides which parts of your code to run during these transitions. Understanding this lifecycle is vital for managing resources effectively, such as starting a video player when it is visible and stopping it when the user leaves the page. This knowledge helps you write code that is predictable and does not cause unexpected behavior as the user moves between different sections of your application.',
                            whatToSearch: 'React.dev lifecycle of reactive effects',
                            resources: [{ title: 'Lifecycle of Effect', url: 'https://react.dev/learn/lifecycle-of-reactive-effects', type: 'documentation' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'beginner',
                            numberOfHours: 1.5,
                            tags: ['Managing component lifecycle']
                        },
                        {
                            title: 'Debugging using React Strict Mode',
                            description: 'Strict Mode is a development tool that helps you find potential problems in your code before they become real bugs. In this section, you will learn why the system might run your effect code two times in a row while you are building the website. This is done intentionally to verify that your code is safe and that you have written the necessary cleanup functions to stop tasks when they are no longer needed. You will explore how to interpret these behaviors and how to fix your code so it works correctly regardless of how many times it runs. The content explains that if your component can handle running twice without causing errors or duplicate data, it is much more likely to be reliable for the user. Learning to work with this tool is an important step in becoming a professional developer who writes robust and high-quality software.',
                            whatToSearch: 'React.dev Strict Mode reference',
                            resources: [{ title: 'Strict Mode', url: 'https://react.dev/reference/react/StrictMode', type: 'documentation' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'beginner',
                            numberOfHours: 1.5,
                            tags: ['Cleaning up side effects']
                        }
                    ]
                }
            ]
        },
        {
            section: 3,
            title: 'Forms, Events & Controlled Components',
            description: 'Handling user input effectively',
            topics: [
                {
                    title: 'Creating Controlled Forms',
                    goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                    difficulty: 'beginner',
                    numberOfHours: 4,
                    tags: ['Building controlled form components', 'Managing form data with state', 'Implementing user input validation'],
                    preparationIntro: {
                        intro: 'In a controlled form, the input value comes from React state. You update state on change, so React owns the value.',
                        points: [
                            'value={state} and onChange to update; easy to validate and submit.',
                            'Uncontrolled: use useRef to read the value on submit when you do not need to control from React.',
                        ],
                    },
                    preparationSteps: [
                        {
                            title: 'Build a form where the data is managed by component state',
                            description: 'Start by creating a state variable to hold the text a user types into an input field. Connect the input field to this state by setting the "value" attribute to your state variable and adding an update function to the "onChange" event. This pattern, known as a "Controlled Component," ensures that React state is the single source of truth for the input. Practice adding a second piece of state to track a different field, such as an email address or a password. Finally, create a function to handle the "onSubmit" event that uses `event.preventDefault()` to stop the default browser page reload. This process allows you to perform actions like instant character count, formatting (e.g., uppercase as you type), or live feedback based on the user\'s input.',
                            whatToSearch: 'React documentation for controlled components and state',
                            resources: [
                                { title: 'React Forms', url: 'https://react.dev/reference/react-dom/components/input' },
                                { title: 'Controlled Components Guide', url: 'https://react.dev/learn/sharing-state-between-components#controlled-and-uncontrolled-components' }
                            ],
                        },
                        {
                            title: 'Practice reading input values directly without using state',
                            description: 'Learn the "Uncontrolled Component" pattern where you only access data when it is needed, typically on submission. Use the `useRef` hook to create a persistent reference to the physical DOM element in the browser. When the form is submitted, access the `ref.current.value` directly. This method is highly efficient for very large forms with dozens of fields or for simple "one-off" inputs where you do not need to perform real-time validation or UI updates as the user types. Compare this approach with the state-managed method to understand the trade-offs: controlled components offer more power and synchronization, while uncontrolled components can offer better performance and simpler code for static forms.',
                            whatToSearch: 'React documentation for uncontrolled components and useRef',
                            resources: [
                                { title: 'Manipulating the DOM with refs', url: 'https://react.dev/learn/manipulating-the-dom-with-refs' },
                                { title: 'Uncontrolled Components', url: 'https://react.legacy.org/docs/uncontrolled-components.html' }
                            ],
                        },
                        {
                            title: 'Master Multi-Input Management and Basic Validation',
                            description: 'Learn how to handle multiple inputs using a single state object instead of individual variables for every field. Practice using the `name` attribute on your inputs and a dynamic key updater in your state setter: `[event.target.name]: event.target.value`. This scales your form logic effortlessly as you add more fields. Additionally, implement basic validation logic: check if the input is empty or matches a specific pattern (like an email) before allowing the form to submit. Experiment with displaying "error state" messages that only appear when the user has interacted with a field (the "touched" state) but left it invalid. This step is critical for building professional, user-friendly forms that provide clear guidance and prevent bad data from reaching the server.',
                            whatToSearch: 'React handle multiple inputs with one state object',
                            resources: [
                                { title: 'Handling Multiple Inputs', url: 'https://react.dev/reference/react-dom/components/input#controlling-an-input-with-a-state-variable' },
                                { title: 'Form Validation Patterns', url: 'https://developer.mozilla.org/en-US/docs/Learn/Forms/Form_validation' }
                            ],
                        },
                    ],
                    preparationSlug: 'react/forms',
                    resources: [{ title: 'React Forms', url: 'https://react.dev/reference/react-dom/components/input', type: 'documentation' }],
                    subtopics: [
                        {
                            title: 'Using state to control Inputs',
                            description: 'A controlled input is a pattern where the source of truth for the input value is the component state rather than the browser itself. In this section, you will learn how to sync the value shown in a text box with a piece of information stored in your program. You will study how the change event sends the new value to an update function, which then updates the state and causes the component to show the new text. This process allows you to have total control over what the user sees, enabling you to transform text as it is typed, such as forcing uppercase letters or formatting a phone number. Understanding this pattern is essential for building professional forms because it makes the data immediately available for other parts of your website to use without waiting for a submit button to be clicked.',
                            whatToSearch: 'React.dev reference for controlled input components',
                            resources: [{ title: 'Controlled Inputs', url: 'https://www.freecodecamp.org/news/how-to-build-forms-in-react/', type: 'article' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'beginner',
                            numberOfHours: 1.5,
                            tags: ['Building controlled form components']
                        },
                        {
                            title: 'Validating Complex Forms',
                            description: 'Validation is the process of checking if the information entered by a user follows specific rules before the data is allowed to be sent to a server. In this subtopic, you will learn how to use the information stored in your component state to run these checks, such as ensuring an email address contains the correct symbols or that a password is long enough. You will explore how to show clear and helpful error messages to the user as they type or when they try to submit the form. The content covers how to disable the submit button if the information is incorrect and how to clear error messages once the user fixes the problem. Mastering validation is critical for creating a good user experience, as it helps users correct their mistakes quickly and ensures that your database only receives high-quality and accurate information.',
                            whatToSearch: 'React patterns for form validation and error handling',
                            resources: [{ title: 'Form Validation', url: 'https://developer.mozilla.org/en-US/docs/Learn/Forms/Form_validation', type: 'documentation' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'beginner',
                            numberOfHours: 1.5,
                            tags: ['Implementing user input validation']
                        },
                        {
                            title: 'Using useRef for Uncontrolled Inputs',
                            description: 'Uncontrolled inputs allow the browser to manage the text typed by the user while the program only steps in when it specifically needs the final value. In this section, you will learn how to use the useRef hook to create a direct link to a physical element on the page. You will study how to extract the information from the element during a submit event without triggering any extra updates to the user interface while the user is still typing. This approach can make your application faster in specific scenarios where complex forms would otherwise cause the program to perform many unnecessary calculations. You will explore the technical differences between this and the state-managed approach, learning how to choose the right tool based on whether you need to react to every keystroke or just collect the final data for a single action at the end.',
                            whatToSearch: 'React.dev manual on uncontrolled components and refs',
                            resources: [{ title: 'Uncontrolled Components', url: 'https://react.dev/learn/manipulating-the-dom-with-refs', type: 'documentation' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'beginner',
                            numberOfHours: 1,
                            tags: ['Managing form data with state']
                        }
                    ]
                },
                {
                    title: 'Handling Interactions using Event Handlers',
                    goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                    difficulty: 'beginner',
                    numberOfHours: 3,
                    tags: ['Managing user click events', 'Implementing search optimization', 'Handling browser event logic'],
                    preparationIntro: {
                        intro: 'Pass a function to the element (e.g. onClick={handleClick}). React wraps browser events for consistency.',
                        points: [
                            'Pass the function, not handleClick()—avoid calling it in render.',
                            'Debouncing: wait until the user pauses typing before running search.',
                        ],
                    },
                    preparationSteps: [
                        {
                            title: 'Practice attaching and managing event functions',
                            description: 'Learn how to make your website interactive by connecting functions to user actions like clicking a button or pressing a key. You will learn the critical distinction between passing a function reference (e.g., onClick={handleClick}) and calling it immediately (e.g., onClick={handleClick()}). Study React\'s "Synthetic Events," which wrap the browser\'s native events to ensure consistent behavior across all web browsers. Practice using the event object (`e`) to stop default behaviors with `e.preventDefault()` or to stop events from reaching parent elements with `e.stopPropagation()`. Verify that your handlers can access component state and props correctly while maintaining clear, separate logic for your UI and your event handling functions.',
                            whatToSearch: 'React documentation responding to events and handlers',
                            resources: [
                                { title: 'Responding to Events', url: 'https://react.dev/learn/responding-to-events' },
                                { title: 'SyntheticEvent Reference', url: 'https://react.dev/reference/react-dom/components/common#react-event-object' }
                            ],
                        },
                        {
                            title: 'Implement a delay for repeated user actions',
                            description: 'Understand how to improve the performance of your website by preventing expensive functions from running too many times in a short period. This is especially vital for search inputs or window resizing listeners where frequent updates can cause lag. You will learn the "Debounce" technique, which ensures a function only runs after a specific period of "silence" from the user. Practice implementing a debounce using a custom `setTimeout` inside a `useEffect` or by utilizing a utility library. Observe how this reduces the number of API calls or heavy calculations, leading to a much smoother user experience and reduced server load. Compare this with "Throttling" to understand when you want to limit frequency versus delaying execution entirely.',
                            whatToSearch: 'React search optimization and debounce vs throttle',
                            resources: [
                                { title: 'Debouncing in React', url: 'https://www.freecodecamp.org/news/debounce-and-throttle-in-react/' },
                                { title: 'The use-debounce hook', url: 'https://www.npmjs.com/package/use-debounce' }
                            ],
                        },
                        {
                            title: 'Master Event Bubbling and Passive Listeners',
                            description: 'Explore how events move through the DOM tree from the target element up to the root. In React, events "bubble" by default, meaning a click on a button also triggers click handlers on its parent containers. Practice managing this behavior to build complex interactive areas, like a list where clicking an item performs one action but clicking a delete button inside that item performs another. Additionally, learn how to attach global event listeners (like "keydown" or "scroll") to the window or document object safely within a component. This step ensures you can handle global shortcuts and complex mouse interactions without causing conflicts between different parts of your application or creating performance bottlenecks on the main thread.',
                            whatToSearch: 'React event bubbling and capturing explained',
                            resources: [
                                { title: 'Bubbling and capturing', url: 'https://javascript.info/bubbling-and-capturing' },
                                { title: 'Handling global events in React', url: 'https://react.dev/learn/synchronizing-with-effects#stepping-out-of-react-to-connect-to-an-external-system' }
                            ],
                        },
                    ],
                    resources: [{ title: 'Responding to Events', url: 'https://react.dev/learn/responding-to-events', type: 'documentation' }],
                    subtopics: [
                        {
                            title: 'Using onClick and onChange events',
                            description: 'Event handlers are the bridge between a static design and an interactive application. In this section, you will learn how to listen for clicks, key presses, and input changes. You will explore how to pass a function reference to an element so that it executes exactly when the user interacts with it. The content covers the importance of the event object, which contains useful details like which key was pressed or the specific coordinates of a mouse click. You will also learn about event bubbling and how to prevent default browser behaviors to ensure your custom code runs exactly as planned. Mastering these basic interactions is the first step toward building complex user interfaces where the program responds intelligently to every action a person takes on the screen.',
                            whatToSearch: 'React.dev guide for event handling and onClick',
                            resources: [{ title: 'Event Handling', url: 'https://react.dev/learn/responding-to-events', type: 'documentation' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'beginner',
                            numberOfHours: 1.5,
                            tags: ['Managing user click events']
                        },
                        {
                            title: 'Learning Debounce for search inputs',
                            description: 'Debouncing is a performance optimization strategy that limits how often a function can run over time. In this subtopic, you will learn how to apply this to a search input so that the system only starts looking for results after the user has finished typing for a set number of milliseconds. You will study how this prevents the website from freezing up or sending too many requests to a server in a split second. The content explains how to set up a timer that resets with every keystroke and only triggers the action when the timer finally reaches zero. This skill is vital for building production-ready applications that remain fast and efficient even when users are typing quickly or interacting with data-heavy search features, ensuring that the computer only spends its energy on the final, most relevant request.',
                            whatToSearch: 'How to implement debounce in a React input',
                            resources: [{ title: 'Debouncing in React', url: 'https://www.freecodecamp.org/news/debounce-and-throttle-in-react/', type: 'article' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'beginner',
                            numberOfHours: 1.5,
                            tags: ['Implementing search optimization']
                        }
                    ]
                }
            ]
        },
        {
            section: 4,
            title: 'Routing & Navigation',
            description: 'Building Single Page Applications (SPA)',
            topics: [
                {
                    title: 'Setting up Navigation with React Router',
                    goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                    difficulty: 'intermediate',
                    numberOfHours: 5,
                    tags: ['Setting up application routes', 'Navigating without page reloads', 'Handling dynamic URL parameters'],
                    preparationIntro: {
                        intro: 'React Router connects URLs to components. The page does not reload—only the visible part changes.',
                        points: [
                            'Routes: define which URL shows which component.',
                            'Link and NavLink for navigation without full reload.',
                            'useParams: read id or slug from the URL for detail pages.',
                        ],
                    },
                    preparationSteps: [
                        {
                            title: 'Install the routing library and define basic paths',
                            description: 'Open your terminal and use the package manager to install the `react-router-dom` library. You must wrap your application in a Router provider (like `BrowserRouter`) to enable history tracking. Define your routes using the `createBrowserRouter` or `Routes` component, mapping specific URL paths (e.g., "/about") to your React components. Replace standard `<a>` tags with the `<Link>` or `<NavLink>` components to enable client-side navigation. This ensures that only the necessary components re-render when the URL changes, maintaining a lightning-fast SPA experience without full browser refreshes. Verify your setup by navigating between pages and ensuring the browser\'s back and forward buttons function as expected.',
                            whatToSearch: 'React Router installation and browser router setup',
                            resources: [
                                { title: 'React Router Tutorial', url: 'https://reactrouter.com/en/main/start/tutorial' },
                                { title: 'Web Projects vs SPAs', url: 'https://developer.mozilla.org/en-US/docs/Glossary/SPA' }
                            ],
                        },
                        {
                            title: 'Implement dynamic segments and access URL data',
                            description: 'Learn to create "Dynamic Routes" by using the colon syntax in your paths (e.g., `/user/:id`). This allows a single template component to handle thousands of unique URLs based on variable data. Within the target component, use the `useParams` hook to extract these segments and use them for data fetching or UI customization. Additionally, study "Query Parameters" (e.g., `?search=react`) and how to access them using the `useSearchParams` hook. Practice building a product list where clicking an item navigates to a detail page that identifies the product solely based on the ID found in the URL. This pattern is essential for creating bookmarkable, shareable pages for specific pieces of content.',
                            whatToSearch: 'React Router dynamic segments and useParams hook',
                            resources: [
                                { title: 'useParams', url: 'https://reactrouter.com/en/main/hooks/use-params' },
                                { title: 'useSearchParams', url: 'https://reactrouter.com/en/main/hooks/use-search-params' }
                            ],
                        },
                        {
                            title: 'Master Programmatic Navigation and Redirects',
                            description: 'Understand how to navigate the user through code rather than just through clickable links. Learn to use the `useNavigate` hook to trigger transitions inside event handlers, such as after a form submission or a timed event. Practice implementing "Redirects" to handle cases where a user lands on an old URL or a path that no longer exists. Furthermore, learn how to pass "state" through a navigation event using the `Maps` function, allowing you to send temporary data to the next page without it appearing in the URL. This step is critical for building sophisticated user flows like checkout processes, multi-stage registrations, and secure login redirections.',
                            whatToSearch: 'React Router useNavigate hook and passing state',
                            resources: [
                                { title: 'useNavigate', url: 'https://reactrouter.com/en/main/hooks/use-navigate' },
                                { title: 'Navigate Component', url: 'https://reactrouter.com/en/main/components/navigate' }
                            ],
                        },
                    ],
                    preparationSlug: 'react/routing',
                    resources: [{ title: 'React Router Tutorial', url: 'https://reactrouter.com/en/main/start/tutorial', type: 'documentation' }],
                    subtopics: [
                        {
                            title: 'Using Routes and Route components',
                            description: 'Routes are the instructions that tell your application which part of the code to show based on the current web address. In this section, you will learn how to set up a central configuration that maps specific text paths to your custom components. You will study how the library listens to changes in the browser address bar and automatically replaces the visible content without requesting a new page from a server. This process is the core of what makes an application a Single Page Application, providing a fast and fluid experience for the user. You will explore how to organize these paths so that the home page, about page, and contact page each have their own unique and bookmarkable URL, allowing the browser back and forward buttons to function exactly as a person expects them to.',
                            whatToSearch: 'Defining route objects in React Router',
                            resources: [{ title: 'Router Setup', url: 'https://reactrouter.com/en/main/router/create-browser-router', type: 'documentation' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'intermediate',
                            numberOfHours: 2,
                            tags: ['Setting up application routes']
                        },
                        {
                            title: 'Using Link and NavLink for navigation',
                            description: 'Link and NavLink are the specialized components used to move between different sections of your application without causing the browser to reload. In this subtopic, you will learn how these components intercept clicks and update the browser history manually. You will study the specific advantages of using NavLink, which can automatically detect when its destination matches the current URL and apply a specific class to the element, making it easy to highlight the active page in a menu. The content explains how to structure your navigation bars to be accessible and efficient, ensuring that the transition between different views is instantaneous. Mastering these components is essential for building a professional interface where the navigation feels seamless and integrated into the overall design of the application.',
                            whatToSearch: 'React Router Link vs NavLink differences',
                            resources: [{ title: 'Link Component', url: 'https://reactrouter.com/en/main/components/link', type: 'documentation' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'intermediate',
                            numberOfHours: 1.5,
                            tags: ['Navigating without page reloads']
                        },
                        {
                            title: 'Using useParams for Dynamic URLs',
                            description: 'The useParams hook is a tool that allows your components to read information directly from the current web address. In this section, you will learn how to capture variable pieces of a URL, such as a user identification number or a specific article name, and use that information inside your component logic. You will study how to define these variable sections in your route configuration and how the hook returns an object containing all the active parameters. This enables you to build single components that can display thousands of different items by simply looking at the URL to know which specific piece of data to show. This skill is critical for building search results, user profiles, and any system where content is generated based on a unique identifier found in the navigation bar of the browser.',
                            whatToSearch: 'Extracting URL parameters with useParams',
                            resources: [{ title: 'URL Params', url: 'https://reactrouter.com/en/main/hooks/use-params', type: 'documentation' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'intermediate',
                            numberOfHours: 1.5,
                            tags: ['Handling dynamic URL parameters']
                        }
                    ]
                },
                {
                    title: 'Securing Pages with Protected Routes',
                    goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                    difficulty: 'intermediate',
                    numberOfHours: 3,
                    tags: ['Restricting access with auth guards', 'Building shared layouts with nested routes', 'Handling missing pages with catch-all routes'],
                    preparationIntro: {
                        intro: 'Protected routes show content only when the user is logged in; otherwise redirect to login.',
                        points: [
                            'Check auth state; if not logged in, Navigate to /login.',
                            'Layout routes: header or sidebar stays; Outlet shows child routes.',
                            'Catch-all route (*) for 404 pages.',
                        ],
                    },
                    preparationSteps: [
                        {
                            title: 'Create a component to restrict access to specific pages',
                            description: 'Develop a specialized component, often called an "Auth Guard," that acts as a gatekeeper for your private views. This component evaluates a condition—such as a boolean `isLoggedIn` flag or a token in localStorage—to decide what to render. If the user is authenticated, use the `children` prop or an `Outlet` to show the requested content. If they are not, utilize the `<Navigate />` component with the `replace` attribute to automatically redirect them to a login page. Practice "persisting" this state so that a page refresh doesn’t accidentally log the user out. This ensures that sensitive areas like user dashboards or settings remain secure and only accessible to authorized individuals.',
                            whatToSearch: 'React Router private route and authentication pattern 2026',
                            resources: [
                                { title: 'Protected Routes', url: 'https://www.robinwieruch.de/react-router-private-routes/' },
                                { title: 'Navigate Component', url: 'https://reactrouter.com/en/main/components/navigate' }
                            ],
                        },
                        {
                            title: 'Implement shared layouts for nested content',
                            description: 'Define a parent route to serve as a "Layout Component" containing persistent visual elements like sidebars, navigation bars, or footers. Inside this component, place the `<Outlet />` placeholder from React Router to specify exactly where child route components should be injected. In your router configuration, nest your sub-pages as `children` of this layout route. This architectural pattern prevents unnecessary re-mounting of the shared UI elements when moving between sub-pages, which significantly improves performance and maintains a smooth user experience. Practice creating a "Dashboard Layout" where the sidebar remains static while the central content area switches between "Profile," "Messages," and "Settings" views.',
                            whatToSearch: 'React Router nested routes and Outlet component',
                            resources: [
                                { title: 'Layout Routes', url: 'https://reactrouter.com/en/main/route/route#layout-routes' },
                                { title: 'Outlet Reference', url: 'https://reactrouter.com/en/main/components/outlet' }
                            ],
                        },
                        {
                            title: 'Handle missing pages with Catch-all Routes',
                            description: 'Improve the professionalism of your application by handling invalid URLs gracefully. Learn to define a "Catch-all" route using the asterisk wildcard (`path="*"`) at the very end of your route configuration. This route acts as a fallback that triggers only when no other defined paths match the current URL. Create a dedicated "404 Not Found" component that provides helpful feedback and a clear link back to the home page or a search bar. This prevents the user from being stuck on a blank screen and ensures that your application provides a consistent, guided experience regardless of user entry errors or broken external links.',
                            whatToSearch: 'React Router 404 page catch all route asterisk',
                            resources: [
                                { title: 'Handling 404s', url: 'https://ui.dev/react-router-v6-404-page' }
                            ],
                        },
                    ],
                    resources: [{ title: 'Protected Routes', url: 'https://www.robinwieruch.de/react-router-private-routes/', type: 'article' }],
                    subtopics: [
                        {
                            title: 'Building Authentication Guards',
                            description: 'An authentication guard is a logic-based barrier that prevents unauthorized users from accessing specific parts of your application. In this section, you will learn how to build a wrapper component that evaluates a condition, such as whether a security token exists in the browser storage. You will study how to use the navigation features of the library to send users back to a login screen if they do not meet the requirements. This content covers how to preserve the intended destination of the user so they can be sent back to the correct page after a successful login. Understanding this pattern is a requirement for building any application that has user accounts, ensuring that sensitive data is only revealed to the correct people and providing a secure foundation for the entire software product.',
                            whatToSearch: 'Creating protected routes for authenticated users',
                            resources: [{ title: 'Auth Pattern', url: 'https://ui.dev/react-router-protected-routes-authentication', type: 'article' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'intermediate',
                            numberOfHours: 1,
                            tags: ['Restricting access with auth guards']
                        },
                        {
                            title: 'Using Layout Routes and Outlet',
                            description: 'Layout routes are used to define parts of the user interface that remain static across multiple different web addresses. In this subtopic, you will learn how to use the placeholder component known as an Outlet to define exactly where changing content should appear within a consistent frame. You will study how to nest your route definitions so that children inherit the visual structure of their parents. This approach prevents code duplication, as you only need to write the header or footer code once instead of repeating it for every single page. The content explains how to manage complex layouts with multiple levels of nesting, which is essential for building professional dashboards and applications where the user stays within a familiar environment while interacting with many different tools and information sets.',
                            whatToSearch: 'Nesting routes and using the Outlet placeholder',
                            resources: [{ title: 'Layout Routes', url: 'https://reactrouter.com/en/main/route/route#layout-routes', type: 'documentation' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'intermediate',
                            numberOfHours: 1,
                            tags: ['Building shared layouts with nested routes']
                        },
                        {
                            title: 'Handling 404 pages using * routes',
                            description: 'Handling missing pages is an important part of making an application feel complete and professional. In this section, you will learn how to create a "catch-all" route using a special symbol that matches any URL that has not been specifically defined in your configuration. You will study how to design a helpful fallback component that informs the user that the page they were looking for does not exist and provides links to help them get back to the main parts of the site. This content covers the technical placement of this route at the end of your list to ensure it only activates when all other matches have failed. Mastering this subtopic ensures that your application never shows a blank screen to the user, even if they make a mistake while typing an address or click on an outdated link from another source.',
                            whatToSearch: 'Handling undefined routes and 404 pages',
                            resources: [{ title: '404 Page', url: 'https://ui.dev/react-router-v6-404-page', type: 'article' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'intermediate',
                            numberOfHours: 1,
                            tags: ['Handling missing pages with catch-all routes']
                        }
                    ]
                }
            ]
        },
        {
            section: 5,
            title: 'Hooks Deep Dive',
            description: 'Mastering core React hooks',
            topics: [
                {
                    title: 'Advanced logic with complex State hooks',
                    goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                    difficulty: 'intermediate',
                    numberOfHours: 4,
                    tags: ['Managing complex state with useReducer', 'Sharing data with useContext', 'Accessing elements with useRef'],
                    preparationIntro: {
                        intro: 'useReducer handles complex state with actions; useContext shares data without prop drilling; useRef holds values or DOM refs without re-renders.',
                        points: [
                            'useReducer: send actions; reducer returns new state—good for many update types.',
                            'useContext: Provider wraps the tree; children read with useContext.',
                            'useRef: store DOM ref or value that should not trigger re-render.',
                        ],
                    },
                    preparationSteps: [
                        {
                            title: 'Read the documentation for useReducer and useContext hooks',
                            description: 'Access the official React documentation to understand how to manage complicated data structures and how to share that data across many different parts of your application. You will learn the "Reducer" pattern: a deterministic way to update state by dispatching "actions" to a central function. This is vital when your next state depends on the previous one (like a shopping cart or a complex form). Additionally, study the Context API to solve the "prop drilling" problem. Learn how a `Provider` broadcasts data to a whole branch of components, allowing any child to "consume" that data directly via the `useContext` hook. Practice building a themed application where the "Dark Mode" setting is available to every component without being passed manually through every layer.',
                            whatToSearch: 'React.dev documentation useReducer and useContext',
                            resources: [
                                { title: 'Extracting State Logic into a Reducer', url: 'https://react.dev/learn/extracting-state-logic-into-a-reducer' },
                                { title: 'Passing Data Deeply with Context', url: 'https://react.dev/learn/passing-data-deeply-with-context' }
                            ],
                        },
                        {
                            title: 'Practice using references to interact with page elements',
                            description: 'Learn how to use the `useRef` hook to create a "portal" to physical DOM elements or to store mutable values that persist for the lifetime of the component. Unlike `useState`, updating a `ref` does NOT trigger a re-render. Practice using `ref.current` to perform imperative actions like focusing a text input, scrolling a container, or integrating with third-party libraries (like D3 or Google Maps) that require direct DOM access. Additionally, explore using `useRef` as an instance variable to store values like timers (setInterval IDs) or previous prop values that you need to track without refreshing the UI. This ensures your components stay performant by avoiding unnecessary render cycles for data that doesn\'t affect the visual output.',
                            whatToSearch: 'React.dev useRef reference and DOM manipulation',
                            resources: [
                                { title: 'Referencing Values with Refs', url: 'https://react.dev/learn/referencing-values-with-refs' },
                                { title: 'Manipulating the DOM with Refs', url: 'https://react.dev/learn/manipulating-the-dom-with-refs' }
                            ],
                        },
                        {
                            title: 'Master Scaling State with the Reducer + Context Pattern',
                            description: 'Move beyond simple state management by combining `useReducer` and `useContext` to create a robust, global state architecture. Practice creating a "State Provider" component that holds a reducer and provides both the current "state" and the "dispatch" function through context. This pattern allows any component in your app to not only read global data but also trigger updates by dispatching actions. This is a critical skill for building large-scale features on platforms like coders.sh, such as an authentication system or a global notification handler. Understand how to split your context into "State" and "Dispatch" providers to optimize performance and prevent unnecessary re-renders in components that only need to trigger actions.',
                            whatToSearch: 'React scaling up with reducer and context pattern',
                            resources: [
                                { title: 'Scaling Up with Reducer and Context', url: 'https://react.dev/learn/scaling-up-with-reducer-and-context' }
                            ],
                        },
                    ],
                    preparationSlug: 'react/hooks',
                    resources: [{ title: 'Built-in Hooks', url: 'https://react.dev/reference/react', type: 'documentation' }],
                    subtopics: [
                        {
                            title: 'Using useReducer for complex logic',
                            description: 'The useReducer hook is a more advanced way to manage component information, especially when that information involves multiple related pieces of data or complex rules for how it should change. In this section, you will learn how to define a function that acts as a central decision-maker for all data updates. You will study how to send specific instructions, called actions, to this function to tell it exactly what happened, such as a user clicking a delete button or finishing a form. The content explains how the function takes the current information and the instruction to return a completely new version of the data. This approach makes your code much more predictable and easier to test because all the logic for changing data is kept in one place rather than being scattered across different event handlers throughout your component. Mastering this tool is essential for building large features like shopping carts or complex filters where many different actions can affect the same piece of information.',
                            whatToSearch: 'React.dev useReducer hook guide',
                            resources: [{ title: 'useReducer', url: 'https://react.dev/reference/react/useReducer', type: 'documentation' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'intermediate',
                            numberOfHours: 1.5,
                            tags: ['Managing complex state with useReducer']
                        },
                        {
                            title: 'Using useContext to share global data',
                            description: 'The useContext hook is designed to solve the problem of moving information to deeply nested components without having to manually pass that data through every intermediate level. In this subtopic, you will learn how to create a context object that acts as a broadcast system for your data. You will study how to use a provider component to wrap around a section of your application, making the data available to any component inside that wrapper, regardless of how deep it is in the tree. The content covers common use cases like sharing a user’s login information, the current language setting, or a visual theme like dark mode. Understanding this tool is vital for maintaining a clean code structure because it removes the need for repetitive data passing and ensures that every part of your application can access the same global information easily and reliably, making the entire system much more modular and easier to update in the future.',
                            whatToSearch: 'React.dev useContext hook and context API',
                            resources: [{ title: 'useContext', url: 'https://react.dev/reference/react/useContext', type: 'documentation' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'intermediate',
                            numberOfHours: 1.5,
                            tags: ['Sharing data with useContext']
                        },
                        {
                            title: 'Using useRef to access DOM elements',
                            description: 'The useRef hook provides a way to interact directly with the elements on a web page or to store information that should not trigger the component to run again when it changes. In this section, you will learn how to initialize a reference and attach it to an element like a text box or a button using a special attribute. You will study how to use the current property of that reference to call browser functions directly, such as selecting text or measuring the size of an element. The content also explains how to use references as a private storage area for your component to keep track of information like timers or previous data values without causing the user interface to re-render. Mastering this hook is necessary for handling tasks that the standard data-driven approach cannot do alone, giving you the ability to integrate with other browser tools and ensure that your application remains highly performant by avoiding unnecessary updates to the screen.',
                            whatToSearch: 'React.dev useRef for DOM access and stable values',
                            resources: [{ title: 'useRef', url: 'https://react.dev/reference/react/useRef', type: 'documentation' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'intermediate',
                            numberOfHours: 1,
                            tags: ['Accessing elements with useRef']
                        }
                    ]
                },
                {
                    title: 'Improving Speed with Performance Hooks',
                    goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                    difficulty: 'intermediate',
                    numberOfHours: 4,
                    tags: ['Caching calculations with useMemo', 'Stable function references with useCallback', 'Building reusable custom hooks'],
                    preparationIntro: {
                        intro: 'useMemo caches expensive calculations; useCallback keeps function references stable. Custom hooks reuse logic across components.',
                        points: [
                            'useMemo: only recompute when dependencies change.',
                            'useCallback: stable function for React.memo children.',
                            'Custom hooks: functions that call other hooks; name them useSomething.',
                        ],
                    },
                    preparationSteps: [
                        {
                            title: 'Read the documentation for performance hooks',
                            description: 'Access the React documentation to learn about tools that help your application run faster by skipping unnecessary work. You will study the "useMemo" hook, which caches the result of an expensive calculation to avoid re-computing it on every render, and the "useCallback" hook, which maintains a stable function reference between renders. Understand the concept of "Referential Equality": how React determines if props have changed by comparing memory addresses. This is vital when passing functions or objects to children optimized with "React.memo." Practice identifying performance bottlenecks using the React DevTools Profiler. Remember to apply these optimizations only when a measurable slowdown exists, as over-using them adds unnecessary complexity and memory overhead to your application.',
                            whatToSearch: 'React.dev documentation useMemo and useCallback performance',
                            resources: [
                                { title: 'useMemo Reference', url: 'https://react.dev/reference/react/useMemo' },
                                { title: 'useCallback Reference', url: 'https://react.dev/reference/react/useCallback' },
                                { title: 'React Memo', url: 'https://react.dev/reference/react/memo' }
                            ],
                        },
                        {
                            title: 'Learn to build your own custom hooks',
                            description: 'Understand how to extract component logic into reusable, standalone functions to improve code readability and maintainability. You must follow the "Rules of Hooks": naming your function starting with "use" and only calling other hooks at the top level. Practice identifying repetitive patterns—such as fetching data from a specific API, handling form inputs, or tracking window dimensions—and move that logic into a custom hook. Within this function, utilize built-in hooks like "useState" or "useEffect" and return only the data or functions the component needs. Verify that your custom hook can be shared across multiple components, ensuring that a single bug fix in the hook propagates throughout your entire application instantly.',
                            whatToSearch: 'React.dev guide for building custom hooks logic reuse',
                            resources: [
                                { title: 'Reusing Logic with Custom Hooks', url: 'https://react.dev/learn/reusing-logic-with-custom-hooks' },
                                { title: 'Rules of Hooks', url: 'https://react.dev/reference/rules/rules-of-hooks' }
                            ],
                        },
                        {
                            title: 'Master Custom Hook Patterns for State and Effects',
                            description: 'Deepen your architectural skills by building advanced custom hooks that manage complex state or side effects. Practice creating a "useLocalStorage" hook that syncs a piece of state with the browser\'s storage, or a "useFetch" hook that handles loading, error, and data states for any URL. Learn how to pass arguments into your hooks to make them flexible and how to return objects or arrays depending on the use case. This pattern is the gold standard for modern React development because it separates "How it works" (the hook) from "What it looks like" (the component). This separation is critical for building a scalable platform like coders.sh, where utility logic must be robust and easily testable outside of the UI.',
                            whatToSearch: 'Advanced React custom hook patterns 2026',
                            resources: [
                                { title: 'Collection of Custom Hooks', url: 'https://usehooks.com/' },
                                { title: 'Testing Custom Hooks', url: 'https://react-hooks-testing-library.com/usage/basic-hooks' }
                            ],
                        },
                    ],
                    resources: [{ title: 'Performance Hooks', url: 'https://react.dev/reference/react/useMemo', type: 'documentation' }],
                    subtopics: [
                        {
                            title: 'Using useMemo for heavy calculations',
                            description: 'The useMemo hook is a tool used to remember the result of a specific calculation so that the computer does not have to do the work again unless it is absolutely necessary. In this section, you will learn how to wrap a piece of logic that takes a long time to finish, such as sorting a very large list or performing complex math. You will study how to provide a list of dependencies that tells the system when the calculation needs to be refreshed. The content explains that if the dependencies have not changed since the last time the component ran, the system will simply return the previously saved result. Understanding this tool is essential for building high-performance applications that remain smooth and responsive even when they are processing large amounts of data, as it prevents the user interface from stuttering by eliminating repetitive and redundant tasks that the computer has already completed.',
                            whatToSearch: 'React.dev useMemo reference and use cases',
                            resources: [{ title: 'useMemo', url: 'https://react.dev/reference/react/useMemo', type: 'documentation' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'intermediate',
                            numberOfHours: 1.5,
                            tags: ['Caching calculations with useMemo']
                        },
                        {
                            title: 'Using useCallback for stable functions',
                            description: 'The useCallback hook is used to ensure that a function reference stays the same across multiple renders of a component. In this subtopic, you will learn that every time a standard component runs, all the functions defined inside it are recreated as brand new objects. While this is usually fine, it can cause problems when you pass those functions down to child components that are optimized to only update when their properties change. You will explore how to wrap your functions in this hook so that they are only recreated when specific data changes. This content covers the technical relationship between this hook and other optimization tools, helping you build a more efficient component tree where changes in one area do not cause an unnecessary chain reaction of updates throughout the rest of the application. Mastering this skill is a key step in moving from building simple websites to creating professional-grade software that handles complex user interactions with minimal effort.',
                            whatToSearch: 'React.dev useCallback hook and stable references',
                            resources: [{ title: 'useCallback', url: 'https://react.dev/reference/react/useCallback', type: 'documentation' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'intermediate',
                            numberOfHours: 1,
                            tags: ['Stable function references with useCallback']
                        },
                        {
                            title: 'Creating your own Custom Hooks',
                            description: 'Custom hooks are a powerful feature that allows you to extract component logic into reusable functions, making your code cleaner and easier to maintain. In this section, you will learn how to identify patterns in your code that appear in multiple places and how to move them into a separate function that starts with the word "use." You will study how these custom functions can call other hooks to manage state or handle side effects, effectively acting as a specialized tool for your specific application needs. The content explains how this approach allows you to share complex behaviors—like managing a timer, fetching data from a specific API, or tracking user permissions—across many different components without duplicating the code. Understanding how to build custom hooks is vital for professional development because it encourages modular design and helps you build a library of internal tools that make adding new features to your application much faster and less prone to errors.',
                            whatToSearch: 'React.dev guide on reusing logic with custom hooks',
                            resources: [{ title: 'Custom Hooks', url: 'https://react.dev/learn/reusing-logic-with-custom-hooks', type: 'documentation' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'intermediate',
                            numberOfHours: 1.5,
                            tags: ['Building reusable custom hooks']
                        }
                    ]
                }
            ]
        },
        {
            section: 6,
            title: 'State Management',
            description: 'Handling global application state',
            topics: [
                {
                    title: 'Managing Global Data using Context API',
                    goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                    difficulty: 'intermediate',
                    numberOfHours: 4,
                    tags: ['Sharing data with Context API', 'Managing logic with useReducer', 'Optimizing global state renders'],
                    preparationIntro: {
                        intro: 'Context shares data with many components without prop drilling. Combine with useReducer for small global state.',
                        points: [
                            'createContext, Provider, useContext to read.',
                            'Value changes re-render all consumers—split contexts or use a library for big apps.',
                        ],
                    },
                    preparationSteps: [
                        {
                            title: 'Read the documentation for passing data deeply with context',
                            description: 'Access the official React documentation to learn how to move information across your entire application without passing it through every single component level. You will learn the three-step process: creating a context with `createContext`, wrapping the component tree with a `Provider`, and consuming the value with the `useContext` hook. Understand the "Prop Drilling" problem and how context provides a "teleportation" mechanism for data. Practice creating a global theme or user authentication context to see how data becomes available to any component regardless of its depth in the hierarchy. You must understand that context is designed for data that is "global" or used by many components, such as a localized language or a logged-in user.',
                            whatToSearch: 'React.dev documentation for passing data deeply with context',
                            resources: [
                                { title: 'Passing Data Deeply', url: 'https://react.dev/learn/passing-data-deeply-with-context' },
                                { title: 'Context API Reference', url: 'https://react.dev/reference/react/useContext' }
                            ],
                        },
                        {
                            title: 'Learn to optimize how components react to context changes',
                            description: 'Understand that a single change to a context value triggers a re-render in every component that consumes that context. You will learn techniques to prevent "unnecessary re-renders" by splitting your data into smaller, specialized contexts—such as separate providers for "Theme," "User," and "Settings." Study the performance implications of passing new object references in the context `value` prop and learn how to stabilize these values using `useMemo`. Practice combining the context tool with a reducer function to manage complex global logic, like a shopping cart. This ensures your application stays performant even as the global state grows, preventing the UI from stuttering when data updates occur.',
                            whatToSearch: 'React context performance optimization and value stabilization',
                            resources: [
                                { title: 'Context + useReducer', url: 'https://react.dev/learn/scaling-up-with-reducer-and-context' },
                                { title: 'Preventing re-renders with Context', url: 'https://react.dev/reference/react/useContext#optimizing-re-renders-when-passing-objects-and-functions' }
                            ],
                        },
                        {
                            title: 'Encapsulate Logic with Custom Context Providers',
                            description: 'Learn the professional pattern of building "Custom Provider" components to keep your `App.jsx` clean. Instead of exposing raw state and setters, create a wrapper component that houses all the logic, state, and specialized functions related to that context. Practice exposing a custom hook (e.g., `useAuth` or `useCart`) that wraps `useContext` and provides a more intuitive interface for other developers. This step is critical for maintaining a scalable codebase, as it allows you to hide implementation details and ensure that state updates are only performed through the specific logic you define. This modularity is a core requirement for building robust features on any collaborative platform.',
                            whatToSearch: 'React custom context provider pattern and hooks',
                            resources: [
                                { title: 'How to use React Context effectively', url: 'https://kentcdodds.com/blog/how-to-use-react-context-effectively' }
                            ],
                        },
                    ],
                    preparationSlug: 'react/context',
                    resources: [{ title: 'Passing Data Deeply', url: 'https://react.dev/learn/passing-data-deeply-with-context', type: 'documentation' }],
                    subtopics: [
                        {
                            title: 'Combining Context and useReducer',
                            description: 'The combination of Context and the useReducer hook provides a robust way to manage global information without needing external libraries. In this section, you will learn how to create a central storage area for your data and a structured way to change it. You will study how to pass both the current information and the update function through a single provider so that any component in your app can check the data or request a change. The content explains how this pattern keeps your application logic organized and separated from the visual parts of your code. Mastering this technique allows you to build features like a site-wide notification system or a complex user profile manager that works reliably across every page of your website while keeping the code easy to read and maintain.',
                            whatToSearch: 'How to use React Context with useReducer for global state',
                            resources: [{ title: 'Context + useReducer', url: 'https://react.dev/learn/scaling-up-with-reducer-and-context', type: 'documentation' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'intermediate',
                            numberOfHours: 2,
                            tags: ['Managing logic with useReducer']
                        },
                        {
                            title: 'Optimizing Context for app performance',
                            description: 'When using global data, it is important to ensure that only the components that actually need the information are the ones that update when the data changes. In this subtopic, you will learn how to analyze your component tree to find unnecessary updates that might slow down the user experience. You will explore the technical method of splitting a large piece of information into several smaller contexts so that a change in the color theme does not cause the user’s login status to be checked again. The content covers how to use specific React tools to store references to data so they remain stable between renders. Understanding these optimizations is vital for building professional applications that feel smooth and efficient, especially when the application grows to include hundreds of different interactive elements.',
                            whatToSearch: 'React Context performance optimization and splitting',
                            resources: [{ title: 'Optimizing Context', url: 'https://github.com/facebook/react/issues/15156#issuecomment-474590693', type: 'article' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'intermediate',
                            numberOfHours: 2,
                            tags: ['Optimizing global state renders']
                        }
                    ]
                },
                {
                    "title": "State Management Libraries",
                    "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                    "difficulty": "intermediate",
                    "numberOfHours": 6,
                    "tags": ["Managing state with Zustand", "Atomic state with Jotai", "Redux Toolkit enterprise", "Legacy Recoil patterns", "Persisting data to local storage"],
                    "preparationIntro": {
                        "intro": "In 2026, modern React apps choose lightweight stores (Zustand/Jotai) for speed and simplicity, Redux Toolkit for large/enterprise teams, and avoid legacy options like Recoil. All support persistence and fine-grained updates to minimize re-renders.",
                        "points": [
                            "Zustand: minimal Flux store, no Provider needed, ~3KB.",
                            "Jotai: atomic model for granular reactivity, derived atoms, Suspense-friendly.",
                            "Redux Toolkit (RTK 2.x): predictable, scalable, with RTK Query for data fetching.",
                            "Recoil: archived/maintenance-only since 2025 — understand for legacy code, migrate to Jotai.",
                            "Persist state to localStorage for seamless refresh experience across libraries."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Set up and master a Zustand store with selectors and persistence",
                            "description": "Install Zustand (v5+). Create a store with create() including actions and persist middleware (localStorage/sessionStorage). Use shallow selectors (state => state.cart) to prevent over-re-renders. Practice combining multiple slices or devtools middleware. Verify persistence survives refresh and hydration works without UI flicker.",
                            "whatToSearch": "Zustand 5 persist middleware selectors best practices 2026",
                            "resources": [
                                { "title": "Zustand Documentation", "url": "https://docs.pmnd.rs/zustand/", "type": "documentation" },
                                { "title": "Zustand Persist Middleware", "url": "https://docs.pmnd.rs/zustand/integrations/persisting-store-data", "type": "documentation" }
                            ]
                        },
                        {
                            "title": "Implement atomic state with Jotai — atoms, derived, and async",
                            "description": "Install Jotai (v2.18+). Create primitive atoms, derived/computed atoms (e.g., totalPriceAtom from cartAtom), and async atoms with Suspense. Use useAtom() / useSetAtom(). Compare re-render behavior vs Zustand — Jotai excels when many independent pieces update frequently. Add jotai/utils for persistence if needed.",
                            "whatToSearch": "Jotai v2 derived atoms async Suspense integration tutorial 2026",
                            "resources": [
                                { "title": "Jotai Official Docs", "url": "https://jotai.org/", "type": "documentation" },
                                { "title": "Jotai Core Concepts", "url": "https://jotai.org/docs/core/atom", "type": "documentation" }
                            ]
                        },
                        {
                            "title": "Build a Redux Toolkit store with slices and RTK Query basics",
                            "description": "Install @reduxjs/toolkit (v2.11+) and react-redux. Use configureStore + createSlice for typed reducers/actions. Add extraReducers with builder callback pattern. Explore RTK Query (createApi) for cached queries/mutations — compare to TanStack Query. Connect with Provider and useSelector/useDispatch. Use Redux DevTools for time-travel debugging.",
                            "whatToSearch": "Redux Toolkit 2.11 createSlice RTK Query tutorial TypeScript 2026",
                            "resources": [
                                { "title": "Redux Toolkit Official", "url": "https://redux-toolkit.js.org/", "type": "documentation" },
                                { "title": "RTK Query Overview", "url": "https://redux-toolkit.js.org/rtk-query/overview", "type": "documentation" }
                            ]
                        },
                        {
                            "title": "Understand Recoil legacy patterns and migrate to Jotai/Zustand",
                            "description": "Review Recoil atoms/selectors/atomFamily (legacy code). Implement a simple example, then rewrite using Jotai atoms or Zustand store. Discuss why Recoil is archived (no React 18+ concurrent support, minimal 2025–2026 activity). Practice persistence with recoil-persist or equivalent in modern libs. Focus on transferable concepts: fine-grained subscriptions.",
                            "whatToSearch": "Recoil legacy to Jotai migration patterns 2026",
                            "resources": [
                                { "title": "Recoil (Archived)", "url": "https://recoiljs.org/", "type": "documentation" },
                                { "title": "Jotai vs Recoil Comparison", "url": "https://jotai.org/docs/comparison", "type": "documentation" }
                            ]
                        }
                    ],
                    "resources": [
                        { "title": "Zustand GitHub", "url": "https://github.com/pmndrs/zustand", "type": "documentation" },
                        { "title": "Jotai GitHub", "url": "https://github.com/pmndrs/jotai", "type": "documentation" },
                        { "title": "Redux Toolkit GitHub", "url": "https://github.com/reduxjs/redux-toolkit", "type": "documentation" }
                    ],
                    "subtopics": [
                        {
                            "title": "Zustand — Minimalist & Performant Global Store",
                            "description": "Zustand has become one of the most popular lightweight state management solutions in 2026 due to its extremely small bundle size (around 3KB gzipped), absence of required Provider wrappers, and intuitive hook-based API that feels natural to React developers. Unlike Context + useReducer, it lives completely outside the component tree, eliminating prop drilling concerns and reducing unnecessary re-renders through smart selector usage with shallow equality checks. Developers can define actions directly inside the store, making business logic clean and colocated. The built-in persist middleware handles localStorage/sessionStorage synchronization effortlessly, with options for partial persistence, custom storage adapters, and hydration callbacks to prevent UI flicker on page reload. Zustand excels in medium-to-large applications where you need global state for user preferences, shopping carts, modals, or feature flags without introducing heavy boilerplate. Its excellent TypeScript support, devtools integration, and middleware ecosystem (immer, devtools, persist) make it ideal for rapid development while scaling gracefully to complex features. In interviews, explaining why Zustand often outperforms Context for frequent updates is a strong signal of modern React architecture knowledge.",
                            "whatToSearch": "Building a simple store with Zustand in React 2026",
                            "resources": [{ "title": "Zustand Guide", "url": "https://docs.pmnd.rs/zustand/getting-started/introduction", "type": "documentation" }],
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 1.5,
                            "tags": ["Managing state with Zustand"]
                        },
                        {
                            "title": "Jotai — Atomic, Fine-Grained Reactivity",
                            "description": "Jotai represents the atomic state management paradigm that gained massive traction in 2025–2026, especially in performance-sensitive and highly interactive UIs like design tools, real-time editors, calculators, and dashboards with dozens of interdependent controls. Instead of one central store, Jotai lets you define tiny, independent units called 'atoms' — each acting as its own piece of state that components can subscribe to directly. When one atom updates, only components using that exact atom (or derived atoms depending on it) re-render, delivering exceptional fine-grained control and eliminating the over-rendering issues common in large Context trees. Derived/computed atoms automatically recompute when dependencies change, and async atoms integrate beautifully with Suspense for loading states. Jotai's ecosystem includes utilities for persistence, utils for optimistic updates, and strong React 19 compatibility (automatic memoization benefits). While slightly more verbose than Zustand for simple cases, it shines when you have many loosely coupled pieces of state that shouldn't trigger global updates. In professional settings, Jotai is frequently chosen for complex forms, drag-and-drop interfaces, or any UI where minimizing render cycles directly improves perceived performance and developer experience. Understanding atomic vs store-based trade-offs is now a common interview topic for senior React roles.",
                            "whatToSearch": "Introduction to atomic state management with Jotai 2026",
                            "resources": [{ "title": "Jotai", "url": "https://jotai.org/", "type": "documentation" }],
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 1.5,
                            "tags": ["Atomic state with Jotai"]
                        },
                        {
                            "title": "Redux Toolkit — Enterprise Predictability & RTK Query",
                            "description": "Redux Toolkit (RTK) remains the de-facto standard in 2026 for enterprise-scale React applications, large teams, regulated industries, and projects requiring strict predictability, auditability, and long-term maintainability. RTK eliminates classic Redux boilerplate through createSlice (colocating reducers, actions, and types), Immer (safe 'mutations'), and configureStore with sensible defaults. The builder callback pattern for extraReducers is now mandatory in RTK 2.x, improving TypeScript inference and async handling clarity. RTK Query stands out as a powerful built-in data-fetching layer that provides normalized caching, automatic background refetches, polling, optimistic updates, invalidation tags, and generated hooks — often replacing or complementing TanStack Query in Redux-heavy codebases. Redux DevTools enable time-travel debugging, action replay, and state inspection, which are invaluable for diagnosing complex bugs in production. While Zustand/Jotai win for speed and simplicity in smaller-to-medium apps, RTK's unidirectional data flow, middleware ecosystem, and ecosystem maturity make it preferred when multiple developers, strict patterns, or legacy migration are involved. In interviews, being able to compare RTK Query vs TanStack Query, explain normalization strategies, or discuss when to choose RTK over lighter alternatives demonstrates deep architectural understanding expected of senior and lead frontend engineers.",
                            "whatToSearch": "Redux Toolkit RTK Query enterprise patterns 2026",
                            "resources": [{ "title": "Redux Toolkit", "url": "https://redux-toolkit.js.org/", "type": "documentation" }],
                            "goals": ["frontend-interviews", "enterprise-jobs"],
                            "difficulty": "advanced",
                            "numberOfHours": 2,
                            "tags": ["Redux Toolkit enterprise"]
                        },
                        {
                            "title": "Persisting State & Legacy Recoil Migration",
                            "description": "State persistence ensures that critical user data — shopping carts, form drafts, theme preferences, authentication tokens, or filter settings — survives page refreshes, browser closes, or even device restarts when using localStorage or sessionStorage. Zustand provides the cleanest experience with its official persist middleware, offering options for partial persistence, custom storage engines, versioning, and hydration callbacks to gracefully handle schema migrations or loading states. Jotai achieves similar results through community utilities like jotai/utils or jotai-persist, while RTK can use redux-persist with custom transforms. Understanding hydration pitfalls (UI flicker, stale data) and solutions (loading spinners, optimistic defaults) is crucial for production apps. Recoil, once a promising atomic library from Meta, has been in archived/maintenance-only mode since early 2025 due to lack of concurrent mode support, poor React 19 compatibility, and minimal community activity. Many teams migrating from Recoil in 2026 choose Jotai for near-identical atom/selector patterns with better performance and active development, or Zustand for simpler global needs. Practicing a Recoil → Jotai rewrite helps internalize fine-grained subscription concepts while learning why legacy choices should be phased out. This topic bridges historical context with modern best practices, preparing you for codebases of any age and interview questions about migration strategies.",
                            "whatToSearch": "Persist Zustand Jotai state localStorage Recoil migration 2026",
                            "resources": [{ "title": "Persist State Examples", "url": "https://docs.pmnd.rs/zustand/integrations/persisting-store-data", "type": "documentation" }],
                            "goals": ["frontend-dev", "fullstack-dev", "frontend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 1,
                            "tags": ["Persisting data to local storage", "Legacy Recoil patterns"]
                        }
                    ]
                }
            ]
        },
        {
            section: 7,
            title: 'Modern Data Fetching',
            description: 'Efficient API integration',
            topics: [
                {
                    title: 'Connecting APIs using Fetch and Axios',
                    goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                    difficulty: 'intermediate',
                    numberOfHours: 4,
                    tags: ['Requesting data with Fetch and Axios', 'Managing async operations in useEffect', 'Cancelling requests with AbortController'],
                    preparationIntro: {
                        intro: 'Call fetch or Axios in useEffect and put the result in state. Handle loading, error, and success.',
                        points: [
                            'Loading: show spinner; error: show message; success: show data.',
                            'AbortController: cancel request when component unmounts.',
                        ],
                    },
                    preparationSteps: [
                        {
                            title: 'Execute a data request within the useEffect hook',
                            description: 'Start by defining an asynchronous function inside your effect hook that uses the fetch API or the Axios library to request information. You must implement a "Try-Catch-Finally" block to handle the request lifecycle gracefully. Within the "Try" block, store the successful response in a state variable. Use the "Catch" block to capture network errors or non-200 status codes, storing the error message for the UI. Crucially, manage a boolean "isLoading" state to provide visual feedback to the user. Practice using a "Cleanup Flag" (a boolean variable inside the effect) to prevent state updates on unmounted components—this is the manual way to handle race conditions before moving to more advanced cancellation tools.',
                            whatToSearch: 'React useEffect data fetching pattern with loading and error states',
                            resources: [
                                { title: 'Fetching Data with Effects', url: 'https://react.dev/learn/synchronizing-with-effects#fetching-data' },
                                { title: 'How to fetch data with React Hooks', url: 'https://www.robinwieruch.de/react-hooks-fetch-data/' }
                            ],
                        },
                        {
                            title: 'Implement a request cancellation strategy',
                            description: 'Learn how to terminate in-flight data requests when a component unmounts to prevent "Memory Leaks" and unnecessary bandwidth consumption. You will study the `AbortController` API: learn to create a controller instance, pass its `signal` to your fetch or Axios request, and call `.abort()` within the useEffect cleanup function. This ensures that if a user navigates away from a page quickly, the application stops waiting for a response that is no longer needed. Practice simulating slow network speeds in your browser DevTools to verify that "canceled" requests appear in the network tab when you switch views. This is a baseline requirement for building professional-grade, stable applications.',
                            whatToSearch: 'Using AbortController with fetch and Axios in React cleanup',
                            resources: [
                                { title: 'MDN AbortController', url: 'https://developer.mozilla.org/en-US/docs/Web/API/AbortController' },
                                { title: 'Axios Cancellation', url: 'https://axios-http.com/docs/cancellation' }
                            ],
                        },
                        {
                            title: 'Centralize API Logic with Axios Instances and Interceptors',
                            description: 'Move beyond basic fetching by creating a dedicated API service layer. Learn to create an "Axios Instance" with a pre-configured `baseURL` and default headers (like Content-Type). Study "Interceptors" to automatically handle repetitive tasks: use Request Interceptors to attach authentication tokens to every outgoing call, and Response Interceptors to globally handle 401 (Unauthorized) errors or to format nested data before it reaches your components. This architectural shift ensures your components only care about the data they need, while the "plumbing" of the API communication is managed in one single, maintainable file. This modularity is essential for building large, collaborative platforms.',
                            whatToSearch: 'Axios instances and interceptors best practices React',
                            resources: [
                                { title: 'Axios Instance Reference', url: 'https://axios-http.com/docs/instance' },
                                { title: 'Handling Global Errors with Axios Interceptors', url: 'https://blog.logrocket.com/using-axios-interceptors-for-refresh-token-with-jwt/' }
                            ],
                        },
                    ],
                    preparationSlug: 'react/api',
                    resources: [{ title: 'Fetching Data', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch', type: 'documentation' }],
                    subtopics: [
                        {
                            title: 'Using async/await for API calls',
                            description: 'The async and await keywords provide a structured way to handle operations that take time to complete, such as downloading information from a database. In this section, you will learn that because the useEffect hook cannot be an asynchronous function itself, you must define your data-fetching logic as a separate function inside the effect. You will study how to pause the execution of that internal function until the server sends a response, which makes your code look and behave more like standard sequential instructions. This subtopic covers how to convert the raw response into a format the program can read, such as a JavaScript object. Understanding this flow is essential for building modern websites that interact with external services, as it ensures your code remains readable and that you can easily manage the order in which data is processed and displayed to the user.',
                            whatToSearch: 'How to use async await inside React useEffect',
                            resources: [{ title: 'Async Effects', url: 'https://www.robinwieruch.de/react-hooks-fetch-data/', type: 'article' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'intermediate',
                            numberOfHours: 1.5,
                            tags: ['Managing async operations in useEffect']
                        },
                        {
                            title: 'Managing Loading and Error states',
                            description: 'When a website requests information from a server, there is always a period of time where the data has not arrived yet, and there is also a possibility that the request will fail entirely. In this subtopic, you will learn how to use multiple state variables to track these different situations. You will explore how to show a visual indicator, like a spinning icon or a "Please wait" message, while the information is being gathered. The content explains how to capture specific error details, such as a missing file or a network disconnection, and present a helpful message to the user so they know what happened. Mastering these states is vital for creating a professional and polished user interface where the user is never left wondering why the screen is blank or why an action did not work, ensuring they have a clear understanding of the application status at all times.',
                            whatToSearch: 'Best practices for React loading and error state UI',
                            resources: [{ title: 'Data Fetching Patterns', url: 'https://www.freecodecamp.org/news/fetch-data-react/', type: 'article' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'intermediate',
                            numberOfHours: 1.5,
                            tags: ['Requesting data with Fetch and Axios']
                        },
                        {
                            title: 'Using AbortController to cancel requests',
                            description: 'An AbortController is a standard browser tool used to communicate with an ongoing asynchronous task and tell it to stop immediately. In this section, you will learn how to integrate this tool into your component lifecycle to prevent "memory leaks," which happen when a component tries to perform an action after it has been removed from the screen. You will study how to link the controller to your data request so that the request understands it has a listener. The content covers the technical steps of using the cleanup function inside an effect to trigger the stop command. This knowledge is necessary for building high-quality software that manages computer memory efficiently and avoids the common bugs that occur when background tasks finish after the user has already navigated to a completely different part of the website, keeping the application performance optimized and predictable.',
                            whatToSearch: 'Preventing memory leaks with AbortController in React',
                            resources: [{ title: 'AbortController', url: 'https://developer.mozilla.org/en-US/docs/Web/API/AbortController', type: 'documentation' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'intermediate',
                            numberOfHours: 1,
                            tags: ['Cancelling requests with AbortController']
                        }
                    ]
                },
                {
                    title: 'Efficient fetching using TanStack Query',
                    goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                    difficulty: 'intermediate',
                    numberOfHours: 5,
                    tags: ['Automating data fetching with useQuery', 'Modifying data with useMutation', 'Managing cache and stale data'],
                    preparationIntro: {
                        intro: 'TanStack Query fetches, caches, and refetches. You get data, loading, and errors with less code.',
                        points: [
                            'useQuery: query key + fetch function; returns data, isLoading, isError.',
                            'useMutation: for create/update/delete; invalidate queries to refetch.',
                            'Handles caching, stale-while-revalidate, and race conditions.',
                        ],
                    },
                    preparationSteps: [
                        {
                            title: 'Install the library and set up the global client provider',
                            description: 'Begin by adding the `@tanstack/react-query` package to your project. You must create a new instance of the `QueryClient` and wrap your application in a `QueryClientProvider`. This setup manages "Server State"—data that lives outside your app—separately from local UI state. Practice using the `useQuery` hook by providing a unique "Query Key" (an array like `["users"]`) and an asynchronous fetching function. Observe how the hook provides a standardized object containing `data`, `isLoading`, `isError`, and `fetchStatus`. This eliminates the need for manual `useEffect` calls and boilerplate state variables, significantly reducing the surface area for bugs in your data-fetching logic.',
                            whatToSearch: 'TanStack Query v5 core concepts and basic setup',
                            resources: [
                                { title: 'TanStack Query Overview', url: 'https://tanstack.com/query/latest/docs/framework/react/overview' },
                                { title: 'Query Keys Explained', url: 'https://tanstack.com/query/latest/docs/framework/react/guides/query-keys' }
                            ],
                        },
                        {
                            title: 'Practice updating data and refreshing existing lists',
                            description: 'Learn to handle "Mutations"—actions that modify data on the server, such as POST, PUT, or DELETE requests. Use the `useMutation` hook to manage the lifecycle of these actions (onSuccess, onError, onSettled). A critical professional skill is "Query Invalidation": using `queryClient.invalidateQueries` to mark specific data as "stale" after a successful mutation. This triggers an automatic background refetch, ensuring the user sees the most up-to-date information without a manual page reload. Practice this flow by creating a "Delete User" button that, once clicked, automatically triggers a refresh of the entire user list, keeping the UI perfectly in sync with your database.',
                            whatToSearch: 'TanStack Query mutations and query invalidation patterns',
                            resources: [
                                { title: 'Mutations Guide', url: 'https://tanstack.com/query/latest/docs/framework/react/guides/mutations' },
                                { title: 'Invalidating Queries', url: 'https://tanstack.com/query/latest/docs/framework/react/guides/query-invalidation' }
                            ],
                        },
                        {
                            title: 'Master Caching, Stale Time, and DevTools',
                            description: 'Deepen your understanding of "Stale-While-Revalidate" by experimenting with `staleTime` and `gcTime` (Garbage Collection time). Learn how to keep data "fresh" for specific durations to prevent unnecessary network requests. Install and use the TanStack Query DevTools to visualize the state of your queries in real-time—watching them transition from "fetching" to "fresh" to "stale." Additionally, explore "Optimistic Updates," where you manually update the UI cache *before* the server confirms a change, making the app feel instantaneous. This advanced step is what separates a basic implementation from a high-performance, professional data architecture that minimizes server load and maximizes user perceived speed.',
                            whatToSearch: 'TanStack Query caching deep dive and optimistic updates',
                            resources: [
                                { title: 'Caching Explained', url: 'https://tanstack.com/query/latest/docs/framework/react/guides/caching' },
                                { title: 'Optimistic Updates', url: 'https://tanstack.com/query/latest/docs/framework/react/guides/optimistic-updates' }
                            ],
                        },
                    ],
                    resources: [{ title: 'TanStack Query', url: 'https://tanstack.com/query/latest', type: 'documentation' }],
                    subtopics: [
                        {
                            title: 'Using useQuery for automated fetching',
                            description: 'The useQuery hook transforms the way you handle data by automating the manual steps of requesting, storing, and updating information. In this section, you will learn how to define a unique key for your data and provide a function that performs the actual request. You will study how the hook manages the entire process for you, providing ready-made status updates that tell you if the data is currently loading or if a problem occurred. The content explains how the library stores the information in a temporary storage area called a cache, so that if the user visits the same page again, the data appears instantly. This approach significantly reduces the amount of code you need to write and ensures that your application follows professional standards for data management, leading to fewer bugs and a much better experience for the people using your website.',
                            whatToSearch: 'TanStack Query useQuery hook documentation and keys',
                            resources: [{ title: 'Query Basics', url: 'https://tanstack.com/query/latest/docs/framework/react/guides/queries', type: 'documentation' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'intermediate',
                            numberOfHours: 2,
                            tags: ['Automating data fetching with useQuery']
                        },
                        {
                            title: 'Using useMutation for updating data',
                            description: 'While useQuery is for reading information, useMutation is specifically designed for actions that change data, such as creating, updating, or deleting records on a server. In this subtopic, you will learn how to wrap your change-request functions in this specialized hook to track their progress and handle their results. You will explore the technical process of "invalidating" a query, which is a command that tells the library to throw away old cached data and download the fresh version immediately after a change is successful. This content covers how to show temporary "optimistic" updates to the user so the website feels even faster. Mastering mutations is essential for building interactive applications like social media platforms or task managers where users expect to see their actions reflected in the interface immediately without any delay or need for manual refreshing.',
                            whatToSearch: 'TanStack Query useMutation and optimistic updates',
                            resources: [{ title: 'Mutations', url: 'https://tanstack.com/query/latest/docs/framework/react/guides/mutations', type: 'documentation' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'intermediate',
                            numberOfHours: 1.5,
                            tags: ['Modifying data with useMutation']
                        },
                        {
                            title: 'Caching and Stale-While-Revalidate',
                            description: 'Caching is the process of storing previously downloaded information so it can be reused later without another request to the server. In this section, you will learn about the "Stale-While-Revalidate" strategy, where the library shows the user the old data immediately while it silently checks for updates in the background. You will study how to configure the timing for when data should be considered "old" and when the system should automatically try to get a fresh version. The content explains how this strategy makes your website feel much faster because the user rarely has to wait for a blank screen to fill with content. Understanding these technical settings is critical for building production-scale applications that are efficient and minimize the load on your servers, providing a seamless and high-performance experience for users regardless of their internet connection speed.',
                            whatToSearch: 'Understanding TanStack Query caching and staleTime',
                            resources: [{ title: 'Caching', url: 'https://tanstack.com/query/latest/docs/framework/react/guides/caching', type: 'documentation' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'intermediate',
                            numberOfHours: 1.5,
                            tags: ['Managing cache and stale data']
                        }
                    ]
                }
            ]
        },
        {
            section: 8,
            title: 'Styling in React',
            description: 'Best practices for 2025-2026',
            topics: [
                {
                    title: 'Styling using Scoped and Utility CSS',
                    goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                    difficulty: 'intermediate',
                    numberOfHours: 4,
                    tags: ['Using scoped styles with CSS Modules', 'Rapid styling with Tailwind utility classes', 'Component-level styles with CSS-in-JS'],
                    preparationIntro: {
                        intro: 'React does not dictate styling. Pick an approach that fits your project.',
                        points: [
                            'CSS Modules: scoped classes per file.',
                            'Tailwind: utility classes for rapid styling.',
                            'CSS-in-JS (e.g. Styled Components): CSS inside JavaScript.',
                        ],
                    },
                    preparationSteps: [
                        {
                            title: 'Master Scoped Styling with CSS Modules and Tailwind',
                            description: 'Begin by practicing "Scoped CSS" using the CSS Modules pattern. Create a file named `Component.module.css` and observe how React transforms your class names into unique identifiers to prevent global style leakage. Next, transition to "Utility-First" styling by configuring Tailwind CSS in your Vite project. Practice building complex layouts using only utility classes for spacing (margin/padding), typography, and flexbox/grid directly within your JSX. This method eliminates the need to maintain large, separate CSS files and speeds up the design process. Verify your progress by inspecting elements in the browser to see how "Scoped" classes differ from "Utility" classes and ensuring that styles from one component do not affect another.',
                            whatToSearch: 'Setup Tailwind CSS with Vite React and CSS Modules guide',
                            resources: [
                                { title: 'Adding Styles to React', url: 'https://react.dev/learn/adding-styles' },
                                { title: 'Tailwind CSS Installation', url: 'https://tailwindcss.com/docs/guides/vite#react' }
                            ],
                        },
                        {
                            title: 'Implement Dynamic Styling and Design Systems',
                            description: 'Explore how to change the appearance of your components dynamically based on their "State" or "Props." Practice using the `clsx` or `tailwind-merge` libraries to conditionally apply different CSS classes (e.g., changing a button color from blue to red when a "disabled" prop is true). Additionally, study the "CSS-in-JS" pattern using libraries like Styled Components or Emotion. Learn how to write actual CSS inside your JavaScript files and use template literals to inject dynamic variables directly into your styles. This approach is essential for building highly reusable design systems where the visual theme (like primary colors or border radii) can be managed globally but applied specifically to individual components.',
                            whatToSearch: 'React conditional classes with tailwind-merge and styled-components',
                            resources: [
                                { title: 'Styled Components Basics', url: 'https://styled-components.com/docs/basics' },
                                { title: 'Conditional Classes in React', url: 'https://www.freecodecamp.org/news/how-to-style-react-apps-with-tailwind-css/' }
                            ],
                        },
                    ],
                    preparationSlug: 'react/styling',
                    resources: [{ title: 'Styling React', url: 'https://react.dev/learn/adding-styles', type: 'documentation' }],
                    subtopics: [
                        {
                            title: 'Using CSS Modules for local styles',
                            description: 'CSS Modules are a technical solution for the problem where styles written for one part of a website accidentally interfere with another part. In this section, you will learn how to create local CSS files that are tied specifically to one component. You will study how the system automatically renames your classes into unique strings so that there are no name conflicts in the final website code. The content explains how to import these unique names as an object and apply them to your user interface elements. This approach is highly recommended for professional projects because it allows you to use simple, clear class names like "button" or "header" in every file without worrying about them breaking each other. Mastering this tool ensures your application’s visual design remains organized and easy to fix as you add more pages and features over time.',
                            whatToSearch: 'Official documentation for CSS Modules in React',
                            resources: [{ title: 'CSS Modules', url: 'https://github.com/css-modules/css-modules', type: 'documentation' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'intermediate',
                            numberOfHours: 1.5,
                            tags: ['Using scoped styles with CSS Modules']
                        },
                        {
                            title: 'Using Tailwind CSS for rapid design',
                            description: 'Tailwind is a tool that provides a large collection of pre-made instructions for how your elements should look, which you apply directly to your code. In this subtopic, you will learn how to use these short text labels to control everything from the size of a box to the color of the text and the space between items. You will study the advantage of this method, which is that you can build entire layouts very quickly without ever leaving your JavaScript file. The content covers how to customize these settings to match a specific brand design and how to use the built-in system for making your website look good on both phones and computers. Understanding this utility-based approach is vital for modern development because it speeds up the design process and ensures that all parts of your application follow the same spacing and color rules automatically.',
                            whatToSearch: 'Getting started with Tailwind CSS in React',
                            resources: [{ title: 'Tailwind with React', url: 'https://tailwindcss.com/docs/guides/create-react-app', type: 'documentation' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'intermediate',
                            numberOfHours: 1.5,
                            tags: ['Rapid styling with Tailwind utility classes']
                        },
                        {
                            title: 'Using Styled Components (CSS-in-JS)',
                            description: 'Styled Components is a tool that lets you write your visual styles directly inside your JavaScript functions using the same language you use for logic. In this section, you will learn how to create specialized versions of standard elements, like a button or a section, that come with their own built-in design rules. You will study how to change these designs dynamically by using the information already stored in your component state, such as changing a color when a user clicks a toggle. The content explains how this method keeps your logic and your design closely connected, making it easier to see how a component behaves and looks at the same time. Mastering this skill is important for building complex design systems where the visual appearance of a tool needs to change constantly based on the data it is currently processing or the actions a user is taking.',
                            whatToSearch: 'Styled Components documentation and basic usage',
                            resources: [{ title: 'Styled Components', url: 'https://styled-components.com/', type: 'documentation' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'intermediate',
                            numberOfHours: 1,
                            tags: ['Component-level styles with CSS-in-JS']
                        }
                    ]
                },
                {
                    title: 'Speeding up development with UI Libraries',
                    goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                    difficulty: 'intermediate',
                    numberOfHours: 3,
                    tags: ['Using professional component libraries', 'Implementing dark mode and theming'],
                    preparationIntro: {
                        intro: 'UI libraries provide ready-made components—buttons, inputs, modals—so you build screens faster.',
                        points: [
                            'MUI, Chakra UI: pre-built components with theming.',
                            'Often include dark mode and accessibility support.',
                        ],
                    },
                    preparationSteps: [
                        {
                            title: 'Integrate a UI Library and Compose Layouts',
                            description: 'Learn how to install and leverage professional component libraries like Material UI (MUI), Chakra UI, or Radix UI to accelerate development. You will learn the "Composition" pattern: importing pre-built, high-quality components such as Buttons, Modals, and Data Tables and arranging them to build complex layouts. Practice using the library’s built-in "Grid" and "Stack" systems to create responsive dashboards that adapt to different screen sizes. By using these tested components, you ensure a base level of visual consistency and performance, allowing you to focus your engineering efforts on the unique business logic of your project rather than basic CSS styling.',
                            whatToSearch: 'React UI libraries comparison and MUI vs Chakra UI setup',
                            resources: [
                                { title: 'Material UI (MUI)', url: 'https://mui.com/core/' },
                                { title: 'Chakra UI', url: 'https://chakra-ui.com/' },
                                { title: 'Radix UI (Unstyled)', url: 'https://www.radix-ui.com/' }
                            ],
                        },
                        {
                            title: 'Master Theming, Dark Mode, and Accessibility',
                            description: 'Explore the "Theme Provider" pattern to control the global design tokens of your application, such as primary colors, spacing, and typography. Learn how to use a central configuration object to toggle between Light and Dark modes seamlessly across all components. A critical professional focus in this step is "Accessibility (a11y)": study how these libraries handle keyboard navigation and ARIA labels out of the box. Practice overriding default styles to match a custom brand identity without breaking the underlying functionality. This ensures your application is not only visually stunning but also inclusive and compliant with modern web standards, which is vital for reaching a global audience.',
                            whatToSearch: 'React UI library theming and dark mode implementation',
                            resources: [
                                { title: 'MUI Customization', url: 'https://mui.com/material-ui/customization/theming/' },
                                { title: 'Chakra UI Color Mode', url: 'https://chakra-ui.com/docs/styled-system/color-mode' },
                                { title: 'Web Accessibility Basics', url: 'https://developer.mozilla.org/en-US/docs/Learn/Accessibility' }
                            ],
                        },
                    ],
                    resources: [{ title: 'Material UI', url: 'https://mui.com/core/', type: 'documentation' }],
                    subtopics: [
                        {
                            title: 'Using component libraries like MUI',
                            description: 'Component libraries are collections of professional, pre-made parts that you can drop into your application to build finished pages in a fraction of the time. In this subtopic, you will learn how to browse through a library to find the parts you need, such as navigation menus or data tables. You will study how to customize these parts using specific properties so they match your project’s requirements. The content covers the technical advantages of using these libraries, such as the fact that they are already built to work correctly for people using screen readers or navigating with a keyboard. Understanding how to work with these systems is a valuable professional skill because it allows you to build high-quality, accessible software very quickly, ensuring that you meet industry standards for both visual design and usability for all types of users.',
                            whatToSearch: 'How to use Material UI or Chakra UI in React',
                            resources: [{ title: 'Chakra UI', url: 'https://chakra-ui.com/', type: 'documentation' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'intermediate',
                            numberOfHours: 2,
                            tags: ['Using professional component libraries']
                        },
                        {
                            title: 'Building Dark Mode using themes',
                            description: 'Themes are a way to control the entire visual atmosphere of your website from one central place, allowing you to switch between different looks like light and dark mode. In this section, you will learn how to define a list of colors and styles that apply to every part of your application. You will study how to use state to track which mode the user prefers and how to automatically update every component on the screen when that preference changes. The content also covers how to save this choice so the website remembers the user’s favorite look the next time they visit. Mastering this subtopic is essential for building modern software that is comfortable to use in different lighting conditions, providing a personalized and professional experience that users expect from high-quality web applications today.',
                            whatToSearch: 'Implementing dark mode toggle in React with themes',
                            resources: [{ title: 'Dark Mode', url: 'https://tailwindcss.com/docs/dark-mode', type: 'documentation' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'intermediate',
                            numberOfHours: 1,
                            tags: ['Implementing dark mode and theming']
                        }
                    ]
                }
            ]
        },
        {
            section: 9,
            title: 'Performance & Optimization',
            description: 'Building fast applications',
            topics: [
                {
                    title: 'Optimizing Renders using React.memo',
                    goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                    difficulty: 'advanced',
                    numberOfHours: 4,
                    tags: ['Skipping re-renders with memoization', 'Analyzing performance with DevTools Profiler', 'Rendering long lists with virtualization'],
                    preparationIntro: {
                        intro: 'React.memo skips re-renders when props have not changed. Use it only where you see real slowdown.',
                        points: [
                            'Wrap slow children in React.memo; use React DevTools Profiler to find bottlenecks.',
                            'Virtualization (react-window): render only visible items for long lists.',
                        ],
                    },
                    preparationSteps: [
                        {
                            title: 'Read the documentation for the render and commit phases',
                            description: 'Access the React documentation to understand the technical lifecycle of a UI update. You must distinguish between the "Render Phase" (where React calls your functions and calculates the diff) and the "Commit Phase" (where React applies changes to the browser DOM). Study the `React.memo` Higher-Order Component to skip unnecessary re-renders of child components when their props remain referentially equal. Learn to use the React DevTools Profiler to capture performance traces; look for "flame charts" that highlight long-running tasks. This step teaches you "Evidence-Based Optimization," ensuring you only add complexity like memoization when the Profiler proves a bottleneck exists.',
                            whatToSearch: 'React.dev documentation for render and commit phases and profiling',
                            resources: [
                                { title: 'Render and Commit', url: 'https://react.dev/learn/render-and-commit' },
                                { title: 'React.memo Reference', url: 'https://react.dev/reference/react/memo' }
                            ],
                        },
                        {
                            title: 'Implement virtualization for displaying very large lists',
                            description: 'Learn to solve the "DOM Bloat" problem by rendering only the items currently within the user\'s viewport. Use libraries like `react-window` or `tanstack-virtual` to create a "Windowing" effect, where thousands of data rows exist in memory, but only 10-20 physical DOM nodes are created at a time. Practice calculating fixed or dynamic row heights and ensuring that your scroll containers maintain correct scrollbar behavior. This technique is critical for data-heavy platforms like coders.sh, preventing the browser’s layout engine from becoming overwhelmed by thousands of elements, which typically leads to stuttering animations and unresponsive inputs.',
                            whatToSearch: 'React list virtualization with react-window and performance benefits',
                            resources: [
                                { title: 'Virtualizing Large Lists', url: 'https://web.dev/virtualize-long-lists-react-window/' },
                                { title: 'TanStack Virtual', url: 'https://tanstack.com/virtual/latest' }
                            ],
                        },
                        {
                            title: 'Master Code Splitting with React.lazy and Suspense',
                            description: 'Understand that performance isn\'t just about rendering—it’s about the "Bundle Size" the user has to download. Practice using `React.lazy()` to dynamically import components and wrap them in `<Suspense />` to provide a fallback UI (like a skeleton screen) while the code loads. Focus on "Route-Based Splitting": ensuring that the code for the "Settings" page is only downloaded when the user actually navigates there. This significantly improves the "Time to Interactive" (TTI) for your application, especially for users on slower mobile networks, by delivering only the minimal code required for the current view.',
                            whatToSearch: 'React.lazy and Suspense for route based code splitting',
                            resources: [
                                { title: 'Code Splitting', url: 'https://react.dev/reference/react/lazy' },
                                { title: 'Suspense for Data Fetching', url: 'https://react.dev/reference/react/Suspense' }
                            ],
                        },
                    ],
                    preparationSlug: 'react/performance',
                    resources: [{ title: 'Optimizing Performance', url: 'https://react.dev/learn/render-and-commit', type: 'documentation' }],
                    subtopics: [
                        {
                            title: 'Preventing re-renders with Memoization',
                            description: 'Memoization is a technical strategy used to save computer resources by remembering the result of a component’s last execution. In this section, you will learn how to use the React.memo tool to protect expensive child components from running again when their parent updates with unrelated data. You will study the specific way the system compares the previous properties with the new ones to decide if a refresh is necessary. The content explains how to combine this tool with stable function references to ensure that the optimization is not accidentally broken by changing memory addresses. Mastering this subtopic allows you to build complex interfaces that remain fast even when the top-level parts of your application are constantly changing, ensuring that the computer only spends effort on the parts of the screen that actually need to be updated.',
                            whatToSearch: 'How to use React.memo and useMemo for performance',
                            resources: [{ title: 'React.memo', url: 'https://react.dev/reference/react/memo', type: 'documentation' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'advanced',
                            numberOfHours: 1.5,
                            tags: ['Skipping re-renders with memoization']
                        },
                        {
                            title: 'Debugging using React DevTools Profiler',
                            description: 'The Profiler is a diagnostic tool built into the browser extensions that allows you to measure exactly how your application is performing. In this subtopic, you will learn how to record the activity of your components as you interact with the website. You will explore how to read the visual reports that show which components ran, how long they took, and exactly what data caused them to update. The content covers how to identify "wasted" renders where a component did work but nothing changed on the screen. Understanding these reports is vital for professional development because it allows you to base your performance fixes on real evidence rather than guessing. This ensures that you spend your time fixing the specific areas that have the biggest impact on the user experience, leading to a much more efficient and polished final product.',
                            whatToSearch: 'Using the React DevTools Profiler to find performance bugs',
                            resources: [{ title: 'React Profiler', url: 'https://react.dev/reference/react/Profiler', type: 'documentation' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'advanced',
                            numberOfHours: 1,
                            tags: ['Analyzing performance with DevTools Profiler']
                        },
                        {
                            title: 'Using Virtualization for long lists',
                            description: 'Virtualization is a technique used to display massive amounts of data by only drawing the small portion of that data that fits inside the user’s view. In this section, you will learn how to use libraries like react-window to manage a "scrolling window" that reuses a small number of elements to represent thousands of data rows. You will study how this process drastically reduces the workload on the browser’s layout engine, preventing the website from becoming laggy or unresponsive. The content explains the technical requirements for setting item heights and managing scroll positions so the experience feels identical to a standard list for the user. Mastering virtualization is essential for building data-heavy applications like log viewers, social media feeds, or large spreadsheets where performance must remain consistent regardless of how much information is being processed by the system.',
                            whatToSearch: 'Implementing list virtualization in React applications',
                            resources: [{ title: 'React Window', url: 'https://github.com/bvaughn/react-window', type: 'documentation' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'advanced',
                            numberOfHours: 1.5,
                            tags: ['Rendering long lists with virtualization']
                        }
                    ]
                },
                {
                    title: 'Splitting Code using React.lazy and Suspense',
                    goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                    difficulty: 'advanced',
                    numberOfHours: 3,
                    tags: ['Lazy loading components with React.lazy', 'Handling loading states with Suspense', 'Debugging re-renders with specialized tools'],
                    preparationIntro: {
                        intro: 'React.lazy loads a component only when needed. Suspense shows a fallback while it loads.',
                        points: [
                            'Use for routes: each page loads when the user navigates there.',
                            'Smaller initial bundle; focus on large or rarely used parts.',
                        ],
                    },
                    preparationSteps: [
                        {
                            title: 'Implement lazy loading for large components and routes',
                            description: 'Learn how to reduce the initial download size of your application by breaking your "Main Bundle" into smaller, on-demand chunks. You will master the `React.lazy()` function to perform dynamic imports, ensuring that heavy components—like complex charts, editors, or entire pages—are only fetched when the user actually needs them. Wrap these asynchronous imports in the `<Suspense />` component to manage the "Loading State" gracefully; define a fallback UI, such as a skeleton screen or a spinner, to maintain a polished user experience during the transition. Focus on "Route-Based Splitting" within your router configuration to significantly lower the "First Contentful Paint" (FCP) for your visitors, making your site feel much faster on initial entry.',
                            whatToSearch: 'React.lazy and Suspense route based code splitting tutorial',
                            resources: [
                                { title: 'Code Splitting', url: 'https://react.dev/reference/react/lazy' },
                                { title: 'Suspense Reference', url: 'https://react.dev/reference/react/Suspense' }
                            ],
                        },
                        {
                            title: 'Master Intent-Based Prefetching and Transition Management',
                            description: 'Move beyond basic lazy loading by learning how to "Prefetch" code before the user even clicks a link. Practice using dynamic imports in tandem with event handlers (like `onMouseEnter`) to start downloading a page\'s code when the user hovers over a navigation button. This "Intent-Based" strategy eliminates the loading delay entirely, providing an instant transition. Additionally, study the `useTransition` hook to handle updates that might trigger a Suspense fallback; learn how to keep the current UI interactive and visible while the next screen prepares in the background. This architectural depth is essential for building fluid, high-end platforms where the user never feels like they are waiting for the machine to catch up.',
                            whatToSearch: 'React prefetching components on hover and useTransition with Suspense',
                            resources: [
                                { title: 'useTransition Hook', url: 'https://react.dev/reference/react/useTransition' },
                                { title: 'Prefetching in Single Page Apps', url: 'https://web.dev/proactive-prefetching/' }
                            ],
                        },
                    ],
                    resources: [{ title: 'Code Splitting', url: 'https://react.dev/reference/react/lazy', type: 'documentation' }],
                    subtopics: [
                        {
                            title: 'Using Lazy Loading for components',
                            description: 'Lazy loading is a method of delaying the download of specific code files until the moment they are required by the user. In this subtopic, you will learn how to use the dynamic import syntax within your components to create separate bundles of code. You will study how to use the Suspense component to provide a smooth transition for the user by showing a placeholder while the new part of the application is being retrieved from the server. The content covers how to identify which components are good candidates for this approach, such as large charts, complex editors, or hidden menus. Mastering this skill is critical for building large-scale applications that remain fast to load even as they grow to include thousands of lines of code, ensuring that the user only downloads the specific logic they need for their current task.',
                            whatToSearch: 'How to use React.lazy and Suspense for components',
                            resources: [{ title: 'Lazy Loading', url: 'https://react.dev/reference/react/lazy', type: 'documentation' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'advanced',
                            numberOfHours: 1,
                            tags: ['Lazy loading components with React.lazy']
                        },
                        {
                            title: 'Using Route-based splitting',
                            description: 'Route-based splitting is the most effective way to optimize the loading speed of a multi-page application by ensuring that each page has its own small code file. In this section, you will learn how to integrate lazy loading with your routing configuration so that navigating to a new URL triggers the download of only the components needed for that specific view. You will study how this prevents the user from having to download the entire application logic just to view a single landing page. The content explains how to manage the loading state so that the transition between pages feels intentional and fast. This knowledge is essential for professional web development because it directly improves the performance scores of your website and provides a better experience for users who may be on slower mobile internet connections where large file downloads are difficult.',
                            whatToSearch: 'Route based code splitting with React Router lazy',
                            resources: [{ title: 'Route-based Splitting', url: 'https://reactrouter.com/en/main/route/lazy', type: 'documentation' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'advanced',
                            numberOfHours: 1,
                            tags: ['Handling loading states with Suspense']
                        },
                        {
                            title: 'Using Why-Did-You-Render to find bugs',
                            description: 'Why-Did-You-Render is a specialized development tool that notifies you in the console whenever a component re-renders for a reason that could have been avoided. In this subtopic, you will learn how to install and configure this tool to watch your most complex components. You will study how to interpret the logs it produces, which explain if a component updated because of a truly new data value or because a function or object was recreated in memory without actually changing its content. This tool helps you find the specific lines of code that are accidentally breaking your performance optimizations. Mastering this debugging technique allows you to clean up your code efficiently, ensuring that your React.memo and other performance tools are actually working as intended and providing a real speed benefit to the final version of your software.',
                            whatToSearch: 'Debugging React re-renders with why-did-you-render',
                            resources: [{ title: 'why-did-you-render', url: 'https://github.com/welldone-software/why-did-you-render', type: 'documentation' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'advanced',
                            numberOfHours: 1,
                            tags: ['Debugging re-renders with specialized tools']
                        }
                    ]
                }
            ]
        },
        {
            section: 10,
            title: 'Advanced Hooks & Patterns',
            description: 'Reusable and robust architecture',
            topics: [
                {
                    title: 'Mastering Advanced Design Patterns',
                    goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                    difficulty: 'advanced',
                    numberOfHours: 4,
                    tags: ['Building compound component sets', 'Using the render props pattern', 'Applying higher-order components'],
                    preparationIntro: {
                        intro: 'Compound components work together and share state (e.g. Tabs, TabList, TabPanel). Render props and HOCs are older patterns; custom hooks often replace them.',
                        points: [
                            'Compound components: parent holds state, children compose flexibly.',
                            'Prefer custom hooks over render props and HOCs for new code.',
                        ],
                    },
                    preparationSteps: [
                        {
                            title: 'Build flexible Compound Component sets',
                            description: 'Learn the Compound Component pattern to create highly declarative and flexible UI components, such as Tabs, Accordions, or Select menus. You will learn to use a central Parent component to house internal state and a Context Provider to share that state with "implicitly connected" children. Practice structuring your components so that the end-user can determine the UI order (e.g., placing `Tab.List` above or below `Tab.Panels`) without manually wiring up props for each child. This pattern is a cornerstone of professional UI libraries because it provides a clean, HTML-like API while encapsulating complex state logic. Verify your implementation by ensuring that adding or removing a child component does not break the global coordination of the set.',
                            whatToSearch: 'React compound component pattern with context API tutorial',
                            resources: [
                                { title: 'Advanced React Patterns', url: 'https://patterns.dev/posts/compound-component-pattern/' },
                                { title: 'Compound Components with Hooks', url: 'https://kentcdodds.com/blog/compound-components-with-react-hooks' }
                            ],
                        },
                        {
                            title: 'Understand Render Props and Higher-Order Components (HOC)',
                            description: 'Explore the classic design patterns used for logic reuse before the introduction of Hooks. Study the "Render Props" pattern, where a component takes a function as a prop to decide what to render, effectively sharing stateful logic while delegating the UI to the consumer. Additionally, learn about "Higher-Order Components" (HOCs)—functions that take a component and return an enhanced version of it. While Hooks have largely replaced these patterns, mastering them is essential for integrating with older libraries or maintaining established enterprise codebases. Practice converting a simple HOC into a Custom Hook to understand the evolution of React architecture and why modern functional patterns are generally preferred for readability and testability.',
                            whatToSearch: 'React render props vs HOC vs hooks comparison',
                            resources: [
                                { title: 'Render Props', url: 'https://react.dev/reference/react/children#calling-a-render-prop-to-customize-rendering' },
                                { title: 'Higher-Order Components', url: 'https://legacy.reactjs.org/docs/higher-order-components.html' }
                            ],
                        },
                    ],
                    preparationSlug: 'react/patterns',
                    resources: [{ title: 'Advanced React', url: 'https://patterns.dev/posts/react-patterns/', type: 'article' }],
                    subtopics: [
                        {
                            title: 'Building Compound Components',
                            description: 'Compound components are a design pattern where multiple components work together to perform a single complex task while sharing a hidden state. In this section, you will learn how to use the Context API within a parent component to broadcast information to specific child components like menus, items, or panels. You will study how this pattern provides a cleaner way for other developers to use your code, as they only need to place the components in the correct hierarchy without managing the internal logic themselves. The content covers the technical steps for ensuring that the children are correctly registered with the parent. Mastering this subtopic allows you to build highly flexible user interface elements, such as multi-step forms or complex dropdown menus, that are easy to customize and maintain in large applications.',
                            whatToSearch: 'How to build compound components in React with context',
                            resources: [{ title: 'Compound Components', url: 'https://kentcdodds.com/blog/compound-components-with-react-hooks', type: 'article' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'advanced',
                            numberOfHours: 1.5,
                            tags: ['Building compound component sets']
                        },
                        {
                            title: 'Using the Render Props pattern',
                            description: 'The render props pattern is a technique for sharing code between components by passing a function as a property. In this subtopic, you will learn how a component can take a function that returns a user interface and provide that function with internal data. You will study how this allows the parent component to handle the logic while the child component decides exactly how that data should be drawn on the screen. The content explains that while this was the standard way to share logic before hooks were invented, it is still important to understand for working with older code or specific libraries. Understanding this pattern gives you a deeper perspective on how data and visual logic can be separated, helping you choose the most effective way to structure your application depending on the specific requirements of the project.',
                            whatToSearch: 'React.dev documentation for the render props pattern',
                            resources: [{ title: 'Render Props', url: 'https://react.dev/reference/react/children#calling-a-render-prop-to-customize-rendering', type: 'documentation' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'advanced',
                            numberOfHours: 1,
                            tags: ['Using the render props pattern']
                        },
                        {
                            title: 'Using Higher-Order Components (HOC)',
                            description: 'A higher-order component is a advanced function that takes an existing component and returns a new version with added features or data. In this section, you will learn how to wrap a component to give it extra capabilities, such as the ability to check if a user is logged in or to inject specific data from a database. You will study the technical naming conventions and how to ensure that properties are passed through correctly from the outside to the internal component. The content covers the transition from this pattern to modern hooks, explaining when it is still useful for specific structural tasks. Mastering this pattern is essential for maintaining and improving existing professional applications, as it allows you to apply consistent behavior across many different parts of a large website with very little repetitive code.',
                            whatToSearch: 'Understanding higher order components in legacy React',
                            resources: [{ title: 'HOC Pattern', url: 'https://legacy.reactjs.org/docs/higher-order-components.html', type: 'documentation' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'advanced',
                            numberOfHours: 1.5,
                            tags: ['Applying higher-order components']
                        }
                    ]
                },
                {
                    title: 'Using Modern React 18+ Features',
                    goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                    difficulty: 'advanced',
                    numberOfHours: 4,
                    tags: ['Using portals for overlays', 'Catching crashes with error boundaries', 'Responsive updates with useTransition'],
                    preparationIntro: {
                        intro: 'Portals render outside the component tree (e.g. modals). Error boundaries catch crashes. useTransition keeps the UI responsive.',
                        points: [
                            'createPortal: render modal into a div at body end.',
                            'Error boundary: getDerivedStateFromError to show fallback.',
                            'startTransition and useDeferredValue for non-urgent updates.',
                        ],
                    },
                    preparationSteps: [
                        {
                            title: 'Practice rendering elements outside the main application structure',
                            description: 'Learn how to use the `createPortal` function to render a component’s visual output into a different part of the browser DOM—such as a dedicated `<div id="modal-root"></div>`—while keeping the component’s behavior and context within the React tree. This is essential for preventing "z-index" and "overflow: hidden" bugs that occur when a modal or tooltip is physically nested deep inside a container. Practice building a global modal system and verify that events (like clicks) still "bubble up" to React parent components even though the physical DOM elements are elsewhere. This ensures your overlays are visually perfect while maintaining a predictable logical structure.',
                            whatToSearch: 'React.dev createPortal event bubbling and DOM placement',
                            resources: [
                                { title: 'Portals', url: 'https://react.dev/reference/react-dom/createPortal' },
                                { title: 'Modals with Portals', url: 'https://blog.logrocket.com/learn-react-portals-by-example/' }
                            ],
                        },
                        {
                            title: 'Implement a safety system to catch and display errors',
                            description: 'Understand how to protect your application from a full-page crash using "Error Boundaries." You will study the class-based methods `getDerivedStateFromError` (to update state and show a fallback UI) and `componentDidCatch` (to log error details to an external service). Practice wrapping isolated features, like a sidebar or a third-party widget, so that a JavaScript error in one area doesn\'t break the rest of the application. Additionally, explore the `react-error-boundary` library for a modern, hook-friendly way to implement this pattern. Mastering this skill is vital for building "Resilient UIs" that offer users a "Reset" or "Try Again" option instead of a broken, white screen.',
                            whatToSearch: 'React error boundaries best practices and react-error-boundary library',
                            resources: [
                                { title: 'Error Boundaries', url: 'https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary' },
                                { title: 'Resilient UI Patterns', url: 'https://github.com/bvaughn/react-error-boundary' }
                            ],
                        },
                        {
                            title: 'Optimize Responsive Updates with useTransition and useDeferredValue',
                            description: 'Learn to use React 18’s concurrent features to prioritize urgent user actions over heavy background updates. Study the `useTransition` hook to mark state changes as "non-urgent," allowing the UI to stay responsive (e.g., keeping a search input smooth) while a slow list filters in the background. Practice using `useDeferredValue` to delay the re-rendering of expensive parts of the UI until the main thread is free. This architectural approach eliminates "UI jank" and makes your application feel faster by managing how and when React computes specific updates. This is a critical skill for building high-performance, data-driven platforms like coders.sh.',
                            whatToSearch: 'React 18 useTransition vs useDeferredValue comparison',
                            resources: [
                                { title: 'useTransition', url: 'https://react.dev/reference/react/useTransition' },
                                { title: 'useDeferredValue', url: 'https://react.dev/reference/react/useDeferredValue' }
                            ],
                        },
                    ],
                    resources: [{ title: 'React 18', url: 'https://react.dev/blog/2022/03/29/react-v18', type: 'article' }],
                    subtopics: [
                        {
                            title: 'Using Portals to escape component trees',
                            description: 'Portals provide a technical way to render a component’s visual output into a different part of the browser page while keeping the component’s behavior inside the React tree. In this section, you will learn how to use the createPortal function to move elements like modal dialogs, global notifications, or hovering tooltips to the end of the page body. You will study how this solves common CSS problems related to layering and overflow that happen when an element is deeply nested inside other containers. The content explains that even though the element is physically moved, it still receives properties and communicates with the rest of your application exactly as if it were still in its original place. Mastering portals is essential for creating high-quality overlays that are reliable and do not interfere with the layout of the main content.',
                            whatToSearch: 'How to use React portals for global overlays',
                            resources: [{ title: 'Portals', url: 'https://react.dev/reference/react-dom/createPortal', type: 'documentation' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'advanced',
                            numberOfHours: 1.5,
                            tags: ['Using portals for overlays']
                        },
                        {
                            title: 'Using Error Boundaries to catch crashes',
                            description: 'An Error Boundary is a safety mechanism that identifies when a JavaScript error has occurred within its child component branch and prevents that error from breaking the entire application. In this subtopic, you will learn how to implement these boundaries using specific functions that track error states. You will study how to provide a "fallback" user interface, such as a message saying "Something went wrong," which is shown only in the affected area. The content covers how to log these errors to an external service so you can fix them later without the user knowing the full details of the crash. Understanding error boundaries is vital for professional web development because it ensures your software is resilient and maintains a functional state for the user even when individual components fail due to unexpected data or network issues.',
                            whatToSearch: 'Implementing error boundaries in React 18',
                            resources: [{ title: 'Error Boundaries', url: 'https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary', type: 'documentation' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'advanced',
                            numberOfHours: 1,
                            tags: ['Catching crashes with error boundaries']
                        },
                        {
                            title: 'Using useTransition for smooth UI updates',
                            description: 'The useTransition hook is a modern feature that allows you to prioritize urgent user interactions, like typing in a box, over heavy background tasks, like filtering a massive list. In this section, you will learn how to mark a state update as a "transition," which tells the system that it can pause that update if the user performs a more important action. You will study how to show a "pending" status to let the user know that work is happening without freezing the entire screen. The content also covers the useDeferredValue hook, which helps manage non-urgent data updates by delaying them slightly to keep the interface responsive. Mastering these tools is essential for building fast and smooth applications that handle large amounts of interactive data, ensuring that the website never feels stuck or sluggish while the computer is performing heavy calculations.',
                            whatToSearch: 'React.dev guide for useTransition and concurrent features',
                            resources: [{ title: 'Concurrent React', url: 'https://react.dev/blog/2022/03/29/react-v18#what-is-concurrent-react', type: 'article' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'advanced',
                            numberOfHours: 1.5,
                            tags: ['Responsive updates with useTransition']
                        }
                    ]
                }
            ]
        },
        {
            section: 11,
            title: 'Testing in React',
            description: 'Ensuring code quality and reliability',
            topics: [
                {
                    title: 'Writing Unit Tests using Vitest',
                    goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                    difficulty: 'advanced',
                    numberOfHours: 5,
                    tags: ['Setting up unit testing environments', 'Testing components with React Testing Library', 'Mocking external functions and data'],
                    preparationIntro: {
                        intro: 'Unit tests verify components and logic. React Testing Library queries and interacts like a user.',
                        points: [
                            'Query by role, text; simulate clicks and typing with userEvent.',
                            'Mock fetch so tests do not need a real server.',
                        ],
                    },
                    preparationSteps: [
                        {
                            title: 'Configure the unit testing runner and environment',
                            description: 'Start by installing `vitest`, `jsdom`, and `@testing-library/react`. You must configure Vitest to use `jsdom` as the test environment, which provides a simulated browser API in Node.js. Learn the standard naming convention for test files (e.g., `Component.test.jsx`) so the runner detects them automatically. Practice the "Arrange-Act-Assert" (AAA) pattern: render a component, perform an action, and use matchers like `toBeInTheDocument()` to verify the outcome. This foundational setup allows you to verify that individual components render correctly without the overhead of a full browser, providing immediate feedback during development.',
                            whatToSearch: 'Vitest and React Testing Library setup guide for Vite 2026',
                            resources: [
                                { title: 'Testing Overview', url: 'https://react.dev/learn/testing' },
                                { title: 'Vitest Getting Started', url: 'https://vitest.dev/guide/' }
                            ],
                        },
                        {
                            title: 'Practice creating fake versions of external functions',
                            description: 'Learn to isolate your components by "Mocking" external dependencies like API calls or complex utility functions. Study the `vi.fn()` and `vi.mock()` utilities in Vitest to create spy functions and mock modules. Practice using `msw` (Mock Service Worker) to intercept network requests at the browser level, allowing your tests to receive predictable JSON data without hitting a real server. This ensures your tests are "Deterministic"—meaning they pass or fail based only on your component code, not on network instability or database state. Verify that your components handle both successful data loads and "Rejected" error states gracefully in your tests.',
                            whatToSearch: 'Mocking fetch and API with MSW and Vitest in React',
                            resources: [
                                { title: 'Mocking in Vitest', url: 'https://vitest.dev/guide/mocking.html' },
                                { title: 'Mock Service Worker (MSW)', url: 'https://mswjs.io/docs/getting-started' }
                            ],
                        },
                        {
                            title: 'Simulate User Interactions and Analyze Test Coverage',
                            description: 'Move beyond static rendering by using `@testing-library/user-event` to simulate realistic browser interactions like clicking, typing, and hovering. Learn why `userEvent` is preferred over the older `fireEvent` for accurately mimicking events as they happen in a real browser. Additionally, learn to run "Coverage Reports" to identify which lines of your code are not yet exercised by tests. Aim for high coverage in critical business logic, but understand the trade-off between coverage percentages and test quality. This step ensures that your application doesn\'t just "look right" on first load, but remains functional and bug-free as users interact with complex forms and navigation.',
                            whatToSearch: 'React Testing Library user-event vs fireEvent and vitest coverage',
                            resources: [
                                { title: 'User Event Library', url: 'https://testing-library.com/docs/user-event/intro' },
                                { title: 'Vitest Coverage', url: 'https://vitest.dev/guide/coverage.html' }
                            ],
                        },
                    ],
                    preparationSlug: 'react/testing',
                    resources: [{ title: 'Testing Overview', url: 'https://react.dev/learn/testing', type: 'documentation' }],
                    subtopics: [
                        {
                            title: 'Setting up Jest and Vitest runners',
                            description: 'A testing runner is a tool that executes your code and checks if the results match your expectations. In this section, you will learn how to choose and install a modern runner that is compatible with your build system. You will study how to set up the environment variables and the simulated browser window that React components require to function. The content covers the technical details of the test execution cycle, including how the system watches your files for changes and automatically re-runs the relevant tests. Understanding this setup is the first step toward building a professional development workflow where code is verified automatically, ensuring that you can add new features or change existing ones without accidentally breaking other parts of the application that were already working correctly.',
                            whatToSearch: 'How to configure Vitest for React projects',
                            resources: [{ title: 'Jest', url: 'https://jestjs.io/', type: 'documentation' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'advanced',
                            numberOfHours: 1.5,
                            tags: ['Setting up unit testing environments']
                        },
                        {
                            title: 'Using React Testing Library (RTL)',
                            description: 'React Testing Library is a set of tools designed to help you test your components in a way that resembles how a real person would use them. In this subtopic, you will learn to avoid testing the internal technical details of your code and instead focus on the visual elements that the user sees, such as buttons and labels. You will study how to use specific queries to find elements by their roles or visible text. The content explains how to simulate common interactions like typing in a box or clicking a link and how to check that the screen updates as expected. Mastering this library is essential for professional developers because it leads to tests that are more reliable and easier to maintain, as they do not break when you change how the code is written as long as the user experience remains the same.',
                            whatToSearch: 'React Testing Library queries and user event guide',
                            resources: [{ title: 'RTL Intro', url: 'https://testing-library.com/docs/react-testing-library/intro', type: 'documentation' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'advanced',
                            numberOfHours: 2,
                            tags: ['Testing components with React Testing Library']
                        },
                        {
                            title: 'Mocking APIs and functions',
                            description: 'Mocking is the process of creating a simplified and controlled version of a complex dependency, such as an internet request or a large internal utility. In this section, you will learn how to use specialized functions to replace the real logic with a predictable substitute. You will study how to define exactly what the substitute should do when it is called, such as providing a specific object or triggering an error. The content covers how to track how many times a function was used and what information was sent to it. This knowledge is necessary for creating a stable testing environment where you can isolate the specific component you are working on, ensuring that a failure in one part of your system does not cause unrelated tests to fail, which makes it much faster to identify and fix the actual source of a problem.',
                            whatToSearch: 'Using vi.fn and mocking modules in Vitest',
                            resources: [{ title: 'Jest Mock Functions', url: 'https://jestjs.io/docs/mock-functions', type: 'documentation' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'advanced',
                            numberOfHours: 1.5,
                            tags: ['Mocking external functions and data']
                        }
                    ]
                },
                {
                    title: 'Building E2E tests using Cypress',
                    goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                    difficulty: 'advanced',
                    numberOfHours: 4,
                    tags: ['Simulating user flows with Cypress', 'Modern browser testing with Playwright'],
                    preparationIntro: {
                        intro: 'E2E tests run the real app in a browser and test full flows—login, checkout, etc.',
                        points: [
                            'Cypress and Playwright: main tools for E2E.',
                            'Test 1–2 critical flows; use data-testid for stable selectors.',
                        ],
                    },
                    preparationSteps: [
                        {
                            title: 'Install an end-to-end testing tool and write a visual flow',
                            description: 'Begin by adding a tool like Cypress or Playwright to your project and launching its visual Test Runner. You will learn to write "Black-Box" tests that interact with your application exactly like a user, without knowing anything about the underlying React code. Practice writing a "Happy Path" test: navigating to the home page, searching for a product, and adding it to a cart. Learn the importance of using `data-testid` attributes on your HTML elements to create "stable selectors" that won\'t break when your CSS or internal structure changes. Unlike unit tests, these flows verify the "Full Stack"—ensuring your frontend, backend API, and database are communicating correctly. Verify that the test successfully handles asynchronous events, such as waiting for a network response before asserting that a new element is visible.',
                            whatToSearch: 'Cypress vs Playwright for React apps 2026 and best practices',
                            resources: [
                                { title: 'Cypress Documentation', url: 'https://docs.cypress.io/' },
                                { title: 'Playwright Getting Started', url: 'https://playwright.dev/docs/intro' },
                                { title: 'Testing Library: Selecting Elements', url: 'https://testing-library.com/docs/queries/about/' }
                            ],
                        },
                        {
                            title: 'Master Headless Execution and CI/CD Integration',
                            description: 'Move beyond the visual dashboard by learning how to run your E2E tests in "Headless Mode" via the command line. This is the foundation for "Continuous Integration" (CI): study how to configure GitHub Actions or a similar tool to automatically run your test suite every time you push code. Learn how to handle "Flaky Tests"—tests that pass or fail inconsistently—by using proper waiting strategies and isolated test environments. Practice generating "Test Artifacts," such as screenshots or videos of failed runs, to debug issues that occur only in the cloud environment. This step transforms your testing from a local developer utility into an automated quality gate that prevents broken features from ever reaching your production customers.',
                            whatToSearch: 'Running Cypress Playwright in GitHub Actions CI CD pipeline',
                            resources: [
                                { title: 'Cypress CI Guide', url: 'https://docs.cypress.io/guides/continuous-integration/introduction' },
                                { title: 'Playwright CI Integration', url: 'https://playwright.dev/docs/ci' }
                            ],
                        },
                    ],
                    resources: [{ title: 'End-to-End Testing', url: 'https://www.browserstack.com/guide/end-to-end-testing', type: 'article' }],
                    subtopics: [
                        {
                            title: 'Simulating user flows with Cypress',
                            description: 'Cypress is a powerful tool that runs inside a real browser to verify that your website behaves correctly from the perspective of a user. In this subtopic, you will learn how to write automated scripts that perform complex actions, such as adding multiple items to a cart and proceeding to a payment screen. You will study how to use assertions to check that specific elements appear on the page after an action is taken. The content covers the technical process of waiting for data to load and handling different screen sizes. Mastering Cypress is vital for professional software engineering because it provides a final layer of protection, ensuring that the most critical paths of your application remain functional after every update, which gives you and your team the confidence to release new versions of the software frequently and safely.',
                            whatToSearch: 'Writing your first Cypress test for a React app',
                            resources: [{ title: 'Cypress Docs', url: 'https://docs.cypress.io/', type: 'documentation' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'advanced',
                            numberOfHours: 2,
                            tags: ['Simulating user flows with Cypress']
                        },
                        {
                            title: 'Using Playwright for modern E2E',
                            description: 'Playwright is a modern testing tool that allows you to verify your application across different types of web browsers, such as Chrome, Firefox, and Safari, all at the same time. In this section, you will learn how to write scripts that can interact with complex page elements, handle file uploads, and test how your website looks on mobile devices. You will study the technical advantage of its "auto-waiting" feature, which makes your tests much less likely to fail due to timing issues or slow network connections. The content also explains how to run multiple tests simultaneously to save time in a professional development environment. Understanding Playwright is an essential skill for building world-class software, as it ensures a consistent and high-quality experience for all users regardless of which browser or device they choose to use to access your application.',
                            whatToSearch: 'Playwright React testing documentation and best practices',
                            resources: [{ title: 'Playwright', url: 'https://playwright.dev/', type: 'documentation' }],
                            goals: ['frontend-dev', 'fullstack-dev', 'frontend-interviews'],
                            difficulty: 'advanced',
                            numberOfHours: 2,
                            tags: ['Modern browser testing with Playwright']
                        }
                    ]
                }
            ]
        }
    ]
};
