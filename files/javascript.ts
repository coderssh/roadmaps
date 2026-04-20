import { Roadmap } from '@/types/roadmap';

export const javascriptRoadmap: Roadmap = {
    slug: 'javascript',
    title: 'JavaScript Roadmap',
    description: 'Complete JavaScript roadmap for beginners to professionals. Learn fundamentals, modern JS, async, DOM, frameworks, and real-world projects.',
    type: 'technology',
    introduction: {
        whatIs: 'JavaScript is the programming language of the web. It runs in browsers to make pages interactive, on servers with Node.js, and in mobile and desktop apps. It is versatile, widely used, and essential for front-end development and full-stack roles.',
        whyNeeded: 'Nearly every front-end job requires JavaScript. React, Vue, Angular, and Node.js are built on it. Learning JavaScript the right way—variables, functions, async, DOM, ES6+—sets you up for modern web development and frameworks.',
        technologies: ['Variables & Data Types', 'Functions & Arrays', 'DOM & Events', 'Async & Promises', 'ES6+ & Modules', 'Testing & Performance'],
        introStatement: 'Follow this 10-section roadmap from JavaScript basics to advanced patterns—with preparation steps, extended descriptions, and curated MDN resources for each topic.',
    },
    seo: {
        title: 'Complete JavaScript Roadmap for Frontend & Fullstack | Coders.sh',
        description: 'Complete JavaScript roadmap for beginners to professionals. Learn fundamentals, modern JS, async, DOM, frameworks, and real-world projects.',
        keywords: [
            'JavaScript roadmap',
            'learn JavaScript',
            'JavaScript tutorial',
            'JavaScript for beginners',
            'JavaScript course',
            'JavaScript learning path',
            'modern JavaScript',
            'ES6 JavaScript',
            'JavaScript interview preparation',
            'JavaScript developer roadmap 2026',
        ],
        timeRequired: 'P10W',
        dateModified: '2026-03-22',
        faqs: [
            {
                question: 'What is JavaScript?',
                answer: 'JavaScript is the programming language of the web. It runs in browsers for interactivity, on servers with Node.js, and in mobile and desktop apps. It is essential for front-end and full-stack development.'
            },
            {
                question: 'How long does it take to learn JavaScript?',
                answer: 'This roadmap adapts to your personal goals, experience level, and the time you can spend each day. It is structured as a 10-section path from basics to advanced. Beginners usually grasp variables, functions, and DOM fundamentals within the first 3–4 sections. More advanced topics like async programming, ES6+, and design patterns may take another 4–6 sections. If you study 30–60 minutes daily, you can reach a solid working level in a few months, while deeper mastery depends on your goals—front-end, full-stack, or interview preparation.'
            },
            {
                question: 'What will I learn in the JavaScript roadmap?',
                answer: 'You will learn variables, data types, operators, control flow, functions, arrays, objects, DOM manipulation, events, ES6+ (arrow functions, destructuring, modules), async/await, Promises, classes, prototypes, closures, design patterns, testing, and best practices.'
            },
            {
                question: 'Is JavaScript enough to get a front-end job?',
                answer: 'JavaScript is core, but most roles also expect HTML, CSS, and a framework (React, Vue, Angular). This roadmap gives you a strong JavaScript foundation so you can confidently move to frameworks.'
            },
            {
                question: 'What is the best way to learn JavaScript?',
                answer: 'Follow this roadmap in order, complete the preparation steps, and build small projects. Practice in the browser console, read official documentation, and apply concepts by building real UI features.'
            },
            {
                question: 'Should I learn TypeScript or JavaScript first?',
                answer: 'Learn JavaScript first. TypeScript is a superset of JavaScript that adds static typing. Once you understand JavaScript fundamentals, TypeScript becomes much easier.'
            },
            {
                question: 'Do I need to learn Node.js for this roadmap?',
                answer: 'No. This roadmap focuses on core JavaScript used in browsers. Node.js uses the same language, so learning it later for backend or tooling is a natural next step.'
            },
            {
                question: 'Is this JavaScript roadmap beginner-friendly?',
                answer: 'Yes. It starts from absolute basics and gradually moves to advanced topics. Even if you have never written code before, you can follow it step by step.'
            },
            {
                question: 'Do I need a computer science background to learn JavaScript?',
                answer: 'No. JavaScript can be learned without any formal CS background. Logical thinking and consistent practice matter more than theory in the beginning.'
            },
            {
                question: 'How much JavaScript do I need to know before learning React or another framework?',
                answer: 'You should be comfortable with variables, functions, arrays, objects, ES6 syntax, DOM basics, and async concepts. This roadmap covers exactly what you need before moving to frameworks.'
            },
            {
                question: 'Is JavaScript useful for backend development?',
                answer: 'Yes. With Node.js, JavaScript is widely used for backend APIs, real-time applications, and tooling. Many companies use JavaScript across the entire stack.'
            },
            {
                question: 'Will this roadmap help with JavaScript interviews?',
                answer: 'Yes. It covers core concepts commonly asked in interviews such as closures, promises, async/await, event loop basics, and problem-solving patterns.'
            },
            {
                question: 'Do I need to memorize JavaScript syntax?',
                answer: 'No. Focus on understanding concepts. Syntax comes naturally with practice, and documentation is always available for reference.'
            },
            {
                question: 'What projects should I build while learning JavaScript?',
                answer: 'Start with small projects like a to-do list, calculator, or form validation. Later, build projects involving APIs, async data fetching, and dynamic UI updates.'
            },
            {
                question: 'Is JavaScript still worth learning in 2026?',
                answer: 'Absolutely. JavaScript remains the most widely used language for web development and continues to evolve with new features and better tooling.'
            }
        ],
    },
    goalWhy: {
        'frontend-dev': 'As a frontend developer, JavaScript is your primary language. You will use it to build interactive UIs, handle state, work with the DOM, and integrate with APIs. This roadmap takes you from fundamentals to modern ES6+ patterns so you can build real applications and prepare for interviews.',
        'backend-dev': 'As a backend developer, JavaScript is useful if you work with Node.js for APIs or tooling. You do not need deep DOM knowledge, but understanding core language features (async/await, modules, error handling) helps you build and maintain backend services and scripts.',
        'fullstack-dev': 'As a fullstack developer, JavaScript is essential across the stack. You will write frontend code in the browser and backend code with Node.js. This roadmap builds strong fundamentals so you can move confidently into frameworks, APIs, and full-stack projects.',
        'mobile-dev': 'As a mobile developer, JavaScript is important if you use hybrid or cross-platform stacks like React Native. Understanding JavaScript fundamentals, async/await, and modern syntax makes building mobile UIs and integrating APIs much easier. However, JavaScript is not required for native mobile development. If you build apps using Swift for iOS or Kotlin/Java for Android, you can work entirely without JavaScript. In short: JavaScript is optional for native mobile developers, but highly useful if you work with cross-platform or hybrid frameworks.',
        'data-analyst': 'As a data analyst, JavaScript is not a core skill. Most analysis is done in SQL, Python, or R. A basic understanding can help with small dashboard tweaks or collaborating with web teams, but deep JavaScript knowledge is not required for typical analyst roles.',
        'data-engineer': 'As a data engineer, JavaScript is not usually required, but it can be useful for scripting, web-based tooling, and working with Node.js-based pipelines or services. Core JS and async knowledge helps when you encounter these environments.',
        'ml-engineer': 'As an ML engineer, JavaScript is not a primary tool—Python dominates. JavaScript can still help for demos, small frontends, or integrating model outputs into web apps. A working knowledge of JS fundamentals is sufficient for most ML roles.',
        'frontend-interviews': 'Frontend interviews often test JavaScript fundamentals: scope, closures, async/await, promises, event loop, and DOM basics. This roadmap prepares you for those questions and for building portfolio projects.',
        'backend-interviews': 'Backend interviews rarely test browser JavaScript, but Node.js roles do test JavaScript fundamentals, async behavior, and modules. This roadmap gives you the core language foundation that carries over to Node.js.',
        'data-interviews': 'Data interviews focus on SQL, statistics, and analysis. JavaScript is not required. A minimal awareness can help when dashboards or web data workflows come up, but it is not a typical requirement.',
    },
    sections: [
        // =========================================================================
        // PHASE 1: JAVASCRIPT FUNDAMENTALS (Sections 1-4)
        // =========================================================================
        {
            section: 1,
            title: 'JavaScript Basics & Setup',
            description: 'Introduction to JavaScript and Core Syntax',
            topics: [
                {
                    "title": "Getting started with JavaScript",
                    "goals": [
                        "frontend-dev",
                        "fullstack-dev",
                        "frontend-interviews"
                    ],
                    "difficulty": "beginner",
                    "numberOfHours": 3,
                    "tags": [
                        "JavaScript Core Definition",
                        "Modern Web Development Roles",
                        "Software Industry Career Benefits",
                        "Multi Platform Programming Applications"
                    ],
                    "whatToSearch": "What is JavaScript and why learn it",
                    "preparationIntro": {
                        "intro": "JavaScript powers interactive web pages and modern apps. Before writing code, understand what it is, where it runs (browsers, Node.js), and why it is essential for web development.",
                        "points": [
                            "Understand what JavaScript is and where it runs.",
                            "Learn why JavaScript is essential for front-end and full-stack roles."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Investigate how JavaScript works on a website",
                            "description": "You must start by looking at the official definition of JavaScript to understand that it is a tool used for giving instructions to a computer. Your task is to find out how a web browser reads these instructions to make a website move or change. You should read about the three main parts of a website and note that while HTML builds the walls and CSS adds the paint, JavaScript is the part that makes things happen when you click or scroll. You need to write down a simple list of where this language can run, such as on a laptop, a phone, or a server. You should be able to explain in plain words how a website with this language feels different from a website that only uses text and images. This step is necessary to help you see the big picture of what you will be building as you progress through this roadmap.",
                            "whatToSearch": "what is javascript",
                            "resources": [
                                {
                                    "title": "What is JavaScript?",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Introduction",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Look at why companies use JavaScript today",
                            "description": "You are required to research why almost every technology company in the world needs people who know how to use JavaScript. You should start by looking at how this one language can be used to build every part of an application, from the screen the user sees to the place where data is saved. You must find out about the large groups of people who share their work for free, which allows you to use pre-made code to add features to your own projects very quickly. You should look at job websites to see how many different kinds of roles mention this language as a requirement for new hires. Write down three specific ways that knowing this language can help you in a professional career. By the end of this task, you should understand why this is a very important skill to have and how it can help you get a job in the software industry.",
                            "whatToSearch": "is javascript worth learning in 2026",
                            "resources": [
                                {
                                    "title": "Introduction to JavaScript",
                                    "url": "https://www.geeksforgeeks.org/introduction-to-javascript/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Find different types of software made with JavaScript",
                            "description": "You must spend time finding and listing different kinds of software that are built using JavaScript instructions. Your task is to find examples of apps that people use on their mobile phones and programs that people install on their desktop computers that are made with this language. You should also look for information on how JavaScript is used to make games that you can play directly in a web browser without downloading anything else. Additionally, look for how it is used to manage information on servers and how it can even be used to control small electronic devices or robots. You are required to list five different categories of software that use this language and explain one reason why a developer would choose to use it for that specific project. This will help you understand that the skills you are learning can be used to build many different things in the real world.",
                            "whatToSearch": "what can you build with javascript",
                            "resources": [
                                {
                                    "title": "What is JavaScript used for?",
                                    "url": "https://www.simplilearn.com/tutorials/javascript-tutorial/what-is-javascript",
                                    "type": "article"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "What is JavaScript?",
                            "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Introduction",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "What is JavaScript?",
                            "description": "JavaScript is a programming language that people use to make websites interactive and helpful. When you use a website and see things changing, like a map that moves or a menu that slides out, that is usually because of JavaScript. It is a language that is read and followed by a part of your web browser called an engine. This engine reads the instructions line by line and does what they say immediately. While it started as a small tool for simple tasks, it has grown into a very powerful language that can be used to build entire software systems. It is unique because it is the only language that works in every major web browser by default. This means that if you write code in this language, almost anyone with a computer or a phone can use the things you build without having to install special software first.",
                            "whatToSearch": "javascript explanation for beginners",
                            "resources": [
                                {
                                    "title": "JS Overview",
                                    "url": "https://www.w3schools.com/js/js_intro.asp",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Why is JavaScript useful?",
                            "description": "JavaScript is very useful because it allows a developer to build many different things using just one set of skills. In the past, you had to learn different languages for different tasks, but now you can use this language for everything. It is also useful because it runs very fast on the user's computer, which makes websites feel smooth and easy to use. For people learning to code, it is helpful because there is a very large community of other developers who share their knowledge and help each other online. There are also millions of ready-to-use pieces of code that you can add to your project for free, which saves you a lot of time and effort. This means you do not have to build every single feature from nothing, allowing you to finish your projects much faster and with fewer mistakes than if you were working entirely alone.",
                            "whatToSearch": "why learn javascript",
                            "resources": [
                                {
                                    "title": "Why Learn JS",
                                    "url": "https://www.geeksforgeeks.org/introduction-to-javascript/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "What can you do with JavaScript?",
                            "description": "You can use JavaScript to build almost any kind of digital product you can imagine. For the internet, you can create websites that respond instantly to what a person does, like showing new messages or updating a shopping cart. For mobile phones, you can use it to build applications that people can download and use every day. You can also use it to build programs for desktop computers that help people do their work or stay entertained. Some developers use it to build servers that handle information for thousands of people at the same time. You can even use it to create 3D games or to give instructions to smart home devices like lights and thermostats. Because it can do so many different things, learning this language opens up many opportunities to work on different types of technology projects throughout your life without having to start over and learn a new language every time.",
                            "whatToSearch": "javascript use cases",
                            "resources": [
                                {
                                    "title": "JS Use Cases",
                                    "url": "https://www.simplilearn.com/tutorials/javascript-tutorial/what-is-javascript",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Setting up Your Environment",
                    "goals": [
                        "frontend-dev",
                        "fullstack-dev",
                        "frontend-interviews"
                    ],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": [
                        "Web Browser Developer Tools",
                        "JavaScript Console Operations",
                        "HTML Script Tag Integration",
                        "External JavaScript File Execution"
                    ],
                    "whatToSearch": "how to setup javascript environment",
                    "preparationIntro": {
                        "intro": "Use the browser console and DevTools to run and debug JavaScript. Add a script tag to HTML or use the console directly to test code.",
                        "points": [
                            "Open DevTools and use the Console tab.",
                            "Add a <script> tag to HTML or run code in the console."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Open and test the browser console tool",
                            "description": "You must open your web browser and find the tool used for software development tasks. You can do this by pressing the F12 key on your keyboard or by right-clicking on the page and choosing the option to inspect the screen. Once the side window appears, you need to click on the word that says console. This area is a space where you can type instructions for the computer to follow. You should practice by typing a simple command to show text and then pressing the enter key on your keyboard. Look at the area to see if your text appears correctly. You should also look for different symbols that show if there is an error or a simple warning. Spend time clicking the button that clears all the text so you can start with a clean screen. This task is very important because it gives you a way to check if your code works without having to set up any other programs on your computer.",
                            "whatToSearch": "how to open chrome console",
                            "resources": [
                                {
                                    "title": "DevTools",
                                    "url": "https://developer.chrome.com/docs/devtools/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Put JavaScript instructions inside a web file",
                            "description": "You are required to create a new file on your computer that ends with the letters html. You should open this file in a text program and type the basic tags needed for a web page structure. You must then add a specific tag called a script tag inside the body part of the file. Type a small instruction between the opening and closing parts of this tag. Save the file and open it using your web browser to see if the computer follows your instruction. After that, you must create a second file that ends with the letters js. Move your instruction from the first file into this second file. Go back to your html file and use a special attribute to tell the browser where the second file is located on your computer. This is a very important step because it teaches you how to keep your instructions separate from the parts of the page that people see. It makes your work much easier to organize as your projects get larger.",
                            "whatToSearch": "how to link javascript to html",
                            "resources": [
                                {
                                    "title": "First Script",
                                    "url": "https://www.w3schools.com/js/js_whereto.asp",
                                    "type": "article"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Getting Started",
                            "url": "https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Using Browser Developer Tools",
                            "description": "Browser developer tools are special features built into every modern web browser like Google Chrome or Firefox. These tools allow you to see the code that makes a website work and to change that code while you are looking at the page. The most important part for a new learner is the console. The console is a place where you can type JavaScript instructions and see the results immediately. It is also the place where the browser will show you messages if something goes wrong with your code. Using these tools does not change the actual website for everyone else in the world, it only changes what you see on your own computer screen. Software developers use these tools every single day to find mistakes and to test new ideas quickly. Learning how to open these tools and how to read the messages in the console is one of the first things every person must do when they start learning how to build software for the internet.",
                            "whatToSearch": "beginner guide to chrome devtools console",
                            "resources": [
                                {
                                    "title": "DevTools",
                                    "url": "https://developer.chrome.com/docs/devtools/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Writing Your First Script",
                            "description": "To make a website do things, you have to write a script. A script is just a list of instructions for the computer to follow. In a web file, you use a script tag to show where these instructions begin and where they end. There are two main ways to do this. You can write the instructions directly inside your web file, or you can write them in a separate file and link them together. Writing them in a separate file is the better way because it keeps your work clean and organized for the future. When the browser opens your web file, it reads everything from the top of the file to the bottom. When it sees your script tag, it stops to read and follow your instructions before it finishes loading the rest of the page. Knowing how to correctly set up these files and tags is the foundation of making a website interactive so that it can respond to what a user does on the screen.",
                            "whatToSearch": "how to write javascript in html file",
                            "resources": [
                                {
                                    "title": "First Script",
                                    "url": "https://www.w3schools.com/js/js_whereto.asp",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Variables and Data Types",
                    "goals": [
                        "frontend-dev",
                        "fullstack-dev",
                        "frontend-interviews"
                    ],
                    "difficulty": "beginner",
                    "numberOfHours": 4,
                    "tags": [
                        "Variable Declaration Keywords",
                        "Code Accessibility Levels",
                        "Initial Execution Loading",
                        "Basic Information Categories",
                        "Data Category Identification",
                        "Invalid Mathematical Results"
                    ],
                    "whatToSearch": "JavaScript var let const variables data types",
                    "preparationIntro": {
                        "intro": "Variables hold values. Use let and const (prefer const for values that do not change). JavaScript has primitive types (string, number, boolean, null, undefined) and objects.",
                        "points": [
                            "Use let and const; avoid var.",
                            "Understand scope (global, function, block) and hoisting.",
                            "Understand typeof and primitive types."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Practice naming and saving data with keywords",
                            "description": "You must open your browser console and practice saving information using the keywords let and const. Your task is to create a name for a piece of data and assign a value to it, such as a number or a word. You should try to change a value that you saved with the keyword let and observe that the computer allows this action. After that, you must try to change a value that you saved with the keyword const and observe that the browser shows an error message. This is a vital step because it teaches you how to protect your data from being changed by accident. You should spend time thinking about which pieces of information in a real program would stay the same and which ones would need to change. Understanding this difference will help you write safer code that is easier for other people to read and follow later on.",
                            "whatToSearch": "javascript let vs const example",
                            "resources": [
                                {
                                    "title": "Variables",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Grammar_and_types",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Experiment with code boundaries and visibility",
                            "description": "You are required to write small blocks of code inside curly braces to see where your data can and cannot be seen by the computer. Create a variable inside a set of braces using let and then try to use that same variable outside of those braces. You must observe the error message that appears because the computer can no longer find that information. This concept is called scope, and it is like a boundary for your data. You should also try creating a variable at the very top of your file and notice how it can be seen from anywhere. Practicing this will help you understand how to keep your data organized and prevent different parts of your program from interfering with each other. It is a fundamental skill for managing complex instructions and ensuring that your information is only accessible exactly where it is needed for your program to function.",
                            "whatToSearch": "javascript block scope vs global scope",
                            "resources": [
                                {
                                    "title": "Scope",
                                    "url": "https://developer.mozilla.org/en-US/docs/Glossary/Scope",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Observe how the computer handles early data requests",
                            "description": "You must test what happens when you try to use a piece of data before you have officially given it a name in your code. Try to show a variable in the console on the first line and then declare it with var on the second line. You will see that the computer does not crash but shows a special value called undefined. Then, perform the same test using let or const and observe that the computer shows a hard error instead. This behavior is called hoisting, and it describes how the computer prepares your instructions before running them. You should write down the difference between these two results and why the error shown by let is actually more helpful for finding mistakes. This task ensures you understand how the computer reads your script from top to bottom and why the order of your instructions matters for the stability of your software.",
                            "whatToSearch": "javascript hoisting explained",
                            "resources": [
                                {
                                    "title": "Hoisting",
                                    "url": "https://developer.mozilla.org/en-US/docs/Glossary/Hoisting",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Identify and group different kinds of basic data",
                            "description": "You are required to go through the list of basic information types and create one example of each in your console. You should make a string of text, a whole number, a true or false value, and a null value. Your task is to notice that these basic types are simple and cannot be broken down into smaller parts. You should also compare these to an object, which can hold many different values at once. You must practice looking at how the computer compares these values. For example, check if two identical strings are considered the same by the computer. This is important because most of your work in programming involves moving and changing these basic pieces of information. Knowing exactly what kind of data you are working with is the first step in performing mathematical operations or displaying the correct information to a user on a screen.",
                            "whatToSearch": "javascript data types list",
                            "resources": [
                                {
                                    "title": "Data Types",
                                    "url": "https://www.w3schools.com/js/js_datatypes.asp",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Use a tool to check the category of your data",
                            "description": "You must use a specific instruction called typeof to ask the computer what kind of data it is currently holding. Your task is to place different values after this keyword and see what word the computer sends back to you. For example, put a number in quotes and use the tool to see that the computer sees it as text, not a mathematical number. Then, remove the quotes and check again to see the difference. You should also check special cases, like what happens when you check a true or false value or a function. You will find one strange result where checking a null value returns the word object, which is a known mistake in the language that was never fixed. Practicing with this tool is necessary because it helps you find bugs where your code is trying to do math on text or treat a word like a true or false value.",
                            "whatToSearch": "how to use typeof in javascript",
                            "resources": [
                                {
                                    "title": "typeof",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/typeof",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Find and identify mathematical errors in your code",
                            "description": "You are required to purposely create mathematical mistakes to see a special value called NaN, which stands for Not a Number. Try to divide a word by a number in your console and observe the result. You should also try to perform math with a value that is undefined. Your task is to learn how to check for this specific error using a tool called Number.isNaN. You must observe that even though the name says it is not a number, the computer still groups this value into the number category. You should also test if one NaN value is equal to another NaN value and notice that the computer says they are not the same. This activity is vital because these errors often happen when you are getting information from a user or a database, and you need to know how to find and fix them before they cause your program to stop working.",
                            "whatToSearch": "what is nan in javascript",
                            "resources": [
                                {
                                    "title": "NaN",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NaN",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Variables",
                            "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Grammar_and_types",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Using var, let, and const",
                            "description": "In JavaScript, you use specific words called keywords to tell the computer to save information for later use. The most common keywords today are let and const. When you use const, you are telling the computer that this piece of information will never change. This is helpful for things like a person's name or a fixed mathematical value. If you use let, you are telling the computer that you might want to change this value later, such as a score in a game or the current time. There is also an older word called var, but developers avoid using it today because it can cause unexpected results in how the computer handles your data. Using let and const makes your code much clearer because it tells anyone reading it whether a value is supposed to be permanent or temporary. This choice helps prevent bugs where a value is changed by mistake in a different part of your program.",
                            "whatToSearch": "difference between var let and const",
                            "resources": [
                                {
                                    "title": "Variable Declaration",
                                    "url": "https://www.geeksforgeeks.org/difference-between-var-let-and-const-keywords-in-javascript/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Understanding Scope",
                            "description": "Scope is a rule that determines where in your code a certain variable can be seen and used by the computer. Imagine your code is divided into different rooms or sections. If you create a variable inside one of these rooms using curly braces, it usually cannot be seen by the code outside of those braces. This is known as block scope and it applies to let and const. There is also global scope, which means a variable is created outside of any braces and can be used anywhere in your entire program. Another type is function scope, which is specific to variables created inside a function. Understanding these boundaries is very important because it prevents your code from getting messy. By keeping variables limited to the small section where they are needed, you ensure that different parts of your program do not accidentally change the same piece of information, which is a very common cause of software errors.",
                            "whatToSearch": "javascript scope guide for beginners",
                            "resources": [
                                {
                                    "title": "Scope",
                                    "url": "https://developer.mozilla.org/en-US/docs/Glossary/Scope",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Understanding Hoisting",
                            "description": "Hoisting is a behavior where the computer moves the names of variables and functions to the top of their section before the code actually runs. However, only the name is moved, not the actual value you gave it. For example, if you use the old var keyword, the computer knows the variable exists but it will say the value is undefined until it reaches the line where you set the value. This often leads to confusion and mistakes. When you use the modern let and const keywords, the computer still recognizes them, but it will not let you use them at all until it reaches the line where they are defined. This creates a safer environment for your code because it forces you to follow a logical order. Knowing how the computer prepares your instructions in the background helps you understand why some variables are available immediately while others will cause an error if you try to use them too early in your script.",
                            "whatToSearch": "what is hoisting in javascript",
                            "resources": [
                                {
                                    "title": "Hoisting",
                                    "url": "https://developer.mozilla.org/en-US/docs/Glossary/Hoisting",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Understanding Primitive Types",
                            "description": "In JavaScript, all information is categorized into different types. The most basic types are called primitives. These include strings, which are for text; numbers, which are for math; and booleans, which are for true or false values. There are also special types like null, which means a value is empty, and undefined, which means a value has not been set yet. Primitives are special because they are the simplest building blocks of the language and cannot be changed once they are created. For example, if you have a number and add one to it, you are not changing the original number but creating a brand new one. This is different from more complex types like objects or arrays, which can hold many pieces of information that can be modified. Understanding these basic categories is essential because the computer handles each type differently when you perform tasks like adding them together or comparing them for equality.",
                            "whatToSearch": "javascript primitive data types",
                            "resources": [
                                {
                                    "title": "Data Types",
                                    "url": "https://www.w3schools.com/js/js_datatypes.asp",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using typeof Operator",
                            "description": "The typeof operator is a built-in tool that tells you what category a piece of data belongs to. Since JavaScript does not force you to state the type of a variable when you create it, you might sometimes forget if a variable is holding a number or a string of text. By using this operator, you can ask the computer to check the data for you. It will return a word like number, string, boolean, or object. This is very helpful when you are writing code that handles information from other sources, like a user typing into a form. You can use this tool to make sure that the data is in the correct format before you try to use it. For instance, if you want to do math, you can check that the information is a number type. If it is actually a string of text, you can change it before it causes an error. This tool is a basic part of checking and verifying that your program is running correctly.",
                            "whatToSearch": "javascript typeof examples",
                            "resources": [
                                {
                                    "title": "typeof",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/typeof",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Understanding NaN",
                            "description": "NaN is a special value in JavaScript that stands for Not a Number. It appears when you try to perform a mathematical operation that does not make sense to the computer. For example, if you try to subtract a word from a number, the computer cannot give you a numeric answer, so it gives you NaN instead. One of the strangest things about NaN is that if you ask the computer if NaN is equal to itself, it will say false. Because of this, you cannot use normal comparison tools to find it. Instead, you must use a special tool called Number.isNaN to check if a value has this specific error. Even though it represents a mathematical failure, the computer still considers NaN to be part of the number category when you check its type. Understanding why this value appears and how to find it will help you handle mistakes in calculations and ensure that your software can deal with unexpected or incorrect data smoothly.",
                            "whatToSearch": "javascript nan guide",
                            "resources": [
                                {
                                    "title": "NaN",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NaN",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Operators and Expressions",
                    "goals": [
                        "frontend-dev",
                        "fullstack-dev",
                        "frontend-interviews"
                    ],
                    "difficulty": "beginner",
                    "numberOfHours": 3,
                    "tags": [
                        "Mathematical Calculation Tools",
                        "Value Comparison Methods",
                        "Automatic Data Conversion",
                        "Logical Decision Symbols"
                    ],
                    "whatToSearch": "JavaScript operators arithmetic comparison logical type coercion",
                    "preparationIntro": {
                        "intro": "Operators perform math, comparisons, and logical operations. Type coercion happens when JS converts values automatically (e.g. \"5\" + 3 becomes \"53\"). Use strict equality (===) to avoid coercion surprises.",
                        "points": [
                            "Use +, -, *, /, % for math; === and !== for comparisons.",
                            "Understand type coercion and when it causes unexpected results."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Practice basic math and value checks",
                            "description": "You must open your browser console and practice using different symbols to perform mathematical calculations. Your task is to use the symbols for addition, subtraction, multiplication, and division to see how the computer processes numbers. You should also try using the percentage symbol to find the remainder of a division. After doing math, you must practice comparing two different values to see if the computer thinks they are the same. You should use the triple equal sign to check for exact equality and notice that it checks both the value and the type of the data. This task is very important because it teaches you how to create the logic that your program needs to solve problems. You should write down a list of how these symbols behave when you use them with different numbers so you can remember them easily for your future projects.",
                            "whatToSearch": "javascript arithmetic and comparison operators examples",
                            "resources": [
                                {
                                    "title": "Operators",
                                    "url": "https://www.w3schools.com/js/js_operators.asp",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Combine multiple conditions and verify results",
                            "description": "You are required to practice using symbols that allow you to check more than one thing at the same time. Use the double ampersand symbol to see if two different statements are both true, and use the double vertical line symbol to see if at least one of them is true. You must also practice using the exclamation mark to flip a true value into a false value. This activity is vital for building programs that need to make complex decisions, such as checking if a user has entered both a correct username and a correct password. You should spend time experimenting with different combinations of these symbols in the console to see which results come back as true or false. Understanding these logical tools is necessary for controlling how your software flows and ensuring it reacts correctly to the different inputs it receives from users.",
                            "whatToSearch": "javascript logical operators and or not",
                            "resources": [
                                {
                                    "title": "Comparison",
                                    "url": "https://www.w3schools.com/js/js_comparisons.asp",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Observe how the computer changes data types automatically",
                            "description": "You must purposely mix different kinds of data in your mathematical expressions to see how the computer changes them without your permission. Try to add a piece of text to a number and observe that the computer turns the number into text and joins them together. Then, try to subtract a number from a piece of text that looks like a number and notice that the computer does the opposite by turning the text into a number. This behavior is known as coercion, and it can often lead to mistakes if you are not careful. You should also compare a number to a piece of text using the double equal sign and then the triple equal sign to see the difference in the result. This exercise is necessary because it helps you understand why your code might produce strange results and teaches you how to prevent the computer from making incorrect assumptions about your data.",
                            "whatToSearch": "javascript type coercion examples",
                            "resources": [
                                {
                                    "title": "Coercion",
                                    "url": "https://www.geeksforgeeks.org/what-is-type-coercion-in-javascript/",
                                    "type": "article"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Operators",
                            "url": "https://www.w3schools.com/js/js_operators.asp",
                            "type": "article"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Using Arithmetic Operators",
                            "description": "Arithmetic operators are the symbols you use to perform basic mathematical tasks in your code. The plus, minus, star, and forward slash are used for addition, subtraction, multiplication, and division. There is also a special symbol called the modulo which helps you find the remainder left over after a division. One thing you must be careful about is the plus symbol, because it is also used to join two pieces of text together. If you try to add a number to a word, the computer will treat the whole thing as text. This is a common place where new developers make mistakes. To avoid this, you can use built-in tools to make sure your data is a number before you try to do math with it. Learning these symbols is the first step in creating any program that needs to handle numbers, scores, or measurements on a website.",
                            "whatToSearch": "javascript math operators tutorial",
                            "resources": [
                                {
                                    "title": "Arithmetic",
                                    "url": "https://www.geeksforgeeks.org/javascript-arithmetic-operators/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using Comparison and Logical Operators",
                            "description": "Comparison operators allow you to ask the computer questions about your data, such as whether one number is larger than another or if two pieces of text are identical. The most important tool here is the triple equal sign, which checks if two things are exactly the same in every way. Logical operators are used to combine these questions together. For example, you can use them to check if a number is greater than ten and less than twenty at the same time. These tools also use a shortcut where they stop checking as soon as they find the answer, which makes your program run more efficiently. Knowing how to use these symbols correctly is what allows your software to make choices, such as showing a specific message only when certain conditions are met. This is a fundamental part of creating interactive programs that can think for themselves based on the data they are given.",
                            "whatToSearch": "javascript logical and comparison operators",
                            "resources": [
                                {
                                    "title": "Comparison",
                                    "url": "https://www.w3schools.com/js/js_comparisons.asp",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Understanding Type Coercion",
                            "description": "Type coercion is a feature of JavaScript where the computer automatically changes the category of your data to make an operation work. For example, if you ask the computer to compare a number to a string of text using the double equal sign, it will try to change one of them so they match before checking if they are equal. This can be helpful in some cases, but it often leads to confusing results because the computer might make a guess that you did not intend. This is why most professional developers use the triple equal sign, which does not allow the computer to change the data type during a comparison. There are also specific values that the computer always treats as false, such as zero or an empty piece of text. Understanding how and when the computer changes your data is vital for ensuring that your program is predictable and does not produce errors that are hard to find.",
                            "whatToSearch": "javascript coercion rules",
                            "resources": [
                                {
                                    "title": "Coercion",
                                    "url": "https://www.geeksforgeeks.org/what-is-type-coercion-in-javascript/",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            section: 2,
            title: 'Control Flow & Functions',
            description: 'Conditional Logic and Function Basics',
            topics: [
                {
                    "title": "Controlling Flow with Conditionals",
                    "goals": [
                        "frontend-dev",
                        "fullstack-dev",
                        "frontend-interviews"
                    ],
                    "difficulty": "beginner",
                    "numberOfHours": 3,
                    "tags": [
                        "Conditional Branching Logic",
                        "Multiple Discrete Value Checks",
                        "Short Format Conditional Expressions",
                        "Truthy and Falsy Value Evaluation"
                    ],
                    "whatToSearch": "JavaScript if else switch ternary conditionals",
                    "preparationIntro": {
                        "intro": "Conditionals run different code based on conditions. Use if/else for branching, switch for many fixed values, and ternary for compact single expressions.",
                        "points": [
                            "Use if, else if, else for branching logic.",
                            "Prefer switch for multiple discrete values; ternary for short expressions."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Practice creating logical branches for code execution",
                            "description": "You must open your browser console and practice writing instructions that only run when a certain rule is met. Your task is to use the if keyword followed by a test inside parentheses to check a number or a word. You should also add an else if section to check a second rule and an else section to handle any other situation that might occur. You must practice using values that the computer naturally sees as false, such as the number zero or an empty piece of text, and observe how the code skips those sections. This activity is very important because it allows you to build software that can handle different situations, such as showing one message to a logged-in user and a different message to a guest. You should write down how each branch is chosen by the computer so you can plan your program logic clearly.",
                            "whatToSearch": "javascript if else if else example",
                            "resources": [
                                {
                                    "title": "Conditionals",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Execute checks for multiple specific values with switch",
                            "description": "You are required to use the switch tool to check a single piece of data against a long list of specific possibilities. Your task is to set up several case sections, each representing a different value you want to look for. You must include a break instruction at the end of every section and observe how this prevents the computer from running the instructions in the next section by accident. You should also add a default section to handle any values that do not match your list. This task is necessary because it is much cleaner than writing many separate if statements when you are checking one thing for many different fixed results. It helps you keep your code organized and prevents you from making mistakes when managing complex lists of options, such as the days of the week or a list of available colors.",
                            "whatToSearch": "javascript switch case tutorial",
                            "resources": [
                                {
                                    "title": "Switch",
                                    "url": "https://www.geeksforgeeks.org/switch-case-in-javascript/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Practice writing short conditional expressions with ternary",
                            "description": "You must practice using the ternary operator, which is a way to write a simple choice on a single line using a question mark and a colon. Your task is to create a variable and use this tool to assign a value based on whether a condition is true or false. For example, check if a number is greater than ten and assign the word large if it is true, or the word small if it is false. You should compare this to a standard if statement and notice how much less space it takes up in your file. However, you should also try to avoid making these expressions too long, as they can become difficult to read. This exercise is vital because you will see this short format used very often in professional web development, especially when creating small changes to the way information is displayed on a screen.",
                            "whatToSearch": "javascript ternary operator examples",
                            "resources": [
                                {
                                    "title": "Ternary",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Conditional_Operator",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Conditionals",
                            "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Using if, else if, and else",
                            "description": "The if statement is the most basic way to tell a computer to make a choice. It works by checking a rule inside parentheses; if that rule is true, the computer runs the instructions inside the following curly braces. If you have more than one rule to check, you can use the else if part to provide another test. The else part is used as a final fallback for when none of the rules are true. In JavaScript, the computer treats certain values as naturally false, such as zero, null, or empty text. Any other value is usually treated as true. Understanding how to use these branches correctly is the foundation of creating programs that react differently based on user input or data from a server. It allows you to control exactly which instructions are followed and which ones are ignored based on the situation at that specific moment.",
                            "whatToSearch": "how to use if else in javascript",
                            "resources": [
                                {
                                    "title": "If Statements",
                                    "url": "https://www.w3schools.com/js/js_if_else.asp",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using switch Statements",
                            "description": "A switch statement is a tool used when you want to compare one single variable against many different fixed values. Instead of writing many separate if and else if blocks, you can list the different possibilities as cases. The computer checks the variable and jumps directly to the case that matches exactly. It is very important to use a break instruction at the end of each case, because if you forget it, the computer will continue to run the instructions in the next case even if they do not match. You can also use a default case, which acts like an else statement and runs if none of the other cases match your variable. This tool is very helpful for keeping your code readable when you are dealing with a long list of specific options, such as different user levels, menu choices, or categories in a database.",
                            "whatToSearch": "javascript switch statement with break",
                            "resources": [
                                {
                                    "title": "Switch",
                                    "url": "https://www.geeksforgeeks.org/switch-case-in-javascript/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using Ternary Operators",
                            "description": "The ternary operator is a shortcut for writing a simple choice on one line of code. It uses a question mark and a colon to separate the rule, the true result, and the false result. Because of this structure, it is often called a conditional expression. It is most useful when you need to decide which value to assign to a variable or which small piece of text to show on a screen based on a simple fact. While it is much shorter than a full if statement, it should only be used for simple choices. If the logic becomes too complicated, it is better to use a regular if statement so that other developers can understand your work more easily. Learning this tool is important because it is a standard part of modern web development and is used constantly in popular frameworks to manage how a website looks and feels to a user.",
                            "whatToSearch": "javascript ternary operator syntax",
                            "resources": [
                                {
                                    "title": "Ternary",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Conditional_Operator",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Repeating Logic with Loops",
                    "goals": [
                        "frontend-dev",
                        "fullstack-dev",
                        "frontend-interviews"
                    ],
                    "difficulty": "beginner",
                    "numberOfHours": 3,
                    "tags": [
                        "Automated Repeating Instructions",
                        "List and Object Traversal",
                        "Iteration Control Commands",
                        "Condition Based Execution"
                    ],
                    "whatToSearch": "JavaScript for while for of for in loops",
                    "preparationIntro": {
                        "intro": "Loops repeat code. Use for for counted iterations, while for unknown iterations, for...of for array values, and for...in for object keys.",
                        "points": [
                            "Use for, while, for...of, for...in appropriately.",
                            "break exits the loop; continue skips to the next iteration."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Practice repeating tasks with counter and condition loops",
                            "description": "You must open your browser console and practice writing instructions that the computer repeats a specific number of times. Your task is to use the for keyword to create a loop that starts at zero and stops at nine. You should observe how the computer updates the counter after each round. After that, you must practice using the while keyword to repeat an instruction as long as a certain rule remains true. You should also try the do-while version and notice that it always follows the instruction at least once before checking the rule. This activity is important because it allows you to automate tasks that would otherwise require you to type the same line of code over and over again. You should write down how to stop a loop so that you do not accidentally make the computer run the same instruction forever without stopping.",
                            "whatToSearch": "javascript for loop and while loop examples",
                            "resources": [
                                {
                                    "title": "Loops",
                                    "url": "https://www.w3schools.com/js/js_loop_for.asp",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Traverse lists and objects using specialized loop tools",
                            "description": "You are required to create an array containing a list of words and an object containing a few pieces of information. Your task is to use the for-of keyword to go through every item in your list and show it in the console. You should observe that this tool gives you the actual value of each item directly. Next, you must use the for-in keyword to look at the keys inside your object. You should notice that this tool gives you the names of the information rather than the values themselves. This task is necessary because it teaches you the correct way to handle different types of data collections. Using the wrong tool can sometimes lead to mistakes or slow down your program. Practicing both will help you understand when to use each one based on whether you are working with a simple list or a complex piece of structured information.",
                            "whatToSearch": "javascript for of vs for in examples",
                            "resources": [
                                {
                                    "title": "For Of",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...of",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Control the flow of a loop using exit and skip commands",
                            "description": "You must practice using the break and continue keywords to change how a loop behaves while it is running. Your task is to create a loop that counts to ten but uses the break keyword to stop immediately when it reaches the number five. You should observe that the computer stops the entire process and moves to the next part of your script. Next, you must use the continue keyword to skip only one specific number and keep counting the rest. This exercise is vital because it shows you how to handle special cases inside a repeating task, such as stopping a search once you find what you are looking for or skipping over data that is incorrect or missing. You should write down the difference between these two tools so that you can use them to make your programs run faster and more efficiently by avoiding unnecessary work.",
                            "whatToSearch": "javascript break and continue loop tutorial",
                            "resources": [
                                {
                                    "title": "Break Continue",
                                    "url": "https://www.w3schools.com/js/js_break.asp",
                                    "type": "article"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Loops",
                            "url": "https://www.w3schools.com/js/js_loop_for.asp",
                            "type": "article"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Using for and while Loops",
                            "description": "The for loop and the while loop are the most common ways to make a computer repeat a task. A for loop is usually used when you know exactly how many times you want to do something. It has three parts: the starting point, the rule that must stay true for it to keep going, and the way the counter changes after each round. A while loop is a bit simpler because it only asks the computer to check a single rule before it starts each round. There is also a version called do-while, which tells the computer to perform the task first and then check the rule afterward. This ensures the instruction happens at least once. Understanding these tools is the key to handling repetitive data or performing calculations that require many steps. Without loops, a developer would have to write every single instruction by hand, which is not possible for large projects.",
                            "whatToSearch": "how for loops work in javascript",
                            "resources": [
                                {
                                    "title": "For Loop",
                                    "url": "https://www.geeksforgeeks.org/javascript-for-loop/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using for...of and for...in",
                            "description": "JavaScript provides two modern ways to look through collections of information. The for-of loop is designed to work with lists, such as arrays or strings of text. It goes through every item in order and gives you the actual value of that item to use in your code. This is the preferred way to look at lists because it is very easy to read and avoids many common mistakes. The for-in loop is different because it is designed to look at the property names inside an object. When you use this tool, the computer gives you the name of the category rather than the information itself. You can then use that name to find the value if you need it. Knowing the difference between these two is important because using for-in on a list can sometimes produce unexpected results that can cause bugs in your software. Learning these tools allows you to handle complex data structures efficiently.",
                            "whatToSearch": "javascript for of vs for in for arrays",
                            "resources": [
                                {
                                    "title": "For Of",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...of",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Using break and continue",
                            "description": "Sometimes you need to change the behavior of a loop while it is still running. The break keyword is used to stop the loop entirely and exit immediately. This is very helpful when you have already found the specific piece of data you were looking for and there is no reason for the computer to keep checking the rest of the list. The continue keyword works differently because it only stops the current round of the loop. It tells the computer to ignore the rest of the instructions for that specific item and jump straight to the next one in the list. This is useful when you encounter data that you do not want to process, such as a missing value or an error. Using these keywords correctly makes your program much smarter and helps it avoid doing extra work that is not needed. Mastering these controls allows you to write loops that can handle complex situations with precision.",
                            "whatToSearch": "javascript loop control break continue",
                            "resources": [
                                {
                                    "title": "Break Continue",
                                    "url": "https://www.w3schools.com/js/js_break.asp",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Creating and Using Functions",
                    "goals": [
                        "frontend-dev",
                        "fullstack-dev",
                        "frontend-interviews"
                    ],
                    "difficulty": "beginner",
                    "numberOfHours": 4,
                    "tags": [
                        "Reusable Code Blocks",
                        "Input Variable Management",
                        "Output Result Processing",
                        "Variable Assignment Functions"
                    ],
                    "whatToSearch": "JavaScript functions parameters return function expression",
                    "preparationIntro": {
                        "intro": "Functions encapsulate reusable logic. Declare with function name() {} or assign to a variable. Pass parameters and return values.",
                        "points": [
                            "Write function declarations and expressions.",
                            "Understand parameters, return, and scope."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Practice creating named instructions for the computer",
                            "description": "You must open your browser console and practice writing a named block of code using the function keyword. Your task is to give this block a clear name and place a set of instructions inside the curly braces. You should practice running this code by typing the name followed by parentheses. You must also add a piece of data, which is called a parameter, inside the parentheses and observe how the function uses that data to change its behavior. Try to run the same function multiple times with different pieces of information to see how it stays the same while the result changes. This activity is important because it allows you to write an instruction once and use it many times throughout your program. You should write down how the computer remembers the function name so you can use it whenever it is needed in your script.",
                            "whatToSearch": "how to write a function in javascript",
                            "resources": [
                                {
                                    "title": "Functions",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Capture and send back results using return commands",
                            "description": "You are required to practice using the return keyword to send information back from a function to the part of your program that asked for it. Your task is to create a function that performs a simple calculation, such as adding two numbers together. Instead of just showing the result on the screen, you must use the return keyword to output the value. You should then save that returned value into a variable and observe that you can use it in later parts of your code. You must also test what happens if you do not include a return keyword and notice that the computer gives you a value called undefined. This task is necessary because it allows your functions to act as tools that provide answers rather than just performing actions. Understanding this flow of data is essential for building complex software where one part needs to wait for a result from another part.",
                            "whatToSearch": "javascript function return value example",
                            "resources": [
                                {
                                    "title": "Function Basics",
                                    "url": "https://www.w3schools.com/js/js_functions.asp",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Save functions into variables and compare behaviors",
                            "description": "You must practice a second way of creating functions by saving them directly into a variable. This is called a function expression. Your task is to create a variable and assign a function to it without giving the function its own separate name. You should practice calling this function by using the variable name followed by parentheses. You must then compare this to a regular function declaration by trying to call both of them at the very top of your file. Observe that the regular function works perfectly, while the variable version causes an error if you try to use it too early. This happens because of a rule called hoisting. This exercise is vital because it teaches you that functions are just another type of data in JavaScript. Learning this will help you understand more advanced topics later on, such as passing one function into another function as an instruction.",
                            "whatToSearch": "javascript function declaration vs expression",
                            "resources": [
                                {
                                    "title": "Expressions",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/function",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Functions",
                            "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Defining Function Declarations",
                            "description": "A function declaration is the most standard way to create a reusable block of code in JavaScript. You use the function keyword, followed by a name, a set of parentheses, and curly braces that contain your instructions. One of the most important things about this type of function is that the computer finds and remembers it before it runs any other part of your script. This means you can call the function at the very top of your file, even if you wrote the actual instructions at the very bottom. This behavior is helpful for organizing your code because you can put your main logic at the top and the specific details at the end. These functions are best used for top-level logic that you know you will need to access from many different places in your program. They act as a permanent set of instructions that the computer always has ready to use whenever you mention their name.",
                            "whatToSearch": "javascript function declaration syntax",
                            "resources": [
                                {
                                    "title": "Function Basics",
                                    "url": "https://www.w3schools.com/js/js_functions.asp",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using Parameters and Return Values",
                            "description": "Parameters are like placeholders that allow you to send information into a function so that it can do its job. When you define a function, you list the names of these placeholders inside the parentheses. When you actually use the function, you provide the real data, which the computer then plugs into those placeholders. A return value is the opposite process; it is how a function sends a result back to you. When the computer sees the return keyword, it stops running the function and gives the specified value back to the line of code that called it. If a function does not have a return keyword, it will always give back a value called undefined. You can also use three dots before a parameter name to collect many pieces of data into a single list. Knowing how to move data into and out of functions is what allows you to build small, separate pieces of logic that work together to create a large and powerful software application.",
                            "whatToSearch": "javascript function arguments and return",
                            "resources": [
                                {
                                    "title": "Parameters",
                                    "url": "https://www.geeksforgeeks.org/javascript-function-parameters/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Understanding Function Expressions",
                            "description": "A function expression is a way to create a function and immediately store it inside a variable. Unlike a regular declaration, this type of function is not remembered by the computer until it actually reaches that specific line of code. This means you cannot use the function before you have created it in your script. Function expressions are very useful when you want to treat a function like any other piece of data, such as a number or a string of text. This allows you to do things like pass a function as an instruction to another part of your program or use it only in a specific section where it is needed. Modern developers also use a shorter version of this called an arrow function, which uses an equal sign and a greater-than symbol. Learning how to work with these expressions is a key step in moving toward more modern and advanced ways of writing JavaScript code that is both clean and efficient.",
                            "whatToSearch": "javascript function expression example",
                            "resources": [
                                {
                                    "title": "Expressions",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/function",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            section: 3,
            title: 'Arrays & Objects',
            description: 'Working with Data Structures',
            topics: [
                {
                    "title": "Managing Data with Arrays",
                    "goals": [
                        "frontend-dev",
                        "fullstack-dev",
                        "frontend-interviews"
                    ],
                    "difficulty": "beginner",
                    "numberOfHours": 4,
                    "tags": [
                        "Ordered List Management",
                        "List Modification Tools",
                        "Advanced Data Transformation",
                        "Element Search Methods",
                        "Group Validation Checks",
                        "Nested List Processing",
                        "Value Existence Verification"
                    ],
                    "whatToSearch": "JavaScript arrays push pop map filter reduce",
                    "preparationIntro": {
                        "intro": "Arrays store ordered lists. Access by index arr[0]. Use push, pop, shift, unshift to modify. map, filter, reduce transform data without mutating.",
                        "points": [
                            "Use array methods: push, pop, shift, unshift.",
                            "Transform with map, filter, reduce."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Build and change ordered lists in the console",
                            "description": "You must open your browser console and practice creating a list of items inside square brackets, which is known as an array. Your task is to save this list into a variable and then use the index system to look at specific items. You should remember that the first item is always at position zero. You must practice adding new items to the end of your list using the push command and removing the last item using the pop command. You should also try adding and removing items from the very beginning of the list and observe how the positions of the other items change as a result. This activity is vital because almost every piece of software you build will need to manage a list of information, such as user names or product prices. You should write down how to check the total number of items in your list using the length property so you can always know how much data you are handling.",
                            "whatToSearch": "how to create and modify arrays in javascript",
                            "resources": [
                                {
                                    "title": "Arrays",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Practice adding and removing items from any position",
                            "description": "You are required to use a more powerful tool called splice to change the contents of your list at any specific point. Your task is to choose a position in the middle of your array and either remove an item or insert a new one without changing the rest of the list. You should observe how this differs from the push and pop commands which only work at the ends. You must also practice using a tool to join two separate lists together into one large list. This task is important because it gives you total control over how your data is organized. You should spend time experimenting with how the computer shifts the remaining items when you delete something from the middle of the list. Understanding this behavior will prevent you from accidentally losing data or causing errors when you try to find specific items in your program later on.",
                            "whatToSearch": "javascript array splice method example",
                            "resources": [
                                {
                                    "title": "Array Methods",
                                    "url": "https://www.geeksforgeeks.org/javascript-array-methods/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Transform and filter list data without changing the original",
                            "description": "You must practice using advanced tools to create new versions of your lists based on specific rules. Your task is to use the map command to change every item in a list, such as multiplying a list of numbers by two. You should observe that the computer gives you a brand new list while keeping your original list exactly the same. Next, you must use the filter command to create a list that only contains items that meet a certain rule, like finding all numbers greater than ten. Finally, you should practice using the reduce command to combine all the items in a list into one single result, like finding the total sum of a list of prices. This exercise is necessary because modern software development relies heavily on these tools to handle data safely and efficiently. You should write down the difference between changing a list and creating a new one to avoid making mistakes in your code logic.",
                            "whatToSearch": "javascript map filter reduce tutorial",
                            "resources": [
                                {
                                    "title": "Higher Order",
                                    "url": "https://www.freecodecamp.org/news/javascript-map-reduce-and-filter-explained-with-examples/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Search for specific items and their positions",
                            "description": "You are required to practice searching through your lists to find specific information or the location of that information. Your task is to use the find command to locate the first item that matches a rule you set. You should observe what happens when the computer finds a match and what it gives back if no match exists. You must also use the findIndex command to find the position number of that item instead of the item itself. This task is essential for building features like search bars or selecting a specific user from a list. You should practice this with both simple lists of numbers and more complex lists of information. Understanding how the computer stops searching as soon as it finds the first match will help you write faster code that does not waste time checking items that it does not need to look at.",
                            "whatToSearch": "javascript find and findindex array methods",
                            "resources": [
                                {
                                    "title": "find",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/find",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Perform group checks on entire lists of data",
                            "description": "You must practice checking if your entire list follows a certain rule or if at least one part of it does. Your task is to use the every command to verify that every single item in a list meets a requirement, such as checking if every user in a list is over the age of eighteen. You should also use the some command to check if just one item meets a requirement. You must observe how the computer returns a simple true or false value as the result. This activity is vital for validating data, such as making sure a form has been filled out correctly or checking if any items in a shopping cart are out of stock. You should write down how these tools can save you time by stopping the check early if they already know the final answer. This will help you understand how to write code that is both smart and efficient.",
                            "whatToSearch": "javascript array some and every methods",
                            "resources": [
                                {
                                    "title": "some",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/some",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Simplify complex lists that contain other lists",
                            "description": "You are required to practice handling situations where a list has another list inside of it. Your task is to use the flat command to take these nested lists and turn them into one simple, single list. You should observe how you can tell the computer how many levels deep it should go when flattening. Next, you must use the flatMap command to change the items in a list and flatten the result at the same time. This exercise is important for dealing with data that comes from complex sources like a database or an external service where information is often grouped in layers. You should spend time seeing how this tool makes it much easier to work with that information by putting it all on one level. Mastering this tool will allow you to clean up messy data so that your program can use it more easily without needing complicated loops.",
                            "whatToSearch": "javascript flat and flatmap explained",
                            "resources": [
                                {
                                    "title": "flat",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/flat",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Verify if a specific value exists in a list",
                            "description": "You must practice the simplest way to check if a list contains a specific piece of information using the includes command. Your task is to provide a value and ask the computer if that value is present anywhere in the list. You should observe that the computer gives you a true result if it finds the value and a false result if it does not. You should also compare this to the older way of checking positions to see if they are not negative one. You must practice this with different types of data, such as words and numbers. This task is necessary because you will often need to check for the presence of a specific item, like checking if a user has a certain permission or if a word is on a list of blocked words. Using this tool makes your code much easier for other people to read and understand because the name of the tool clearly describes exactly what it is doing.",
                            "whatToSearch": "javascript array includes method",
                            "resources": [
                                {
                                    "title": "includes",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/includes",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Arrays",
                            "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Creating and Accessing Arrays",
                            "description": "An array is a way to store a list of different pieces of information in a specific order using a single name. You create an array by placing your items inside square brackets and separating them with commas. One of the most important things to remember is that JavaScript starts counting the items from zero, so the first item is at position zero and the second item is at position one. You can put any kind of data inside an array, including numbers, text, or even other arrays. You can also ask the array how many items it contains by using the length property. Knowing how to create and look at these lists is a basic skill because almost every program needs to handle groups of information. Whether you are managing a list of tasks or a set of images for a website, arrays are the tool you will use to keep that information organized and easy to reach.",
                            "whatToSearch": "javascript array basics for beginners",
                            "resources": [
                                {
                                    "title": "Array Basics",
                                    "url": "https://www.w3schools.com/js/js_arrays.asp",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using Array Methods (push, pop, shift)",
                            "description": "JavaScript provides several built-in tools that allow you to change the items inside an array. The push command adds a new item to the very end of your list, while the pop command removes the last item. If you need to work with the beginning of the list, you can use the shift command to remove the first item or the unshift command to add a new one at the start. There is also a more advanced tool called splice that allows you to add or remove items from any position in the list. These tools are very useful because they allow your lists to grow or shrink as your program runs. For example, if a user adds an item to a shopping cart, you would use these tools to update the list. Understanding how these commands change the size and the order of your list is essential for managing dynamic data that changes over time.",
                            "whatToSearch": "how to add and remove array elements in javascript",
                            "resources": [
                                {
                                    "title": "Array Methods",
                                    "url": "https://www.geeksforgeeks.org/javascript-array-methods/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using map, filter, and reduce",
                            "description": "These three tools are used to transform the information inside an array into a new format without changing the original list. The map tool goes through every item and changes it according to a rule you provide, giving you a brand new list as a result. The filter tool looks at every item and only keeps the ones that meet a certain requirement, which is great for narrowing down a large amount of information. The reduce tool is used to take all the items in a list and combine them into a single value, such as a total count or a final string of text. Using these tools is a much better way to work with data than using old-fashioned loops because it makes your code cleaner and prevents accidental changes to your original information. Mastering these transformation tools is a requirement for modern web development and is frequently asked about in professional interviews.",
                            "whatToSearch": "javascript map filter reduce simplified",
                            "resources": [
                                {
                                    "title": "Higher Order",
                                    "url": "https://www.freecodecamp.org/news/javascript-map-reduce-and-filter-explained-with-examples/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using find and findIndex",
                            "description": "When you have a large list of information, you often need to find one specific item that matches a certain rule. The find tool allows you to do exactly this by looking through the list and returning the first item that meets your requirement. If the computer cannot find a match, it will return a value called undefined. The findIndex tool works in a similar way, but instead of giving you the item, it tells you the position number where that item is located. If it cannot find the item, it gives you the number negative one. These tools are much faster and easier to use than writing a loop to search through a list manually. They are particularly helpful when you are dealing with lists of complex information, like a list of users where you need to find one specific person based on their unique identification number or their name.",
                            "whatToSearch": "how to find an item in a javascript array",
                            "resources": [
                                {
                                    "title": "find",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/find",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Using some() and every() for boolean checks",
                            "description": "These two tools are used to perform a quick check on a list to see if the items meet a certain rule. The some tool checks if at least one item in the list matches your requirement and returns a true or false answer. This is useful for things like checking if any item in a list is currently active. The every tool is more strict because it only returns true if every single item in the list matches the rule. If even one item fails the check, the result will be false. One of the best things about these tools is that they are very efficient; as soon as they have enough information to determine the answer, they stop looking at the rest of the list. This helps your program run faster. Using these tools makes your code more readable because the names clearly explain that you are performing a group check on the entire collection of data.",
                            "whatToSearch": "javascript every vs some array methods",
                            "resources": [
                                {
                                    "title": "some",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/some",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Using flat() and flatMap()",
                            "description": "Sometimes you may end up with a list that contains other lists inside of it, which can make it difficult to work with the individual items. The flat tool is designed to solve this by taking those inner lists and pulling the items out into the main list. You can choose how many layers of lists the computer should look through to do this. The flatMap tool is a combination of two different actions; it first changes the items in your list using a rule, and then it pulls everything into a single list in one step. This is much more efficient than doing these two tasks separately. These tools are particularly useful when you are receiving data from a complex source that groups information in a way that is not easy for your program to use. Learning how to flatten your data allows you to simplify your code and avoid the need for complicated logic to reach items hidden deep inside nested lists.",
                            "whatToSearch": "how to flatten an array in javascript",
                            "resources": [
                                {
                                    "title": "flat",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/flat",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Using includes() for presence checks",
                            "description": "The includes tool is the most straightforward way to check if a specific piece of information exists anywhere inside a list. You simply provide the value you are looking for, and the computer will return a true or false answer. This tool is much easier to use than older methods that required you to check for position numbers. It is best used for simple lists of numbers or words where you just need to know if an item is present or not. For example, you might use it to check if a specific color is part of an allowed list or if a user has chosen a forbidden name. Because the code looks like a plain English question, it makes your software much easier for you and other developers to read. Understanding how to use this tool is a simple but important part of verifying and validating information within your JavaScript applications.",
                            "whatToSearch": "javascript array includes vs indexof",
                            "resources": [
                                {
                                    "title": "includes",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/includes",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Working with Objects",
                    "goals": [
                        "frontend-dev",
                        "fullstack-dev",
                        "frontend-interviews"
                    ],
                    "difficulty": "beginner",
                    "numberOfHours": 4,
                    "tags": [
                        "Labeled Data Collections",
                        "Information Access Methods",
                        "Object Function Implementation",
                        "Data Storage Conversion"
                    ],
                    "whatToSearch": "JavaScript objects properties dot bracket notation",
                    "preparationIntro": {
                        "intro": "Objects store key-value pairs. Create with {} or new Object(). Access with dot obj.key or bracket obj[\"key\"]. Add methods as property functions.",
                        "points": [
                            "Create objects and access properties with dot and bracket notation.",
                            "Add methods and iterate with Object.keys/values/entries."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Build structured data collections and practice accessing them",
                            "description": "You must open your browser console and practice creating a collection of information called an object using curly braces. Your task is to assign a name to each piece of data, such as a user's name or age, and separate these pairs using commas. You should practice looking at this information using a dot followed by the label name. You must also practice using square brackets with the label name inside quotes to see how the results are identical. Try to add a brand new piece of information to an existing object by simply assigning a value to a new label name. Additionally, use a specific command to delete one of the labels you created and verify that the information is gone. This activity is vital because objects are the main way that software programs group related information together in a way that is easy to understand and manage.",
                            "whatToSearch": "javascript object literal tutorial",
                            "resources": [
                                {
                                    "title": "Objects",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_Objects",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Create reusable instructions within objects and list their contents",
                            "description": "You are required to add a function directly inside an object to create what is known as a method. Your task is to write a set of instructions that the object can perform, such as a person object that has a function to say hello. You should practice using a special keyword that allows the function to look at other information inside that same object. Next, you must use built-in tools like Object.keys and Object.values to get a full list of all the labels and all the data stored inside your object. You should observe how the computer gives you these lists as arrays, which makes it very easy to go through them using the loops you learned previously. This task is essential for building complex software where data and the actions performed on that data need to be kept close together in a single organized unit.",
                            "whatToSearch": "how to iterate over objects in javascript",
                            "resources": [
                                {
                                    "title": "Object Basics",
                                    "url": "https://www.w3schools.com/js/js_objects.asp",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Practice converting objects into text for storage and communication",
                            "description": "You must practice using two critical tools that allow you to turn an object into a long string of text and then turn that text back into an object. Your task is to take an object you created and use a tool to transform it into a text format that can be easily sent over the internet or saved on a hard drive. You should observe that this text version looks very similar to your code but is actually just a single piece of text data. Next, you must take that text string and use another tool to transform it back into a working JavaScript object so that you can access its information again. This exercise is necessary because almost all data sent between computers or saved in a browser uses this specific text format. Knowing how to move your data between these two states is a basic requirement for building any application that interacts with a server or saves user settings.",
                            "whatToSearch": "how to use json stringify and json parse",
                            "resources": [
                                {
                                    "title": "JSON",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Verify how to handle dynamic label names in objects",
                            "description": "You are required to practice using square brackets to access information when you do not know the exact label name beforehand. Your task is to create a variable that holds a piece of text that matches one of the labels in your object. You should then use that variable inside square brackets to find the information. You must observe that the dot notation does not work in this situation because the computer looks for the name of the variable instead of the text inside the variable. This task is important because you will often receive instructions or data where the labels are decided while the program is running. Mastering this technique allows your software to be much more flexible and capable of handling data that changes based on what a user chooses or what a database sends back to your program.",
                            "whatToSearch": "javascript access object property with variable",
                            "resources": [
                                {
                                    "title": "Properties",
                                    "url": "https://www.geeksforgeeks.org/javascript-objects/",
                                    "type": "article"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Objects",
                            "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_Objects",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Creating Object Literals",
                            "description": "An object is a way to group several pieces of related information together into a single unit. Instead of using a simple list where items are identified by a number, an object uses labels to identify each piece of data. You create an object by using curly braces and writing a label followed by a colon and the data you want to save. This structure is very helpful for describing real-world things, like a car with a specific brand and color or a person with a specific name and job. If you already have a variable with the same name as the label you want to use, you can use a shortcut and just write the name once. This makes your code much shorter and easier to read. Understanding how to build these data structures is a fundamental part of JavaScript because they are used to manage almost all the information in modern web applications.",
                            "whatToSearch": "javascript object literal example",
                            "resources": [
                                {
                                    "title": "Object Basics",
                                    "url": "https://www.w3schools.com/js/js_objects.asp",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Accessing and Modifying Properties",
                            "description": "Once you have created an object, you need to know how to get the information out of it or change it. The most common way is to use dot notation, where you write the name of the object followed by a period and the label name. However, if your label name has a space in it or if you want to use a variable to find the label, you must use square brackets instead. You can also change the information inside an object at any time by simply giving it a new value, or you can add completely new labels whenever you need them. If you want to remove a piece of information entirely, you use a special keyword to delete that label. Knowing when to use a dot and when to use brackets is an essential skill that helps you avoid errors and allows you to work with data that is structured in many different ways.",
                            "whatToSearch": "javascript dot vs bracket notation",
                            "resources": [
                                {
                                    "title": "Properties",
                                    "url": "https://www.geeksforgeeks.org/javascript-objects/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using Object Methods",
                            "description": "A method is simply a function that is stored inside an object. This is a very powerful feature because it allows an object to not only hold information but also to perform actions related to that information. For example, a bank account object could hold a balance and also have a method to add money to that balance. Inside a method, you can use a special keyword to tell the computer to look at the other labels in the same object. This makes the object behave like a single, independent unit that knows its own data and how to use it. Mastering methods is a key part of learning how to organize your code into small, reusable pieces that are easy to test and fix. It is also the foundation for more advanced ways of building software where you create complex objects that interact with each other in a structured and predictable way.",
                            "whatToSearch": "what are methods in javascript",
                            "resources": [
                                {
                                    "title": "Methods",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_Objects#defining_methods",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Using JSON.stringify and JSON.parse",
                            "description": "In modern software development, you frequently need to send data between a web browser and a server. Because computers cannot send a live JavaScript object across a network, they use a special text format that both sides can understand. There are two built-in tools you use for this. The first tool takes a JavaScript object and turns it into a single string of text. The second tool does the opposite; it takes a string of text and turns it back into a working object that your code can use. This process is used every time you save your game progress in a browser, log into a website, or see a live update on a social media feed. Understanding how to use these tools is a requirement for any developer because it is the standard way that all modern web applications share and store their data safely and efficiently over the internet.",
                            "whatToSearch": "how to convert object to string in javascript",
                            "resources": [
                                {
                                    "title": "JSON",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Understanding this Keyword",
                    "goals": [
                        "frontend-dev",
                        "fullstack-dev",
                        "frontend-interviews"
                    ],
                    "difficulty": "beginner",
                    "numberOfHours": 3,
                    "tags": [
                        "Function Execution Context",
                        "Object Ownership Rules",
                        "Manual Context Assignment",
                        "Scope Preservation Methods"
                    ],
                    "whatToSearch": "JavaScript this keyword call apply bind",
                    "preparationIntro": {
                        "intro": "this refers to the execution context. In methods, it is the object; in regular functions, it can be global or undefined (strict). Use call, apply, bind to set this explicitly.",
                        "points": [
                            "Understand how this changes based on how a function is called.",
                            "Use call, apply, bind to control this."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Observe how context changes in different situations",
                            "description": "You must open your browser console and practice checking the value of the special keyword called this in various scenarios. Your task is to create a simple object with a property and a function. Inside that function, you should show the value of this to see that it points to the object itself. Next, you must create a regular function that is not inside any object and check the value of this again. You should observe that in a regular function, it points to the entire browser window or stays empty if you are using strict rules. Finally, you should create a modern arrow function and notice that it behaves differently by looking at the code around it instead of how it was called. This activity is vital because understanding who owns the current code execution is one of the most important concepts for building reliable and predictable software.",
                            "whatToSearch": "javascript this keyword examples",
                            "resources": [
                                {
                                    "title": "this",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Practice manually forcing the context of a function",
                            "description": "You are required to use three specific tools that allow you to choose exactly which object a function should belong to when it runs. Your task is to use the call command to run a function while telling it which object to use as its context. You should also use the apply command and notice that it works the same way but takes a list of information as its input. Finally, you must use the bind command to create a brand new version of a function that is permanently attached to a specific object. This task is necessary because it allows you to borrow functions from one object and use them on another, which saves you from writing the same code multiple times. Understanding these tools will help you fix common errors where a function loses track of its data when it is used as part of an event or a timer.",
                            "whatToSearch": "javascript call apply bind tutorial",
                            "resources": [
                                {
                                    "title": "Binding",
                                    "url": "https://www.geeksforgeeks.org/javascript-function-binding/",
                                    "type": "article"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "this",
                            "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Learning Context Binding",
                            "description": "In JavaScript, the keyword this is a special identifier that automatically points to an object, but which object it points to depends entirely on how the function was started. If a function is part of an object and you run it from that object, this will point to that specific group of data. If you run a function by itself, the computer often points this to the global browser environment, which can lead to mistakes if you are not careful. Modern arrow functions use a different rule where they inherit the context from the section of code where they were first written. Learning these rules is essential because it allows you to understand which pieces of data your function can reach at any given moment. Most errors in complex applications happen because a developer assumes this points to one thing when it actually points to something else entirely.",
                            "whatToSearch": "javascript this keyword rules",
                            "resources": [
                                {
                                    "title": "this Keyword",
                                    "url": "https://www.w3schools.com/js/js_this.asp",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using call, apply, and bind",
                            "description": "JavaScript provides three powerful tools that give you manual control over the this keyword. The call tool runs a function immediately and lets you pass in the object you want it to use, followed by any other information the function needs. The apply tool is almost the same, but it requires you to provide that extra information as a single list. The bind tool is slightly different because it does not run the function right away; instead, it creates a copy of the function that will always use the object you chose, no matter how it is called later. These tools are very helpful when you want to use a method from one object on a different piece of data or when you need to make sure a function remembers its original object when it is passed around your program. Mastering these tools is a requirement for writing advanced and reusable code structures.",
                            "whatToSearch": "difference between call apply and bind in javascript",
                            "resources": [
                                {
                                    "title": "Binding",
                                    "url": "https://www.geeksforgeeks.org/javascript-function-binding/",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Using Map and Set",
                    "goals": [
                        "frontend-dev",
                        "fullstack-dev",
                        "frontend-interviews"
                    ],
                    "difficulty": "beginner",
                    "numberOfHours": 3,
                    "tags": [
                        "Advanced Key Value Storage",
                        "Unique Value Collections",
                        "Iterable Data Structures",
                        "Data Collection Comparison"
                    ],
                    "whatToSearch": "JavaScript Map and Set tutorial for beginners",
                    "preparationIntro": {
                        "intro": "Map stores key-value pairs with any key type (objects, primitives). Set stores unique values only. Both are iterable and preserve insertion order.",
                        "points": [
                            "Use Map for key-value collections (especially non-string keys).",
                            "Use Set for unique values and fast lookup."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Build a Map collection and practice advanced storage",
                            "description": "You must open your browser console and practice creating a new Map collection by using the new Map constructor. Your task is to use the set command to add information where the labels are not just simple words, but can also be whole objects or numbers. You should practice retrieving this information using the get command and checking if a label exists using the has command. You must also practice removing a single entry and observe how the total size of the collection changes automatically. This activity is vital because traditional objects only allow text or symbols as labels, while a Map gives you the freedom to use any data type as a key. You should write down how a Map remembers the exact order in which you added your items, which makes it very helpful for displaying lists in a specific sequence.",
                            "whatToSearch": "how to use javascript map object",
                            "resources": [
                                {
                                    "title": "Map",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Create a Set and remove duplicate items from a list",
                            "description": "You are required to create a new Set collection and practice adding values to it using the add command. Your task is to try adding the exact same number or word multiple times and observe that the collection only keeps one copy of that value. You should also take an existing array that has many duplicate items and pass it into the Set to see how it automatically cleans the list for you. Practice checking the size property to see the count of unique items and use the delete command to remove a specific value. This task is essential for managing data where duplicates are not allowed, such as a list of unique user IDs or a collection of tags for a blog post. Understanding how to quickly turn a messy list into a unique set of items will save you from writing complex loops and conditional checks manually.",
                            "whatToSearch": "javascript set remove duplicates from array",
                            "resources": [
                                {
                                    "title": "Set",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Map",
                            "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Using Map for Key-Value Collections",
                            "description": "A Map is a specialized collection that allows you to store pairs of information, much like an object, but with several important improvements. One major difference is that a Map allows you to use absolutely any kind of data as a label, including functions or other objects, whereas regular objects are mostly limited to text labels. Maps also keep track of the order in which you added items, meaning that when you look through the collection, the items will always appear in the same sequence. You can easily find out how many items are in a Map by checking the size property, which is much simpler than counting the labels in an object. This tool is frequently used in modern software when performance and flexibility are important, especially when you need to store and retrieve data frequently while maintaining a predictable order of items.",
                            "whatToSearch": "difference between map and object in javascript",
                            "resources": [
                                {
                                    "title": "Map",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Using Set for Unique Values",
                            "description": "A Set is a collection of values where every single item must be unique. If you try to add a value that is already present in the collection, the Set will simply ignore the request and keep the original item. This makes it a perfect tool for creating lists where you want to ensure there is no repeated information. Unlike an array, a Set is not built for accessing items by their position number; instead, it is built for very fast checks to see if an item exists within the collection. You can quickly turn a Set back into a regular array if you need to use standard list methods later. Learning to use this tool is very helpful for tasks like tracking which users are currently online or filtering out duplicate entries from a database response, as it handles the logic of uniqueness automatically without requiring extra code from you.",
                            "whatToSearch": "javascript set vs array performance",
                            "resources": [
                                {
                                    "title": "Set",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            section: 4,
            title: 'DOM Manipulation',
            description: 'Interacting with Web Pages',
            topics: [
                {
                    "title": "Understanding the DOM",
                    "goals": [
                        "frontend-dev",
                        "fullstack-dev",
                        "frontend-interviews"
                    ],
                    "difficulty": "beginner",
                    "numberOfHours": 5,
                    "tags": [
                        "Web Document Structure",
                        "Visual Tree Hierarchies",
                        "Element Selection Methods",
                        "Node Connection Rules"
                    ],
                    "whatToSearch": "how the document object model works in javascript",
                    "preparationIntro": {
                        "intro": "The DOM is a tree representation of the HTML document. Use querySelector and querySelectorAll to select elements, then manipulate content, attributes, and styles.",
                        "points": [
                            "Understand the DOM as a tree of nodes.",
                            "Select elements with querySelector and getElementById."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Investigate the hierarchical tree of a web document",
                            "description": "You must open a website in your browser and use the inspector tool to look at the elements tab. Your task is to identify how the HTML tags are nested inside each other, creating a parent and child relationship. You should click on the small arrows to expand and collapse different sections, observing how the body tag contains everything you see on the screen. You must then type a specific command in the console to show the entire document object and see how it holds every single part of the page as a searchable piece of data. This activity is vital because you need to visualize the website as a connected tree of branches rather than just a flat file of text. Understanding this hierarchy is the only way you will be able to tell the computer exactly which part of the page you want to change later in your project.",
                            "whatToSearch": "javascript dom tree hierarchy explained",
                            "resources": [
                                {
                                    "title": "DOM Introduction",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Practice finding and grabbing specific page elements",
                            "description": "You are required to use the querySelector command in your browser console to pick out individual items from a web page. Your task is to find a specific button or a heading by using its name, its class, or its unique ID. You should practice grabbing a single item first, and then use the version of the command that finds every item that matches your request, such as finding all the links on a page. You must observe that the computer gives you a list of these items that you can then go through one by one. This task is essential because you cannot give instructions to a website if you cannot first identify the specific part you want to work with. Mastering these selection tools allows you to target any piece of information on a screen with total precision, which is the foundation of all modern web interactivity.",
                            "whatToSearch": "how to use queryselector in javascript",
                            "resources": [
                                {
                                    "title": "Selectors",
                                    "url": "https://www.geeksforgeeks.org/html-dom-queryselector-method/",
                                    "type": "article"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "DOM Introduction",
                            "url": "https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Learning the Document Object Model",
                            "description": "The Document Object Model is the way a web browser represents a web page so that JavaScript can understand and change it. When a browser loads a website, it takes all the HTML and turns it into a giant tree where every single tag, piece of text, and attribute is a separate node. This tree is what allows your code to move around the page, find information, and update the screen without the user having to refresh the browser. It acts as a bridge between your JavaScript instructions and the visual layout that the person sees. Because the computer sees every part of the page as an object, you can change colors, hide images, or move text around simply by changing the values inside those objects. Understanding this model is the most important step in moving from writing simple calculations to building real, interactive websites that respond to a user.",
                            "whatToSearch": "what is the dom in web development",
                            "resources": [
                                {
                                    "title": "DOM Basics",
                                    "url": "https://www.w3schools.com/js/js_htmldom.asp",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Selecting Elements",
                            "description": "To work with a web page, you first need to tell JavaScript which part of the page you are interested in. Modern developers use two main tools for this called querySelector and querySelectorAll. These tools are very flexible because they let you find items using the same names and rules you use when styling a website. For example, you can look for a unique name to find one specific item, or you can look for a category name to find a group of similar items. There are also older tools that find things by their specific tag names or their ID numbers, but the query tools are generally better for most tasks today. Once you have selected an element, the computer stores it in a way that lets you read its current state or give it new instructions. Knowing how to quickly and accurately find these elements is a fundamental skill that you will use in every single web project you build.",
                            "whatToSearch": "javascript select element by class or id",
                            "resources": [
                                {
                                    "title": "Selectors",
                                    "url": "https://www.geeksforgeeks.org/html-dom-queryselector-method/",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Manipulating Elements",
                    "goals": [
                        "frontend-dev",
                        "fullstack-dev",
                        "frontend-interviews"
                    ],
                    "difficulty": "beginner",
                    "numberOfHours": 3,
                    "tags": [
                        "Element Content Modification",
                        "Visual Property Management",
                        "Dynamic Node Generation"
                    ],
                    "whatToSearch": "how to manipulate dom elements with javascript",
                    "preparationIntro": {
                        "intro": "Change content with textContent or innerHTML, attributes with setAttribute/getAttribute, styles with element.style, and classes with classList.add/remove/toggle.",
                        "points": [
                            "Update content, attributes, and styles.",
                            "Create elements with createElement and append them."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Practice changing the text and properties of page elements",
                            "description": "You must open your browser console on any website and find a text heading or a button. Your task is to use the textContent command to replace the existing words with your own name. You should observe that this tool only handles plain text and is very safe to use. Next, you must practice using the setAttribute command to change a link address or an image source on the page. You should also try to read back these properties using the getAttribute command to see what is currently stored there. This activity is vital because it is the primary way that websites update information for a user without reloading the entire screen. You should write down how the page changes immediately after you press enter so you can see the direct result of your instructions on the visual interface.",
                            "whatToSearch": "javascript textcontent vs innerhtml example",
                            "resources": [
                                {
                                    "title": "DOM Manipulation",
                                    "url": "https://www.w3schools.com/js/js_htmldom_document.asp",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Apply visual changes and manage categories for elements",
                            "description": "You are required to pick an element on a web page and change its appearance using JavaScript instructions. Your task is to use the style property to change the color of some text or the background of a section. You should observe how the computer applies these changes directly to that single item. After that, you must practice using the classList tool to add, remove, or toggle a specific category name on an element. This is the better way to manage styles because it allows you to keep all your visual rules in one place. You should spend time testing the toggle command to see how it adds a class if it is missing and removes it if it is already there. This task is essential for building features like night mode buttons or showing and hiding menus when a user clicks on them.",
                            "whatToSearch": "javascript classlist add remove toggle",
                            "resources": [
                                {
                                    "title": "Styles",
                                    "url": "https://www.w3schools.com/js/js_htmldom_css.asp",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Generate new parts of the page and attach them to the document",
                            "description": "You must practice building brand new pieces of a website from scratch using JavaScript. Your task is to use the createElement command to make a new div or a list item in the computer's memory. You should then give this new item some text and a color so you can see it. Once the item is ready, you must use the appendChild command to attach it to an existing part of the page so that it finally appears on the screen. Finally, you should practice using the remove command to delete an item from the page entirely. This exercise is important for building applications that need to show new information as it arrives, such as adding a new message to a chat window or a new item to a to-do list. Mastering this process allows you to grow and change the interface of your application dynamically based on what happens.",
                            "whatToSearch": "javascript createelement and appendchild tutorial",
                            "resources": [
                                {
                                    "title": "createElement",
                                    "url": "https://www.geeksforgeeks.org/html-dom-createelement-method/",
                                    "type": "article"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "DOM Manipulation",
                            "url": "https://www.w3schools.com/js/js_htmldom_document.asp",
                            "type": "article"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Changing Content and Attributes",
                            "description": "In JavaScript, you have several ways to change what a user sees inside a specific part of a web page. The textContent tool is used when you only want to change the words without adding any new HTML tags. This is the safest way to update text because it prevents people from injecting malicious code into your website. If you actually need to add new HTML structure inside an existing element, you use the innerHTML tool, but you must be very careful when using it with information provided by users. You can also change the settings of an element, such as its name, its ID, or where a link points to, by using attribute tools. These tools allow you to read the current settings or provide new ones. Understanding these basic commands is what allows you to turn a static document into an application that shows live and changing information to the person using it.",
                            "whatToSearch": "how to change text with javascript",
                            "resources": [
                                {
                                    "title": "innerHTML",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Modifying Styles and Classes",
                            "description": "To change how a website looks using JavaScript, you can either change the specific style of one element or manage its categories using classes. When you use the style property, you are giving direct instructions for things like color, size, or position. While this is useful for quick changes, most professional developers prefer to use the classList tool. This tool allows you to add or remove a pre-made set of style rules that you have already defined in your CSS file. You can even use the toggle command to switch a style on and off with a single line of code. This is very helpful for creating interactive elements like buttons that change color when active or menus that slide into view. Learning how to control classes effectively makes your code much cleaner and easier to maintain because you keep your visual rules separate from your logic instructions.",
                            "whatToSearch": "javascript change css class dynamically",
                            "resources": [
                                {
                                    "title": "Styles",
                                    "url": "https://www.w3schools.com/js/js_htmldom_css.asp",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Creating and Removing Elements",
                            "description": "JavaScript allows you to build completely new parts of a web page while the user is looking at it. This process starts with the createElement command, which creates a new item in the computer's memory that is not yet visible on the screen. You can then give this new item text, styles, and attributes just like any other element. To make it appear for the user, you must use a command to attach it to a parent element that is already on the page. You can choose to put it at the very end of a list or insert it before a specific item. If you no longer need an element, you can use the remove command to take it off the page entirely. These tools are essential for building modern web applications where the page structure changes constantly, such as when a user adds a comment, opens a notification, or scrolls down to see more content automatically.",
                            "whatToSearch": "javascript dom add remove elements",
                            "resources": [
                                {
                                    "title": "createElement",
                                    "url": "https://www.geeksforgeeks.org/html-dom-createelement-method/",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Handling Events",
                    "goals": [
                        "frontend-dev",
                        "fullstack-dev",
                        "frontend-interviews"
                    ],
                    "difficulty": "beginner",
                    "numberOfHours": 4,
                    "tags": [
                        "Interactive User Actions",
                        "Action Propagation Rules",
                        "Smart Action Management",
                        "Standard Action Prevention"
                    ],
                    "whatToSearch": "how to handle events in javascript",
                    "preparationIntro": {
                        "intro": "Use addEventListener to respond to clicks, keypresses, and more. Events bubble up from target to document. Event delegation attaches one listener on a parent for many children.",
                        "points": [
                            "Add listeners with addEventListener.",
                            "Understand bubbling and use event delegation for dynamic lists."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Practice attaching instructions to user actions",
                            "description": "You must open your browser console and find a button on a web page to practice using the addEventListener command. Your task is to write a small set of instructions that the computer follows every time you click that button. You should observe how the computer waits for your action before doing anything. You must also try using different types of actions, such as when a user presses a key on the keyboard or moves the mouse over a specific area. Practice removing these instructions using the removeEventListener command to see how the button stops responding. This activity is vital because events are the only way your website can know what the user is doing. Understanding how to listen for these actions is the core of building any interactive software that people can actually use and enjoy.",
                            "whatToSearch": "javascript addeventlistener click example",
                            "resources": [
                                {
                                    "title": "Event Listeners",
                                    "url": "https://www.w3schools.com/js/js_htmldom_eventlistener.asp",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Observe how actions move through the page structure",
                            "description": "You are required to set up two elements where one is inside the other, like a button inside a box. Your task is to attach an instruction to both of them and click the inner button. You must observe that both instructions happen because the action moves from the inner part of the page up to the outer parts. This process is called bubbling. You should practice using a special command to stop this movement so that only the inner instruction happens. This task is essential for understanding how the browser manages multiple layers of elements. Knowing how actions travel through the document tree prevents common mistakes where clicking one thing accidentally triggers several other actions that you did not intend to happen, which can lead to a very confusing experience for the user.",
                            "whatToSearch": "javascript event bubbling explained",
                            "resources": [
                                {
                                    "title": "Bubbling",
                                    "url": "https://www.geeksforgeeks.org/event-bubbling-in-javascript/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Manage many items using a single parent listener",
                            "description": "You must practice a technique called delegation by attaching a single set of instructions to a parent element that contains many smaller items, like a long list. Your task is to click on the different items in the list and use the computer's knowledge of which specific item was clicked to change only that item. You should observe how this allows you to manage hundreds of items without having to write separate instructions for every single one of them. This exercise is important because it makes your website much faster and uses less computer memory. It also ensures that if you add new items to the list later, they will automatically work without any extra effort from you. Mastering this pattern is a key requirement for building professional and high-performance web applications that handle large amounts of interactive data.",
                            "whatToSearch": "javascript event delegation tutorial",
                            "resources": [
                                {
                                    "title": "Delegation",
                                    "url": "https://javascript.info/event-delegation",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Practice stopping the browser from doing its default task",
                            "description": "You are required to find a link or a form on a web page and practice using the preventDefault command. Your task is to write an instruction that stops a link from opening its website or stops a form from sending its data when you click the button. You should observe that the link or button no longer does its usual job, allowing your own code to take over instead. Next, you must practice using the stopPropagation command to completely stop an action from telling the rest of the page what happened. This task is necessary for building custom features like menus that stay open or forms that check for errors before anything is sent. Learning to control these standard browser behaviors gives you total power over how your application feels and prevents the browser from interfering with your custom logic.",
                            "whatToSearch": "javascript preventdefault and stoppropagation",
                            "resources": [
                                {
                                    "title": "Event methods",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Events",
                            "url": "https://developer.mozilla.org/en-US/docs/Web/Events",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Using addEventListener",
                            "description": "The addEventListener tool is the modern way to make a website respond to what a user does. It works by telling a specific element to wait for a certain action, like a click or a scroll, and then follow a list of instructions when that action happens. This tool is better than older methods because it allows you to attach many different sets of instructions to the same element without them interfering with each other. You can also easily tell the element to stop listening whenever you want. This is very important for keeping your website organized and making sure it only does work when it is needed. Almost every interactive feature you see on the internet, from simple buttons to complex games, relies on this basic tool to bridge the gap between the person using the site and the code running behind the scenes.",
                            "whatToSearch": "javascript addeventlistener syntax",
                            "resources": [
                                {
                                    "title": "Event Listeners",
                                    "url": "https://www.w3schools.com/js/js_htmldom_eventlistener.asp",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Understanding Event Bubbling",
                            "description": "When an action happens on a web page, such as a user clicking a button, the browser does not just tell that button about the click. Instead, the action starts at the button and then moves upward through every parent element until it reaches the very top of the document. This movement is called bubbling because it is like a bubble rising to the surface of water. This behavior is very useful because it allows you to handle actions at a high level, but it can also cause problems if you have instructions on a parent element that you do not want to trigger when the child is clicked. Understanding this flow is essential for managing complex layouts where many elements are sitting inside each other. It allows you to decide exactly where in the document tree an action should be handled and when it should be stopped from moving further.",
                            "whatToSearch": "what is event bubbling and capturing",
                            "resources": [
                                {
                                    "title": "Bubbling",
                                    "url": "https://www.geeksforgeeks.org/event-bubbling-in-javascript/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using Event Delegation",
                            "description": "Event delegation is a clever way to manage actions for many similar elements at the same time. Instead of putting a listener on every single item in a large list, you put one listener on the parent container. Because of bubbling, the parent will know whenever any of its children are clicked. You can then look at the details of the action to find out exactly which child was the target. This makes your program much more efficient because the computer only has to track one listener instead of hundreds. It also solves the problem of adding new items to the page; because the parent is already listening, any new children you add will automatically work without you having to write any new code for them. This is a standard practice in professional web development for handling lists, menus, and large tables of information.",
                            "whatToSearch": "javascript event delegation pattern",
                            "resources": [
                                {
                                    "title": "Delegation",
                                    "url": "https://javascript.info/event-delegation",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using preventDefault() and stopPropagation()",
                            "description": "Browsers have many built-in tasks that they perform automatically, such as following a link when it is clicked or refreshing the page when a form is submitted. Sometimes, you want your own JavaScript code to handle these tasks instead. The preventDefault tool tells the browser not to perform its usual automatic action, giving you full control over what happens next. The stopPropagation tool is different; it tells the browser to stop moving the action upward through the parent elements. This is used to prevent the bubbling process we discussed earlier. Both of these tools are vital for creating smooth and professional user experiences where the website behaves exactly how you want it to, rather than how the browser defaults intended. Mastering these two commands allows you to build custom interactions that feel natural and polished to the end user.",
                            "whatToSearch": "difference between preventdefault and stoppropagation",
                            "resources": [
                                {
                                    "title": "Event methods",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                }
            ]
        },

        // =========================================================================
        // PHASE 2: MODERN JAVASCRIPT (Sections 5-8)
        // =========================================================================
        {
            section: 5,
            title: 'ES6+ Features',
            description: 'Modern JavaScript Syntax and Features',
            topics: [
                {
                    "title": "Using Arrow Functions",
                    "goals": [
                        "frontend-dev",
                        "fullstack-dev",
                        "frontend-interviews"
                    ],
                    "difficulty": "beginner",
                    "numberOfHours": 3,
                    "tags": [
                        "Modern Function Syntax",
                        "Scope Context Inheritance"
                    ],
                    "whatToSearch": "JavaScript arrow functions lexical this",
                    "preparationIntro": {
                        "intro": "Arrow functions (() => { }) are shorter and have lexical this—they inherit this from the enclosing scope. No arguments object.",
                        "points": [
                            "Use arrow functions for callbacks and when lexical this is needed.",
                            "Understand that arrow functions do not have their own this."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Practice writing functions using the modern arrow symbol",
                            "description": "You must open your browser console and practice converting your traditional functions into the modern arrow format. Your task is to use an equal sign followed by a greater-than symbol to create a function that performs a simple task, such as adding two numbers together. You should observe how the computer allows you to remove the word function and the curly braces if your instruction is short enough to fit on one line. You must also practice writing a function with only one input name and notice that you can even remove the parentheses around that name. This activity is vital because this shorter way of writing code is used in almost every modern software project today. You should write down the different ways a function looks when it is long versus when it is a single line so you can recognize them easily in other people's work.",
                            "whatToSearch": "javascript arrow function examples",
                            "resources": [
                                {
                                    "title": "Arrow Functions",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Compare how arrow functions handle their surrounding data",
                            "description": "You are required to set up a test to see how arrow functions and regular functions differ in the way they look at information around them. Your task is to create an object that contains a regular function and an arrow function, both of which try to show the same piece of data from the object. You should run both functions and observe that the regular function finds the data, but the arrow function does not. This happens because arrow functions do not have their own internal context and instead look at the code that surrounds them. You must practice using an arrow function inside a timer or a list tool to see how it helpfully remembers the information from the section where it was written. This task is essential for understanding how to prevent common errors where a function forgets which data it is supposed to be working with when it is moved around your program.",
                            "whatToSearch": "javascript arrow function vs regular function this keyword",
                            "resources": [
                                {
                                    "title": "Arrow this",
                                    "url": "https://www.geeksforgeeks.org/arrow-functions-in-javascript/",
                                    "type": "article"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Arrow Functions",
                            "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Writing Concise Function Syntax",
                            "description": "Arrow functions provide a way to write instructions for the computer that is much shorter and cleaner than the older method. Instead of using the word function and a return instruction, you use a special symbol that looks like an arrow. If your function only does one thing, you can put everything on a single line without using curly braces, and the computer will automatically understand that it should send the result back to you. This makes your code much easier to read when you are dealing with many small tasks. It is especially helpful when you need to pass a quick set of instructions to a list tool or a timer. Learning this syntax is a requirement for modern web development because it reduces the amount of typing you have to do and helps keep your files organized. It represents the standard way that functions are written in almost all new JavaScript software created today.",
                            "whatToSearch": "javascript arrow function syntax guide",
                            "resources": [
                                {
                                    "title": "Arrow Basics",
                                    "url": "https://www.w3schools.com/js/js_arrow_function.asp",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Understanding Lexical this",
                            "description": "The most important difference between a regular function and an arrow function is how they handle the special keyword used to identify their context. A regular function creates its own context every time it is called, which can often lead to mistakes where it loses track of the object it belongs to. An arrow function is different because it never creates its own context; instead, it uses the context from the code that is physically wrapped around it. This is called lexical behavior. This is very useful when you are writing a function inside another function and you want the inner one to have access to the same data as the outer one. Understanding this rule allows you to write code that is much more predictable and avoids many of the confusing bugs that happen when functions are passed into other parts of a program. It is one of the main reasons why modern developers prefer arrow functions for specific types of tasks.",
                            "whatToSearch": "how lexical this works in javascript",
                            "resources": [
                                {
                                    "title": "Arrow this",
                                    "url": "https://www.geeksforgeeks.org/arrow-functions-in-javascript/",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Using Template Literals",
                    "goals": [
                        "frontend-dev",
                        "fullstack-dev",
                        "frontend-interviews"
                    ],
                    "difficulty": "beginner",
                    "numberOfHours": 3,
                    "tags": [
                        "Dynamic String Construction",
                        "Multi Line Text Management"
                    ],
                    "whatToSearch": "JavaScript template literals tutorial",
                    "preparationIntro": {
                        "intro": "Template literals use backticks ` ` and allow embedding expressions with ${expr}. Support multi-line strings and tagged templates.",
                        "points": [
                            "Use backticks and ${} for interpolation.",
                            "Create multi-line strings without \\n."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Build dynamic sentences using backticks and placeholders",
                            "description": "You must open your browser console and practice creating text strings using the backtick symbol instead of regular quotes. Your task is to define two variables, such as a name and a number, and then combine them into a single sentence using the dollar sign and curly brace symbols. You should observe how the computer automatically calculates any math or logic you place inside these placeholders before showing the final text. You must compare this to the older method of using plus signs to join pieces of text together and notice how much easier it is to read the new version. This activity is vital because it is the standard way modern software creates messages, labels, and parts of a website that need to show changing information to a user without messy code.",
                            "whatToSearch": "javascript template literal string interpolation examples",
                            "resources": [
                                {
                                    "title": "Template Literals",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Write long text across multiple lines without special symbols",
                            "description": "You are required to create a long string of text that spans across several lines in your code editor. Your task is to use the backtick symbols to wrap your text and simply press the enter key whenever you want to start a new line. You should observe that the computer remembers exactly where you put the line breaks and shows them correctly in the console without you needing to use the old backslash-n symbol. You must also try to use this technique to write a small block of HTML code, such as a list or a paragraph, inside your JavaScript. This task is essential for building applications that handle large amounts of text, such as emails, articles, or website templates. Understanding this tool allows you to keep your long text looking clean and organized within your script files.",
                            "whatToSearch": "javascript multi line string template literal",
                            "resources": [
                                {
                                    "title": "Template Strings",
                                    "url": "https://www.w3schools.com/js/js_string_templates.asp",
                                    "type": "article"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Template Literals",
                            "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Creating Dynamic Strings",
                            "description": "Dynamic strings are pieces of text that can change based on the information the computer is currently holding. In modern JavaScript, you create these using backticks and a feature called interpolation. This allows you to drop variables or even small calculations directly into a sentence using a special placeholder symbol. Instead of breaking your text into many small pieces and joining them with plus signs, you can write the entire sentence naturally and just mark the parts that need to change. This makes your instructions much easier for other people to read and reduces the chance of making mistakes with spaces or punctuation. It is the most common way to build user-facing messages, such as welcoming a person by their specific name or showing the total price of items in a digital shopping cart.",
                            "whatToSearch": "javascript string interpolation syntax",
                            "resources": [
                                {
                                    "title": "Template Strings",
                                    "url": "https://www.w3schools.com/js/js_string_templates.asp",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using Multi-line Strings",
                            "description": "In the past, if you wanted a single piece of text to show up on different lines, you had to use a special code for every new line, which made the code look very cluttered. Modern template literals solve this problem by allowing you to write text exactly as you want it to appear. Any space or new line you create between the backtick symbols is preserved exactly by the computer. This is incredibly helpful when you are writing long descriptions or when you are generating chunks of HTML code to be placed on a web page. It allows you to maintain the visual structure of your text directly inside your JavaScript file. Learning to use this feature correctly is a basic skill that helps you manage complex text data more efficiently and keeps your code organized as your projects become more advanced.",
                            "whatToSearch": "how to write multiline strings in javascript",
                            "resources": [
                                {
                                    "title": "Multi-line",
                                    "url": "https://www.geeksforgeeks.org/javascript-template-literals/",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Using Destructuring",
                    "goals": [
                        "frontend-dev",
                        "fullstack-dev",
                        "frontend-interviews"
                    ],
                    "difficulty": "beginner",
                    "numberOfHours": 3,
                    "tags": [
                        "List Extraction Methods",
                        "Object Property Unpacking",
                        "Data Assignment Patterns"
                    ],
                    "whatToSearch": "JavaScript destructuring tutorial",
                    "preparationIntro": {
                        "intro": "Destructuring unpacks values from arrays or objects into variables. Use for cleaner code when reading multiple properties or swapping values.",
                        "points": [
                            "Destructure arrays: const [a, b] = arr;",
                            "Destructure objects: const { x, y } = obj;"
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Extract values from lists using position patterns",
                            "description": "You must open your browser console and practice taking specific items out of a list and saving them into new names in a single step. Your task is to create a list of three colors and use square brackets on the left side of an equal sign to give each color its own name. You should observe how the computer matches the names to the items based on their order in the list. Next, you must practice skipping the middle item by leaving an empty space between commas. You should also try giving a name to a fourth item that does not exist in the list and observe that the computer gives it a value called undefined unless you provide a fallback value. This activity is vital because it allows you to quickly grab only the information you need from a long list without writing many separate lines of code for each item.",
                            "whatToSearch": "javascript array destructuring example",
                            "resources": [
                                {
                                    "title": "Destructuring",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Unpack information from objects using label matching",
                            "description": "You are required to practice extracting data from a structured object using curly braces on the left side of your assignment. Your task is to create an object that represents a user with a name and an age, then use the exact same label names inside curly braces to create new variables with those values. You should observe that unlike lists, the order does not matter here because the computer matches the data using the labels. You must also practice giving a piece of data a new name, such as taking the label 'name' and saving it into a variable called 'personName'. Finally, you should try to reach deep inside an object that has another object hidden within it to pull out a specific value. This task is essential for working with data from servers where you often receive large objects but only need to use a few specific parts of the information.",
                            "whatToSearch": "javascript object destructuring tutorial",
                            "resources": [
                                {
                                    "title": "Object Destructuring",
                                    "url": "https://www.geeksforgeeks.org/destructuring-assignment-in-javascript/",
                                    "type": "article"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Destructuring",
                            "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Destructuring Arrays",
                            "description": "Array destructuring is a modern way to take values out of a list and assign them to variables based on where they sit in that list. Instead of using the position number for every single item, you can create a pattern of names that matches the structure of the array. This tool is very helpful for simple tasks like swapping the values of two variables without needing a third temporary one. You can also use a special symbol with three dots to collect all the remaining items into a brand new list. This feature makes your instructions much cleaner and easier to follow for other people. It is a fundamental skill for modern web development, especially when you are handling responses from search tools or list-based data. Mastering this allows you to write less code while performing complex data organization tasks.",
                            "whatToSearch": "how to destructure arrays in javascript",
                            "resources": [
                                {
                                    "title": "Array Destructuring",
                                    "url": "https://www.w3schools.com/react/react_es6_destructuring.asp",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Destructuring Objects",
                            "description": "Object destructuring allows you to pull specific pieces of information out of a data group by using their labels. This is one of the most used features in modern JavaScript because it prevents you from having to type the name of the main object over and over again. You simply list the labels you want inside curly braces, and the computer finds the matching data for you. You can also use this technique directly in the input part of a function, allowing the function to only take the specific parts of an object it needs to do its job. This makes your code much more flexible and less likely to break if the main object changes later. Learning how to navigate these structures is essential for using modern libraries and frameworks where data is almost always shared between different parts of the program using objects.",
                            "whatToSearch": "javascript object destructuring syntax",
                            "resources": [
                                {
                                    "title": "Object Destructuring",
                                    "url": "https://www.geeksforgeeks.org/destructuring-assignment-in-javascript/",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Using Spread and Rest Operators",
                    "goals": [
                        "frontend-dev",
                        "fullstack-dev",
                        "frontend-interviews"
                    ],
                    "difficulty": "beginner",
                    "numberOfHours": 3,
                    "tags": [
                        "Data Expansion Methods",
                        "Argument Collection Tools",
                        "Fallback Parameter Settings"
                    ],
                    "whatToSearch": "JavaScript spread and rest operators tutorial",
                    "preparationIntro": {
                        "intro": "Spread (...) expands arrays/objects into elements/properties. Rest (...) collects remaining arguments into an array. Default parameters set fallback values.",
                        "points": [
                            "Use spread for copying, merging, and passing arguments.",
                            "Use rest to collect remaining parameters."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Practice expanding and merging data groups",
                            "description": "You must open your browser console and practice using the three dots symbol to pull items out of one list and put them into another. Your task is to create two separate lists of numbers and then create a third list that combines both of them using the three dots. You should observe how the computer flattens the items into the new list instead of putting the old lists inside the new one. Next, you must perform the same task using objects that hold information about a person. You should practice merging two objects together and notice what happens if both objects have a label with the exact same name. This activity is vital because it is the standard way modern software handles data updates without changing the original information, which helps prevent accidental mistakes in your program.",
                            "whatToSearch": "how to use spread operator in javascript",
                            "resources": [
                                {
                                    "title": "Spread/Rest",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Capture multiple inputs into a single list",
                            "description": "You are required to write a function that can accept any number of inputs using the three dots symbol in the parameter list. Your task is to create a function that takes one named input and then uses the three dots to collect every other piece of information into a single array. You should practice running this function with three inputs, then five, and then ten to see how the computer automatically groups the extra data for you. You must observe that the three dots can only be used on the very last input name in your list. This task is essential because it allows you to build very flexible tools that can handle different amounts of data depending on the situation, such as a tool that calculates the total of a shopping list regardless of how many items are on it.",
                            "whatToSearch": "javascript rest parameters example",
                            "resources": [
                                {
                                    "title": "Rest Parameters",
                                    "url": "https://www.geeksforgeeks.org/javascript-rest-operator/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Set up fallback values for missing information",
                            "description": "You must practice giving your function parameters a starting value that the computer uses if no information is provided. Your task is to write a function that greets a user but has a default value of Guest for the name. You should practice running the function once with a real name and once with no input at all to see how the computer chooses which value to show. You must also test what happens if you send the value null versus the value undefined to see which one triggers the default behavior. This exercise is necessary because it prevents your software from showing empty or broken messages when a user forgets to fill out a field or when data is missing from a server. Learning to set these fallbacks makes your applications much more reliable and professional for the end user.",
                            "whatToSearch": "javascript default function parameters tutorial",
                            "resources": [
                                {
                                    "title": "Default Parameters",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Default_parameters",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Spread/Rest",
                            "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Spreading Arrays and Objects",
                            "description": "The spread operator is a powerful tool that allows you to take all the items out of a list or an object and spread them into a new container. You use three dots before the name of the data you want to expand. This is the best way to make a copy of your data without affecting the original version, which is a very important concept in professional software development. It also makes it incredibly easy to combine different groups of information together into one larger group. For example, if you have a list of new tasks and a list of old tasks, you can use spread to create a single master list in one step. Mastering this tool allows you to write much cleaner code and handle complex data structures with very little effort compared to older methods.",
                            "whatToSearch": "javascript spread operator array and object",
                            "resources": [
                                {
                                    "title": "Spread Operator",
                                    "url": "https://www.w3schools.com/react/react_es6_spread.asp",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Collecting with Rest Parameters",
                            "description": "Rest parameters use the same three dots as the spread operator, but they work in the opposite direction. Instead of expanding a list, they are used to collect many individual inputs and put them into a single array. This is done inside the parentheses of a function. It is called the rest parameter because it gathers the rest of the information that was not given a specific name. This tool is very useful when you do not know beforehand exactly how much information the user will provide. It allows your functions to be very versatile and handle anything from a single word to a list of a hundred numbers. Knowing how to collect and manage these grouped inputs is a key skill for building reusable functions that can adapt to many different parts of a software project.",
                            "whatToSearch": "how to use rest parameters in javascript",
                            "resources": [
                                {
                                    "title": "Rest Parameters",
                                    "url": "https://www.geeksforgeeks.org/javascript-rest-operator/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using Default Parameters",
                            "description": "Default parameters allow you to decide what value a function should use if a certain piece of information is missing. When you define your function, you can use an equal sign after a parameter name to set its fallback value. The computer will only use this fallback if the caller provides no data or sends the specific value called undefined. This is a very helpful feature for making your code safer because it ensures that your variables always have a valid value to work with. For example, if you are building a calculator, you can set the default numbers to zero so the program does not crash if someone only enters one number. Using these fallbacks is a standard practice that helps you avoid many common errors and makes your software behave in a way that users expect.",
                            "whatToSearch": "javascript function default values",
                            "resources": [
                                {
                                    "title": "Default Parameters",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Default_parameters",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Using Symbols and Advanced Types",
                    "goals": [
                        "frontend-dev",
                        "fullstack-dev",
                        "frontend-interviews"
                    ],
                    "difficulty": "beginner",
                    "numberOfHours": 3,
                    "tags": [
                        "Unique Property Identifiers",
                        "Safe Data Access Methods",
                        "Specific Default Value Selection"
                    ],
                    "whatToSearch": "JavaScript symbols optional chaining nullish coalescing",
                    "preparationIntro": {
                        "intro": "Symbols create unique property keys. Optional chaining (?.) safely accesses nested properties. Nullish coalescing (??) provides defaults for null/undefined.",
                        "points": [
                            "Use ?. to avoid errors when accessing nested properties.",
                            "Use ?? for default values (only null/undefined trigger)."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Practice creating and using unique secret keys",
                            "description": "You must open your browser console and practice using the Symbol tool to create a piece of data that is completely unique. Your task is to create two different symbols that use the same descriptive word and use the triple equal sign to verify that the computer sees them as different values. You should then practice using one of these symbols as a label inside an object to hide information or prevent it from being changed by accident. You must observe that these symbols do not show up when you try to list all the labels in an object using standard methods. This activity is vital because it allows you to add special information to an object without worrying about it clashing with other labels that might have the same name, which is a common problem in large software projects.",
                            "whatToSearch": "how to use javascript symbols",
                            "resources": [
                                {
                                    "title": "Symbol Basics",
                                    "url": "https://www.geeksforgeeks.org/javascript-symbol/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Access deep information safely using the question mark tool",
                            "description": "You are required to create a complex object that has many layers of information hidden inside other objects. Your task is to practice reaching for data that is three or four levels deep using a question mark and a period together. You should observe what happens when you try to reach for a piece of data that is missing. You must notice that the computer gives you a value called undefined instead of stopping your program with a hard error message. This task is essential for working with data from the internet where you cannot always be certain that every piece of information will be present. Mastering this tool allows you to write code that is much more stable and prevents your application from crashing when it encounters a single piece of missing data in a large collection.",
                            "whatToSearch": "javascript optional chaining example",
                            "resources": [
                                {
                                    "title": "Optional Chaining",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Optional_chaining",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Assign default values using the double question mark tool",
                            "description": "You must practice using the double question mark symbol to provide a backup value for your data. Your task is to set up a variable that might be empty and use this tool to assign a default word or number if the data is missing. You should compare this to the older vertical line symbol and observe that the new tool only uses the backup if the data is truly empty or not set. You must test this using the number zero or an empty string of text and notice that the tool treats these as valid values rather than replacing them with the backup. This exercise is necessary because it gives you very precise control over when a default value should be used. This prevents common mistakes where valid data is accidentally overwritten by a fallback value, making your program logic much more reliable.",
                            "whatToSearch": "javascript nullish coalescing operator tutorial",
                            "resources": [
                                {
                                    "title": "Nullish Coalescing",
                                    "url": "https://www.geeksforgeeks.org/javascript-nullish-coalescing-operator/",
                                    "type": "article"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Symbols",
                            "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Creating Unique Identifiers with Symbols",
                            "description": "A Symbol is a special type of data in JavaScript that is guaranteed to be unique every single time you create one. Even if you give two symbols the exact same description, the computer treats them as two completely different things. This makes them perfect for creating labels for objects that should never be overwritten or seen by other parts of your program by mistake. Because they are unique, they are often used to add hidden features to objects or to identify specific behaviors in a way that regular text labels cannot. Many advanced features of the language itself use symbols behind the scenes to manage how lists and objects behave. Learning to use them is a key step in understanding how to build professional software that is safe from accidental name clashes and organized in a way that protects internal information from the rest of the application.",
                            "whatToSearch": "javascript symbol use cases",
                            "resources": [
                                {
                                    "title": "Symbol Basics",
                                    "url": "https://www.geeksforgeeks.org/javascript-symbol/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using Optional Chaining",
                            "description": "Optional chaining is a modern tool that makes it very easy and safe to look for information inside a complicated object. When you have objects inside other objects, you normally have to check every single layer to make sure it exists before you try to look inside it. If you forget to check and a layer is missing, the computer will stop your program with a serious error. Optional chaining allows you to simply place a question mark before the period when looking for a label. If any part of the chain is missing, the computer will stop looking and just give you back a value called undefined instead of crashing. This makes your code much shorter and much more reliable. It is one of the most popular features in modern JavaScript because it solves a very common problem that every developer faces when handling data from outside sources.",
                            "whatToSearch": "how optional chaining works in javascript",
                            "resources": [
                                {
                                    "title": "Optional Chaining",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Optional_chaining",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Using Nullish Coalescing",
                            "description": "The nullish coalescing tool is a specialized way to provide a backup value when a piece of data is missing. It is written using two question marks. This tool is very different from other backup methods because it only works if the data is specifically null or not set at all. If the data is a valid but empty value, like the number zero or a blank piece of text, the computer will keep that value and ignore the backup. This is extremely helpful because in many programs, zero is a real and important answer that you do not want to replace with a default value. By using this tool, you can ensure that your application only uses fallbacks when they are truly necessary. This leads to much smarter programs that handle user settings and configuration data with a very high level of accuracy and fewer unexpected results.",
                            "whatToSearch": "javascript nullish coalescing vs logical or",
                            "resources": [
                                {
                                    "title": "Nullish Coalescing",
                                    "url": "https://www.geeksforgeeks.org/javascript-nullish-coalescing-operator/",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Using Iterators and Generators",
                    "goals": [
                        "frontend-dev",
                        "fullstack-dev",
                        "frontend-interviews"
                    ],
                    "difficulty": "beginner",
                    "numberOfHours": 3,
                    "tags": [
                        "Custom Loop Protocols",
                        "Sequential Value Production",
                        "Function Execution Control"
                    ],
                    "whatToSearch": "JavaScript iterators and generators tutorial",
                    "preparationIntro": {
                        "intro": "Iterators define how to loop over custom objects. for...of uses Symbol.iterator. Generators (function*) produce iterables with yield and simplify custom iteration.",
                        "points": [
                            "Understand for...of and Symbol.iterator.",
                            "Use function* and yield for generators."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Explore how the computer moves through lists and text",
                            "description": "You must open your browser console and practice using the for-of loop to go through different types of collections, such as a list of numbers or a string of text. Your task is to observe that these collections are special because they follow a specific set of rules that allow the computer to move from one item to the next in order. You should also try to use a special hidden label called Symbol.iterator to see the tool that the computer uses behind the scenes to perform these loops. You must practice calling the next command on this tool to see how it gives you one piece of data at a time along with a status message. This activity is vital because it helps you understand why some things can be looped over while others cannot, which is a key concept when building custom data structures for your software projects.",
                            "whatToSearch": "javascript iteration protocol examples",
                            "resources": [
                                {
                                    "title": "Iterators",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Create a function that pauses and resumes its work",
                            "description": "You are required to write a special kind of function that uses an asterisk symbol in its name and a keyword called yield. Your task is to write several yield instructions inside this function and then start the function in your console. You should observe that the function does not run all at once; instead, it stops every time it reaches a yield instruction and waits for you to tell it to continue. You must practice using the next command to trigger each step and look at the information the computer sends back to you. Finally, you should try using this special function inside a for-of loop and notice that it works exactly like a regular list. This task is essential for understanding how to manage long tasks or create infinite lists of information without using up all of your computer's memory at once.",
                            "whatToSearch": "javascript generator function yield next tutorial",
                            "resources": [
                                {
                                    "title": "Generators",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Generator",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Iterators",
                            "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Understanding Iterables and Symbol.iterator",
                            "description": "In JavaScript, an iterable is any piece of data that the computer knows how to go through item by item. Things like arrays, text strings, and sets are all built-in iterables. The secret tool that makes this possible is a special internal instruction called Symbol.iterator. When you use a loop like for-of, the computer automatically looks for this instruction to find out where to start and how to get the next item. If you add this instruction to your own custom objects, you can make them work with loops just like a regular array. Understanding this protocol is a key part of advanced JavaScript because it allows you to create your own types of data collections that are easy to use and behave in a way that other developers expect. It represents the underlying logic that powers almost all the ways we process groups of data in modern web applications.",
                            "whatToSearch": "what is symbol iterator in javascript",
                            "resources": [
                                {
                                    "title": "Iteration protocols",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Using Generators with function*",
                            "description": "A generator is a very special type of function that can be paused in the middle of its instructions and then resumed later from exactly where it left off. You create one by adding a star to the function keyword and using the yield keyword whenever you want the function to stop and provide a value. This is extremely useful because it allows you to produce a long sequence of values over time without having to calculate them all at once. Because generators are also iterables, you can use them anywhere you would use an array, such as in a loop or with the three dots symbol. They are a powerful way to handle complex logic where you need to manage a state that changes step by step. Mastering generators is an important step toward understanding more advanced topics like handling tasks that take a long time to finish or processing large streams of data efficiently.",
                            "whatToSearch": "javascript generators use cases",
                            "resources": [
                                {
                                    "title": "Generators",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Generator",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Understanding Proxy and Reflect",
                    "goals": [
                        "frontend-dev",
                        "fullstack-dev",
                        "frontend-interviews"
                    ],
                    "difficulty": "beginner",
                    "numberOfHours": 3,
                    "tags": [
                        "Object Access Interception",
                        "Internal Operation Control",
                        "Standard Behavior Mirroring"
                    ],
                    "whatToSearch": "JavaScript Proxy and Reflect meta-programming tutorial",
                    "preparationIntro": {
                        "intro": "Proxy wraps an object to intercept operations (get, set, etc.). Reflect provides methods for these operations and is often used inside Proxy handlers.",
                        "points": [
                            "Use Proxy to intercept property access and updates.",
                            "Use Reflect for default behavior in Proxy handlers."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Build a protective wrapper around an object",
                            "description": "You must open your browser console and practice creating a new Proxy to wrap around a simple object. Your task is to write a set of instructions that the computer follows every time someone tries to read or change a value in that object. You should observe how the computer pauses and runs your custom instructions first. You must practice adding a simple rule that checks if a new value is a number before allowing it to be saved. This activity is vital because it gives you a way to watch and control everything that happens to your data. Understanding this tool allows you to build very smart objects that can automatically log changes, validate information, or even warn you when something is being used incorrectly in your software project.",
                            "whatToSearch": "how to create a javascript proxy for validation",
                            "resources": [
                                {
                                    "title": "Proxy",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Mirror default behaviors using the Reflect tool",
                            "description": "You are required to use the Reflect tool inside your Proxy instructions to perform the original task that the computer would normally do. Your task is to use the get and set commands from the Reflect collection to complete the action after your custom logic has finished. You should observe that this tool provides a very clean and reliable way to finish the job without writing extra code to handle edge cases. You must compare this to the older way of manually setting values and notice that the Reflect tool gives you a simple true or false answer to let you know if the task was successful. This task is essential for ensuring that your Proxy does not break the natural behavior of the object it is wrapping, which is a requirement for building stable and professional web applications.",
                            "whatToSearch": "using reflect get and set in javascript proxy",
                            "resources": [
                                {
                                    "title": "Reflect",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Reflect",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Proxy",
                            "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Creating Proxies for Object Interception",
                            "description": "A Proxy is like a middleman that sits between you and an object. Whenever you try to look at a label or change a value, the Proxy intercepts that action and allows you to run your own custom code first. This is a very advanced and powerful feature that developers use to build reactive systems, where a website automatically updates the screen as soon as a piece of data changes. You can use it to create objects that are read-only, to create virtual pieces of data that do not really exist, or to track every single time a piece of information is accessed. Understanding how to build these wrappers is a key skill for working with modern web frameworks because it allows you to control the very core of how data moves through your application in a safe and predictable way.",
                            "whatToSearch": "javascript proxy use cases and examples",
                            "resources": [
                                {
                                    "title": "Proxy Basics",
                                    "url": "https://www.geeksforgeeks.org/javascript-proxy/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using Reflect API",
                            "description": "The Reflect API is a collection of tools that perform the exact same actions that happen inside a Proxy. While a Proxy is used to catch actions, Reflect is used to actually carry them out. Every instruction you can catch with a Proxy has a matching tool in the Reflect collection. It is designed to make your code much easier to write and less likely to have errors. For example, instead of using a complex loop to see if an object has a certain label, you can use a simple Reflect command. It also handles the return values of these actions correctly, making sure your program knows exactly if a change was successful or not. Learning to use Reflect alongside Proxy is a standard practice that helps you write more professional and robust code that follows the official rules of the JavaScript language.",
                            "whatToSearch": "what is the javascript reflect api used for",
                            "resources": [
                                {
                                    "title": "Reflect",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Reflect",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            section: 6,
            title: 'Asynchronous JavaScript',
            description: 'Callbacks, Promises, and Async/Await',
            topics: [
                {
                    "title": "Understanding Asynchronous Code",
                    "goals": [
                        "frontend-dev",
                        "fullstack-dev",
                        "frontend-interviews"
                    ],
                    "difficulty": "beginner",
                    "numberOfHours": 3,
                    "tags": [
                        "Non Blocking Code Execution",
                        "Event Loop Mechanisms",
                        "Callback Function Implementation",
                        "Task Queue Management"
                    ],
                    "whatToSearch": "JavaScript event loop and asynchronous programming tutorial",
                    "preparationIntro": {
                        "intro": "JavaScript is single-threaded. The event loop handles async work: call stack, task queue, microtasks. Callbacks run after async operations complete.",
                        "points": [
                            "Understand the event loop and task queues.",
                            "Use callbacks for async completion handlers."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Observe how the computer handles multiple tasks in order",
                            "description": "You must open your browser console and practice using a timer tool to see how JavaScript manages tasks that take time to finish. Your task is to write a simple message, then start a timer that waits for zero seconds to show a second message, and finally write a third message. You should observe that the third message appears before the second one, even though the timer was set to zero. This happens because the computer puts the timer task into a waiting area while it finishes the main list of instructions. You must practice this several times to understand that the computer can only do one thing at a time and follows a specific cycle to check for finished tasks. This activity is vital for building websites that stay responsive while waiting for data to arrive from a server or a database.",
                            "whatToSearch": "javascript event loop call stack task queue visualization",
                            "resources": [
                                {
                                    "title": "Async JavaScript",
                                    "url": "https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Asynchronous",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Practice passing functions as instructions for later",
                            "description": "You are required to write a function that takes another function as an input, which is known as a callback. Your task is to use a built-in timer to run your callback function after a short delay. You should observe how you can tell the computer exactly what to do once a long task is finished. You must also practice the standard way of handling errors by making your function send back an error message as the first piece of information if something goes wrong. Try to nest three different timers inside each other and notice how the code begins to look messy and difficult to read. This exercise is essential because it shows you both the power of callbacks for handling background tasks and the problems they cause when you have too many of them, which is a common challenge every professional developer must solve.",
                            "whatToSearch": "javascript async callback functions tutorial",
                            "resources": [
                                {
                                    "title": "Callbacks",
                                    "url": "https://www.w3schools.com/js/js_callback.asp",
                                    "type": "article"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Async JavaScript",
                            "url": "https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Asynchronous",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Learning the Event Loop",
                            "description": "The event loop is the internal engine that allows JavaScript to perform many tasks at once even though it can technically only process one instruction at a time. It works by using a stack for immediate tasks and a queue for tasks that are waiting for something else to happen, like a file loading or a timer finishing. When the main stack is empty, the event loop looks at the queue and moves the next waiting task onto the stack to be finished. There is also a special, faster queue for small tasks like those created by modern data tools, which always get finished before the regular queue. Understanding this cycle is the most important part of learning how to write code that does not freeze the user's screen. It allows you to build smooth and fast applications that can handle complex background work while the user continues to interact with the page.",
                            "whatToSearch": "how javascript event loop works step by step",
                            "resources": [
                                {
                                    "title": "Event Loop",
                                    "url": "https://www.geeksforgeeks.org/what-is-an-event-loop-in-javascript/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using Callbacks",
                            "description": "A callback is a function that you provide to another function with the understanding that it will be executed at a specific time in the future, usually after a background task is done. This is the oldest way of handling tasks that do not finish immediately in JavaScript. For example, when you ask the computer to read a file, you give it a callback function to run once the file is ready. By convention, these functions usually take an error as their first input so you can check if the task failed before trying to use the data. While callbacks are very useful, they can become very hard to manage if you have many tasks that depend on each other, creating a situation where your code is buried deep inside many layers of brackets. Learning how they work is necessary for understanding how older codebases function and why newer tools were created to make this process easier.",
                            "whatToSearch": "javascript callback hell and solutions",
                            "resources": [
                                {
                                    "title": "Callbacks",
                                    "url": "https://www.w3schools.com/js/js_callback.asp",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Working with Promises",
                    "goals": [
                        "frontend-dev",
                        "fullstack-dev",
                        "frontend-interviews"
                    ],
                    "difficulty": "beginner",
                    "numberOfHours": 3,
                    "tags": [
                        "Future Value Placeholders",
                        "Async Success Handling",
                        "Error Catching Logic",
                        "Concurrent Task Management"
                    ],
                    "whatToSearch": "JavaScript Promises tutorial for beginners",
                    "preparationIntro": {
                        "intro": "Promises represent future values. Use .then() for success and .catch() for errors. Chain promises to sequence async operations.",
                        "points": [
                            "Create and consume Promises with then and catch.",
                            "Use Promise.all and Promise.race for concurrent operations."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create and monitor a placeholder for future data",
                            "description": "You must open your browser console and practice creating a new Promise using the specific constructor tool. Your task is to write a set of instructions that either finishes successfully or fails after a short delay. You should use a command to signal a successful result and a different command to signal an error. You must then use the then keyword to tell the computer what to do when the data arrives and the catch keyword to handle any problems that might occur. This activity is vital because it moves away from messy nested functions and provides a clean way to handle tasks that take time to finish. You should observe the different states of the promise, such as when it is still waiting and when it has finally finished its job.",
                            "whatToSearch": "how to create a javascript promise",
                            "resources": [
                                {
                                    "title": "Promises",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Connect multiple tasks and manage groups of promises",
                            "description": "You are required to practice linking several tasks together so that they happen one after another in a clean sequence. Your task is to use a tool that gets information from a website and then use several then commands to process that information in steps. You should observe how each step passes its result to the next one in the chain. Next, you must use the Promise-all tool to start several tasks at the same time and wait for all of them to finish before moving on. Finally, try using the Promise-race tool to see which of your tasks finishes first. This exercise is necessary because modern applications often need to gather data from many different sources at once to build a single page. Understanding how to manage these groups of tasks ensures your website stays fast and reliable for the user.",
                            "whatToSearch": "javascript promise chaining and promise.all example",
                            "resources": [
                                {
                                    "title": "Promise Methods",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Promises",
                            "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Creating and Consuming Promises",
                            "description": "A Promise is a special object that acts as a placeholder for a value that is not available yet but will be provided in the future. When you create a promise, you give the computer two instructions: one to run if the task is successful and one to run if it fails. Once the promise is made, it can be in one of three states: waiting, finished successfully, or failed. You use the then tool to receive the final data and the catch tool to handle any errors that happened during the process. There is also a finally tool that runs regardless of the outcome, which is very helpful for cleaning up your code. Understanding this cycle is the foundation of modern web development because it allows you to write code that waits for information from the internet without stopping the rest of your program from working.",
                            "whatToSearch": "javascript promise states explained",
                            "resources": [
                                {
                                    "title": "Promise Basics",
                                    "url": "https://www.w3schools.com/js/js_promise.asp",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Chaining Promises",
                            "description": "Chaining is a technique where you connect several promises together so that the result of one becomes the starting point for the next. This is much cleaner than putting functions inside of other functions. Every time you use the then tool, it returns a new promise, which allows you to keep adding more steps to your list of instructions. If an error happens at any point in the middle of the chain, the computer will skip all the remaining steps and jump directly to the nearest catch block to handle the problem. This makes your code much easier to read and much safer because you have a single place to deal with errors for a long sequence of tasks. Mastering this skill is a requirement for working with modern data tools that fetch and process information from across the web.",
                            "whatToSearch": "how to chain promises in javascript",
                            "resources": [
                                {
                                    "title": "Promise Chaining",
                                    "url": "https://www.geeksforgeeks.org/javascript-promise-chaining/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using Promise.all and Promise.race",
                            "description": "Sometimes you need to perform many background tasks at the same time instead of waiting for each one to finish before starting the next. The Promise-all tool allows you to start a whole list of tasks and wait until every single one of them has finished successfully. If even one task in the list fails, the whole group is considered a failure. The Promise-race tool works differently because it only cares about which task finishes first, whether it is a success or a failure. There is also a tool that waits for all tasks to finish and gives you a report on each one regardless of their outcome. These tools are essential for building high-performance websites where you might need to load images, user data, and news feeds all at once. Knowing which tool to use for each situation allows you to manage complex data loading with a high level of efficiency.",
                            "whatToSearch": "difference between promise.all and promise.race",
                            "resources": [
                                {
                                    "title": "Promise Methods",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Using Async/Await",
                    "goals": [
                        "frontend-dev",
                        "fullstack-dev",
                        "frontend-interviews"
                    ],
                    "difficulty": "beginner",
                    "numberOfHours": 3,
                    "tags": [
                        "Readable Async Syntax",
                        "Promise Execution Control",
                        "Exception Handling Patterns"
                    ],
                    "whatToSearch": "JavaScript async await tutorial for beginners",
                    "preparationIntro": {
                        "intro": "async/await makes async code look synchronous. Mark function async; use await before Promises. Use try/catch for error handling.",
                        "points": [
                            "Use async/await instead of .then chains.",
                            "Wrap await in try/catch for error handling."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Practice writing background tasks that look like regular code",
                            "description": "You must open your browser console and practice writing a special kind of function using the async keyword before its name. Your task is to use the await keyword before a task that takes time to finish, such as fetching data from a website. You should observe how the computer pauses at that line and waits for the data to arrive before moving to the next line of code. You must compare this to the older way of using then chains and notice how much easier it is to read and understand the flow of information. This activity is vital because it allows you to write complex background logic using the same simple structure you use for regular calculations. You should spend time writing a function that performs two or three tasks in a row and see how the code stays clean and organized.",
                            "whatToSearch": "how to use async and await in javascript",
                            "resources": [
                                {
                                    "title": "Async/Await",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Catch and fix errors using the try and catch tools",
                            "description": "You are required to protect your asynchronous functions by wrapping your instructions inside a try block. Your task is to purposely cause a mistake, such as trying to get data from a website that does not exist, and use the catch block to handle the error. You should observe that if a task fails while using the await keyword, the computer immediately jumps to your catch section instead of crashing your whole program. You must practice showing a helpful message to the user when an error happens so they know what went wrong. This task is essential for building professional software that can handle problems gracefully, such as a lost internet connection or a server that is down. Mastering this error-handling pattern ensures that your application remains stable and provides a good experience for everyone who uses it.",
                            "whatToSearch": "javascript async await error handling try catch tutorial",
                            "resources": [
                                {
                                    "title": "Error Handling",
                                    "url": "https://www.geeksforgeeks.org/async-await-function-in-javascript/",
                                    "type": "article"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Async/Await",
                            "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Writing Asynchronous Code Synchronously",
                            "description": "Async and await are special keywords that were added to JavaScript to make working with promises much more comfortable for developers. When you mark a function as async, you are telling the computer that this function will return a promise automatically. Inside that function, you can use the await keyword to tell the computer to stop and wait for a background task to finish before continuing. This is often described as sugar because it makes the code look like traditional synchronous code even though it is still running in the background. This is much better than using long chains of then blocks because it reduces the amount of extra punctuation and makes it very easy to see the logical steps of your program. It is now the standard way that all modern web applications handle loading data and performing tasks that take a long time to complete.",
                            "whatToSearch": "javascript async await vs promises",
                            "resources": [
                                {
                                    "title": "Async Await",
                                    "url": "https://www.w3schools.com/js/js_async.asp",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Handling Errors with try/catch",
                            "description": "When you use the await keyword, any error that happens during that background task is treated like a regular error in your code. To prevent these errors from stopping your entire program, you use the try and catch blocks. You put the code that might fail inside the try section and the code that fixes the problem inside the catch section. If the background task fails, the promise is rejected, and the computer immediately sends the error information to your catch block. This is a very powerful way to manage problems because it allows you to handle all the errors for a long list of background tasks in one single place. Learning to use these blocks is a requirement for building reliable software because it ensures you have a plan for what to do when things do not go as expected, which is a very common situation when working with networks and servers.",
                            "whatToSearch": "javascript try catch block explained",
                            "resources": [
                                {
                                    "title": "Error Handling",
                                    "url": "https://www.geeksforgeeks.org/async-await-function-in-javascript/",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Working with the Fetch API",
                    "goals": [
                        "frontend-dev",
                        "fullstack-dev",
                        "frontend-interviews"
                    ],
                    "difficulty": "beginner",
                    "numberOfHours": 3,
                    "tags": [
                        "External Data Retrieval",
                        "Server Communication Tools",
                        "JSON Data Parsing",
                        "Network Request Management"
                    ],
                    "whatToSearch": "JavaScript Fetch API tutorial for beginners",
                    "preparationIntro": {
                        "intro": "fetch() is the browser API for HTTP requests. Returns a Promise that resolves to a Response. Use .json() to parse JSON. AbortController cancels in-flight requests. Essential for APIs and real-world apps.",
                        "points": [
                            "Make GET requests with fetch(url).",
                            "Handle POST requests and parse responses with .json().",
                            "Use AbortController to cancel requests when needed."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Practice asking a server for information",
                            "description": "You must open your browser console and practice using the fetch command to get a list of data from a public website. Your task is to provide the web address of the data and use the await keyword to wait for the server to answer. You should observe that the first answer you get is just a general response object that contains status codes. You must then use a second command called json to turn that response into a real JavaScript object that you can actually use in your code. This activity is vital because it is the most common way that modern websites show live information, such as weather updates, news articles, or social media posts. You should write down the steps of getting the response and then changing the format so you can remember the two-step process for every future project.",
                            "whatToSearch": "javascript fetch get request example",
                            "resources": [
                                {
                                    "title": "Fetch API",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Send data to a server and handle potential problems",
                            "description": "You are required to practice sending your own information to a server using a specific set of instructions called a POST request. Your task is to provide the data you want to send and tell the computer that the information is in a text format called JSON. You should observe that you need to use the stringify tool you learned earlier to turn your object into text before sending it. You must also practice checking a property called 'ok' to see if the server successfully received your data or if there was a problem like a missing page. This task is essential for building features like login screens, contact forms, or comment sections where a user provides information that must be saved. Mastering this skill allows you to build a full conversation between your website and a remote computer system safely.",
                            "whatToSearch": "javascript fetch post request with body and headers",
                            "resources": [
                                {
                                    "title": "Using Fetch",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Stop a request that is taking too long to finish",
                            "description": "You must practice using a tool called the AbortController to cancel a network request that is already in progress. Your task is to create this controller and pass a special signal to your fetch command. You should then practice triggering the cancel instruction and observe how the computer immediately stops waiting for the server and shows an error message. This exercise is important for keeping your website fast and preventing it from wasting energy on tasks that are no longer needed, such as when a user clicks a button and then immediately changes their mind or navigates to a different page. Learning to clean up these background tasks is a mark of a professional developer who cares about the performance of their application and the experience of the person using it.",
                            "whatToSearch": "how to cancel fetch request with abortcontroller",
                            "resources": [
                                {
                                    "title": "AbortController",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/API/AbortController",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Fetch API",
                            "url": "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Making GET and POST Requests",
                            "description": "The Fetch API is the modern way to communicate with other computers over the internet from your web browser. A GET request is used when you want to receive information, such as a list of products or a user profile. A POST request is used when you want to send information to a server, such as a new message or a password. When you make a request, you can also provide headers, which are like extra notes that tell the server what kind of information you are sending. The computer always gives you back a promise that finishes when the server answers. Understanding the difference between these types of requests is a fundamental part of web development because it allows you to build applications that can both read and write data to a central database anywhere in the world.",
                            "whatToSearch": "difference between get and post in fetch api",
                            "resources": [
                                {
                                    "title": "Using Fetch",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Handling Response and Errors",
                            "description": "When you receive an answer from a server, the computer gives you a response object that contains a lot of useful information. This includes the status code, which is a number that tells you if the request was successful or if there was an error like a missing file. You should always check if the request was successful before you try to use the data. To read the actual information sent by the server, you usually need to use a tool to transform it into a JavaScript object. It is also a very good practice to use the error-handling tools you learned earlier to catch problems like a failed internet connection. Additionally, you can use specialized tools to stop a request if it is taking too long. Learning to handle these different outcomes ensures that your website remains stable and helpful to users even when the internet is not working perfectly.",
                            "whatToSearch": "javascript fetch error handling best practices",
                            "resources": [
                                {
                                    "title": "Fetch API",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            section: 7,
            title: 'Modules & APIs',
            description: 'Code Organization and External Data',
            topics: [
                {
                    "title": "Using ES6 Modules",
                    "goals": [
                        "frontend-dev",
                        "fullstack-dev",
                        "frontend-interviews"
                    ],
                    "difficulty": "beginner",
                    "numberOfHours": 3,
                    "tags": [
                        "Code Organization Units",
                        "File Sharing Systems",
                        "Dynamic Loading Methods",
                        "Dependency Management"
                    ],
                    "whatToSearch": "JavaScript ES6 modules import export tutorial",
                    "preparationIntro": {
                        "intro": "ES modules use import and export. Default export: export default X; import X from \"./m\". Named: export { a }; import { a } from \"./m\". Use type=\"module\" in script tag.",
                        "points": [
                            "Use named and default exports and imports.",
                            "Understand dynamic import() for code splitting."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Practice sharing code between separate files",
                            "description": "You must create two separate JavaScript files on your computer to practice moving code from one to the other. Your task is to write a function in the first file and use a special keyword to make it available for others to use. In the second file, you must use a matching keyword to bring that function in so you can run it. You should observe that you need to tell the computer exactly where the first file is located using its file path. You must also update your HTML file to include a specific setting that tells the browser you are using modules. This activity is vital because it allows you to break your large program into small, manageable pieces that are easier to test and organize. You should spend time practicing both the main export method and the secondary named method to see how the computer handles the names differently.",
                            "whatToSearch": "javascript es6 modules import export example",
                            "resources": [
                                {
                                    "title": "Modules",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Load specific pieces of code only when they are needed",
                            "description": "You are required to practice a more advanced way of bringing in code that only happens while the program is already running. Your task is to use a tool that waits for a file to load only after a user clicks a button or performs a specific action. You should observe that this tool returns a promise, meaning you must use the wait keywords you learned in the previous section. You must notice that the computer does not waste memory loading this code until the very moment it is requested. This task is essential for building large websites that load very quickly because the user only downloads the parts of the software they are actually using. Mastering this technique, which is known as lazy loading, is a requirement for building professional applications that perform well on mobile phones and slow internet connections.",
                            "whatToSearch": "javascript dynamic import tutorial",
                            "resources": [
                                {
                                    "title": "Dynamic Import",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/import",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Modules",
                            "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Exporting and Importing",
                            "description": "Modules are a way to keep different parts of your JavaScript code in separate files so that they do not interfere with each other. By default, everything you write in a module file is private and cannot be seen by other files. To share a variable or a function, you must explicitly use the export keyword. To use that shared code in a different file, you use the import keyword. This system makes your code much safer because it prevents different parts of your program from accidentally changing the same variables. It also makes it very easy to find where a specific piece of logic is defined. Modules always run in a strict mode, which means the computer will be more careful about catching common mistakes. Understanding this sharing system is a basic requirement for any modern web project that uses more than one single script file.",
                            "whatToSearch": "javascript import and export syntax guide",
                            "resources": [
                                {
                                    "title": "Import Export",
                                    "url": "https://www.w3schools.com/js/js_modules.asp",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using Default and Named Exports",
                            "description": "JavaScript provides two different ways to share code from a module. A default export is used when a file has one main purpose, such as a single tool or a specific group of data. You can only have one default export per file, and when you import it, you can give it any name you like. Named exports are different because you can have many of them in a single file. When you import a named export, you must use the exact same name that was used when it was created, or use a special keyword to give it a new name. You can even mix both types of exports in the same file if needed. Knowing which type to use helps you organize your code better and makes it clear to other developers which parts of your module are the most important and which parts are just extra tools.",
                            "whatToSearch": "javascript named vs default exports",
                            "resources": [
                                {
                                    "title": "Export Types",
                                    "url": "https://www.geeksforgeeks.org/javascript-modules/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using Dynamic Imports",
                            "description": "Dynamic imports are a way to load a JavaScript file only when it is actually needed, rather than loading everything at the start. Instead of putting your import at the very top of the file, you call it like a function inside your code. Because it takes time to load a file over the internet, this function always gives you back a promise that you must wait for. This is incredibly useful for making websites feel faster because it allows you to split your code into many small pieces. For example, you could wait to load the code for a complex map until the user actually clicks the 'Show Map' button. Learning to use dynamic imports is an essential part of modern web performance and is a key technique used in all major frameworks to keep the initial download size of an application as small as possible.",
                            "whatToSearch": "how to use dynamic import in javascript",
                            "resources": [
                                {
                                    "title": "Dynamic Import",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/import",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Avoiding Circular Dependencies",
                            "description": "A circular dependency happens when two different files try to import each other at the same time. For example, if File A needs information from File B, but File B also needs information from File A to work, the computer can get confused about which file to finish first. This often leads to errors where some of your variables appear to be empty or missing when the program starts. To fix this, you should try to move the shared code into a third, separate file that both of the original files can import. You can also use dynamic imports to load one of the files later. Understanding how to find and prevent these loops is an important skill as your projects grow larger and more complex, as it ensures that your application always starts up correctly and that all your shared code is available when it is needed.",
                            "whatToSearch": "javascript circular dependency module fix",
                            "resources": [
                                {
                                    "title": "Circular Dependencies",
                                    "url": "https://nodejs.org/api/modules.html#cycles",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Understanding Local Storage",
                    "goals": [
                        "frontend-dev",
                        "fullstack-dev",
                        "frontend-interviews"
                    ],
                    "difficulty": "beginner",
                    "numberOfHours": 3,
                    "tags": [
                        "Persistent Client Data",
                        "Session State Management",
                        "Browser Security Tokens",
                        "Complex Client Databases"
                    ],
                    "whatToSearch": "JavaScript web storage and cookies tutorial",
                    "preparationIntro": {
                        "intro": "localStorage and sessionStorage persist key-value data in the browser. localStorage survives restarts; sessionStorage clears when tab closes. Cookies are for small data and server exchange.",
                        "points": [
                            "Use localStorage and sessionStorage for client-side persistence.",
                            "Understand when to use cookies vs storage."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Practice saving and retrieving data in the browser",
                            "description": "You must open your browser console and practice using the storage tool to save a piece of information that stays even if you close the window. Your task is to use a specific command to set a label and a value, and then use a matching command to read that value back. You should observe that the computer only stores information as text, so you must use the transformation tool you learned earlier if you want to save a list or an object. You must also try the session version of this tool and notice that the information disappears as soon as you close that specific tab. This activity is vital because it allows your website to remember things about a user, such as their chosen color theme or items in a shopping cart, without needing a database server.",
                            "whatToSearch": "how to use localstorage and sessionstorage in javascript",
                            "resources": [
                                {
                                    "title": "Web Storage",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Manage small pieces of data for server communication",
                            "description": "You are required to practice looking at and creating cookies, which are small files the browser uses to talk to a server. Your task is to use a specific instruction to see the list of cookies currently saved for a website and practice adding a new one with a name and a value. You should observe how you can set a timer for these cookies so they delete themselves after a certain number of hours or days. You must also research why these are different from the storage tools you used before, focusing on the fact that they are automatically sent to the server every time you visit a page. This task is essential for building features like login systems where the server needs to know who you are without you having to enter your password on every single click.",
                            "whatToSearch": "javascript document.cookie tutorial for beginners",
                            "resources": [
                                {
                                    "title": "Cookies",
                                    "url": "https://www.geeksforgeeks.org/javascript-cookies/",
                                    "type": "article"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Web Storage",
                            "url": "https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Storing Data in the Browser",
                            "description": "Web storage provides two main ways to save data directly on a user's computer through their browser. Local storage is permanent and keeps information safe even if the user turns off their computer or restarts the browser. Session storage works exactly the same way but is much more temporary because it is deleted as soon as the user closes the specific tab they are using. Both of these tools are very easy to use and can hold a lot more information than older methods. They are perfect for saving user settings or keeping track of what a person has done on your site during their visit. Learning to use these tools is a basic requirement for creating modern web applications that feel personal and remember the user's choices without requiring them to sign in to an account every time.",
                            "whatToSearch": "difference between localstorage and sessionstorage",
                            "resources": [
                                {
                                    "title": "Local Storage",
                                    "url": "https://www.w3schools.com/js/js_api_web_storage.asp",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Managing Cookies",
                            "description": "Cookies are a very old but still very important way of storing small pieces of information in a browser. Unlike newer storage tools, cookies are designed to be shared with a server. Every time your browser asks a server for a page, it automatically sends all the cookies for that website along with the request. This makes them ideal for security tasks like identifying a user after they have logged in. You can set specific rules for each cookie, such as making sure it only works on secure websites or deciding exactly when it should expire. Because the way you read and write cookies in JavaScript is a bit unusual compared to other features, many developers use small pre-made tools to help them. Understanding cookies is necessary for any project that involves user accounts or secure information exchange with a back-end system.",
                            "whatToSearch": "javascript cookie attributes explained",
                            "resources": [
                                {
                                    "title": "Cookies",
                                    "url": "https://www.geeksforgeeks.org/javascript-cookies/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using IndexedDB",
                            "description": "IndexedDB is a powerful tool built into browsers for storing very large amounts of complex information. While local storage is great for small pieces of text, IndexedDB is like having a full professional database right inside the user's browser. It allows you to store thousands of items and search through them very quickly. This tool is much more complicated to use than other storage methods, but it is the best choice for building applications that need to work without an internet connection or that need to save large files like images and videos. Because it is so advanced, it handles tasks in the background so it does not slow down the rest of your website. Learning to use this tool is a big step toward building sophisticated web applications that can perform difficult data management tasks directly on the user's device.",
                            "whatToSearch": "introduction to indexeddb for beginners",
                            "resources": [
                                {
                                    "title": "IndexedDB",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            section: 8,
            title: 'Error Handling & Debugging',
            description: 'Managing Errors, Debugging, Browser APIs, and Regular Expressions',
            topics: [
                {
                    "title": "Handling Errors Gracefully",
                    "goals": [
                        "frontend-dev",
                        "fullstack-dev",
                        "frontend-interviews"
                    ],
                    "difficulty": "beginner",
                    "numberOfHours": 3,
                    "tags": [
                        "Runtime Protection Strategies",
                        "Custom Error Definition",
                        "Program Execution Cleanup",
                        "Exception Propagation Flow"
                    ],
                    "whatToSearch": "JavaScript error handling best practices try catch",
                    "preparationIntro": {
                        "intro": "Use try/catch/finally to handle runtime errors. throw new Error(\"message\") for custom errors. Extend Error for custom types.",
                        "points": [
                            "Wrap risky code in try/catch.",
                            "Throw meaningful errors with custom messages or types."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Safely wrap risky instructions and clean up tasks",
                            "description": "You must open your browser console and practice using the try and catch blocks to prevent a program from stopping when it hits a mistake. Your task is to write a line of code that you know will fail, such as calling a function that does not exist, and wrap it in a try block. You should observe how the catch block allows you to read the error message instead of letting the program crash. You must also add a finally block and notice that it runs its instructions every single time, whether the code worked perfectly or failed miserably. This activity is vital because it allows you to build software that can recover from unexpected problems, such as a missing file or a user entering the wrong type of data, and ensures that important tasks like closing a connection always happen.",
                            "whatToSearch": "javascript try catch finally example tutorial",
                            "resources": [
                                {
                                    "title": "Error Handling",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling#exception_handling_statements",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Create your own specific error signals",
                            "description": "You are required to practice using the throw keyword to create your own error messages when something is not right in your program. Your task is to write a function that checks if a user's age is a positive number and manually triggers an error if the age is negative. You should observe how the computer treats your custom message exactly like a real system error. Next, you must practice building a custom error category by extending the built-in Error tool. This task is essential for large projects because it allows you to distinguish between different types of problems, such as a database error versus a simple typing mistake by a user. Mastering this skill ensures that your program provides clear and helpful feedback to both the developer and the person using the application.",
                            "whatToSearch": "how to throw custom error in javascript",
                            "resources": [
                                {
                                    "title": "Throw",
                                    "url": "https://www.geeksforgeeks.org/javascript-errors-throw-and-try-to-catch/",
                                    "type": "article"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Error Handling",
                            "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling#exception_handling_statements",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Using try, catch, and finally",
                            "description": "The try-catch-finally structure is the primary way to manage errors that happen while your program is running. The try block contains the instructions you want to execute but suspect might fail. If an error occurs, the computer immediately stops running the try block and jumps to the catch block, which gives you a detailed report about what went wrong, including a message and a 'stack trace' showing exactly where the mistake happened. The finally block is a special section that runs after everything else is done, regardless of whether there was an error or not. This is the perfect place to put 'cleanup' code, such as hiding a loading spinner on a website or closing a data stream. Understanding this flow is a requirement for building professional applications that provide a smooth experience even when things go wrong.",
                            "whatToSearch": "javascript try catch finally flow diagram",
                            "resources": [
                                {
                                    "title": "Try Catch",
                                    "url": "https://www.w3schools.com/js/js_errors.asp",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Throwing Custom Errors",
                            "description": "While JavaScript has many built-in error types for things like math or syntax mistakes, you will often need to create your own errors for logic problems specific to your app. Using the throw keyword, you can create a new Error object with a custom message that describes exactly what happened. For even better organization, you can create custom error classes that inherit from the main Error object. This allows you to tag your errors with specific names, making it much easier for other parts of your program to decide how to fix the problem. For example, you might have one way of handling a 'PaymentError' and a completely different way of handling a 'NetworkError'. Learning to define and trigger these specific signals is a key skill for building complex, reliable systems that are easy to debug and maintain.",
                            "whatToSearch": "extending error class in javascript best practices",
                            "resources": [
                                {
                                    "title": "Throw",
                                    "url": "https://www.geeksforgeeks.org/javascript-errors-throw-and-try-to-catch/",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Understanding Build Tools",
                    "goals": [
                        "frontend-dev",
                        "fullstack-dev",
                        "frontend-interviews"
                    ],
                    "difficulty": "beginner",
                    "numberOfHours": 3,
                    "tags": [
                        "Code Bundling Utilities",
                        "Development Server Setup",
                        "Automation Scripting",
                        "Production Optimization"
                    ],
                    "whatToSearch": "JavaScript build tools Vite and npm scripts tutorial",
                    "preparationIntro": {
                        "intro": "Build tools bundle modules, transpile, and optimize. Vite uses native ES modules in dev for fast HMR. Webpack bundles for production. npm scripts automate tasks.",
                        "points": [
                            "Set up Vite or Webpack for a project.",
                            "Use npm scripts for dev, build, and lint."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create a modern project structure using Vite",
                            "description": "You must open your computer terminal and use a specific command to create a brand new project folder using the Vite tool. Your task is to follow the prompts on your screen to select a name for your application and choose a simple JavaScript template. You should observe how the tool quickly creates all the necessary files and folders for you, including a special file that manages your project settings. Once the folder is created, you must navigate inside it and use the install command to download all the extra code your project needs to run. This activity is vital because it sets up a professional environment where you can write code that updates instantly in your browser every time you save a file, which makes building websites much faster and more enjoyable.",
                            "whatToSearch": "how to start a vite project step by step",
                            "resources": [
                                {
                                    "title": "Build Tools",
                                    "url": "https://vitejs.dev/guide/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Automate project tasks using npm scripts",
                            "description": "You are required to open the main configuration file in your project folder and look for the section labeled scripts. Your task is to identify the different commands used for starting your development server, building your final website, and checking your code for mistakes. You should practice running these commands in your terminal and observe how they perform complex tasks with just a few typed words. You must also try to add your own custom script, such as a command that shows a simple message when it finishes. This task is essential for managing a professional project because it allows you to automate repetitive tasks and ensures that every developer working on the project uses the exact same steps to build and test the software.",
                            "whatToSearch": "how to use npm scripts in package.json",
                            "resources": [
                                {
                                    "title": "npm Scripts",
                                    "url": "https://www.geeksforgeeks.org/what-are-npm-scripts/",
                                    "type": "article"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Build Tools",
                            "url": "https://vitejs.dev/guide/",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Using Vite for Modern Development",
                            "description": "Vite is a modern tool that helps developers build websites much faster than older methods. When you are working on your code, Vite starts a local server that uses the latest browser features to load only the specific files you are currently changing. This means that instead of waiting for your entire project to be rebuilt every time you save, the changes appear on your screen almost instantly. When you are finished and ready to put your website on the internet, Vite uses a different process to bundle all your files together into a small and fast package that works perfectly for users. Learning to use Vite is a requirement for modern web development because it handles all the difficult tasks like organizing your files and optimizing your code automatically, allowing you to focus entirely on building your application.",
                            "whatToSearch": "why use vite for web development",
                            "resources": [
                                {
                                    "title": "Vite Basics",
                                    "url": "https://www.geeksforgeeks.org/what-is-vite/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Understanding Webpack Basics",
                            "description": "Webpack is an older but very powerful tool that takes all your different files—like JavaScript, CSS, and images—and bundles them into a few simple files that a web browser can understand. It uses a starting point called an entry and follows all the links between your files to create a map of your entire project. Webpack uses special tools called loaders to transform your code, such as turning modern JavaScript into an older version that works on every computer. It also uses plugins to perform extra tasks like making your files as small as possible to help your website load faster. While it can be more complicated to set up than newer tools, understanding how Webpack works is very helpful because many of the largest and most famous websites in the world still use it to manage their complex codebases today.",
                            "whatToSearch": "webpack core concepts explained",
                            "resources": [
                                {
                                    "title": "Webpack",
                                    "url": "https://webpack.js.org/concepts/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Using npm Scripts",
                            "description": "npm scripts are short aliases for long and complicated commands that you use while building your software. Instead of typing a long instruction every time you want to start your project, you can save that instruction in your configuration file and give it a simple name like 'start' or 'dev'. You can then run that instruction by typing a very short command in your terminal. This system is very flexible and allows you to chain multiple tasks together, such as checking your code for errors before you build the final version. You can also set up scripts that run automatically before or after other tasks. Mastering these scripts is a key part of becoming a professional developer because it helps you stay organized and makes the process of building and sharing your software much more efficient and reliable.",
                            "whatToSearch": "npm run scripts tutorial for beginners",
                            "resources": [
                                {
                                    "title": "npm Scripts",
                                    "url": "https://www.geeksforgeeks.org/what-are-npm-scripts/",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Debugging JavaScript",
                    "goals": [
                        "frontend-dev",
                        "fullstack-dev",
                        "frontend-interviews"
                    ],
                    "difficulty": "beginner",
                    "numberOfHours": 3,
                    "tags": [
                        "Error Identification Tools",
                        "Code Execution Pausing",
                        "Variable State Inspection",
                        "Log Management Techniques"
                    ],
                    "whatToSearch": "how to debug javascript in chrome devtools",
                    "preparationIntro": {
                        "intro": "Use console.log, warn, error, table, dir for logging. Set breakpoints in DevTools Sources. Step through code, inspect variables, watch expressions.",
                        "points": [
                            "Use console methods effectively.",
                            "Set breakpoints and step through code in DevTools."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Use advanced logging to inspect data structures",
                            "description": "You must open your browser console and practice using more than just the basic log command. Your task is to use the table command to show a list of objects in a clean, readable grid. You should also use the dir command to look at a web element and see every single hidden property it contains. Practice using the time and timeEnd commands to measure exactly how many milliseconds a piece of code takes to run. This activity is vital because better logging helps you find mistakes much faster. You should write down which command is best for looking at a simple message versus which one is best for a complex list of information, as this will save you hours of frustration when your code does not behave as expected.",
                            "whatToSearch": "javascript console.table and console.dir examples",
                            "resources": [
                                {
                                    "title": "Debugging",
                                    "url": "https://developer.chrome.com/docs/devtools/javascript/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Pause your code and inspect it line by line",
                            "description": "You are required to open the Sources tab in your browser tools and practice setting a breakpoint by clicking on a line number in your code. Your task is to trigger your code and observe how it freezes exactly at that line, allowing you to look at the current value of every variable. You must practice using the navigation buttons to step over a line, step into a function, and step out once you are done. You should also try typing the debugger keyword directly into your script to see how it acts as an automatic pause button. This task is essential because it allows you to see exactly what the computer is thinking at every moment. Mastering these tools is the difference between guessing why an error happened and knowing exactly how to fix it.",
                            "whatToSearch": "chrome devtools javascript breakpoints step by step",
                            "resources": [
                                {
                                    "title": "Breakpoints",
                                    "url": "https://www.geeksforgeeks.org/debugging-in-javascript/",
                                    "type": "article"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Debugging",
                            "url": "https://developer.chrome.com/docs/devtools/javascript/",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Using console Methods",
                            "description": "The console is more than just a place to print text; it is a full diagnostic center for your code. While log is the most common tool, you can also use warn to highlight potential issues and error to flag serious failures. For large groups of data, the table tool creates a visual spreadsheet that is much easier to read. You can even group related logs together or track how long a specific task takes to complete using timers. If you are not sure where a function was called from, you can use a trace command to see the full history of the program's path. Learning these specialized commands allows you to keep your debugging organized and helps you identify complex problems in data and performance without having to guess.",
                            "whatToSearch": "javascript console api methods list",
                            "resources": [
                                {
                                    "title": "Console API",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/API/Console",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Setting Breakpoints",
                            "description": "Breakpoints are one of the most powerful tools in a developer's toolkit. Instead of printing messages to the screen, a breakpoint tells the browser to stop the entire program at a specific line. While the code is paused, you can hover your mouse over variables to see their current data, check the call stack to see the order of functions being run, and even change values on the fly to test a potential fix. You can set normal breakpoints, or conditional ones that only trigger when a certain rule is met. Mastering the ability to 'step' through your code line by line is a requirement for any professional role, as it is the only reliable way to find and fix logical errors in large and complex applications.",
                            "whatToSearch": "how to use breakpoints in chrome devtools",
                            "resources": [
                                {
                                    "title": "Breakpoints",
                                    "url": "https://www.geeksforgeeks.org/debugging-in-javascript/",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Using Regular Expressions",
                    "goals": [
                        "frontend-dev",
                        "fullstack-dev",
                        "frontend-interviews"
                    ],
                    "difficulty": "beginner",
                    "numberOfHours": 3,
                    "tags": [
                        "String Pattern Matching",
                        "Text Validation Rules",
                        "Advanced Content Replacement",
                        "Character Set Extraction"
                    ],
                    "whatToSearch": "JavaScript regular expressions for beginners",
                    "preparationIntro": {
                        "intro": "Regular expressions match patterns in strings. Use test() for true/false, match() for matches, replace() for substitution. Flags: g (global), i (ignore case).",
                        "points": [
                            "Create regex with /pattern/ or new RegExp().",
                            "Use test(), match(), and replace()."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Build a pattern to find specific text in a string",
                            "description": "You must open your browser console and practice creating a search pattern using forward slashes. Your task is to write a simple word and use the test command to see if that word exists inside a longer sentence. You should observe how adding a small letter 'i' after your pattern allows the computer to find the word even if the capitalization is different. You must also practice using special symbols like a backslash followed by the letter 'd' to find any digit, or a plus sign to find a group of multiple characters. This activity is vital because it is the most powerful way to check if a user has entered a valid email address, a secure password, or a correctly formatted phone number without writing dozens of complicated if-statements.",
                            "whatToSearch": "javascript regex test method tutorial",
                            "resources": [
                                {
                                    "title": "RegExp",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Extract and swap information using patterns",
                            "description": "You are required to use a pattern to pull out specific pieces of information from a block of text. Your task is to use the match command to find every number in a sentence and save them into a new list. You should observe how adding the letter 'g' to your pattern tells the computer to keep looking until it finds every single match instead of stopping after the first one. Next, you must practice using the replace command to find a specific word and swap it with something else across an entire document. Try to use parentheses in your pattern to 'capture' a piece of text and then use a special dollar sign symbol to move that text to a new position in the replacement. This task is essential for cleaning up data, reformatting dates, or fixing common spelling mistakes across large amounts of text automatically.",
                            "whatToSearch": "javascript regex match and replace examples",
                            "resources": [
                                {
                                    "title": "String match",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/match",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "RegExp",
                            "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Creating and Testing Regex",
                            "description": "Regular expressions, or regex, are like a specialized language for describing patterns in text. You can create these patterns either by wrapping them in slashes or by using a dedicated constructor tool. The most basic way to use them is the test tool, which simply gives you a true or false answer if the pattern is found. You can refine your search using flags: 'i' makes the search ignore uppercase and lowercase differences, while 'g' ensures the computer looks for every occurrence rather than just the first one. Mastering these basic patterns is a requirement for any developer because it is the standard way to validate user input and ensure that the data entering your application is in the correct format before you try to process it.",
                            "whatToSearch": "javascript regex flags and symbols",
                            "resources": [
                                {
                                    "title": "RegExp",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Using match, replace, and split",
                            "description": "Once you have defined a pattern, you can use it to perform complex operations on strings of text. The match tool allows you to extract all parts of a string that fit your description, while the split tool lets you break a long string into a list based on your pattern—for example, splitting a paragraph every time the computer finds a punctuation mark. The replace tool is perhaps the most useful, as it allows you to find patterns and swap them with new text. By using capture groups—marked with parentheses—you can even keep parts of the original text and rearrange them, which is perfect for tasks like changing a date from a day-month format to a month-day format. These tools are the foundation of text processing and data transformation in modern JavaScript applications.",
                            "whatToSearch": "javascript string replace regex capture groups",
                            "resources": [
                                {
                                    "title": "String replace",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/replace",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                }
            ]
        },

        // =========================================================================
        // PHASE 3: ADVANCED JAVASCRIPT (Sections 9-10)
        // =========================================================================
        {
            section: 9,
            title: 'Object-Oriented & Functional JavaScript',
            description: 'Classes, Prototypes, Closures, Higher-Order Functions, and Pure Functions',
            topics: [
                {
                    "title": "Using ES6 Classes",
                    "goals": [
                        "frontend-dev",
                        "fullstack-dev",
                        "frontend-interviews"
                    ],
                    "difficulty": "beginner",
                    "numberOfHours": 3,
                    "tags": [
                        "Object Blueprints",
                        "Instance Initialization",
                        "Functional Inheritance",
                        "Hierarchical Coding Structures"
                    ],
                    "whatToSearch": "JavaScript ES6 classes for beginners",
                    "preparationIntro": {
                        "intro": "ES6 class is syntactic sugar over prototypes. Use class, constructor, methods. extends for inheritance; super() to call parent constructor.",
                        "points": [
                            "Define classes with constructor and methods.",
                            "Use extends and super for inheritance."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Build a blueprint and create instances",
                            "description": "You must open your browser console and practice creating a blueprint for an object using the class keyword. Your task is to write a constructor function inside the class that assigns names to data points like 'name' or 'age' using the 'this' keyword. You should then use the 'new' keyword to create several different people or items based on that single blueprint. Observe how each new object is separate but follows the same rules and has the same functions you defined. This activity is vital because it allows you to create many similar objects without writing the same code over and over, which is the foundation of building organized and scalable software.",
                            "whatToSearch": "how to define a javascript class and constructor",
                            "resources": [
                                {
                                    "title": "Classes",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Create a hierarchy using inheritance and super",
                            "description": "You are required to create a new class that 'borrows' all the features of another class using the extends keyword. Your task is to build a parent class like 'Animal' and a child class like 'Dog'. Inside the child's constructor, you must use the super command to run the parent's setup instructions before adding specific dog-related data. You should observe that the dog object now has access to every function you wrote in the Animal class. This task is essential for building complex systems where different parts of your app share common behaviors but also have their own unique traits, making your code much easier to maintain as it grows.",
                            "whatToSearch": "javascript class inheritance extends super tutorial",
                            "resources": [
                                {
                                    "title": "Inheritance",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/extends",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Classes",
                            "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Creating Classes and Instances",
                            "description": "A class is like a professional architectural drawing for an object. It defines exactly what data an object will hold and what actions it can perform. When you use the 'new' keyword, you are 'instantiating' that class, which means you are building a real object based on those drawings. You can also create static methods, which are functions that belong to the blueprint itself rather than the individual items built from it. Understanding the difference between the blueprint and the final object is a requirement for modern development, as it helps you manage data across your entire application in a way that is predictable and logically grouped.",
                            "whatToSearch": "javascript class vs instance explained",
                            "resources": [
                                {
                                    "title": "Class Basics",
                                    "url": "https://www.w3schools.com/js/js_classes.asp",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using Constructors and Methods",
                            "description": "The constructor is a special function that runs only once: at the exact moment a new object is born. It is used to set up the starting information for that specific object. Methods are functions that live inside the class and describe what the object can do. In modern JavaScript, you can even create private fields by starting a label with a hashtag, which ensures that certain information cannot be changed from outside the object. This is a powerful way to protect your data and ensure that your objects are used exactly as you intended. Mastering these internal tools allows you to build self-contained units of code that are easy to test and reuse in different parts of your project.",
                            "whatToSearch": "javascript class constructor and private fields",
                            "resources": [
                                {
                                    "title": "Constructor",
                                    "url": "https://www.geeksforgeeks.org/javascript-classes/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Implementing Inheritance with extends",
                            "description": "Inheritance allows one class to take on the properties and methods of another, forming a relationship between them. By using the 'extends' keyword, you tell the computer that a specific class is a more specialized version of another. The 'super' keyword is the link between them; it allows the child class to reach up and trigger the parent's setup or use the parent's original functions. This creates a prototype chain, which is a path the computer follows to find information. If the child doesn't have a specific function, it looks at the parent, then the grandparent, and so on. Understanding this hierarchy is essential for building professional frameworks and libraries where shared logic is kept in a central place.",
                            "whatToSearch": "how javascript inheritance works with classes",
                            "resources": [
                                {
                                    "title": "Inheritance",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/extends",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Using Getters and Setters",
                    "goals": [
                        "frontend-dev",
                        "fullstack-dev",
                        "frontend-interviews"
                    ],
                    "difficulty": "beginner",
                    "numberOfHours": 3,
                    "tags": [
                        "Controlled Property Access",
                        "Data Validation Layers",
                        "Computed Value Generation",
                        "Dynamic Key Management"
                    ],
                    "whatToSearch": "JavaScript getters and setters tutorial",
                    "preparationIntro": {
                        "intro": "Getters (get) and setters (set) control property access. Use for computed values, validation, and encapsulation.",
                        "points": [
                            "Define get and set for computed or validated properties.",
                            "Use in classes or object literals."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create smart properties that run code when accessed",
                            "description": "You must open your browser console and practice using the get and set keywords inside an object or a class. Your task is to create a 'fullName' property that is not actually stored as a single piece of data, but instead combines a first name and a last name every time you look at it. You should observe how you can use the getter to perform this calculation automatically. Next, you must write a setter that checks if a value is a valid string before allowing it to be saved to the object. This activity is vital because it allows you to protect your data and ensure that it always stays in the correct format. Understanding these tools helps you build objects that feel simple to use but contain complex logic behind the scenes to keep your information safe and accurate.",
                            "whatToSearch": "how to use javascript getters and setters",
                            "resources": [
                                {
                                    "title": "Getters Setters",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/get",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Getters Setters",
                            "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/get",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Controlling Property Access",
                            "description": "Getters and setters are special functions that allow you to intercept the reading and writing of an object's properties. A getter is a function that gets a value when a property is accessed, which is perfect for 'computed properties'—values that are derived from other data. A setter is a function that sets a value, allowing you to run validation rules before the data is actually updated. For example, if you have a 'temperature' property, a setter could prevent anyone from setting it to a value below absolute zero. Using these tools is a requirement for professional development because they provide a layer of security and logic that keeps your objects from being put into a broken or invalid state by other parts of your program.",
                            "whatToSearch": "javascript getter and setter validation examples",
                            "resources": [
                                {
                                    "title": "Accessors",
                                    "url": "https://www.w3schools.com/js/js_object_accessors.asp",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using Computed Property Names",
                            "description": "Computed property names allow you to use a variable or an expression as a label for an object's property. By wrapping a name in square brackets inside an object literal, you tell the computer to calculate the value of that name before creating the label. This is extremely useful when you are working with data where the label names are not known until the program is actually running. You can use this technique alongside getters and setters to create highly flexible objects that can adapt to different types of information dynamically. Mastering this skill is essential for building modern applications that handle complex data from servers or user inputs where labels might change based on specific choices or settings.",
                            "whatToSearch": "javascript computed property names object literal tutorial",
                            "resources": [
                                {
                                    "title": "Computed Property Names",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Object_initializer#computed_property_names",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Understanding Prototypes",
                    "goals": [
                        "frontend-dev",
                        "fullstack-dev",
                        "frontend-interviews"
                    ],
                    "difficulty": "beginner",
                    "numberOfHours": 3,
                    "tags": [
                        "Object Relationship Chains",
                        "Internal Inheritance Rules",
                        "Shared Behavior Implementation"
                    ],
                    "whatToSearch": "JavaScript prototypes and prototype chain explained",
                    "preparationIntro": {
                        "intro": "Every object has a prototype. The prototype chain determines inheritance: obj.prop looks up obj → prototype → ... → null.",
                        "points": [
                            "Understand the prototype chain.",
                            "Add methods to prototypes for shared behavior."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Investigate the hidden link between objects",
                            "description": "You must open your browser console and practice looking at the 'secret' property that every object carries, often labeled as [[Prototype]]. Your task is to create a simple object and then use a specific command to see its parent. You should observe how the computer follows a trail from your object to a master object, and finally to a value called null. You must also practice creating a new object that specifically uses another object as its base. This activity is vital because it reveals the underlying engine of JavaScript. Understanding this 'chain' is the only way to truly know how the computer finds information when you ask for a label that isn't written directly inside your current object.",
                            "whatToSearch": "how to inspect javascript prototypes in console",
                            "resources": [
                                {
                                    "title": "Prototypes",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Inheritance_and_the_prototype_chain",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Attach shared instructions to the master blueprint",
                            "description": "You are required to add a function to a constructor's prototype so that every object born from it can use that function. Your task is to create a blueprint for a user and then add a 'sayHello' instruction to the blueprint's prototype instead of putting it inside the constructor itself. You should observe that even if you create one hundred users, the computer only saves the 'sayHello' instruction once, but every user can still perform it. This task is essential for building efficient software that doesn't waste memory. You should also research why you should never add your own tools to built-in objects like the standard Array, as this can cause confusing bugs in professional projects.",
                            "whatToSearch": "javascript prototype methods shared behavior example",
                            "resources": [
                                {
                                    "title": "Prototype Methods",
                                    "url": "https://javascript.info/prototype-methods",
                                    "type": "article"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Prototypes",
                            "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Inheritance_and_the_prototype_chain",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Learning the Prototype Chain",
                            "description": "In JavaScript, objects aren't just isolated boxes of data; they are linked together in a hierarchy called the prototype chain. When you ask an object for a piece of information, the computer first checks the object itself. If it doesn't find it there, it looks at the object's parent (its prototype). If it's still not found, it keeps looking up the chain until it reaches the very top or hits a dead end. This is how inheritance works behind the scenes. You can use a specific tool to check if a piece of information belongs directly to an object or if it was inherited from the chain. Understanding this lookup process is a requirement for mastering JavaScript, as it explains how modern classes and common list tools work on every website you visit.",
                            "whatToSearch": "javascript prototype vs __proto__ explained",
                            "resources": [
                                {
                                    "title": "Prototype Chain",
                                    "url": "https://www.geeksforgeeks.org/prototype-in-javascript/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Adding Methods to Prototypes",
                            "description": "Attaching methods to a prototype is a smart way to share behavior among many similar objects. Instead of giving every object its own copy of a function, which takes up a lot of space, you put the function on the prototype where all objects can reach it. This is exactly what the modern 'class' keyword does under the hood. When you call a shared function, the computer uses the 'this' keyword to make sure the function works with the data of the specific object that called it. Learning this pattern is essential for writing high-performance code. It also teaches you the 'rules of the road' for the language—such as why you should be careful not to overwrite the standard tools that come built into the browser.",
                            "whatToSearch": "how javascript classes use prototypes",
                            "resources": [
                                {
                                    "title": "Prototype Methods",
                                    "url": "https://javascript.info/prototype-methods",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Understanding Closures",
                    "goals": [
                        "frontend-dev",
                        "fullstack-dev",
                        "frontend-interviews"
                    ],
                    "difficulty": "beginner",
                    "numberOfHours": 3,
                    "tags": [
                        "Lexical Scope Preservation",
                        "Data Privacy Patterns",
                        "Functional State Management",
                        "Memory Retention Rules"
                    ],
                    "whatToSearch": "JavaScript closures and lexical scope tutorial",
                    "preparationIntro": {
                        "intro": "A closure is a function that captures variables from its enclosing scope. Used for private variables, callbacks, and factories.",
                        "points": [
                            "Understand how closures capture outer variables.",
                            "Use closures for data privacy and factories."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create a function that remembers its original environment",
                            "description": "You must open your browser console and practice writing a function that is defined inside another function. Your task is to create a variable in the outer function, like a counter starting at zero, and return the inner function that increases this number. You should observe that even after the outer function has finished running, the inner function still 'remembers' and can change that counter variable every time you call it. This activity is vital because it demonstrates how JavaScript keeps data alive as long as a function needs it. Understanding this persistent memory is the key to building smart tools that can track their own state without using global variables that might be accidentally changed by other parts of your program.",
                            "whatToSearch": "javascript closure counter example console",
                            "resources": [
                                {
                                    "title": "Closures",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Build a secure data box using private variables",
                            "description": "You are required to practice using a closure to hide a piece of information so that it cannot be seen or changed from the outside. Your task is to write a function that takes a name and returns an object with a tool to read that name, but no tool to change it. You should observe that the original name variable is now 'private'—it exists in the computer's memory, but only your specific tool has the key to reach it. This task is essential for building professional software where you need to protect sensitive information, like a user's password or a secret configuration setting, from being tampered with by other sections of your code or external scripts.",
                            "whatToSearch": "javascript closure private variables pattern",
                            "resources": [
                                {
                                    "title": "Module Pattern",
                                    "url": "https://www.geeksforgeeks.org/javascript-closures/",
                                    "type": "article"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Closures",
                            "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Creating Private Variables",
                            "description": "In JavaScript, a closure is created every time a function is written inside another function. The inner function 'closes over' the variables of the outer function, grabbing onto them and keeping them safe in its own private memory space. Even when the outer function is completely done, these captured variables stay alive as long as the inner function exists. This was the primary way developers created private data before modern classes were invented. It is a highly effective way to encapsulate your code, ensuring that internal details stay internal and reducing the complexity of your application by limiting what different parts of the program can see and touch.",
                            "whatToSearch": "javascript closure vs scope explained",
                            "resources": [
                                {
                                    "title": "Closure Basics",
                                    "url": "https://www.w3schools.com/js/js_function_closures.asp",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using Closures for Data Privacy",
                            "description": "The module pattern is a classic coding style that uses closures to organize code into private and public parts. By using a self-running function, you create a new scope that acts like a walled garden; anything inside it is invisible to the rest of the world. You then choose exactly which tools to 'export' by returning them in an object. These exported tools still have full access to the private data inside the garden, but no one else does. This pattern is widely used in professional libraries and legacy codebases to prevent name clashes and protect the integrity of the software's internal logic. Mastering this concept is a requirement for any developer who wants to understand how to build robust, secure, and well-organized web applications.",
                            "whatToSearch": "javascript module pattern closures tutorial",
                            "resources": [
                                {
                                    "title": "Module Pattern",
                                    "url": "https://www.geeksforgeeks.org/javascript-closures/",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Using Higher-Order Functions",
                    "goals": [
                        "frontend-dev",
                        "fullstack-dev",
                        "frontend-interviews"
                    ],
                    "difficulty": "beginner",
                    "numberOfHours": 3,
                    "tags": [
                        "Functional Logic Composition",
                        "Dynamic Function Factories",
                        "Callback Implementation Patterns",
                        "Code Reusability Strategies"
                    ],
                    "whatToSearch": "JavaScript higher-order functions tutorial for beginners",
                    "preparationIntro": {
                        "intro": "Higher-order functions take or return functions. map, filter, reduce are HOFs. Use for callbacks, factories, and decorators.",
                        "points": [
                            "Pass functions as arguments (callbacks).",
                            "Return functions from functions (factories, currying)."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Practice passing instructions as data to other tools",
                            "description": "You must open your browser console and practice using list tools like map and filter. Your task is to write a small set of instructions—a function—and pass it directly into the map tool to transform a list of numbers. You should observe how the map tool acts as a 'higher-order' manager that takes your instructions and applies them to every item in the list. Next, you must use the setTimeout tool to pass a function that runs after a short delay. This activity is vital because it allows you to write extremely flexible code where the specific behavior can be swapped out easily. Understanding how to treat functions as regular pieces of data that can be passed around is the first step toward mastering professional software architecture.",
                            "whatToSearch": "javascript higher order function map filter examples",
                            "resources": [
                                {
                                    "title": "Higher-Order",
                                    "url": "https://www.freecodecamp.org/news/higher-order-functions-in-javascript/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Build a function factory that generates custom tools",
                            "description": "You are required to write a function that, instead of returning a number or a string, returns a brand new function. Your task is to create a 'multiplier' factory where you provide a number like 2, and the computer gives you back a specialized function that doubles any number it receives. You should observe how the new function 'remembers' the multiplier you chose using the closure concepts you learned earlier. You must practice creating several different tools from this single factory, such as a 'tripler' or a 'quadrupler'. This task is essential for building reusable code patterns and custom logic generators, which are frequently used in modern frameworks to handle complex state and user interactions efficiently.",
                            "whatToSearch": "javascript function factory and currying tutorial",
                            "resources": [
                                {
                                    "title": "Function Factory",
                                    "url": "https://javascript.info/closure",
                                    "type": "article"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Higher-Order",
                            "url": "https://www.freecodecamp.org/news/higher-order-functions-in-javascript/",
                            "type": "article"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Passing Functions as Arguments",
                            "description": "A higher-order function is any function that operates on other functions. The most common use is passing a 'callback'—a set of instructions—to a manager function that decides when and how to run them. This pattern is found everywhere in JavaScript, from handling button clicks with event listeners to processing data with map, filter, and reduce. By passing functions as arguments, you can write generic code that handles the 'how' (like looping through an array) while leaving the 'what' (the specific calculation) to the callback. This separation of concerns is a requirement for building scalable applications, as it prevents you from writing the same logic over and over for slightly different tasks.",
                            "whatToSearch": "how higher order functions work in javascript",
                            "resources": [
                                {
                                    "title": "HOF Basics",
                                    "url": "https://www.geeksforgeeks.org/javascript-higher-order-functions/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Returning Functions from Functions",
                            "description": "When a function returns another function, it creates a powerful pattern called a function factory. This allows you to 'pre-configure' a tool with certain settings and then use that tool later in your program. A related concept is 'currying,' where a function that takes multiple inputs is broken down into a series of functions that each take a single input. You can also create 'decorators'—functions that take an existing tool, add a new feature (like logging or error checking), and return a enhanced version of that tool. Mastering the ability to return functions allows you to build highly sophisticated and specialized logic that can adapt to the specific needs of your application as it runs.",
                            "whatToSearch": "javascript currying and decorators explained",
                            "resources": [
                                {
                                    "title": "Function Factory",
                                    "url": "https://javascript.info/closure",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Writing Pure Functions",
                    "goals": [
                        "frontend-dev",
                        "fullstack-dev",
                        "frontend-interviews"
                    ],
                    "difficulty": "beginner",
                    "numberOfHours": 3,
                    "tags": [
                        "Predictable Logic Patterns",
                        "Immutability Best Practices",
                        "Side Effect Prevention",
                        "Recursive Problem Solving"
                    ],
                    "whatToSearch": "JavaScript pure functions and immutability tutorial",
                    "preparationIntro": {
                        "intro": "Pure functions: same input → same output; no side effects. Immutability: do not mutate inputs. Recursion: functions call themselves with a base case to stop.",
                        "points": [
                            "Avoid side effects (I/O, mutation, global state).",
                            "Prefer immutable updates (spread, filter, map).",
                            "Use recursion with a clear base case."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Practice writing predictable and independent functions",
                            "description": "You must open your browser console and practice writing functions that only rely on the information you give them. Your task is to create a simple math function, like an adder, that does not look at any variables outside of itself and does not change any external data. You should observe that no matter how many times you run the function with the same numbers, the answer is always exactly the same. You must avoid using tools that talk to the internet or change the screen inside these functions. This activity is vital because it makes your code much easier to test and fix, as you never have to worry about a function accidentally breaking a different part of your program.",
                            "whatToSearch": "javascript pure function examples and benefits",
                            "resources": [
                                {
                                    "title": "Pure Functions",
                                    "url": "https://www.freecodecamp.org/news/what-is-a-pure-function-in-javascript-acb887375dfe/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Update data by creating copies instead of changing originals",
                            "description": "You are required to practice a technique called immutability, where you never change an existing list or object. Your task is to use the three-dots 'spread' tool to create a brand new list that contains all the items from an old list plus one new item. You should observe that the original list remains exactly as it was. You must also practice this with objects, creating a new version of a user object with an updated email address while keeping the old object untouched. This task is essential for building modern web apps, especially those using React, because it allows the computer to easily track changes and update the screen efficiently without causing unexpected bugs.",
                            "whatToSearch": "javascript immutable array and object updates spread operator",
                            "resources": [
                                {
                                    "title": "Immutability",
                                    "url": "https://developer.mozilla.org/en-US/docs/Glossary/Immutable",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Solve problems by having a function call itself",
                            "description": "You must practice a logic pattern called recursion, where a function solves a small part of a problem and then calls itself to handle the rest. Your task is to write a function that counts down to zero, ensuring you include a 'stop' rule—known as a base case—so the computer doesn't get stuck in an infinite loop. You should observe how each call to the function waits for the next one to finish. You must practice this by calculating a factorial or flattening a nested list. This exercise is important because it allows you to solve complex problems that involve layers of data, such as folder structures or family trees, using very little code.",
                            "whatToSearch": "javascript recursion base case and recursive step",
                            "resources": [
                                {
                                    "title": "Recursion",
                                    "url": "https://developer.mozilla.org/en-US/docs/Glossary/Recursion",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Pure Functions",
                            "url": "https://www.freecodecamp.org/news/what-is-a-pure-function-in-javascript-acb887375dfe/",
                            "type": "article"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Avoiding Side Effects",
                            "description": "A side effect is any change that a function makes outside of its own internal calculations. This includes changing a global variable, modifying the text on a web page, or even printing a message to the console. Pure functions are designed to avoid these side effects entirely. They are like a closed box: data goes in, a result comes out, and nothing else in the world changes. This makes your code extremely predictable and easy to move around because the function doesn't depend on or interfere with its surroundings. Learning to separate your 'pure' calculation logic from your 'impure' side effects is a requirement for writing high-quality, professional code that is easy to maintain as your project grows.",
                            "whatToSearch": "what are side effects in javascript programming",
                            "resources": [
                                {
                                    "title": "Functional JS",
                                    "url": "https://www.geeksforgeeks.org/pure-functions-in-javascript/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using Immutability",
                            "description": "Immutability is the practice of treating data as something that cannot be changed once it is created. Instead of modifying an existing array using tools like 'push' or 'sort', you create a new array that reflects the changes you want. This might seem like more work, but it prevents a very common type of bug where one part of your program accidentally changes data that another part of the program is currently using. By always returning new copies of data, you make it much easier for the computer to understand when something has changed. This concept is a core pillar of modern state management and is used by almost every major professional web framework to keep data and the user interface in perfect sync.",
                            "whatToSearch": "javascript immutability best practices for arrays and objects",
                            "resources": [
                                {
                                    "title": "Immutability",
                                    "url": "https://developer.mozilla.org/en-US/docs/Glossary/Immutable",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Using Recursion and Base Cases",
                            "description": "Recursion is a powerful alternative to traditional loops. A recursive function solves a problem by breaking it down into a smaller version of itself. Every recursive function must have two parts: a 'base case' that tells the function when to stop, and a 'recursive case' that calls the function again with a slightly different input. While loops are often easier for simple counting, recursion is much better for navigating complex data that has 'layers,' like a set of nested comments on a social media site or a file system with many subfolders. Mastering recursion allows you to write elegant solutions for difficult problems, though you must always be careful to include a base case to avoid crashing the browser.",
                            "whatToSearch": "javascript recursion vs iteration when to use",
                            "resources": [
                                {
                                    "title": "Recursion",
                                    "url": "https://developer.mozilla.org/en-US/docs/Glossary/Recursion",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            section: 10,
            title: 'Design Patterns, Performance, Testing & Best Practices',
            description: 'Common Patterns, Optimization, Testing, Best Practices, and Web Security & Accessibility',
            topics: [
                {
                    "title": "Using Common Design Patterns",
                    "goals": [
                        "frontend-dev",
                        "fullstack-dev",
                        "frontend-interviews"
                    ],
                    "difficulty": "beginner",
                    "numberOfHours": 3,
                    "tags": [
                        "Structured Code Architecture",
                        "Object Instance Control",
                        "Event-Driven Communication",
                        "Software Logic Templates"
                    ],
                    "whatToSearch": "JavaScript design patterns module singleton observer tutorial",
                    "preparationIntro": {
                        "intro": "Module pattern: encapsulate with closures or ES modules. Singleton: one instance. Observer: publish-subscribe for events.",
                        "points": [
                            "Organize code with module pattern.",
                            "Use observer/pub-sub for event-driven logic."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Organize your code into private and public sections",
                            "description": "You must open your browser console and practice using the module pattern to keep your variables safe. Your task is to use a self-running function to create a small 'toolkit' that has private data that cannot be reached directly, but provides public functions to interact with that data. You should observe how this prevents different parts of your program from accidentally changing the same variable names. You must also try the modern 'export' and 'import' method to see how it achieves the same goal of keeping code organized. This activity is vital because it is the standard way professional developers prevent 'name collisions' and ensure that large codebases remain clean and easy to read.",
                            "whatToSearch": "javascript module pattern vs es modules",
                            "resources": [
                                {
                                    "title": "Design Patterns",
                                    "url": "https://www.patterns.dev/posts/classic-design-patterns/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Build a system where objects listen for updates",
                            "description": "You are required to practice the observer pattern, which is how different parts of a website talk to each other without being directly connected. Your task is to create a simple 'event manager' that allows one piece of code to 'subscribe' to a specific message and another piece of code to 'publish' that message. You should observe how the subscriber instantly reacts when the message is sent. This is exactly how the browser handles a user clicking a button or an image finishing its download. This task is essential for building modern, interactive websites where many different components—like a navigation bar and a profile settings page—need to update at the same time when a user changes their name.",
                            "whatToSearch": "javascript observer pattern and pub sub tutorial",
                            "resources": [
                                {
                                    "title": "Observer",
                                    "url": "https://www.patterns.dev/posts/observer-pattern/",
                                    "type": "article"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Design Patterns",
                            "url": "https://www.patterns.dev/posts/classic-design-patterns/",
                            "type": "article"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Implementing Module Pattern",
                            "description": "The module pattern is a blueprint for organizing code so that it is self-contained and does not interfere with the rest of your application. It uses closures to hide internal variables while revealing only the specific functions that other parts of the program need to use. In modern JavaScript, we mostly use ES Modules (import and export) to handle this, but understanding the original closure-based pattern is still a requirement for interviews and working with older code. Mastering this pattern is the first step toward building professional software that is easy to maintain, as it allows you to swap out or fix individual modules without worrying about breaking the entire system.",
                            "whatToSearch": "javascript module pattern encapsulation benefits",
                            "resources": [
                                {
                                    "title": "Module",
                                    "url": "https://www.geeksforgeeks.org/javascript-design-patterns/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using Singleton Pattern",
                            "description": "The singleton pattern is a strategy used to ensure that a specific class only ever creates one single object for your entire application. This is extremely useful for things that should only have one 'source of truth,' such as a global settings file, a user's login session, or a connection to a database. By preventing the creation of multiple copies, you ensure that every part of your app is looking at the exact same data at all times. While it is a very simple pattern to implement, knowing when and why to use it is a mark of an experienced developer who understands how to manage state and memory efficiently in a complex software project.",
                            "whatToSearch": "when to use singleton pattern in javascript",
                            "resources": [
                                {
                                    "title": "Singleton",
                                    "url": "https://www.patterns.dev/posts/singleton-pattern/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Implementing Observer Pattern",
                            "description": "The observer pattern, often called 'Publish-Subscribe,' is a way for objects to communicate without knowing exactly who they are talking to. One object (the subject) maintains a list of 'observers' who want to be notified whenever something interesting happens. When the subject changes, it sends a broadcast to everyone on that list. This is the logic behind every event listener you use in the browser. It is a powerful tool because it keeps your code 'decoupled,' meaning you can add or remove features easily without having to rewrite the core logic. Mastering this pattern is essential for anyone building real-time applications, such as chat rooms or live data dashboards.",
                            "whatToSearch": "javascript observer vs pub sub pattern",
                            "resources": [
                                {
                                    "title": "Observer",
                                    "url": "https://www.patterns.dev/posts/observer-pattern/",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Building Progressive Web Apps (PWA)",
                    "goals": [
                        "frontend-dev",
                        "fullstack-dev",
                        "frontend-interviews"
                    ],
                    "difficulty": "beginner",
                    "numberOfHours": 3,
                    "tags": [
                        "Offline Capability Design",
                        "Installable Web Applications",
                        "Background Process Management",
                        "App Metadata Configuration"
                    ],
                    "whatToSearch": "JavaScript PWA service worker and web worker tutorial",
                    "preparationIntro": {
                        "intro": "PWA: installable, offline-capable web app. Service Worker caches and intercepts requests. Web Worker runs scripts in background. Manifest defines app metadata.",
                        "points": [
                            "Register Service Worker for caching and offline.",
                            "Add manifest.json for installability."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Register a background assistant to manage your data",
                            "description": "You must open your browser console and practice registering a Service Worker, which acts like a personal assistant for your website. Your task is to write a script that checks if the browser supports this tool and then activates a separate file to run in the background. You should observe how this assistant can 'catch' network requests and save copies of your files so the website works even when there is no internet. You must practice the basic 'fetch' instruction inside your assistant file to decide whether to get data from the web or from your saved cache. This activity is vital because it transforms a regular website into a reliable application that stays usable in areas with poor connection.",
                            "whatToSearch": "how to register a service worker in javascript",
                            "resources": [
                                {
                                    "title": "PWA",
                                    "url": "https://web.dev/progressive-web-apps/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Create a digital identity card for your application",
                            "description": "You are required to create a specific JSON file called a manifest that describes your website as if it were a mobile app. Your task is to define the app's name, choose the colors for the theme, and provide links to icons that will appear on a user's home screen. You should also set the 'display' setting to 'standalone' so the browser address bar disappears when the app is opened. You must link this file in the head section of your HTML and observe how the browser now offers an 'Install' button to the user. This task is essential for making your web project feel like a high-quality, professional app that users can keep on their phones alongside their other favorite software.",
                            "whatToSearch": "pwa manifest.json example and requirements",
                            "resources": [
                                {
                                    "title": "Web App Manifest",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/Manifest",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Offload heavy math to a separate background thread",
                            "description": "You must practice using a Web Worker to perform difficult calculations without slowing down your website's interface. Your task is to create a second JavaScript file that performs a long loop and communicate with it using a 'postMessage' system. You should observe how the main website stays smooth and responsive even while the background worker is busy with intense work. You must practice sending data back and forth between the main script and the worker. This exercise is important because it prevents your website from 'freezing' during complex tasks, which is a requirement for building advanced tools like image editors, games, or data processors directly in the browser.",
                            "whatToSearch": "javascript web worker communication postmessage",
                            "resources": [
                                {
                                    "title": "Web Workers",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Using_web_workers",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "PWA",
                            "url": "https://web.dev/progressive-web-apps/",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Using Web Workers",
                            "description": "A Web Worker is a simple way to run JavaScript in the background, separate from the main path that handles the user interface. Normally, if you run a very long calculation, the entire website will freeze until the calculation is finished. A Web Worker allows you to move that work to a different 'thread' so the user can still click buttons and scroll while the work happens. Because they live in a separate space, workers cannot touch the visual elements of the page (the DOM) directly; instead, they send and receive messages to the main script. Mastering workers is a requirement for high-performance web applications, as it ensures a perfectly smooth experience for the user regardless of how much data you are processing.",
                            "whatToSearch": "javascript web worker vs service worker",
                            "resources": [
                                {
                                    "title": "Web Workers",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Using_web_workers",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Using Service Workers",
                            "description": "A Service Worker is a specialized type of worker that acts as a bridge between your browser, your website, and the internet. Once installed, it can stay active even when the website is closed. Its primary job is to manage caching—it intercepts every request for an image or a script and decides whether to download it fresh or use a version already saved on the user's device. This allows for 'offline-first' designs where the app loads instantly. You can choose different strategies, such as checking the network first for news updates or checking the cache first for background images. Learning these strategies is a fundamental skill for modern front-end developers, as it is the secret behind the speed and reliability of modern web apps.",
                            "whatToSearch": "service worker lifecycle and fetch event",
                            "resources": [
                                {
                                    "title": "Service Workers",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Creating a Manifest File",
                            "description": "The manifest file is the blueprint that tells the operating system how to treat your website as an installed application. It is a simple text file that lists metadata like the app's official name, the colors used for the splash screen, and the specific icons used for different devices. Most importantly, it tells the browser that your site is 'installable.' When a user adds your site to their home screen, the manifest ensures it opens in its own window without the browser's typical buttons and address bar, making it indistinguishable from a native app downloaded from an app store. This is a key part of the 'Progressive' in PWA, providing a bridge between the web and the native mobile experience.",
                            "whatToSearch": "pwa manifest display standalone theme color",
                            "resources": [
                                {
                                    "title": "Web App Manifest",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/Manifest",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Optimizing Performance",
                    "goals": [
                        "frontend-dev",
                        "fullstack-dev",
                        "frontend-interviews"
                    ],
                    "difficulty": "beginner",
                    "numberOfHours": 3,
                    "tags": [
                        "Event Execution Control",
                        "DOM Rendering Efficiency",
                        "Resource Loading Strategy",
                        "Application Speed Optimization"
                    ],
                    "whatToSearch": "JavaScript performance optimization debounce throttle lazy loading",
                    "preparationIntro": {
                        "intro": "Debounce delays until events stop; throttle runs at intervals. Batch DOM updates; use documentFragment. Lazy load images and code with import().",
                        "points": [
                            "Debounce input; throttle scroll/resize.",
                            "Reduce DOM reflows; use lazy loading."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Control how often functions run during fast events",
                            "description": "You must open your browser console and practice using a timer to slow down how often a function executes. Your task is to write a 'debounce' tool that waits until a user has finished typing before searching, and a 'throttle' tool that ensures a scroll message only appears once every second. You should observe how these tools prevent the computer from doing unnecessary work hundreds of times per second. You must practice attaching these to a text input and a window scroll event. This activity is vital because it stops your website from lagging or freezing when a user interacts with it quickly, which is a common performance issue in professional web applications.",
                            "whatToSearch": "javascript debounce vs throttle implementation guide",
                            "resources": [
                                {
                                    "title": "Debounce Throttle",
                                    "url": "https://www.geeksforgeeks.org/debouncing-in-javascript/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Batch your visual updates to keep the screen smooth",
                            "description": "You are required to practice adding many elements to a web page at once using a 'document fragment'—a temporary invisible container. Your task is to build a list of one hundred items in memory first and then attach them to the page in a single move. You should observe that this is much faster than adding them one by one, which forces the browser to recalculate the layout every time. You must also research 'layout thrashing' and practice reading all your data first before you start writing updates to the screen. This task is essential for maintaining a high 'frame rate' on your website, ensuring that animations and transitions look fluid and professional to the user.",
                            "whatToSearch": "javascript documentfragment performance benefits",
                            "resources": [
                                {
                                    "title": "DOM Performance",
                                    "url": "https://web.dev/dom-size/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Delay the loading of heavy resources until needed",
                            "description": "You must practice a technique called lazy loading to keep your initial website download small. Your task is to use a specific setting on an image tag that tells the browser only to download the picture when it is about to scroll into view. You should also practice using a dynamic 'import' to load a heavy JavaScript file only when a user clicks a specific button. You must observe your browser's network tab to see these files appearing only when requested. This exercise is important because it significantly improves the 'First Contentful Paint'—the speed at which a user first sees your website—making it feel much more responsive on mobile devices and slow networks.",
                            "whatToSearch": "javascript lazy loading images and dynamic imports",
                            "resources": [
                                {
                                    "title": "Lazy Loading",
                                    "url": "https://www.geeksforgeeks.org/lazy-loading-in-javascript/",
                                    "type": "article"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Performance",
                            "url": "https://developer.mozilla.org/en-US/docs/Web/Performance",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Using Debouncing and Throttling",
                            "description": "Debouncing and throttling are techniques used to control the rate at which a function is executed in response to frequent events like typing, scrolling, or resizing a window. Debouncing works by waiting for a period of silence; for example, a search function only runs after the user has stopped typing for 300 milliseconds. Throttling, on the other hand, ensures a function runs at most once every set interval, like updating a scroll progress bar once every 100 milliseconds. Mastering these patterns is a requirement for building professional interfaces because they protect your server and the user's computer from being overwhelmed by too many requests or calculations happening at the same time.",
                            "whatToSearch": "javascript debounce and throttle use cases",
                            "resources": [
                                {
                                    "title": "Debounce Throttle",
                                    "url": "https://www.geeksforgeeks.org/debouncing-in-javascript/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Optimizing DOM Manipulation",
                            "description": "Every time you change the content of a web page, the browser has to perform expensive calculations called 'reflow' and 'repaint' to figure out where everything goes and draw the pixels. To keep your app fast, you should minimize these actions by batching your updates. Using tools like document fragments or virtual DOM libraries allows you to make many changes in memory and apply them all at once. You should also use 'requestAnimationFrame' for any code that changes the screen visually, as it syncs your code with the browser's refresh rate. Understanding how the browser renders a page is essential for avoiding 'jank'—stuttery movements that make a website feel broken or low-quality.",
                            "whatToSearch": "javascript reflow and repaint performance",
                            "resources": [
                                {
                                    "title": "DOM Performance",
                                    "url": "https://web.dev/dom-size/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using Lazy Loading",
                            "description": "Lazy loading is an optimization strategy that delays the loading of non-critical resources at page load time. Instead, these resources are loaded at the moment they are needed. This can be applied to images using the 'loading' attribute or to JavaScript code using dynamic imports. By only loading what is necessary for the initial view, you reduce the amount of data the user has to download and the amount of work the browser has to do to get the page ready. This is one of the most effective ways to improve your website's performance scores and provides a much better experience for users on mobile phones, as they don't have to wait for the entire application to download before they can start reading.",
                            "whatToSearch": "how to implement lazy loading in modern web apps",
                            "resources": [
                                {
                                    "title": "Lazy Loading",
                                    "url": "https://www.geeksforgeeks.org/lazy-loading-in-javascript/",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Testing JavaScript Code",
                    "goals": [
                        "frontend-dev",
                        "fullstack-dev",
                        "frontend-interviews"
                    ],
                    "difficulty": "beginner",
                    "numberOfHours": 3,
                    "tags": [
                        "Automated Quality Assurance",
                        "Unit Testing Frameworks",
                        "Mocking and Spying",
                        "Test Driven Development"
                    ],
                    "whatToSearch": "JavaScript Jest testing tutorial for beginners",
                    "preparationIntro": {
                        "intro": "Use Jest for unit tests: describe, it, expect. TDD: write failing tests first, then implement. Mock with jest.fn() and jest.mock().",
                        "points": [
                            "Write unit tests with Jest.",
                            "Practice TDD: test first, implement second."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Set up a testing environment and write your first check",
                            "description": "You must open your computer terminal and use the installation tool to add Jest to your project. Your task is to create a small file that contains a simple function, like one that adds two numbers together, and a matching test file. You should write an instruction that tells the computer exactly what result you expect to see. You must observe the terminal as it runs the test and shows you a green checkmark if the math is correct, or a red error message if it is not. This activity is vital because it allows you to verify that your code works perfectly without having to manually check it every time you make a change, which is a requirement for building professional, reliable software.",
                            "whatToSearch": "how to setup jest and write a simple unit test",
                            "resources": [
                                {
                                    "title": "Testing",
                                    "url": "https://jestjs.io/docs/getting-started",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Create fake versions of complex dependencies",
                            "description": "You are required to practice using 'mocks'—fake versions of functions or modules—to test your code in isolation. Your task is to use the specific Jest mock tool to simulate a function that normally talks to a database or the internet. You should observe how you can force this fake function to return a specific answer or just watch to see if it was called correctly. You must practice checking how many times the fake function was triggered and what information was sent to it. This task is essential because it allows you to test your logic even when the rest of the system is not available, ensuring that your specific piece of code is doing its job exactly as intended.",
                            "whatToSearch": "jest.fn and jest.mock tutorial with examples",
                            "resources": [
                                {
                                    "title": "Jest Mocks",
                                    "url": "https://jestjs.io/docs/mock-functions",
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
                            "title": "Writing Unit Tests with Jest",
                            "description": "Unit testing is the process of checking the smallest possible pieces of your code, like individual functions, to make sure they work correctly. Jest is the most popular tool for this because it provides a very readable language for writing these checks. You use grouping blocks to organize your tests and 'expect' statements to define the correct outcome. You can also set up 'before' and 'after' instructions to prepare your data or clean up the environment after a test finishes. Mastering unit tests is a requirement for working on professional teams because it provides a safety net that catches bugs before they ever reach the user, saving countless hours of manual debugging and fixing.",
                            "whatToSearch": "jest describe it expect matchers explained",
                            "resources": [
                                {
                                    "title": "Jest Expect",
                                    "url": "https://jestjs.io/docs/expect",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Using Test-Driven Development",
                            "description": "Test-Driven Development, or TDD, is a professional workflow where you write your test before you write the actual code. It follows a simple 'Red-Green-Refactor' cycle: first, you write a test that fails (Red); next, you write just enough code to make that test pass (Green); and finally, you clean up your code to make it look professional (Refactor). This strategy is incredibly effective because it forces you to think deeply about how your code should behave before you start typing. It results in software that is much better designed and has fewer hidden bugs. Learning TDD is a major milestone in a developer's career, as it shifts your focus from just making things work to making things work correctly and reliably.",
                            "whatToSearch": "tdd red green refactor cycle explained",
                            "resources": [
                                {
                                    "title": "TDD",
                                    "url": "https://www.geeksforgeeks.org/test-driven-development-tdd/",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Following Best Practices",
                    "goals": [
                        "frontend-dev",
                        "fullstack-dev",
                        "frontend-interviews"
                    ],
                    "difficulty": "beginner",
                    "numberOfHours": 3,
                    "tags": [
                        "Code Quality Standards",
                        "Automated Style Enforcement",
                        "Naming Convention Rules",
                        "Professional Project Structure"
                    ],
                    "whatToSearch": "JavaScript clean code and linting best practices",
                    "preparationIntro": {
                        "intro": "Use consistent naming (camelCase, UPPER_SNAKE for constants), ESLint for linting, Prettier for formatting. Write small, focused functions.",
                        "points": [
                            "Use ESLint and Prettier in your projects.",
                            "Follow naming conventions and keep functions small."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Set up automated tools to check and fix your code",
                            "description": "You must open your computer terminal and install the ESLint and Prettier tools into your project. Your task is to create a configuration file that tells these tools exactly which rules to follow, such as requiring semicolons or using single quotes. You should observe how the computer highlights mistakes in your editor before you even run the code. You must practice using the automatic 'fix' command to let the computer clean up your formatting and fix simple errors for you. This activity is vital because it ensures your code looks professional and follows the same standards used by top engineering teams worldwide, making it much easier for others to read and contribute to your work.",
                            "whatToSearch": "how to setup eslint and prettier in vscode tutorial",
                            "resources": [
                                {
                                    "title": "ESLint",
                                    "url": "https://eslint.org/docs/latest/user-guide/getting-started",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Apply professional naming and structure to your logic",
                            "description": "You are required to review your existing scripts and rename your variables and functions according to industry standards. Your task is to use 'camelCase' for standard names and 'PascalCase' for your blueprints, ensuring every name clearly describes what the data is for. You should also practice breaking down long, complex functions into several smaller ones that each handle only one specific task. You must observe how this 'single responsibility' approach makes your code much easier to test and understand. This task is essential for building real-world software because it reduces the mental effort required to navigate your project and prevents the 'spaghetti code' mess that often leads to difficult bugs.",
                            "whatToSearch": "clean code javascript naming conventions examples",
                            "resources": [
                                {
                                    "title": "Best Practices",
                                    "url": "https://www.w3schools.com/js/js_best_practices.asp",
                                    "type": "article"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Best Practices",
                            "url": "https://www.w3schools.com/js/js_best_practices.asp",
                            "type": "article"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Writing Clean and Readable Code",
                            "description": "Clean code is not just about making things work; it is about making your logic crystal clear to anyone who reads it—including your future self. This involves using meaningful names instead of vague ones like 'x' or 'data', and avoiding 'magic numbers' by saving them into clearly labeled constants. You should also practice 'early returns,' where you check for errors at the start of a function and exit immediately if something is wrong, which prevents your code from being buried deep inside many layers of brackets. Mastering these readability habits is a requirement for any developer who wants to work in a professional environment, as it ensures the software is sustainable and easy to update over time.",
                            "whatToSearch": "javascript clean code principles for beginners",
                            "resources": [
                                {
                                    "title": "Clean Code",
                                    "url": "https://www.geeksforgeeks.org/javascript-best-practices/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using Linters and Formatters",
                            "description": "Linters and formatters are your first line of defense against bugs and messy code. A linter like ESLint analyzes your code while you type to find potential errors, such as variables that are never used or logic that could lead to a crash. A formatter like Prettier focuses on the 'look' of your code, automatically adjusting spaces, tabs, and line breaks so that every file in your project follows the exact same style. Using these tools together is a standard practice that saves developers from wasting time arguing about formatting and allows them to focus on solving actual problems. Learning to integrate these into your daily workflow is a key step in moving from a student to a professional developer.",
                            "whatToSearch": "difference between linting and formatting javascript",
                            "resources": [
                                {
                                    "title": "ESLint",
                                    "url": "https://eslint.org/docs/latest/user-guide/getting-started",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Building Real-World Projects",
                            "description": "The best way to solidify all your JavaScript skills is to apply them to a complete, real-world project. This means moving beyond small exercises and building functional applications like a weather dashboard, a task manager, or a personal portfolio site. During this process, you should use everything you have learned: organize your code with modules, manage data with fetch and local storage, ensure performance with debouncing, and write tests to confirm everything works. You should also use version control to track your progress. Completing these projects not only proves your technical ability but also creates a professional portfolio that you can show to potential employers to demonstrate your readiness for a full-stack or front-end role.",
                            "whatToSearch": "vanilla javascript project ideas for portfolio",
                            "resources": [
                                {
                                    "title": "Project Ideas",
                                    "url": "https://www.geeksforgeeks.org/top-javascript-projects/",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Web Security & Accessibility",
                    "goals": [
                        "frontend-dev",
                        "fullstack-dev",
                        "frontend-interviews"
                    ],
                    "difficulty": "beginner",
                    "numberOfHours": 3,
                    "tags": [
                        "Data Sanitization",
                        "Inclusive Design Patterns",
                        "Cross-Site Attack Prevention",
                        "Search Visibility Optimization"
                    ],
                    "whatToSearch": "web security XSS CSRF and accessibility best practices",
                    "preparationIntro": {
                        "intro": "Prevent XSS: escape output; use textContent over innerHTML for user input. Prevent CSRF: use tokens. Accessibility: semantic HTML, ARIA, keyboard nav.",
                        "points": [
                            "Sanitize user input and escape output.",
                            "Use semantic HTML and ARIA for accessibility."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Protect your website from malicious scripts",
                            "description": "You must open your browser console and practice the difference between adding text to a page safely versus unsafely. Your task is to try using the 'innerHTML' tool to add a piece of text that looks like a script and observe how the browser might try to run it. You must then switch to using 'textContent' and observe how the computer now treats everything as plain words, rendering the script harmless. This activity is vital because it prevents a common attack called XSS, where hackers try to steal user information by sneaking their own code into your website through search bars or comment sections. Learning to always treat user-provided data as potentially dangerous text is a requirement for any professional developer.",
                            "whatToSearch": "how to prevent xss in vanilla javascript",
                            "resources": [
                                {
                                    "title": "Web Security",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/Security",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Make your website usable for everyone",
                            "description": "You are required to review your HTML and ensure it uses the correct 'semantic' labels, such as using a button tag for a clickable action instead of a generic box. Your task is to navigate your website using only your keyboard's Tab and Enter keys to see if you can reach every section. You should also practice adding 'aria-labels' to icons that don't have text so that people using screen readers can understand what the icon does. You must observe how the computer uses these extra notes to describe the page out loud. This task is essential for building inclusive software that is accessible to people with disabilities, which is not only a best practice but often a legal requirement for professional websites.",
                            "whatToSearch": "web accessibility basics for developers",
                            "resources": [
                                {
                                    "title": "WAI-ARIA",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Web Security",
                            "url": "https://developer.mozilla.org/en-US/docs/Web/Security",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Preventing XSS and CSRF",
                            "description": "XSS (Cross-Site Scripting) happens when a website accidentally displays raw code provided by a user, allowing a hacker to run their own script in someone else's browser. To stop this, you must always 'sanitize' or 'escape' any data that comes from the outside before showing it. CSRF (Cross-Site Request Forgery) is a different attack where a malicious site tricks a user's browser into performing an action on a different site where they are logged in, like changing a password. You prevent this by using secure tokens and specific cookie settings that tell the browser only to trust requests that come directly from your own pages. Understanding these two threats is a fundamental requirement for building any application that handles private user data.",
                            "whatToSearch": "xss vs csrf security explained",
                            "resources": [
                                {
                                    "title": "Security Basics",
                                    "url": "https://www.geeksforgeeks.org/web-security/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Implementing Accessibility (a11y)",
                            "description": "Accessibility, often shortened to 'a11y', is the practice of making sure your website can be used by everyone, including people who cannot see the screen clearly or cannot use a mouse. This starts with using the correct HTML tags for the right job, which gives the browser built-in knowledge about how an element should behave. For more complex features, you use 'ARIA' roles and labels to provide extra context to assistive technologies like screen readers. You must also ensure that every interactive part of your site can be used with a keyboard alone. Building with accessibility in mind from the start leads to better-organized code and a much better experience for all users, regardless of how they interact with their devices.",
                            "whatToSearch": "accessibility checklist for web developers",
                            "resources": [
                                {
                                    "title": "WAI-ARIA",
                                    "url": "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Optimizing for SEO",
                            "description": "Search Engine Optimization (SEO) is the process of making your website easy for search engines like Google to find and understand. This involves using clear headings, descriptive page titles, and 'meta' tags that summarize what your content is about. It is also important to ensure that your website's main information is written in a way that search engine 'crawlers' can read easily, rather than hiding it all inside complex scripts that only run after the page loads. By providing a clear structure and helpful descriptions for your images and links, you not only help search engines rank your site higher but also make it more useful for real people who are looking for the information you provide.",
                            "whatToSearch": "seo best practices for javascript websites",
                            "resources": [
                                {
                                    "title": "SEO Basics",
                                    "url": "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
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
