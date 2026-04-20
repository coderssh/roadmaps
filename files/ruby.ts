import { Roadmap } from '@/types/roadmap';

export const rubyRoadmap: Roadmap = {
    slug: 'ruby',
    title: 'Ruby on Rails Roadmap',
    description: 'A comprehensive path to master Ruby programming and the Ruby on Rails framework.',
    type: 'technology',
    introduction: {
        whatIs: 'Ruby is a dynamic, object-oriented programming language designed for programmer happiness and productivity. Ruby on Rails (Rails) is a full-stack web framework built in Ruby, famous for "convention over configuration" and rapid development. Together they power thousands of production apps, from startups to enterprises like GitHub, Shopify, and Basecamp.',
        whyNeeded: 'Ruby and Rails are still widely used for web development, APIs, and internal tools. Learning Ruby sharpens your OOP and metaprogramming skills; Rails teaches you MVC, REST, databases, and deployment in one ecosystem. This roadmap takes you from Ruby basics through Rails, testing, Hotwire, and production deployment.',
        technologies: ['Ruby Fundamentals', 'OOP & Blocks', 'Metaprogramming', 'Rails MVC & Active Record', 'Controllers & Views', 'RSpec & Testing', 'Hotwire & Stimulus', 'Background Jobs', 'APIs & Security', 'Deployment'],
        introStatement: 'Follow this 7-week roadmap from Ruby setup and syntax through Rails, testing, Hotwire, background jobs, deployment, and real-world projects—with preparation steps, extended descriptions, and Perplexity links for each topic.',
    },
    seo: {
        title: 'Ruby on Rails Roadmap Used by Industry Developers | Coders.sh',
        description: 'Follow an industry-used Ruby on Rails roadmap that guides you from fundamentals to production-ready skills, covering real-world practices used by professional Rails developers.',
        keywords: [
            'Ruby on Rails roadmap',
            'Rails roadmap',
            'Ruby roadmap',
            'learn Ruby on Rails',
            'learn Ruby',
            'Ruby on Rails tutorial',
            'Rails tutorial',
            'Rails job-ready',
            'Ruby on Rails job',
            'Rails industry roadmap',
            'Rails Active Record',
            'RSpec Rails',
            'Hotwire Rails',
            'Rails deployment',
        ],
        timeRequired: 'P7W',
        educationalLevel: 'Beginner to Intermediate',
        dateModified: '2026-03-29',
        /** No prerequisite course; Ruby is beginner-friendly. Omit or set [] so Course schema does not list prerequisites. */
        coursePrerequisites: [],
        faqs: [
            {
                question: 'What is Ruby?',
                answer: 'Ruby is a dynamic, object-oriented programming language designed with a strong emphasis on simplicity, readability, and developer productivity. Its syntax is intentionally close to natural language, which makes it approachable for beginners while still being powerful enough for experienced developers. Ruby encourages clean code, expressive design, and flexible programming patterns such as blocks, mixins, and metaprogramming. It is commonly used for building web applications, writing scripts, automating workflows, and creating internal tools. Ruby is also the foundation of a popular full-stack web framework, which has shaped how many modern web applications are structured. Learning Ruby helps you understand object-oriented design deeply and improves your ability to write maintainable, human-readable code.'
            },
            {
                question: 'How is Ruby useful?',
                answer: 'Ruby is useful primarily because it allows developers to build applications quickly without sacrificing code clarity. It is widely used for web development, backend services, APIs, automation scripts, and internal tooling. Ruby’s standard library and ecosystem reduce the amount of boilerplate code required, which makes it especially effective for rapid prototyping and startup environments. Beyond productivity, Ruby helps developers strengthen their understanding of object-oriented programming concepts such as encapsulation, inheritance, and polymorphism. Its flexibility also exposes you to advanced ideas like metaprogramming and DSLs. Even if Ruby is not your primary language long term, learning it improves how you reason about software design and trade-offs across different stacks.'
            },
            {
                question: 'What is Ruby on Rails?',
                answer: 'Ruby on Rails is a full-stack web framework built on top of Ruby that provides a structured way to build web applications from database to user interface. It follows the Model–View–Controller architecture and is opinionated by design, meaning it promotes best practices through conventions rather than configuration. Rails includes built-in solutions for routing, database access through an ORM, server-side rendering, background jobs, testing, security, and deployment workflows. This integrated approach allows developers to focus on product logic instead of infrastructure setup. Rails is especially effective for building CRUD-heavy applications, SaaS products, and APIs, making it a practical framework for learning real-world backend and full-stack development.'
            },
            {
                question: 'How long does it take to learn Ruby and Rails?',
                answer: 'The time required to learn Ruby and Rails depends on your background, goals, and weekly time commitment. In this roadmap, Ruby fundamentals are typically covered in the first two to three weeks, focusing on syntax, object-oriented programming, collections, and error handling. Rails basics such as MVC structure, routing, database models, and controllers usually take another two to three weeks. The remaining time is spent on testing, background jobs, frontend integration, deployment, and building real projects. While you can become productive quickly, true confidence comes from applying these concepts in practice. The roadmap is structured to balance speed with depth, helping you move from basics to job-ready skills efficiently.'
            },
            {
                question: 'Do I need to know another language before Ruby?',
                answer: 'No, you do not need to know another programming language before learning Ruby. Ruby is considered beginner-friendly due to its readable syntax and consistent design. Concepts like variables, methods, loops, and objects are easy to grasp, even if you are new to programming. That said, having prior experience with another language such as JavaScript or Python can make certain ideas feel more familiar, especially around control flow and data structures. This roadmap assumes no prior Ruby knowledge and introduces concepts gradually with practical examples. If you already understand basic programming fundamentals, you will progress faster, but complete beginners can confidently start here without additional prerequisites.'
            },
            {
                question: 'What will I learn in the Ruby & Rails roadmap?',
                answer: 'In this roadmap, you will learn Ruby fundamentals such as syntax, object-oriented programming, blocks, error handling, and core data structures. You will then move into framework-level concepts including application architecture, database modeling, request handling, validations, and testing practices. The roadmap also covers practical topics like background jobs, caching, basic frontend integration, APIs, authentication, security considerations, and deployment workflows. Instead of isolated theory, learning is anchored around real projects such as blogs, task managers, APIs, or small e-commerce-style applications. The goal is not just to teach tools, but to help you understand how real production applications are built and maintained.'
            },
            {
                question: 'Is Ruby on Rails still used?',
                answer: 'Yes, Ruby on Rails is still actively used in production by many companies and development teams. It remains popular for building full-stack web applications, internal tools, and APIs, particularly where rapid development and maintainability are priorities. The ecosystem continues to evolve with modern approaches to frontend integration, background processing, and performance improvements. Rails is especially strong in environments where developer efficiency matters more than low-level optimization. While it may not dominate headlines, it remains a stable, proven choice with a mature ecosystem, strong conventions, and a large body of existing applications that require ongoing development and maintenance.'
            },
            {
                question: 'What is the best way to learn Ruby and Rails?',
                answer: 'The most effective way to learn Ruby and Rails is through structured learning combined with hands-on practice. Following this roadmap step by step ensures you build a solid foundation before moving to advanced topics. Writing code daily, building small projects, and gradually expanding them into more complete applications helps concepts stick. Testing early, reading official documentation, and deploying applications—even simple ones—are key to understanding the full development lifecycle. Avoid trying to memorize everything; instead, focus on understanding patterns and knowing where to look things up. Consistent practice and real-world projects matter far more than passive reading.'
            },
            {
                question: 'How can this Ruby on Rails roadmap help me get job-ready?',
                answer: 'This roadmap is designed around skills that are actually used in real development teams rather than purely academic topics. It prioritizes practical Ruby fundamentals, framework architecture, database interactions, testing, background processing, API design, and deployment. By building complete projects, you learn how different parts of an application fit together and how to reason about trade-offs. The roadmap also helps you avoid outdated or rarely used topics by clearly defining what to focus on at each stage. By the end, you will have both technical understanding and tangible project experience, which are essential for interviews and on-the-job readiness.'
            },
            {
                question: 'Do I need to learn everything in this roadmap?',
                answer: 'No, you do not need to learn everything in this roadmap to be effective or job-ready. The roadmap is intentionally comprehensive so it can support different goals and roles. Depending on your background, you may only need a subset of topics. For example, frontend or data-focused roles may benefit from understanding Ruby basics and APIs without deep framework internals, while backend-focused roles should spend more time on architecture, testing, and performance. Use the roadmap as a guide, not a checklist. Focus first on core concepts and project-building sections, then return to advanced topics as your role or responsibilities require.'
            },
        ],
    },
    goalWhy: {
        'frontend-dev': 'As a frontend developer, you do not need Ruby to build modern, high-quality user interfaces. Your primary responsibilities revolve around HTML, CSS, JavaScript, browser APIs, accessibility, performance optimization, and frontend frameworks such as React, Angular, or Vue. Ruby does not directly influence how UI components render, manage state, or interact with the browser. However, Ruby becomes helpful when you work in teams where the backend is built using Ruby on Rails or other Ruby-based services. In such cases, understanding Ruby helps you collaborate better with backend engineers, understand API behavior, debug integration issues, and reason about server-side validations, authentication flows, and data contracts. This roadmap focuses only on the practical Ruby knowledge that improves cross-team communication and enables you to build more realistic, end-to-end portfolio projects without shifting your core focus away from frontend development.',
        'backend-dev': 'As a backend developer, Ruby can be a highly practical and relevant language, especially in environments that rely on Ruby on Rails or Ruby-based services. Many production systems, startups, and SaaS platforms use Ruby for building APIs, handling business logic, managing background jobs, and creating internal tools. This roadmap is designed to help you develop real backend depth by focusing on request lifecycles, database interactions, validations, background processing, authentication, authorization, and performance considerations. Rather than treating Ruby as just a scripting language, the roadmap emphasizes production readiness—how Ruby applications are structured, how they scale, and how to make informed architectural trade-offs. The goal is to help you confidently apply Ruby in real backend systems and interviews.',
        'fullstack-dev': 'As a fullstack developer, you do not strictly need Ruby, since complete products can be built using many backend technologies. However, Ruby becomes extremely useful when your stack includes Ruby on Rails or when rapid development and convention-based architecture are priorities. Ruby helps you move quickly from idea to production by reducing boilerplate and encouraging consistent patterns across frontend and backend layers. This roadmap gives you the core Ruby concepts and backend patterns needed to connect product requirements across the full stack. You will focus on practical concerns such as APIs, data modeling, validations, authentication, and background tasks, without diving into unnecessary language internals. The aim is to help you ship complete features confidently and understand trade-offs across the entire product.',
        'mobile-dev': 'As a mobile developer, you do not need Ruby to build iOS or Android applications. Your main focus should remain on platform-specific technologies such as Swift, Kotlin, Flutter, or React Native, along with mobile UI, performance, and device-level APIs. Ruby does not play a direct role in mobile app development. However, Ruby becomes relevant when your mobile applications depend on Ruby-powered backend services, APIs, or internal tooling. Many teams use Ruby for backend systems that serve mobile apps or for automation and deployment workflows. This roadmap helps mobile developers learn only the Ruby concepts that matter for API integration, request handling, background processing, and collaboration with backend teams, keeping the learning practical and transferable to real app development.',
        'data-analyst': 'As a data analyst, you do not need Ruby for most analytical tasks. Tools like SQL, Python, spreadsheets, and BI platforms cover the majority of data analysis, visualization, and reporting needs. Ruby is rarely used for statistical analysis or exploratory data work. Ruby becomes helpful when your role involves automation, internal reporting tools, or collaboration with engineering teams that use Ruby-based systems. This roadmap helps you focus on the limited but useful parts of Ruby that support scripting, data transformation, automation, and better understanding of backend workflows. The goal is not to turn you into a Ruby developer, but to improve efficiency, collaboration, and system-level understanding without unnecessary complexity.',
        'data-engineer': 'As a data engineer, you do not need Ruby as a primary language, since most data pipelines and processing systems rely on Python, SQL, Java, or Scala. Ruby becomes valuable when it supports platform tooling, internal services, or orchestration layers built by engineering teams. This roadmap positions Ruby as a supporting tool rather than a core data-processing language. You will learn how Ruby can be used for service integration, workflow automation, API layers, and infrastructure-related tooling. The focus is on reliability, maintainability, and practical delivery so you can operate effectively in environments where Ruby complements your existing data engineering stack.',
        'ml-engineer': 'As an ML engineer, you do not need Ruby for model training, experimentation, or research workflows. Python dominates the machine learning ecosystem due to its extensive libraries and tooling. Ruby plays little role in core ML development. Ruby becomes useful when your machine learning models need to be integrated into production systems built with Ruby or Rails. This roadmap helps you learn enough Ruby to collaborate with backend teams, expose models through APIs, participate in deployment discussions, and understand production constraints. The emphasis stays on integration and productionization so you gain practical engineering value without losing focus on machine learning priorities.',
        'frontend-interviews': 'For frontend interviews, you do not need Ruby, and interviewers rarely expect Ruby coding knowledge from frontend candidates. Most interviews focus on UI architecture, JavaScript fundamentals, performance, accessibility, and framework-level understanding. Ruby becomes helpful when interview discussions move toward real-world product scenarios involving backend interaction. Understanding how Ruby-based backends work allows you to discuss API design, validation logic, authentication flows, and responsibility boundaries more confidently. This roadmap prepares you with contextual Ruby knowledge that strengthens system-level reasoning and improves the quality of your trade-off discussions during frontend interviews.',
        'backend-interviews': 'For backend interviews, Ruby can be a strong advantage, especially when the role involves APIs, Rails applications, or monolithic backend systems. Interviewers often assess architectural thinking, not just language syntax, and Ruby provides a clean way to demonstrate concepts such as MVC, RESTful design, background jobs, and convention-based development. This roadmap focuses on interview-relevant Ruby knowledge, including how real systems are structured, how performance and scalability concerns are handled, and when Ruby is an appropriate choice. The goal is to help you discuss design decisions clearly and confidently, not just write isolated code snippets.',
        'data-interviews': 'For data interviews, you do not need Ruby, as most interview processes emphasize SQL, Python, statistics, and data modeling. Ruby rarely appears in data-focused problem-solving rounds. However, understanding certain Ruby concepts can improve your system-level answers when interviews touch on data pipelines, reporting services, or internal tools built by engineering teams. This roadmap helps you prioritize only the Ruby knowledge that improves architectural understanding and cross-functional communication, allowing you to reason more holistically about data systems without unnecessary language depth.',
    },
    sections: [
        // =========================================================================
        // PHASE 1: RUBY FUNDAMENTALS (Weeks 1-2)
        // =========================================================================
        {
            "section": 1,
            "title": "Getting Started with Ruby",
            "description": "Why Ruby is a developer's best friend",
            "topics": [
                {
                    "title": "Environment Setup",
                    "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": ["Set Up Ruby with Version Manager", "Practice Interactive Ruby with IRB", "Manage Dependencies with Bundler"],
                    "whatToSearch": "how to install Ruby with rbenv on Mac",
                    "preparationIntro": {
                        "intro": "Before writing Ruby you need the Ruby interpreter and a way to manage versions and dependencies. Version managers (rbenv, rvm) let you switch Ruby versions per project; Bundler manages gems.",
                        "points": [
                            "Install Ruby via rbenv, rvm, or the official installer for your OS.",
                            "Use IRB (Interactive Ruby) to try code one line at a time.",
                            "Create a Gemfile and run bundle install to manage dependencies with Bundler."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Install Ruby with rbenv (or your preferred version manager)",
                            "description": "You'll want a clean Ruby installation that doesn't interfere with your system Ruby. Start by installing rbenv. On macOS, run `brew install rbenv`. On Linux, follow the instructions on the rbenv GitHub repository. After installation, add `eval \"$(rbenv init -)\"` to your shell configuration file (like `~/.zshrc` or `~/.bashrc`). Then install a recent Ruby version: `rbenv install 3.2.0`. Set it as your global default: `rbenv global 3.2.0`. Verify with `ruby -v`. You'll see `ruby 3.2.0`. This approach lets you later set per-project Ruby versions with a `.ruby-version` file, a best practice for team consistency.",
                            "whatToSearch": "rbenv install ruby 3.2 macos linux",
                            "resources": [
                                {
                                    "title": "rbenv",
                                    "url": "https://github.com/rbenv/rbenv",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Experiment with IRB to understand Ruby's interactive nature",
                            "description": "IRB is your playground for trying Ruby code in real time. Open your terminal and type `irb`. You'll see a prompt. Start with simple arithmetic: `2 + 2` returns `4`. Then try strings: `\"hello\".upcase` returns `\"HELLO\"`. IRB shows the result immediately, which is perfect for learning method names and experimenting with data structures. To exit, type `exit` or press Ctrl+D. IRB also allows you to load external files with `load \"file.rb\"`. Get into the habit of using IRB whenever you're unsure about a method or want to test a quick idea – it's one of the fastest ways to internalise Ruby's behaviour.",
                            "whatToSearch": "ruby irb tutorial repl",
                            "resources": [
                                {
                                    "title": "IRB",
                                    "url": "https://guides.rubygems.org/command-reference/#irb",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Create a project and manage dependencies with Bundler",
                            "description": "Bundler is Ruby's dependency manager. Start by creating a folder for your project: `mkdir my_ruby_project && cd my_ruby_project`. Run `bundle init` – this creates a `Gemfile`. Open the `Gemfile` and add a gem you'd like to use, for example `gem \"pry\"` (a powerful alternative to IRB). Then run `bundle install`. Bundler will install `pry` and its dependencies, and create a `Gemfile.lock` with exact versions. Now create a `.rb` file, say `app.rb`, and add `require \"pry\"` at the top. You can now run your script with `bundle exec ruby app.rb`. The `bundle exec` ensures you're using the exact gems from your lockfile, guaranteeing consistency across environments.",
                            "whatToSearch": "bundler gemfile bundle install tutorial",
                            "resources": [
                                {
                                    "title": "Bundler",
                                    "url": "https://bundler.io/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Understand the philosophy and use cases of Ruby",
                            "description": "Take a step back to appreciate why Ruby exists. Read the official 'About Ruby' page and watch a few introductory talks (e.g., from RubyConf). The language was designed by Yukihiro Matsumoto ('Matz') to make programming enjoyable and productive. Key principles: 'optimize for developer happiness', 'least surprise', and 'everything is an object'. Note how Ruby is used in web development (especially Rails), scripting, automation, and prototyping. After this step, you'll be able to articulate Ruby's value and feel motivated to learn it.",
                            "whatToSearch": "ruby philosophy why learn ruby",
                            "resources": [
                                {
                                    "title": "About Ruby",
                                    "url": "https://www.ruby-lang.org/en/about/",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Ruby Installer",
                            "url": "https://www.ruby-lang.org/en/downloads/",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "What is Ruby? How is it useful?",
                            "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Understanding Ruby's Philosophy", "Evaluating Ruby for Web Development", "Recognizing Ruby's Strengths"],
                            "whatToSearch": "ruby programming language use cases web development",
                            "description": "Ruby is a dynamic, object-oriented programming language designed with a focus on programmer happiness and readability. Its creator, Yukihiro 'Matz' Matsumoto, wanted a language that felt natural to humans, not just computers. Ruby's syntax is clean and expressive – you'll often read code that looks like plain English. It is most famous for powering Ruby on Rails, a web framework that has been used by companies like GitHub, Shopify, and Airbnb to build high‑traffic applications. Beyond Rails, Ruby excels at scripting, automation, and rapid prototyping. Because everything in Ruby is an object (even numbers and `nil`), you'll develop a deep understanding of object‑oriented programming that transfers to other languages. Learning Ruby also gives you exposure to metaprogramming – the ability to write code that writes code – which is both powerful and a common interview topic. After working with Ruby, you'll be able to build anything from command‑line tools to full‑stack web applications, and you'll appreciate how a language designed for developer happiness can boost your productivity.",
                            "resources": [
                                {
                                    "title": "About Ruby",
                                    "url": "https://www.ruby-lang.org/en/about/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Using Version Managers",
                            "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Isolating Ruby Versions with rbenv", "Switching Ruby Versions per Project", "Avoiding System Ruby Conflicts"],
                            "whatToSearch": "ruby version manager rbenv rvm chruby comparison",
                            "description": "A version manager (rbenv, rvm, or chruby) is essential for any serious Ruby work. It lets you install and switch between multiple Ruby versions on the same machine without touching the system Ruby (which is often older and used by your OS). With a version manager, you can set a project‑specific Ruby version using a simple `.ruby-version` file; when you enter that project directory, the manager automatically switches to the correct version. This ensures that everyone on your team, and your production environment, uses exactly the same Ruby version, eliminating subtle bugs caused by version mismatches. Among the options, rbenv is lightweight and straightforward, while rvm offers additional features like gemsets (isolated gem collections). Both are widely used. The key benefit: you'll never have permission issues (no need to `sudo gem install`), and your projects stay isolated. After setting up a version manager, you'll be ready to work on any Ruby project with confidence, knowing that your environment won't interfere with others.",
                            "resources": [
                                {
                                    "title": "rbenv",
                                    "url": "https://github.com/rbenv/rbenv",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "IRB",
                            "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Using IRB for Experimentation", "Loading Files in IRB", "Debugging with IRB"],
                            "whatToSearch": "ruby irb interactive shell tutorial",
                            "description": "IRB (Interactive Ruby Shell) is a REPL (Read‑Eval‑Print Loop) that comes bundled with Ruby. When you type `irb` in your terminal, you enter a live Ruby session where every line you type is immediately evaluated and the result is printed. This makes it an invaluable tool for learning the language: you can try out methods, test small snippets, and explore objects without the overhead of writing, saving, and running a script. For example, you can type `[1, 2, 3].map { |n| n * 2 }` and see `[2, 4, 6]` right away. IRB also supports loading external files with `load \"filename.rb\"` or `require`, so you can experiment with your own code. Many Rubyists keep an IRB session open while coding to quickly verify assumptions. A common pitfall is forgetting that IRB has its own state – variables you define persist until you exit. To get the most out of IRB, learn its shortcuts (like `_` to access the last result) and consider using `pry` as a more feature‑rich alternative. After practicing with IRB, you'll be able to quickly test ideas and debug code efficiently.",
                            "resources": [
                                {
                                    "title": "IRB",
                                    "url": "https://guides.rubygems.org/command-reference/#irb",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Bundler",
                            "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Managing Ruby Gems with Bundler", "Using Gemfile and Gemfile.lock", "Running Code with bundle exec"],
                            "whatToSearch": "bundler gemfile lock file tutorial",
                            "description": "Bundler is the de facto standard for managing Ruby dependencies. You define the gems your project needs in a `Gemfile`, specifying versions or version constraints (e.g., `gem \"rails\", \"~> 7.0\"`). Then you run `bundle install`, and Bundler resolves dependencies, installs the correct versions, and writes a `Gemfile.lock` that pins every gem to an exact version. This lock file is crucial: it ensures that everyone on your team, and your production environment, uses the exact same gem versions, preventing subtle bugs caused by version drift. When you run Ruby scripts or Rails commands, you should prefix them with `bundle exec` (e.g., `bundle exec ruby my_script.rb`) to ensure they use the gems from your lockfile. Without `bundle exec`, your system might load a different version, leading to unexpected behaviour. Bundler also supports grouping (e.g., `:development`, `:test`) so you can install gems only for certain environments. After mastering Bundler, you'll be able to manage project dependencies reliably, a skill required in every professional Ruby and Rails project.",
                            "resources": [
                                {
                                    "title": "Bundler",
                                    "url": "https://bundler.io/",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Basic Syntax",
                    "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": ["Write Ruby Variables and Symbols", "Use Conditionals and Loops", "Define and Call Methods"],
                    "whatToSearch": "ruby syntax basics for beginners",
                    "preparationIntro": {
                        "intro": "Ruby has a clean, readable syntax. You need to be comfortable with variables, symbols, conditionals and loops, and defining methods. Everything is an object; there are no primitives.",
                        "points": [
                            "Variables: local, instance (@), class (@@), global ($). Symbols (:name) as immutable identifiers.",
                            "Conditionals: if/unless/else, case/when, and modifiers (e.g. return if condition).",
                            "Loops: while, until, for; prefer iterators like each, times, and Enumerable methods.",
                            "Methods: def/end, optional parentheses, default arguments, and return value (last expression)."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Declare variables and symbols in a Ruby file",
                            "description": "Create a new file named `syntax.rb`. Inside, assign a local variable: `name = \"Alice\"`. Then create a symbol: `status = :active`. Use `puts name.class` and `puts status.class` to see the types. Add an instance variable: `@age = 30` (this works in the main context). Call `puts @age`. Then try a global variable: `$global_var = \"hello\"`. Run the file with `ruby syntax.rb`. Observe that symbols are used as lightweight identifiers – they are immutable and stored only once in memory, making them ideal for hash keys or status flags. After this step, you'll be comfortable with Ruby's variable scopes and the symbol type.",
                            "whatToSearch": "ruby variables symbols tutorial",
                            "resources": [
                                {
                                    "title": "Symbols",
                                    "url": "https://rubymonk.com/learning/books/1-ruby-primer/chapters/5-objects-in-ruby/lessons/33-symbols",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Write conditionals and loops to control program flow",
                            "description": "In the same `syntax.rb` file, add a conditional: `if name == \"Alice\"\n  puts \"Hello Alice!\"\nelsif name == \"Bob\"\n  puts \"Hi Bob!\"\nelse\n  puts \"Who are you?\"\nend`. Also try `unless` for negative conditions: `puts \"Not Bob\" unless name == \"Bob\"`. For a loop, write `i = 0\nwhile i < 3\n  puts i\n  i += 1\nend`. Then replace it with the more idiomatic iterator: `[1, 2, 3].each { |n| puts n }`. Run the file again and observe the output. You'll see that Ruby's conditionals return values, so you can assign them: `greeting = if name == \"Alice\" then \"Hi\" else \"Hello\" end`. After this step, you'll be able to write clear branching logic and choose appropriate iteration constructs.",
                            "whatToSearch": "ruby if else unless each while tutorial",
                            "resources": [
                                {
                                    "title": "Control Flow",
                                    "url": "https://www.ruby-lang.org/en/documentation/quickstart/3/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Define and call methods with various arguments",
                            "description": "Add a method to your `syntax.rb` file: `def greet(name, greeting = \"Hello\")\n  \"#{greeting}, #{name}!\"\nend`. Call it with one argument: `puts greet(\"Alice\")` – this uses the default greeting. Call it with two arguments: `puts greet(\"Bob\", \"Hi\")`. Note that the last expression is returned implicitly. You can also use explicit `return`. Try calling the method without parentheses: `puts greet \"Charlie\", \"Hey\"`. Then define a method that takes a block: `def repeat(n, &block)\n  n.times { block.call }\nend` and call it: `repeat(3) { puts \"Hello\" }`. Run the file to see all outputs. This step teaches you how to define methods, set default values, and work with blocks. You'll understand Ruby's flexible method calling syntax.",
                            "whatToSearch": "ruby methods def arguments default values",
                            "resources": [
                                {
                                    "title": "Methods",
                                    "url": "https://rubymonk.com/learning/books/1-ruby-primer/chapters/5-objects-in-ruby/lessons/28-methods",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Explore arrays and hashes with iteration methods",
                            "description": "In your `syntax.rb` file, add an array: `fruits = [\"apple\", \"banana\", \"cherry\"]`. Iterate with `each`: `fruits.each { |fruit| puts fruit }`. Add a hash: `person = { name: \"Alice\", age: 30, city: \"New York\" }`. Iterate over keys and values: `person.each { |key, value| puts \"#{key}: #{value}\" }`. Try using `map` to transform: `uppercase_fruits = fruits.map { |fruit| fruit.upcase }` and print it. Use `select` to filter: `long_names = fruits.select { |fruit| fruit.length > 5 }`. Run the file to see the results. This step reinforces Ruby's powerful Enumerable module, which you'll use constantly. After this, you'll be able to manipulate collections effectively.",
                            "whatToSearch": "ruby arrays hashes each map select tutorial",
                            "resources": [
                                {
                                    "title": "Arrays and Hashes",
                                    "url": "https://www.ruby-lang.org/en/documentation/quickstart/4/",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Ruby in 20 Minutes",
                            "url": "https://www.ruby-lang.org/en/documentation/quickstart/",
                            "type": "course"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Variables & Symbols",
                            "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Declaring Local and Instance Variables", "Understanding Symbol Immutability", "Using Variables in Ruby"],
                            "whatToSearch": "ruby local instance variables symbols examples",
                            "description": "In Ruby, variables are references to objects, and you don't declare their type – they can point to any object at any time. Local variables start with a lowercase letter or underscore (`name`, `_temp`). Instance variables begin with `@` (`@user`) and are attached to a specific object. Class variables start with `@@` (`@@count`) and are shared across all instances of a class; use them sparingly because they can lead to unexpected side effects. Global variables start with `$` (`$debug`) and are accessible everywhere – they're convenient but can make code harder to reason about. Symbols, like `:status`, `:user_id`, are immutable, lightweight strings that are stored only once in memory. This makes them ideal for hash keys, method names, or any scenario where you need a fixed identifier. For example, `person = { name: \"Alice\", age: 30 }` uses symbols as keys. A common pitfall is confusing symbols with strings – remember that `:name` and `\"name\"` are different objects, and you cannot call string methods on a symbol. Best practice: use symbols for identifiers and strings for data. After learning this, you'll be able to choose the right variable scope and use symbols effectively, leading to cleaner, more efficient code.",
                            "resources": [
                                {
                                    "title": "Symbols",
                                    "url": "https://rubymonk.com/learning/books/1-ruby-primer/chapters/5-objects-in-ruby/lessons/33-symbols",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Arrays & Hashes",
                            "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Creating Arrays and Hashes", "Iterating with each and map", "Using Enumerable Methods"],
                            "whatToSearch": "ruby array hash methods each map select",
                            "description": "Arrays and hashes are the primary data structures in Ruby. An array is an ordered, integer-indexed collection: `fruits = [\"apple\", \"banana\", \"cherry\"]`. You can access elements by index (`fruits[0]`), append with `<<` (`fruits << \"date\"`), and iterate with `each`. A hash is a collection of key-value pairs: `person = { name: \"Alice\", age: 30 }`. The newer syntax uses symbols as keys, but you can also use strings: `{\"name\" => \"Alice\"}`. Both arrays and hashes include the Enumerable module, which gives you a rich set of iteration methods: `map` transforms each element, `select` filters, `reduce` accumulates, and `find` returns the first matching element. For example, `fruits.map(&:upcase)` returns an array of uppercase strings. A common pitfall is using `for` loops instead of `each` – prefer `each` as it's more idiomatic and works seamlessly with enumerables. After mastering arrays and hashes, you'll be able to handle collections of data with clarity and brevity, a fundamental skill for any Ruby developer.",
                            "resources": [
                                {
                                    "title": "Arrays and Hashes",
                                    "url": "https://www.ruby-lang.org/en/documentation/quickstart/4/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Conditionals",
                            "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Using if, unless, and case", "Writing One-Line Conditionals", "Understanding Conditional Return Values"],
                            "whatToSearch": "ruby if unless case conditional examples",
                            "description": "Ruby's conditionals are expressions that return a value, making them more flexible than in many languages. The basic structure is `if condition; ...; elsif condition; ...; else; ...; end`. `unless` is the negative equivalent: `unless condition; ...; end` runs if the condition is false. You can also write single-line modifiers: `puts \"Hello\" if name == \"Alice\"` or `puts \"Goodbye\" unless name == \"Bob\"`. The `case` statement works like a switch: `case value; when pattern; ...; else; ...; end`. What makes conditionals powerful is that they return a value, so you can assign the result: `status = if age >= 18 then \"adult\" else \"minor\" end`. A common mistake is forgetting that `elsif` (not `elseif`) is the keyword. Another pitfall: using `if` as a modifier but placing the condition after a line that contains a `return` or `break` – the order matters. After this subtopic, you'll be able to write clean branching logic, use conditionals as expressions, and produce readable code.",
                            "resources": [
                                {
                                    "title": "Control Flow",
                                    "url": "https://www.ruby-lang.org/en/documentation/quickstart/3/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Loops",
                            "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Iterating with each and times", "Using while and until", "Avoiding Infinite Loops"],
                            "whatToSearch": "ruby loops each while until times tutorial",
                            "description": "Ruby offers several looping constructs, but the most idiomatic are iterators like `each`, `times`, `upto`, and the methods from Enumerable. For example, `3.times { puts \"Hello\" }` runs three times, and `[1,2,3].each { |n| puts n }` iterates over an array. `while` and `until` are useful for custom loop conditions: `i = 0; while i < 5; puts i; i += 1; end` or `i = 0; until i == 5; puts i; i += 1; end`. However, you should avoid `for` loops – they are rarely used in Ruby and can behave unexpectedly. The biggest risk with loops is infinite loops: ensure the condition eventually becomes false. For iterating over collections, `each` is preferred because it's explicit and works with any Enumerable. After learning these, you'll be able to choose the right loop for any situation and produce clean, maintainable code that Rubyists will appreciate.",
                            "resources": [
                                {
                                    "title": "Control Flow",
                                    "url": "https://www.ruby-lang.org/en/documentation/quickstart/3/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Methods",
                            "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Defining Methods with def", "Using Default Arguments", "Returning Values Implicitly"],
                            "whatToSearch": "ruby methods def arguments return tutorial",
                            "description": "Methods in Ruby are defined with `def method_name(parameters); ...; end`. The last expression evaluated is returned automatically, though you can use `return` explicitly. Parameters can have default values: `def greet(name, greeting = \"Hello\"); \"#{greeting}, #{name}\"; end`. You can call methods with or without parentheses: `greet \"Alice\"` is the same as `greet(\"Alice\")`. Ruby also supports variable-length arguments (`*args`) and keyword arguments (`name:`, `age:`). A method can accept a block, which is a chunk of code passed in with `do...end` or `{}`. Inside the method, you can invoke the block with `yield` or capture it as a `&block` parameter. Understanding methods is crucial because in Ruby everything is an object, and methods are how objects communicate. A common pitfall is forgetting that parentheses are optional but can lead to ambiguity in complex expressions. After this subtopic, you'll be able to define methods that are flexible and expressive, and you'll be ready to dive into Ruby's object model.",
                            "resources": [
                                {
                                    "title": "Methods",
                                    "url": "https://rubymonk.com/learning/books/1-ruby-primer/chapters/5-objects-in-ruby/lessons/28-methods",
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
            "title": "OOP & Functional Aspects",
            "description": "Everything is an Object",
            "topics": [
                {
                    "title": "Object Oriented Programming",
                    "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": ["Define Classes and Objects", "Use Modules as Mixins", "Apply Inheritance with super"],
                    "whatToSearch": "ruby oop classes modules inheritance tutorial",
                    "preparationIntro": {
                        "intro": "Ruby is a pure object-oriented language: everything is an object. You define classes with initialize (constructor), use attr_accessor for getters/setters, and share behavior with modules (include/extend) and inheritance.",
                        "points": [
                            "Classes: def initialize, attr_reader/writer/accessor, instance methods.",
                            "Modules: namespace and mixins; include adds instance methods, extend adds class methods.",
                            "Inheritance: class Child < Parent; super to call parent implementation."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Define a class with initialize and attr_accessor",
                            "description": "Create a file named `person.rb`. Define a class `Person` with `def initialize(name)` to set an instance variable `@name`. Use `attr_accessor :name` to generate getter and setter methods. Then instantiate an object with `person = Person.new(\"Alice\")`. Access the name with `person.name` and change it with `person.name = \"Bob\"`. Run the file to verify that the getter and setter work. This step shows you how to encapsulate state and provide controlled access to instance variables. After this, you'll be able to create classes with clear initialization and simple attribute interfaces.",
                            "whatToSearch": "ruby class initialize attr_accessor example",
                            "resources": [
                                {
                                    "title": "Classes",
                                    "url": "https://rubymonk.com/learning/books/1-ruby-primer/chapters/7-classes/lessons/37-classes-objects",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Use a module as a mixin",
                            "description": "Create a file `module_example.rb`. Define a module `Greeting` with a method `say_hello` that prints a message. Then create a class `User` and include the module: `include Greeting`. Instantiate `User` and call `say_hello` on the instance. You'll see the module's method is available as if it were defined in the class. This demonstrates how mixins allow you to share behaviour across unrelated classes without inheritance. After this step, you'll be able to organise reusable code into modules and include them where needed.",
                            "whatToSearch": "ruby module include mixin example",
                            "resources": [
                                {
                                    "title": "Modules",
                                    "url": "https://rubymonk.com/learning/books/1-ruby-primer/chapters/30-modules/lessons/73-modules",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Subclass and use super",
                            "description": "In a file `inheritance.rb`, define a parent class `Animal` with a method `speak` that returns `\"Some sound\"`. Define a child class `Dog < Animal` that overrides `speak` and calls `super` plus additional behaviour, e.g., `super + \" plus bark\"`. Instantiate `Dog` and call `speak` to see how `super` invokes the parent method. You'll observe that overriding allows customisation while still reusing parent logic. After this step, you'll be able to build hierarchies that reuse and extend functionality safely.",
                            "whatToSearch": "ruby inheritance super subclass example",
                            "resources": [
                                {
                                    "title": "Inheritance",
                                    "url": "https://rubymonk.com/learning/books/1-ruby-primer/chapters/7-classes/lessons/38-inheritance",
                                    "type": "article"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "OOP in Ruby",
                            "url": "https://launchschool.com/books/oo_ruby",
                            "type": "course"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Classes & Objects",
                            "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Create Classes with Initializers", "Generate Attribute Accessors", "Understand Objects as State + Behaviour"],
                            "whatToSearch": "ruby class initialize attr_accessor instance methods",
                            "description": "In Ruby, a class is a blueprint for creating objects. You define a class with the `class` keyword, and the constructor is a method named `initialize`. When you call `ClassName.new(args)`, Ruby allocates memory, calls `initialize`, and returns the new object. Inside `initialize`, you set instance variables (prefixed with `@`) that hold the object's state. To control access to these variables, you use `attr_reader`, `attr_writer`, or `attr_accessor`, which generate getter and setter methods. For example, `class Person; attr_accessor :name; def initialize(name); @name = name; end; end` lets you read and write `@name` via `person.name` and `person.name = \"New\"`. Instance methods are defined inside the class and can access instance variables directly. In Rails, every model inherits from `ApplicationRecord`, and controllers from `ApplicationController`, both classes. Understanding classes and objects is essential because Rails applications are built entirely around them. A common pitfall is confusing instance variables with local variables – remember that `@name` is stored per object, while `name` is a local variable. After studying this, you'll be able to design your own classes and use Rails' built‑in ones effectively.",
                            "resources": [
                                {
                                    "title": "Classes",
                                    "url": "https://rubymonk.com/learning/books/1-ruby-primer/chapters/7-classes/lessons/37-classes-objects",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Modules & Mixins",
                            "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Organize Code with Modules", "Share Behavior via Include", "Add Class Methods with Extend"],
                            "whatToSearch": "ruby modules include extend mixin tutorial",
                            "description": "Modules in Ruby serve two main purposes: namespacing and mixins. Namespacing allows you to group related classes or constants under a module, preventing name collisions, e.g., `module Payments; class CreditCard; end; end`. Mixins let you share behaviour across multiple classes without using inheritance (Ruby has single inheritance). When you `include` a module inside a class, the module's instance methods become available to instances of that class. For example, `module Loggable; def log; puts \"Logging\"; end; end`; `class User; include Loggable; end` gives every `User` instance a `log` method. If you `extend` a module, its methods become class methods, available on the class itself. Rails uses modules extensively: `ActiveSupport::Concern` is a module for creating reusable pieces of behaviour (concerns), and many gems provide modules you `include` to add functionality. A common mistake is forgetting that `include` adds instance methods, while `extend` adds class methods. Use modules to keep your code DRY and to compose behaviour cleanly. After this, you'll be able to write modular, maintainable code.",
                            "resources": [
                                {
                                    "title": "Modules",
                                    "url": "https://rubymonk.com/learning/books/1-ruby-primer/chapters/30-modules/lessons/73-modules",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Inheritance",
                            "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Extend Classes with Inheritance", "Override Methods and Use super", "Understand Single Inheritance"],
                            "whatToSearch": "ruby inheritance super override tutorial",
                            "description": "Inheritance allows a class (child) to acquire the methods of another class (parent). You define it with `class Child < Parent`. The child inherits all instance methods from the parent, and can override them by defining a method with the same name. Inside an overridden method, you can call `super` to invoke the parent's version, often to add behaviour rather than replace it entirely. For example, `class Animal; def speak; \"Some sound\"; end; end; class Dog < Animal; def speak; super + \" plus bark\"; end; end` results in `Dog.new.speak` returning `\"Some sound plus bark\"`. Ruby has single inheritance – a class can only have one direct parent. For sharing behaviour across unrelated classes, use modules (mixins) instead. In Rails, models inherit from `ApplicationRecord`, controllers from `ApplicationController`, and mailers from `ApplicationMailer`. This hierarchy gives you a consistent base to extend. A pitfall is forgetting that `super` without parentheses passes all arguments to the parent method; use `super()` to pass none. After mastering inheritance, you'll be able to build clear class hierarchies and leverage Rails' base classes effectively.",
                            "resources": [
                                {
                                    "title": "Inheritance",
                                    "url": "https://rubymonk.com/learning/books/1-ruby-primer/chapters/7-classes/lessons/38-inheritance",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Blocks, Procs, Lambdas",
                    "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": ["Use Blocks with yield", "Store Code in Procs and Lambdas", "Leverage Enumerable Methods"],
                    "whatToSearch": "ruby blocks procs lambdas enumerable tutorial",
                    "preparationIntro": {
                        "intro": "Blocks are chunks of code passed to methods (do...end or {}). yield runs the block; Procs and lambdas are block-like objects you can store and call. Enumerables (each, map, select, reduce) use blocks everywhere.",
                        "points": [
                            "Blocks: pass with do...end or {}; method uses yield to run the block.",
                            "Procs and lambdas: callable objects; lambda enforces arity and return semantics.",
                            "Enumerables: each, map, select, reduce, find—all take blocks."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Pass a block to a method and use yield",
                            "description": "Create a file `blocks.rb`. Define a method `greet` that calls `yield` twice. Call it with a block: `greet { puts \"Hello\" }`. You'll see \"Hello\" printed twice. Then modify `greet` to accept an argument and pass it to `yield`: `def greet(name); yield(name); end`. Call it with a block that uses the argument: `greet(\"Alice\") { |n| puts \"Hello, #{n}\" }`. This shows how methods can accept blocks and delegate to them. Use `block_given?` to conditionally call `yield`. After this, you'll be able to create methods that take custom behaviour via blocks, just like Ruby's built‑in iterators.",
                            "whatToSearch": "ruby block yield example",
                            "resources": [
                                {
                                    "title": "Blocks",
                                    "url": "https://rubymonk.com/learning/books/1-ruby-primer/chapters/18-blocks/lessons/64-blocks-procs-lambdas",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Use each, map, and select",
                            "description": "In `blocks.rb`, create an array `numbers = [1, 2, 3, 4, 5]`. Use `each` to print each number: `numbers.each { |n| puts n }`. Use `map` to double each number: `doubled = numbers.map { |n| n * 2 }` and print `doubled`. Use `select` to get even numbers: `evens = numbers.select { |n| n.even? }` and print `evens`. Notice how each method returns a new collection (except `each` returns the original). Run the file and observe the outputs. This step familiarises you with Ruby's most common Enumerable methods. After this, you'll be able to process collections concisely without writing manual loops.",
                            "whatToSearch": "ruby each map select examples",
                            "resources": [
                                {
                                    "title": "Enumerables",
                                    "url": "https://ruby-doc.org/core-3.1.2/Enumerable.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Create a Proc and a lambda",
                            "description": "In `procs_lambdas.rb`, create a Proc: `my_proc = Proc.new { |x| puts x * 2 }` and call it with `my_proc.call(5)`. Create a lambda: `my_lambda = lambda { |x| puts x * 2 }` and call it similarly. Now define a method that returns from a Proc and from a lambda: `def proc_return; Proc.new { return }.call; puts \"After proc\" end; def lambda_return; lambda { return }.call; puts \"After lambda\" end`. Call both methods. You'll notice that `return` inside a lambda exits only the lambda, while inside a Proc it exits the enclosing method. This demonstrates the difference in behaviour. After this step, you'll know when to use Procs (flexible return) vs lambdas (strict arity, method‑like return).",
                            "whatToSearch": "ruby proc vs lambda difference example",
                            "resources": [
                                {
                                    "title": "Closures",
                                    "url": "https://www.rubyguides.com/2016/02/ruby-procs-and-lambdas/",
                                    "type": "article"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Closures",
                            "url": "https://www.rubyguides.com/2016/02/ruby-procs-and-lambdas/",
                            "type": "article"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Blocks",
                            "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Write Blocks with do...end and {}", "Pass Blocks to Methods", "Understand Block Scope"],
                            "whatToSearch": "ruby blocks do end curly braces yield",
                            "description": "A block is a chunk of code you can pass to a method. In Ruby, blocks are not objects – they are syntactic sugar for passing a closure. You write a block using `do...end` for multi‑line blocks, or `{}` for single‑line ones. Inside the method, you invoke the block with `yield` (optionally passing arguments). If no block is given, `yield` raises a `LocalJumpError`; you can guard with `block_given?`. Blocks are used everywhere: iterators like `each`, `map`, `select` all take blocks. For example, `[1,2,3].each { |n| puts n }`. Blocks also have their own variable scope – they can access variables from the surrounding scope but cannot create new ones that persist outside. A common pitfall is accidentally using `return` inside a block – it returns from the enclosing method, not just the block. After mastering blocks, you'll be able to write methods that accept custom behaviour, a pattern central to Ruby and Rails (e.g., `with_lock`, `transaction`).",
                            "resources": [
                                {
                                    "title": "Blocks",
                                    "url": "https://rubymonk.com/learning/books/1-ruby-primer/chapters/18-blocks/lessons/64-blocks-procs-lambdas",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Yield",
                            "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Invoke Blocks with yield", "Check for Block Presence", "Pass Arguments to Blocks"],
                            "whatToSearch": "ruby yield block_given? arguments",
                            "description": "`yield` is the keyword that transfers control from a method to the block that was passed to it. When you write `yield`, Ruby runs the block. You can pass arguments to the block via `yield(arg1, arg2)`, and the block receives them as parameters. If the method is called without a block, `yield` raises an error. To avoid that, use `if block_given?` before calling `yield`. For example, `def greet; if block_given?; yield(\"Alice\"); else; puts \"No block\"; end; end; greet { |name| puts \"Hello, #{name}\" }`. `yield` is the engine behind Ruby's iteration methods. Understanding `yield` is essential for building your own iterators and DSLs. A common mistake is forgetting that `yield` is only valid inside methods, not in lambdas or procs. After this, you'll be able to write methods that behave like `each`, `times`, and other Ruby core methods.",
                            "resources": [
                                {
                                    "title": "Yield",
                                    "url": "https://rubymonk.com/learning/books/1-ruby-primer/chapters/18-blocks/lessons/65-yield",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Enumerables",
                            "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Iterate with each and map", "Filter with select and reject", "Accumulate with reduce"],
                            "whatToSearch": "ruby enumerable each map select reduce examples",
                            "description": "The Enumerable module is included in Ruby's collection classes (Array, Hash, Range, etc.) and provides a powerful set of iteration methods. Instead of writing manual loops, you call methods like `each` to traverse, `map` to transform each element into a new array, `select` to filter, `reject` to remove elements, `reduce` (or `inject`) to accumulate a value, and many others. For example, `(1..5).select(&:even?)` returns `[2,4]`. These methods all take a block and return a new collection or value (except `each` which returns the original). Because they are chainable, you can write expressive, functional-style code: `users.select { |u| u.active? }.map(&:name)`. In Rails, you often use Enumerable methods on ActiveRecord relations after they are loaded: `User.where(active: true).map(&:email)`. A pitfall is using `each` when `map` or `select` would be more appropriate, leading to unnecessary mutation. After mastering Enumerable, you'll write cleaner, more declarative code and save time on everyday data processing tasks.",
                            "resources": [
                                {
                                    "title": "Enumerables",
                                    "url": "https://ruby-doc.org/core-3.1.2/Enumerable.html",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        // =========================================================================
        // PHASE 2: RAILS CORE (Weeks 3-6)
        // =========================================================================
        {
            "section": 3,
            "title": "Metaprogramming, Exceptions & Rails Basics",
            "description": "Advanced Ruby and Rails foundations",
            "topics": [
                {
                    "title": "Metaprogramming",
                    "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Handle Dynamic Methods with method_missing", "Generate Methods at Runtime with define_method", "Build DSLs with Metaprogramming"],
                    "whatToSearch": "ruby method_missing define_method examples dsl",
                    "preparationIntro": {
                        "intro": "Metaprogramming is code that writes or modifies code at runtime. Ruby makes this accessible with method_missing, define_method, and hooks like included. Rails uses it heavily for ActiveRecord, validations, and DSLs.",
                        "points": [
                            "method_missing: called when an undefined method is invoked; implement to handle dynamically.",
                            "define_method: create methods at runtime from a block.",
                            "Class and module hooks: included, extended, inherited."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Implement method_missing to create a flexible API",
                            "description": "Create a file `dynamic_methods.rb`. Define a class `DynamicGreeter`. Implement `method_missing` that takes a method name and arguments. Check if the method name starts with 'say_', then extract the greeting phrase and output it. For example, if the method is `say_hello`, print \"Hello!\". For any other method, call `super`. Then instantiate the class and call `greeter.say_hello`, `greeter.say_goodbye`. This step shows you how to intercept undefined method calls and handle them gracefully. After this, you'll be able to build APIs that respond to arbitrary method names, like Rails' dynamic finders (`find_by_...`).",
                            "whatToSearch": "ruby method_missing dynamic method example",
                            "resources": [
                                {
                                    "title": "method_missing",
                                    "url": "https://apidock.com/ruby/BasicObject/method_missing",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Create methods dynamically with define_method",
                            "description": "Continue in `dynamic_methods.rb`. Define a class `AttributeAccessorGenerator`. In its `initialize`, accept an array of attribute names. For each name, use `define_method` to create a getter method (e.g., `name` returns the instance variable) and a setter method (e.g., `name=`). Use `instance_variable_set` and `instance_variable_get` inside the blocks. Instantiate the class with `[:first_name, :last_name]` and test the generated methods. This step demonstrates how to programmatically add methods to a class. After this, you'll understand how Rails creates attribute accessors for database columns.",
                            "whatToSearch": "ruby define_method create instance methods example",
                            "resources": [
                                {
                                    "title": "define_method",
                                    "url": "https://apidock.com/ruby/Module/define_method",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Metaprogramming Ruby",
                            "url": "https://www.toptal.com/ruby/ruby-metaprogramming-cooler-than-it-sounds",
                            "type": "article"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "method_missing",
                            "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Implement method_missing", "Override respond_to_missing?", "Build Proxy Objects"],
                            "whatToSearch": "ruby method_missing respond_to_missing? example",
                            "description": "`method_missing` is a hook that Ruby calls when you try to invoke a method that doesn't exist on an object. By overriding it, you can intercept these calls and decide how to handle them. This is the foundation of many Ruby DSLs and Rails features like ActiveRecord's dynamic finders (`find_by_email`). When you override `method_missing`, you should also override `respond_to_missing?` to ensure `respond_to?` returns true for those dynamic methods. For example, `class Ghost; def method_missing(name, *args); puts \"Called #{name} with #{args}\"; end; def respond_to_missing?(name, include_private); true; end; end`. This pattern is powerful but can lead to hard‑to‑debug code if overused. A pitfall is forgetting to call `super` for methods you don't handle, which can break the inheritance chain. Use `method_missing` sparingly; prefer explicit methods when possible. In Rails, it's used behind the scenes for `find_by` and `where` chains. After mastering this, you'll be able to create flexible, expressive APIs that respond to undefined method calls intelligently.",
                            "resources": [
                                {
                                    "title": "method_missing",
                                    "url": "https://apidock.com/ruby/BasicObject/method_missing",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "define_method",
                            "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Define Methods at Runtime", "Generate Attribute Accessors", "Build Domain‑Specific Languages"],
                            "whatToSearch": "ruby define_method class_eval dsl example",
                            "description": "`define_method` is a method of `Module` that lets you define a new instance method on a class or module at runtime. The method body is a block that becomes the method's implementation. This is invaluable when you need to generate many similar methods programmatically. For instance, `[:name, :age].each do |attr|; define_method(attr) { instance_variable_get(\"@#{attr}\") }; end` creates getters for `name` and `age`. Rails uses `define_method` extensively – for example, to create attribute accessors for database columns, or to define scopes dynamically. A common use case is building DSLs where you want to expose a clean set of methods without hardcoding each one. However, overusing `define_method` can make your code harder to follow; it's best when you truly need runtime generation. One pitfall is that the block's closure retains the context of where it was defined, which can lead to unexpected behavior if you're not careful with variable scoping. After learning `define_method`, you'll be able to write libraries and frameworks that generate methods on the fly, just like Rails does.",
                            "resources": [
                                {
                                    "title": "define_method",
                                    "url": "https://apidock.com/ruby/Module/define_method",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Exceptions",
                    "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Handle Errors with begin/rescue/ensure", "Create Custom Exception Classes", "Re-raise Exceptions Appropriately"],
                    "whatToSearch": "ruby exceptions begin rescue ensure custom errors",
                    "preparationIntro": {
                        "intro": "Ruby uses begin/rescue/else/ensure/end for exception handling. rescue catches exceptions by class (e.g. StandardError). Raise with raise or fail. Always handle errors in a way that keeps the app stable and logs useful information.",
                        "points": [
                            "begin...rescue...end: wrap code and catch exceptions.",
                            "rescue SomeError => e: capture exception in variable e.",
                            "ensure: runs whether or not an exception was raised (e.g. cleanup)."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Catch and handle exceptions with begin/rescue",
                            "description": "Create a file `exception_handling.rb`. Write a method that reads a file and returns its content. Wrap the file operation in a `begin` block. Add a `rescue` clause for `Errno::ENOENT` (file not found) and print a user‑friendly message. Also rescue `StandardError` as a fallback and print the error details. Test by calling the method with a non‑existent file and then with an existing file. Observe how the rescue blocks catch specific errors. After this, you'll be able to write robust code that doesn't crash when encountering expected failures.",
                            "whatToSearch": "ruby begin rescue example file not found",
                            "resources": [
                                {
                                    "title": "Exceptions",
                                    "url": "https://www.rubyguides.com/2019/06/ruby-rescue-exceptions/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Use ensure for cleanup and define custom exceptions",
                            "description": "Extend the previous file. Open a file and read it, but ensure the file is closed in an `ensure` block, even if an exception occurs. Then define a custom exception class `FileProcessingError` that inherits from `StandardError`. In your method, if the file is empty, raise `FileProcessingError` with a meaningful message. Rescue it in the calling code. This step shows how to guarantee resource cleanup and how to create domain‑specific errors. After this, you'll be able to write code that is both resilient and self‑describing.",
                            "whatToSearch": "ruby ensure custom exception raise example",
                            "resources": [
                                {
                                    "title": "Exceptions",
                                    "url": "https://rubymonk.com/learning/books/1-ruby-primer/chapters/52-the-ruby-object-model/lessons/54-exceptions",
                                    "type": "article"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Exceptions",
                            "url": "https://rubymonk.com/learning/books/1-ruby-primer/chapters/52-the-ruby-object-model/lessons/54-exceptions",
                            "type": "article"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "begin/rescue/ensure",
                            "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Handle Errors with rescue", "Perform Cleanup with ensure", "Use else for Success Cases"],
                            "whatToSearch": "ruby begin rescue ensure else example",
                            "description": "In Ruby, you handle exceptions by wrapping code in a `begin` block and using `rescue` clauses to catch errors. The `rescue` can specify which exception classes to catch; if omitted, it rescues `StandardError` and its subclasses. Use `rescue => e` to capture the exception object and inspect it. After all `rescue` blocks, you can have an `ensure` block that always runs, regardless of whether an exception occurred – perfect for cleaning up resources like file handles or database connections. You can also add an `else` block that runs only if no exception was raised. For example: `begin; file = File.open(\"data.txt\"); rescue Errno::ENOENT => e; puts \"File missing: #{e.message}\"; else; puts file.read; ensure; file.close if file; end`. This pattern ensures that files are always closed. A common mistake is rescuing `Exception` (the top‑level class) which can interfere with system signals. Stick to rescuing `StandardError` unless you have a good reason otherwise. After understanding this structure, you'll be able to write fault‑tolerant code that gracefully handles errors and cleans up after itself.",
                            "resources": [
                                {
                                    "title": "Exceptions",
                                    "url": "https://www.rubyguides.com/2019/06/ruby-rescue-exceptions/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Custom exceptions & re-raising",
                            "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Define Custom Exception Classes", "Raise and Re-raise Exceptions", "Add Context to Errors"],
                            "whatToSearch": "ruby custom exception class re-raise example",
                            "description": "While Ruby provides many built‑in exception classes, you can create your own by inheriting from `StandardError`. This lets you raise domain‑specific errors that are easier to catch and handle. For example, `class PaymentError < StandardError; end`. You then raise it with `raise PaymentError, \"Insufficient funds\"`. In your rescue blocks, you can catch `PaymentError` specifically and respond accordingly. Another useful technique is re‑raising the current exception with just `raise` inside a `rescue` block. This allows you to log the error or perform some cleanup before passing the exception up the call stack. For instance: `begin; something; rescue => e; log_error(e); raise; end`. Re‑raising preserves the original backtrace. A pitfall is forgetting to provide an error message, making debugging harder. Custom exceptions improve code readability and make error handling more precise. After this, you'll be able to build libraries and applications that communicate failures clearly and allow callers to handle them appropriately.",
                            "resources": [
                                {
                                    "title": "Exceptions",
                                    "url": "https://www.rubyguides.com/2019/06/ruby-rescue-exceptions/",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Rails Architecture",
                    "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Understand MVC Pattern in Rails", "Navigate Rails Directory Structure", "Trace HTTP Request Flow"],
                    "whatToSearch": "rails mvc pattern directory structure request flow",
                    "preparationIntro": {
                        "intro": "Rails follows the MVC pattern: Models for data and business logic, Views for HTML, Controllers to tie them together. The directory structure (app/models, app/views, app/controllers) reflects this.",
                        "points": [
                            "MVC: Model (Active Record), View (templates), Controller (request/response).",
                            "Convention: routes → controller#action → view; model names and table names.",
                            "app/ folder: models, views, controllers, assets, helpers."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Generate a new Rails application and explore its structure",
                            "description": "Run `rails new myapp` in your terminal. Navigate into the `myapp` folder and open it in your code editor. Explore the `app/` directory: notice `models`, `views`, `controllers`, `helpers`, and `assets`. Look at `config/routes.rb` – this is where URL routing is defined. Examine `db/` for migrations. Run `rails server` and visit `http://localhost:3000` to see the default welcome page. This step gives you a bird's‑eye view of a Rails application. After this, you'll be familiar with where to find different parts of a Rails app.",
                            "whatToSearch": "rails new command directory structure",
                            "resources": [
                                {
                                    "title": "Rails Guides",
                                    "url": "https://guides.rubyonrails.org/getting_started.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Trace a request from route to controller to view",
                            "description": "In the same app, generate a simple controller: `rails generate controller Welcome index`. This creates a `WelcomeController` with an `index` action and a view `app/views/welcome/index.html.erb`. Open `config/routes.rb` and add `root 'welcome#index'`. Start the server and visit the root URL. Observe the Rails log: it shows which controller and action handled the request. Open the controller file and modify the `index` action to set an instance variable, then display it in the view. This step lets you see the full MVC flow. After this, you'll understand how a request is routed, how controllers prepare data, and how views render it.",
                            "whatToSearch": "rails mvc request flow example",
                            "resources": [
                                {
                                    "title": "Architecture",
                                    "url": "https://guides.rubyonrails.org/getting_started.html#mvc-architecture",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Rails Guides",
                            "url": "https://guides.rubyonrails.org/getting_started.html",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "MVC Pattern",
                            "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Separate Concerns with MVC", "Understand Model Responsibilities", "Implement Thin Controllers"],
                            "whatToSearch": "rails mvc model view controller responsibilities",
                            "description": "Rails implements the Model‑View‑Controller (MVC) pattern, which separates an application into three interconnected parts. The **Model** (usually an Active Record class) manages the data, business logic, and validation. The **View** (ERB or other template) handles presentation – it should contain only display logic. The **Controller** receives HTTP requests, fetches data from models, and decides which view to render. This separation keeps the codebase organized and maintainable. In practice, you want \"fat models, skinny controllers\": put complex logic in models, not in controllers. For example, a controller action might be as simple as `@post = Post.find(params[:id])`, while the model validates the post's content and handles its state. A common mistake is putting too much logic in views (like complex calculations) or in controllers (like SQL queries). Following MVC ensures each component is focused and testable. After understanding this, you'll be able to structure Rails applications logically, making them easier to develop and maintain.",
                            "resources": [
                                {
                                    "title": "Architecture",
                                    "url": "https://guides.rubyonrails.org/getting_started.html#mvc-architecture",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Directory Structure",
                            "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Navigate Rails App Directories", "Understand Convention over Configuration", "Locate Key Files"],
                            "whatToSearch": "rails app directory structure explained",
                            "description": "A Rails application follows a conventional directory structure that allows developers to quickly find code. The main folders are: `app/` contains the core application code – models, views, controllers, helpers, and assets. `config/` holds configuration files like `routes.rb` (URL routing), `database.yml` (database settings), and environment files. `db/` contains migrations and `schema.rb`. `lib/` is for code that doesn't fit elsewhere. `test/` or `spec/` holds tests. `public/` serves static files. This structure is a key part of Rails' \"convention over configuration\" philosophy: you don't need to configure where things live because Rails expects them in certain places. A common pitfall is putting code in the wrong folder, which can lead to autoloading issues. After learning this structure, you'll be able to navigate any Rails project quickly and know where to add new features.",
                            "resources": [
                                {
                                    "title": "Structure",
                                    "url": "https://guides.rubyonrails.org/getting_started.html#creating-the-blog-application",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Active Record",
                    "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Create Database Schemas with Migrations", "Validate Data with Active Record", "Model Relationships with Associations", "Write Efficient Queries with Scopes"],
                    "whatToSearch": "rails active record migrations validations associations scopes",
                    "preparationIntro": {
                        "intro": "Active Record is Rails' ORM: it maps Ruby classes to database tables. You use migrations to change the schema, validations to enforce rules, and associations (has_many, belongs_to) to model relationships.",
                        "points": [
                            "Migrations: change schema with rails g migration; run rails db:migrate.",
                            "Validations: validate presence, uniqueness, format, etc., before save.",
                            "Associations: has_many, belongs_to, has_one, has_many :through."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Generate models and run migrations",
                            "description": "In a Rails app, generate a User model: `rails g model User name:string email:string`. This creates a migration and a model file. Run `rails db:migrate`. Open `db/schema.rb` to see the table definition. Then generate a Post model: `rails g model Post title:string body:text user:references`. Run the migration. Now you have two tables with a foreign key relation. This step teaches you how to define the database schema using Ruby code.",
                            "whatToSearch": "rails generate model migration references",
                            "resources": [
                                {
                                    "title": "Migrations",
                                    "url": "https://guides.rubyonrails.org/active_record_migrations.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Add validations and test them in the console",
                            "description": "Open `app/models/user.rb`. Add `validates :name, presence: true` and `validates :email, uniqueness: true`. Open the Rails console with `rails console`. Try creating a user without a name: `User.new(email: \"test@example.com\").save`. It should return `false`. Check errors with `user.errors.full_messages`. Then create a valid user and try to create another with the same email. You'll see the uniqueness validation in action. This step shows how to protect data integrity.",
                            "whatToSearch": "rails validations presence uniqueness errors",
                            "resources": [
                                {
                                    "title": "Validations",
                                    "url": "https://guides.rubyonrails.org/active_record_validations.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Define associations and use them in queries",
                            "description": "In `app/models/user.rb`, add `has_many :posts`. In `app/models/post.rb`, add `belongs_to :user`. In the console, create a user and then create a post associated with that user: `user = User.create(name: \"Alice\", email: \"alice@example.com\"); user.posts.create(title: \"Hello\", body: \"World\")`. Then query: `user.posts` returns all posts for that user, and `Post.first.user` returns the associated user. This step demonstrates how associations add convenient methods.",
                            "whatToSearch": "rails has_many belongs_to association example",
                            "resources": [
                                {
                                    "title": "Associations",
                                    "url": "https://guides.rubyonrails.org/association_basics.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Write scopes and optimize queries with includes",
                            "description": "In `app/models/post.rb`, add a scope: `scope :recent, -> { order(created_at: :desc).limit(5) }`. In the console, call `Post.recent` to see the result. Then demonstrate N+1 queries: `User.all.each { |user| user.posts.each { |post| puts post.title } }` will trigger many queries. To fix, use `includes`: `User.includes(:posts).each { ... }` loads all posts in one go. This step teaches you how to write reusable query fragments and avoid performance pitfalls.",
                            "whatToSearch": "rails scopes includes n+1 query example",
                            "resources": [
                                {
                                    "title": "Querying",
                                    "url": "https://guides.rubyonrails.org/active_record_querying.html",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Active Record",
                            "url": "https://guides.rubyonrails.org/active_record_basics.html",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Migrations",
                            "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Write Database Migrations", "Use change Method", "Rollback and Reapply Migrations"],
                            "whatToSearch": "rails migration add column change table example",
                            "description": "Migrations are Ruby classes that evolve your database schema over time. You generate them with `rails generate migration`, and they live in `db/migrate/`. Each migration has a `change` method (or `up`/`down`) that describes the schema change. For example, `add_column :users, :age, :integer`. Running `rails db:migrate` applies pending migrations; `rails db:rollback` reverts the last one. Migrations are version‑controlled, so your entire team and production can apply the same schema changes in order. A key principle: never edit `db/schema.rb` manually – it's generated from migrations. A common pitfall is writing irreversible migrations; use `change` methods that are reversible, or define `up` and `down` explicitly. After mastering migrations, you'll be able to safely change your database schema without losing data.",
                            "resources": [
                                {
                                    "title": "Migrations",
                                    "url": "https://guides.rubyonrails.org/active_record_migrations.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Validations",
                            "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Validate Data with Active Record", "Add Custom Validation Logic", "Handle Validation Errors"],
                            "whatToSearch": "rails validation presence uniqueness custom example",
                            "description": "Validations ensure that only valid data is saved to the database. You declare them in your model: `validates :name, presence: true`, `validates :email, uniqueness: true`, `validates :age, numericality: { greater_than: 0 }`. When you call `save`, Rails runs these validations. If any fail, `save` returns `false` and errors are collected in `errors` object. You can add custom validations with `validate :method_name` and define a method that adds errors with `errors.add(:attribute, \"message\")`. Validations are crucial for data integrity and provide user feedback in forms. A common mistake is relying solely on database constraints – validations give you better error messages and can be tested easily. After learning validations, you'll be able to keep your database clean and provide a smooth user experience.",
                            "resources": [
                                {
                                    "title": "Validations",
                                    "url": "https://guides.rubyonrails.org/active_record_validations.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Associations",
                            "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Define One-to-Many and Many-to-Many", "Use has_many :through", "Leverage Association Methods"],
                            "whatToSearch": "rails associations has_many belongs_to has_many through example",
                            "description": "Associations are declarative relationships between models. `belongs_to` sets up a foreign key relationship (the model that holds the foreign key). `has_many` indicates the other side of a one‑to‑many. `has_one` is for one‑to‑one. For many‑to‑many, you can use `has_and_belongs_to_many` (simple) or `has_many :through` (with a join model). For example, `class User; has_many :posts; end` and `class Post; belongs_to :user; end`. This gives you methods like `user.posts` and `post.user`. Associations also support `dependent: :destroy` to cascade deletions. A common pitfall is forgetting to add the foreign key column in a migration. After understanding associations, you'll be able to model complex business relationships and navigate them effortlessly.",
                            "resources": [
                                {
                                    "title": "Associations",
                                    "url": "https://guides.rubyonrails.org/association_basics.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Scopes & querying",
                            "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Write Reusable Scopes", "Optimize Queries with includes", "Avoid N+1 Queries"],
                            "whatToSearch": "rails active record scopes includes n+1 query",
                            "description": "Scopes are predefined query fragments you can chain. Define them with `scope :active, -> { where(active: true) }`. You can also write class methods that return an `ActiveRecord::Relation`. Scopes are composable: `User.active.order(:name)`. When you need to load associated records, use `includes` or `eager_load` to prevent N+1 queries. For example, `Post.includes(:user).each { |post| puts post.user.name }` loads all users in one query. The `bullet` gem can help detect N+1 issues. Other common query methods: `where`, `order`, `limit`, `offset`, `pluck` (extract a single column), and `find_each` for batched iteration. A pitfall is loading large datasets into memory; use `find_each` or `in_batches` instead. After mastering scopes and querying, you'll write efficient, expressive database queries that scale.",
                            "resources": [
                                {
                                    "title": "Querying",
                                    "url": "https://guides.rubyonrails.org/active_record_querying.html",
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
            "title": "Controllers, Views & Testing",
            "description": "Handling requests, rendering views, and testing with RSpec",
            "topics": [
                {
                    "title": "Action Controller",
                    "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Define RESTful Routes with resources", "Implement CRUD Controller Actions", "Whitelist Parameters with Strong Params"],
                    "whatToSearch": "rails resources routes strong parameters crud example",
                    "preparationIntro": {
                        "intro": "Controllers handle HTTP requests: they read params, call models, and render views or redirect. Routes in config/routes.rb map URLs to controller actions. Strong Parameters protect mass assignment.",
                        "points": [
                            "Routes: get/post resources; member and collection routes.",
                            "Controller actions: index, show, new, create, edit, update, destroy.",
                            "Strong params: params.require(:model).permit(:attr1, :attr2)."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Generate RESTful routes using resources",
                            "description": "In a Rails application, open `config/routes.rb`. Add a line: `resources :posts`. Save the file. In the terminal, run `rails routes`. You'll see seven standard routes: `index`, `show`, `new`, `create`, `edit`, `update`, `destroy`, along with their URL patterns and helper names. Now add a custom member route: `resources :posts do; member do; get 'preview'; end; end`. Run `rails routes` again to see the new `preview_post` route. Finally, try a collection route: `resources :posts do; collection do; get 'search'; end; end`. This step teaches you how to map HTTP requests to controller actions using Rails' expressive routing DSL. After this, you'll be able to design clean, RESTful interfaces for your application.",
                            "whatToSearch": "rails resources routes member collection",
                            "resources": [
                                {
                                    "title": "Routing",
                                    "url": "https://guides.rubyonrails.org/routing.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Implement CRUD actions with strong parameters",
                            "description": "Generate a PostsController: `rails generate controller Posts`. Open `app/controllers/posts_controller.rb`. Define the seven RESTful actions: `index`, `show`, `new`, `create`, `edit`, `update`, `destroy`. In `create` and `update`, use strong parameters: `params.require(:post).permit(:title, :body)`. For example, `def create; @post = Post.new(post_params); if @post.save; redirect_to @post; else; render :new; end; end`. Add a private `post_params` method. Test the controller by running the Rails server and manually creating a post via the form (you'll need a `new.html.erb` view). Observe that only permitted parameters are allowed. This step shows how to safely handle user input and implement the standard CRUD workflow. After this, you'll be able to build feature‑complete controllers that protect against mass‑assignment vulnerabilities.",
                            "whatToSearch": "rails strong parameters crud example",
                            "resources": [
                                {
                                    "title": "Strong Params",
                                    "url": "https://guides.rubyonrails.org/action_controller_overview.html#strong-parameters",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Controllers",
                            "url": "https://guides.rubyonrails.org/action_controller_overview.html",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Routing",
                            "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Write RESTful Routes with resources", "Add Custom Member and Collection Routes", "Inspect Routes with rails routes"],
                            "whatToSearch": "rails routing resources nested member collection",
                            "description": "Routing is the bridge between a URL and a controller action. In `config/routes.rb`, you define how incoming requests are matched. The `resources` method is a powerful shortcut that generates the seven RESTful routes (`index`, `show`, `new`, `create`, `edit`, `update`, `destroy`) for a given resource. For example, `resources :posts` creates routes like `GET /posts` (index), `GET /posts/:id` (show), `POST /posts` (create), etc. You can also nest resources: `resources :users do; resources :posts; end` to express `users/1/posts`. To add custom actions, use `member` (requires an ID) or `collection` (doesn't require an ID) blocks. Always run `rails routes` to see the full mapping and the helper methods like `posts_path`, `edit_post_path(id)`. A common pitfall is forgetting to define both `new` and `create` for forms – they are separate actions. After mastering routing, you'll be able to design a clean, predictable URL structure that follows REST conventions, making your API or web application intuitive.",
                            "resources": [
                                {
                                    "title": "Routing",
                                    "url": "https://guides.rubyonrails.org/routing.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Parameters",
                            "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Use Strong Parameters for Mass Assignment", "Permit Only Allowed Attributes", "Protect Against Parameter Spoofing"],
                            "whatToSearch": "rails strong parameters require permit example",
                            "description": "Strong Parameters is a security feature that prevents mass‑assignment vulnerabilities. In a controller, you never directly pass `params[:post]` to `Post.new` or `Post.update`. Instead, you use `params.require(:post).permit(:title, :body)` to specify exactly which attributes are allowed. The `require` method ensures that the `:post` key exists, and `permit` whitelists the allowed attributes. If a malicious user adds extra parameters (like `admin=true`) to a form, they will be ignored because they're not permitted. You typically define a private `post_params` method and reuse it in `create` and `update`. In Rails forms, the `form_with` helper automatically nests parameters under the model name. A common mistake is forgetting to call `require` when the parameter key is missing, leading to an error. Another pitfall is permitting all attributes with `permit!` – avoid this unless absolutely necessary. After learning strong parameters, you'll build secure controllers that only accept the data you intend.",
                            "resources": [
                                {
                                    "title": "Strong Params",
                                    "url": "https://guides.rubyonrails.org/action_controller_overview.html#strong-parameters",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Action View",
                    "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Write ERB Templates", "Reuse Views with Partials", "Keep Logic in Helpers"],
                    "whatToSearch": "rails erb partials helpers tutorial",
                    "preparationIntro": {
                        "intro": "Views are templates (usually ERB) that render HTML. Partials let you reuse fragments; helpers keep view logic out of templates. Layouts wrap every page.",
                        "points": [
                            "ERB: <%= %> for output, <% %> for logic; avoid heavy logic in views.",
                            "Partials: render \"partial_name\" or render @collection.",
                            "Helpers: define in app/helpers; use for formatting and simple logic."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Write an ERB template with embedded Ruby",
                            "description": "Assume you have a PostsController with an `index` action that sets `@posts = Post.all`. Create a view `app/views/posts/index.html.erb`. Inside, write a loop: `<% @posts.each do |post| %>` followed by `<%= post.title %>` and `<%= post.body %>`, then close the loop. Also add a conditional: `<% if @posts.empty? %>` with a message. Run the server and visit `/posts`. The HTML output will show all posts. Notice that `<%= %>` outputs the result, while `<% %>` runs Ruby without output. This step teaches you to mix Ruby logic with HTML in a way that remains readable. After this, you'll be able to build dynamic views that display data from your controllers.",
                            "whatToSearch": "rails erb template example each",
                            "resources": [
                                {
                                    "title": "ERB",
                                    "url": "https://www.rubyguides.com/2019/07/ruby-erb-template/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Extract reusable view fragments into partials",
                            "description": "In your `app/views/posts/` directory, create a file `_form.html.erb`. Move the form code (e.g., from `new.html.erb` and `edit.html.erb`) into this partial. In both views, replace the form with `<%= render \"form\", post: @post %>`. Now create another partial `_post.html.erb` that displays a single post. In `index.html.erb`, change the loop to `<%= render @posts %>` – Rails will automatically render `_post.html.erb` for each post, passing the post as a local variable. This step shows how partials keep your views DRY and make them easier to maintain. After this, you'll be able to build complex views by composing small, reusable pieces.",
                            "whatToSearch": "rails partial render collection",
                            "resources": [
                                {
                                    "title": "Partials",
                                    "url": "https://guides.rubyonrails.org/layouts_and_rendering.html#using-partials",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Move formatting logic into view helpers",
                            "description": "Open `app/helpers/application_helper.rb`. Define a method `format_date(date)` that returns `date.strftime(\"%B %d, %Y\")` if `date` is present, else `\"N/A\"`. In any view, call `<%= format_date(@post.created_at) %>`. Also explore built‑in helpers: `<%= link_to \"Edit\", edit_post_path(@post) %>` and `<%= form_with model: @post do |f| %>`. This step keeps your views clean by encapsulating display logic in helpers, which are easy to test and reuse. After this, you'll be able to maintain a clear separation between presentation and business logic.",
                            "whatToSearch": "rails view helper method example",
                            "resources": [
                                {
                                    "title": "Helpers",
                                    "url": "https://guides.rubyonrails.org/action_view_helpers.html",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Views",
                            "url": "https://guides.rubyonrails.org/action_view_overview.html",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "ERB",
                            "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Embed Ruby in HTML with ERB", "Use <%= %> and <% %>", "Avoid Logic Overload in Templates"],
                            "whatToSearch": "rails erb embedded ruby syntax",
                            "description": "ERB (Embedded Ruby) is the default templating language in Rails. It allows you to embed Ruby code inside HTML using two types of tags: `<%= %>` evaluates the Ruby expression and outputs the result, while `<% %>` evaluates the code but doesn't output anything. Use `<%= %>` for displaying values (like `@post.title`) and `<% %>` for control flow (loops, conditionals). For example: `<% if user_signed_in? %><%= link_to \"Log out\", logout_path %><% end %>`. ERB also automatically escapes HTML to prevent XSS attacks; if you need to output raw HTML, use `<%= raw @post.content %>` or `sanitize`. A common mistake is to put complex business logic inside views – instead, move that logic to helpers, models, or presenters. After learning ERB, you'll be able to build dynamic HTML pages that are both safe and maintainable.",
                            "resources": [
                                {
                                    "title": "ERB",
                                    "url": "https://www.rubyguides.com/2019/07/ruby-erb-template/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Partials",
                            "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Create Reusable Partial Templates", "Render Collections with Partials", "Pass Local Variables"],
                            "whatToSearch": "rails partials render locals collection",
                            "description": "Partials are view fragments that you can reuse across multiple views. They are stored in files with an underscore prefix, like `_form.html.erb`. To render a partial, use `<%= render \"form\" %>`, and Rails will look for `_form.html.erb` in the same directory. You can pass local variables: `<%= render \"form\", post: @post %>`. Partials are especially useful for forms, list items, and reusable components. When you have a collection, you can render it with `<%= render @posts %>`, and Rails will automatically use the `_post.html.erb` partial for each element, passing the item as a local variable named `post`. Layouts are a special kind of partial that wraps the entire page (e.g., `application.html.erb`). Partials keep your views DRY and make them easier to refactor. A common pitfall is forgetting the underscore in the filename or not passing required locals. After mastering partials, you'll be able to build modular views that are a joy to maintain.",
                            "resources": [
                                {
                                    "title": "Partials",
                                    "url": "https://guides.rubyonrails.org/layouts_and_rendering.html#using-partials",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Helpers",
                            "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Create View Helpers", "Use Built‑in Helpers like link_to", "Encapsulate Formatting Logic"],
                            "whatToSearch": "rails view helper methods built-in",
                            "description": "Helpers are Ruby methods designed to be used in views to keep templates clean. You define them in `app/helpers` (e.g., `application_helper.rb`, `posts_helper.rb`). For example, `def formatted_date(date); date.strftime(\"%B %d, %Y\") if date; end` lets you write `<%= formatted_date(@post.created_at) %>` in a view. Rails also provides many built‑in helpers: `link_to` creates hyperlinks, `form_with` builds forms, `image_tag` generates `<img>` tags, and `time_ago_in_words` displays human‑readable timestamps. Helpers can also be used to conditionally show content based on user roles or other state. A common mistake is putting too much logic in helpers that belongs in models (like calculations) – keep helpers focused on presentation. After this, you'll be able to write expressive, concise views that are easy to test and maintain.",
                            "resources": [
                                {
                                    "title": "Helpers",
                                    "url": "https://guides.rubyonrails.org/action_view_helpers.html",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "RSpec Basics",
                    "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Write Unit Tests with describe and it", "Use Built‑in Matchers", "Write Request Specs for Full‑Stack Testing"],
                    "whatToSearch": "rspec rails tutorial describe it matchers request spec",
                    "preparationIntro": {
                        "intro": "RSpec is the standard testing framework for Ruby and Rails. You write describe/it blocks and use expect().to matchers. Run specs with bundle exec rspec.",
                        "points": [
                            "describe/it: group examples; it \"does something\" with expect.",
                            "Matchers: eq, be, include, have_attributes; be true/false/nil.",
                            "Model and request specs: test models and controller behavior."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Write a simple RSpec example to understand the syntax",
                            "description": "Create a new Rails project with `--minimal` or just a Ruby project. Add the `rspec` gem to the `Gemfile` and run `bundle install`. Run `rails generate rspec:install` (if using Rails) or create `spec/spec_helper.rb` manually. Create a file `spec/calculator_spec.rb`. Write: `RSpec.describe \"Calculator\" do; it \"adds two numbers\" do; expect(1 + 1).to eq(2); end; end`. Run `bundle exec rspec` – you should see one example passing. Now add a failing test: `it \"multiplies numbers\" do; expect(2 * 3).to eq(7); end`. Run again and observe the failure message. This step introduces the core RSpec flow: describe, it, and expect. After this, you'll be able to write basic unit tests.",
                            "whatToSearch": "rspec describe it expect example",
                            "resources": [
                                {
                                    "title": "Specs",
                                    "url": "https://relishapp.com/rspec/rspec-core/docs",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Test a model with validations and associations",
                            "description": "Assume you have a `User` model with validations `presence: true` on `name` and `uniqueness: true` on `email`. Create `spec/models/user_spec.rb`. Write: `RSpec.describe User, type: :model do; it \"is valid with valid attributes\" do; user = User.new(name: \"Alice\", email: \"alice@example.com\"); expect(user).to be_valid; end; it \"is invalid without a name\" do; user = User.new(email: \"alice@example.com\"); expect(user).to_not be_valid; expect(user.errors[:name]).to include(\"can't be blank\"); end; end`. Also test uniqueness by creating a user first and then trying to save another with the same email. Use `FactoryBot` to create test data. This step shows how to test model behaviour and error messages. After this, you'll be able to ensure your models behave correctly.",
                            "whatToSearch": "rspec model spec validation example",
                            "resources": [
                                {
                                    "title": "RSpec",
                                    "url": "https://rspec.info/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Write request specs to test controller actions",
                            "description": "Add `spec/requests/posts_spec.rb`. Write: `RSpec.describe \"Posts\", type: :request do; describe \"GET /posts\" do; it \"returns a successful response\" do; get posts_path; expect(response).to have_http_status(:ok); end; end; end`. For a `create` action, write: `it \"creates a post\" do; expect { post posts_path, params: { post: { title: \"New Post\", body: \"Content\" } } }.to change(Post, :count).by(1); expect(response).to redirect_to(Post.last); end`. Use `get`, `post`, `put`, `delete` methods. Add authentication if needed (e.g., sign in with Devise). This step teaches you to write end‑to‑end tests that exercise the entire stack. After this, you'll be able to verify that your routes, controllers, and views work together as expected.",
                            "whatToSearch": "rspec rails request spec example",
                            "resources": [
                                {
                                    "title": "Request specs",
                                    "url": "https://relishapp.com/rspec/rspec-rails/docs/request-specs/request-spec",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Experiment with common matchers",
                            "description": "In a test file, practice using different matchers: `expect([1,2,3]).to include(2)`, `expect({ a: 1 }).to have_key(:a)`, `expect(5).to be > 3`, `expect(nil).to be_nil`, `expect(user).to have_attributes(name: \"Alice\")`. Also test for changes: `expect { create(:post) }.to change(Post, :count).by(1)`. For exceptions: `expect { raise \"error\" }.to raise_error(StandardError)`. Use `not_to` for negation. This step familiarises you with the most useful matchers. After this, you'll be able to write expressive expectations that clearly communicate the intended behaviour.",
                            "whatToSearch": "rspec matchers eq include change raise_error",
                            "resources": [
                                {
                                    "title": "Matchers",
                                    "url": "https://relishapp.com/rspec/rspec-expectations/docs/built-in-matchers",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "RSpec",
                            "url": "https://rspec.info/",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Writing Specs",
                            "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Organise Tests with describe and context", "Write Focused Examples with it", "Use before/let for Setup"],
                            "whatToSearch": "rspec describe context before let example",
                            "description": "RSpec uses a domain‑specific language to describe behaviour. You start with `describe` to group examples (often a class or feature), and inside you use `context` for different scenarios (e.g., \"when user is admin\"). Each example is defined with `it` (or `specify`). For example: `RSpec.describe User, type: :model do; context \"with valid attributes\" do; it \"is valid\" do; ...; end; end; end`. To set up test data, use `let` to define lazy‑loaded variables: `let(:user) { create(:user) }`. Use `before` blocks for setup that runs before each example. Good specs are isolated, readable, and serve as documentation. A common mistake is writing too many `it` blocks with complex setup; instead, use `context` to group related examples. After learning this structure, you'll be able to write maintainable test suites that clearly communicate the expected behaviour of your code.",
                            "resources": [
                                {
                                    "title": "Specs",
                                    "url": "https://relishapp.com/rspec/rspec-core/docs",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Matchers",
                            "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Use Equality Matchers like eq and eql", "Test Collections with include and match", "Assert Changes with change"],
                            "whatToSearch": "rspec matchers eq include change have_attributes",
                            "description": "Matchers are the building blocks of RSpec expectations. The most common is `eq` for value equality: `expect(1 + 1).to eq(2)`. For exact object identity, use `be` (e.g., `expect(actual).to be(expected)`). To test inclusion: `expect(array).to include(3)`. For collections of objects, `match_array` compares regardless of order. To verify that a block changes something, use `change`: `expect { create(:user) }.to change(User, :count).by(1)`. For attribute checks: `expect(user).to have_attributes(name: \"Alice\", email: \"alice@example.com\")`. For errors: `expect { ... }.to raise_error(SomeError)`. You can compose matchers with `and` and `or`. A pitfall is using `==` inside an `expect` block – use `eq` instead. After mastering matchers, you'll be able to write precise, readable expectations that give clear failure messages.",
                            "resources": [
                                {
                                    "title": "Matchers",
                                    "url": "https://relishapp.com/rspec/rspec-expectations/docs/built-in-matchers",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Request / integration specs",
                            "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Write Request Specs for Full‑Stack Testing", "Simulate HTTP Requests", "Assert Response Status and Content"],
                            "whatToSearch": "rspec rails request spec get post json",
                            "description": "Request specs (formerly integration specs) test your application from the perspective of an HTTP client. They live in `spec/requests/` and are marked with `type: :request`. Inside, you use methods like `get`, `post`, `put`, `patch`, `delete` to simulate requests. For example: `get posts_path` followed by `expect(response).to have_http_status(:ok)`. You can pass parameters: `post posts_path, params: { post: { title: \"New\" } }`. For JSON APIs, you can set headers: `post api_posts_path, params: json_data, headers: { \"ACCEPT\" => \"application/json\" }` and then parse `response.body`. Request specs test the entire stack – routing, controller, and view – but they are faster than full‑browser tests. They are essential for ensuring critical user flows work correctly. A common mistake is over‑mocking; instead, use real models and let the database be your source of truth. After writing request specs, you'll be confident that your application's endpoints behave as expected.",
                            "resources": [
                                {
                                    "title": "Request specs",
                                    "url": "https://relishapp.com/rspec/rspec-rails/docs/request-specs/request-spec",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Factories",
                    "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Define Factories with FactoryBot", "Use build, create, and build_stubbed", "Handle Associations and Traits"],
                    "whatToSearch": "factorybot rails tutorial create build traits",
                    "preparationIntro": {
                        "intro": "Factories (FactoryBot) create test data instead of fixtures. You define a factory per model with default attributes; in specs you call create(:user) or build(:post). Associations and traits keep data flexible.",
                        "points": [
                            "Define factories in spec/factories for each model.",
                            "create vs build: create persists to DB, build does not.",
                            "Associations: factory :post with association :user; or build_stubbed."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Define a basic factory and use it in a test",
                            "description": "Add FactoryBot to your Gemfile (`gem 'factory_bot_rails'`) and run `bundle install`. Run `rails generate factory_bot:model User`. This creates `spec/factories/users.rb`. Open it and define: `FactoryBot.define do; factory :user do; name { \"Jane Doe\" }; email { \"jane@example.com\" }; end; end`. In your spec, you can now write `user = create(:user)` to persist a user, or `user = build(:user)` to get an unsaved instance. Write a test that uses `create(:user)` and verify it exists in the database. This step shows how to quickly generate test data without manually filling out attributes. After this, you'll be able to create clean, maintainable test data.",
                            "whatToSearch": "factorybot define factory example",
                            "resources": [
                                {
                                    "title": "Getting Started",
                                    "url": "https://github.com/thoughtbot/factory_bot/blob/master/GETTING_STARTED.md",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Use build, create, and build_stubbed with associations",
                            "description": "Extend your factories: add a `Post` factory with an association to `user`. In `spec/factories/posts.rb`: `factory :post do; title { \"Sample Post\" }; body { \"Content\" }; user; end`. Now in a spec, you can write `post = create(:post)` and it automatically creates an associated user. Explore different strategies: `build(:post)` (doesn't save), `create(:post)` (saves everything), `build_stubbed(:post)` (creates an in‑memory object with an `id` but no DB call). Use `build_stubbed` when you don't need persistence, speeding up tests. This step teaches you to manage complex object graphs. After this, you'll be able to set up test data with minimal code and avoid the N+1 creation problem.",
                            "whatToSearch": "factorybot build create build_stubbed association",
                            "resources": [
                                {
                                    "title": "FactoryBot",
                                    "url": "https://github.com/thoughtbot/factory_bot",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "FactoryBot",
                            "url": "https://github.com/thoughtbot/factory_bot",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "FactoryBot",
                            "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Create Factories for Test Data", "Use Traits for Variations", "Build Efficient Test Objects"],
                            "whatToSearch": "factorybot rails traits sequences",
                            "description": "FactoryBot (formerly Factory Girl) is the preferred way to create test data in Rails. You define factories in `spec/factories/` – for example, `factory :user do; name { \"John\" }; email { \"john@example.com\" }; end`. In your specs, you call `create(:user)` to persist a record, `build(:user)` to get an unsaved instance, or `build_stubbed(:user)` to get a fake record with an `id` but no database hit. For unique attributes, use sequences: `sequence(:email) { |n| \"user#{n}@example.com\" }`. To handle variations, use traits: `trait :admin do; admin { true }; end`. Then create an admin with `create(:user, :admin)`. Associations are automatically handled if you define them in the factory. FactoryBot dramatically reduces test setup code and makes it easy to change attribute defaults. A common mistake is overusing `create` where `build_stubbed` would suffice, slowing down tests. After mastering FactoryBot, you'll be able to write fast, focused tests with minimal boilerplate.",
                            "resources": [
                                {
                                    "title": "Getting Started",
                                    "url": "https://github.com/thoughtbot/factory_bot/blob/master/GETTING_STARTED.md",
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
            "title": "Modern Rails & Background Jobs",
            "description": "Hotwire, Stimulus, Active Job, and Redis",
            "topics": [
                {
                    "title": "Hotwire",
                    "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Implement Fast Navigation with Turbo Drive", "Create Dynamic Page Updates with Turbo Frames", "Push Real‑time Changes with Turbo Streams"],
                    "whatToSearch": "rails 7 hotwire turbo drive frames streams tutorial",
                    "preparationIntro": {
                        "intro": "Hotwire (HTML Over The Wire) delivers dynamic behavior with minimal JavaScript. Turbo Drive speeds up navigation; Turbo Frames replace parts of the page; Turbo Streams push updates (e.g. WebSockets).",
                        "points": [
                            "Turbo Drive: intercepts links and form submissions; fetches HTML and swaps the body.",
                            "Turbo Frames: wrap a region in <turbo-frame>; links/forms inside update only that frame.",
                            "Turbo Streams: server sends stream of DOM updates; use with Action Cable for live updates."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Observe Turbo Drive in action and inspect network requests",
                            "description": "Create a new Rails 7 application (if you haven't already) and run `rails server`. Visit any page, open the browser's developer tools, and go to the Network tab. Click on a link that goes to another page inside your app. You'll notice that instead of a full page reload, the request is made via `fetch` and only the `<body>` is replaced. The URL updates but the page doesn't flash. This is Turbo Drive automatically intercepting clicks. Now try submitting a form – you'll see the same behaviour. If you need to opt out of Turbo Drive for a specific link, add `data-turbo=\"false\"`. This step demonstrates how Turbo Drive gives you single‑page‑app feel with zero JavaScript. After this, you'll understand the basics of Turbo Drive and be able to control its behaviour.",
                            "whatToSearch": "turbo drive rails network tab inspection",
                            "resources": [
                                {
                                    "title": "Turbo Drive",
                                    "url": "https://turbo.hotwired.dev/handbook/drive",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Add a Turbo Frame to update only part of the page",
                            "description": "Assume you have a `PostsController` with an `index` action. In `app/views/posts/index.html.erb`, wrap a list of posts with `<turbo-frame id=\"posts\">`. Inside, put a link to `new_post_path` and also a link to `post_path(post)` for each post. For the `new` action, create a form inside a `new.html.erb` that also wraps the form in a `<turbo-frame id=\"posts\">`. When you click the new link, the form will replace the frame instead of doing a full page reload. After submitting, you can redirect back to the index and the frame will be updated again. This step shows how to create isolated, reusable page components. After this, you'll be able to build interfaces with independent regions that refresh without disturbing the rest of the page.",
                            "whatToSearch": "turbo frame rails example inline editing",
                            "resources": [
                                {
                                    "title": "Turbo Frames",
                                    "url": "https://turbo.hotwired.dev/handbook/frames",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Respond with a Turbo Stream for real‑time updates",
                            "description": "Generate a `Comment` model associated with `Post`. In the `CommentsController#create` action, after saving the comment, respond with `format.turbo_stream`. Create a view `app/views/comments/create.turbo_stream.erb` that contains a Turbo Stream action, e.g., `turbo_stream.append \"comments_#{@post.id}\", partial: \"comments/comment\", locals: { comment: @comment }`. On the client side, the form should have `data-turbo-stream=\"true\"` (or be submitted via `fetch`). When a new comment is submitted, the stream is returned and the new comment is appended to the list without a page refresh. This step introduces you to server‑pushed DOM updates. After this, you'll be able to build collaborative features like chat or live notifications.",
                            "whatToSearch": "rails turbo stream form submission example",
                            "resources": [
                                {
                                    "title": "Turbo Streams",
                                    "url": "https://turbo.hotwired.dev/handbook/streams",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Hotwire",
                            "url": "https://hotwired.dev/",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Turbo Drive",
                            "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Accelerate Page Navigation with Turbo Drive", "Intercept Link Clicks and Form Submissions", "Control Turbo Drive Behavior with Data Attributes"],
                            "whatToSearch": "turbo drive rails how it works disable per link",
                            "description": "Turbo Drive is the core of Hotwire that turns standard HTML navigation into a fast, SPA‑like experience without writing any client‑side code. When you click a link or submit a form, Turbo Drive intercepts the event, fetches the response using `fetch`, and merges the new `<body>` into the current page. It also updates the browser’s URL and preserves the scroll position. This makes navigation feel instantaneous. Turbo Drive also handles caching: it stores a copy of previously visited pages, so going back is instant. You can control it with data attributes: `data-turbo=\"false\"` disables it for a link or form, and `data-turbo-method=\"delete\"` lets you send non‑GET requests. A common pitfall is forgetting that Turbo Drive does not reload JavaScript files; you need to ensure your JavaScript is re‑initialised after page loads (Stimulus handles this automatically). After mastering Turbo Drive, you’ll build applications that feel fast and responsive without the complexity of a frontend framework.",
                            "resources": [
                                {
                                    "title": "Turbo Drive",
                                    "url": "https://turbo.hotwired.dev/handbook/drive",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Turbo Frames",
                            "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Isolate Page Regions with Turbo Frames", "Replace Only Specific Parts on Navigation", "Implement Lazy Loading with src Attribute"],
                            "whatToSearch": "turbo frames partial page update lazy loading",
                            "description": "Turbo Frames let you define independent, lazily‑loaded regions of a page. You wrap a section in `<turbo-frame id=\"unique-id\">`. When a link or form inside that frame is submitted, only the frame’s content is replaced with the response. This is perfect for inline editing, pagination, or filtering without a full page reload. You can also set the `src` attribute on a frame to load content from a URL after the page loads, enabling lazy loading. Frames can be nested, and you can target a frame from anywhere using `data-turbo-frame`. A common use case: a list of posts with a “new post” link that opens a form inside the same frame – the form submission updates the list without leaving the page. A pitfall is forgetting to include the same frame ID in the response HTML, otherwise the frame won’t be replaced. After using Turbo Frames, you’ll reduce the amount of custom JavaScript needed for common UI patterns.",
                            "resources": [
                                {
                                    "title": "Turbo Frames",
                                    "url": "https://turbo.hotwired.dev/handbook/frames",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Turbo Streams",
                            "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Push DOM Updates with Turbo Streams", "Use Stream Actions: append, prepend, replace, remove", "Combine with Action Cable for Real‑time"],
                            "whatToSearch": "turbo streams rails action cable real-time example",
                            "description": "Turbo Streams allow the server to send multiple DOM operations in a single response. A Turbo Stream is an HTML fragment containing `<turbo-stream>` elements with an `action` (append, prepend, replace, update, remove, before, after) and a `target`. For example, `<turbo-stream action=\"append\" target=\"comments\"><template>new comment HTML</template></turbo-stream>`. You can return streams in response to a form submission (using `format.turbo_stream`) or broadcast them over Action Cable for real‑time updates. In a chat app, when a user sends a message, the server can broadcast a `append` stream to all subscribers, adding the message to everyone’s chat window instantly. Streams are lightweight and work with any HTML. A common mistake is forgetting to wrap content in `<template>` tags or not matching the `target` ID correctly. After mastering Turbo Streams, you'll be able to build collaborative, real‑time features with minimal JavaScript.",
                            "resources": [
                                {
                                    "title": "Turbo Streams",
                                    "url": "https://turbo.hotwired.dev/handbook/streams",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Stimulus",
                    "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Attach Behavior with Stimulus Controllers", "Connect JavaScript to HTML with Data Attributes", "Pass Configuration Using Values and Targets"],
                    "whatToSearch": "stimulus js rails tutorial data-controller data-action",
                    "preparationIntro": {
                        "intro": "Stimulus is a small JavaScript framework that connects HTML to behavior via data attributes. You write \"controllers\" that attach to DOM elements; no build step required for simple interactions.",
                        "points": [
                            "Controllers: data-controller=\"name\" connects the element to a Stimulus controller.",
                            "Actions: data-action=\"click->name#method\" invokes controller methods.",
                            "Values: data-name-value=\"x\" passes config into the controller."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Generate and use a Stimulus controller to add interactivity",
                            "description": "Run `rails generate stimulus hello`. This creates `app/javascript/controllers/hello_controller.js`. Open the file and add a method `greet(event) { alert(\"Hello, Stimulus!\"); }`. In any view, add an element with `data-controller=\"hello\"` and a button with `data-action=\"click->hello#greet\"`. For example: `<div data-controller=\"hello\"><button data-action=\"click->hello#greet\">Click me</button></div>`. When you click the button, the alert appears. Now add a `connect()` method that logs to the console; it will run when the controller attaches to the DOM. This step introduces the basic Stimulus pattern: controllers, actions, and lifecycle callbacks. After this, you'll be able to add JavaScript behaviour without writing a single line of manual event listener setup.",
                            "whatToSearch": "stimulus controller connect action example",
                            "resources": [
                                {
                                    "title": "Handbook",
                                    "url": "https://stimulus.hotwired.dev/handbook/introduction",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Use targets and values to interact with DOM elements",
                            "description": "Extend the `hello_controller`. Define `static targets = [\"output\"]` and `static values = { name: String }`. Add a method `greet` that updates the output target with the value: `this.outputTarget.textContent = `Hello, ${this.nameValue}!`;`. In your HTML, add an element with `data-hello-target=\"output\"` and set `data-hello-name-value=\"World\"`. The button's action should still be `click->hello#greet`. Now when you click, the output is updated. You can also change the value dynamically by updating the `data-hello-name-value` attribute via JavaScript. This step demonstrates how Stimulus keeps your JavaScript declarative and configurable. After this, you'll be able to build reusable components that are controlled entirely through HTML attributes.",
                            "whatToSearch": "stimulus targets values example",
                            "resources": [
                                {
                                    "title": "Stimulus",
                                    "url": "https://stimulus.hotwired.dev/",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Stimulus",
                            "url": "https://stimulus.hotwired.dev/",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Controllers",
                            "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Define Stimulus Controllers", "Connect Controllers to DOM Elements", "Use Lifecycle Callbacks"],
                            "whatToSearch": "stimulus controller lifecycle connect disconnect",
                            "description": "A Stimulus controller is a JavaScript class that manages a specific part of the DOM. You declare it with `data-controller` on an element, and the controller instance is created for that element. The controller can have methods that respond to events, and lifecycle callbacks: `connect()` runs when the controller attaches, and `disconnect()` runs when it’s removed. You typically define methods like `open`, `close`, `toggle`, and attach them to events using `data-action`. For example, a controller for a dropdown might have `toggle()` and `close()` methods. Controllers are scoped to their element and its descendants, so you can have multiple independent instances of the same controller on the same page. A common pitfall is forgetting that the controller's context (`this`) refers to the controller instance, not the DOM element; to access the element, use `this.element`. After mastering controllers, you'll be able to add behaviour to your HTML in a structured, maintainable way, avoiding the spaghetti code of manual jQuery event handlers.",
                            "resources": [
                                {
                                    "title": "Handbook",
                                    "url": "https://stimulus.hotwired.dev/handbook/introduction",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Targets",
                            "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Reference DOM Elements with Targets", "Access Elements via this.nameTarget", "Manage Multiple Elements with this.nameTargets"],
                            "whatToSearch": "stimulus targets array property",
                            "description": "Targets give you a way to reference important elements inside a controller's scope without using `querySelector`. In the controller, you declare `static targets = [\"output\"]`, and in the HTML you add `data-<controller>-target=\"output\"`. In the controller, you can then use `this.outputTarget` to get the single element, or `this.outputTargets` for a collection. If you need to access elements that are added dynamically, targets automatically update. Targets are especially useful for form inputs, containers for dynamic content, and areas where you want to read or write values. For instance, a character counter controller might have `targets = [\"input\", \"counter\"]` and update the counter whenever the input changes. A common mistake is forgetting to include the target in the `static targets` array, which will cause `this.inputTarget` to be undefined. After learning targets, you'll be able to interact with specific parts of the DOM reliably, without hard‑coding CSS selectors.",
                            "resources": [
                                {
                                    "title": "Targets",
                                    "url": "https://stimulus.hotwired.dev/reference/targets",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Values",
                            "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Pass Configuration with Values", "Define Typed Values", "Observe Value Changes"],
                            "whatToSearch": "stimulus values data-attribute typed",
                            "description": "Values let you pass configuration from the server‑rendered HTML into a Stimulus controller. You declare `static values = { name: String, age: Number, active: Boolean }`. Then you can set the value in HTML with `data-controller-name-name-value=\"World\"`. Inside the controller, you access them as `this.nameValue`, `this.ageValue`, etc. Values are reactive: if you change the attribute (e.g., with JavaScript), Stimulus automatically updates the controller’s property and triggers a `nameValueChanged()` method if defined. This is perfect for making components configurable without writing additional JavaScript setup. For example, a counter controller can take a `startValue` and increment it. Values also help keep the controller’s behaviour declarative, making it easier to reuse. A common pitfall is using the wrong data attribute format – the controller name is hyphenated, and the value name is camel‑cased in the attribute. After mastering values, you'll be able to build flexible components that are configured right in your ERB templates.",
                            "resources": [
                                {
                                    "title": "Values",
                                    "url": "https://stimulus.hotwired.dev/reference/values",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Active Job",
                    "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Create Background Jobs with Active Job", "Enqueue Jobs with perform_later", "Use Sidekiq for Production Queues"],
                    "whatToSearch": "rails active job sidekiq tutorial perform_later",
                    "preparationIntro": {
                        "intro": "Active Job is Rails' interface for background jobs. You define job classes with a perform method and enqueue them. Sidekiq (Redis-backed) is the most popular backend for production.",
                        "points": [
                            "Create a job: rails g job SomeJob; implement perform(args).",
                            "Enqueue: SomeJob.perform_later(arg1, arg2); or set(wait: 1.hour).",
                            "Sidekiq: add gem, configure Redis; run bundle exec sidekiq."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Generate and enqueue a job with the async adapter",
                            "description": "Run `rails generate job WelcomeEmail`. Open `app/jobs/welcome_email_job.rb` and implement `perform(user_id)`. Inside, find the user and send an email (or just log a message). In a controller, enqueue the job: `WelcomeEmailJob.perform_later(user.id)`. By default, Rails uses the `async` adapter, which runs jobs in a thread pool. Start the server and trigger the job – you'll see the output in the log. This step shows how to offload work from the request cycle. After this, you'll be able to move slow operations (like email sending or API calls) to the background.",
                            "whatToSearch": "rails active job perform_later async adapter",
                            "resources": [
                                {
                                    "title": "Jobs",
                                    "url": "https://guides.rubyonrails.org/active_job_basics.html#creating-a-job",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Install and configure Sidekiq for production‑ready queueing",
                            "description": "Add `gem 'sidekiq'` and `gem 'redis'` to your `Gemfile`. Run `bundle install`. In `config/application.rb` or `config/environments/production.rb`, set `config.active_job.queue_adapter = :sidekiq`. Start Redis (e.g., `redis-server`). Then run `bundle exec sidekiq` in a separate terminal. In your application, enqueue a job as before. You'll see Sidekiq picking up the job and processing it. Check the Sidekiq web UI by adding `require 'sidekiq/web'` to routes and mounting it (for development). This step introduces you to a robust background processing setup. After this, you'll be able to handle thousands of jobs with retries, scheduled jobs, and monitoring.",
                            "whatToSearch": "rails sidekiq setup redis tutorial",
                            "resources": [
                                {
                                    "title": "Sidekiq",
                                    "url": "https://github.com/mperham/sidekiq",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Active Job",
                            "url": "https://guides.rubyonrails.org/active_job_basics.html",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Sidekiq",
                            "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Configure Sidekiq as Active Job Backend", "Handle Job Retries and Dead Jobs", "Schedule Jobs with perform_in"],
                            "whatToSearch": "sidekiq rails configuration retry schedule",
                            "description": "Sidekiq is the most popular job processor for Rails. It uses Redis as a queue store and runs jobs in separate threads, making it very efficient. To use it, set `config.active_job.queue_adapter = :sidekiq`. Sidekiq automatically handles retries: if a job fails, it retries with exponential backoff. Failed jobs eventually go to a \"dead\" set where you can inspect and retry them manually. You can schedule jobs with `perform_in(1.hour)` or `perform_at(time)`. Sidekiq also supports multiple queues with priorities; you can set `queue_as :mailers` in your job and run Sidekiq with `sidekiq -q mailers -q default`. A common pitfall is forgetting to run the Sidekiq process in production – it must be a separate process managed by systemd or a process manager. Also, because Sidekiq is multi‑threaded, your jobs must be thread‑safe. After mastering Sidekiq, you’ll be able to build resilient, high‑throughput background processing for tasks like emails, image processing, and third‑party integrations.",
                            "resources": [
                                {
                                    "title": "Sidekiq",
                                    "url": "https://github.com/mperham/sidekiq",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Creating Jobs",
                            "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Define Job Classes with perform", "Enqueue with perform_later and set", "Make Jobs Idempotent"],
                            "whatToSearch": "rails active job global id idempotent",
                            "description": "A job is a Ruby class that inherits from `ApplicationJob` (or `ActiveJob::Base`). It has a `perform` method that does the work. You enqueue a job with `MyJob.perform_later(args)`. You can also use `set` to change the queue or schedule: `MyJob.set(wait: 5.minutes, queue: :low).perform_later`. Arguments must be serializable (simple types, Global IDs, or custom serializers). For model arguments, use `GlobalID` by passing the model itself: `WelcomeEmailJob.perform_later(user)`. This serializes the record and reloads it when the job runs. Keep your jobs idempotent: they should be safe to run multiple times. Use retry logic carefully. A common mistake is loading too much data in memory; use `find_each` for batch processing. Rails 7 introduced Solid Queue, a database‑backed adapter for when you don't want to manage Redis. After learning to create jobs, you'll be able to move time‑consuming tasks out of the request cycle, making your app more responsive.",
                            "resources": [
                                {
                                    "title": "Jobs",
                                    "url": "https://guides.rubyonrails.org/active_job_basics.html#creating-a-job",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Redis",
                    "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Configure Redis as Rails Cache Store", "Implement Fragment Caching", "Use Redis for Session Storage"],
                    "whatToSearch": "rails redis cache store fragment caching session",
                    "preparationIntro": {
                        "intro": "Redis is an in-memory store used by Rails for caching, sessions, and job queues (Sidekiq). Rails has built-in cache stores that use Redis for fragment and low-level caching.",
                        "points": [
                            "Add redis gem; configure config.cache_store = :redis_cache_store.",
                            "Rails.cache.read/write/delete; fragment caching in views.",
                            "Cache expiration and cache keys for invalidation."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Configure Redis as the cache store and use Rails.cache",
                            "description": "Add `gem 'redis'` to your `Gemfile` and run `bundle install`. In `config/environments/development.rb`, set `config.cache_store = :redis_cache_store, { url: ENV['REDIS_URL'] || 'redis://localhost:6379/0' }`. Start Redis (e.g., `redis-server`). Open the Rails console and write `Rails.cache.write('greeting', 'Hello, Redis!')`. Then read it: `Rails.cache.read('greeting')`. You'll see the value. Use `Rails.cache.fetch('expensive_data') { some_expensive_calculation }` to memoize results. This step teaches you to use Redis as a shared cache across processes. After this, you'll be able to speed up your app by caching expensive computations.",
                            "whatToSearch": "rails redis cache store configuration",
                            "resources": [
                                {
                                    "title": "Caching",
                                    "url": "https://guides.rubyonrails.org/caching_with_rails.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Implement fragment caching in views",
                            "description": "In a view (e.g., `app/views/posts/show.html.erb`), wrap the main content in a `cache` helper: `<% cache @post do %> <div>... all content ...</div> <% end %>`. The first request will generate the HTML and store it in Redis with a key derived from the model. Subsequent requests will serve the cached fragment until the post is updated (the cache key changes because `@post.cache_key` includes the updated_at timestamp). You can also cache collections: `<% cache [\"posts\", @posts.map(&:id)] do %>`. This step shows how to reduce rendering time for frequently accessed pages. After this, you'll be able to implement caching that automatically expires when data changes.",
                            "whatToSearch": "rails fragment caching redis example",
                            "resources": [
                                {
                                    "title": "Caching",
                                    "url": "https://guides.rubyonrails.org/caching_with_rails.html",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Redis",
                            "url": "https://redis.io/",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Caching",
                            "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Use Redis as Cache Backend", "Implement Low‑level Caching with Rails.cache", "Write Cache Keys with Model Timestamps"],
                            "whatToSearch": "rails caching strategies redis fetch",
                            "description": "Caching is essential for performance. Rails provides several caching layers: page, action, and fragment caching. With Redis as the cache store (`config.cache_store = :redis_cache_store`), you get a shared, fast cache that survives app restarts. The `Rails.cache` API lets you read, write, delete, and `fetch` with a block. For example, `Rails.cache.fetch(\"user_#{user.id}\", expires_in: 1.hour) { user.expensive_method }`. In views, `cache @post` automatically uses the model's `cache_key` (which includes `updated_at`), so the cache invalidates when the record changes. You can also cache collections with a composite key. A common mistake is caching too much or not setting expiration, leading to memory bloat. Another pitfall is using cache keys that don’t change when data changes. After mastering caching, you'll dramatically reduce database queries and render times, especially for pages with expensive computations or external API calls.",
                            "resources": [
                                {
                                    "title": "Caching",
                                    "url": "https://guides.rubyonrails.org/caching_with_rails.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Session store",
                            "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Store Sessions in Redis", "Share Sessions Across Multiple Servers", "Configure Session Store"],
                            "whatToSearch": "rails redis session store configuration",
                            "description": "By default, Rails stores session data in a signed cookie. For applications with multiple servers (e.g., on Heroku or Kubernetes), you may want to use a shared session store so users stay logged in regardless of which server processes their request. Redis is an ideal choice. You can set the session store with `config.session_store :redis_store, servers: [\"redis://localhost:6379/0\"]` (using the `redis-store` gem). Each session is stored in Redis with a key derived from the session ID, and the client only receives a session ID in the cookie. This also allows you to store larger amounts of data than the cookie limit (4KB). A common pitfall is forgetting to set `expires_in` for session data, leading to memory accumulation. Also, Redis session store can become a bottleneck if not sized appropriately. After learning this, you'll be able to scale your Rails app horizontally while maintaining seamless user sessions.",
                            "resources": [
                                {
                                    "title": "Session",
                                    "url": "https://guides.rubyonrails.org/security.html#sessions",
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
            "title": "APIs, Security & Deployment",
            "description": "Rails API, security, hosting, and CI/CD",
            "topics": [
                {
                    "title": "Rails API",
                    "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Build API‑Only Rails Applications", "Shape JSON Responses with Serializers", "Authenticate API Clients with Tokens", "Authorize Requests with Policies"],
                    "whatToSearch": "rails api mode json serialization jwt authentication pundit",
                    "preparationIntro": {
                        "intro": "Rails can run as an API-only app (rails new --api) or serve JSON from a full app. Use serializers to shape JSON responses; secure APIs with token or JWT authentication.",
                        "points": [
                            "API mode: minimal middleware; controllers render json: or respond_to.",
                            "Serialization: Active Model Serializers, Jbuilder, or as_json with custom methods.",
                            "Auth: API tokens, Devise, or JWT for stateless APIs."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Return JSON from a controller using render json:",
                            "description": "Create a new Rails API‑only app with `rails new my_api --api`. Generate a resource, for example `rails g scaffold Post title body`. Open the generated controller. Notice that actions like `index` already have `render json: @posts`. Run the server and visit `/posts` – you'll see JSON. Now add a custom endpoint: in `routes.rb`, add `get 'stats', to: 'posts#stats'`. In the controller, define `def stats; render json: { count: Post.count, recent: Post.last }; end`. Test it with `curl http://localhost:3000/stats`. This step shows how to build a JSON API with minimal setup. After this, you'll be able to serve data to frontend apps or mobile clients.",
                            "whatToSearch": "rails api mode render json example",
                            "resources": [
                                {
                                    "title": "API Mode",
                                    "url": "https://guides.rubyonrails.org/api_app.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Serialize complex data with Jbuilder",
                            "description": "In the same API app, add `gem 'jbuilder'` to your Gemfile and run `bundle install`. Create a view folder `app/views/posts` and a file `index.json.jbuilder`. Inside, write: `json.array! @posts do |post|; json.extract! post, :id, :title, :body; json.created_at post.created_at.iso8601; end`. In the controller, remove the `render json:` line and instead use `respond_to` or simply rely on the view because Rails automatically renders the Jbuilder template when the request format is JSON. Visit `/posts.json` to see the formatted output. Jbuilder gives you full control over the JSON structure, including nested associations and conditionals. After this, you'll be able to create clean, consistent API responses.",
                            "whatToSearch": "rails jbuilder example association",
                            "resources": [
                                {
                                    "title": "Serialization",
                                    "url": "https://github.com/rails/jbuilder",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Secure an API endpoint with JWT authentication",
                            "description": "Add the `jwt` gem. In `ApplicationController`, add a method `authenticate_request` that extracts the token from the `Authorization` header, decodes it, and sets `current_user`. For example: `def authenticate_request; token = request.headers['Authorization']&.split(' ')&.last; payload = JWT.decode(token, Rails.application.secret_key_base).first; @current_user = User.find(payload['user_id']); rescue; render json: { error: 'Unauthorized' }, status: :unauthorized; end`. Add a `before_action :authenticate_request` to controllers that need protection. Then, in a separate `AuthenticationController`, provide a `create` action that issues a token when credentials are valid. Test with `curl -H \"Authorization: Bearer <token>\" http://localhost:3000/posts`. This step teaches you stateless API authentication. After this, you'll be able to secure your API for client applications.",
                            "whatToSearch": "rails jwt authentication api example",
                            "resources": [
                                {
                                    "title": "Devise",
                                    "url": "https://github.com/heartcombo/devise",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Add authorization policies with Pundit",
                            "description": "Add `gem 'pundit'` and run `bundle install`. In `ApplicationController`, include `Pundit::Authorization`. Generate a policy for a model, e.g., `rails g pundit:policy Post`. In `app/policies/post_policy.rb`, define methods like `update?` that return `true` only if the user is the post owner. In the controller, add `authorize @post` before updating. Rescue `Pundit::NotAuthorizedError` in the controller and return `403 Forbidden`. For example: `def update; @post = Post.find(params[:id]); authorize @post; ... end`. This step separates permissions logic into reusable policy classes. After this, you'll be able to implement fine‑grained access control that is easy to test and maintain.",
                            "whatToSearch": "rails pundit authorization tutorial",
                            "resources": [
                                {
                                    "title": "Pundit",
                                    "url": "https://github.com/varvet/pundit",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "API Mode",
                            "url": "https://guides.rubyonrails.org/api_app.html",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Serialization",
                            "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Shape JSON with Jbuilder", "Use Active Model Serializers", "Control Exposed Attributes"],
                            "whatToSearch": "rails json serialization jbuilder vs active model serializers",
                            "description": "When building an API, you need to decide exactly what data to return and how to structure it. Rails gives you several options. For simple cases, you can call `render json: @posts` and optionally use `as_json(only: [:id, :title], include: :comments)`. For more control, use **Jbuilder**: a view‑based approach where you write `.json.jbuilder` templates that describe the JSON structure. This is excellent for complex APIs because you can include logic, conditionals, and partials. Another popular gem is **Active Model Serializers** (AMS), which defines serializers as Ruby classes. Each serializer declares which attributes and associations to include. For example, `class PostSerializer < ActiveModel::Serializer; attributes :id, :title; belongs_to :user; end`. AMS keeps serialization logic in one place and is easy to test. A common mistake is exposing sensitive fields like `password_digest`. Always whitelist only the attributes you intend to expose. After mastering serialization, you'll be able to maintain a stable API contract, version your responses, and keep your controllers clean.",
                            "resources": [
                                {
                                    "title": "Serialization",
                                    "url": "https://github.com/rails/jbuilder",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Authentication",
                            "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Implement Token‑Based Authentication", "Use JWT for Stateless APIs", "Integrate Devise with API"],
                            "whatToSearch": "rails api authentication jwt devise token",
                            "description": "Authentication answers \"Who is the user?\". For APIs, you typically use a stateless approach: the client sends a token with each request. The simplest is a **Bearer token** stored in the database: when the user logs in, you generate a random token, store it, and return it. The client includes it in the `Authorization` header. On each request, you look up the user by the token. This is easy but requires a database lookup per request. **JWT (JSON Web Tokens)** is a stateless alternative: you encode user information and a signature into a token. The server validates the signature without hitting the database. You can also use **Devise** with token authentication (e.g., `devise_token_auth` gem). Implement a `before_action` that extracts the token, decodes it (or looks it up), and sets `@current_user`. Return `401 Unauthorized` if invalid. Always use HTTPS in production to prevent token interception. A common pitfall is storing tokens in plain text in the database; use hashed values if you store them. After learning authentication, you'll be able to secure your API so only authorised clients can access it.",
                            "resources": [
                                {
                                    "title": "Devise",
                                    "url": "https://github.com/heartcombo/devise",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Authorization",
                            "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Define Policies with Pundit", "Control Access to Resources", "Return Proper HTTP Status Codes"],
                            "whatToSearch": "rails authorization pundit cancan policy",
                            "description": "Authorization determines what an authenticated user is allowed to do. **Pundit** is the most popular gem for this. You create policy classes (e.g., `PostPolicy`) with methods like `update?`, `destroy?`, and `index?`. Each method returns `true` if the user can perform the action. In your controller, you call `authorize @post` (which invokes the corresponding policy method) and rescue `Pundit::NotAuthorizedError` to return a `403 Forbidden` response. Pundit encourages you to keep authorization logic in one place, making it easy to test and change. Another gem is **CanCanCan**, which uses abilities defined in a central file. Both are valid; Pundit is more flexible for complex permissions. A common mistake is to mix authentication and authorization: first authenticate (who), then authorize (what they can do). After mastering authorization, you'll ensure that users only see and manipulate the resources they're allowed to, a critical requirement for any multi‑user application.",
                            "resources": [
                                {
                                    "title": "Pundit",
                                    "url": "https://github.com/varvet/pundit",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Security",
                    "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Prevent SQL Injection with Parameterized Queries", "Protect Against XSS with Automatic Escaping", "Mitigate CSRF with Authenticity Tokens"],
                    "whatToSearch": "rails security sql injection xss csrf best practices",
                    "preparationIntro": {
                        "intro": "Rails has built-in protections; you must use them correctly. Strong Parameters prevent mass assignment; ActiveRecord parameterizes queries. Know SQL injection, XSS, and CSRF and how Rails mitigates them.",
                        "points": [
                            "SQL injection: use ActiveRecord queries and parameterize raw SQL; never interpolate user input.",
                            "XSS: escape output in views (default in ERB); avoid raw or html_safe with user content.",
                            "CSRF: use form authenticity token and protect_from_forgery."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Use parameterized queries to avoid SQL injection",
                            "description": "Open a Rails console. Create a variable `user_input = \"' OR '1'='1\"`. Try a dangerous query: `User.where(\"email = '#{user_input}'\")`. This returns all users because the injected SQL changes the logic. Now use the safe version: `User.where(\"email = ?\", user_input)` or `User.where(email: user_input)`. Notice that the second returns an empty result because the input is treated as a literal string. Also test with `User.where(\"email = :email\", email: user_input)`. In your application, always use the hash syntax or `?` placeholders. If you must write raw SQL (e.g., `find_by_sql`), use `sanitize_sql_array`. This step shows how Rails prevents SQL injection when you follow its conventions. After this, you'll be able to write secure database queries.",
                            "whatToSearch": "rails sql injection example parameterized query",
                            "resources": [
                                {
                                    "title": "SQLi",
                                    "url": "https://guides.rubyonrails.org/security.html#sql-injection",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Test XSS and CSRF protections in a form",
                            "description": "Create a simple Rails app with a `Comment` model. In a view, display user‑submitted content with `<%= comment.text %>`. Try submitting a comment with `<script>alert('XSS')</script>`. When displayed, the script will not execute because ERB escapes HTML. Now try `raw(comment.text)` – that would execute the script, so avoid `raw` with user input. For CSRF, inspect a form generated by `form_with`. You'll see an `<input type=\"hidden\" name=\"authenticity_token\" ...>` inside. Submit the form – it works. If you remove that token (e.g., using a tool like Postman), you'll get a `422 Unprocessable Entity` error because `protect_from_forgery` is enabled by default. This step demonstrates the built‑in defenses. After this, you'll know how Rails protects you and when you might need to disable CSRF for APIs (using `skip_before_action :verify_authenticity_token`).",
                            "whatToSearch": "rails csrf protect_from_forgery xss escaping example",
                            "resources": [
                                {
                                    "title": "XSS",
                                    "url": "https://guides.rubyonrails.org/security.html#cross-site-scripting-xss",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Security Guide",
                            "url": "https://guides.rubyonrails.org/security.html",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "SQL Injection",
                            "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Understand SQL Injection Risks", "Use ActiveRecord Query Methods Safely", "Parameterize Raw SQL"],
                            "whatToSearch": "rails sql injection prevention active record",
                            "description": "SQL injection is one of the most dangerous web vulnerabilities. Rails provides built‑in protection when you use Active Record correctly. For example, `User.where(email: params[:email])` automatically escapes the input. The hash syntax `where(email: params[:email])` is always safe. If you need to use raw SQL fragments, use the array form: `where(\"email = ? AND active = ?\", params[:email], true)`. The `?` placeholders are replaced with escaped values. Never interpolate user input directly: `where(\"email = '#{params[:email]}'\")` is a classic vulnerability. Also avoid `find_by_sql` with string interpolation; use `find_by_sql([\"SELECT * FROM users WHERE email = ?\", params[:email]])` instead. Even in `joins` and `having` clauses, follow the same principle. A common mistake is forgetting that `order` and `pluck` can also be injection vectors if you concatenate user input; always use `sanitize_sql_for_order` or whitelist allowed values. After learning this, you'll be able to write database queries that are safe even with untrusted input.",
                            "resources": [
                                {
                                    "title": "SQLi",
                                    "url": "https://guides.rubyonrails.org/security.html#sql-injection",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "XSS & CSRF",
                            "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Prevent XSS with Automatic Escaping", "Mitigate CSRF with Tokens", "Know When to Disable Protections"],
                            "whatToSearch": "rails xss csrf protection bypass",
                            "description": "Cross‑Site Scripting (XSS) occurs when an attacker injects malicious scripts into your pages. Rails ERB escapes HTML by default: `<%= user_input %>` becomes `&lt;script&gt;...` so scripts are not executed. If you need to output safe HTML, use `sanitize` to allow a whitelist of tags. Never use `raw` or `html_safe` on user input unless you are absolutely sure it's safe. Cross‑Site Request Forgery (CSRF) tricks a user into submitting a form to your app without their knowledge. Rails prevents this by including a unique authenticity token in every form (added automatically by `form_with`). The `protect_from_forgery` method in `ApplicationController` verifies that token. For API endpoints that don't use cookies, you usually skip this check with `skip_before_action :verify_authenticity_token` and rely on token authentication instead. A common pitfall is disabling CSRF globally, which can open up vulnerabilities. After mastering these protections, you'll build applications that are resilient to two of the most common web attacks.",
                            "resources": [
                                {
                                    "title": "XSS",
                                    "url": "https://guides.rubyonrails.org/security.html#cross-site-scripting-xss",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Hosting",
                    "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Deploy Rails to PaaS (Heroku/Render)", "Containerize with Docker", "Manage Environment Variables and Secrets"],
                    "whatToSearch": "rails deployment heroku render docker credentials",
                    "preparationIntro": {
                        "intro": "Deploy Rails to a PaaS (Heroku, Render, Fly.io) for simplicity, or use Docker for portability. Set environment variables, run migrations, and ensure background jobs and Redis are configured.",
                        "points": [
                            "PaaS: connect Git repo; set buildpack or Dockerfile; add DB and Redis add-ons.",
                            "Env: DATABASE_URL, REDIS_URL, SECRET_KEY_BASE, and app-specific vars.",
                            "Docker: multi-stage build; run migrations on deploy; use same env vars."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Deploy a Rails app to Render (PaaS)",
                            "description": "Push your Rails app to a GitHub repository. Sign up for Render. Create a new Web Service, connect your repo. Choose the environment (Ruby). Render automatically detects Rails. Set environment variables: `RAILS_MASTER_KEY` (if using credentials), `DATABASE_URL` (Render will provide a PostgreSQL database). Add a `release` command: `bundle exec rails db:migrate`. Deploy. Once the build finishes, you'll have a live URL. Test the app. Render also supports Redis add‑ons. This step teaches you the simplest way to get a Rails app online. After this, you'll be able to deploy personal projects and even production apps with minimal ops work.",
                            "whatToSearch": "deploy rails to render tutorial",
                            "resources": [
                                {
                                    "title": "Render",
                                    "url": "https://render.com/docs/deploy-rails",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Create a Docker image for your Rails application",
                            "description": "Create a `Dockerfile` in your project root. Use a multi‑stage build: first stage installs gems, second stage copies the app and runs the server. Example: `FROM ruby:3.2 as builder; ... COPY Gemfile Gemfile.lock ./; RUN bundle install; ... FROM ruby:3.2; COPY --from=builder /usr/local/bundle/ /usr/local/bundle/; COPY . .; EXPOSE 3000; CMD [\"rails\", \"server\", \"-b\", \"0.0.0.0\"]`. Add a `.dockerignore` file. Build with `docker build -t myapp .`. Run locally: `docker run -p 3000:3000 -e DATABASE_URL=... myapp`. For production, push the image to a registry and deploy to a container host (e.g., AWS ECS, Kubernetes). This step gives you a portable deployment artifact. After this, you'll be able to deploy anywhere that supports Docker.",
                            "whatToSearch": "rails dockerfile multi-stage production",
                            "resources": [
                                {
                                    "title": "Docker",
                                    "url": "https://docs.docker.com/samples/rails/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Manage environment variables and Rails credentials",
                            "description": "Open your terminal and run `rails credentials:edit`. This opens the encrypted `config/credentials.yml.enc`. Add a key, e.g., `stripe: secret_key: sk_test_...`. Save and exit. In your code, access it with `Rails.application.credentials.dig(:stripe, :secret_key)`. For environment variables, set them in your shell or deployment platform. For example, in Render, you set `RAILS_MASTER_KEY` and other vars via the dashboard. Never commit secrets to Git. Use `ENV.fetch(\"DATABASE_URL\")` for configuration that differs per environment. This step ensures your sensitive data stays safe. After this, you'll be able to configure your app securely across development, staging, and production.",
                            "whatToSearch": "rails credentials environment variables example",
                            "resources": [
                                {
                                    "title": "Credentials",
                                    "url": "https://guides.rubyonrails.org/security.html#custom-credentials",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Heroku",
                            "url": "https://devcenter.heroku.com/articles/getting-started-with-ruby",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "PaaS",
                            "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Deploy to Heroku or Render", "Use Add‑ons for Database and Redis", "Configure Release Phase"],
                            "whatToSearch": "rails paas heroku render fly.io comparison",
                            "description": "Platform‑as‑a‑Service (PaaS) providers like Heroku, Render, and Fly.io let you deploy Rails apps without managing servers. You connect your Git repository, and the platform builds, runs, and scales your app. You typically add a PostgreSQL add‑on (or use their managed database), a Redis add‑on for caching and Sidekiq, and set environment variables like `SECRET_KEY_BASE` and `RAILS_MASTER_KEY`. For database migrations, you define a `release` phase command (e.g., `bundle exec rails db:migrate`) that runs before the app starts. PaaS platforms handle SSL certificates, load balancing, and automatic restarts. A common pitfall is forgetting to set the right Ruby version in `Gemfile` or not adding a `Procfile` to declare processes (like web and worker). After mastering PaaS deployments, you'll be able to get your app online quickly, focusing on features rather than infrastructure.",
                            "resources": [
                                {
                                    "title": "Render",
                                    "url": "https://render.com/docs/deploy-rails",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Docker",
                            "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Containerize Rails with Docker", "Multi‑stage Builds", "Run Migrations in Containers"],
                            "whatToSearch": "rails docker multi-stage build example",
                            "description": "Docker containerisation makes your Rails app run the same way in development, staging, and production. A typical `Dockerfile` uses a multi‑stage build: the first stage installs gems and compiles assets, the second stage copies only the necessary files and runs the server. This keeps the final image small. You set environment variables (`DATABASE_URL`, `REDIS_URL`) at runtime. For database migrations, you can run a one‑off container: `docker run myapp bundle exec rails db:migrate`. For production, you push the image to a container registry (e.g., Docker Hub, AWS ECR) and deploy to a container orchestrator (Kubernetes, ECS). Docker also simplifies local development with `docker-compose` to run Rails, PostgreSQL, and Redis together. A common pitfall is including secrets in the image – always inject them at runtime via environment variables. After learning Docker, you'll be able to deploy to any cloud that supports containers and ensure consistent environments.",
                            "resources": [
                                {
                                    "title": "Docker",
                                    "url": "https://docs.docker.com/samples/rails/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Environment & secrets",
                            "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Use Environment Variables for Configuration", "Manage Secrets with Rails Credentials", "Keep Secrets Out of Version Control"],
                            "whatToSearch": "rails credentials environment variables dotenv",
                            "description": "Configuration that changes between environments (like database URLs, API keys, and secret tokens) should never be hard‑coded. Rails provides two main mechanisms: **environment variables** and **encrypted credentials**. For simple values, use `ENV.fetch(\"SOME_KEY\")` (and set the key in your shell or deployment platform). For sensitive data like API secrets, use Rails credentials: `rails credentials:edit` opens an encrypted file; add keys like `stripe: secret_key: sk_...`. Access them with `Rails.application.credentials.stripe[:secret_key]`. In production, you provide the `RAILS_MASTER_KEY` environment variable to decrypt the credentials. Never commit the master key. For local development, you can also use `dotenv` gem to load `.env` files. A common mistake is committing secrets by accident – always add `config/credentials.yml.enc` to Git (it's safe because it's encrypted) but keep the master key out. After mastering this, you'll be able to configure your app securely and portably.",
                            "resources": [
                                {
                                    "title": "Credentials",
                                    "url": "https://guides.rubyonrails.org/security.html#custom-credentials",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "CI/CD",
                    "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Set Up GitHub Actions for Rails", "Run Tests Automatically", "Add Linting and Security Checks"],
                    "whatToSearch": "rails ci cd github actions rspec example",
                    "preparationIntro": {
                        "intro": "Continuous Integration runs your test suite on every push. GitHub Actions is a common choice: run RSpec, lint, and optionally deploy on success.",
                        "points": [
                            "GitHub Actions: workflow on push/PR; install Ruby, run bundle install, run rspec.",
                            "Secrets: store DATABASE_URL or use a service (e.g. Heroku Postgres) for CI DB.",
                            "Optional: deploy to staging/production on merge to main."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create a GitHub Actions workflow to run RSpec",
                            "description": "In your Rails repository, create the directory `.github/workflows`. Add a file `ci.yml`. Define a workflow that triggers on `push` and `pull_request`. Use the `ruby/setup-ruby` action to install Ruby. Add a PostgreSQL service container (or use SQLite). Run `bundle install` with caching. Then run `bundle exec rspec`. Example snippet: `jobs: test: runs-on: ubuntu-latest; services: postgres: image: postgres:14; env: POSTGRES_PASSWORD: postgres; ... steps: - uses: actions/checkout@v3; - uses: ruby/setup-ruby@v1; with: ruby-version: 3.2; bundler-cache: true; - run: bundle exec rails db:create db:schema:load; - run: bundle exec rspec`. Push this file to GitHub. Every time you push, the workflow runs and shows the results. This step ensures your tests are always executed. After this, you'll have a safety net that prevents merging broken code.",
                            "whatToSearch": "github actions rails rspec workflow example",
                            "resources": [
                                {
                                    "title": "Rails CI",
                                    "url": "https://boringrails.com/articles/github-actions-for-rails",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Add a database to the CI environment",
                            "description": "Modify the previous workflow to include a PostgreSQL service container. Set environment variables for the database: `DATABASE_URL: \"postgresql://postgres:postgres@localhost:5432/myapp_test\"`. Add a step before running tests to create and migrate the test database: `- run: bundle exec rails db:create db:schema:load`. If you use Redis for caching or Sidekiq, add a Redis service container similarly. This step ensures your tests run against a real database, catching environment‑specific issues. After this, you'll have a CI setup that closely mirrors production.",
                            "whatToSearch": "github actions rails postgres service container",
                            "resources": [
                                {
                                    "title": "GitHub Actions",
                                    "url": "https://docs.github.com/en/actions",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "GitHub Actions",
                            "url": "https://docs.github.com/en/actions",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Automated Testing",
                            "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Run Tests on Every Push", "Integrate RSpec with GitHub Actions", "Automate Deployments on Success"],
                            "whatToSearch": "rails continuous integration github actions rspec",
                            "description": "Continuous Integration (CI) automatically runs your test suite whenever you push code or open a pull request. With GitHub Actions, you define a workflow file that sets up Ruby, installs dependencies, creates the test database, and runs `rspec`. You can also add RuboCop for linting, Brakeman for security scanning, and even run system tests with headless Chrome. A green checkmark gives confidence that the code is safe to merge. Many teams also configure CD (Continuous Deployment): after a successful test run on the main branch, automatically deploy to staging or production. For example, you can add a step that triggers a deployment to Render or Heroku. A common pitfall is using the same database credentials for tests as for development – always use a separate test database. After setting up CI, you'll catch bugs early, improve collaboration, and maintain a higher code quality standard.",
                            "resources": [
                                {
                                    "title": "Rails CI",
                                    "url": "https://boringrails.com/articles/github-actions-for-rails",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        // =========================================================================
        // PHASE 4: REAL-WORLD PROJECTS (Week 7)
        // =========================================================================
        {
            "section": 7,
            "title": "Ruby & Rails Projects",
            "description": "Real-world projects to apply and showcase your skills",
            "topics": [
                {
                    "title": "Blog or CMS",
                    "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Build a Content Management System", "Implement User Authentication with Devise", "Deploy to Production with CI/CD"],
                    "whatToSearch": "rails blog tutorial with authentication deployment",
                    "preparationIntro": {
                        "intro": "Build a content-focused app: posts, authors, comments, and optional admin. Uses CRUD, associations, validations, and often Devise for auth. Deploy to Render or Heroku.",
                        "points": [
                            "Models: Post, User, Comment; associations and validations.",
                            "Controllers: RESTful posts and comments; optional admin namespace.",
                            "Views: list, show, form; partials for comments. Add Hotwire for live updates."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Generate models and set up associations",
                            "description": "Start a new Rails app: `rails new blog`. Generate the User model (Devise will handle this later, but we'll create a basic one for now). Run `rails generate model Post title:string body:text user:references` and `rails generate model Comment body:text post:references user:references`. Run migrations. In the models, add `has_many :posts` to User, `belongs_to :user` and `has_many :comments` to Post, and `belongs_to :post` and `belongs_to :user` to Comment. Add validations: `validates :title, :body, presence: true` for Post; `validates :body, presence: true` for Comment. Test in the console: create a user, then a post, then a comment. This step ensures your data relationships are correctly defined and that invalid data is rejected.",
                            "whatToSearch": "rails blog model associations validations example",
                            "resources": [
                                {
                                    "title": "Rails Guides",
                                    "url": "https://guides.rubyonrails.org/getting_started.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Add authentication with Devise and authorization with Pundit",
                            "description": "Add `gem 'devise'` and `gem 'pundit'` to your Gemfile, then run `bundle install`. Run `rails generate devise:install` and follow the instructions. Generate a User model with Devise: `rails generate devise User`. Run migrations. Now users can sign up and log in. For authorization, generate a Post policy: `rails generate pundit:policy Post`. In `app/policies/post_policy.rb`, add methods like `update?` that return `true` only if the user is the post owner. In the PostsController, add `authorize @post` before update and destroy actions. Rescue `Pundit::NotAuthorizedError` in ApplicationController to return a `403` page. This step secures your app so that only authors can edit their own posts.",
                            "whatToSearch": "rails devise pundit authorization example",
                            "resources": [
                                {
                                    "title": "Devise",
                                    "url": "https://github.com/heartcombo/devise",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Create views with Hotwire for live comment updates",
                            "description": "In `app/views/posts/show.html.erb`, display the post and a list of comments. Use `turbo_frame_tag` to wrap the comments list. Create a `CommentsController` with a `create` action that responds to `turbo_stream`. In the view for comments, use `turbo_stream.append` to add the new comment to the list without a page reload. For the comment form, set `data: { turbo_frame: \"comments\" }` so that the form submission targets the frame. Test by posting a comment – it should appear immediately. This step introduces Hotwire's Turbo Frames and Streams to create a reactive user experience with minimal JavaScript.",
                            "whatToSearch": "rails hotwire turbo frames comments live update",
                            "resources": [
                                {
                                    "title": "Hotwire",
                                    "url": "https://hotwired.dev/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Deploy the blog and set up continuous integration",
                            "description": "Push your code to a GitHub repository. Set up a Render account (or Heroku). Create a new Web Service, connect your repo. Render will automatically detect Rails. Add environment variables: `RAILS_MASTER_KEY` (from `config/master.key`), `DATABASE_URL` (Render will provide a PostgreSQL database). Set the build command to `bundle install` and the start command to `rails server`. In the 'Advanced' section, add a release command: `bundle exec rails db:migrate`. Deploy. For CI, create `.github/workflows/ci.yml` with a workflow that runs `bundle install` and `bundle exec rspec` on every push. This ensures your tests are always green before merging. After deployment, your blog is live and you have an automated safety net.",
                            "whatToSearch": "deploy rails blog render github actions",
                            "resources": [
                                {
                                    "title": "Render",
                                    "url": "https://render.com/docs/deploy-rails",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Rails Getting Started",
                            "url": "https://guides.rubyonrails.org/getting_started.html",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Why a blog or CMS",
                            "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Demonstrate Full‑Stack Rails Skills", "Showcase Authentication and Authorization", "Build a Deployable Portfolio Project"],
                            "whatToSearch": "rails blog project portfolio reasons",
                            "description": "Building a blog or content management system is the quintessential first Rails project. It forces you to implement the entire MVC stack: models with associations and validations, RESTful controllers, and views that display dynamic content. You'll also tackle user authentication (Devise) and authorization (Pundit) – two features nearly every real application needs. Because the domain is familiar (posts, comments, authors), you can focus on learning Rails idioms rather than complex business logic. A well‑crafted blog shows potential employers that you can ship a full‑stack application with a clean interface, proper data modelling, and security. To make it stand out, you can extend it with rich text editing (Action Text), tagging, an admin dashboard (ActiveAdmin), or real‑time comment updates with Hotwire. The project also serves as a perfect testbed for deployment and CI: you'll push to Render or Heroku and set up GitHub Actions to run your tests. After completing this project, you'll have a tangible portfolio piece that demonstrates your ability to build, secure, and maintain a Rails application – exactly what companies look for in junior and mid‑level developers.",
                            "resources": [
                                {
                                    "title": "Rails Guides",
                                    "url": "https://guides.rubyonrails.org/getting_started.html",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Task manager or Todo app",
                    "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Create a Todo Application", "Use Turbo Frames for Inline Editing", "Add Background Jobs with Active Job"],
                    "whatToSearch": "rails todo app with hotwire active job",
                    "preparationIntro": {
                        "intro": "Build a task list with projects and tasks, due dates, and completion state. Great for practicing associations, scopes, and Hotwire (Turbo Frames) for inline editing and reordering.",
                        "points": [
                            "Models: Project, Task; status and due_date; scopes for active/completed.",
                            "Turbo Frames for inline edit and drag-and-drop (optional).",
                            "Background job to send reminder emails for due tasks (optional)."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Model projects and tasks with scopes",
                            "description": "Generate models: `rails generate model Project name:string user:references` and `rails generate model Task title:string due_date:date completed_at:datetime project:references`. Run migrations. Add associations: `Project has_many :tasks`, `Task belongs_to :project`. In the Task model, add scopes: `scope :incomplete, -> { where(completed_at: nil) }` and `scope :overdue, -> { where(\"due_date < ? AND completed_at IS NULL\", Date.today) }`. Also add a method `complete!` that sets `completed_at = Time.current`. Test in the console. This step gives you a solid data model with query shortcuts.",
                            "whatToSearch": "rails project task model scopes example",
                            "resources": [
                                {
                                    "title": "Active Record",
                                    "url": "https://guides.rubyonrails.org/active_record_querying.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Build a Turbo Frame powered task list with inline editing",
                            "description": "In the project show view, list tasks. Wrap each task in a `turbo_frame_tag task`. For the task title, make it a link to `edit_task_path(task)`. In the edit view, put the form inside the same frame. When the form is submitted, return the updated task frame (using `render partial`). This allows in‑place editing without page reloads. Also add a checkbox that toggles the `completed_at` attribute using a `patch` request that also targets the same frame. Use `turbo_stream` to update the whole list after a task is completed. This step demonstrates how to create a reactive UI with minimal JavaScript.",
                            "whatToSearch": "rails turbo frame inline edit todo example",
                            "resources": [
                                {
                                    "title": "Turbo Frames",
                                    "url": "https://turbo.hotwired.dev/handbook/frames",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Add a background job to send reminder emails for due tasks",
                            "description": "Generate a job: `rails generate job TaskReminder`. In `perform`, find tasks that are due today and incomplete, and send an email (you'll need a mailer). Schedule the job to run daily using a cron tool like `whenever` or a scheduled job on your hosting platform. For development, you can test by enqueuing it manually. Add `gem 'sidekiq'` and configure Active Job to use it. Start Redis and Sidekiq. Now when you create a task with a due date in the future, you can also enqueue a job that will send a reminder at the appropriate time. This step adds real‑world complexity: offloading work to background processes.",
                            "whatToSearch": "rails active job sidekiq scheduled reminder example",
                            "resources": [
                                {
                                    "title": "Active Job",
                                    "url": "https://guides.rubyonrails.org/active_job_basics.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Deploy and add CI with test coverage",
                            "description": "Write tests for your models, controllers, and the job using RSpec. Then set up GitHub Actions to run `bundle exec rspec` on every push. Deploy to Render or Heroku. Ensure your background job process (Sidekiq) is also running in production. Use environment variables to configure Redis and the database. This step ensures your app is production‑ready and that you can maintain it safely.",
                            "whatToSearch": "rails todo app deployment sidekiq render",
                            "resources": [
                                {
                                    "title": "Render",
                                    "url": "https://render.com/docs/deploy-rails",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Hotwire",
                            "url": "https://hotwired.dev/",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Why a task manager",
                            "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Practice Advanced Rails Features", "Implement Hotwire Interactivity", "Demonstrate Background Job Usage"],
                            "whatToSearch": "rails todo app portfolio hotwire sidekiq",
                            "description": "A task manager is an excellent project to showcase modern Rails practices. It combines core CRUD operations with more advanced features like scopes (for filtering tasks), inline editing (via Turbo Frames), and background jobs (for due‑date reminders). By building this app, you'll learn to design a clean user interface where tasks can be edited without page reloads – a key skill for improving user experience. You'll also work with job scheduling, which is essential for any app that needs to send notifications or perform delayed operations. The project forces you to think about state: tasks have a lifecycle (incomplete, completed, overdue). You'll need to implement proper validations (e.g., due date cannot be in the past). Adding a dashboard with charts (using Chartkick) showing task completion over time would further demonstrate your data aggregation skills. Employers value this project because it mirrors real‑world scenarios: a typical internal tool or personal productivity app. After finishing, you'll have a portfolio piece that proves you can handle complex state, background processing, and modern front‑end interactions, all within Rails.",
                            "resources": [
                                {
                                    "title": "Hotwire",
                                    "url": "https://hotwired.dev/",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "API-backed app (e.g. internal dashboard)",
                    "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Build a RESTful JSON API", "Secure API with JWT", "Create an Admin Dashboard"],
                    "whatToSearch": "rails api jwt dashboard internal tool",
                    "preparationIntro": {
                        "intro": "Build an API (or API mode) that serves JSON for a front end or mobile app, or a dashboard that aggregates data from your own API. Practices serialization, auth (token or JWT), and sometimes background jobs to sync data.",
                        "points": [
                            "Rails API: resources, serializers (Jbuilder or AMS), token or JWT auth.",
                            "Dashboard: consume your API or query DB; charts (e.g. Chartkick) and filters.",
                            "Optional: Sidekiq job to fetch external data and cache it."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create an API‑only Rails app and expose endpoints",
                            "description": "Run `rails new internal_dashboard --api`. Generate a resource, e.g., `rails generate scaffold Metric name:string value:integer` (this creates a model, controller, and routes). Run migrations. In the controller, note that `index` and `show` already render JSON. Start the server and test with `curl http://localhost:3000/metrics`. This gives you a basic JSON API. Now add Jbuilder to shape the output: create `app/views/metrics/index.json.jbuilder` and define which attributes to expose. You can include computed fields or associations. This step sets up the foundation for a well‑structured API.",
                            "whatToSearch": "rails api mode jbuilder scaffold example",
                            "resources": [
                                {
                                    "title": "Rails API",
                                    "url": "https://guides.rubyonrails.org/api_app.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Secure the API with JWT authentication",
                            "description": "Add `gem 'jwt'` to your Gemfile. In `ApplicationController`, add a `before_action :authenticate_request`. Implement a method that extracts the token from the `Authorization` header, decodes it using `JWT.decode`, and finds the user. If the token is invalid or missing, return `401 Unauthorized`. Create an `AuthenticationController` with a `create` action that accepts email/password, validates the credentials, and returns a JWT. Now all API requests require a valid token. This step makes your API secure and ready for external clients.",
                            "whatToSearch": "rails api jwt authentication tutorial",
                            "resources": [
                                {
                                    "title": "Devise",
                                    "url": "https://github.com/heartcombo/devise",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Build an internal dashboard that consumes the API",
                            "description": "Inside the same app (or a separate one), create a DashboardController. In the view, use JavaScript `fetch` to call your own API (with the JWT token) and display metrics using Chartkick or a simple table. Alternatively, you can directly query the database from the dashboard controller, but consuming the API ensures you treat it as a real client. Add filters (date ranges, categories) and update the chart dynamically with AJAX. This step shows how to use your own API to power an admin interface.",
                            "whatToSearch": "rails dashboard chartkick api fetch example",
                            "resources": [
                                {
                                    "title": "Rails",
                                    "url": "https://guides.rubyonrails.org",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Add a background job to fetch external data and cache it",
                            "description": "Create a job that periodically calls an external API (e.g., weather or stock data) and stores the results in the database or in Redis. Use `Rails.cache` to store the fetched data so that the API endpoints respond quickly. Schedule the job with Sidekiq and cron. This step adds real‑world complexity: you're now integrating with external services and caching to improve performance.",
                            "whatToSearch": "rails sidekiq external api cache example",
                            "resources": [
                                {
                                    "title": "Sidekiq",
                                    "url": "https://github.com/mperham/sidekiq",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Rails API",
                            "url": "https://guides.rubyonrails.org/api_app.html",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Why an API-backed app",
                            "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Demonstrate API Design Skills", "Showcase Authentication and Authorization", "Build a Real‑World Internal Tool"],
                            "whatToSearch": "rails api internal dashboard portfolio",
                            "description": "Many companies use Rails to power internal tools or to serve as a backend for mobile and frontend apps. Building an API‑backed application (like an admin dashboard) proves that you can design a clean API, secure it with token‑based authentication, and then consume that API to build a functional UI. This project teaches you to think like a platform: you'll create a set of endpoints that are versioned, well‑serialized, and well‑documented. You'll also implement JWT authentication, which is a common interview topic. Adding a dashboard that visualises data (charts, KPIs) shows that you can work with frontend libraries and provide insights. Optionally, you can incorporate background jobs to sync data from external APIs, demonstrating your ability to handle asynchronous tasks. Employers value this skill set because it reflects the architecture of many modern products: a Rails backend serving JSON to a separate frontend (React, Vue, or mobile). After completing this project, you'll have a portfolio piece that showcases your ability to build robust, secure, and scalable API services – a skill in high demand.",
                            "resources": [
                                {
                                    "title": "Rails API",
                                    "url": "https://guides.rubyonrails.org/api_app.html",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "E-commerce or marketplace (simplified)",
                    "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Build a Product Catalog", "Implement Shopping Cart with Session", "Integrate Stripe Payments"],
                    "whatToSearch": "rails ecommerce stripe checkout tutorial",
                    "preparationIntro": {
                        "intro": "Build a simplified store: products, cart, checkout (Stripe or mock). Covers sessions/cart, payments, inventory or listings, and optional multi-tenant (marketplace).",
                        "points": [
                            "Models: Product, Order, LineItem; cart in session or Cart model.",
                            "Checkout: Stripe Checkout or Elements; webhook to update order status.",
                            "Optional: marketplace with User has_many Listings; scope by seller."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Model products, orders, and line items",
                            "description": "Generate models: `Product` (name, description, price:decimal, stock:integer), `Order` (user:references, status:string, total:decimal), `LineItem` (order:references, product:references, quantity:integer, price:decimal). Add associations: `Order has_many :line_items`, `LineItem belongs_to :product`, `Product has_many :line_items`. Add validations: `price` must be greater than zero, `stock` non‑negative. In the console, create a product and test that you can create an order with line items. This step builds the core data structures for any e‑commerce app.",
                            "whatToSearch": "rails ecommerce models order lineitem",
                            "resources": [
                                {
                                    "title": "Rails",
                                    "url": "https://guides.rubyonrails.org",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Implement a shopping cart using session",
                            "description": "In the ProductsController, add an `add_to_cart` action that stores product IDs and quantities in the session. Use a helper method to retrieve the cart as an array of `{ product_id, quantity }`. Display the cart in a separate page. Add buttons to update quantities and remove items. You can also persist the cart to a database table for signed‑in users, but start with session for simplicity. This step teaches you to manage state without a database and to handle user interactions in a stateless environment.",
                            "whatToSearch": "rails shopping cart session tutorial",
                            "resources": [
                                {
                                    "title": "Rails",
                                    "url": "https://guides.rubyonrails.org",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Integrate Stripe Checkout for payment",
                            "description": "Add `gem 'stripe'` and run `bundle install`. Set up a Stripe account and get your publishable and secret keys. In the OrdersController, when the user checks out, create a Stripe Checkout Session with the line items. Redirect the user to the Stripe hosted page. After successful payment, Stripe sends a webhook to your app. Implement a webhook endpoint that updates the order status to `paid`. This step introduces payment integration, a critical part of real‑world commerce apps.",
                            "whatToSearch": "rails stripe checkout webhook example",
                            "resources": [
                                {
                                    "title": "Stripe Rails",
                                    "url": "https://stripe.com/docs/payments/checkout",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Add inventory management and background jobs",
                            "description": "When an order is paid, reduce the stock of each product. To avoid race conditions, use ActiveRecord locking (`with_lock`). Send an order confirmation email using a background job (Active Job + Sidekiq). Also, schedule a job to check for abandoned carts and remind users. This step adds robustness and shows you can handle concurrency and asynchronous tasks.",
                            "whatToSearch": "rails inventory management sidekiq example",
                            "resources": [
                                {
                                    "title": "Active Job",
                                    "url": "https://guides.rubyonrails.org/active_job_basics.html",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Stripe Rails",
                            "url": "https://stripe.com/docs/payments/checkout",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Why e-commerce or marketplace",
                            "goals": ["backend-dev", "fullstack-dev", "backend-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Learn Payment Integration", "Handle Inventory and Concurrency", "Build a Complete Transactional System"],
                            "whatToSearch": "rails ecommerce marketplace portfolio stripe",
                            "description": "An e‑commerce or marketplace project is the crown jewel of a Rails portfolio. It covers the most challenging aspects of web development: state management (shopping cart), inventory control, payment processing, and handling asynchronous operations (order confirmations, stock updates). You'll implement models that track orders, line items, and inventory, ensuring that you never sell more than you have. Integrating Stripe teaches you to work with external APIs and secure webhooks. You'll also learn about concurrency control – using `with_lock` to prevent double purchases. Optional features like multi‑tenant marketplaces (where users can sell their own products) add another layer of complexity. Recruiters are impressed by a working store because it demonstrates that you can handle real money, ensure data integrity, and build features that are critical for business. After completing this project, you'll have a portfolio piece that showcases your ability to build a complex, production‑ready system with payments, background jobs, and robust data modeling – exactly the kind of experience companies look for in senior developers.",
                            "resources": [
                                {
                                    "title": "Stripe",
                                    "url": "https://stripe.com/docs/payments/checkout",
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
