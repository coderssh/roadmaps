import { Roadmap } from '@/types/roadmap';

export const cssRoadmap: Roadmap = {
    slug: 'css',
    title: 'CSS Roadmap',
    description: 'Learn how to style web pages: colors, spacing, layout, and making things look good on any screen.',
    type: 'technology',
    introduction: {
        whatIs: 'CSS (Cascading Style Sheets) is the language that controls how your HTML looks—colors, fonts, spacing, and layout. You write rules that say "for this part of the page, use this style." HTML holds the content and structure; CSS holds the look. That split is the basis of styling the web.',
        whyNeeded: 'Every website needs CSS. Without it, pages would be plain black text on white. CSS makes sites readable, beautiful, and usable on any device. Learning it properly—selectors, the box model, Flexbox, Grid, and responsive design—gives you the skills to build modern, professional interfaces.',
        technologies: ['Box Model', 'Flexbox & Grid', 'Responsive Design', 'Accessibility'],
        introStatement: 'Follow this step-by-step roadmap to master CSS from foundations to professional standards—with clear preparation steps and MDN resources for each topic.',
    },
    seo: {
        title: 'CSS Roadmap for Beginners – How to Learn CSS Step by Step | Coders.sh',
        description: 'Learn CSS step by step with this beginner-friendly CSS roadmap. Covers fundamentals, layouts, Flexbox, Grid, projects, and best practices.',
        keywords: [
            'CSS roadmap',
            'learn CSS',
            'CSS tutorial',
            'CSS for beginners',
            'CSS course',
            'CSS layout',
            'Flexbox CSS',
            'CSS Grid',
            'responsive design',
        ],
        faqs: [
            {
                question: 'What is CSS?',
                answer: 'CSS (Cascading Style Sheets) controls the visual presentation of HTML—colors, typography, spacing, layouts, animations, and more. You write rules using selectors (targeting elements) and declarations (properties + values). In 2026, CSS is more powerful than ever with native nesting, container queries, subgrid, scroll-driven animations, and conditional styling via if(). Every modern website relies on CSS for responsive, accessible, and engaging designs.',
            },
            {
                question: 'How long does it take to learn CSS?',
                answer: 'The time to learn CSS varies greatly depending on your available time, prior experience (especially with HTML), daily study/practice hours, and how much you build projects. This roadmap is structured progressively—from basics to advanced modern features—so you can follow it at your own pace. Beginners with consistent daily practice (1–3+ hours) often master core concepts like selectors, box model, Flexbox, and Grid in 2–6 weeks. Reaching confident, professional-level skills—including animations, accessibility, responsive design with container queries, native nesting, and real-world project work—typically takes 2–6 months total, but it can be faster with intensive effort or slower if learning part-time. The key is consistency, hands-on coding, and adjusting based on your schedule rather than rushing. Build projects along the way to reinforce everything.',
            },
            {
                question: 'What will I learn in the CSS roadmap?',
                answer: 'The roadmap covers: CSS fundamentals (syntax, selectors, colors, units, typography), the box model & box-sizing, display types & overflow, pseudo-classes/elements, positioning, Flexbox + Grid (including subgrid), responsive design (media queries + container queries), accessibility best practices (contrast, focus, reduced-motion), CSS variables/custom properties, animations/transitions/scroll-driven effects, modern additions (nesting, :has(), if()), methodology (BEM), utility-first tools (Tailwind), and a capstone project to build a complete, responsive site.',
            },
            {
                question: 'Do I need to know HTML before learning CSS?',
                answer: 'Yes—CSS styles HTML elements, so a solid grasp of HTML structure (tags, attributes, semantic elements, classes/IDs) is essential. Many people learn HTML basics first, then start CSS immediately after. You can learn them in parallel after covering HTML headings, paragraphs, lists, links, images, and basic forms.',
            },
            {
                question: 'Is CSS hard to learn?',
                answer: 'CSS starts easy—you can see results in minutes. Challenges come with mastering layout (Flexbox/Grid specificity, centering, responsive behavior) and debugging cascade/specificity issues. Modern CSS (2026) actually makes many tasks simpler with container queries, subgrid, and native nesting. This roadmap breaks everything into clear, progressive steps with practice tasks, so most learners feel comfortable with core concepts in 3–5 weeks.',
            },
            {
                question: 'What is the best way to learn CSS?',
                answer: 'Practice actively: style real HTML pages, experiment in browser DevTools, rebuild UI components daily, and follow a logical progression (this roadmap’s order + MDN references). Build small-to-medium projects (cards, navbars, landing pages, dashboards) to apply concepts. Use modern browser features, inspect pro sites, and avoid over-relying on frameworks until you understand vanilla CSS well.',
            },
            {
                question: 'Should I learn vanilla CSS or jump straight to Tailwind/Bootstrap in 2026?',
                answer: 'Learn vanilla CSS first (at least through Grid, container queries, and variables). Understanding how CSS works makes you faster and better at debugging/customizing frameworks like Tailwind. Use Tailwind after Week 5–6 for productivity once you grasp the underlying principles—many pros know both deeply.',
            },
            {
                question: 'What modern CSS features should beginners focus on in 2026?',
                answer: 'After mastering Flexbox/Grid: container queries (for component-level responsiveness), native CSS nesting, the :has() selector, CSS variables, scroll-driven animations, and modern color functions (oklch, color-mix). These are now well-supported and dramatically reduce JavaScript or complex workarounds for common UI patterns.',
            },
        ],
    },
    goalWhy: {
        'frontend-dev': 'As a frontend developer, CSS is how you turn HTML structure into the look and feel users see. You control colors, typography, spacing, layout with Flexbox and Grid, responsive design, and accessibility. Strong CSS skills let you match designs precisely, build reusable components, and create fast, accessible interfaces. Every frontend role expects solid CSS.',
        'backend-dev': 'As a backend developer, CSS is not something you need to master. However, having a basic understanding helps you write clean, predictable HTML for server-rendered pages, emails, and admin panels. It allows you to apply correct class names, avoid breaking layouts, and communicate effectively with frontend developers when working on full-stack features. A minimal awareness of CSS and responsiveness is sufficient for most backend roles.',
        'fullstack-dev': 'As a fullstack developer, you own both logic and UI. CSS is essential for building complete, polished interfaces without depending on a dedicated frontend dev for every screen. You will use Flexbox, Grid, responsive design, and accessibility practices daily. Strong CSS speeds up feature work and improves the quality of what you ship.',
        'mobile-dev': 'As a mobile developer, you work with WebViews, hybrid screens, and in-app web content. CSS controls how that content looks and behaves across devices. Understanding layout, responsive design, and CSS variables helps you integrate web views cleanly, fix rendering quirks, and keep branded content consistent in native apps.',
        'data-analyst': 'As a data analyst, CSS is not a core skill you need to focus on. Most of your work involves analyzing data and presenting insights through tools that already handle styling for you. However, a basic awareness of CSS can help you make small layout or formatting adjustments in dashboards, reports, or embedded visuals, and communicate better with frontend or BI teams. A minimal understanding is enough, and deep CSS knowledge is not required.',
        'data-engineer': 'As a data engineer, CSS is not a skill you need to focus on. Most internal tools, pipelines, and dashboards you work with already provide built-in styling. A basic awareness can help you avoid breaking layouts or make minor adjustments when needed, but deep CSS knowledge is not required for data engineering roles.',
        'ml-engineer': 'As an ML engineer, CSS is not a core requirement. Tools like Gradio and Streamlit handle most UI and styling concerns for you. Having a minimal understanding can help with small layout tweaks or readability improvements, but learning CSS in depth is unnecessary for most ML engineering work.',
        'frontend-interviews': 'Frontend interviews often test CSS: box model, Flexbox, Grid, responsive design, specificity, and accessibility. You need to explain layout choices, write centering and grid code, and discuss performance and best practices. This roadmap prepares you for those questions.',
        'backend-interviews': 'Backend interviews do not expect CSS knowledge. Interviewers focus on APIs, databases, system design, and backend architecture. You may briefly discuss server-rendered pages or frontend integration, but a high-level understanding of how HTML is delivered is enough—CSS details are not required.',
        'data-interviews': 'Data interviews focus on analysis, SQL, statistics, and business insights rather than CSS. When discussing dashboards or reports, interviewers care more about clarity of insights and decision-making impact. CSS knowledge is not expected, and any styling discussion remains high level.'
    },
    sections: [
        {
            section: 1,
            'title': 'CSS Foundations & Initial Styling',
            'description': 'This week focuses on the core building blocks of CSS. You will learn how to connect a stylesheet to an HTML document and write your first styling rules. By the end of this week, you will understand how to change colors, modify fonts, and use browser developer tools to test changes live. We avoid complex metaphors and focus on the direct relationship between the code you write and the visual changes you see on the screen. You will also learn how the browser decides which styles to apply when multiple rules overlap, a concept known as the cascade and specificity.',
            'topics': [
                {
                    'title': 'Getting Started with CSS',
                    'goals': ['frontend-dev', 'fullstack-dev', 'mobile-dev', 'frontend-interviews'],
                    'difficulty': 'beginner',
                    'numberOfHours': 6,
                    'preparationIntro': {
                        'intro': 'CSS is the language used to design websites. While HTML provides the raw text and structure, CSS is what makes that content look good. Without CSS, every website would look like a plain text document. You will learn how to write instructions that tell the browser exactly how to display your HTML elements, from the color of a heading to the spacing between paragraphs.',
                        'points': [
                            'A CSS rule has a selector (the target) and a property/value pair (the change).',
                            'You must use the <link> tag inside the HTML <head> to connect your CSS file.',
                            'Browsers have built-in tools (DevTools) that let you edit CSS and see results immediately.',
                            'The order of your rules matters because the browser reads from top to bottom.'
                        ]
                    },
                    'preparationSteps': [
                        {
                            'title': 'Create your project files',
                            'description': 'Create a new folder on your computer to keep your work organized. Inside this folder, create two files: index.html and style.css. This is the standard way to keep your website content separate from your design code. Professional developers always use separate files so they can manage large amounts of code without getting confused. You can use any text editor like VS Code or Notepad++ to create these files.',
                            'whatToSearch': 'how to create html and css files in vscode',
                            'resources': [
                                {
                                    'title': 'Starting with CSS',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Learn/CSS/First_steps/Getting_started'
                                }
                            ]
                        },
                        {
                            'title': 'Link CSS to HTML',
                            'description': 'Open your index.html file in your text editor. Inside the <head> section of your HTML, you must add a link tag. Set the rel attribute to "stylesheet" and the href attribute to "style.css". This small line of code acts as a bridge, telling the browser to look at your style file to decide how the page should look. If you skip this step, your HTML will remain a plain text document regardless of what you write in your CSS file.',
                            'whatToSearch': 'how to link external css to html using link tag',
                            'resources': [
                                {
                                    'title': 'How to link CSS',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Learn/CSS/First_steps/How_CSS_is_structured'
                                }
                            ]
                        },
                        {
                            'title': 'Use Browser DevTools for Testing',
                            'description': 'Every modern browser like Chrome or Firefox has built-in tools for developers. You can right-click any element on your page and select "Inspect" to see its styles. The Styles panel allows you to type new CSS rules and see them apply to your page instantly without saving your file. This is the fastest way to experiment with different colors or sizes before you commit to writing the final code in your stylesheet. You will use this tool every single day as a developer to fix visual bugs.',
                            'whatToSearch': 'how to inspect element and edit css in chrome devtools',
                            'resources': [
                                {
                                    'title': 'Chrome DevTools CSS',
                                    'url': 'https://developer.chrome.com/docs/devtools/css/'
                                }
                            ]
                        },
                        {
                            'title': 'Verify the Connection with a Test Rule',
                            'description': 'To make sure your files are talking to each other, write a simple test rule in your style.css file. Set the background color of the body to a bright color like "red." Save both files and refresh your browser. If the page turns red, you know your setup is perfect. If nothing changes, you likely have a typo in your file names or the link tag. Once you see the color change, you can delete the test rule and start building your real design with confidence.',
                            'whatToSearch': 'troubleshoot css not loading in html',
                            'resources': [
                                {
                                    'title': 'CSS Troubleshooting',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Learn/CSS/First_steps/How_CSS_is_structured#troubleshooting_css'
                                }
                            ]
                        },
                        {
                            'title': 'Set Up a Basic HTML Structure',
                            'description': 'In your index.html file, add the basic building blocks like the doctype declaration, the html tag, the head, and the body. Inside the body, add a few elements like an h1 heading and a paragraph. Having actual text on your page is necessary because CSS cannot style an empty page. By creating this structure now, you provide a target for your CSS selectors. This ensures that when you move to the styling phase, you have a real foundation to work on and can immediately see the results of your code.',
                            'whatToSearch': 'basic html5 boilerplate structure',
                            'resources': [
                                {
                                    'title': 'HTML Boilerplate',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Glossary/Doctype'
                                }
                            ]
                        }
                    ],
                    'preparationSlug': 'css/intro',
                    'resources': [
                        {
                            'title': 'CSS Basics',
                            'url': 'https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web/CSS_basics',
                            'type': 'documentation'
                        }
                    ],
                    'subtopics': [
                        {
                            'title': 'Introduction to CSS',
                            'description': 'CSS stands for Cascading Style Sheets. It is the code that controls the visual presentation of a web page. In this subtopic, you will learn the basic syntax that makes up every CSS file. You will learn how to write a simple rule that changes the color of a paragraph or the size of a heading. The goal is to get comfortable with the format of CSS: selecting an item and then providing a list of visual changes for that item within curly braces. This is the first step in turning a plain document into a designed interface.',
                            'whatToSearch': 'What is CSS and basic syntax',
                            'resources': [
                                {
                                    'title': 'What is CSS?',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Learn/CSS/First_steps/What_is_CSS',
                                    'type': 'documentation'
                                }
                            ],
                            'numberOfHours': 1,
                            'tags': [
                                'Understanding CSS purpose',
                                'Basic CSS structure'
                            ]
                        },
                        {
                            'title': 'Why CSS is Important for HTML',
                            'description': 'HTML is strictly for content and structure, while CSS is strictly for style. This is called the "separation of concerns." By keeping them separate, you can change the entire look of a website just by editing one CSS file without touching the HTML. It makes your code easier to manage and faster for browsers to load. You will learn why putting style directly into your HTML tags is a bad practice and how using a central stylesheet allows you to keep your projects organized and professional.',
                            'whatToSearch': 'Importance of separating HTML and CSS',
                            'resources': [
                                {
                                    'title': 'How CSS affects HTML',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Learn/CSS/First_steps/What_is_CSS#how_does_css_actually_work',
                                    'type': 'documentation'
                                }
                            ],
                            'numberOfHours': 1,
                            'tags': [
                                'Separation of concerns',
                                'HTML and CSS relationship'
                            ]
                        },
                        {
                            'title': 'Writing CSS Rules',
                            'description': 'A CSS rule set is the complete block of code that applies styles to an element. It starts with a selector, like \'h1\' or \'p\'. After the selector, you use curly braces { } to hold your declarations. Each declaration includes a property name (like \'color\') followed by a colon, a value (like \'blue\'), and a semicolon. Semicolons are required at the end of every declaration to prevent errors. You will practice writing these rules to change basic text properties and understand how the browser reads them from top to bottom.',
                            'whatToSearch': 'CSS rule set structure selector property value',
                            'resources': [
                                {
                                    'title': 'CSS Syntax',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/Syntax',
                                    'type': 'documentation'
                                }
                            ],
                            'numberOfHours': 2,
                            'tags': [
                                'How to write CSS syntax',
                                'Defining selectors',
                                'Setting property values'
                            ]
                        },
                        {
                            'title': 'Adding CSS to HTML',
                            'description': 'There are three ways to add CSS to HTML: External, Internal, and Inline. External CSS uses a separate file and is the best method for real projects because it keeps code organized. Internal CSS uses a <style> tag inside the HTML file, which is useful for small, single-page tests. Inline CSS is written directly inside an HTML tag using a style attribute, but this is usually avoided because it makes code hard to maintain. You will learn when to use each and why the external stylesheet is the industry standard for professional web development.',
                            'whatToSearch': 'External vs Internal vs Inline CSS',
                            'resources': [
                                {
                                    'title': 'Ways to insert CSS',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Learn/CSS/First_steps/How_CSS_is_structured#applying_css_to_html',
                                    'type': 'documentation'
                                }
                            ],
                            'numberOfHours': 1.5,
                            'tags': [
                                'Linking external stylesheets',
                                'Using internal style tags',
                                'Understanding inline styles'
                            ]
                        },
                        {
                            'title': 'Writing Code Comments',
                            'description': 'Comments are notes you leave in your code that the browser ignores. They are written between /* and */. Using comments helps you organize your stylesheet into sections, such as \'Header Styles\' or \'Footer Styles\'. This is very helpful when your CSS file grows to hundreds of lines. You will practice adding comments to explain why you chose certain styles or to temporarily disable a rule while testing your design without deleting the code permanently.',
                            'whatToSearch': 'how to add comments in css',
                            'resources': [
                                {
                                    'title': 'CSS Comments',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/Comments',
                                    'type': 'documentation'
                                }
                            ],
                            'numberOfHours': 0.5,
                            'tags': [
                                'How to comment code',
                                'Organizing stylesheets'
                            ]
                        }
                    ]
                },
                {
                    'title': 'Selectors and Rule Priority',
                    'goals': ['frontend-dev', 'fullstack-dev', 'mobile-dev', 'frontend-interviews'],
                    'difficulty': 'beginner',
                    'numberOfHours': 4,
                    'preparationIntro': {
                        'intro': 'Selectors are the labels you use to target specific HTML elements. If you want to style every paragraph, you use a tag selector. If you want to style only one specific item, you use an ID. If you want to style a group of items, you use a class. Specificity is the set of rules the browser uses to decide which CSS style \'wins\' when multiple rules try to change the same element.',
                        'points': [
                            'Element selectors target all tags of a certain type (e.g., div).',
                            'Class selectors start with a dot (.) and can be used on many elements.',
                            'ID selectors start with a hash (#) and must only be used on one element.',
                            'The browser uses a priority system to resolve style conflicts.'
                        ]
                    },
                    'preparationSteps': [
                        {
                            'title': 'Identify Classes and IDs',
                            'description': 'Look at an HTML file and identify the "class" and "id" attributes. Practice writing a CSS selector for each in your stylesheet. Use a dot (.) before a class name and a hash (#) before an ID. It is important to remember that classes are designed for repeating styles across many different elements, while IDs must be used for only one unique element on a page. Professional developers use classes for almost everything to keep their code flexible, only using IDs for specific tasks like linking to a section of a page or for very high-priority styling.',
                            'whatToSearch': 'difference between css class and id selectors',
                            'resources': [
                                {
                                    'title': 'Class and ID Selectors',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/Class_selectors'
                                }
                            ]
                        },
                        {
                            'title': 'Observe Style Overrides',
                            'description': 'Write two CSS rules for the same paragraph tag in your stylesheet. Set the color to blue in the first rule and red in the second rule. Place the second rule lower down in the file. Notice how the browser chooses the red color because it was written last. This is the "Cascade" in action. Understanding that the order of your code matters will help you troubleshoot why certain styles are not appearing. You can use this behavior to create a "base" style at the top of your file and then override it with a specific style further down.',
                            'whatToSearch': 'how the css cascade works for beginners',
                            'resources': [
                                {
                                    'title': 'The Cascade',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Learn/CSS/Building_blocks/Cascade_and_inheritance'
                                }
                            ]
                        },
                        {
                            'title': 'Test Selector Strength',
                            'description': 'Create an HTML element that has both a class and an ID. Write a CSS rule for the class that sets one color, and another rule for the ID that sets a different color. Even if the class rule is lower in the file, the ID rule will win. This is because IDs have higher "specificity" or strength than classes. Practice this with different combinations, such as a tag selector versus a class selector. Learning how the browser calculates this strength will stop you from being confused when your styles are being ignored by a more powerful selector elsewhere in your code.',
                            'whatToSearch': 'understanding css specificity rules',
                            'resources': [
                                {
                                    'title': 'Specificity Explained',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/Specificity'
                                }
                            ]
                        },
                        {
                            'title': 'Group Multiple Selectors',
                            'description': 'Sometimes you want several different elements to share the exact same style. Instead of writing the same code three times, you can group selectors by separating them with a comma. For example, "h1, h2, p { color: blue; }". This keeps your stylesheet small, clean, and much easier to read. Practice grouping your headings and paragraphs together to give them a consistent font. This is a standard professional practice that makes it much faster to change the look of your entire website by editing only one single rule instead of searching through hundreds of lines of code.',
                            'whatToSearch': 'how to group css selectors with commas',
                            'resources': [
                                {
                                    'title': 'Selector Grouping',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/Selector_list'
                                }
                            ]
                        },
                        {
                            'title': 'Use the Universal Selector for Resets',
                            'description': 'The asterisk symbol (*) is the universal selector, and it targets every single element on your webpage. Practice using it to set a default font-family or to remove the default margins that browsers add to everything. This is often called a "CSS Reset." By starting your stylesheet with a universal rule, you ensure a consistent look across different browsers like Chrome and Safari. While you should use it sparingly, it is the perfect tool for ensuring that every part of your website starts from a clean, predictable state before you begin adding more specific designs.',
                            'whatToSearch': 'how to use the css universal selector',
                            'resources': [
                                {
                                    'title': 'Universal Selector',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/Universal_selectors'
                                }
                            ]
                        }
                    ],
                    'resources': [
                        {
                            'title': 'Basic Selectors',
                            'url': 'https://developer.mozilla.org/en-US/docs/Learn/CSS/Building_blocks/Selectors/Type_Class_and_ID_Selectors',
                            'type': 'documentation'
                        }
                    ],
                    'subtopics': [
                        {
                            'title': 'Element, Class, and ID Selectors',
                            'description': 'You will learn how to differentiate between the three primary ways to target HTML. Tag selectors (like \'body\') are broad. Class selectors (like \'.btn-primary\') allow you to apply the same style to different types of elements across your site. ID selectors (like \'#main-header\') are highly specific and should be used sparingly. You will practice applying styles to multiple elements using classes and see how changing one class rule updates every element using that class across your entire webpage simultaneously.',
                            'whatToSearch': 'css element vs class vs id selectors',
                            'resources': [
                                {
                                    'title': 'Selectors Reference',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Selectors',
                                    'type': 'documentation'
                                }
                            ],
                            'numberOfHours': 2,
                            'tags': [
                                'Using element selectors',
                                'Applying class selectors',
                                'Defining unique ID selectors'
                            ]
                        },
                        {
                            'title': 'Resolving Style Conflicts',
                            'description': 'Specificity is a ranking system. An ID selector is \'stronger\' than a class selector, and a class selector is \'stronger\' than a tag selector. If you have a tag rule saying text is red and a class rule saying it is blue, the text will be blue. You will learn how to calculate this \'score\' so you can troubleshoot why your CSS styles aren\'t appearing as expected. Understanding this prevents the common frustration of styles being ignored by the browser due to a more specific rule elsewhere.',
                            'whatToSearch': 'how css specificity works',
                            'resources': [
                                {
                                    'title': 'Specificity',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/Specificity',
                                    'type': 'documentation'
                                }
                            ],
                            'numberOfHours': 2,
                            'tags': [
                                'Calculating selector priority',
                                'Handling style overrides'
                            ]
                        }
                    ]
                },
                {
                    'title': 'Colors and Text Design',
                    'goals': ['frontend-dev', 'fullstack-dev', 'mobile-dev', 'frontend-interviews'],
                    'difficulty': 'beginner',
                    'numberOfHours': 4,
                    'preparationIntro': {
                        'intro': 'Visual style starts with color and typography. In CSS, you don\'t just pick \'red\' or \'blue\'; you use specific color codes for precision. You also control how text is aligned, how large it is, and what font family the browser should use. This section teaches you how to make a webpage look professional through consistent text design and color choices.',
                        'points': [
                            'Hex codes (#000000) and RGB are the most common ways to define colors.',
                            'The \'color\' property changes text; \'background-color\' changes the box behind it.',
                            'Font-family allows you to choose fonts, with fallbacks in case a font is missing.',
                            'Line-height and text-align are essential for making text easy to read.'
                        ]
                    },
                    'preparationSteps': [
                        {
                            'title': 'Find a color hex code',
                            'description': 'Use an online color picker to find a Hex code, which is a six-digit code like #3498db used by browsers to identify specific colors. Practice applying this code to a heading in your CSS using the color property. You should also try using the built-in color picker in VS Code or browser DevTools by clicking the small color square next to a property. This allows you to visually select colors and see the hex code update automatically. Learning how to work with these codes is the first step in matching a professional design or brand palette exactly.',
                            'whatToSearch': 'how to use color hex codes in css',
                            'resources': [
                                {
                                    'title': 'CSS Color Values',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/color_value'
                                }
                            ]
                        },
                        {
                            'title': 'Experiment with font types',
                            'description': 'Practice using the font-family property to change the appearance of your text. Set your body text to a "sans-serif" font like Arial for a clean look, and set your headings to a "serif" font like Times New Roman to see the decorative strokes on the letters. This contrast helps users differentiate between your titles and your main content. You should also learn how to create a "font stack," which is a list of backup fonts the browser can use if your first choice is missing. This ensures your website looks consistent regardless of which device or operating system the user is using.',
                            'whatToSearch': 'difference between serif and sans-serif fonts css',
                            'resources': [
                                {
                                    'title': 'Styling Text',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Learn/CSS/Styling_text/Fundamentals'
                                }
                            ]
                        },
                        {
                            'title': 'Adjust text for better readability',
                            'description': 'Text that is too small or too cramped is difficult to read. Practice using the font-size property to make your text comfortable to look at, and use line-height to add space between the lines of a paragraph. A good rule is to set your line-height to about 1.5 times your font-size. You should also try the text-align property to center your headings or justify your text. These small adjustments are what separate a beginner website from a professional one, as they directly impact how easily a user can consume the information you are providing on the screen.',
                            'whatToSearch': 'how to improve text readability with css',
                            'resources': [
                                {
                                    'title': 'Fundamental text styling',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Learn/CSS/Styling_text/Fundamentals'
                                }
                            ]
                        },
                        {
                            'title': 'Use RGB and HSL color formats',
                            'description': 'Beyond hex codes, you should learn how to use RGB and HSL formats. RGB allows you to set the levels of Red, Green, and Blue, while HSL stands for Hue, Saturation, and Lightness. HSL is often easier for humans to understand because you can make a color lighter or darker by just changing one number. Practice changing the transparency of an element by using RGBA or HSLA. This allows you to create modern design effects like see-through navigation bars or soft overlays on top of background images, giving your website a more layered and professional feel.',
                            'whatToSearch': 'using rgb and hsl colors in css',
                            'resources': [
                                {
                                    'title': 'CSS Color Functions',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/color_value'
                                }
                            ]
                        },
                        {
                            'title': 'Practice with background colors',
                            'description': 'The color property only changes the text, but the background-color property fills the entire box behind the text. Practice applying different background colors to your divs and sections. You should learn how to choose colors that provide a high contrast, making sure that dark text is on a light background or light text is on a dark background. This is not just a design choice; it is an accessibility requirement to ensure that everyone can read your website comfortably. Experimenting with these two properties together is how you build the primary visual identity of your webpage.',
                            'whatToSearch': 'how to set background color in css',
                            'resources': [
                                {
                                    'title': 'Background Color',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/background-color'
                                }
                            ]
                        }
                    ],
                    'resources': [
                        {
                            'title': 'CSS Text Reference',
                            'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/text-align',
                            'type': 'documentation'
                        }
                    ],
                    'subtopics': [
                        {
                            'title': 'How to use Color Systems',
                            'description': 'You will learn the three main ways to define color: Name, Hex, and RGB/HSL. Names like \'red\' are limited. Hex codes are six-digit codes representing red, green, and blue levels. RGB uses numbers from 0 to 255, and HSL (Hue, Saturation, Lightness) is often the most intuitive for humans to adjust. You will also learn about \'opacity\' using RGBA, which allows you to make colors semi-transparent so background images or colors can show through. This knowledge is fundamental for creating brand-accurate designs and modern UI effects.',
                            'whatToSearch': 'CSS Hex vs RGB vs HSL color',
                            'resources': [
                                {
                                    'title': 'Colors in CSS',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Colors',
                                    'type': 'documentation'
                                }
                            ],
                            'numberOfHours': 2,
                            'tags': [
                                'Using hex and rgb colors',
                                'Adjusting color transparency'
                            ]
                        },
                        {
                            'title': 'How to change Typography values',
                            'description': 'Typography is the design of your text. You will master properties like font-size (how big text is), font-weight (how thick letters are), and line-height (the space between lines). You will also learn text-align to move text to the left, right, or center of its container. A key part of this subtopic is learning \'font stacks\'—a list of fonts you provide the browser so that if it doesn\'t have your first choice, it knows which similar font to use as a backup. Proper typography makes your website readable and accessible.',
                            'whatToSearch': 'CSS text styling font-size line-height',
                            'resources': [
                                {
                                    'title': 'Font Properties',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/font',
                                    'type': 'documentation'
                                }
                            ],
                            'numberOfHours': 2,
                            'tags': [
                                'Setting font sizes',
                                'Changing text alignment',
                                'Managing line spacing'
                            ]
                        }
                    ]
                }
            ]
        },
        {
            section: 2,
            'title': 'Spacing, Borders & The Box Model',
            'description': 'This week, you will learn how the browser treats every single HTML element as a rectangular box. Understanding the "Box Model" is the most important step in controlling the layout of a website. You will learn how to add space inside an element using padding and how to create space between different elements using margins. We will also cover how to add borders and how the browser calculates the total width and height of these boxes. By the end of this week, you will be able to control exactly how much room an element takes up on the screen and how it interacts with the elements around it, ensuring your designs are organized and properly spaced.',
            'topics': [
                {
                    'title': 'How to use the CSS Box Model',
                    'goals': ['frontend-dev', 'fullstack-dev', 'mobile-dev', 'frontend-interviews'],
                    'difficulty': 'beginner',
                    'numberOfHours': 5,
                    'preparationIntro': {
                        'intro': 'Every element on a webpage is seen by the browser as a box. To design a page, you must understand the four layers of this box: the content in the center, the padding around the content, the border around the padding, and the margin that creates space outside the box.',
                        'points': [
                            'Content is the text, image, or video inside the element.',
                            'Padding is the internal space that pushes the content away from the border.',
                            'Borders are the lines that sit between the padding and the margin.',
                            'Margins are the external space that push other elements away from the box.'
                        ]
                    },
                    'preparationSteps': [
                        {
                            'title': 'Visualize boxes in DevTools',
                            'description': 'Open any website, right-click an element like a button or a paragraph, and select "Inspect." In the Styles tab of the developer tools, scroll to the very bottom to find the box model diagram. This visual tool is essential because it shows you the exact pixel values assigned to the content, padding, border, and margin. By hovering over the different parts of the diagram, you can see the browser highlight those specific areas on the actual webpage. This is the fastest way to understand why an element is taking up space or why it is being pushed away by its neighbors.',
                            'whatToSearch': 'how to use chrome devtools box model visualization',
                            'resources': [
                                {
                                    'title': 'The Box Model',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Learn/CSS/Building_blocks/The_box_model'
                                }
                            ]
                        },
                        {
                            'title': 'Apply border-box to all elements',
                            'description': 'By default, CSS adds padding and borders to the outside of your set width, which often makes layouts wider than you intended and causes horizontal scrolling. To prevent this, you should use the box-sizing: border-box property. This tells the browser to include the padding and border within the width you originally specified. Most professional developers apply this to every element on the page using the universal selector (*). Learning this early will save you hours of frustration when trying to make columns or boxes fit perfectly side-by-side without overlapping or breaking the layout.',
                            'whatToSearch': 'why use box-sizing border-box universal selector',
                            'resources': [
                                {
                                    'title': 'Box Sizing Guide',
                                    'url': 'https://web.dev/learn/css/box-model/'
                                }
                            ]
                        },
                        {
                            'title': 'Experiment with Padding vs Margin',
                            'description': 'Create two boxes with different background colors. Practice adding padding to the first box and notice how the space grows inside, pushing the text away from the edges while the background color expands. Then, add a margin to the second box and observe how it creates a transparent gap between the two boxes without changing the size of the box itself. Understanding the difference between internal space (padding) and external space (margin) is the key to creating clean designs that do not look cramped or disorganized. You should practice using both to see how they interact.',
                            'whatToSearch': 'CSS padding vs margin difference with examples',
                            'resources': [
                                {
                                    'title': 'Padding and Margin',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Box_Model/Introduction_to_the_CSS_box_model'
                                }
                            ]
                        },
                        {
                            'title': 'Create Rounded Corners and Borders',
                            'description': 'Borders are not just for outlines; they define the boundaries of your elements. Practice setting the border-width, border-style (like solid or dashed), and border-color. Once you have a visible border, use the border-radius property to round the corners. You can create soft rounded buttons or even turn a square box into a perfect circle by setting the radius to 50%. This step is important because modern web design rarely uses sharp, 90-degree corners, and mastering these properties allows you to create much more professional and visually appealing user interfaces without needing any image files.',
                            'whatToSearch': 'how to make rounded corners and circles in css',
                            'resources': [
                                {
                                    'title': 'Borders and Radius',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/border-radius'
                                }
                            ]
                        },
                        {
                            'title': 'Observe Margin Collapsing',
                            'description': 'When two vertical margins meet, they sometimes "collapse" into one instead of adding together. For example, if a top box has a bottom margin of 20px and the box below it has a top margin of 30px, the space between them will be 30px, not 50px. This is a common point of confusion for new developers. Practice placing two paragraphs together and changing their margins to see this effect in action. Knowing about margin collapsing will help you troubleshoot spacing issues that seem mathematically incorrect but are actually following the standard rules of how browsers calculate layout.',
                            'whatToSearch': 'CSS margin collapsing explained simply',
                            'resources': [
                                {
                                    'title': 'Mastering Margin Collapsing',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Box_Model/Mastering_margin_collapsing'
                                }
                            ]
                        }
                    ],
                    'preparationSlug': 'css/box-model',
                    'resources': [
                        {
                            'title': 'Box Model Basics',
                            'url': 'https://developer.mozilla.org/en-US/docs/Learn/CSS/Building_blocks/The_box_model',
                            'type': 'documentation'
                        }
                    ],
                    'subtopics': [
                        {
                            'title': 'Using Padding and Margin for Spacing',
                            'description': 'Padding and margin are both used to create space, but they work in very different ways. Padding is the space inside the box; if you give a box a background color, that color will show up in the padding area. Margin is the space outside the box; it is always transparent and is used to keep elements from touching each other. You will learn how to set these values for all four sides at once or individually for the top, right, bottom, and left. Mastering this allows you to create clean, readable layouts where text isn’t cramped against the edges of its container.',
                            'whatToSearch': 'difference between padding and margin css',
                            'resources': [
                                {
                                    'title': 'Box Model Spacing',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Box_Model',
                                    'type': 'documentation'
                                }
                            ],
                            'numberOfHours': 2,
                            'tags': [
                                'Creating internal spacing',
                                'Creating external spacing',
                                'Understanding box layers'
                            ]
                        },
                        {
                            'title': 'Controlling Box Size with Border-Box',
                            'description': 'In the standard CSS box model, if you set a box to 200 pixels wide and add 20 pixels of padding, the box actually becomes 240 pixels wide. This often breaks layouts and makes math difficult. To solve this, you will learn to use the box-sizing property with the value of border-box. This tells the browser to include the padding and border within the width you originally set. If you set a 200-pixel width with border-box, the box stays 200 pixels wide regardless of how much padding you add. This is a critical skill for building predictable and stable website layouts.',
                            'whatToSearch': 'CSS box-sizing border-box explained',
                            'resources': [
                                {
                                    'title': 'Box Sizing Property',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/box-sizing',
                                    'type': 'documentation'
                                }
                            ],
                            'numberOfHours': 1.5,
                            'tags': [
                                'Fixing box width issues',
                                'Making layouts predictable'
                            ]
                        },
                        {
                            'title': 'How to style Borders and Corners',
                            'description': 'Borders define the edges of your boxes. You will learn the three properties needed for a border: width, style (like solid or dashed), and color. Beyond basic lines, you will also learn how to use border-radius to round the corners of your boxes. This allows you to turn square boxes into circles or create buttons with soft, rounded edges. You will practice applying borders to specific sides, such as only adding a line at the bottom of a header, to create professional design accents without using images.',
                            'whatToSearch': 'CSS border and border-radius tutorial',
                            'resources': [
                                {
                                    'title': 'Borders and Corners',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/border',
                                    'type': 'documentation'
                                }
                            ],
                            'numberOfHours': 1.5,
                            'tags': [
                                'Adding box borders',
                                'Rounding box corners'
                            ]
                        }
                    ]
                },
                {
                    'title': 'Visibility and Element Flow',
                    'goals': ['frontend-dev', 'fullstack-dev', 'mobile-dev', 'frontend-interviews'],
                    'difficulty': 'beginner',
                    'numberOfHours': 4,
                    'preparationIntro': {
                        'intro': 'The display property determines how an element sits next to others. Some elements want to be on their own line, while others want to sit side-by-side. You will also learn how to hide elements or handle content that is too big for its box.',
                        'points': [
                            'Block elements always start on a new line and take up all available width.',
                            'Inline elements only take up as much width as their content and stay in a line.',
                            'The overflow property handles content that is too large to fit in its container.',
                            'You can hide elements completely or make them semi-transparent.'
                        ]
                    },
                    'preparationSteps': [
                        {
                            'title': 'Change element display types',
                            'description': 'Every HTML element has a default display behavior. Practice changing a span, which is naturally an inline element, to display: block in your CSS. Observe how it suddenly pushes other elements away to take up its own full line. Then, try the opposite by changing a div to display: inline. This exercise is vital because it teaches you how to control the flow of the page. You will learn that block elements act like bricks that stack vertically, while inline elements act like words in a sentence. Mastering this allows you to force elements to sit exactly where you want them in the document layout.',
                            'whatToSearch': 'CSS display block vs inline vs inline-block tutorial',
                            'resources': [
                                {
                                    'title': 'The Display Property',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/display'
                                }
                            ]
                        },
                        {
                            'title': 'Handle extra content with scrollbars',
                            'description': 'Create a box with a fixed height and width, then put a large amount of text inside it. Use the overflow property to decide what the browser should do when the text is too big for the box. Practice using "scroll" to add scrollbars, and "hidden" to simply cut off the extra text. You should also try "auto," which only shows scrollbars if they are actually needed. This is a common requirement for sidebars, comment sections, or news tickers where you have limited space but a lot of information to display to the user.',
                            'whatToSearch': 'how to use css overflow scroll and auto',
                            'resources': [
                                {
                                    'title': 'Managing Overflow',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Learn/CSS/Building_blocks/Overflowing_content'
                                }
                            ]
                        },
                        {
                            'title': 'Compare Hiding Methods',
                            'description': 'There are two main ways to hide an element, and they work differently. Practice using display: none on a box and notice how it disappears entirely, and the other elements move up to fill the empty space. Then, try visibility: hidden. You will see the box disappear, but the empty space it occupied remains on the page. Knowing this difference is essential for creating interactive features like dropdown menus or pop-ups where you might want to hide something without shifting the rest of the page layout. You should practice both to see which one fits different design needs.',
                            'whatToSearch': 'CSS display none vs visibility hidden difference',
                            'resources': [
                                {
                                    'title': 'Hiding Elements',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/visibility'
                                }
                            ]
                        },
                        {
                            'title': 'Adjust Transparency with Opacity',
                            'description': 'Use the opacity property to make an element semi-transparent. The value ranges from 0 (completely invisible) to 1 (fully solid). Practice setting a box to 0.5 to see it fade into the background. Unlike the hiding methods mentioned before, an element with low opacity is still "there" and can still be clicked by the user. This is a popular technique for creating hover effects, such as making an image light up when the mouse moves over it. It adds a layer of visual polish to your website that makes it feel modern and responsive to user actions.',
                            'whatToSearch': 'how to use css opacity for transparency',
                            'resources': [
                                {
                                    'title': 'Opacity Property',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/opacity'
                                }
                            ]
                        },
                        {
                            'title': 'Use Inline-Block for Side-by-Side Layouts',
                            'description': 'Sometimes you want an element to sit on the same line like an inline element but still have a width and height like a block element. This is where display: inline-block is used. Practice applying this to a series of divs to create a row of boxes. This was the traditional way to build navigation menus and simple galleries before Flexbox was invented. It is still a very useful tool to have in your kit for small alignment tasks where a full Flexbox container might be unnecessary. You will observe how these elements respect the surrounding text while still allowing you to control their exact size.',
                            'whatToSearch': 'benefits of using display inline-block in css',
                            'resources': [
                                {
                                    'title': 'Inline-Block Layout',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/display#inline-block'
                                }
                            ]
                        }
                    ],
                    'resources': [
                        {
                            'title': 'Display and Visibility',
                            'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/display',
                            'type': 'documentation'
                        }
                    ],
                    'subtopics': [
                        {
                            'title': 'Block vs Inline Display',
                            'description': 'Every HTML element has a default display behavior. Block elements, like headings and paragraphs, act like bricks that stack on top of each other. Inline elements, like links and bold text, act like words in a sentence that stay on the same line. You will learn how to use the display property to change this behavior. For example, you will learn to use inline-block, which allows elements to sit side-by-side like words but still accept width, height, and padding like blocks. This is a fundamental concept for building navigation bars and side-by-side layouts.',
                            'whatToSearch': 'CSS block inline and inline-block',
                            'resources': [
                                {
                                    'title': 'Display Types',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Learn/CSS/Building_blocks/The_box_model#block_and_inline_boxes',
                                    'type': 'documentation'
                                }
                            ],
                            'numberOfHours': 2,
                            'tags': [
                                'Stacking elements vertically',
                                'Placing elements side-by-side'
                            ]
                        },
                        {
                            'title': 'Hiding Elements and Transparency',
                            'description': 'You will learn the different ways to make an element disappear or become see-through. Display: none removes an element entirely as if it never existed in the code. Visibility: hidden hides the element but leaves a blank gap where it used to be. You will also learn about opacity, which uses a scale from 0 to 1 to make an element transparent. This is useful for creating hover effects where an image fades in or out. Understanding these differences is vital for creating interactive menus, pop-ups, and modern visual effects that react to user behavior.',
                            'whatToSearch': 'display none vs visibility hidden vs opacity',
                            'resources': [
                                {
                                    'title': 'Hiding Elements',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/visibility',
                                    'type': 'documentation'
                                }
                            ],
                            'numberOfHours': 1,
                            'tags': [
                                'Removing elements from view',
                                'Adjusting element transparency'
                            ]
                        },
                        {
                            'title': 'Managing Overflowing Content',
                            'description': 'Sometimes you have more content than the box can hold, such as a long list of items inside a small sidebar. You will learn to use the overflow property to decide what the browser should do. You can hide the extra content, let it spill out over other elements, or add scrollbars. You will practice using overflow-x and overflow-y to control scrolling in only one direction, which is essential for creating mobile-friendly tables or image galleries where users can swipe horizontally but the rest of the page stays still.',
                            'whatToSearch': 'how to use css overflow scroll and hidden',
                            'resources': [
                                {
                                    'title': 'Overflowing Content',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Learn/CSS/Building_blocks/Overflowing_content',
                                    'type': 'documentation'
                                }
                            ],
                            'numberOfHours': 1,
                            'tags': [
                                'Handling large content',
                                'Adding scrollbars to boxes'
                            ]
                        }
                    ]
                },
                {
                    'title': 'Targeting States and Positions',
                    'goals': ['frontend-dev', 'fullstack-dev', 'mobile-dev', 'frontend-interviews'],
                    'difficulty': 'beginner',
                    'numberOfHours': 3,
                    'preparationIntro': {
                        'intro': 'You can style elements based on how a user interacts with them or where they sit in a list. This allows you to create buttons that change color when touched or lists where every other row has a different background color.',
                        'points': [
                            'The :hover state triggers when a mouse pointer is over an element.',
                            'The :focus state triggers when a user selects an element using a keyboard.',
                            'Positional selectors like :first-child let you target specific items in a group.',
                            'Pseudo-elements let you add decorative content without changing your HTML.'
                        ]
                    },
                    'preparationSteps': [
                        {
                            'title': 'Style a button hover state',
                            'description': 'Create a button in your HTML and use the :hover selector in your CSS to change its background color or text color. This provides immediate visual feedback to the user, letting them know the button is an interactive element that can be clicked. You should also try changing the cursor to a pointer. This small detail is a standard part of web design that helps users navigate your site intuitively. Practice this on links as well to see how you can create subtle animations that make your interface feel more responsive and alive.',
                            'whatToSearch': 'how to create button hover effects in css',
                            'resources': [
                                {
                                    'title': 'Pseudo-classes',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Learn/CSS/Building_blocks/Selectors/Pseudo-classes_and_pseudo-elements'
                                }
                            ]
                        },
                        {
                            'title': 'Target items in a list',
                            'description': 'Create an HTML unordered list (ul) with at least five items. Use the :nth-child(even) selector to give every second item a light gray background color. This technique, often called "zebra striping," makes long lists or tables much easier for users to read because it helps the eye follow a single line across the screen. You should also try using :first-child and :last-child to add a unique border to the very top or bottom of your list. This level of control allows you to style groups of elements without needing to add extra classes to every single HTML tag.',
                            'whatToSearch': 'css nth-child even odd list styling patterns',
                            'resources': [
                                {
                                    'title': 'Useful Pseudo-classes',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/Pseudo-classes'
                                }
                            ]
                        },
                        {
                            'title': 'Improve Keyboard Focus Visibility',
                            'description': 'Navigate your page using the "Tab" key. You will notice a default outline appearing around the links you select. Practice using the :focus-visible selector to customize this outline with a bright color or a thick border. This is a critical step for accessibility, as it helps users who cannot use a mouse to see exactly where they are on your page. You should never remove this outline without replacing it with something even clearer. By mastering focus styles, you ensure that your website is inclusive and usable for people with different physical abilities or navigation preferences.',
                            'whatToSearch': 'styling css focus-visible for accessibility',
                            'resources': [
                                {
                                    'title': 'Focus States',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/:focus-visible'
                                }
                            ]
                        },
                        {
                            'title': 'Add Decorations with ::before and ::after',
                            'description': 'Pseudo-elements like ::before and ::after allow you to add content to your page using only CSS. Practice adding a small icon or a decorative bullet point before a paragraph by using the "content" property. You must remember that these elements will not appear unless you include a content: "" rule, even if it is just an empty string. This is a powerful tool for adding design flourishes, like underlines that appear on hover or decorative quotes around a testimonial, without cluttering your HTML file with unnecessary tags. It keeps your code clean while giving you full creative control.',
                            'whatToSearch': 'how to use css before and after pseudo elements',
                            'resources': [
                                {
                                    'title': 'Pseudo-elements',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/Pseudo-elements'
                                }
                            ]
                        },
                        {
                            'title': 'Style the First Letter or Line',
                            'description': 'Use the ::first-letter and ::first-line pseudo-elements to create a magazine-style look for your paragraphs. Practice making the first letter of a story much larger and bolder than the rest of the text. You can also change the color of the entire first line to grab the user\'s attention immediately. These selectors are specifically designed for typography and allow you to add a high level of professional polish to your articles or blog posts. It is a simple way to make your text-heavy pages look more intentional and designed without requiring complex layout changes.',
                            'whatToSearch': 'css first-letter and first-line examples',
                            'resources': [
                                {
                                    'title': 'Typography Pseudo-elements',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/::first-letter'
                                }
                            ]
                        }
                    ],
                    'resources': [
                        {
                            'title': 'Selectors and States',
                            'url': 'https://developer.mozilla.org/en-US/docs/Learn/CSS/Building_blocks/Selectors/Pseudo-classes_and_pseudo-elements',
                            'type': 'documentation'
                        }
                    ],
                    'subtopics': [
                        {
                            'title': 'Using Hover and Focus for Interaction',
                            'description': 'Interactive elements like buttons and links should change their appearance when a user interacts with them. You will learn to use :hover to change styles when a mouse is over an element, and :focus to change styles when a user navigates to an element using the "Tab" key. Focus styles are especially important for accessibility, as they help people who cannot use a mouse to see where they are on the page. You will practice making focus indicators clear and high-contrast so your website is usable for everyone, regardless of how they navigate.',
                            'whatToSearch': 'CSS hover and focus for accessibility',
                            'resources': [
                                {
                                    'title': 'Interaction States',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/Pseudo-classes',
                                    'type': 'documentation'
                                }
                            ],
                            'numberOfHours': 1.5,
                            'tags': [
                                'Creating mouse effects',
                                'Improving keyboard navigation'
                            ]
                        },
                        {
                            'title': 'Targeting Elements by their Position',
                            'description': 'Sometimes you want to style an element based on where it is located inside its parent container. You will learn to use :first-child to style only the first item in a list, and :last-child for the final item. You will also master the :nth-child selector, which allows you to target specific patterns, like every third item or all even-numbered items. This is extremely helpful for styling data tables or photo galleries where you want to apply specific margins or colors to items based on their row or column position without adding extra classes to your HTML.',
                            'whatToSearch': 'CSS nth-child selector patterns',
                            'resources': [
                                {
                                    'title': 'Child Selectors',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/:nth-child',
                                    'type': 'documentation'
                                }
                            ],
                            'numberOfHours': 1.5,
                            'tags': [
                                'Styling lists by position',
                                'Selecting specific children'
                            ]
                        }
                    ]
                }
            ]
        },
        {
            section: 3,
            'title': 'Positioning & Layout Foundations',
            'description': 'This week covers the fundamental methods used to change where elements appear on a webpage. You will start by learning the position property, which allows you to take elements out of the normal document flow to place them in specific coordinates, fix them to the screen during scrolling, or keep them visible at the top of a container. You will also learn about the stacking order, which determines which element appears in front of another when they overlap. Finally, we will look at legacy layout techniques using floats. While modern CSS uses newer tools for layouts, understanding how elements move and overlap is essential for building complex user interfaces like navigation bars, pop-up menus, and sidebars.',
            'topics': [
                {
                    'title': 'Moving Elements with Position',
                    'goals': ['frontend-dev', 'fullstack-dev', 'mobile-dev', 'frontend-interviews'],
                    'difficulty': 'beginner',
                    'numberOfHours': 5,
                    'preparationIntro': {
                        'intro': 'The position property changes how an element is placed in the document. By default, elements follow a natural order from top to bottom. Changing the position allows you to move an element to a specific spot using coordinates like top, bottom, left, and right.',
                        'points': [
                            'Relative position moves an element without affecting the space it originally occupied.',
                            'Absolute position places an element relative to its nearest positioned parent.',
                            'Fixed position keeps an element in the same spot on the screen even when you scroll.',
                            'Sticky position keeps an element visible within its container as you scroll past it.',
                            'Z-index controls the vertical order of elements that overlap on the screen.'
                        ]
                    },
                    'preparationSteps': [
                        {
                            'title': 'Create a positioned container',
                            'description': 'Create a div and set it to position: relative. Inside it, create another div set to position: absolute. Use the top and left properties to move the inner box exactly where you want it inside the outer box. This is the most common way to place elements precisely. By making the parent relative, you create a boundary for the absolute child. If the parent was not positioned, the child would move relative to the entire screen instead of the container. This technique is essential for building components like image carousels with navigation arrows or product cards with price badges.',
                            'whatToSearch': 'how to use css position relative and absolute together',
                            'resources': [
                                {
                                    'title': 'CSS Positioning Guide',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Positioning'
                                }
                            ]
                        },
                        {
                            'title': 'Build a fixed navigation bar',
                            'description': 'Apply position: fixed and top: 0 to a header element. Add enough content to your page so you can scroll. Observe how the header stays at the very top of the screen at all times. Fixed elements are completely removed from the document flow and do not leave a gap behind. This is perfect for menus, chat bubbles, or "back to top" buttons that need to be accessible no matter how far the user scrolls. You should also try setting the width to 100% to ensure the header stretches across the entire screen, as fixed elements do not automatically take up the full width of their container.',
                            'whatToSearch': 'CSS position fixed header tutorial',
                            'resources': [
                                {
                                    'title': 'Fixed Positioning',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/position#fixed'
                                }
                            ]
                        },
                        {
                            'title': 'Fix Overlapping with z-index',
                            'description': 'Overlap two boxes using absolute positioning. By default, the element written later in the HTML will appear on top. Practice using the z-index property to change this order. Assign a higher number to the element you want in front. This is a critical skill for building pop-up menus, modals, and tooltips. You will learn that z-index only works on elements that have a position value other than "static." Mastering this prevents common bugs where important buttons are accidentally hidden behind background images or other parts of the page layout.',
                            'whatToSearch': 'how to use z-index to stack elements in css',
                            'resources': [
                                {
                                    'title': 'Z-index and Stacking',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_positioned_layout/Understanding_z-index'
                                }
                            ]
                        },
                        {
                            'title': 'Create a Sticky Sidebar or Header',
                            'description': 'Apply position: sticky and top: 0 to an element inside a tall container. Observe how it moves normally as you scroll, but then stays in place once it hits the top of the browser. Unlike fixed elements, sticky elements stay within their parent container and do not overlap everything on the page. This is the best way to keep a table of contents or a sidebar visible while the user reads long articles. It is a modern solution that is much easier to implement than older JavaScript-based tricks and provides a smoother experience for the user.',
                            'whatToSearch': 'how to make a sticky header with css position sticky',
                            'resources': [
                                {
                                    'title': 'Sticky Positioning',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/position#sticky'
                                }
                            ]
                        },
                        {
                            'title': 'Float an Image with Text Flow',
                            'description': 'Place an image at the start of a long paragraph of text. Apply float: left to the image and add a small margin-right. Notice how the text automatically moves to fill the space next to the image and wraps underneath it once it reaches the bottom of the picture. Even though we use Flexbox for major layouts now, this is still the only proper way to handle images inside articles. Practice using the clear property on a following element to see how it forces the page back to its normal layout, ensuring that your floats do not accidentally affect other sections of the website.',
                            'whatToSearch': 'how to float an image with text wrapping in css',
                            'resources': [
                                {
                                    'title': 'Floating Elements',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Floats'
                                }
                            ]
                        }
                    ],
                    'preparationSlug': 'css/positioning',
                    'resources': [
                        {
                            'title': 'Positioning Documentation',
                            'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/position',
                            'type': 'documentation'
                        }
                    ],
                    'subtopics': [
                        {
                            'title': 'Using Relative and Absolute Positioning',
                            'description': 'Relative positioning allows you to move an element slightly from its original location without affecting the elements around it. The space it used to occupy remains empty. Absolute positioning is different; it removes the element from the normal flow entirely, meaning other elements will move to fill its original spot. An absolutely positioned element looks for the nearest parent element that has a position value other than static. You will practice using these two together to place small icons or labels exactly where they need to be inside a larger component, such as a "sale" badge on top of a product image.',
                            'whatToSearch': 'CSS absolute vs relative positioning explained',
                            'resources': [
                                {
                                    'title': 'Absolute and Relative',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/position#absolute',
                                    'type': 'documentation'
                                }
                            ],
                            'numberOfHours': 2,
                            'tags': [
                                'Moving elements with coordinates',
                                'Placing children inside parents',
                                'Managing document flow'
                            ]
                        },
                        {
                            'title': 'Using Fixed and Sticky Positioning',
                            'description': 'Fixed positioning removes an element from the document flow and attaches it to the browser window. It will not move when the user scrolls the page. This is commonly used for chat widgets or persistent headers. Sticky positioning is a hybrid; the element behaves like a normal element until the user scrolls to a specific point, at which point it "sticks" to the top or bottom of the screen. You must provide a coordinate, such as top: 0, for sticky positioning to function. You will learn the difference between these two and when to choose one over the other for creating a better user experience on long content pages.',
                            'whatToSearch': 'CSS sticky vs fixed positioning',
                            'resources': [
                                {
                                    'title': 'Sticky Positioning',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/position#sticky',
                                    'type': 'documentation'
                                }
                            ],
                            'numberOfHours': 1.5,
                            'tags': [
                                'Fixing elements to the screen',
                                'Creating sticky headers'
                            ]
                        },
                        {
                            'title': 'Controlling Stacking with Z-index',
                            'description': 'When elements are moved using position, they often overlap. The z-index property determines which element is visible on top. Think of this as a 3D axis coming out of the screen toward you. An element with a higher z-index value will cover an element with a lower value. However, z-index only works on elements that have a position value like relative, absolute, fixed, or sticky. You will learn how to resolve common issues where menus or pop-ups are accidentally hidden behind other parts of the page and how to manage these layers without using excessively high numbers.',
                            'whatToSearch': 'how css z-index and stacking context works',
                            'resources': [
                                {
                                    'title': 'Z-index and Stacking',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_positioned_layout/Understanding_z-index',
                                    'type': 'documentation'
                                }
                            ],
                            'numberOfHours': 1.5,
                            'tags': [
                                'Managing overlapping elements',
                                'Setting the stacking order'
                            ]
                        }
                    ]
                },
                {
                    'title': 'Floats and Legacy Layouts',
                    'goals': ['frontend-dev', 'fullstack-dev', 'mobile-dev', 'frontend-interviews'],
                    'difficulty': 'beginner',
                    'numberOfHours': 3,
                    'preparationIntro': {
                        'intro': 'Floats were the original way to create multi-column layouts in CSS. While modern developers use Flexbox and Grid for layout, floats are still the only way to make text flow around an image. You will also encounter floats in older codebases.',
                        'points': [
                            'The float property pushes an element to the left or right of its container.',
                            'Floating an element allows text to occupy the remaining space next to it.',
                            'The clear property prevents elements from sitting next to a floated item.',
                            'Containers can collapse when they only contain floated items, requiring a fix.'
                        ]
                    },
                    'preparationSteps': [
                        {
                            'title': 'Float an image inside text',
                            'description': 'Create a paragraph with an image at the beginning. Apply the float: left property to the image and add a small margin to its right side. Observe how the text now flows and fills the empty space to the right of the image. This is a classic design technique used in newspapers and blogs to make the content look more integrated. You should also practice floating the image to the right to see how the text shifts. Mastering this is important because while we use newer tools for main layouts, floats are still the only way to achieve this specific text-wrapping behavior in modern web articles.',
                            'whatToSearch': 'how to float an image with text wrapping in css',
                            'resources': [
                                {
                                    'title': 'Floats Introduction',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Floats'
                                }
                            ]
                        },
                        {
                            'title': 'Solve container collapse',
                            'description': 'Place two floated divs inside a parent div that has a visible border. You will notice that the parent border collapses as if it has no height at all. This happens because floated elements are taken out of the normal layout flow, and the parent no longer "sees" them. Practice using the clearfix method or setting the parent to display: flow-root to fix this. This is a famous CSS challenge that every developer must understand to maintain older websites. Solving this ensures your background colors and borders correctly wrap around all your content instead of disappearing behind it.',
                            'whatToSearch': 'how to fix css parent container height with floated children',
                            'resources': [
                                {
                                    'title': 'Clearing Floats',
                                    'url': 'https://css-tricks.com/all-about-floats/'
                                }
                            ]
                        },
                        {
                            'title': 'Use the Clear property',
                            'description': 'After creating a floated image, add a new paragraph below it. Practice using the clear: both property on this new paragraph. Observe how it forces the text to start on a fresh line completely below the image, regardless of how much space was left on the side. This is essential for controlling the layout of your page. You will often need to "clear" the flow to ensure that following sections, like a footer or a new heading, do not accidentally try to wrap around elements from the section above, keeping your design orderly and predictable.',
                            'whatToSearch': 'how to use the css clear property properly',
                            'resources': [
                                {
                                    'title': 'CSS Clear Reference',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/clear'
                                }
                            ]
                        },
                        {
                            'title': 'Experiment with Float-based Columns',
                            'description': 'Before Flexbox existed, developers used floats to make side-by-side columns. Practice this by creating two divs, setting their widths to 50%, and applying float: left to both. You will see them sit side-by-side. Try adding a margin and see how it might push the second column to a new line. This exercise helps you understand why modern tools like Flexbox were created to replace this older, more fragile method. It also gives you the skills needed to read and update older codebases that still rely on this legacy layout technique.',
                            'whatToSearch': 'how to build two columns using css floats',
                            'resources': [
                                {
                                    'title': 'Legacy Float Layouts',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Floats#background_information'
                                }
                            ]
                        },
                        {
                            'title': 'Handle Text Overlap with Clearfix',
                            'description': 'Create a list of short items and float them all to the left to create a horizontal menu. Notice how the content below the list might get pushed up into the menu items. Practice applying a "clearfix" to the list container. This is a common bug in web design where floating elements accidentally interfere with the rest of the page. By learning how to contain these floats, you ensure that your navigation menus and galleries stay in their designated areas and do not break the rest of the website\'s visual structure.',
                            'whatToSearch': 'modern clearfix hack css examples',
                            'resources': [
                                {
                                    'title': 'The Clearfix Hack',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/clear#examples'
                                }
                            ]
                        }
                    ],
                    'resources': [
                        {
                            'title': 'Float Property',
                            'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/float',
                            'type': 'documentation'
                        }
                    ],
                    'subtopics': [
                        {
                            'title': 'Using Floats for Text Flow',
                            'description': 'The primary purpose of the float property today is to allow text to flow around an element, such as an image or a pull-quote in an article. When you float an element to the left, the content that follows it will move up and fill the empty space to the right. You will learn how to use margins to prevent text from touching the edges of a floated element, ensuring your content remains readable. Even though we no longer use floats for entire page layouts, this specific use case remains standard in web design for blog posts and news articles where images are mixed into the text.',
                            'whatToSearch': 'CSS float for text wrapping images',
                            'resources': [
                                {
                                    'title': 'Floating Elements',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/float',
                                    'type': 'documentation'
                                }
                            ],
                            'numberOfHours': 1.5,
                            'tags': [
                                'Flowing text around images',
                                'Positioning legacy elements'
                            ]
                        },
                        {
                            'title': 'Clearing Floats and Fixing Layouts',
                            'description': 'Floats can cause unexpected behavior in the surrounding elements. When an element is floated, it no longer contributes to the height of its parent container, which can cause the parent to collapse. To fix this, you will learn to use the clear property. Applying clear: both to an element ensures it starts on a new line below any previous floated items. You will also learn the "clearfix" technique, which is a small piece of CSS code applied to a parent container to force it to recognize the height of its floated children. This ensures that borders and background colors on containers appear correctly.',
                            'whatToSearch': 'how to clear floats and clearfix',
                            'resources': [
                                {
                                    'title': 'Clear Property',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/clear',
                                    'type': 'documentation'
                                }
                            ],
                            'numberOfHours': 1.5,
                            'tags': [
                                'Preventing container collapse',
                                'Resetting element alignment'
                            ]
                        }
                    ]
                }
            ]
        },
        {
            section: 4,
            'title': 'Modern Layouts with Flexbox',
            'description': 'This week, you will learn Flexbox, which is the industry-standard tool for building modern website layouts. Flexbox stands for the Flexible Box Layout, and it is designed to help you arrange items in rows or columns without using complex positioning or legacy floats. You will learn how to align items perfectly in the center of a container, distribute space evenly between elements, and control how items grow or shrink depending on the screen size. Flexbox makes it simple to build navigation bars, side-by-side card layouts, and responsive footers. By the end of this week, you will be able to build dynamic interfaces that automatically adjust their content to look good on both large monitors and small mobile screens.',
            'topics': [
                {
                    'title': 'How to Align Items with Flexbox',
                    'goals': ['frontend-dev', 'fullstack-dev', 'mobile-dev', 'frontend-interviews'],
                    'difficulty': 'intermediate',
                    'numberOfHours': 4,
                    'preparationIntro': {
                        'intro': 'Flexbox works by defining a parent container as "flex." Once you do this, all direct children become flex items that you can move and align with simple commands. You control two main paths: the main axis (usually horizontal) and the cross axis (usually vertical).',
                        'points': [
                            'Use display: flex on a parent to enable Flexbox for its children.',
                            'The flex-direction property decides if items stack in a row or a column.',
                            'Justify-content moves items along the main horizontal row.',
                            'Align-items moves items along the vertical cross axis.',
                            'Flex-wrap allows items to move to a new line if they run out of room.'
                        ]
                    },
                    'preparationSteps': [
                        {
                            'title': 'Create a flex container',
                            'description': 'Create a div with three smaller boxes inside it. Apply display: flex to the parent div. Practice using justify-content: center and align-items: center to see the boxes move to the exact middle of the screen. This is the most common way to center content in modern web design. By defining a flex container, you gain control over the alignment and spacing of all its children. You will learn how the main axis and cross axis work together to position items precisely where you want them, which was very difficult to do with older CSS methods.',
                            'whatToSearch': 'how to center a div with flexbox justify-content align-items',
                            'resources': [
                                {
                                    'title': 'Flexbox Basics',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Flexbox'
                                }
                            ]
                        },
                        {
                            'title': 'Build a responsive navigation bar',
                            'description': 'Use Flexbox to create a header with a logo on the left and links on the right. Use justify-content: space-between to push the logo and links to opposite ends of the bar automatically. This property is a lifesaver for creating clean headers without manually calculating margins. You will also learn how to use align-items: center to make sure your logo and text are perfectly aligned vertically. This exercise shows you how Flexbox handles empty space intelligently, making your layouts look professional and balanced across different screen widths.',
                            'whatToSearch': 'CSS flexbox navbar justify-content space-between example',
                            'resources': [
                                {
                                    'title': 'Flexbox Layouts',
                                    'url': 'https://web.dev/learn/css/flexbox/'
                                }
                            ]
                        },
                        {
                            'title': 'Solve Wrapping Issues',
                            'description': 'Create a container with ten boxes and give each a fixed width. Apply display: flex and observe how the boxes shrink or spill out of the screen. Now, add flex-wrap: wrap to the parent. Notice how the boxes now drop to a new line when they run out of room. This is a key part of making websites work on mobile phones. Instead of forcing content to stay on one long line, you allow it to stack vertically as the screen gets narrower, ensuring that all your information remains visible and readable for the user.',
                            'whatToSearch': 'how to use css flex-wrap for responsive layouts',
                            'resources': [
                                {
                                    'title': 'Flex Wrap Property',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/flex-wrap'
                                }
                            ]
                        },
                        {
                            'title': 'Use the Flex Shorthand for Growth',
                            'description': 'Create a layout with a sidebar and a main content area. Give the main area the property flex: 1 and the sidebar a fixed width. Observe how the main area grows to fill every pixel of the remaining space while the sidebar stays the same size. The flex shorthand combines grow, shrink, and basis into one easy command. This is how professional developers create fluid layouts where the most important content always takes up the maximum amount of space available, regardless of the browser window size.',
                            'whatToSearch': 'understanding css flex 1 grow shrink basis',
                            'resources': [
                                {
                                    'title': 'Flex Sizing',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/flex'
                                }
                            ]
                        },
                        {
                            'title': 'Change Order without Changing HTML',
                            'description': 'Pick one of the boxes in your flex container and apply the order property to it. Change its value to move the box to the very beginning or the very end of the row. This is incredibly useful for mobile design. You can have a sidebar appear after the main content in your HTML code for better screen-reader accessibility, but use the order property to move it to the top of the screen visually for mobile users. This allows you to separate the structure of your content from its visual appearance.',
                            'whatToSearch': 'how to change element order with css flexbox',
                            'resources': [
                                {
                                    'title': 'Ordering Flex Items',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/order'
                                }
                            ]
                        }
                    ],
                    'preparationSlug': 'css/flexbox-basics',
                    'resources': [
                        {
                            'title': 'Flexbox Guide',
                            'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Flexible_Box_Layout/Basic_Concepts_of_Flexbox',
                            'type': 'documentation'
                        }
                    ],
                    'subtopics': [
                        {
                            'title': 'Centering and Distributing Space',
                            'description': 'One of the most powerful features of Flexbox is how it handles empty space. You will learn how to use justify-content to choose how items are spread out. Options like "space-between" push items to the edges, while "space-around" gives them equal padding on both sides. You will also learn to use align-items to control the vertical position of elements, which is notoriously difficult to do with older CSS methods. This subtopic teaches you how to create layouts that look intentional and balanced, ensuring that your content is always positioned correctly regardless of how many items are inside the container.',
                            'whatToSearch': 'CSS flexbox justify-content and align-items properties',
                            'resources': [
                                {
                                    'title': 'Aligning in Flexbox',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Flexible_Box_Layout/Aligning_Items_in_a_Flex_Container',
                                    'type': 'documentation'
                                }
                            ],
                            'numberOfHours': 2,
                            'tags': [
                                'Centering elements vertically',
                                'Distributing space between items',
                                'Aligning items on the main axis'
                            ]
                        },
                        {
                            'title': 'How to change Flex Directions',
                            'description': 'By default, Flexbox places items in a row. However, you can use the flex-direction property to change the layout to a column, which is essential for mobile menus and vertical sidebars. When you change the direction, the main axis and cross axis also switch places. You will also learn about flex-wrap, which tells the browser whether it should shrink the items to stay on one line or let them drop down to a new line when the screen gets too narrow. This is a key part of making websites that work on mobile devices without hiding important content.',
                            'whatToSearch': 'CSS flex-direction row vs column and flex-wrap',
                            'resources': [
                                {
                                    'title': 'Flex Direction and Wrap',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/flex-direction',
                                    'type': 'documentation'
                                }
                            ],
                            'numberOfHours': 2,
                            'tags': [
                                'Switching between rows and columns',
                                'Handling multi-line flex layouts'
                            ]
                        }
                    ]
                },
                {
                    'title': 'Managing Individual Flex Items',
                    'goals': ['frontend-dev', 'fullstack-dev', 'mobile-dev', 'frontend-interviews'],
                    'difficulty': 'intermediate',
                    'numberOfHours': 4,
                    'preparationIntro': {
                        'intro': 'While the parent container controls the general layout, you can also give specific instructions to each child item. This allows one item to be larger than the others or to appear in a different order than it does in the HTML code.',
                        'points': [
                            'Flex-grow allows an item to take up any leftover empty space.',
                            'Flex-shrink determines if an item gets smaller when the container is too tight.',
                            'Flex-basis sets the starting size of an item before growing or shrinking.',
                            'The order property lets you move an item visually without changing your HTML.',
                            'Align-self allows a single item to have a different alignment than its siblings.'
                        ]
                    },
                    'preparationSteps': [
                        {
                            'title': 'Use the flex shorthand',
                            'description': 'The "flex" property is a shortcut for setting three values: grow, shrink, and basis. Practice applying flex: 1 to a main content div and flex: 0 to a sidebar div. You will see the main content expand to fill all the available empty space while the sidebar stays at its original size. This is how professional developers build layouts that feel "fluid"—meaning they look good whether the user has a small browser window or a massive monitor. Understanding this shorthand will make your code much shorter and easier to maintain than setting each property one by one.',
                            'whatToSearch': 'how to use css flex shorthand grow shrink basis',
                            'resources': [
                                {
                                    'title': 'Flex Sizing',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/flex'
                                }
                            ]
                        },
                        {
                            'title': 'Change item order for mobile',
                            'description': 'Take three boxes and use the order property in your CSS to move the third box to the first position visually. This is a common and powerful trick used in mobile-first design. It allows you to keep your HTML structure logical for screen readers (like putting the main article first) while moving a sidebar or a call-to-action button to the very top of the screen for mobile users. By mastering the order property, you can reorganize your entire layout for different devices without ever having to touch your HTML code again.',
                            'whatToSearch': 'CSS flexbox order property for mobile layout',
                            'resources': [
                                {
                                    'title': 'Ordering Flex Items',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/order'
                                }
                            ]
                        },
                        {
                            'title': 'Override Alignment with align-self',
                            'description': 'While the flex container controls all its children, you can use "align-self" to give a single item its own unique alignment. Create a row of three boxes and use align-items: center on the parent. Then, pick the middle box and apply align-self: flex-end. You will see that one box move to the bottom while the others stay centered. This provides you with granular control over your design, allowing you to create asymmetric layouts or fix the position of a single element without needing to wrap it in extra containers.',
                            'whatToSearch': 'how to use css align-self in flexbox',
                            'resources': [
                                {
                                    'title': 'Aligning individual items',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/align-self'
                                }
                            ]
                        },
                        {
                            'title': 'Master Flex-Basis for starting sizes',
                            'description': 'Flex-basis defines the initial size of an element before it starts to grow or shrink to fit the container. Practice setting a flex-basis of 200px on an item and see how it behaves differently than a simple width property. Unlike width, flex-basis is more flexible; it tells the browser "start at this size, then adjust based on the remaining space." This is the secret to building grid-like layouts with Flexbox where items have a minimum size but can still expand to fill the screen on larger displays, providing a much smoother user experience.',
                            'whatToSearch': 'css flex-basis vs width explained',
                            'resources': [
                                {
                                    'title': 'Flex Basis Property',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/flex-basis'
                                }
                            ]
                        },
                        {
                            'title': 'Test Flex-Shrink on tight screens',
                            'description': 'When a container is too small, flex items need to know if they should shrink. Give two boxes different "flex-shrink" values, like 1 and 3. As you make the browser window smaller, you will notice the box with the value of 3 shrinks much faster than the other. This is extremely helpful for protecting important content; you can set an important logo or title to flex-shrink: 0 so it never gets squashed, while allowing less important elements like secondary text to shrink and stay out of the way on small phone screens.',
                            'whatToSearch': 'how css flex-shrink works in responsive design',
                            'resources': [
                                {
                                    'title': 'Flex Shrink Property',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/flex-shrink'
                                }
                            ]
                        }
                    ],
                    'resources': [
                        {
                            'title': 'Properties for Flex Items',
                            'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Flexible_Box_Layout/Basic_Concepts_of_Flexbox#properties_applied_to_the_flex_items',
                            'type': 'documentation'
                        }
                    ],
                    'subtopics': [
                        {
                            'title': 'Sizing Items with Grow and Shrink',
                            'description': 'You will learn how to make items dynamic by using flex-grow, flex-shrink, and flex-basis. Flex-grow tells an item how much of the available free space it should grab. If one item has a grow value of 2 and another has 1, the first item will grow twice as much. Flex-shrink does the opposite, determining how the item behaves when the screen is too small. You will master the "flex" shorthand, which combines these three properties into one line of code. This skill is vital for creating sidebars that stay fixed while the main content area grows to fit the user’s browser window.',
                            'whatToSearch': 'CSS flex-grow flex-shrink flex-basis explained',
                            'resources': [
                                {
                                    'title': 'Flex Item Sizing',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/flex',
                                    'type': 'documentation'
                                }
                            ],
                            'numberOfHours': 2.5,
                            'tags': [
                                'Making items expand and contract',
                                'Using the flex shorthand property',
                                'Controlling item base sizes'
                            ]
                        },
                        {
                            'title': 'Reordering and Custom Alignment',
                            'description': 'Sometimes the order of elements in your HTML isn’t the order you want them to appear on the screen. You will learn to use the order property to move items around visually. This is helpful for moving a "call to action" button to the top of a list on mobile. Additionally, you will learn to use align-self, which allows you to override the general alignment of the container for just one specific item. For example, you can have a row of centered text but move one specific icon to the very bottom of the box. This provides granular control over your design without requiring extra containers.',
                            'whatToSearch': 'CSS flexbox align-self and order',
                            'resources': [
                                {
                                    'title': 'Individual Item Alignment',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/align-self',
                                    'type': 'documentation'
                                }
                            ],
                            'numberOfHours': 1.5,
                            'tags': [
                                'Changing visual element order',
                                'Overriding parent alignment'
                            ]
                        }
                    ]
                }
            ]
        },
        {
            section: 5,
            'title': 'Building Grids with CSS Grid',
            'description': 'This week, you will learn CSS Grid, the most powerful tool available for creating website layouts. While Flexbox is great for arranging items in a single row or column, CSS Grid is designed for two-dimensional layouts, meaning you can control both rows and columns at the same time. You will learn how to divide a webpage into major regions and define the exact size and relationship between those areas. We will cover how to create flexible columns that automatically adjust to fit the screen, how to add consistent gaps between elements, and how to place specific items exactly where they belong on a grid. By the end of this week, you will be able to build complex interfaces like dashboards, photo galleries, and full-page layouts with much less code than older methods.',
            'topics': [
                {
                    'title': 'How to Create a CSS Grid',
                    'goals': ['frontend-dev', 'fullstack-dev', 'mobile-dev', 'frontend-interviews'],
                    'difficulty': 'intermediate',
                    'numberOfHours': 5,
                    'preparationIntro': {
                        'intro': 'CSS Grid allows you to turn a container into a system of rows and columns. Instead of moving items one by one, you define the structure of the entire grid first, and the items automatically fall into the cells you have created.',
                        'points': [
                            'Use display: grid on a parent element to start a grid layout.',
                            'Define the number and size of columns using grid-template-columns.',
                            'Use the fr unit to give items a fraction of the available free space.',
                            'The gap property adds uniform space between all items in the grid.',
                            'Use the repeat() function to quickly create multiple columns of the same size.'
                        ]
                    },
                    'preparationSteps': [
                        {
                            'title': 'Build a three-column layout',
                            'description': 'Create a container with six boxes inside. Apply display: grid and use grid-template-columns: repeat(3, 1fr). This will create three equal columns that automatically resize as you change the width of the browser window. The "fr" unit is a game-changer because it represents a "fraction" of the available space, allowing the browser to do the math for you. You will observe how the items automatically flow into the rows and columns you have defined. This is the foundation of building structured layouts like product grids or dashboards without having to manually set widths for every single item.',
                            'whatToSearch': 'how to create simple css grid columns with fr unit',
                            'resources': [
                                {
                                    'title': 'Complete Guide to Grid',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout'
                                }
                            ]
                        },
                        {
                            'title': 'Add spacing between grid items',
                            'description': 'Use the gap property to add 20 pixels of space between your grid boxes. Notice how this is much easier than using margins because it only adds space "inside" the grid between the items, not on the outer edges of the container. This prevents your layout from looking cramped and ensures that your gutters are perfectly consistent. You can also set different values for rows and columns using column-gap and row-gap. Mastering this property allows you to create clean, professional-looking designs where every element has enough room to breathe without complicating your CSS with extra math.',
                            'whatToSearch': 'how to use gap in css grid for spacing',
                            'resources': [
                                {
                                    'title': 'Grid Gap Property',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/gap'
                                }
                            ]
                        },
                        {
                            'title': 'Define Rows and Auto-sizing',
                            'description': 'While columns are usually the priority, you should also practice using grid-template-rows to control the height of your items. Try setting a specific height for the first row and using "auto" for the others. This is very useful for creating layouts with a fixed header height and a flexible content area. You will learn how the grid handles content that is taller than the row you defined, ensuring that your text never overlaps. This step helps you understand the two-dimensional nature of CSS Grid and how it provides total control over the vertical and horizontal alignment of your website components.',
                            'whatToSearch': 'css grid-template-rows and auto sizing tutorial',
                            'resources': [
                                {
                                    'title': 'Grid Template Rows',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/grid-template-rows'
                                }
                            ]
                        },
                        {
                            'title': 'Use minmax for flexible cells',
                            'description': 'Practice using the minmax() function inside your grid-template-columns. For example, use repeat(auto-fill, minmax(200px, 1fr)). This tells the browser: "make these columns at least 200 pixels wide, but if there is extra space, let them grow." This is a powerful way to create a responsive layout without writing a single media query. As you resize the window, you will see the number of columns change automatically to fit the screen. This is a standard professional technique for building photo galleries and card layouts that work perfectly on every device size from a phone to a desktop.',
                            'whatToSearch': 'css grid minmax and auto-fill for responsive layouts',
                            'resources': [
                                {
                                    'title': 'The minmax() function',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/minmax'
                                }
                            ]
                        },
                        {
                            'title': 'Center content within Grid Cells',
                            'description': 'Just like Flexbox, CSS Grid has properties to align items. Practice using justify-items and align-items on the grid container to center every box perfectly within its own cell. This is the ultimate solution for the "vertical centering" problem that haunted web developers for years. You will learn how to move items to the start, end, or center of their designated grid area. This provides you with the final level of polish needed to ensure that your icons, text, and images look perfectly balanced inside the grid framework you have built.',
                            'whatToSearch': 'how to center items in css grid cells',
                            'resources': [
                                {
                                    'title': 'Grid Item Alignment',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout/Box_Alignment_in_CSS_Grid_Layout'
                                }
                            ]
                        }
                    ],
                    'preparationSlug': 'css/grid-foundations',
                    'resources': [
                        {
                            'title': 'CSS Grid Concepts',
                            'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout/Basic_Concepts_of_Grid_Layout',
                            'type': 'documentation'
                        }
                    ],
                    'subtopics': [
                        {
                            'title': 'Defining Columns and Rows',
                            'description': 'You will learn how to use the grid-template properties to build the framework of your layout. This subtopic covers how to set fixed sizes (like pixels) alongside flexible sizes. You will master the "fr" unit, which represents a fraction of the leftover space in the grid container. For example, a grid with "1fr 2fr" will have the second column take up twice as much space as the first. You will also learn the repeat() function, which saves you from typing the same values over and over when building large grids with many columns. This foundational knowledge is what allows you to build layouts that remain stable and proportional on any screen size.',
                            'whatToSearch': 'CSS grid-template-columns and fr unit explained',
                            'resources': [
                                {
                                    'title': 'Grid Templates',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/grid-template',
                                    'type': 'documentation'
                                }
                            ],
                            'numberOfHours': 2.5,
                            'tags': [
                                'Building grid columns',
                                'Using the fr unit',
                                'Repeating grid patterns'
                            ]
                        },
                        {
                            'title': 'Using Gaps and Alignment',
                            'description': 'Spacing is a major part of professional design. You will learn how to use the gap property to create perfect gutters between your grid items without the headache of managing side margins. Furthermore, you will learn how to align the entire grid or individual items within their cells. Just like Flexbox, Grid uses properties to center content horizontally and vertically. You will practice centering a single item in the middle of a large grid area, which is a common requirement for hero sections and landing pages. This ensures that your layout looks clean, organized, and balanced regardless of the amount of content inside the cells.',
                            'whatToSearch': 'CSS grid gap and item alignment',
                            'resources': [
                                {
                                    'title': 'Grid Box Alignment',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout/Box_Alignment_in_CSS_Grid_Layout',
                                    'type': 'documentation'
                                }
                            ],
                            'numberOfHours': 2.5,
                            'tags': [
                                'Creating grid spacing',
                                'Centering items in a grid'
                            ]
                        }
                    ]
                },
                {
                    'title': 'Placing Items and Naming Areas',
                    'goals': ['frontend-dev', 'fullstack-dev', 'mobile-dev', 'frontend-interviews'],
                    'difficulty': 'intermediate',
                    'numberOfHours': 4,
                    'preparationIntro': {
                        'intro': 'Once your grid is defined, you can choose exactly which cells an element should occupy. You can do this by using grid line numbers or by giving names to different areas of your layout to create a visual map.',
                        'points': [
                            'Grid lines are the numbered lines that divide the columns and rows.',
                            'Use grid-column and grid-row to tell an item where to start and end.',
                            'The span keyword lets an item cover multiple cells easily.',
                            'Grid-template-areas lets you name parts of your grid like "header" or "sidebar."',
                            'This mapping makes it very easy to move elements around for mobile layouts.'
                        ]
                    },
                    'preparationSteps': [
                        {
                            'title': 'Make an item span two columns',
                            'description': 'Create a grid and pick one specific item. Use the "grid-column: span 2" property to make that item twice as wide as the others. This is a fundamental skill for creating "featured" content, such as a large hero image at the top of a gallery or a wide header that stretches across several smaller content boxes. You should also practice using "grid-row: span 2" to make an item taller. By mastering the span keyword, you can break the repetitive look of a standard grid and create more dynamic, interesting designs that draw the user\'s attention to the most important parts of your page.',
                            'whatToSearch': 'how to span columns and rows in css grid',
                            'resources': [
                                {
                                    'title': 'Line-based placement',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout/Line-based_Placement_with_CSS_Grid'
                                }
                            ]
                        },
                        {
                            'title': 'Map a layout with named areas',
                            'description': 'Use the grid-template-areas property to define a layout that looks like a visual text map in your CSS. For example, write "header header" and "sidebar main" within your container rules. Then, assign your HTML elements to these names using the "grid-area" property. You will see your elements jump into their correct positions instantly. This is the most intuitive way to build a website because it allows you to literally draw the structure of your page using words. If you want to move the sidebar to the other side, you simply swap the words in your map without ever touching your HTML code.',
                            'whatToSearch': 'CSS grid-template-areas step by step tutorial',
                            'resources': [
                                {
                                    'title': 'Grid Template Areas',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/grid-template-areas'
                                }
                            ]
                        },
                        {
                            'title': 'Place Items using Line Numbers',
                            'description': 'Every grid has invisible lines that separate the cells, and these lines are numbered. Practice telling an item to start at line 1 and end at line 3 using "grid-column: 1 / 3". This is a more precise alternative to the span keyword. You will learn how to count these lines, including how to use negative numbers to count backward from the end of the grid (like -1 for the very last line). This level of control is essential for building complex layouts where items need to overlap or be placed in specific locations that don\'t fit a standard repeating pattern.',
                            'whatToSearch': 'understanding css grid line numbers and placement',
                            'resources': [
                                {
                                    'title': 'Grid Line Placement',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/grid-column'
                                }
                            ]
                        },
                        {
                            'title': 'Build a Full Page Prototype',
                            'description': 'Combine everything you have learned to build a basic page structure that includes a header, a sidebar, a main content area, and a footer. Practice using named areas for the big sections and line numbers for smaller items inside those sections. This exercise helps you understand how professional developers transition from a simple sketch to a working digital layout. You will see how Grid handles the relationship between these large regions, ensuring that your footer always stays at the bottom and your sidebar stays at the correct width, creating a solid and reliable foundation for the rest of your design work.',
                            'whatToSearch': 'how to build a full page layout with css grid',
                            'resources': [
                                {
                                    'title': 'Grid Layout Methods',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Grids'
                                }
                            ]
                        },
                        {
                            'title': 'Create Overlapping Grid Items',
                            'description': 'Unlike almost every other CSS tool, Grid allows you to place multiple items in the same cell. Practice placing two different elements into the same grid-column and grid-row. You will see them overlap. Use the z-index property you learned in Week 3 to decide which one stays on top. This is a common design trick used to place text over an image or to create decorative background patterns that sit behind your main content. It gives you the freedom to move away from rigid, boxy designs and create more layered and modern visual interfaces that stand out.',
                            'whatToSearch': 'how to overlap elements in css grid',
                            'resources': [
                                {
                                    'title': 'Overlapping Grid Items',
                                    'url': 'https://web.dev/learn/css/grid/#overlapping-items'
                                }
                            ]
                        }
                    ],
                    'resources': [
                        {
                            'title': 'Placing Grid Items',
                            'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout/Grid_Template_Areas',
                            'type': 'documentation'
                        }
                    ],
                    'subtopics': [
                        {
                            'title': 'Positioning Items with Line Numbers',
                            'description': 'Every grid has invisible lines that separate the rows and columns, starting from number 1. You will learn how to use these numbers to tell an item exactly which line to start on and which line to stop on. For example, "grid-column: 1 / 3" tells an item to start at the first line and stretch until it hits the third line. This gives you total control over the size and position of every element. You will also learn the "span" keyword, which is a simpler way to say "make this item three cells wide" without having to count the exact line numbers in a large, complex grid layout.',
                            'whatToSearch': 'CSS grid-column and grid-row line numbers',
                            'resources': [
                                {
                                    'title': 'Line-based Placement',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout/Line-based_Placement_with_CSS_Grid',
                                    'type': 'documentation'
                                }
                            ],
                            'numberOfHours': 2,
                            'tags': [
                                'Placing items by line numbers',
                                'Spanning multiple grid cells'
                            ]
                        },
                        {
                            'title': 'Using Grid Areas for Layout Mapping',
                            'description': 'Grid-template-areas is one of the most intuitive features of CSS. You will learn to write a visual map of your webpage using words inside your CSS file. By naming areas like "nav," "main," and "footer," you can assign your HTML elements to those names using the grid-area property. This makes your code very easy to read and maintain. If you want to move the sidebar from the left to the right, you simply change the order of the words in your map. This subtopic is essential for building large-scale page layouts because it allows you to visualize and change the entire structure of a site in just a few lines of code.',
                            'whatToSearch': 'CSS grid-template-areas for page layout',
                            'resources': [
                                {
                                    'title': 'Named Grid Areas',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/grid-template-areas',
                                    'type': 'documentation'
                                }
                            ],
                            'numberOfHours': 2,
                            'tags': [
                                'Mapping layouts with names',
                                'Building full page structures'
                            ]
                        }
                    ]
                }
            ]
        },
        {
            section: 6,
            'title': 'Responsive Design & Accessibility',
            'description': 'This week focuses on making your website usable for every person and on every device. You will learn the principles of responsive design, which allow your layout to change automatically based on the width of the screen, ensuring a great experience for both mobile and desktop users. We will cover media queries, which are the standard way to apply different styles at specific breakpoints, and the newer container queries for more flexible components. Additionally, you will learn how to make your CSS accessible to everyone, including people who navigate using keyboards or those who are sensitive to motion. By the end of this week, your websites will not only look professional on all screens but will also be inclusive and easy to use for all individuals.',
            'topics': [
                {
                    'title': 'How to Build Responsive Screens',
                    'goals': ['frontend-dev', 'fullstack-dev', 'mobile-dev', 'frontend-interviews'],
                    'difficulty': 'intermediate',
                    'numberOfHours': 5,
                    'preparationIntro': {
                        'intro': 'Responsive design ensures that your website looks good on phones, tablets, and monitors. Instead of building different websites for different devices, you use CSS to tell the browser how to move and resize elements as the screen width changes.',
                        'points': [
                            'Media queries apply specific CSS rules only when the screen hits a certain width.',
                            'Breakpoints are the specific pixel widths where your layout changes (e.g., 768px).',
                            'Mobile-first design means writing your base styles for small screens first.',
                            'Container queries allow individual parts of a page to respond to their own size.',
                            'The browser DevTools "Device Mode" is essential for testing different screen sizes.'
                        ]
                    },
                    'preparationSteps': [
                        {
                            'title': 'Test with browser device mode',
                            'description': 'Open your browser DevTools by right-clicking and selecting "Inspect." Look for the "Device Toggle" icon, which looks like a small phone and tablet. Click it to enter Device Mode, where you can choose specific phone models like an iPhone or Pixel. Practice resizing the window using the handles on the side to see how your current layout behaves as it gets smaller. This is the primary way professional developers test mobile designs without needing a physical phone. By using this tool, you can quickly spot overlapping text, broken images, or sections that are too wide for a small screen.',
                            'whatToSearch': 'how to use chrome devtools device mode for responsive testing',
                            'resources': [
                                {
                                    'title': 'Responsive Design Basics',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Responsive_Design'
                                }
                            ]
                        },
                        {
                            'title': 'Write a basic media query',
                            'description': 'Apply a background color to your body tag in your main CSS. Then, add a media query using "@media (min-width: 768px)" that changes that color to something else. Save your file and resize the browser window in Device Mode. You will see the color jump between the two states exactly when you pass the 768-pixel mark. This simple exercise teaches you how the browser "listens" to the screen size and switches your design rules instantly. This is the foundation of every responsive website on the internet, allowing you to provide different styles for phones and desktop computers.',
                            'whatToSearch': 'simple css media query min-width example',
                            'resources': [
                                {
                                    'title': 'Using Media Queries',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_media_queries/Using_media_queries'
                                }
                            ]
                        },
                        {
                            'title': 'Practice Mobile-First Layouts',
                            'description': 'Create a layout with two boxes. Instead of making them sit side-by-side immediately, write your CSS so they stack vertically by default (the mobile view). Then, use a min-width media query to change them to a horizontal row only when the screen is wide enough. This is called "Mobile-First Design." It is a standard professional practice because it makes your website faster on mobile phones and your code much easier to manage. You will learn to add complexity as the screen grows larger, rather than trying to shrink a complex desktop design down into a tiny phone screen.',
                            'whatToSearch': 'how to build a mobile first responsive layout with css',
                            'resources': [
                                {
                                    'title': 'Mobile First Strategy',
                                    'url': 'https://web.dev/learn/design/responsive-design/'
                                }
                            ]
                        },
                        {
                            'title': 'Use Fluid Units like Percent and VW',
                            'description': 'Practice using relative units like percentages (%) or viewport width (vw) instead of fixed pixels (px). Set a box to a width of "50%." Observe how it stays exactly half the width of the screen no matter how much you resize the window. Fixed pixels are rigid and often break on small screens, while fluid units allow your design to "stretch" and "shrink" naturally. Mastering these units reduces the number of media queries you need to write and makes your website feel much smoother and more modern as it adapts to different devices automatically.',
                            'whatToSearch': 'css relative units percentage vs viewport width',
                            'resources': [
                                {
                                    'title': 'CSS Units',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Learn/CSS/Building_blocks/Values_and_units'
                                }
                            ]
                        },
                        {
                            'title': 'Experiment with Container Queries',
                            'description': 'Traditional media queries look at the whole screen, but sometimes you only want a specific part of your page to change. Practice using "container-type: inline-size" on a parent element and "@container" on its child. This allows a card or a sidebar to change its own design based on how much space its parent gives it, rather than the size of the whole browser. This is the newest way to build modern websites. It allows you to create components that are truly independent and smart enough to look good whether they are placed in a narrow column or a wide main area.',
                            'whatToSearch': 'css container queries tutorial for beginners',
                            'resources': [
                                {
                                    'title': 'Container Queries',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries'
                                }
                            ]
                        }
                    ],
                    'preparationSlug': 'css/responsive-design',
                    'resources': [
                        {
                            'title': 'Responsive Web Design',
                            'url': 'https://web.dev/learn/design/',
                            'type': 'documentation'
                        }
                    ],
                    'subtopics': [
                        {
                            'title': 'Using Breakpoints and Mobile-First Design',
                            'description': 'You will learn how to use the mobile-first strategy, which is the modern industry standard. This involves writing your default CSS for the smallest screens first, such as smartphones. You then use "min-width" media queries to add more complex styles as the screen gets wider. For example, a single column of text on a phone might become two columns on a tablet and three on a desktop. You will learn how to identify the right breakpoints for your content so that the layout never looks broken or stretched out. This approach results in cleaner code that is easier to maintain and faster for mobile devices to load because they don\'t have to process desktop styles first.',
                            'whatToSearch': 'mobile first design vs desktop first css',
                            'resources': [
                                {
                                    'title': 'Mobile First Strategy',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Responsive_design',
                                    'type': 'documentation'
                                }
                            ],
                            'numberOfHours': 2.5,
                            'tags': [
                                'Building mobile-first layouts',
                                'Setting responsive breakpoints'
                            ]
                        },
                        {
                            'title': 'Responsive Components with Container Queries',
                            'description': 'While media queries look at the size of the entire browser window, container queries look at the size of the element’s parent container. This is a game-changer for building reusable components. You will learn how to use the "container-type" property to mark a parent element and the "@container" rule to style its children. This means a card component can look one way when placed in a narrow sidebar and another way when placed in a wide main content area, even if the browser window size stays the same. This subtopic teaches you how to build truly modular components that are smart enough to design themselves based on the space they are given.',
                            'whatToSearch': 'CSS container queries @container tutorial',
                            'resources': [
                                {
                                    'title': 'Container Queries Guide',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries',
                                    'type': 'documentation'
                                }
                            ],
                            'numberOfHours': 2.5,
                            'tags': [
                                'Making components responsive',
                                'Using container queries'
                            ]
                        }
                    ]
                },
                {
                    'title': 'How to Build Accessible CSS',
                    'goals': ['frontend-dev', 'fullstack-dev', 'mobile-dev', 'frontend-interviews'],
                    'difficulty': 'intermediate',
                    'numberOfHours': 4,
                    'preparationIntro': {
                        'intro': 'Accessibility means ensuring that your website can be used by everyone, including people who use screen readers, keyboards, or have visual impairments. Your CSS plays a major role in whether a site is inclusive or frustrating for these users.',
                        'points': [
                            'Focus styles help keyboard users see which link or button they have selected.',
                            'Color contrast determines if text is readable against its background color.',
                            'The prefers-reduced-motion rule lets you hide animations for sensitive users.',
                            'Good typography and spacing help users with cognitive or visual challenges.',
                            'Never remove the default focus outline without adding a better visual replacement.'
                        ]
                    },
                    'preparationSteps': [
                        {
                            'title': 'Navigate using only your keyboard',
                            'description': 'Open your website and try to use the "Tab" key to move between links and buttons. If you can’t tell which item is selected, your focus styles are missing or too subtle. Practice adding a high-contrast outline to the :focus state. This is a critical step for accessibility, as many users rely on keyboards or screen readers to navigate. You should learn how to use :focus-visible to show these outlines only when they are needed for keyboard users, keeping the design clean for mouse users while ensuring the site remains fully navigable and inclusive for everyone.',
                            'whatToSearch': 'how to style css focus and focus-visible for accessibility',
                            'resources': [
                                {
                                    'title': 'Focus Indicators',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/:focus-visible'
                                }
                            ]
                        },
                        {
                            'title': 'Check your color contrast ratio',
                            'description': 'Use a free contrast checker tool to see if your text color is distinct enough from your background. Aim for a ratio of at least 4.5:1. This ensures that users with low vision, color blindness, or even people using their phones in bright sunlight can still read your content. Practice adjusting your hex codes slightly to hit these targets without losing your desired brand look. Checking contrast is a hallmark of a professional developer who cares about user experience and ensures that your website meets international accessibility standards (WCAG).',
                            'whatToSearch': 'webaim color contrast checker for web design',
                            'resources': [
                                {
                                    'title': 'Color and Contrast',
                                    'url': 'https://web.dev/learn/accessibility/color-and-contrast/'
                                }
                            ]
                        },
                        {
                            'title': 'Disable animations for motion sensitivity',
                            'description': 'Some users find moving elements, like bouncing buttons or sliding menus, distracting or even physically sickening. Practice using the "@media (prefers-reduced-motion: reduce)" media query in your CSS. Inside this block, write code that stops or slows down your animations. This tells the browser: "if the user has requested less motion in their system settings, respect that request." Learning this technique shows a high level of empathy and professional care, ensuring that your website’s visual effects never become a barrier that prevents someone from using your site comfortably.',
                            'whatToSearch': 'how to use prefers-reduced-motion in css',
                            'resources': [
                                {
                                    'title': 'Reduced Motion',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion'
                                }
                            ]
                        },
                        {
                            'title': 'Test with a high-zoom level',
                            'description': 'Many users increase the text size in their browser settings to 200% or more to read comfortably. Practice zooming in on your page and observe if the text overlaps or if buttons disappear off the edge of the screen. You should learn to use relative units like "rem" or "em" instead of fixed pixels for padding and margins. This allows the spacing to grow naturally along with the text. Ensuring your layout doesn’t break at high zoom levels is a key part of making your design accessible to elderly users and those with visual impairments.',
                            'whatToSearch': 'how to make css layouts zoom-friendly with rem and em',
                            'resources': [
                                {
                                    'title': 'Accessible Sizing',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Learn/CSS/Building_blocks/Values_and_units'
                                }
                            ]
                        },
                        {
                            'title': 'Verify touch target sizes',
                            'description': 'For mobile users, buttons and links need to be large enough to tap easily with a thumb. Practice checking that your interactive elements are at least 44 by 44 pixels in size. You can use padding to increase the "hit area" of a link without changing the size of the text itself. This prevents the frustration of users accidentally clicking the wrong link because they were too close together. By designing with "fat fingers" in mind, you make your website much easier to use for everyone, especially those on mobile devices or those with limited fine motor skills.',
                            'whatToSearch': 'accessible touch target size for mobile css',
                            'resources': [
                                {
                                    'title': 'Touch Targets',
                                    'url': 'https://web.dev/accessible-tap-targets/'
                                }
                            ]
                        }
                    ],
                    'resources': [
                        {
                            'title': 'Accessibility Documentation',
                            'url': 'https://developer.mozilla.org/en-US/docs/Web/Accessibility',
                            'type': 'documentation'
                        }
                    ],
                    'subtopics': [
                        {
                            'title': 'Styling for Keyboard and Screen Readers',
                            'description': 'Many users do not use a mouse. They navigate the web using the "Tab" key or specialized devices. You will learn to use the :focus and :focus-visible selectors to provide a clear visual indicator of where the user is on the page. You will practice creating outlines or shadows that stand out clearly. A common mistake is removing the default browser outline because it "looks ugly," but this makes the site unusable for many. This subtopic will teach you how to create custom, beautiful focus indicators that satisfy both design requirements and accessibility standards, ensuring that your interface is navigable for everyone who visits.',
                            'whatToSearch': 'CSS focus-visible for keyboard accessibility',
                            'resources': [
                                {
                                    'title': 'Focus Management',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/Accessibility/Keyboard-navigable_interactive_elements',
                                    'type': 'documentation'
                                }
                            ],
                            'numberOfHours': 2,
                            'tags': [
                                'Providing keyboard focus styles',
                                'Improving site navigation'
                            ]
                        },
                        {
                            'title': 'Respecting User Motion Preferences',
                            'description': 'Animations can be a great addition to a website, but for some users, they can cause motion sickness or dizziness. You will learn how to use the "prefers-reduced-motion" media query to detect if a user has asked their operating system to minimize animations. You will practice writing CSS that automatically turns off or slows down transitions and animations when this setting is active. This shows a high level of professional care for your users’ well-being. By the end of this subtopic, you will know how to keep your site’s visual appeal for most users while providing a safe and comfortable experience for those who need it.',
                            'whatToSearch': 'CSS prefers-reduced-motion media query example',
                            'resources': [
                                {
                                    'title': 'Reduced Motion',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion',
                                    'type': 'documentation'
                                }
                            ],
                            'numberOfHours': 2,
                            'tags': [
                                'Handling motion sensitivity',
                                'Respecting system preferences'
                            ]
                        }
                    ]
                }
            ]
        },
        {
            section: 7,
            'title': 'Animations, Transitions & Dynamic Styles',
            'description': 'This week, you will learn how to add movement and logic to your website to make it feel more interactive and professional. We will begin with CSS transitions, which allow you to smooth out changes that happen when a user interacts with your site, such as a button changing color slowly instead of instantly. You will also learn about keyframe animations, which let you create complex, multi-step movements like a loading spinner or a fading entrance effect. Finally, we will cover CSS Variables and math functions, which allow you to store values like colors and spacing in one place and reuse them across your entire project. These tools are essential for building modern user interfaces that are both visually engaging and easy to update or maintain as your project grows.',
            'topics': [
                {
                    'title': 'How to Move Elements with Animations',
                    'goals': ['frontend-dev', 'fullstack-dev', 'mobile-dev', 'frontend-interviews'],
                    'difficulty': 'intermediate',
                    'numberOfHours': 5,
                    'preparationIntro': {
                        'intro': 'Animations change the appearance of an element over a specific period of time. You can create simple changes that react to a user or complex movements that run automatically when the page loads.',
                        'points': [
                            'Transitions create a smooth change between two states, like a button hover.',
                            'Keyframes allow you to define a sequence of movements from start to finish.',
                            'The transform property lets you rotate, scale, or move elements efficiently.',
                            'Opacity is the best way to create fade-in or fade-out effects.',
                            'Always provide a way to turn off animations for users who prefer no motion.'
                        ]
                    },
                    'preparationSteps': [
                        {
                            'title': 'Apply a hover transition',
                            'description': 'Create a button in your HTML and use the transition property in your CSS to make its background color change over 0.5 seconds. By default, CSS changes happen instantly, which can feel harsh to the user. This simple addition makes the interaction feel soft and polished. You should practice adjusting the duration and the "easing" function, like "ease-in-out," to see how the speed of the animation changes. Mastering transitions is the easiest way to give your website a high-end, professional feel without writing complex code.',
                            'whatToSearch': 'how to add css transition on hover with easing functions',
                            'resources': [
                                {
                                    'title': 'Using CSS transitions',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_transitions/Using_CSS_transitions'
                                }
                            ]
                        },
                        {
                            'title': 'Build a simple loading spinner',
                            'description': 'Use @keyframes to create a rule that rotates an element from 0 degrees to 360 degrees. Apply this animation to a small div with a border to create your own custom loading icon. You will learn how to use the "infinite" keyword to keep the animation running forever and the "linear" timing function to keep the speed constant. This exercise teaches you the basics of keyframe timelines, which allow you to create multi-step movements that don’t require user interaction to start, providing a more dynamic and "alive" feel to your web applications.',
                            'whatToSearch': 'css keyframes rotate animation for loading spinner',
                            'resources': [
                                {
                                    'title': 'CSS Animations Guide',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_animations/Using_CSS_animations'
                                }
                            ]
                        },
                        {
                            'title': 'Animate efficiently with Transform',
                            'description': 'Practice using the transform property for animations instead of changing width or height. Use "scale" to make an element grow or "translate" to move it across the screen. This is a critical professional standard because the browser can process transforms much faster than layout changes, ensuring your animations run at a smooth 60 frames per second. You will observe that using transform prevents the rest of your page from "jittering" or shifting while the animation is playing, which is essential for maintaining a high-quality user experience on both mobile and desktop.',
                            'whatToSearch': 'why use css transform for better animation performance',
                            'resources': [
                                {
                                    'title': 'Transforms Reference',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/transform'
                                }
                            ]
                        },
                        {
                            'title': 'Create a Fade-In Effect with Opacity',
                            'description': 'Use @keyframes to animate the opacity of a section from 0 to 1 when the page loads. This creates a professional "fade-in" effect that makes your content appear smoothly. Like transforms, opacity is very "cheap" for the browser to animate, meaning it won’t slow down your website. Practice combining this with a small upward movement using translateY to create a sophisticated entrance for your headings or images. This technique is widely used on landing pages to grab the user\'s attention and create a sense of modern design elegance.',
                            'whatToSearch': 'css fade in animation with opacity and keyframes',
                            'resources': [
                                {
                                    'title': 'Animating Opacity',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/opacity'
                                }
                            ]
                        },
                        {
                            'title': 'Control Animation with Play-State',
                            'description': 'Learn how to pause and resume an animation using the animation-play-state property. Practice creating an animation that runs by default but stops when the user hovers over the element. This is a great way to handle moving galleries or news tickers, giving the user control over the movement if they want to read something specific. Understanding how to start, stop, and toggle animations is a key skill for building interactive interfaces that feel responsive to user needs and provide a sense of intentionality in your design.',
                            'whatToSearch': 'how to pause css animation on hover',
                            'resources': [
                                {
                                    'title': 'Animation Play State',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/animation-play-state'
                                }
                            ]
                        }
                    ],
                    'preparationSlug': 'css/animations-and-movement',
                    'resources': [
                        {
                            'title': 'Animation Reference',
                            'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/animation',
                            'type': 'documentation'
                        }
                    ],
                    'subtopics': [
                        {
                            'title': 'Using Transitions for Interaction',
                            'description': 'Transitions are the easiest way to add life to your website. You will learn how to define which property should change, how long the change should take, and the "easing" function that controls the speed of the movement. For example, you can make a card slightly lift off the page when hovered by combining a transition with a shadow and a small vertical move. This subtopic emphasizes using transitions on properties like opacity and transform because they are the most efficient for the browser to process. This ensures your animations remain fast and do not cause the website to stutter or lag, especially on mobile devices or older computers.',
                            'whatToSearch': 'CSS transition property duration easing',
                            'resources': [
                                {
                                    'title': 'Transition Property',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/transition',
                                    'type': 'documentation'
                                }
                            ],
                            'numberOfHours': 2.5,
                            'tags': [
                                'Smoothing state changes',
                                'Adding hover effects',
                                'Controlling animation speed'
                            ]
                        },
                        {
                            'title': 'Creating Multi-step Keyframe Animations',
                            'description': 'While transitions only move between two points, @keyframes allow you to build a complex timeline. You will learn how to set "waypoints" at different percentages of the animation, such as 0%, 50%, and 100%. This allows you to create effects like a bouncing ball, a pulsing heart, or a complex entrance where an element fades in while also sliding up from the bottom. You will also learn how to control how many times an animation runs, whether it should play forever, and if it should reverse direction when it finishes. This provides you with complete creative control over the movement and storytelling of your website components.',
                            'whatToSearch': 'how to use @keyframes in css for animations',
                            'resources': [
                                {
                                    'title': 'Keyframes Documentation',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/@keyframes',
                                    'type': 'documentation'
                                }
                            ],
                            'numberOfHours': 2.5,
                            'tags': [
                                'Defining animation steps',
                                'Creating repeating movements'
                            ]
                        }
                    ]
                },
                {
                    'title': 'How to use CSS Variables and Math',
                    'goals': ['frontend-dev', 'fullstack-dev', 'mobile-dev', 'frontend-interviews'],
                    'difficulty': 'intermediate',
                    'numberOfHours': 4,
                    'preparationIntro': {
                        'intro': 'CSS variables allow you to store pieces of information, like colors or sizes, so you can reuse them throughout your code. Math functions allow the browser to calculate sizes automatically based on the rules you provide.',
                        'points': [
                            'Define variables in the :root selector to make them available to the whole page.',
                            'Use the var() function to pull the value of a variable into a CSS rule.',
                            'The calc() function lets you perform addition, subtraction, and more inside your CSS.',
                            'Min() and Max() help you set boundaries so elements never get too small or too large.',
                            'Variables make it incredibly easy to create Dark Mode and Light Mode themes.'
                        ]
                    },
                    'preparationSteps': [
                        {
                            'title': 'Set up a color variable',
                            'description': 'Go to the top of your CSS file and create a variable called --primary-color within the :root selector. Use the var() function to apply this color to your headings, buttons, and links. The magic happens when you decide to change your brand color; you only have to edit one line of code at the top of your file, and every element on your website updates simultaneously. This is a fundamental professional standard because it prevents you from having to search and replace hundreds of hex codes manually, making your project much cleaner and easier to manage as it grows.',
                            'whatToSearch': 'how to define and use css variables in root',
                            'resources': [
                                {
                                    'title': 'Custom Properties Guide',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties'
                                }
                            ]
                        },
                        {
                            'title': 'Calculate a dynamic width',
                            'description': 'Use the calc() function to set a width that is "100% minus 50 pixels." This is a common and powerful way to ensure that an element fits perfectly on the screen while leaving a small, fixed gap on the side for a sidebar or margin. Without calc(), mixing percentages and pixels is almost impossible. You will learn how to use addition, subtraction, multiplication, and division directly in your CSS. This allows the browser to do the math for you in real-time, ensuring your layout remains perfectly aligned even as the user resizes their window or switches devices.',
                            'whatToSearch': 'css calc function examples for responsive layout',
                            'resources': [
                                {
                                    'title': 'CSS Math Functions',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/calc'
                                }
                            ]
                        },
                        {
                            'title': 'Set boundaries with min() and max()',
                            'description': 'Practice using the min() and max() functions to set "smart" sizes for your containers. For example, set a width to "min(90%, 1200px)." This tells the browser: "take up 90% of the screen, but never go wider than 1200 pixels." This simple rule replaces the need for several media queries and ensures your website looks great on both tiny phones and massive widescreen monitors. You will learn how to create boundaries for your design so that your content never feels too stretched out or too cramped, providing a much more comfortable reading experience for your users.',
                            'whatToSearch': 'how to use css min and max functions for responsive design',
                            'resources': [
                                {
                                    'title': 'Min and Max Functions',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/min'
                                }
                            ]
                        },
                        {
                            'title': 'Create a Dark Mode theme switcher',
                            'description': 'Define a set of color variables for "Light Mode" in the :root selector, and then override those same variables inside a ".dark" class. By simply adding or removing that one class from your HTML, you can switch the entire look of your website instantly. This exercise teaches you the power of "scoping" variables. You will see how modern websites handle themes without needing to write entirely separate stylesheets. This is a highly requested feature in modern web development and mastering it will show that you can build sophisticated, user-friendly interfaces that adapt to a user\'s system preferences.',
                            'whatToSearch': 'how to build dark mode with css variables',
                            'resources': [
                                {
                                    'title': 'Theme Switching with CSS',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties#inheritance_of_css_variables'
                                }
                            ]
                        },
                        {
                            'title': 'Clamp your typography sizes',
                            'description': 'Use the clamp() function to make your headings truly responsive. This function takes three values: a minimum size, a preferred size, and a maximum size. For example, your heading can be "2rem" on mobile, grow as the screen gets wider, but stop at "5rem" on desktop. This prevents "giant" text on small screens and "tiny" text on big screens. Mastering clamp() allows you to create fluid typography that feels natural and intentional. It is one of the most efficient ways to handle text sizing in modern CSS, reducing the amount of code you need to write for different devices.',
                            'whatToSearch': 'css clamp function for responsive typography',
                            'resources': [
                                {
                                    'title': 'The clamp() Function',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/clamp'
                                }
                            ]
                        }
                    ],
                    'resources': [
                        {
                            'title': 'Variables and Functions',
                            'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties',
                            'type': 'documentation'
                        }
                    ],
                    'subtopics': [
                        {
                            'title': 'Using Variables for Reusable Styles',
                            'description': 'You will learn how to create a "Design System" inside your CSS by using custom properties. Instead of remembering specific hex codes like #3B82F6, you can simply use var(--brand-blue). This subtopic covers how to define variables at the highest level of your project so they are available everywhere. You will also learn about "scoping" variables, which means you can change a variable’s value only inside a specific section of your site. This is the primary technique used to build theme switchers, where changing one class on the body tag updates every color variable on the page, instantly switching the entire site from a light theme to a dark theme.',
                            'whatToSearch': 'CSS variables var and :root selector',
                            'resources': [
                                {
                                    'title': 'CSS Custom Properties',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/var',
                                    'type': 'documentation'
                                }
                            ],
                            'numberOfHours': 2,
                            'tags': [
                                'Storing reusable values',
                                'Building website themes',
                                'Organizing design tokens'
                            ]
                        },
                        {
                            'title': 'Sizing with Math Functions',
                            'description': 'CSS is capable of doing math directly in the browser. You will learn how to use the calc() function to combine different types of units, such as subtracting 20 pixels from 100% width. This is essential for creating layouts that don’t break when margins are added. Furthermore, you will learn how to use min() and max() to set "smart" sizes. For example, you can tell an image to be "80% of the screen width, but never larger than 800 pixels." This ensures your website looks perfect on both tiny phone screens and massive desktop monitors without needing to write dozens of individual media queries for every possible device size.',
                            'whatToSearch': 'CSS calc min max and clamp functions',
                            'resources': [
                                {
                                    'title': 'Math Functions Reference',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Functions#math_functions',
                                    'type': 'documentation'
                                }
                            ],
                            'numberOfHours': 2,
                            'tags': [
                                'Performing CSS calculations',
                                'Setting size boundaries'
                            ]
                        }
                    ]
                }
            ]
        },
        {
            section: 8,
            'title': 'Modern CSS Tools & Professional Standards',
            'description': 'This final week prepares you for professional web development by introducing the tools and systems used in the industry. You will learn how to organize your code using naming systems like BEM, which prevent your styles from clashing in large projects. We will also explore "CSS Preprocessors" like Sass that allow you to write cleaner code with variables and nesting, as well as Tailwind CSS, a popular tool that uses utility classes to build interfaces directly in your HTML. Finally, you will complete a capstone project where you tie everything together—box model, flexbox, grid, and responsiveness—to build a polished, professional landing page. By the end of this week, you will have a clear understanding of how professional developers manage large stylesheets and build high-quality websites efficiently.',
            'topics': [
                {
                    'title': 'How to Organize Professional CSS',
                    'goals': ['frontend-dev', 'fullstack-dev', 'mobile-dev', 'frontend-interviews'],
                    'difficulty': 'advanced',
                    'numberOfHours': 4,
                    'preparationIntro': {
                        'intro': 'When websites get large, the CSS can become messy and hard to read. Professional developers use naming systems and extra tools to keep their code organized, searchable, and easy for other team members to understand.',
                        'points': [
                            'BEM is a naming system that uses Blocks, Elements, and Modifiers to keep classes clear.',
                            'Sass is a tool that adds features like nesting and math to your CSS before it reaches the browser.',
                            'Nesting allows you to put CSS rules inside one another to match your HTML structure.',
                            'Mixins are reusable snippets of code that you can "include" in different parts of your project.',
                            'Good organization prevents "specificity wars" where different rules fight each other for control.'
                        ]
                    },
                    'preparationSteps': [
                        {
                            'title': 'Practice BEM naming',
                            'description': 'Take a simple card component and rename your classes using the BEM (Block, Element, Modifier) system. For example, use .card for the main container, .card__title for the text inside, and .card--blue for a blue version of that same component. This naming style prevents your CSS rules from accidentally affecting other parts of your website. It is a vital industry standard that makes your code searchable and easy for other developers to understand at a glance. By mastering BEM, you move away from messy, unorganized stylesheets and start building professional-grade components that can be reused across different projects.',
                            'whatToSearch': 'how to use BEM naming convention for css components',
                            'resources': [
                                {
                                    'title': 'BEM Methodology',
                                    'url': 'https://en.bem.info/methodology/quick-start/'
                                }
                            ]
                        },
                        {
                            'title': 'Explore Sass features',
                            'description': 'Learn how Sass (a CSS preprocessor) makes writing styles faster and more organized. Practice using nesting, which allows you to group all the styles for a component inside one pair of curly braces so you can easily see which styles belong to which part of your HTML. You should also explore "mixins," which are like reusable snippets of CSS that you can drop into any rule. This prevents you from repeating the same code over and over for things like centering or shadows. Understanding how Sass compiles into plain CSS is a key skill for working on large-scale professional websites where efficiency and code health are top priorities.',
                            'whatToSearch': 'Sass SCSS nesting variables and mixins tutorial',
                            'resources': [
                                {
                                    'title': 'Sass Basics',
                                    'url': 'https://sass-lang.com/guide/'
                                }
                            ]
                        },
                        {
                            'title': 'Build a UI with Tailwind Utility Classes',
                            'description': 'Try building a simple layout using Tailwind CSS without writing any custom CSS rules. Practice using utility classes like "flex," "p-4," and "text-lg" directly in your HTML tags. You will learn how this "utility-first" approach allows you to build interfaces incredibly fast while maintaining consistent spacing and colors. Observe how Tailwind automatically handles things like responsive design and hover states through simple class prefixes. This is currently one of the most popular tools in the professional web development world, and knowing how to use it will make you a much more attractive candidate for modern frontend job roles.',
                            'whatToSearch': 'getting started with tailwind css utility classes',
                            'resources': [
                                {
                                    'title': 'Tailwind Utility-First',
                                    'url': 'https://tailwindcss.com/docs/utility-first'
                                }
                            ]
                        },
                        {
                            'title': 'Understand CSS Modules and Scoping',
                            'description': 'Research how modern JavaScript frameworks like React use CSS Modules to "scope" styles to a single component. In this system, a class named ".button" in one file will not conflict with a ".button" in another file because the tool automatically adds a unique ID to the name. This solves the biggest problem in CSS: global conflict. By understanding how scoping works, you will be prepared to work with modern component libraries. You will see how this logic keeps your code safe and predictable, allowing large teams of developers to work on the same website simultaneously without breaking each other’s designs.',
                            'whatToSearch': 'how do css modules work in modern web development',
                            'resources': [
                                {
                                    'title': 'CSS Modules Guide',
                                    'url': 'https://github.com/css-modules/css-modules'
                                }
                            ]
                        },
                        {
                            'title': 'Check Performance with CSS Audits',
                            'description': 'Use a tool like Lighthouse (found in Chrome DevTools) to run an audit on your final website. Look specifically for "Unused CSS" or "Render-blocking resources." This teaches you the importance of writing lean, efficient code. You will learn how large, unorganized stylesheets can slow down your website’s loading speed, especially on mobile devices. Professional developers use these audits to optimize their code before launching a site. By practicing this now, you ensure that your capstone project is not just visually beautiful, but also fast, performant, and built to the highest technical standards of the modern web.',
                            'whatToSearch': 'how to optimize css for better website performance',
                            'resources': [
                                {
                                    'title': 'Extracting Critical CSS',
                                    'url': 'https://web.dev/extract-critical-css/'
                                }
                            ]
                        }
                    ],
                    'preparationSlug': 'css/professional-architecture',
                    'resources': [
                        {
                            'title': 'Organizing CSS',
                            'url': 'https://developer.mozilla.org/en-US/docs/Learn/CSS/Building_blocks/Organizing',
                            'type': 'documentation'
                        }
                    ],
                    'subtopics': [
                        {
                            'title': 'Standardized Naming with BEM',
                            'description': 'You will learn how to use the BEM (Block, Element, Modifier) system to name your CSS classes. This system is used by major companies to ensure that styles don’t accidentally break other parts of the website. A "Block" is a standalone part of a page, an "Element" is a piece inside that block, and a "Modifier" is a version of that block with a slight change, like a different color. You will practice building a set of components using this logic. This skill is highly valued in job interviews because it shows you know how to write code that scales and is easy for a team to maintain over many years of development.',
                            'whatToSearch': 'CSS BEM naming patterns for components',
                            'resources': [
                                {
                                    'title': 'Introduction to BEM',
                                    'url': 'https://web.dev/learn/css/naming-conventions/',
                                    'type': 'documentation'
                                }
                            ],
                            'numberOfHours': 2,
                            'tags': [
                                'Using BEM naming',
                                'Preventing CSS conflicts',
                                'Standardizing class names'
                            ]
                        },
                        {
                            'title': 'Supercharging CSS with Sass',
                            'description': 'You will learn about Sass, a tool that makes writing CSS feel more like a programming language. While browsers only read plain CSS, Sass allows you to use variables for colors, "nest" your selectors to keep them organized, and use "mixins" to reuse large blocks of code. You will learn how the "SCSS" syntax works and why it is the most popular way to write styles for modern web applications. This subtopic teaches you how to reduce the amount of repetitive code you write, making your stylesheets smaller and much faster to update when a design change is requested by a client or a manager.',
                            'whatToSearch': 'Sass SCSS variables nesting mixins tutorial',
                            'resources': [
                                {
                                    'title': 'Sass Documentation',
                                    'url': 'https://sass-lang.com/documentation/',
                                    'type': 'documentation'
                                }
                            ],
                            'numberOfHours': 2,
                            'tags': [
                                'Writing nested CSS',
                                'Using CSS preprocessors',
                                'Creating reusable code blocks'
                            ]
                        }
                    ]
                },
                {
                    'title': 'How to build with Tailwind CSS',
                    'goals': ['frontend-dev', 'fullstack-dev', 'mobile-dev', 'frontend-interviews'],
                    'difficulty': 'advanced',
                    'numberOfHours': 4,
                    'preparationIntro': {
                        'intro': 'Tailwind CSS is a different way of styling where you don’t write custom CSS files. Instead, you apply small, ready-made "utility" classes directly to your HTML elements to style them instantly.',
                        'points': [
                            'Utility classes do one specific thing (e.g., text-center centers text).',
                            'You can add padding, margins, and colors without leaving your HTML file.',
                            'Tailwind uses prefixes like md: or lg: to make elements responsive.',
                            'State variants like hover: allow you to add interaction effects easily.',
                            'This method makes development much faster and ensures consistent spacing.'
                        ]
                    },
                    'preparationSteps': [
                        {
                            'title': 'Explore the Tailwind Play tool',
                            'description': 'Go to the online Tailwind Play website, which is a sandbox environment for testing Tailwind code. Practice adding classes like "flex," "bg-blue-500," and "p-4" to a simple div element. You will observe how the design changes instantly in the preview window without you ever having to open a separate CSS file. This "utility-first" workflow allows you to stay focused on your HTML structure while building beautiful interfaces. It is the fastest way to experiment with different layouts and colors before moving the code into your actual project files.',
                            'whatToSearch': 'how to use tailwind play for rapid prototyping',
                            'resources': [
                                {
                                    'title': 'Utility-First Fundamentals',
                                    'url': 'https://tailwindcss.com/docs/utility-first'
                                }
                            ]
                        },
                        {
                            'title': 'Build a Responsive Card with Utility Classes',
                            'description': 'Practice building a common UI component, like a profile card, using only Tailwind classes. Use "rounded-xl" for smooth corners, "shadow-lg" for depth, and "border" for definition. To make it responsive, use prefixes like "w-full" (full width on mobile) and "md:w-64" (fixed width on medium screens). This exercise helps you understand how Tailwind replaces dozens of lines of custom CSS with just a few intuitive class names. You will see how easy it is to manage spacing and alignment using the "space-x" and "items-center" utilities.',
                            'whatToSearch': 'building a responsive card component with tailwind css',
                            'resources': [
                                {
                                    'title': 'Responsive Design in Tailwind',
                                    'url': 'https://tailwindcss.com/docs/responsive-design'
                                }
                            ]
                        },
                        {
                            'title': 'Master Hover and Focus Variants',
                            'description': 'Tailwind makes interaction styles incredibly easy to implement. Practice adding a hover effect to a button using the "hover:" prefix, such as "hover:bg-blue-600." You should also add focus styles using "focus:ring" to ensure the button is accessible for keyboard users. Unlike traditional CSS where you write separate blocks for these states, Tailwind allows you to keep all the logic directly on the element. This reduces the risk of forgetting to add important interaction feedback and ensures that your components feel responsive and polished for every user.',
                            'whatToSearch': 'tailwind css hover focus and active state variants',
                            'resources': [
                                {
                                    'title': 'Hover, Focus, and Other States',
                                    'url': 'https://tailwindcss.com/docs/hover-focus-and-other-states'
                                }
                            ]
                        },
                        {
                            'title': 'Use Flexbox and Grid Utilities',
                            'description': 'Instead of writing "display: flex" in a stylesheet, practice using the "flex" class in your HTML. Combine it with "justify-between" and "gap-4" to create a horizontal navigation bar or a vertical list. You should also try the grid utilities, like "grid-cols-2" and "md:grid-cols-4," to create a responsive gallery. These utilities use the same logic you learned in Weeks 4 and 5 but make it much faster to apply. By using these classes, you can build complex, multi-column layouts in seconds without ever leaving your HTML file.',
                            'whatToSearch': 'using flexbox and grid in tailwind css',
                            'resources': [
                                {
                                    'title': 'Flexbox and Grid in Tailwind',
                                    'url': 'https://tailwindcss.com/docs/flex-basis'
                                }
                            ]
                        },
                        {
                            'title': 'Customize the Tailwind Theme',
                            'description': 'Tailwind isn’t just for default colors; it’s meant to be customized. Research how the "tailwind.config.js" file works. This file allows you to define your own brand colors, font families, and spacing scales. Practice imagining a project that uses a unique "brand-gold" color and see how you would add that to the config file so it becomes available as a class like "bg-brand-gold." This is the secret to why so many professional websites use Tailwind; it provides the speed of a framework with the total creative freedom of custom CSS.',
                            'whatToSearch': 'how to customize tailwind css theme and colors',
                            'resources': [
                                {
                                    'title': 'Theme Configuration',
                                    'url': 'https://tailwindcss.com/docs/theme'
                                }
                            ]
                        }
                    ],
                    'resources': [
                        {
                            'title': 'Tailwind Documentation',
                            'url': 'https://tailwindcss.com/docs/installation',
                            'type': 'documentation'
                        }
                    ],
                    'subtopics': [
                        {
                            'title': 'Using Utility Classes for Fast Styling',
                            'description': 'You will learn the "Utility-First" approach to design. Instead of creating a ".card" class and writing ten lines of CSS, you will apply small classes like "rounded," "shadow," and "bg-white" directly to your HTML. You will learn how Tailwind’s built-in spacing and color scales help you create designs that are perfectly aligned and consistent. This subtopic covers the most common classes for layout, typography, and colors. This method is becoming the standard for modern web frameworks because it removes the need to constantly switch between your HTML and CSS files, allowing you to build prototypes and production sites much faster.',
                            'whatToSearch': 'Tailwind CSS common utility classes list',
                            'resources': [
                                {
                                    'title': 'Tailwind Utility Guide',
                                    'url': 'https://tailwindcss.com/docs/utility-first',
                                    'type': 'documentation'
                                }
                            ],
                            'numberOfHours': 2.5,
                            'tags': [
                                'Styling with utility classes',
                                'Building interfaces in HTML'
                            ]
                        },
                        {
                            'title': 'Responsive Styles and Interaction in Tailwind',
                            'description': 'Tailwind makes complex tasks like responsiveness and hover states very easy. You will learn how to use "prefixes" to change styles at different screen sizes. For example, "w-full md:w-1/2" makes a box take the full width on a phone but only half the width on a laptop. You will also learn how to use variants like "hover:" and "focus:" to change colors or sizes when a user interacts with an element. This subtopic teaches you how to build a fully responsive, interactive website using only class names, significantly reducing the amount of custom CSS you need to write and maintain for a modern web project.',
                            'whatToSearch': 'Tailwind CSS responsive design and hover states',
                            'resources': [
                                {
                                    'title': 'Responsive Design in Tailwind',
                                    'url': 'https://tailwindcss.com/docs/responsive-design',
                                    'type': 'documentation'
                                }
                            ],
                            'numberOfHours': 1.5,
                            'tags': [
                                'Building responsive Tailwind layouts',
                                'Adding Tailwind hover states'
                            ]
                        }
                    ]
                },
                {
                    'title': 'Capstone: Final Responsive Project',
                    'goals': ['frontend-dev', 'fullstack-dev', 'mobile-dev', 'frontend-interviews'],
                    'difficulty': 'advanced',
                    'numberOfHours': 6,
                    'preparationIntro': {
                        'intro': 'It is time to use everything you have learned over the last eight weeks. You will build a complete, professional landing page from scratch, focusing on layout, styling, and responsiveness.',
                        'points': [
                            'Plan your layout using a grid for major sections and flexbox for details.',
                            'Apply clear typography, a consistent color palette, and professional spacing.',
                            'Ensure the site works perfectly on mobile, tablet, and desktop screens.',
                            'Add interaction effects like button hovers and smooth focus states.',
                            'Focus on clean, organized code using the naming systems we discussed.'
                        ]
                    },
                    'preparationSteps': [
                        {
                            'title': 'Sketch your website sections',
                            'description': 'Before writing a single line of CSS, you must decide on the visual structure of your landing page. Draw a simple wireframe that includes a header with a logo, a hero section with a bold title, a section for features or services, and a professional footer. Planning the layout first on paper or a digital tool prevents major coding errors and "layout shifts" later on. This is a critical professional habit because it allows you to visualize where you will need a Flexbox container versus a CSS Grid. By knowing the goal before you start, you can build a more stable and organized project that is easier to troubleshoot.',
                            'whatToSearch': 'how to wireframe a simple landing page layout',
                            'resources': [
                                {
                                    'title': 'Website Structure',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Learn/HTML/Introduction_to_HTML/Document_and_website_structure'
                                }
                            ]
                        },
                        {
                            'title': 'Establish a Global Design System',
                            'description': 'Start your project by defining your "Design Tokens" using CSS Variables in the :root selector. Choose a primary brand color, a secondary color, a consistent spacing unit (like 8px), and your font families. Practice applying these variables to your base HTML tags like the body and headings. This ensures that your entire project feels cohesive and intentional. If you decide to change the button color later, you only have to update one variable. This is the hallmark of a professional developer who builds scalable systems rather than just styling individual elements one by one.',
                            'whatToSearch': 'how to create a simple css design system with variables',
                            'resources': [
                                {
                                    'title': 'Building a Design System',
                                    'url': 'https://web.dev/learn/css/design-systems/'
                                }
                            ]
                        },
                        {
                            'title': 'Build the Layout Shell with Grid',
                            'description': 'Use CSS Grid to build the "skeleton" of your landing page. Define the major regions like the header, main content, and footer using grid-template-areas or line-based placement. This ensures that your website has a solid foundation that stays aligned across different screen sizes. Practice ensuring that your footer always stays at the bottom and your main content stretches to fill the available space. By using Grid for the big picture, you avoid the complexity of nesting too many containers, resulting in cleaner HTML and a project that is much easier for search engines and screen readers to understand.',
                            'whatToSearch': 'css grid for full page landing page layout',
                            'resources': [
                                {
                                    'title': 'Grid Layout Guide',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Grids'
                                }
                            ]
                        },
                        {
                            'title': 'Refine Components with Flexbox',
                            'description': 'Once your main grid is built, use Flexbox to handle the small details inside each section. For example, use Flexbox in the header to align the logo and navigation links, or in the features section to center icons above their text. This "Grid for the outer shell, Flexbox for the inner items" approach is the modern industry standard. Practice using "gap" to create perfect spacing between your items. This combination gives you the maximum level of control, allowing you to build complex, professional interfaces that look perfectly balanced on both mobile and desktop screens.',
                            'whatToSearch': 'combining css grid and flexbox for professional layouts',
                            'resources': [
                                {
                                    'title': 'Relationship between Grid and Flexbox',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout/Relationship_of_Grid_Layout_to_other_layout_methods'
                                }
                            ]
                        },
                        {
                            'title': 'Perform an Accessibility and Mobile Audit',
                            'description': 'Before finishing, you must audit your work for inclusivity and responsiveness. Use the browser DevTools to test your site on several phone sizes, ensuring that no text is cut off and all buttons are easy to tap. Practice checking your color contrast ratio and adding custom :focus-visible styles for keyboard users. Finally, add a "prefers-reduced-motion" query to protect users with motion sensitivity. This final polish is what separates a student project from a professional portfolio piece. It demonstrates that you can build high-quality web experiences that are usable, fast, and welcoming for every individual.',
                            'whatToSearch': 'final checklist for website accessibility and responsiveness',
                            'resources': [
                                {
                                    'title': 'Accessibility Checklist',
                                    'url': 'https://www.a11yproject.com/checklist/'
                                }
                            ]
                        }
                    ],
                    'resources': [
                        {
                            'title': 'Building a Website',
                            'url': 'https://developer.mozilla.org/en-US/docs/Learn/HTML/Introduction_to_HTML/Structuring_a_page_of_content',
                            'type': 'documentation'
                        }
                    ],
                    'subtopics': [
                        {
                            'title': 'Building the Page Structure and Layout',
                            'description': 'You will take your plan and turn it into a working website using semantic HTML and advanced CSS. You will use CSS Grid to build the overall structure, such as the relationship between the sidebar and the main content area. Inside those areas, you will use Flexbox to align buttons, icons, and text. This subtopic focuses on the "Big Picture" of development—ensuring that every box is in the right place and that the spacing between sections is consistent. You will also practice using the box-sizing property to ensure your math stays simple and your layout remains stable as you add padding and borders to your elements.',
                            'whatToSearch': 'how to build a full responsive landing page layout',
                            'resources': [
                                {
                                    'title': 'Page Structure',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Learn/HTML/Introduction_to_HTML/Structuring_a_page_of_content',
                                    'type': 'documentation'
                                }
                            ],
                            'numberOfHours': 3,
                            'tags': [
                                'Creating full page layouts',
                                'Using Grid and Flexbox together'
                            ]
                        },
                        {
                            'title': 'Final Polish and Mobile Testing',
                            'description': 'The final step of any professional project is the polish. You will use media queries to make your landing page look beautiful on small screens. You will learn to test your site in the browser’s "Responsive Mode" to catch any overlapping text or broken boxes. Furthermore, you will add interaction styles, such as hover effects and focus outlines, to make the site feel alive. You will also perform a final check on your color contrast to ensure the site is accessible to everyone. This subtopic ensures that your final project is not just "finished," but is of a high enough quality to be part of a professional developer portfolio.',
                            'whatToSearch': 'CSS checklist for final website polish',
                            'resources': [
                                {
                                    'title': 'Responsive Design Guide',
                                    'url': 'https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Responsive_Design',
                                    'type': 'documentation'
                                }
                            ],
                            'numberOfHours': 3,
                            'tags': [
                                'Polishing professional designs',
                                'Testing mobile responsiveness',
                                'Finalizing project accessibility'
                            ]
                        }
                    ]
                }
            ]
        }
    ]
};
