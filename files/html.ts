import { Roadmap } from '@/types/roadmap';

export const htmlRoadmap: Roadmap = {
    slug: 'html',
    title: 'HTML Roadmap',
    description: 'Learn how to build the structure of web pages with HTML: headings, links, images, forms, and more.',
    type: 'technology',
    introduction: {
        whatIs: 'HTML (HyperText Markup Language) is the standard language for creating web pages. It uses tags to define structure—headings, paragraphs, links, images, forms—so browsers know how to display content. Every website you visit is built with HTML.',
        whyNeeded: 'HTML is the foundation of every web page. Whether you are building a blog, a portfolio, or a full web app, you need HTML to define the content structure. Learning it the right way—with semantic markup, accessibility, and modern practices—sets you up for success in front-end development.',
        technologies: ['Semantic Markup', 'Forms & Validation', 'Accessibility', 'SEO'],
        introStatement: 'Follow this step-by-step roadmap to master HTML from basics to accessibility and SEO—with clear preparation steps and MDN resources for each topic.',
    },
    seo: {
        title: 'Learn HTML the Right Way – HTML Roadmap for Beginners | Coders.sh',
        description: 'Learn HTML the right way with this beginner-friendly HTML roadmap. Covers tags, semantic HTML, forms, accessibility, and real projects.',
        keywords: [
            'HTML roadmap',
            'learn HTML',
            'HTML tutorial',
            'HTML for beginners',
            'HTML course',
            'HTML learning path',
            'HTML basics',
            'web development HTML',
        ],
        faqs: [
            {
                question: 'What is HTML and why should I learn it first?',
                answer: 'HTML (HyperText Markup Language) is the foundation of every website — it defines the structure and meaning of content (headings, paragraphs, links, images, forms, etc.). Learning HTML first gives you the skeleton before adding CSS (looks) or JavaScript (behavior). It’s the easiest entry point into web development.',
            },
            {
                question: 'How long does it take to learn HTML properly?',
                answer: 'With this 8-week roadmap (≈50–55 hours total), most beginners finish the core in 4–6 weeks with 5–10 hours/week. You can grasp basics (structure, links, images, forms) in 2–3 weeks, but semantic HTML, accessibility, and SEO take longer to master deeply.',
            },
            {
                question: 'Do I need any prior programming knowledge to start this roadmap?',
                answer: 'No. This roadmap starts from zero — no coding experience is required. It’s designed for complete beginners. All you need is a computer, a text editor (like VS Code), and a browser.',
            },
            {
                question: 'What tools do I need to follow this HTML roadmap?',
                answer: 'Just three things: 1) A free code editor (VS Code is recommended), 2) Any modern browser (Chrome, Firefox, Edge), 3) Internet access for MDN docs and free resources. No expensive software or servers needed.',
            },
            {
                question: 'Will this roadmap teach me enough to build real websites?',
                answer: 'Yes — by the end you’ll build complete, semantic, accessible HTML pages (portfolio, blog, forms, etc.) with good structure, images, media, forms, and SEO basics. You’ll have a strong foundation to add CSS and JavaScript later.',
            },
            {
                question: 'Is HTML still relevant in 2025–2026 with all the frameworks?',
                answer: 'Absolutely. Every React, Vue, Angular, Svelte, or Next.js app ultimately outputs HTML. Understanding semantic HTML, accessibility, forms, and SEO deeply makes you much better at using any framework — and many jobs still test raw HTML knowledge.',
            },
            {
                question: 'Why is there so much focus on accessibility and semantics?',
                answer: 'Modern web development requires inclusive sites (WCAG standards). Semantic HTML improves SEO, screen-reader support, keyboard navigation, and maintainability. Companies increasingly ask accessibility questions in interviews — this roadmap prepares you early.',
            },
            {
                question: 'Do I need to memorize all HTML tags?',
                answer: 'No — just the important ones (headings, lists, links, images, forms, semantic tags like header/nav/main/article). MDN is your reference. The roadmap teaches you how and when to use them, not rote memorization.',
            },
            {
                question: 'Should I do the preparation steps or just read the theory?',
                answer: 'Always do the preparation steps and build small pages every week. Hands-on practice (creating files, opening DevTools, testing links/forms) is what makes HTML stick — reading alone won’t.',
            },
            {
                question: 'Can I skip weeks or jump to forms/SEO?',
                answer: 'Not recommended. Weeks build on each other (structure → lists/links → media → tables/semantics → forms → advanced features → accessibility/SEO). Skipping early weeks makes later topics harder and creates gaps.',
            },
            {
                question: 'After finishing this HTML roadmap, what should I learn next?',
                answer: 'CSS (styling & layouts — Flexbox/Grid), then responsive design (media queries), then JavaScript basics (DOM manipulation, events). After that, choose a path: frontend frameworks (React/Vue), or full-stack (Node.js, databases).',
            },
            {
                question: 'Will this roadmap help me pass frontend developer interviews?',
                answer: 'Yes — many interviews still include HTML questions: semantic structure, forms, accessibility (alt text, labels, ARIA), SEO basics, and building small layouts. Completing this + building a portfolio page will give you a strong edge.',
            }
        ],
    },
    goalWhy: {
        'frontend-dev': 'As a frontend developer, HTML forms the unbreakable core foundation of every single web page you will ever build. It provides the essential structure and semantic meaning through elements like headings, paragraphs, lists, images, links, forms, buttons, sections, articles, navigation, and footers, allowing browsers to interpret and display content accurately and meaningfully. Without strong HTML, CSS styling and JavaScript interactivity have no reliable target to attach to, leading to fragile code. Mastering HTML deeply enhances accessibility practices, boosts search engine optimization through proper semantics and metadata, ensures better cross-browser consistency, improves long-term maintainability, and dramatically simplifies working with modern frameworks such as React, Vue, Angular, Svelte, or Next.js by helping you understand the resulting DOM structure and component rendering.',
        'backend-dev': 'As a backend developer, you do not need to learn HTML in depth. Most backend work focuses on APIs, business logic, databases, authentication, and system design. While you may occasionally interact with templates or serve markup, this does not require strong HTML knowledge. A high-level awareness is sufficient, and deep understanding of HTML structure or semantics is not expected for backend roles.',  
        'fullstack-dev': 'As a fullstack developer, you handle both server-side logic and client-facing interfaces, where the visible user experience always starts with HTML as the foundational layer. Learning HTML thoroughly equips you to build complete, cohesive applications from server-generated markup to client-side enhancements, understand the entire rendering pipeline including SSR, hydration, and static generation, debug layout or accessibility issues across the stack, and write cleaner templates or components that bridge backend data with frontend presentation. This knowledge reduces friction when switching contexts, improves your ability to optimize performance through semantic structure, supports better SEO practices in full applications, and makes frameworks like Next.js, Nuxt, or Remix feel far more intuitive and less mysterious.',
        'mobile-dev': 'As a mobile developer, many apps incorporate web-based content through WebViews, hybrid screens, in-app browsers, rich push notifications, onboarding flows, or embedded HTML for emails, help sections, and dynamic marketing pages. Strong HTML skills allow you to craft, customize, and troubleshoot this web content efficiently within native environments like React Native, Flutter WebView plugins, or native WebView components on iOS and Android. You can ensure consistent rendering, handle responsive design considerations, fix cross-platform quirks, optimize loading performance for mobile networks, improve accessibility in hybrid features, and collaborate better with web teams when integrating web experiences into your mobile apps.',
        'data-analyst': 'As a data analyst, you do not need to learn HTML. Most reporting, dashboards, and visualizations are created using BI tools and notebooks that handle structure and presentation for you. Your focus is on data analysis, insights, and storytelling rather than markup. Any interaction with HTML-based outputs remains abstracted by tools, and only a very high-level awareness is sufficient.',
        'data-engineer': 'As a data engineer, HTML is not a required skill. Your primary responsibilities revolve around data pipelines, storage, transformations, and reliability. Automated reports or dashboards typically rely on predefined templates or tools that manage markup internally. You are not expected to write or manage HTML directly, and a conceptual understanding is more than enough.',
        'ml-engineer': 'As an ML engineer, you do not need to learn HTML. Model development, experimentation, and deployment are the core focus, while demo interfaces and dashboards are usually generated by frameworks that abstract away markup details. You may configure or use these tools, but writing or understanding HTML in depth is not expected for ML engineering roles.',
        'frontend-interviews': 'As someone preparing for frontend interviews, expect deep questions on HTML fundamentals because interviewers use it to evaluate core web knowledge: semantic markup for SEO and accessibility, proper heading hierarchy, form element usage and validation, landmark roles, ARIA attributes when necessary, common anti-patterns like div soup, table semantics for data, and how HTML interacts with CSS selectors and JavaScript DOM manipulation. Solid HTML mastery helps you excel in live coding challenges, whiteboard discussions about page structure, accessibility audits, performance optimization talks, and behavioral questions on best practices, giving you a strong edge in competitive frontend roles at top companies.',
        'backend-interviews': 'For backend interviews, you are not expected to know HTML in depth. Interview discussions focus on APIs, databases, authentication, system design, scalability, and backend architecture. While topics like request–response flow, form handling, CSRF, or XSS may come up conceptually, you do not need hands-on HTML knowledge to answer them. A high-level understanding of how servers interact with clients is sufficient, and interviewers do not test HTML syntax or markup skills for backend roles.',
        'data-interviews': 'For data interviews, HTML knowledge is not required. Interviewers primarily evaluate your ability to analyze data, write SQL, apply statistics, build models, and communicate insights clearly. When dashboards or reports are discussed, the focus is on interpretation, business impact, and decision-making—not on markup or presentation-layer implementation. Any HTML involved is abstracted by tools, and a conceptual awareness is enough.',
    },
    sections: [
        {
            section: 1,
            "topics": [
                {
                    "title": "Getting Started with HTML",
                    "goals": ["frontend-dev", "fullstack-dev", "mobile-dev", "frontend-interviews"],
                    "difficulty": "beginner",
                    "numberOfHours": 5,
                    "preparationIntro": {
                        "intro": "HTML is the standard language used to create the structure of a webpage. It works by using tags to label different types of content so that web browsers know how to display text, images, and links correctly.",
                        "points": ["Follow these easy steps and start building from day one."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Install Visual Studio Code and Live Server",
                            "description": "Download and install Visual Studio Code, which is the industry-standard editor for web development. Once installed, search for and add the 'Live Server' extension. This professional tool automatically refreshes your browser every time you save your HTML file, allowing you to see your changes instantly without manual clicking. This setup mimics the real-world workflow used by software engineers to build and test websites efficiently.",
                            "whatToSearch": "How to install VS Code and Live Server extension",
                            "resources": [{ "title": "Download Visual Studio Code", "url": "https://code.visualstudio.com/" }]
                        },
                        {
                            "title": "Create and structure your first project file",
                            "description": "Create a dedicated folder on your computer for your coding projects. Inside this folder, create a new file named index.html. The name 'index' is a standard convention that tells web servers this is the main entry point of your website. Open this file in your editor and type a simple heading like <h1>My First Project</h1>. Saving this file correctly is the first step in managing a professional codebase.",
                            "whatToSearch": "How to create an index.html file in VS Code",
                            "resources": [{ "title": "Creating your first HTML file", "url": "https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web/HTML_basics#so_what_is_html" }]
                        },
                        {
                            "title": "Launch your site and inspect the code",
                            "description": "Right-click your index.html file in VS Code and select 'Open with Live Server'. Your browser will open a new tab showing your work. To see the underlying structure, right-click your heading on the page and select 'Inspect'. This opens the browser's Developer Tools, an essential environment where you can view the live HTML tree. Learning to navigate this tool is a fundamental skill for debugging and understanding how websites are built.",
                            "whatToSearch": "How to use Chrome DevTools to inspect HTML elements",
                            "resources": [{ "title": "Viewing the source code", "url": "https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web/HTML_basics" }]
                        },
                        {
                            "title": "Test live changes in the browser",
                            "description": "While your site is open in the browser, go back to your editor and add a paragraph tag <p> with some text. Watch how the browser updates automatically. Then, in the browser's Developer Tools, try double-clicking your text and changing it directly in the window. Although these browser-side changes disappear when you refresh, this practice helps you understand how the browser interprets and renders your HTML instructions in real-time.",
                            "whatToSearch": "How to edit HTML live in browser developer tools",
                            "resources": [{ "title": "HTML Basics on MDN", "url": "https://developer.mozilla.org/en-US/docs/Learn/HTML/Introduction_to_HTML/Getting_started" }]
                        },
                        {
                            "title": "Research professional tag usage on MDN",
                            "description": "Visit the Mozilla Developer Network (MDN) and bookmark the HTML elements reference page. Professional developers do not memorize every tag; they use this documentation to look up the correct usage and attributes for specific elements. Spend time searching for tags you have used, like <h1> or <p>, to see the technical details and best practices recommended by the global web development community.",
                            "whatToSearch": "MDN HTML element reference guide",
                            "resources": [
                                { "title": "MDN HTML documentation", "url": "https://developer.mozilla.org/en-US/docs/Web/HTML" },
                                { "title": "Introductory guide to HTML tags", "url": "https://developer.mozilla.org/en-US/docs/Learn/HTML/Introduction_to_HTML/Getting_started" }
                            ]
                        }
                    ],
                    "preparationSlug": "html/intro",
                    "resources": [{ "title": "Getting Started", "url": "https://developer.mozilla.org/en-US/docs/Learn/HTML/Introduction_to_HTML/Getting_started", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "What is HTML and why does it matter?",
                            "description": "HTML, or HyperText Markup Language, is the essential foundation of every website on the internet. It is not a programming language that handles logic; instead, it is a markup language used to define the organization of information. When you write HTML, you are providing instructions to the browser about the priority and type of information present. For example, by using specific tags, you tell the browser that a piece of text is a primary heading rather than a standard paragraph. This organization is critical for several reasons. First, it allows browsers to render content in a readable format. Second, it is vital for accessibility; screen readers use these tags to explain the page to users with visual impairments. Third, search engines like Google use HTML structure to index your site, which determines how easily people can find your content online. Understanding this structure is the first step in becoming a web developer because every other technology, such as CSS for styling or JavaScript for interactivity, relies on a well-constructed HTML document to function correctly.",
                            "whatToSearch": "Why is HTML important for web development",
                            "numberOfHours": 2,
                            "resources": [{ "title": "What is HTML?", "url": "https://developer.mozilla.org/en-US/docs/Learn/HTML/Introduction_to_HTML/Getting_started#what_is_html", "type": "documentation" }],
                            "tags": ["What is HTML and Why It Matters", "Understanding Basic HTML Tags", "How Browsers Read HTML Code"]
                        },
                        {
                            "title": "Why we use HTML",
                            "description": "The reason we use HTML is to give content a clear structure and a defined meaning that both humans and machines can understand. Without these tags, a browser would see a website as one long, confusing string of text. By applying the correct HTML tags, you help people who use assistive technologies like screen readers to navigate your site effortlessly. Additionally, search engines like Google rely on your HTML to figure out what your page is about, which directly affects your search rankings. Using HTML also makes it much easier to apply colors, fonts, and layouts later with CSS, because you have already organized your content into logical containers. It ensures your website works correctly across different devices, from large desktop monitors to small smartphone screens, by providing a reliable framework that every modern browser is designed to interpret. This makes your web pages more professional, searchable, and accessible to the widest possible audience.",
                            "whatToSearch": "Benefits of using semantic HTML for SEO and accessibility",
                            "numberOfHours": 2,
                            "resources": [{ "title": "Why HTML Matters", "url": "https://developer.mozilla.org/en-US/docs/Learn/HTML/Introduction_to_HTML/Getting_started#anatomy_of_an_html_element", "type": "documentation" }],
                            "tags": ["Purpose of Using HTML Structure", "How HTML Helps Screen Readers", "Why HTML Improves Google Search"]
                        },
                        {
                            "title": "How a webpage loads",
                            "description": "Understanding how a webpage loads is fundamental to knowing how your HTML file reaches a user. When you type a website name into your browser, the browser sends a request over the internet to a server where the website's files are stored. The server finds the specific HTML file and sends it back to your browser. Once the browser receives the file, it begins reading the HTML code from top to bottom. It looks at the tags you have written to figure out how to arrange the text, where to place images, and where to create links. This process happens in milliseconds. If the HTML references other files, like images or style sheets, the browser makes additional requests to get those too. Finally, once all the instructions are processed, the browser displays the finished page on your screen. Knowing this helps you understand why keeping your HTML files organized and lightweight is important for making websites that load quickly and provide a smooth experience for your visitors.",
                            "whatToSearch": "Simple explanation of how the web works for beginners",
                            "numberOfHours": 1,
                            "resources": [{ "title": "How the web works", "url": "https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web/How_the_Web_works", "type": "documentation" }],
                            "tags": ["How a Web Page Loads Step by Step", "Browser and Server Communication", "Simple Request-Response Process"]
                        }
                    ]
                },
                {
                    "title": "Building the Page Base using <html>, <head>, and <body>",
                    "goals": ["frontend-dev", "fullstack-dev", "mobile-dev", "frontend-interviews"],
                    "difficulty": "beginner",
                    "numberOfHours": 4,
                    "preparationIntro": {
                        "intro": "Every webpage starts with three main parts that make its basic frame.",
                        "points": [
                            "<html> covers the whole page.",
                            "<head> keeps info the browser needs (like title and character type).",
                            "<body> holds everything people see."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create the three main parts",
                            "description": "Make a basic HTML file. Put <html>, <head> and <body>. Inside <head> add <meta charset=\"UTF-8\"> and <title>My Page</title>. This ensures the browser knows how to read your characters and what to show in the tab.",
                            "whatToSearch": "Standard HTML5 boilerplate structure",
                            "resources": [{ "title": "Document structure", "url": "https://developer.mozilla.org/en-US/docs/Learn/HTML/Introduction_to_HTML/Document_and_website_structure" }]
                        },
                        {
                            "title": "Look at the page tree in DevTools",
                            "description": "Open your page, press F12. In Elements tab you see a tree of your tags. Click them to understand how everything connects. This hierarchy is how the browser manages your content.",
                            "whatToSearch": "How to view the DOM tree in browser developer tools",
                            "resources": [{ "title": "The head element", "url": "https://developer.mozilla.org/en-US/docs/Learn/HTML/Introduction_to_HTML/The_head_metadata_in_HTML" }]
                        },
                        {
                            "title": "Change things live in DevTools",
                            "description": "In DevTools Elements tab, change the title or add <p> text. Watch the page update right away. This is a powerful way to test small changes before you commit them to your actual code file.",
                            "whatToSearch": "Editing HTML elements live in Chrome DevTools",
                            "resources": [{ "title": "HTML basics", "url": "https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web/HTML_basics" }]
                        }
                    ],
                    "preparationSlug": "html/basics",
                    "resources": [{ "title": "HTML Basics", "url": "https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web/HTML_basics", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "The basic skeleton: <html>, <head>, <body>",
                            "description": "Every professional HTML document follows a strict, required layout to ensure that browsers across different devices handle the code consistently. The structure begins with a document type declaration that tells the browser to expect modern HTML. The entire page is then wrapped in an html tag. Inside this, the document is split into two main sections: the head and the body. The head section is for metadata, which is information about the page that doesn't appear in the main window, such as the page title seen on the browser tab and character encoding to ensure text displays correctly. The body section contains everything the user actually sees and interacts with, including text, images, and buttons. Mastering this structure is crucial because placing tags in the wrong section can lead to bugs where the page doesn't load correctly on mobile devices or fails to show up in search results. Practicing this layout ensures your code is clean, professional, and ready for more complex features later on.",
                            "whatToSearch": "Required HTML tags for every webpage",
                            "numberOfHours": 2,
                            "resources": [{ "title": "Document Structure", "url": "https://developer.mozilla.org/en-US/docs/Learn/HTML/Introduction_to_HTML/Document_and_website_structure", "type": "documentation" }],
                            "tags": ["Creating the Basic HTML Page Skeleton", "Understanding html head and body Tags", "Essential Structure Every Page Needs"]
                        }
                    ]
                }
            ]
        },
        {
            section: 2,
            "topics": [
                {
                    "title": "Organizing Data with Lists",
                    "goals": ["frontend-dev", "fullstack-dev", "mobile-dev", "frontend-interviews"],
                    "difficulty": "beginner",
                    "numberOfHours": 5,
                    "preparationIntro": {
                        "intro": "HTML provides three specific ways to group related items into lists. Using the correct list type ensures your content is easy to read for users and is properly interpreted by search engines and screen readers.",
                        "points": [
                            "Create bulleted and numbered lists for different types of information.",
                            "Build description lists for terms and definitions.",
                            "Learn how to place one list inside another for complex data."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Build a navigation menu and a task list",
                            "description": "Open your index.html file and practice building two types of lists. Use the <ul> tag to create a bulleted list of pages for a website menu, and use the <ol> tag to create a numbered list of steps for a simple recipe. This exercise helps you distinguish between information that has a specific sequence and information that does not. Seeing how the browser automatically adds bullets or numbers helps you understand the default behavior of these structural elements before you eventually learn to style them with CSS. This is the exact way developers structure website headers and footers in professional projects.",
                            "whatToSearch": "How to create unordered and ordered lists in HTML",
                            "resources": [{ "title": "Unordered list (ul)", "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/ul" }]
                        },
                        {
                            "title": "Create a glossary using description lists",
                            "description": "Practice using the <dl> tag to create a small glossary of web terms. Use the <dt> tag for the term and the <dd> tag for its description. This is a highly professional way to mark up key-value pairs or FAQ sections. Unlike standard lists, these provide a specific relationship between the name and the value, which is very useful for accessibility tools that explain the content to users who cannot see the screen. You will often see this used on professional documentation pages to explain technical parameters or product specifications.",
                            "whatToSearch": "HTML description list examples for FAQs",
                            "resources": [{ "title": "Description list (dl)", "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dl" }]
                        },
                        {
                            "title": "Experiment with nesting lists for sub-menus",
                            "description": "Try placing a complete <ul> inside an <li> of another list. This is called nesting and is the standard way to build multi-level navigation menus or detailed outlines. It is a common mistake to place the nested list directly inside the parent <ul>; it must be inside a list item to be valid HTML. Practice this structure to ensure you can handle complex content hierarchies that occur in real-world web applications like sidebars or drop-down navigation bars. This ensures your code remains clean and follows the rules that browsers expect.",
                            "whatToSearch": "Correct way to nest lists in HTML",
                            "resources": [{ "title": "Nesting lists", "url": "https://developer.mozilla.org/en-US/docs/Learn/HTML/Introduction_to_HTML/HTML_text_fundamentals" }]
                        }
                    ],
                    "preparationSlug": "html/lists",
                    "resources": [{ "title": "HTML Lists", "url": "https://developer.mozilla.org/en-US/docs/Learn/HTML/Introduction_to_HTML/Creating_hyperlinks#lists_in_html", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Bullet lists and numbered lists",
                            "description": "The unordered list (ul) and ordered list (ol) are the most common ways to group related content in web development. An unordered list is used when the order of the items does not change the meaning of the content, such as a list of ingredients or a set of navigation links. In contrast, an ordered list is essential when the sequence is important, such as step-by-step instructions or a top-ten ranking. Both list types rely on the list item (li) tag to contain the individual pieces of information. Using these tags correctly is vital for accessibility because screen readers will announce the total number of items in the list to the user, helping them understand the scale of the information before they begin reading. From a structural standpoint, lists are far superior to simply using line breaks or dashes because they provide a clean, predictable container that can be easily targeted for styling and layout changes later in the development process when you begin using CSS to change the appearance of your website.",
                            "whatToSearch": "Difference between ul and ol in HTML",
                            "numberOfHours": 2,
                            "resources": [{ "title": "Unordered List", "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/ul", "type": "documentation" }],
                            "tags": ["Creating Bullet Point Lists with ul", "Making Numbered Step Lists with ol", "Organizing Shopping or To-Do Items"]
                        },
                        {
                            "title": "Description lists for terms and definitions",
                            "description": "The description list (dl) is a specialized HTML structure designed to connect a name or term with its corresponding value or description. This structure consists of three parts: the container (dl), the term (dt), and the definition or description (dd). While many developers incorrectly use simple paragraphs or standard lists for this type of data, the description list provides a clear relationship between the two pieces of information. This makes it the ideal choice for glossaries, metadata displays, or frequently asked questions (FAQs). For example, a screen reader will explicitly tell the user that a specific description belongs to a specific term, which is much clearer than just reading text in a row. Because you can have multiple description tags for a single term, this element is also very flexible for real-world data where one item might have several explanations. Mastering this element shows a high level of attention to detail and a commitment to writing code that is meaningful and accessible for all users on the internet.",
                            "whatToSearch": "When to use HTML description lists",
                            "numberOfHours": 3,
                            "resources": [{ "title": "Description List", "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dl", "type": "documentation" }],
                            "tags": ["Building Term and Definition Lists", "Creating FAQ-Style Question Answers", "Making Glossaries or Key-Value Pairs"]
                        }
                    ]
                },
                {
                    "title": "Connecting Pages and Resources",
                    "goals": ["frontend-dev", "fullstack-dev", "mobile-dev", "frontend-interviews"],
                    "difficulty": "beginner",
                    "numberOfHours": 6,
                    "preparationIntro": {
                        "intro": "The ability to link one page to another is what makes the web a functional network. You will use the anchor tag to create navigation and connect your site to the rest of the world.",
                        "points": [
                            "Link between different files on your own computer.",
                            "Create links to external websites and email addresses.",
                            "Learn to use navigation tags to group your main links."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Connect two local HTML files",
                            "description": "Create a second file named about.html in the same folder as your index.html. In your first file, create a link that points to the second one using a relative path. This is a fundamental skill for building multi-page websites. You will learn that you do not need a full web address to link files that are saved together, which makes your project portable and easier to manage as it grows. This is how developers link a homepage to a contact page or a blog post.",
                            "whatToSearch": "How to link two HTML pages in the same folder",
                            "resources": [{ "title": "Creating hyperlinks", "url": "https://developer.mozilla.org/en-US/docs/Learn/HTML/Introduction_to_HTML/Creating_hyperlinks" }]
                        },
                        {
                            "title": "Add external and secure website links",
                            "description": "Practice linking to a public website like Google or MDN using a full URL starting with 'https'. Learn to use the attribute that opens a link in a new tab so that users do not completely leave your site when clicking an external reference. This step also introduces important safety attributes that protect your site's performance and security when connecting to outside sources, which is a standard requirement in professional web development to prevent security vulnerabilities while providing a good user experience.",
                            "whatToSearch": "HTML target blank rel noopener explained",
                            "resources": [{ "title": "The anchor element", "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a" }]
                        }
                    ],
                    "resources": [{ "title": "Creating Hyperlinks", "url": "https://developer.mozilla.org/en-US/docs/Learn/HTML/Introduction_to_HTML/Creating_hyperlinks", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Making clickable links with the anchor tag",
                            "description": "The anchor tag (a) is the primary tool for creating interactivity on the web. It uses a specific attribute called 'href' to define the destination of the link. One of the most important aspects of creating links is the text you place between the opening and closing tags. Professional developers avoid vague phrases like 'click here' and instead use descriptive text that tells the user exactly where they are going, such as 'View our pricing' or 'Read the documentation.' This practice is essential for accessibility, as users who depend on screen readers often navigate a page by listening to a list of links. If all links say 'click here,' the page becomes impossible to navigate. Additionally, you will learn how to control how links behave, such as forcing them to open in a new browser tab using the target attribute. Mastering the anchor tag is the first step in moving from a single document to a functional website that users can explore and navigate easily.",
                            "whatToSearch": "Best practices for HTML link text",
                            "numberOfHours": 3,
                            "resources": [{ "title": "The Anchor Element", "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a", "type": "documentation" }],
                            "tags": ["Creating Clickable Links to Other Pages", "Opening Links in New Tabs Safely", "Writing Good Link Text for Users"]
                        },
                        {
                            "title": "Navigating within your own website",
                            "description": "When building a website, you must manage two different types of links: relative and absolute. Relative links are used to connect pages within your own project folder. They are powerful because they allow your website to function correctly regardless of where the project folder is stored or what the domain name is. For example, linking to 'contact.html' tells the browser to look in the current folder for that file. Absolute links, on the other hand, are used to point to external websites and require a full URL including the protocol. You will also learn how to create 'jump links' that take a user to a specific section of the same page by using unique IDs. This is incredibly useful for long pages where you want to provide a 'Back to top' button or a table of contents. Understanding the difference between these path types is a core technical requirement for any developer responsible for maintaining a site's structure and ensuring all links work correctly for the visitor.",
                            "whatToSearch": "HTML relative vs absolute paths",
                            "numberOfHours": 3,
                            "resources": [{ "title": "URL Paths", "url": "https://developer.mozilla.org/en-US/docs/Learn/Common_questions/Web_mechanics/What_is_a_URL", "type": "article" }],
                            "tags": ["Using Relative Links Inside Your Site", "Linking to External Websites with Full URLs", "In-Page Navigation with Anchors"]
                        }
                    ]
                }
            ]
        },
        {
            section: 3,
            "topics": [
                {
                    "title": "Adding Media using <img>, <video>, and <audio>",
                    "goals": ["frontend-dev", "fullstack-dev", "mobile-dev", "frontend-interviews"],
                    "difficulty": "beginner",
                    "numberOfHours": 6,
                    "preparationIntro": {
                        "intro": "Visual and audio elements are essential for making a website engaging. You will learn how to embed images, videos, and sound files while ensuring they load quickly and are usable for everyone, including those with visual impairments.",
                        "points": [
                            "Organize your media files in a dedicated project folder.",
                            "Add descriptive text for users who cannot see images.",
                            "Provide playback controls for video and audio content."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Organize and embed a local image",
                            "description": "Create a new folder named 'images' inside your project directory and place a high-quality JPG or PNG file inside it. In your index.html file, use the <img> tag to display this picture by pointing the source attribute to your new folder. It is critical to add the alt attribute with a clear, direct description of the image content. This practice ensures that if the image fails to load or if a visitor is using a screen reader, the purpose of the picture is still communicated effectively. This organizational structure is how professional developers manage large assets in real-world applications to keep their code clean and maintainable.",
                            "whatToSearch": "How to display local images in HTML with alt text",
                            "resources": [{ "title": "Image element", "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/img" }]
                        },
                        {
                            "title": "Add a caption to your picture",
                            "description": "Practice using the <figure> and <figcaption> tags by wrapping your existing image code. Place the <img> tag inside the <figure> container and then add a <figcaption> directly below it to act as a visible label. This is the industry-standard method for providing context, credits, or explanations for media. Unlike standard paragraphs, this creates a strong relationship between the image and the text that browsers and search engines can easily recognize, making your content more professional and organized.",
                            "whatToSearch": "How to use HTML figure and figcaption for images",
                            "resources": [{ "title": "Figure element", "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/figure" }]
                        },
                        {
                            "title": "Test video and audio playback controls",
                            "description": "Find a small MP4 video and an MP3 audio file to add to your project folder. Use the <video> and <audio> tags and be sure to include the 'controls' attribute within the tag. Without this specific attribute, the user will have no way to play, pause, or adjust the volume of the media. This hands-on step shows you how HTML handles complex media natively without needing extra software or plugins. Testing these controls across different browsers ensures that your media is functional and user-friendly for everyone visiting your site, which is a key requirement for any modern web project.",
                            "whatToSearch": "HTML5 video and audio tag controls attribute",
                            "resources": [{ "title": "Video and audio in HTML", "url": "https://developer.mozilla.org/en-US/docs/Learn/HTML/Multimedia_and_embedding/Video_and_audio_content" }]
                        },
                        {
                            "title": "Research responsive images with srcset",
                            "description": "Open the MDN documentation on responsive images and focus on the 'srcset' attribute. This advanced feature allows you to tell the browser about multiple versions of the same image in different sizes. The browser then automatically picks the best one for the user's screen. While this may seem complex at first, understanding this concept is vital for modern web performance, as it prevents mobile users from downloading massive desktop-sized images, saving them data and significantly speeding up the page load time on their phones.",
                            "whatToSearch": "How to use HTML srcset for responsive images",
                            "resources": [{ "title": "Responsive images", "url": "https://developer.mozilla.org/en-US/docs/Learn/HTML/Multimedia_and_embedding/Responsive_images" }]
                        }
                    ],
                    "preparationSlug": "html/images",
                    "resources": [{ "title": "Images in HTML", "url": "https://developer.mozilla.org/en-US/docs/Learn/HTML/Multimedia_and_embedding/Images_in_HTML", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Adding pictures with <img>",
                            "description": "The image tag (img) is a unique HTML element because it does not have a closing tag; it is what developers call a self-closing element. It relies entirely on attributes to function. The 'src' attribute tells the browser exactly where to find the image file, while the 'alt' attribute provides a text description for those who cannot see the image. This text is vital for accessibility because screen readers read it aloud to users with visual impairments. Furthermore, professional developers always include 'width' and 'height' attributes in the HTML code. By defining these specific dimensions, you tell the browser how much space to reserve for the image before it even finished downloading. This prevents the webpage from shifting around as images load, which provides a much smoother experience for the user. Learning to handle images correctly involves balancing high-quality visuals with fast loading times and clear descriptions, ensuring your website remains professional, accessible, and high-performing on all devices.",
                            "whatToSearch": "Best practices for HTML image alt text and dimensions",
                            "numberOfHours": 2,
                            "resources": [{ "title": "Image Element", "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/img", "type": "documentation" }],
                            "tags": ["Adding Images to Web Pages", "Writing Descriptive Alt Text", "Preventing Layout Shift with Width/Height"]
                        },
                        {
                            "title": "Making images work on phones and computers",
                            "description": "In the modern web, users visit sites from devices with vastly different screen sizes, from small mobile phones to massive desktop monitors. Using a single large image for every device is inefficient and makes the page load slowly on mobile data. HTML solves this with the 'srcset' and 'picture' elements. These tools allow you to provide a list of different image versions to the browser. The browser then automatically chooses the smallest and most appropriate file based on the user's current screen resolution and internet speed. For example, a phone will download a small, lightweight version of a photo, while a high-resolution desktop screen will download a larger, sharper version. This process ensures that your website looks sharp on every screen without compromising performance or causing unnecessary delays for the visitor. Mastering this technique is a core requirement for professional developers because it significantly improves page load speeds and saves mobile users' data across the globe.",
                            "whatToSearch": "How to use HTML srcset for responsive images",
                            "numberOfHours": 2,
                            "resources": [{ "title": "Responsive Images", "url": "https://developer.mozilla.org/en-US/docs/Learn/HTML/Multimedia_and_embedding/Responsive_images", "type": "documentation" }],
                            "tags": ["Responsive Images for Different Screens", "Using srcset and picture Element", "Serving Right Image Size to Devices"]
                        },
                        {
                            "title": "Adding captions with <figure> and <figcaption>",
                            "description": "To provide clear context for images or other media, HTML uses the 'figure' and 'figcaption' tags. These elements are designed to group an image with its specific description or credit line, creating a single unit of content. By wrapping your media in a 'figure' tag and placing your explanation in a 'figcaption,' you provide a meaningful structure that helps search engines understand the relationship between the visuals and the text. This is much more effective than simply placing a paragraph tag below an image, as it explicitly links the two together. For people using assistive technology, this grouping ensures that the caption is read in direct connection with the media it describes. This practice is standard in digital publishing and portfolio sites where providing clear, labeled content is essential for a professional user experience.",
                            "whatToSearch": "How to use HTML figure and figcaption for images",
                            "numberOfHours": 2,
                            "resources": [{ "title": "Figure Element", "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/figure", "type": "documentation" }],
                            "tags": ["Adding Captions to Images", "Using figure and figcaption Tags", "Making Media Content Accessible"]
                        }
                    ]
                },
                {
                    "title": "Embedding Content using <iframe> and <canvas>",
                    "goals": ["frontend-dev", "fullstack-dev", "mobile-dev", "frontend-interviews"],
                    "difficulty": "intermediate",
                    "numberOfHours": 4,
                    "preparationIntro": {
                        "intro": "Sometimes you need to display content from other websites, like a map or a video player, or create a space for custom graphics. You will learn which tags to use for these specific tasks.",
                        "points": [
                            "Use iframes to show external content like YouTube videos.",
                            "Understand the difference between self-hosted media and embedded content.",
                            "Learn where the canvas tag fits into modern web development."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Embed a YouTube video correctly",
                            "description": "Find a video on YouTube, click the 'Share' button, and choose 'Embed'. Copy that code and paste it into your index.html file. The code uses an <iframe> tag, which acts like a window into another website. Always add a 'title' attribute to the iframe tag that describes the video content. This is a critical step because screen readers use this title to tell users what is inside the embedded window. This is the standard way to add high-quality video content to a site without having to store massive video files on your own server, saving you space and bandwidth while providing a familiar interface for your users.",
                            "whatToSearch": "How to embed YouTube video in HTML with accessibility title",
                            "resources": [{ "title": "Iframes", "url": "https://developer.mozilla.org/en-US/docs/Learn/HTML/Multimedia_and_embedding/Other_embedding_technologies" }]
                        },
                        {
                            "title": "Know when to use video/audio or iframe",
                            "description": "Open the MDN documentation for the <video> element and compare it with the <iframe> documentation. You will learn that <video> is used for files that you own and host yourself, giving you full control over the player. In contrast, <iframe> is used to display content hosted by others, like YouTube or Vimeo. Understanding this distinction helps you make better decisions about where to store your media and how to ensure your website remains fast and easy to maintain for long-term projects.",
                            "whatToSearch": "When to use HTML5 video vs iframe for embedding",
                            "resources": [{ "title": "Video element", "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video" }]
                        },
                        {
                            "title": "Quick look at the canvas element",
                            "description": "Locate a basic canvas tutorial on the MDN Canvas API page. You will see that the <canvas> tag creates an empty rectangular space on the page. Unlike an image, the content inside a canvas must be drawn using JavaScript. For now, simply practice adding the tag with a width, height, and a unique ID. This setup prepares the 'container' that you will eventually use to create dynamic animations or data charts when you begin learning programming later in your web development journey.",
                            "whatToSearch": "Introduction to the HTML canvas tag",
                            "resources": [{ "title": "Canvas API", "url": "https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API" }]
                        }
                    ],
                    "resources": [{ "title": "Video and Audio", "url": "https://developer.mozilla.org/en-US/docs/Learn/HTML/Multimedia_and_embedding/Video_and_audio_content", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Adding your own sound and video",
                            "description": "The audio and video tags allow you to play your own media files directly in the browser without requiring external players. Both tags require a 'src' attribute to locate the file and a 'controls' attribute to provide play, pause, and volume buttons for the user. Professional developers often use multiple 'source' tags inside these elements to provide different file formats, such as MP4 and WebM. This ensures that the video will play correctly on every browser, regardless of which formats they support. By providing your own media player, you have full control over the user experience and can ensure that your content is integrated seamlessly into your website's design. This is a powerful feature of modern HTML that has removed the need for outdated technologies like Flash, making the web faster and more secure for everyone.",
                            "whatToSearch": "How to use HTML5 video and audio tags with multiple sources",
                            "numberOfHours": 2,
                            "resources": [{ "title": "Video Element", "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video", "type": "documentation" }],
                            "tags": ["Embedding Your Own Audio and Video", "Adding Play/Pause Controls", "Using audio and video Tags"]
                        },
                        {
                            "title": "Showing YouTube or maps with <iframe>",
                            "description": "The iframe tag allows you to embed an entirely different webpage inside your own. It is most commonly used for third-party services such as Google Maps, YouTube videos, or social media posts. When you use an iframe, you are essentially telling the browser to load a specific URL within a designated area of your page. Because this content comes from an external source, it is vital to manage security and accessibility. Always provide a clear title attribute so that people using assistive technology know what the frame contains. Additionally, you should be aware of the security attributes that restrict what the embedded content can do, such as preventing it from running unauthorized scripts. Mastering the iframe allows you to integrate powerful external tools into your website seamlessly, but it requires a careful approach to ensure that your site remains fast and secure for every visitor who interacts with the embedded content.",
                            "whatToSearch": "HTML iframe security and accessibility best practices",
                            "numberOfHours": 2,
                            "resources": [{ "title": "Iframes", "url": "https://developer.mozilla.org/en-US/docs/Learn/HTML/Multimedia_and_embedding/Other_embedding_technologies", "type": "documentation" }],
                            "tags": ["Embedding YouTube Videos or Maps", "Using iframe for External Content", "Adding Titles for Accessibility"]
                        },
                        {
                            "title": "What is <canvas> for drawing",
                            "description": "The canvas tag provides a blank rectangular area on your webpage where you can draw graphics, animations, or even full games using JavaScript. Unlike images which are pre-made files, the content inside a canvas is generated dynamically through code. While you won't write the drawing code yet, it is important to understand that the canvas tag itself is just a container. It requires you to set a width and height so the browser knows how much space to allocate. Because the content inside the canvas is drawn pixel by pixel, it is not naturally readable by search engines or screen readers. Therefore, professional developers always include descriptive text inside the canvas tags as a backup for users who cannot see the graphics. This tag represents the more interactive side of HTML, where the structure you build becomes a playground for complex visual effects and data visualizations that will be powered by programming later in your journey.",
                            "whatToSearch": "Introduction to HTML canvas element and accessibility",
                            "numberOfHours": 2,
                            "resources": [{ "title": "Canvas API", "url": "https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API", "type": "documentation" }],
                            "tags": ["Introduction to canvas for Drawing", "Blank Area for JavaScript Graphics", "Basic Canvas Accessibility"]
                        }
                    ]
                }
            ]
        },
        {
            section: 4,
            "topics": [
                {
                    "title": "Organizing Data using <table>",
                    "goals": ["frontend-dev", "fullstack-dev", "mobile-dev", "frontend-interviews"],
                    "difficulty": "intermediate",
                    "numberOfHours": 6,
                    "preparationIntro": {
                        "intro": "Tables allow you to display complex data like schedules, price lists, or financial reports in a clear grid. You will learn to build tables that are easy for both human readers and automated tools to understand.",
                        "points": [
                            "Use specialized tags to separate headers from the main data.",
                            "Learn to merge cells to handle complex information across rows or columns.",
                            "Add accessibility features so everyone can navigate your data tables."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Build a structured data grid",
                            "description": "Open your editor and create a table representing a simple project timeline. Start with the <table> container and create a <thead> section. Inside, use <tr> for a row and <th> for your column titles. Then, create a <tbody> section for your actual project data using <td> for individual cells. This separation is the professional standard because it allows browsers and search engines to distinguish between the category labels and the values. Testing this in your browser will show you how HTML naturally aligns text into a grid format, providing a solid structure for your information before you eventually apply any styling.",
                            "whatToSearch": "How to create a basic HTML table with thead and tbody",
                            "resources": [{ "title": "Table basics", "url": "https://developer.mozilla.org/en-US/docs/Learn/HTML/Tables/Basics" }]
                        },
                        {
                            "title": "Practice merging cells for complex layouts",
                            "description": "Modify your table by experimenting with the colspan and rowspan attributes. For example, if a specific task spans two days, use colspan='2' on that cell. If a category applies to several rows, use rowspan. Merging cells correctly is a vital skill for handling real-world data like budget sheets or advanced calendars where a single piece of information might apply to multiple areas. Be careful to adjust or remove the 'extra' cells in your code so the table structure remains perfectly aligned in the browser. Mastering this ensures your data looks intentional and professional even without complex styling.",
                            "whatToSearch": "Using colspan and rowspan in HTML tables",
                            "resources": [{ "title": "Advanced tables", "url": "https://developer.mozilla.org/en-US/docs/Learn/HTML/Tables/Advanced" }]
                        },
                        {
                            "title": "Add captions and accessibility scope",
                            "description": "Add a <caption> tag immediately after the opening table tag to provide a visible title for your data. Then, go back to your <th> tags and add the 'scope' attribute to specify whether the header applies to a 'col' (column) or a 'row'. This step is essential for professional development because it allows screen readers to explain the context of each individual cell to a user who cannot see the screen. Without these features, a large table is just a wall of numbers that is impossible for assistive technology to interpret correctly, making your data inaccessible to many users.",
                            "whatToSearch": "HTML table accessibility caption and scope guide",
                            "resources": [{ "title": "Table accessibility", "url": "https://www.w3.org/WAI/tutorials/tables/" }]
                        }
                    ],
                    "preparationSlug": "html/tables",
                    "resources": [{ "title": "HTML Tables", "url": "https://developer.mozilla.org/en-US/docs/Learn/HTML/Tables", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Basic table with <table>, <tr>, <th>, <td>",
                            "description": "The foundation of data organization in HTML is the table element. It is important to remember that in modern web development, tables should only be used for actual data grids, never for creating the visual layout or positioning of a webpage. A proper table is built using several nested elements: the table container defines the grid, <tr> defines a table row, <th> defines a header cell, and <td> defines a standard data cell. To make your code professional and readable, you should always wrap your headers in a <thead> tag and your main content in a <tbody> tag. This structure tells the browser and search engines exactly which parts of the table are labels and which parts are values. This organization is not just about clean code; it also helps with printing long tables, as the browser can automatically repeat the header at the top of every new page. Mastering this basic structure ensures that your data is presented in a logical, clear, and standardized way that works across all web browsers and devices used by people today.",
                            "whatToSearch": "Standard HTML table structure for data",
                            "numberOfHours": 2,
                            "resources": [{ "title": "Table Basics", "url": "https://developer.mozilla.org/en-US/docs/Learn/HTML/Tables/Basics", "type": "documentation" }],
                            "tags": ["Creating Basic Tables for Data", "Using thead tbody tr th td", "Structuring Tabular Information"]
                        },
                        {
                            "title": "Merging cells with colspan and rowspan",
                            "description": "Real-world data is often complex and does not always fit into a perfect square grid where every row has the same number of columns. HTML provides the colspan and rowspan attributes to allow individual cells to stretch across multiple columns or rows. For instance, if you are building a monthly calendar, a holiday that lasts three days would use a colspan of three to represent that duration accurately. Similarly, if you are building a daily schedule where a specific meeting takes up two consecutive time slots, you would use a rowspan of two. Using these attributes requires careful planning because you must 'skip' or remove the corresponding cells in the following rows or columns to prevent the table from breaking or becoming misaligned. When used correctly, these attributes make complex information much easier for a human to scan and understand visually. Professional developers use these tools to create clean, easy-to-read reports, dashboards, and complex data visualizations that effectively communicate complicated sets of information without confusing the end user.",
                            "whatToSearch": "How to use HTML table cell merging",
                            "numberOfHours": 2,
                            "resources": [{ "title": "Advanced Tables", "url": "https://developer.mozilla.org/en-US/docs/Learn/HTML/Tables/Advanced", "type": "documentation" }],
                            "tags": ["Merging Table Cells with colspan rowspan", "Combining Cells in Tables", "Handling Complex Table Layouts"]
                        },
                        {
                            "title": "Making tables easy for screen readers",
                            "description": "Creating an accessible table is a critical skill for any professional web developer. Accessibility features ensure that people using screen readers can understand the relationships between the data and the headers. The first step is adding a <caption> element, which acts as a clear title explaining what the table contains. Next, using the 'scope' attribute on header cells (th) is vital. By setting scope to 'col' or 'row', you explicitly tell assistive technology whether the label applies to the items below it or the items to its side. This prevents the user from getting lost in a sea of numbers without knowing which column or row they are currently exploring. Professional developers also avoid nesting tables inside other tables, as this makes the structure far too complex for screen readers to navigate. By following these accessibility standards, you ensure that your data is usable for everyone, regardless of how they interact with the web, and you significantly improve the quality and searchability of your HTML code.",
                            "whatToSearch": "Web accessibility standards for HTML tables",
                            "numberOfHours": 2,
                            "resources": [{ "title": "Table Accessibility", "url": "https://www.w3.org/WAI/tutorials/tables/", "type": "documentation" }],
                            "tags": ["Making Tables Accessible to Screen Readers", "Adding Captions and Scope Attributes", "Improving Table Readability"]
                        }
                    ]
                },
                {
                    "title": "Giving Meaning using Semantic tags",
                    "goals": ["frontend-dev", "fullstack-dev", "mobile-dev", "frontend-interviews"],
                    "difficulty": "intermediate",
                    "numberOfHours": 6,
                    "preparationIntro": {
                        "intro": "Semantic tags describe the specific purpose of each part of your page. This helps search engines, social media platforms, and accessibility tools understand your content much better than using generic containers for everything.",
                        "points": [
                            "Use landmark tags to define the primary areas of your page layout.",
                            "Organize related content using specific article and section tags.",
                            "Learn why using meaningful tags is better for SEO and accessibility than using simple boxes."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Restructure your page layout with landmarks",
                            "description": "Take a basic page layout and replace generic tags with landmark elements. Wrap your branding and main navigation in a <header> tag. Use the <nav> tag for your menu links, the <main> tag for the primary content of the page, and the <footer> tag for the bottom section. Although your page may look identical in the browser window, this change is a massive improvement for search engines. These tags act as high-level landmarks, allowing search bots to skip directly to your main content and understand the hierarchy of your site, which is a key part of professional search engine optimization and standard modern web development practices.",
                            "whatToSearch": "Using HTML5 semantic layout tags correctly",
                            "resources": [{ "title": "Header element", "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/header" }]
                        },
                        {
                            "title": "Organize detailed content sections",
                            "description": "Practice using the <article> and <section> tags to group related information. For example, if you have a blog page, wrap each individual blog post in an <article> tag. If you have a 'Features' area with several parts, wrap each part in a <section> tag. This exercise helps you differentiate between content that can stand on its own and content that is part of a larger group. Understanding this distinction is vital for creating websites that are easy for both humans and computers to scan and categorize, which directly impacts how your site is ranked and presented in various web environments.",
                            "whatToSearch": "Difference between HTML article and section tags",
                            "resources": [{ "title": "Sectioning content", "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Content_categories#sectioning_content" }]
                        },
                        {
                            "title": "Audit your page structure in DevTools",
                            "description": "Open your webpage in Chrome, press F12, and navigate to the 'Accessibility' tab within the 'Elements' panel. Look at the accessibility tree to see how your semantic tags appear to assistive technologies. You should see clear landmarks like 'banner' for your header and 'navigation' for your nav. This step allows you to verify that your code is not just visually correct, but structurally sound. Learning to use these developer tools to audit your work is a core skill for professional engineers who are responsible for building high-quality, inclusive websites for a global audience.",
                            "whatToSearch": "How to view the accessibility tree in Chrome DevTools",
                            "resources": [{ "title": "Semantic HTML", "url": "https://www.freecodecamp.org/news/semantic-html5-elements/" }]
                        }
                    ],
                    "resources": [{ "title": "Semantics", "url": "https://developer.mozilla.org/en-US/docs/Glossary/Semantics", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Main page parts: <header>, <nav>, <main>, <footer>",
                            "description": "Modern web development relies on specific tags to define the different regions of a webpage accurately. Instead of using generic boxes, you should use the header tag for the top area containing your branding, the nav tag for your primary navigation links, the main tag for the unique content of that specific page, and the footer tag for the bottom area containing legal information or contact details. These tags are crucial for accessibility because they allow users with screen readers to jump between major sections of the site without having to listen to every single word. For example, a user can skip the navigation and go straight to the main content with a single command. Using these landmarks is the industry standard for creating professional, well-organized websites that are easy for both computers and humans to navigate. This structure ensures your site remains future-proof and fully compatible with all modern web standards, making it a reliable foundation for any professional project.",
                            "whatToSearch": "HTML landmark elements for page structure",
                            "numberOfHours": 2,
                            "resources": [{ "title": "Landmarks", "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/header", "type": "documentation" }],
                            "tags": ["Using header nav main footer Tags", "Creating Semantic Page Layout", "Landmarks for Better Navigation"]
                        },
                        {
                            "title": "Content groups: <article>, <section>, <aside>",
                            "description": "To further organize the content within your main page area, professional developers use tags like article, section, and aside. The article tag is used for independent pieces of content that could stand on their own, such as a single blog post, a news story, or a product review. The section tag is used to group related content together, usually accompanied by a heading, to divide a long page into logical chapters that are easy for the user to follow. The aside tag is for content that is related to the main topic but not central to it, such as a sidebar, a list of related links, or a call-to-action box. By choosing the tag that matches the specific meaning of your content, you provide a rich map for search engines and assistive tools to follow. This level of detail helps Google show your content more effectively in search results and ensures that your website's information is structured logically, which is a hallmark of high-quality web engineering and data organization.",
                            "whatToSearch": "Using HTML article and section for content grouping",
                            "numberOfHours": 2,
                            "resources": [{ "title": "Sectioning Content", "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Content_categories#sectioning_content", "type": "documentation" }],
                            "tags": ["Grouping Content with article section aside", "When to Use Each Semantic Tag", "Organizing Blog Posts and Sidebars"]
                        },
                        {
                            "title": "Why semantic tags help search and screen readers",
                            "description": "Using semantic tags is one of the most effective ways to improve your website's search engine optimization (SEO) and accessibility. When you use meaningful tags, you are giving search engines like Google explicit clues about what is important on your page. For example, content inside a main tag is seen as the primary information, while an article tag tells a search bot that this content is a complete, shareable piece of information. For users who rely on screen readers, these tags are even more critical. They act as a navigation system that allows users to understand the page layout and jump between sections easily. Without these tags, a screen reader user must listen to the entire page from top to bottom, which is a slow and frustrating experience. By writing meaningful HTML, you are building an inclusive web and ensuring that your content can reach the widest possible audience, regardless of whether they are reading with their eyes or listening with assistive technology.",
                            "whatToSearch": "Impact of semantic HTML on SEO and accessibility",
                            "numberOfHours": 2,
                            "resources": [{ "title": "Semantic HTML", "url": "https://www.freecodecamp.org/news/semantic-html5-elements/", "type": "article" }],
                            "tags": ["Benefits of Semantic HTML", "Better SEO with Meaningful Tags", "Improved Accessibility for Screen Readers"]
                        }
                    ]
                }
            ]
        },
        {
            section: 5,
            "topics": [
                {
                    "title": "Creating Forms using <form> and <input>",
                    "goals": ["frontend-dev", "fullstack-dev", "mobile-dev", "frontend-interviews"],
                    "difficulty": "intermediate",
                    "numberOfHours": 6,
                    "preparationIntro": {
                        "intro": "Forms are the primary way users interact with websites, allowing them to send data like names, emails, and messages. You will learn to build functional forms that are easy to use and accessible to everyone.",
                        "points": [
                            "Set up a form container with a clear destination for data.",
                            "Connect input fields to labels for better usability.",
                            "Use different input types to capture specific kinds of information."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Build a basic contact form structure",
                            "description": "Create a new section in your project using the <form> tag. You must define the 'action' attribute to tell the browser where to send the data and the 'method' attribute—usually 'POST' for security—to define how the data is sent. Inside the form, add a few basic text inputs. This setup is the standard starting point for every login screen, sign-up page, or contact form you see on the web. It is essential to give each input a 'name' attribute, as this acts as the label for the data when it eventually reaches a server or a database.",
                            "whatToSearch": "How to create a basic HTML form with action and method",
                            "resources": [{ "title": "Form element", "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form" }]
                        },
                        {
                            "title": "Link input fields to clickable labels",
                            "description": "Practice using the <label> tag for every input you create. Use the 'for' attribute on the label and match it exactly to the 'id' attribute on the input field. This creates a functional connection where clicking the label text automatically puts the user's cursor inside the corresponding box. This is a critical professional requirement for accessibility and mobile usability, as it provides a much larger area for users to tap or click, ensuring that your form is not frustrating to use on small screens or for users with motor impairments.",
                            "whatToSearch": "Connecting HTML labels to inputs using for and id",
                            "resources": [{ "title": "Input types", "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input" }]
                        },
                        {
                            "title": "Add a text area and a professional button",
                            "description": "Add a <textarea> element for longer messages and a <button type='submit'> to allow users to send their information. Practice adding 'placeholder' text to give users a hint of what to type and the 'required' attribute to prevent the form from being sent if a field is empty. Using a real button element rather than an old-fashioned input-submit tag is the modern standard because it is easier to style and more flexible for including icons or complex text, making your form look and feel much more professional.",
                            "whatToSearch": "How to use HTML textarea and submit buttons",
                            "resources": [
                                { "title": "Textarea", "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/textarea" },
                                { "title": "Button element", "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button" }
                            ]
                        }
                    ],
                    "preparationSlug": "html/forms",
                    "resources": [{ "title": "HTML Forms", "url": "https://developer.mozilla.org/en-US/docs/Learn/Forms", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Basic form with <form>, action, and method",
                            "description": "The form element is the container that manages all user input on a webpage. To work correctly in a real-world application, a form needs two key attributes: 'action' and 'method'. The action tells the browser the URL where the information should be delivered, while the method determines the technical process for sending that data. For most forms involving personal information or long messages, developers use the 'POST' method because it keeps the data hidden from the browser's address bar. Every piece of information a user enters must also have a 'name' attribute. This name serves as a permanent ID for that specific piece of data, allowing the receiving system to know exactly what the user typed in the 'email' box versus the 'password' box. Understanding this structure is the first step toward building interactive websites that can actually process user requests and store information securely.",
                            "whatToSearch": "Explanation of HTML form action and method attributes",
                            "numberOfHours": 2,
                            "resources": [{ "title": "Form Element", "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form", "type": "documentation" }],
                            "tags": ["Creating Basic Forms with form Tag", "Setting Form Action and Method", "Naming Input Fields for Data"]
                        },
                        {
                            "title": "Text inputs and big text area",
                            "description": "HTML provides various ways to capture text from users depending on how much information they need to provide. For short pieces of information like a username or a phone number, you use the input tag with specific types like 'text', 'email', or 'number'. These types are important because they tell mobile phones which keyboard to show—for example, showing a number pad for a phone input. For longer content, such as a feedback message or a blog comment, you use the textarea element. Unlike a standard input, a textarea can expand to hold multiple lines of text. Using the correct element for the right amount of information is a hallmark of professional design. It ensures that the user interface feels natural and that the data collected is in the correct format before it is even sent to the server, reducing errors and improving the overall experience for the visitor.",
                            "whatToSearch": "Differences between HTML input types and textarea",
                            "numberOfHours": 2,
                            "resources": [{ "title": "Input Types", "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input", "type": "documentation" }],
                            "tags": ["Adding Text Email Number Inputs", "Using Textarea for Long Messages", "Choosing Right Input Types"]
                        },
                        {
                            "title": "Better submit button with <button>",
                            "description": "In modern web development, the button tag is the preferred way to submit forms. While older websites often used an input tag with the type 'submit', the button element is far more versatile. It is a container that can hold other elements like icons, images, or formatted text, giving you much more control over the visual design. When placed inside a form, a button with the type 'submit' automatically triggers the form's action. Beyond looks, using the button tag correctly is better for accessibility because it clearly identifies its purpose to screen readers and keyboard users. It also makes it easier for developers to add custom behavior later using programming. Learning to use the button tag properly ensures that your forms are not only functional but also meet the high standards of modern web design and inclusive user experience that professional employers expect to see in a developer's work.",
                            "whatToSearch": "Advantages of using button element over input submit",
                            "numberOfHours": 1,
                            "resources": [{ "title": "Button element", "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button", "type": "documentation" }],
                            "tags": ["Creating Submit Buttons with button Tag", "Why button is Better Than Input", "Making Forms More Accessible"]
                        },
                        {
                            "title": "Connecting labels to inputs",
                            "description": "The label element is one of the most important but often overlooked parts of a web form. Its primary job is to provide a clear text description for an input field, telling the user what information they need to provide. By using the 'for' attribute on the label and matching it to the 'id' of an input, you create a direct relationship between the two. This has two massive benefits. First, it makes the form much more accessible; a screen reader will announce the label text as soon as a user moves into the input box. Second, it improves usability for everyone by making the label text clickable. Clicking the label will automatically focus the cursor in the input box, which is especially helpful on small mobile devices where tapping a tiny checkbox or a narrow text box can be difficult. This simple practice is a non-negotiable standard in professional web development for creating high-quality, user-friendly forms.",
                            "whatToSearch": "Web accessibility standards for HTML form labels",
                            "numberOfHours": 1,
                            "resources": [{ "title": "Labels", "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/label", "type": "documentation" }],
                            "tags": ["Linking Labels to Form Inputs", "Improving Form Usability with for/id", "Helping Screen Readers Understand Fields"]
                        }
                    ]
                },
                {
                    "title": "Using <select>, <checkbox>, and <radio> controls",
                    "goals": ["frontend-dev", "fullstack-dev", "mobile-dev", "frontend-interviews"],
                    "difficulty": "intermediate",
                    "numberOfHours": 4,
                    "preparationIntro": {
                        "intro": "Not all information is typed. Often, users need to pick from a list or choose between several options. You will learn to use selection controls to make data entry faster and more accurate.",
                        "points": [
                            "Create dropdown menus for long lists of options.",
                            "Use radio buttons for single-choice questions.",
                            "Add checkboxes for selecting multiple items at once."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create a dropdown and a multi-choice list",
                            "description": "Practice building a 'Settings' section for your form. Use the <select> tag to create a dropdown list for choosing a country or a theme. Then, use the input tag with the type 'checkbox' to allow users to sign up for multiple notifications or agree to terms. Dropdowns are perfect for saving space on a page when you have many options, while checkboxes are the standard way to let users pick as many items as they want from a list. Ensure you include a unique value attribute for each choice so the system knows exactly what the user picked.",
                            "whatToSearch": "How to create HTML select dropdowns and checkboxes",
                            "resources": [{ "title": "Select element", "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/select" }]
                        },
                        {
                            "title": "Group radio buttons correctly",
                            "description": "Build a simple multiple-choice question using radio buttons. The most important rule to remember is that all radio buttons in a single group must share the exact same 'name' attribute. This is what tells the browser that they belong together and that the user is only allowed to select one of them. If the names are different, the user could accidentally select every option, which breaks the logic of the form. Practice this setup to understand how HTML manages single-choice selection natively, ensuring your data is clean and your user experience is logical.",
                            "whatToSearch": "How to group HTML radio buttons with the name attribute",
                            "resources": [{ "title": "Radio buttons", "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/radio" }]
                        }
                    ],
                    "resources": [{ "title": "Form Controls", "url": "https://developer.mozilla.org/en-US/docs/Learn/Forms/Other_form_controls", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Dropdown menus with <select> and <option>",
                            "description": "Dropdown menus, created with the select and option tags, are essential for forms that require a user to choose one item from a long list, such as a country, a state, or a specific date. The select tag acts as the main container, while each option tag represents a single choice in the list. This element is highly efficient for web design because it only takes up a small amount of space until the user clicks on it to see the full list. Professional developers ensure that each option has a 'value' attribute, which is the actual data sent to the server, while the text inside the tag is what the user sees. This separation allows you to use short codes for data—like 'US' for United States—while keeping the interface easy for humans to read. Mastering dropdowns is vital for building complex forms that remain clean and organized regardless of how many options you need to provide to your visitors.",
                            "whatToSearch": "Creating and styling HTML select and option elements",
                            "numberOfHours": 2,
                            "resources": [{ "title": "Select Element", "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/select", "type": "documentation" }],
                            "tags": ["Creating Dropdown Menus with select", "Adding Options to Dropdowns", "Handling Long Selection Lists"]
                        },
                        {
                            "title": "Radio buttons and checkboxes",
                            "description": "Radio buttons and checkboxes provide two distinct ways for users to make selections. Radio buttons are used when a user must choose exactly one option from a set, such as a 'Yes or No' question or selecting a shipping method. For these to work correctly, every radio button in the group must share the same 'name' attribute. Checkboxes, however, allow users to select as many options as they want, or none at all, making them perfect for choosing interests or agreeing to multiple terms of service. Both controls require labels to be accessible and easy to click. In professional web development, these elements are often grouped inside a fieldset tag with a legend to provide a clear title for the entire group of choices. This organization makes the form easier to scan visually and ensures that assistive technologies can explain the context of the choices to the user, resulting in a much more inclusive and professional website layout.",
                            "whatToSearch": "Difference between radio buttons and checkboxes in HTML",
                            "numberOfHours": 1,
                            "resources": [{ "title": "Radio Buttons", "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/radio", "type": "documentation" }],
                            "tags": ["Using Radio Buttons for Single Choice", "Checkboxes for Multiple Selections", "Grouping Choices with Fieldset"]
                        },
                        {
                            "title": "Required fields, placeholders, and autofocus",
                            "description": "To make forms more helpful and reduce user error, HTML provides several specialized attributes. The 'required' attribute is used to mark essential fields; the browser will automatically show a warning and prevent the form from being sent if these are left blank. The 'placeholder' attribute allows you to show a light-colored hint inside the box—like 'e.g. name@example.com'—to guide the user on the correct format. Finally, the 'autofocus' attribute can be used to automatically put the cursor in the first input box as soon as the page loads, saving the user a click. However, professional developers use autofocus sparingly, as it can sometimes confuse users who rely on screen readers. By using these attributes correctly, you can create a 'smart' form that guides the user through the process, catches mistakes early, and makes the task of entering information much faster and more pleasant, which is a key goal in modern web application design.",
                            "whatToSearch": "Using HTML form validation attributes correctly",
                            "numberOfHours": 1,
                            "resources": [{ "title": "Form Attributes", "url": "https://developer.mozilla.org/en-US/docs/Learn/Forms/Form_validation", "type": "documentation" }],
                            "tags": ["Making Fields Required", "Adding Placeholder Hints", "Auto-Focusing on Page Load"]
                        }
                    ]
                }
            ]
        },
        {
            section: 6,
            "topics": [
                {
                    "title": "Organizing Forms using <fieldset> and <legend>",
                    "goals": ["frontend-dev", "fullstack-dev", "mobile-dev", "frontend-interviews"],
                    "difficulty": "intermediate",
                    "numberOfHours": 5,
                    "preparationIntro": {
                        "intro": "Complex forms can become overwhelming for users. You will learn to group related information and provide helpful suggestions to make the data entry process faster and more logical.",
                        "points": [
                            "Group related input fields to create a clear visual hierarchy.",
                            "Provide real-time suggestions to users as they type.",
                            "Show live calculated results directly on the page."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Group your form into logical sections",
                            "description": "Take a long form, such as a checkout page, and use the <fieldset> tag to group related information like 'Shipping Address' and 'Payment Details'. Use the <legend> tag as the title for each group. This practice is essential for professional forms because it provides a clear visual border and helps screen readers announce the context of the group to the user. This step ensures that even if a form has twenty fields, the user only has to focus on three or four small, related sections at a time, making the process much less intimidating.",
                            "whatToSearch": "How to use HTML fieldset and legend for form grouping",
                            "resources": [{ "title": "Fieldset", "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/fieldset" }]
                        },
                        {
                            "title": "Create an auto-suggestion list",
                            "description": "Practice using the <datalist> tag to provide a list of predefined options for a standard text input, such as a list of popular cities or job titles. Connect the list to your input using a unique ID. This allows users to either type their own custom answer or pick from your suggestions as they type. This is a common feature in professional web applications because it reduces typing effort for the user while still allowing for flexible input, resulting in a much smoother and more efficient user experience.",
                            "whatToSearch": "How to create HTML datalist for input suggestions",
                            "resources": [{ "title": "Datalist", "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/datalist" }]
                        },
                        {
                            "title": "Display live values with the output tag",
                            "description": "Add an <output> element to a form that includes number inputs, such as a simple price calculator. Use the 'for' attribute to link the output to the IDs of the inputs being calculated. While you won't write the calculation code yet, setting up this tag is the standard professional way to reserve a space for live results. This ensures that when logic is added later, the results are presented in a way that is accessible to all users and correctly recognized by the browser as a calculated value rather than just regular text.",
                            "whatToSearch": "Using the HTML output element for form results",
                            "resources": [{ "title": "Output element", "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/output" }]
                        }
                    ],
                    "preparationSlug": "html/advanced-forms",
                    "resources": [{ "title": "Advanced Forms", "url": "https://developer.mozilla.org/en-US/docs/Learn/Forms/Note_on_HTML_form_controls", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Grouping fields with <fieldset> and <legend>",
                            "description": "The fieldset and legend tags are professional tools used to organize long or complex forms into manageable sections. The fieldset element acts as a container that draws a visual border around a group of related inputs, such as a set of checkboxes for 'Interests' or a group of text fields for a 'Billing Address.' The legend element provides a text label that is embedded directly into that border. Using these tags is a standard requirement for accessibility; when a user focuses on a field inside a fieldset, a screen reader will announce the legend title first, providing immediate context for why that information is being requested. This prevents users from becoming confused by a long list of disconnected questions and creates a much more professional and structured user interface that follows global web standards for form design and usability.",
                            "whatToSearch": "Accessibility benefits of HTML fieldset and legend",
                            "numberOfHours": 2,
                            "resources": [{ "title": "Fieldset", "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/fieldset", "type": "documentation" }],
                            "tags": ["Grouping Related Form Fields", "Using fieldset and legend Tags", "Organizing Long Forms Clearly"]
                        },
                        {
                            "title": "Auto-suggestions with <datalist>",
                            "description": "The datalist element is a powerful HTML feature that allows you to provide a list of suggested answers for a standard text input field. As the user begins to type in the box, the browser automatically displays a dropdown list of options that match their characters. Unlike a standard dropdown menu where the user is forced to pick from your list, a datalist allows them to either select a suggestion or type in an entirely original response. This is incredibly useful for fields like 'Subject' or 'City' where you want to help the user avoid typos while still giving them full control over their answer. Professional developers use this tag to speed up the data entry process and improve accuracy, creating a much more modern and helpful experience that feels intelligent and responsive to the user's needs without requiring complex external software.",
                            "whatToSearch": "Creating smart input fields with HTML datalist",
                            "numberOfHours": 1.5,
                            "resources": [{ "title": "Datalist", "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/datalist", "type": "documentation" }],
                            "tags": ["Adding Auto-Suggestions While Typing", "Creating Smart Dropdown Suggestions", "Improving Form Usability"]
                        },
                        {
                            "title": "Showing progress and live results",
                            "description": "HTML provides specific elements like progress and output to give users immediate feedback while they interact with a website. The progress tag is used to show how much of a task is complete, such as a file upload or a multi-step form progress bar. The output tag is used to display the result of a calculation or a user action, such as showing the total price as a user changes the quantity of items in a cart. Using these specialized tags instead of generic text boxes is the professional standard because they have built-in accessibility features. They signal to the browser and assistive tools that the information inside them is dynamic and likely to change. This ensures that users are kept informed of their status and the results of their actions in real-time, leading to a much more engaging and transparent experience on your website.",
                            "whatToSearch": "How to use HTML progress and output elements",
                            "numberOfHours": 1.5,
                            "resources": [{ "title": "Output Element", "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/output", "type": "documentation" }],
                            "tags": ["Displaying Live Calculated Results", "Showing Progress Bars", "Giving Instant Form Feedback"]
                        }
                    ]
                },
                {
                    "title": "Validating Data & Managing <meta> info",
                    "goals": ["frontend-dev", "fullstack-dev", "mobile-dev", "frontend-interviews"],
                    "difficulty": "intermediate",
                    "numberOfHours": 5,
                    "preparationIntro": {
                        "intro": "You can use HTML to catch mistakes before a form is even submitted. Additionally, you will learn how to use hidden tags to control how your site looks on phones and in Google search results.",
                        "points": [
                            "Stop common input errors automatically using validation attributes.",
                            "Make your website fit perfectly on mobile screens.",
                            "Use hidden descriptions to improve your search engine rankings."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Apply mobile and character settings",
                            "description": "Open your index.html and ensure your <head> section includes the charset and viewport meta tags. The charset tag ensures that special characters and emojis display correctly for all users. The viewport tag is even more critical; it tells the browser to scale the website to the width of the device being used. This prevents mobile users from having to 'pinch and zoom' just to read your content. This simple step is a mandatory requirement for every professional website in the modern world, as it ensures a basic level of usability across billions of smartphones and tablets.",
                            "whatToSearch": "Importance of viewport meta tag for mobile websites",
                            "resources": [{ "title": "Meta tags", "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/meta" }]
                        },
                        {
                            "title": "Add automatic form checks",
                            "description": "Practice using validation attributes like 'minlength' for passwords and 'pattern' for specific formats like phone numbers. When a user tries to submit the form with incorrect information, the browser will automatically stop them and show a helpful warning. This hands-on task shows you how to reduce the amount of 'bad' data sent to a server. While professional developers always check data again on the server for safety, these HTML checks provide instant feedback to the user, making the form feel much more intelligent and helping them fix errors immediately without waiting for a page reload.",
                            "whatToSearch": "Using HTML pattern and minlength for form validation",
                            "resources": [{ "title": "Constraint validation", "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Constraint_validation" }]
                        }
                    ],
                    "resources": [{ "title": "Form Validation", "url": "https://developer.mozilla.org/en-US/docs/Learn/Forms/Form_validation", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Checking input with minlength, pattern, required",
                            "description": "HTML validation attributes allow you to create forms that catch user errors automatically without needing any extra programming. The 'required' attribute ensures that essential fields cannot be left blank. The 'minlength' and 'maxlength' attributes are perfect for enforcing rules on passwords or usernames. For more complex information, like a specific zip code or phone number format, you use the 'pattern' attribute, which checks the user's input against a specific rule. Using these tools is a professional standard because it improves data quality and provides a better experience for the user. Instead of sending the form and waiting for an error page, the user gets a helpful pop-up warning immediately if they make a mistake. Mastering these attributes allows you to build robust, reliable forms that guide users toward success while protecting your website from incomplete or incorrectly formatted information.",
                            "whatToSearch": "How to use HTML5 built-in form validation",
                            "numberOfHours": 2,
                            "resources": [{ "title": "Constraint Validation", "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Constraint_validation", "type": "documentation" }],
                            "tags": ["Validating Form Inputs Automatically", "Using required minlength pattern", "Catching Errors Before Submit"]
                        },
                        {
                            "title": "Meta tags for mobile and search engines",
                            "description": "Meta tags are hidden pieces of information in your code that communicate directly with browsers and search engines. The viewport meta tag is perhaps the most important for modern development because it tells the browser how to render the page on mobile devices. Without it, your site will look like a tiny, unreadable desktop version on a smartphone. Equally important is the description meta tag, which provides a short summary of your page. This summary is often what Google shows in its search results, directly influencing whether people click on your link or skip past it. Professional developers use these tags to control the identity and appearance of their site across the entire web. By correctly configuring your meta information, you ensure that your website is professional, mobile-friendly, and optimized to be found by users through search engines like Google and Bing.",
                            "whatToSearch": "Best meta tags for SEO and mobile responsiveness",
                            "numberOfHours": 2,
                            "resources": [{ "title": "Meta Tags", "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/meta", "type": "documentation" }],
                            "tags": ["Making Pages Mobile-Friendly with Viewport", "Adding Meta Description for Search", "Controlling Search Engine Indexing"]
                        },
                        {
                            "title": "UTF-8 and special characters (entities)",
                            "description": "To ensure that your website displays text correctly for a global audience, you must manage character encoding and special symbols. The charset='UTF-8' meta tag is the industry standard that allows your site to show emojis, accented letters, and characters from almost every language in the world without them turning into weird symbols or boxes. Additionally, you will learn to use HTML entities for symbols that have special meanings in code. For example, because the browser uses the '<' and '>' symbols for tags, you cannot use them directly in your text. Instead, you use codes like '&lt;' or '&gt;'. Similarly, you use '&amp;' for the ampersand symbol. Understanding how to use these entities ensures that your content is always readable and that the browser never gets confused between your written text and your actual HTML code, leading to a much more reliable and professional website.",
                            "whatToSearch": "Common HTML entities and UTF-8 encoding explained",
                            "numberOfHours": 1,
                            "resources": [{ "title": "Character Encoding", "url": "https://developer.mozilla.org/en-US/docs/Glossary/Character_encoding", "type": "documentation" }],
                            "tags": ["Setting UTF-8 Character Encoding", "Displaying Special Symbols Correctly", "Using HTML Entities (&amp; &copy; etc.)"]
                        }
                    ]
                }
            ]
        },
        {
            section: 7,
            "topics": [
                {
                    "title": "Creating Interactivity with <details> and <dialog>",
                    "goals": ["frontend-dev", "fullstack-dev", "mobile-dev", "frontend-interviews"],
                    "difficulty": "intermediate",
                    "numberOfHours": 5,
                    "preparationIntro": {
                        "intro": "Modern HTML provides built-in tags to create interactive elements like expand-and-collapse sections and pop-up windows. These features allow you to add high-level functionality to your site without needing complex scripts.",
                        "points": [
                            "Create interactive accordion sections for FAQs and hidden info.",
                            "Build professional pop-up modals that handle focus and closing automatically.",
                            "Understand how to make any part of your page editable by the user."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Build a functional accordion section",
                            "description": "Practice using the <details> and <summary> tags to create an interactive Frequently Asked Questions (FAQ) list. Place the question inside the <summary> tag and the answer directly below it inside the <details> container. This setup creates a native toggle effect where the answer is hidden until the user clicks the question. This is a standard professional technique for keeping pages organized and preventing information overload, as it allows users to scan titles and only expand the specific details they are interested in reading.",
                            "whatToSearch": "How to create HTML details and summary accordions",
                            "resources": [{ "title": "Details element", "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/details" }]
                        },
                        {
                            "title": "Launch a native pop-up window",
                            "description": "Add a <dialog> element to your project and experiment with the 'open' attribute. To see how it works professionally, use a tiny script in your browser console to call the showModal() method. This creates a pop-up that dims the rest of the page and traps the user's focus inside the box. Learning to use the native dialog tag is essential because it automatically handles complex accessibility tasks, such as closing when the user presses the Escape key, which used to require a significant amount of manual programming to achieve correctly.",
                            "whatToSearch": "Using the HTML5 dialog element for modal popups",
                            "resources": [{ "title": "Dialog element", "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog" }]
                        },
                        {
                            "title": "Test user-editable text areas",
                            "description": "Apply the contenteditable='true' attribute to a standard paragraph or div element in your code. Open your page in a browser and try clicking on that text to type and delete words as if you were in a text editor. This exercise demonstrates how web applications like online document editors allow users to modify content directly on the page. While this is a powerful tool, you will also research the security precautions necessary when using this feature to ensure that users cannot inject malicious code into your website's data structure.",
                            "whatToSearch": "HTML contenteditable attribute usage and security",
                            "resources": [{ "title": "Content Editable", "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/contenteditable" }]
                        }
                    ],
                    "preparationSlug": "html/modern",
                    "resources": [{ "title": "HTML5 Elements", "url": "https://developer.mozilla.org/en-US/docs/Web/Guide/HTML/HTML5", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Expand/collapse sections with <details> and <summary>",
                            "description": "The details and summary elements are specialized HTML tags used to create interactive disclosure widgets. The details tag acts as the parent container, while the summary tag provides the visible label or question that a user clicks on. When a user interacts with the summary, the browser automatically toggles the visibility of the remaining content inside the details tag. This is the professional standard for creating accordions, spoiler warnings, or hidden technical details because it requires no extra programming to function. From an accessibility perspective, these tags are excellent because they inform screen readers whether the section is currently 'expanded' or 'collapsed,' allowing users with visual impairments to navigate complex information hierarchies efficiently. Mastering these tags allows you to build clean, interactive layouts that improve the overall user experience by reducing visual clutter on the page.",
                            "whatToSearch": "Accessibility standards for HTML details and summary",
                            "numberOfHours": 2,
                            "resources": [{ "title": "Details Element", "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/details", "type": "documentation" }],
                            "tags": ["Creating Expand/Collapse Sections", "Building FAQ or Spoiler Boxes", "Accordion-Style Content without JavaScript"]
                        },
                        {
                            "title": "Native pop-ups with <dialog>",
                            "description": "The dialog element is a powerful HTML addition that allows developers to create modal windows and pop-up boxes natively in the browser. Before this tag existed, creating a pop-up that was accessible and secure required large amounts of complex external code. Now, the dialog tag handles many of these tasks automatically. For example, when a dialog is opened as a modal, the browser automatically prevents the user from interacting with the background content and ensures that the 'Escape' key closes the window. This provides a consistent and high-quality experience across different devices and browsers. Professional developers use the dialog tag for login screens, confirmation messages, and image lightboxes because it provides the best balance of security, performance, and accessibility. Understanding how to manage the state of a dialog window is a key technical requirement for building modern, interactive web applications that feel responsive and professional to the user.",
                            "whatToSearch": "Best practices for HTML dialog element modals",
                            "numberOfHours": 1.5,
                            "resources": [{ "title": "Dialog Element", "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog", "type": "documentation" }],
                            "tags": ["Making Native Modal Pop-ups", "Opening and Closing Dialog Windows", "Accessible Pop-ups with Focus Management"]
                        },
                        {
                            "title": "Let users edit text with contenteditable",
                            "description": "The contenteditable attribute is a global HTML property that can turn almost any static element into a field that the user can edit directly in their browser. By setting this attribute to 'true,' you allow visitors to click into paragraphs, headings, or list items and change the text content. This is the core technology behind many modern web-based tools like blog editors and collaborative document platforms. However, using this attribute in a professional environment requires a strong understanding of security. Because users can type anything into these areas, developers must ensure that the input is cleaned and checked before it is saved to a database to prevent security risks. Despite these challenges, mastering contenteditable allows you to build highly interactive and flexible user interfaces that provide a 'what you see is what you get' experience, making your web applications feel significantly more powerful and user-centric.",
                            "whatToSearch": "Security risks and sanitization for contenteditable HTML",
                            "numberOfHours": 1.5,
                            "resources": [{ "title": "Content Editable", "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/contenteditable", "type": "documentation" }],
                            "tags": ["Allowing Users to Edit Page Text", "Making Content Editable in Browser", "Using contenteditable Attribute Safely"]
                        }
                    ]
                },
                {
                    "title": "Optimizing Sites with data attributes and lazy loading",
                    "goals": ["frontend-dev", "fullstack-dev", "mobile-dev", "frontend-interviews"],
                    "difficulty": "intermediate",
                    "numberOfHours": 5,
                    "preparationIntro": {
                        "intro": "Site optimization is about making your pages load faster and storing custom information that makes your code more flexible. You will learn how to handle data and assets like a professional engineer.",
                        "points": [
                            "Store custom notes directly on HTML tags for later use.",
                            "Speed up your site by loading images only when they are needed.",
                            "Provide extra context to search engines to improve your visibility."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Store custom info with data-attributes",
                            "description": "Go to an existing list of items in your project and add a 'data-price' or 'data-id' attribute to each <li> tag. These custom attributes allow you to embed specific information into the HTML that is not visible to the user but can be easily accessed by other parts of your application later. This is a standard professional practice for keeping your data organized and ensuring that your HTML remains the 'source of truth' for the information displayed on the page. Practice naming these attributes correctly using the 'data-' prefix to follow official web standards and ensure your code remains valid.",
                            "whatToSearch": "How to use HTML5 data attributes for custom data",
                            "resources": [{ "title": "Using data attributes", "url": "https://developer.mozilla.org/en-US/docs/Learn/HTML/Howto/Use_data_attributes" }]
                        },
                        {
                            "title": "Implement lazy loading for performance",
                            "description": "Identify images in your project that are located at the bottom of the page and add the loading='lazy' attribute to them. Once applied, use the Network tab in your browser's Developer Tools to watch as the images are only downloaded when you scroll down the page. This hands-on task demonstrates one of the most effective ways to improve a website's performance. By delaying the loading of non-essential images, you ensure that the primary content reaches the user much faster, which is a critical metric for both user satisfaction and search engine rankings in professional web development.",
                            "whatToSearch": "Improving site speed with HTML lazy loading images",
                            "resources": [{ "title": "Lazy loading", "url": "https://developer.mozilla.org/en-US/docs/Web/Performance/Lazy_loading" }]
                        }
                    ],
                    "resources": [{ "title": "Global Attributes", "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Custom notes with data-* attributes",
                            "description": "Data attributes are a professional feature of HTML that allow you to store extra, custom information directly on any HTML element. By using the 'data-' prefix followed by a name of your choice, such as 'data-user-id' or 'data-category,' you can attach specific metadata to your tags that is invisible to the visitor. This technique is essential for building modern web applications because it provides a clean and standardized way to pass information between your HTML structure and your future programming logic. Unlike standard attributes like 'id' or 'class,' data attributes are specifically reserved for the developer's own use, ensuring that your custom notes never interfere with the browser's default behavior. Mastering this concept is vital for creating flexible, data-driven websites that can manage complex information without cluttering the visual interface of the page.",
                            "whatToSearch": "Professional use cases for HTML data attributes",
                            "numberOfHours": 2,
                            "resources": [{ "title": "Using Data Attributes", "url": "https://developer.mozilla.org/en-US/docs/Learn/HTML/Howto/Use_data_attributes", "type": "documentation" }],
                            "tags": ["Storing Custom Data with data Attributes", "Adding Hidden Notes to Elements", "Using Data for JavaScript or CSS"]
                        },
                        {
                            "title": "Helping search engines with Microdata",
                            "description": "Microdata is a set of specific HTML attributes used to provide extra context to search engines about the content of your page. By using attributes like 'itemscope' and 'itemtype,' you can explicitly tell Google that a specific section of your page is a product review, a recipe, or a person's contact information. This is part of what developers call the 'Semantic Web.' When search engines understand exactly what your data represents, they can display 'rich results' in the search listings, such as star ratings, cooking times, or event dates. Using microdata is a high-level professional skill that directly impacts a website's visibility and click-through rate. It ensures that your data is not just a string of text, but a meaningful piece of information that can be correctly categorized and displayed by automated systems across the internet.",
                            "whatToSearch": "Introduction to HTML microdata and Schema.org",
                            "numberOfHours": 1.5,
                            "resources": [{ "title": "Microdata", "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/itemscope", "type": "documentation" }],
                            "tags": ["Adding Structured Data for Search Engines", "Using Microdata itemscope itemtype", "Improving Google Rich Results"]
                        },
                        {
                            "title": "Faster pages with loading='lazy'",
                            "description": "The loading attribute is a powerful optimization tool that allows developers to control when the browser downloads images and iframes. By setting this attribute to 'lazy,' you instruct the browser to wait until the user scrolls near the element before starting the download. This is a critical performance technique for modern websites, especially those with many images or long pages. By only loading what is visible, you significantly reduce the initial download size of the page, which makes the site feel much faster and more responsive for the user. It also saves data for mobile visitors who may not ever scroll to the bottom of the page. Professional web engineering requires a constant focus on these performance metrics, and implementing native lazy loading is one of the simplest and most effective ways to ensure your website meets the high speed standards required for modern search engine rankings and user retention.",
                            "whatToSearch": "Native HTML lazy loading for images and iframes",
                            "numberOfHours": 1.5,
                            "resources": [{ "title": "Lazy Loading", "url": "https://developer.mozilla.org/en-US/docs/Web/Performance/Lazy_loading", "type": "documentation" }],
                            "tags": ["Speeding Up Pages with Lazy Loading", "Deferring Image and iframe Loads", "Improving Performance on Long Pages"]
                        }
                    ]
                }
            ]
        },
        {
            section: 8,
            "topics": [
                {
                    "title": "Designing for Accessibility using ARIA",
                    "goals": ["frontend-dev", "fullstack-dev", "mobile-dev", "frontend-interviews"],
                    "difficulty": "advanced",
                    "numberOfHours": 6,
                    "preparationIntro": {
                        "intro": "Web accessibility ensures that your website works perfectly for everyone, including people who use screen readers or navigate using only a keyboard. You will learn how to use professional standards to make your code inclusive and easy to navigate for all users.",
                        "points": [
                            "Implement a skip link to improve the experience for keyboard users.",
                            "Learn to use ARIA roles only when standard HTML is not enough.",
                            "Audit your site for color contrast and keyboard focus visibility."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Add a functional skip-to-content link",
                            "description": "At the very top of your index.html file, add a link that points to the ID of your main content area, such as <a href='#main'>Skip to main content</a>. This link should be hidden by default but become visible when a user hits the 'Tab' key. This is a vital professional requirement for accessibility because it allows people who navigate with a keyboard to bypass long menus and jump straight to the primary information on your page, saving them time and frustration. Mastering this simple addition shows that you understand the needs of diverse users and follow industry-standard inclusive design practices.",
                            "whatToSearch": "How to implement an accessible HTML skip link",
                            "resources": [{ "title": "Web accessibility", "url": "https://developer.mozilla.org/en-US/docs/Learn/Accessibility" }]
                        },
                        {
                            "title": "Conduct a full keyboard navigation test",
                            "description": "Open your project in the browser and put your mouse aside. Use only the 'Tab' key to move through links and buttons, and use 'Enter' or 'Space' to interact with them. Ensure that you can clearly see which element is currently selected (focused). This hands-on test is the most effective way to identify accessibility 'trap' areas where a user might get stuck. Professional developers perform this audit regularly to ensure their websites are fully functional for users who cannot use a mouse, which is a key part of delivering a high-quality, professional digital product.",
                            "whatToSearch": "Testing website accessibility with keyboard only",
                            "resources": [{ "title": "ARIA roles", "url": "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles" }]
                        },
                        {
                            "title": "Audit color contrast for readability",
                            "description": "Use a tool like the WebAIM Contrast Checker to test the relationship between your text color and your background color. Professional standards require a contrast ratio of at least 4.5:1 for normal text to ensure it is readable for people with low vision or color blindness. This step involves selecting the specific colors used in your project and adjusting them until they pass the official accessibility guidelines. By prioritizing contrast, you ensure that your content is clear and legible for the widest possible audience, which is a hallmark of professional-grade web engineering.",
                            "whatToSearch": "WCAG color contrast standards for web developers",
                            "resources": [
                                { "title": "Keyboard accessibility", "url": "https://web.dev/keyboard-access/" },
                                { "title": "Color contrast", "url": "https://webaim.org/articles/contrast/" }
                            ]
                        }
                    ],
                    "preparationSlug": "html/accessibility",
                    "resources": [{ "title": "Web Accessibility", "url": "https://developer.mozilla.org/en-US/docs/Learn/Accessibility", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Skip link for faster keyboard navigation",
                            "description": "A skip link is a hidden internal link used as an accessibility landmark at the very beginning of an HTML document. Its primary purpose is to allow users who navigate the web via keyboards or switch devices to skip over repetitive content, such as long navigation menus, and jump directly to the main content of the page. In a professional environment, this link is typically visually hidden until it receives focus through the 'Tab' key. Implementing a skip link is a critical requirement for meeting official accessibility standards. It significantly improves the user experience for individuals with motor impairments or those who rely on screen readers by reducing the number of keypresses needed to reach important information. Understanding how to set up this simple anchor effectively is a mark of a developer who cares about inclusivity and follows the best practices established by the global web development community.",
                            "whatToSearch": "HTML skip to main content link best practices",
                            "numberOfHours": 1,
                            "resources": [{ "title": "Skip links", "url": "https://web.dev/articles/skip-nav", "type": "article" }],
                            "tags": ["Adding Skip to Main Content Link", "Helping Keyboard Users Skip Navigation", "Improving Accessibility for Keyboard Navigation"]
                        },
                        {
                            "title": "Extra help with ARIA roles and labels",
                            "description": "ARIA, which stands for Accessible Rich Internet Applications, is a set of specialized attributes used to provide extra information to assistive technologies when standard HTML tags fall short. While professional developers always try to use meaningful HTML tags first, ARIA is necessary for complex interactive elements like custom dropdowns or live notification areas. For example, the 'aria-label' attribute can provide a descriptive name for a button that only contains an icon. However, the most important rule in professional development is to use ARIA sparingly. Overusing these attributes or using them incorrectly can actually make a website harder to navigate. Learning when to apply ARIA roles and when to stick to native HTML is a sophisticated skill that ensures your web applications are robust, understandable, and usable for people who rely on specialized tools to browse the internet.",
                            "whatToSearch": "Introduction to ARIA roles and labels for beginners",
                            "numberOfHours": 1.5,
                            "resources": [{ "title": "ARIA Roles", "url": "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles", "type": "documentation" }],
                            "tags": ["Using ARIA Roles and Labels Correctly", "Enhancing Accessibility When Needed", "Avoiding Overuse of ARIA"]
                        },
                        {
                            "title": "Good keyboard focus and tab order",
                            "description": "Managing keyboard focus is a fundamental part of creating a professional and accessible user interface. By default, browsers allow users to move through interactive elements like links and form fields in the order they appear in the HTML code. As a developer, you must ensure that this 'tab order' is logical and follows the visual flow of the page. You must also ensure that the 'focus indicator'—the outline that appears around a selected element—is clearly visible at all times. If you remove this outline without providing a better alternative, keyboard users will lose track of where they are on the page. Additionally, you should avoid using the 'tabindex' attribute with positive numbers, as this breaks the natural flow of the page and creates confusion. Mastering focus management ensures that your website is navigable for everyone, providing a smooth and predictable experience regardless of the input device being used.",
                            "whatToSearch": "Managing HTML keyboard focus and tab order",
                            "numberOfHours": 1.5,
                            "resources": [{ "title": "Keyboard Accessibility", "url": "https://web.dev/keyboard-access/", "type": "article" }],
                            "tags": ["Ensuring Smooth Keyboard Navigation", "Managing Focus and Tab Order", "Making Focus Visible on Page"]
                        },
                        {
                            "title": "Color contrast for easy reading",
                            "description": "Color contrast refers to the difference in brightness between the text in the foreground and the background color it sits on. Maintaining a high level of contrast is a professional standard that makes your website readable for everyone, especially for people with visual impairments like color blindness or low vision. Following the Web Content Accessibility Guidelines (WCAG), developers aim for a contrast ratio that ensures text stands out clearly. This practice does not just help people with disabilities; it also improves the user experience for individuals using their phones in bright sunlight or on screens with low brightness. By regularly testing your color choices with automated tools, you ensure that your design is inclusive and that your message is communicated effectively to every visitor. High contrast is a sign of a thoughtful developer who prioritizes readability and user comfort over purely aesthetic choices that might exclude some members of the audience.",
                            "whatToSearch": "Checking HTML color contrast for WCAG compliance",
                            "numberOfHours": 2,
                            "resources": [{ "title": "Color Contrast", "url": "https://webaim.org/articles/contrast/", "type": "article" }],
                            "tags": ["Checking and Fixing Color Contrast", "Following WCAG Standards", "Improving Readability for Low Vision"]
                        }
                    ]
                },
                {
                    "title": "Mastering SEO & Social Media tags",
                    "goals": ["frontend-dev", "fullstack-dev", "mobile-dev", "frontend-interviews"],
                    "difficulty": "advanced",
                    "numberOfHours": 5,
                    "preparationIntro": {
                        "intro": "Search Engine Optimization (SEO) and social media sharing tags control how your website is represented across the internet. You will learn to use hidden metadata to ensure your site looks professional in search results and on social platforms.",
                        "points": [
                            "Control your site's appearance in Google search results.",
                            "Make shared links look professional with Open Graph images and titles.",
                            "Build a complete, real-world HTML project to showcase your skills."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Optimize your page for search engines",
                            "description": "Go to the <head> of your project and add a meta description tag with a concise, 150-character summary of your content. This summary is what search engines often display as a snippet in their results. Then, practice adding Open Graph tags (og:title, og:image, og:description) to control how your link appears when shared on platforms like WhatsApp or Facebook. This step is a vital professional skill because it directly influences your website's visibility and the likelihood of users clicking on your content. Testing these tags using a preview tool ensures that your site presents a high-quality, trustworthy image to the entire web before you ever go live.",
                            "whatToSearch": "How to use Open Graph and meta descriptions for SEO",
                            "resources": [
                                { "title": "SEO starter guide", "url": "https://developers.google.com/search/docs/fundamentals/seo-starter-guide" },
                                { "title": "Open Graph Protocol", "url": "https://ogp.me/" }
                            ]
                        },
                        {
                            "title": "Debug your social media presence",
                            "description": "Use a tool like the Facebook Sharing Debugger or the Twitter Card Validator to see exactly how your website's metadata is interpreted by social platforms. Enter the URL of a page (or a local test URL) to see a preview of the title, description, and image. This hands-on task allows you to fix common issues, such as images not appearing or titles being cut off, before your users see them. Professional developers use these tools to guarantee that every shared link acts as a professional advertisement for their work, ensuring that the first impression a user has of their site is polished and engaging.",
                            "whatToSearch": "Testing website social media preview tags",
                            "resources": [
                                { "title": "Facebook Sharing Debugger", "url": "https://developers.facebook.com/tools/debug/" },
                                { "title": "Twitter Card Validator", "url": "https://cards-dev.twitter.com/validator" }
                            ]
                        }
                    ],
                    "resources": [{ "title": "Search Engine Optimization", "url": "https://developers.google.com/search/docs/fundamentals/seo-starter-guide", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Social sharing tags (Open Graph)",
                            "description": "Open Graph tags are specialized metadata elements that tell social media platforms exactly how to display your website when it is shared in a post or message. By including tags for the title, description, and a specific preview image, you ensure that your link looks professional and enticing rather than showing a random image or a broken description. This is a non-negotiable standard in modern web development because social sharing is a primary way that content spreads online. When you control these tags, you control your brand's identity on third-party platforms. Learning to implement and test these tags correctly allows you to increase engagement and ensure that your website presents its best possible image to a global audience, regardless of where the link is posted or who is sharing it.",
                            "whatToSearch": "Implementing Open Graph meta tags for social media",
                            "numberOfHours": 1.5,
                            "resources": [{ "title": "Open Graph Protocol", "url": "https://ogp.me/", "type": "documentation" }],
                            "tags": ["Making Pages Look Good When Shared", "Adding Open Graph Meta Tags", "Controlling Social Media Previews"]
                        },
                        {
                            "title": "Structured data with JSON-LD",
                            "description": "JSON-LD is a method of adding structured data to your HTML that provides a highly organized map of your content for search engines. Unlike regular text, JSON-LD is written in a specific format that computers can read instantly. By using this technology, you can tell Google exactly what your page represents, such as a product, a recipe, a person, or a local business. This often results in 'Rich Snippets,' which are enhanced search results that include extra information like star ratings, prices, or event dates. Using JSON-LD is an advanced professional technique that significantly boosts a website's visibility and click-through rate. It ensures that your information is not just found, but is presented in a way that is most useful and appealing to potential visitors, making your site stand out in a crowded search market.",
                            "whatToSearch": "How to add JSON-LD structured data to HTML",
                            "numberOfHours": 1.5,
                            "resources": [{ "title": "Structured Data", "url": "https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data", "type": "documentation" }],
                            "tags": ["Adding Structured Data for Rich Search Results", "Using JSON-LD with Schema.org", "Enhancing Google Listings"]
                        },
                        {
                            "title": "Build your final HTML project",
                            "description": "The final step in mastering HTML is to combine everything you have learned into a complete, professional project. You will build a multi-page personal portfolio or a detailed blog structure using only HTML. This project must include a semantic layout with headers and footers, organized text using a correct heading hierarchy, accessible data tables, functional forms with validation, and optimized media with descriptive alt text. You will also include all the necessary meta tags for mobile responsiveness and SEO. By completing this project, you demonstrate that you can structure a complex website from scratch following modern industry standards. This project serves as the foundation for your future work, providing a clean and professional base that is ready to be styled with CSS and enhanced with JavaScript in the next stage of your development journey.",
                            "whatToSearch": "Creating a professional HTML-only portfolio project",
                            "numberOfHours": 2,
                            "resources": [
                                { "title": "HTML-only portfolio project", "url": "https://developer.mozilla.org/en-US/docs/Learn/HTML/Introduction_to_HTML/Document_and_website_structure", "type": "documentation" },
                                { "title": "Structuring a page of content", "url": "https://developer.mozilla.org/en-US/docs/Learn/HTML/Introduction_to_HTML/Structuring_a_page_of_content", "type": "documentation" }
                            ],
                            "tags": ["Building Your First Complete HTML Page", "Creating Portfolio or Blog Layout", "Putting Everything Together"]
                        }
                    ]
                }
            ]
        },
    ]
};
