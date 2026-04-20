import { Roadmap } from '@/types/roadmap';

export const kotlinRoadmap: Roadmap = {
    slug: 'kotlin',
    title: 'Kotlin Roadmap',
    description: 'Step-by-step Kotlin roadmap covering core syntax, coroutines, Android, and backend use cases. Learn only what you need based on your role.',
    type: 'technology',
    introduction: {
        whatIs: 'Kotlin is a modern, statically-typed programming language that runs on the JVM and is fully interoperable with Java. It offers concise syntax, null safety, coroutines for async programming, and is the preferred language for Android development. Kotlin compiles to JVM bytecode, JavaScript, or native code for multiplatform projects.',
        whyNeeded: 'Kotlin is the official language for Android development and is increasingly used for backend services (Spring Boot, Ktor). Its null safety and coroutines reduce bugs and simplify async code. Learning Kotlin opens doors to Android roles, backend Kotlin jobs, and multiplatform development across Android, iOS, and the web.',
        technologies: ['Variables & Data Types', 'Control Flow & Functions', 'Collections & Lambdas', 'OOP & Classes', 'Coroutines', 'Android & Jetpack'],
        introStatement: 'Follow this 8-week roadmap from Kotlin basics to Android development—with preparation steps, extended descriptions, and curated resources for each topic.',
    },
    seo: {
        title: 'Kotlin Roadmap 2026 – From Basics to Android Development | Coders.sh',
        description: 'Step-by-step Kotlin roadmap covering core syntax, coroutines, Android, and backend use cases. Learn only what you need based on your role.',
        keywords: [
            'Kotlin roadmap',
            'learn Kotlin',
            'Kotlin tutorial',
            'Kotlin for beginners',
            'Kotlin for Android',
            'Kotlin course',
            'Kotlin learning path',
            'Android Kotlin',
            'Kotlin coroutines',
            'Kotlin Jetpack',
            'Kotlin Jetpack Compose',
            'Kotlin Hilt',
            'Kotlin testing',
            'Kotlin Android 2026',
        ],
        timeRequired: 'P8W',
        dateModified: '2026-03-25',
        faqs: [
            {
                question: 'What is Kotlin?',
                answer: 'Kotlin is a modern, statically-typed programming language that runs on the JVM and is fully interoperable with Java. It is known for concise syntax, built-in null safety, strong type inference, and coroutines for asynchronous programming. Kotlin is the officially recommended language for Android development and is also widely used for backend services, multiplatform apps, and tooling.'
            },
            {
                question: 'How long does it take to learn Kotlin?',
                answer: 'The time required to learn Kotlin depends on your background, goals, and daily time commitment. Beginners usually become comfortable with syntax, control flow, and basic OOP in 3–4 weeks. Developers with prior Java or JavaScript experience may progress faster. Android development, coroutines, and architecture patterns typically require a few additional weeks. This roadmap is flexible and can be completed faster or slower based on your pace.'
            },
            {
                question: 'What will I learn in the Kotlin roadmap?',
                answer: 'You will learn Kotlin fundamentals such as variables, types, control flow, functions, and collections, followed by advanced concepts like higher-order functions, lambdas, generics, sealed classes, and extension functions. The roadmap also covers coroutines, exception handling, testing (JUnit, MockK, runTest), Android development with Jetpack (ViewModel, Room, Hilt, Compose), networking with Retrofit, serialization, and Kotlin–Java interoperability.'
            },
            {
                question: 'Do I need Java before learning Kotlin?',
                answer: 'No. Kotlin can be learned as your first JVM language. Java knowledge is helpful for understanding existing libraries, legacy Android code, and interoperability, but it is not mandatory. Many developers start directly with Kotlin and learn Java concepts gradually as needed.'
            },
            {
                question: 'Is Kotlin only for Android development?',
                answer: 'No. While Android is the most popular use case, Kotlin is also used for backend development (Ktor, Spring Boot), multiplatform projects (Kotlin Multiplatform), desktop apps, scripting, and tooling. The language is versatile, and your learning path should align with your intended use case.'
            },
            {
                question: 'What is the best way to learn Kotlin?',
                answer: 'The most effective way to learn Kotlin is to follow a structured roadmap, practice each concept with small examples, and apply your knowledge through projects. Focus on understanding fundamentals first, then move to advanced topics relevant to your goals. Building a simple Android app, backend API, or CLI tool will significantly improve retention.'
            },
            {
                question: 'Kotlin vs Java: which should I learn?',
                answer: 'For new Android projects, Kotlin is the recommended choice due to its null safety, concise syntax, and coroutine support. If you already know Java, learning Kotlin is relatively quick. If you are starting from scratch and targeting Android, Kotlin is a strong first choice and widely adopted in the ecosystem.'
            },
            {
                question: 'Is Jetpack Compose better than XML for Android UI?',
                answer: 'Jetpack Compose is the modern, declarative UI toolkit for Android and is preferred for new projects. It reduces boilerplate, supports reactive state management, and is fully Kotlin-based. XML layouts with View Binding are still common in existing codebases. This roadmap focuses on Compose while also introducing XML concepts for real-world compatibility.'
            },
            {
                question: 'Do I need to learn everything in the Kotlin roadmap?',
                answer: 'No. You do not need to master every topic to be productive. The roadmap is comprehensive to support different goals. If your goal is Android development, prioritize Kotlin fundamentals, coroutines, Jetpack libraries, and UI. For backend roles, focus on language features, concurrency, and frameworks like Ktor or Spring Boot. Learn advanced topics as your projects demand them.'
            },
            {
                question: 'Is this Kotlin roadmap suitable for beginners?',
                answer: 'Yes. The roadmap starts from core concepts and gradually increases in complexity. Beginners can follow it step by step, while experienced developers can skip familiar sections and focus on advanced or platform-specific topics.'
            },
            {
                question: 'Can I learn Kotlin part-time while working or studying?',
                answer: 'Absolutely. The roadmap is designed to be flexible. Even with 1–2 hours per day, you can make steady progress by focusing on one concept at a time and practicing consistently. Adjust the pace based on your schedule and learning comfort.'
            },
            {
                question: 'What kind of projects should I build while learning Kotlin?',
                answer: 'Start with small projects such as console apps, basic data-processing tools, or simple Android apps. As you advance, build real-world projects like a notes app, weather app, REST API, or a small multiplatform application. Projects help reinforce concepts and prepare you for interviews and real-world development.'
            },
            {
                question: 'Is Kotlin good for backend development?',
                answer: 'Yes. Kotlin is widely used for backend services because it runs on the JVM, interoperates with Java libraries, and supports modern language features that improve safety and readability. Common choices include Spring Boot with Kotlin for enterprise services and Ktor for lightweight, coroutine-first APIs. For backend work, prioritize language fundamentals, collections, coroutines, serialization, testing, and framework patterns.'
            },
            {
                question: 'Ktor vs Spring Boot for Kotlin: which should I choose?',
                answer: 'Choose Spring Boot if you want the most mature enterprise ecosystem, lots of integrations, and an opinionated structure for large production services. Choose Ktor if you prefer a lightweight framework, coroutine-first request handling, and more control over how you compose your server. Many teams pick Spring Boot for standard business APIs and Ktor for smaller services, gateways, or high-control microservices.'
            },
            {
                question: 'Coroutines vs threads: what is the difference?',
                answer: 'Threads are operating-system level units of execution and are relatively expensive to create and block. Coroutines are lightweight units of concurrency managed by Kotlin; they let you write asynchronous code in a sequential style and suspend without blocking a thread. In practice, coroutines help you scale I/O-heavy work (network/database calls) with fewer threads and clearer control over cancellation and structured concurrency.'
            },
            {
                question: 'Kotlin Flow vs suspend functions: when should I use each?',
                answer: 'Use a suspend function when you need a single result (one-shot work) like fetching a user profile. Use Flow when you need a stream of values over time (multiple emissions) like observing database updates, UI state, or continuous events. Flow supports operators (map/filter/merge), backpressure, and cancellation in a structured way, which makes it a better fit for reactive pipelines.'
            },
            {
                question: 'What is Kotlin Multiplatform (KMP), and when should I use it?',
                answer: 'Kotlin Multiplatform (KMP) lets you share code (often business logic, networking, and data layers) across platforms like Android and iOS while keeping platform-specific UI and APIs separate. Use KMP when you want shared domain logic and consistent behavior across apps without fully switching to a single cross-platform UI framework. It is especially useful for teams maintaining both Android and iOS apps who want to reduce duplicated logic while keeping native UI.'
            }
        ]
    },
    goalWhy: {
        'backend-dev': 'As a backend developer, Kotlin is valuable when your APIs, microservices, or platform choices rely on the JVM ecosystem. This roadmap focuses on core language features, concurrency with coroutines, error handling, testing, and framework usage so you can design, build, and maintain production-grade services without unnecessary Android-specific topics.',
        'fullstack-dev': 'As a fullstack developer, Kotlin helps bridge frontend requirements with backend logic, especially in JVM-based systems. This roadmap emphasizes language fundamentals, shared models, API development, and architectural patterns so you can confidently implement end-to-end features while understanding how Kotlin fits into the larger product workflow.',
        'mobile-dev': 'As a mobile developer, Kotlin is central to modern Android development and related tooling. This roadmap keeps the learning practical by focusing on Kotlin fundamentals, coroutines, UI patterns, and Jetpack libraries, ensuring that concepts translate directly into real apps, scalable architectures, and maintainable codebases.',
        'frontend-dev': 'As a frontend developer, you don’t need Kotlin unless your work involves Android apps or a JVM-based backend. Use this roadmap only if your frontend role requires collaboration with Kotlin services or shared models.',
        'data-analyst': 'As a data analyst, you don’t need Kotlin unless your automation, tooling, or reporting workflows are built on JVM-based backend systems. This roadmap is relevant only when Kotlin is part of the data platform.',
        'data-engineer': 'As a data engineer, you don’t need Kotlin unless your pipelines, services, or platform tooling are implemented on the JVM. Follow this roadmap only if Kotlin is required in your backend or infrastructure stack.',
        'ml-engineer': 'As an ML engineer, you don’t need Kotlin unless model deployment, integration, or production systems are built using Kotlin on the backend. This roadmap applies only when Kotlin is part of the serving or platform layer.',
        'frontend-interviews': 'As a frontend interview candidate, you don’t need Kotlin unless the role explicitly involves Android development or Kotlin-based backend systems. Use this roadmap only to prepare for roles where Kotlin is part of the tech stack.',
        'backend-interviews': 'For backend interviews where Kotlin is part of the required tech stack, you need practical Kotlin knowledge to answer questions on APIs, concurrency, architecture, performance, and JVM trade-offs. This roadmap focuses on real production patterns, coroutines, testing, and service design so you can reason confidently and perform well in Kotlin-based backend interview rounds.',  
        'data-interviews': 'For data interviews, Kotlin is not required in most cases. However, understanding a limited subset of Kotlin can improve system-level reasoning, data pipeline discussions, and collaboration with backend teams. This roadmap helps you focus only on the parts that add interview value without spending time on unnecessary language or platform details.',    
    },

    sections: [
        // =========================================================================
        // PHASE 1: KOTLIN FUNDAMENTALS (Weeks 1-4)
        // =========================================================================
        {
            "section": 1,
            "title": "Kotlin Basics & Setup",
            "description": "Introduction to Kotlin and Core Syntax",
            "topics": [
                {
                    "title": "Getting started with Kotlin",
                    "goals": [
                        "mobile-dev",
                        "backend-dev",
                        "fullstack-dev",
                        "backend-interviews"
                    ],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": [
                        "Understanding Kotlin's Role in Modern Development",
                        "Setting Up a Kotlin Learning Environment",
                        "Running Your First Kotlin Code"
                    ],
                    "whatToSearch": "Kotlin introduction for beginners why use Kotlin",
                    "preparationIntro": {
                        "intro": "Kotlin is a modern JVM language that powers Android and backend development. Before writing code, understand what it is, why teams adopt it, and how it fits into the ecosystem.",
                        "points": [
                            "Kotlin runs on the JVM and interoperates with Java.",
                            "It is the preferred language for Android development.",
                            "Follow the steps below to prepare."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Read the official Kotlin documentation to grasp the language basics",
                            "description": "Start by reading the official Kotlin documentation's 'Getting Started' section. Focus on how Kotlin compiles to JVM bytecode, its full interoperability with Java, and its core features like null safety, data classes, and coroutines. Take notes on the differences from Java: type inference, concise syntax, and the absence of checked exceptions. Then write a small comparison table of Java vs Kotlin for a simple class to internalize the conciseness. This foundational knowledge will help you understand why Kotlin is considered more productive and safer. Make sure to run the code examples locally to see the behavior firsthand.",
                            "whatToSearch": "Kotlin official documentation getting started",
                            "resources": [
                                {
                                    "title": "Getting Started",
                                    "url": "https://kotlinlang.org/docs/getting-started.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Explore real-world Kotlin use cases to see where it shines",
                            "description": "Investigate how Kotlin is applied in production. Look at Android development—Google's official support and modern UI with Jetpack Compose. Then explore backend frameworks: Spring Boot with Kotlin extensions, and Ktor for lightweight microservices. Also look into Kotlin Multiplatform (KMP) for sharing business logic across Android, iOS, and web. Read case studies from companies like Pinterest, Uber, or Netflix that adopted Kotlin, and watch conference talks to understand the pain points it solved. This context will help you decide which area to specialize in and motivate you to learn the features that are most relevant to your goals. After this research, write a short summary of three use cases you'd like to try building.",
                            "whatToSearch": "Kotlin real world use cases Android backend KMP",
                            "resources": [
                                {
                                    "title": "Why Kotlin",
                                    "url": "https://developer.android.com/kotlin",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Set up a simple Kotlin project and experiment with the REPL",
                            "description": "Create a minimal Kotlin project in IntelliJ IDEA (Community Edition is fine). Use the New Project wizard and select Kotlin. Run a 'Hello, World!' program to verify the setup. Then open the Kotlin REPL (Tools → Kotlin → Kotlin REPL) and start typing expressions like `val x = 10`, `x * 2`, or `\"Hello $x\"`. Observe how the REPL gives instant feedback, which is perfect for trying out syntax and experimenting with null safety. Also create a separate `.kt` file with a `main` function and practice running it. This hands‑on step ensures your environment is correctly configured and builds confidence to dive deeper into the language. Once comfortable, try modifying the program to use a simple function and call it from main.",
                            "whatToSearch": "Kotlin IntelliJ first project REPL tutorial",
                            "resources": [
                                {
                                    "title": "First Program",
                                    "url": "https://www.programiz.com/kotlin-programming/hello-world",
                                    "type": "article"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "What is Kotlin?",
                            "url": "https://kotlinlang.org/docs/getting-started.html",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "What is Kotlin?",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": [
                                "Explaining Kotlin's JVM Foundation",
                                "Comparing Kotlin and Java Syntax",
                                "Identifying Kotlin's Key Language Features"
                            ],
                            "description": "Kotlin is a modern programming language that runs on the Java Virtual Machine (JVM), which means you can use it anywhere Java is used. What makes it special is that it's designed to be more expressive and safer than Java while staying 100% interoperable. You can call Java code from Kotlin and vice versa, which is why many teams adopt it gradually. Kotlin removes a lot of boilerplate—no more getters and setters for simple data holders, no more semicolons, and type inference means you don't have to write types everywhere. It also tackles one of Java's biggest pain points: null references. In Kotlin, types are non-null by default, so you have to explicitly say when a variable can hold null. The language is open source, maintained by JetBrains (the company behind IntelliJ), and Google made it the official language for Android development back in 2017. If you've ever written Java, you'll notice Kotlin feels like a modernized version that lets you focus on what you want to do rather than how to do it.",
                            "whatToSearch": "Kotlin language overview JVM features",
                            "resources": [
                                {
                                    "title": "Kotlin Overview",
                                    "url": "https://www.geeksforgeeks.org/introduction-to-kotlin/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Why is Kotlin useful?",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": [
                                "Applying Null Safety to Prevent Crashes",
                                "Using Coroutines for Structured Concurrency",
                                "Leveraging Data Classes for Clean Models"
                            ],
                            "description": "Kotlin's main selling points are practicality and safety. The syntax is concise—what takes five lines in Java often takes one in Kotlin. For example, creating a simple data holder in Java requires you to write a class with fields, constructor, getters, setters, equals, hashCode, and toString. In Kotlin, `data class User(val name: String, val age: Int)` gives you all of that for free. Then there's null safety: you can't accidentally dereference a null because the compiler won't let you unless you explicitly handle the null case. This eliminates a whole class of runtime crashes. For concurrent programming, Kotlin provides coroutines, which let you write asynchronous code that looks like sequential code—no more callbacks or complex threading. These features make Kotlin a great fit for Android apps, backend services (with Spring Boot or Ktor), and even multiplatform projects where you share code between Android, iOS, and web. If you're working on a team, adopting Kotlin often leads to fewer bugs and faster development.",
                            "whatToSearch": "Benefits of using Kotlin over Java for Android and backend",
                            "resources": [
                                {
                                    "title": "Why Kotlin",
                                    "url": "https://developer.android.com/kotlin",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "What can you do with Kotlin?",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": [
                                "Building Android Apps with Kotlin and Jetpack",
                                "Developing Backend Services with Ktor or Spring Boot",
                                "Creating Multiplatform Projects with KMP"
                            ],
                            "description": "Kotlin is incredibly versatile. On Android, it's the go‑to language—you can build modern apps using Jetpack Compose, a declarative UI toolkit that's also written in Kotlin. For the backend, you have two main options: Spring Boot, which gives you a full‑featured framework with dependency injection and everything you'd expect from enterprise Java, but with Kotlin's cleaner syntax; or Ktor, a lightweight, asynchronous framework built from the ground up for Kotlin and coroutines. If you want to share code across platforms, Kotlin Multiplatform (KMP) lets you write business logic, networking, and data storage once and use it on Android, iOS, and the web while keeping platform‑specific UIs. You can even write Kotlin for JavaScript or compile it to native binaries (no JVM required) for scripting or command‑line tools. So whether you're building a mobile app, a microservice, or a cross‑platform solution, Kotlin has you covered.",
                            "whatToSearch": "Kotlin use cases Android backend multiplatform examples",
                            "resources": [
                                {
                                    "title": "Use Cases",
                                    "url": "https://kotlinlang.org/",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Setting up Kotlin Environment",
                    "goals": [
                        "mobile-dev",
                        "backend-dev",
                        "fullstack-dev",
                        "backend-interviews"
                    ],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": [
                        "Installing IntelliJ IDEA and Kotlin Plugin",
                        "Using the Kotlin REPL for Quick Experiments",
                        "Writing and Running a Kotlin Program"
                    ],
                    "whatToSearch": "how to install Kotlin and IntelliJ IDEA for beginners",
                    "preparationIntro": {
                        "intro": "Install the Kotlin compiler and IntelliJ IDEA (or another IDE). Run the REPL for quick tests and write your first Kotlin program.",
                        "points": [
                            "Install Kotlin via IntelliJ IDEA or the command-line compiler.",
                            "Use the REPL for quick experiments.",
                            "Create and run a main.kt file."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Download and install IntelliJ IDEA with Kotlin support",
                            "description": "Go to the JetBrains website and download IntelliJ IDEA Community Edition (free) or Ultimate (trial). Run the installer and ensure the Kotlin plugin is enabled (it's bundled by default). After installation, launch IntelliJ and create a new project: select 'Kotlin' under 'New Project', choose 'JVM | IDEA', and set the project name and location. Run the default 'Hello World' by clicking the green play button next to the main function. This verifies that everything is correctly installed. If you prefer the command line, install the JDK and then the Kotlin compiler via SDKMAN or Homebrew. The goal is to have a working environment where you can write and run Kotlin code without issues.",
                            "whatToSearch": "IntelliJ IDEA install Kotlin first project",
                            "resources": [
                                {
                                    "title": "Setup",
                                    "url": "https://www.geeksforgeeks.org/kotlin-environment-setup/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Practice using the Kotlin REPL for instant feedback",
                            "description": "Open the Kotlin REPL in IntelliJ: go to Tools → Kotlin → Kotlin REPL. Type expressions like `val name = \"Kotlin\"` and then `println(\"Hello, $name\")` and see the output immediately. Try arithmetic, string templates, and simple conditionals. The REPL is perfect for testing language features without creating files. If you prefer the terminal, run `kotlinc` to start the REPL. Spend 15 minutes experimenting: define a list, filter it, and map it. Notice how the REPL shows the result instantly, which helps in understanding how functions work. This step is not just about getting the REPL to run, but about using it as a learning tool to explore the language's behavior in a safe, interactive environment.",
                            "whatToSearch": "Kotlin REPL interactive shell tutorial",
                            "resources": [
                                {
                                    "title": "REPL",
                                    "url": "https://kotlinlang.org/docs/command-line.html#run-the-repl",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Create and run a standalone Kotlin file with a main function",
                            "description": "In IntelliJ, create a new Kotlin file named `Main.kt` under `src/main/kotlin`. Write a simple `main` function: `fun main() { println(\"Hello from Kotlin!\") }`. Run it by clicking the green triangle in the gutter. Observe the output in the run window. Then try compiling and running from the command line: navigate to the directory, run `kotlinc Main.kt -include-runtime -d Main.jar` and then `java -jar Main.jar`. This shows you both the IDE and command-line workflows. Also explore the project structure: `src/main/kotlin` is where your source files go. Understanding how to create, compile, and execute Kotlin code is essential before moving on to more complex topics. You can also experiment with adding a simple function and calling it from main to get comfortable with the basic structure.",
                            "whatToSearch": "Kotlin hello world program command line",
                            "resources": [
                                {
                                    "title": "First Program",
                                    "url": "https://www.programiz.com/kotlin-programming/hello-world",
                                    "type": "article"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Installation",
                            "url": "https://kotlinlang.org/docs/command-line.html",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Installing Kotlin and IntelliJ IDEA",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": [
                                "Setting Up IntelliJ IDEA with Kotlin Plugin",
                                "Installing Kotlin Compiler via SDKMAN",
                                "Verifying Installation with kotlin -version"
                            ],
                            "description": "The easiest way to start with Kotlin is to use IntelliJ IDEA, because it comes with Kotlin support out of the box. You can download the free Community Edition or the Ultimate trial. Once installed, create a new Kotlin project—just pick 'Kotlin' under 'New Project' and choose 'JVM | IDEA'. You don't need to install anything else; the IDE will handle it. If you prefer working from the command line, you'll need the Java Development Kit (JDK) and the Kotlin compiler (`kotlinc`). On macOS or Linux, you can use SDKMAN: `sdk install kotlin`. On Windows, there's an installer from the Kotlin website. After installation, verify with `kotlin -version`. Whichever path you choose, the goal is to have a working environment where you can write, compile, and run Kotlin code without friction.",
                            "whatToSearch": "install Kotlin IntelliJ IDEA Windows Mac Linux",
                            "resources": [
                                {
                                    "title": "Setup",
                                    "url": "https://www.geeksforgeeks.org/kotlin-environment-setup/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using Kotlin REPL",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": [
                                "Running Interactive Kotlin Shell",
                                "Testing Code Snippets Instantly",
                                "Exploring Language Features in REPL"
                            ],
                            "description": "The Kotlin REPL (Read‑Eval‑Print Loop) is like a playground where you can type code and see the result immediately. It's great for trying out small snippets without creating a whole project. In IntelliJ, you can open it from Tools → Kotlin → Kotlin REPL. Type `val numbers = listOf(1,2,3)`, then `numbers.map { it * 2 }` and you'll instantly see the result. You can define functions, test null safety, or experiment with string templates. The REPL also works from the command line: just run `kotlinc` and start typing. Use this tool whenever you're unsure how something works—it's a quick way to get feedback and learn by doing.",
                            "whatToSearch": "Kotlin REPL tutorial",
                            "resources": [
                                {
                                    "title": "REPL",
                                    "url": "https://kotlinlang.org/docs/command-line.html#run-the-repl",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Writing Your First Program",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": [
                                "Creating a Kotlin File with main Function",
                                "Compiling and Running Kotlin Code",
                                "Understanding Kotlin Project Structure"
                            ],
                            "description": "Every Kotlin program starts with a `main` function. Create a file called `Main.kt` and write `fun main() { println(\"Hello, World!\") }`. In IntelliJ, you can run it by clicking the green arrow next to the function. Under the hood, the Kotlin compiler turns your code into Java bytecode that runs on the JVM. If you want to run it from the terminal, use `kotlinc Main.kt -include-runtime -d Main.jar` to create a JAR file, then `java -jar Main.jar` to execute it. This is the basic cycle you'll repeat for every project. Understanding the project structure—especially the `src/main/kotlin` folder where your source files live—will help you navigate larger projects later.",
                            "whatToSearch": "Kotlin first program main function example",
                            "resources": [
                                {
                                    "title": "First Program",
                                    "url": "https://www.programiz.com/kotlin-programming/hello-world",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Variables and Data Types",
                    "goals": [
                        "mobile-dev",
                        "backend-dev",
                        "fullstack-dev",
                        "backend-interviews"
                    ],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": [
                        "Declaring Mutable and Immutable Variables",
                        "Working with Basic Types and Type Inference",
                        "Handling Nullable Types Safely"
                    ],
                    "whatToSearch": "Kotlin variables val var data types null safety explained",
                    "preparationIntro": {
                        "intro": "Kotlin uses val (immutable) and var (mutable) for variables. Basic types include Int, Long, Double, Boolean, Char, String. Null safety is built in—use ? for nullable types.",
                        "points": [
                            "Use val for read-only, var for mutable.",
                            "Understand Int, Long, Double, Boolean, Char, String.",
                            "Use ? for nullable types; use ?. and ?: for safe access."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Practice using val and var with type inference",
                            "description": "Create a new Kotlin file and declare a few variables: `val name = \"Kotlin\"` and `var count = 10`. Try reassigning `count` to a new value, then attempt to reassign `name` to see the compilation error. Use `println` to display them. Experiment with explicit types: `val version: String = \"1.9\"`. Notice how type inference works for numbers: `val num = 42` is Int, `val big = 100_000_000_000` is Long because it exceeds Int range. Then try declaring a variable without initialization: the compiler will complain. This exercise helps you internalize Kotlin's variable declaration rules. Also explore smart casts: after a null check, the variable is automatically treated as non-null. Write small functions that demonstrate these concepts, and run them to see the behavior.",
                            "whatToSearch": "Kotlin val var examples",
                            "resources": [
                                {
                                    "title": "Variables",
                                    "url": "https://www.geeksforgeeks.org/kotlin-variables/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Explore basic types and string templates",
                            "description": "Declare variables of different types: `val pi: Double = 3.14`, `val isEnabled: Boolean = true`, `val letter: Char = 'K'`. Convert between types: `val intVal = 10; val doubleVal = intVal.toDouble()`. Notice that Kotlin does not automatically widen types—you must call conversion functions. Then practice string templates: `val message = \"Value is $intVal and doubled is ${intVal * 2}\"`. Also use triple quotes for multi‑line strings: `val json = \"\"\"{\"key\":\"value\"}\"\"\".trimIndent()`. Observe how templates can embed any expression. Write a small program that reads user input (using `readln()`) and prints a formatted message. This will give you hands‑on experience with both basic types and the powerful string interpolation feature.",
                            "whatToSearch": "Kotlin data types string templates tutorial",
                            "resources": [
                                {
                                    "title": "Data Types",
                                    "url": "https://www.programiz.com/kotlin-programming/data-types",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Experiment with nullable types and safe calls",
                            "description": "Define a nullable variable: `var maybeString: String? = null`. Try to call `maybeString.length` — you'll get a compilation error because it's nullable. Use safe call: `maybeString?.length` returns null. Use the Elvis operator: `val len = maybeString?.length ?: 0`. Then use `let` for null checks: `maybeString?.let { println(it.length) }`. Also practice the `!!` operator (not recommended, but understand its effect). Write a function that takes a nullable parameter and returns the length or a default. This exercise is crucial because null safety is one of Kotlin's most valuable features. You'll see how the compiler guides you to handle null cases, dramatically reducing the risk of NullPointerException in production.",
                            "whatToSearch": "Kotlin null safety safe call Elvis operator",
                            "resources": [
                                {
                                    "title": "Null Safety",
                                    "url": "https://www.geeksforgeeks.org/kotlin-null-safety/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Understand type inference and when to use explicit types",
                            "description": "Write code that demonstrates Kotlin's type inference. Start with `val x = 42` and hover over `x` in your IDE to see it's inferred as `Int`. Do the same with `val y = 42L` – it becomes `Long`. Then create a function `fun double(n: Int) = n * 2` – the return type is inferred as `Int`. Now deliberately add explicit types: `val message: String = \"Hello\"`. Try to assign a value of the wrong type and see the error. In lambdas, Kotlin often infers parameter types from context, e.g., `list.map { it.toString() }`. This step will show you when the compiler can figure things out on its own and when you need to be explicit. Practice converting some code from explicit types to inferred types, and vice versa, to understand the trade‑offs.",
                            "whatToSearch": "Kotlin type inference examples",
                            "resources": [
                                {
                                    "title": "Type Inference",
                                    "url": "https://kotlinlang.org/docs/basic-types.html#type-inference",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Basic Types",
                            "url": "https://kotlinlang.org/docs/basic-types.html",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Using val and var",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": [
                                "Choosing val for Immutable References",
                                "Using var When Mutability is Needed",
                                "Understanding Read-Only vs Mutable"
                            ],
                            "description": "In Kotlin, you declare variables with either `val` or `var`. `val` stands for value—it's read‑only. Once you assign something to a `val`, you can't change it to point to a different object. This is not the same as `final` in Java; it's about the reference being immutable, not necessarily the object itself. `var` is mutable—you can reassign it. The rule of thumb is to use `val` by default, and only use `var` when you actually need to change the variable later. This practice leads to safer code, especially when working with concurrent code, because you eliminate accidental reassignments. For example, `val user = getUser()` makes it clear that `user` will always refer to the same object. If you later need to change it, you'd use `var`. Get into the habit of asking yourself: does this variable need to change? If not, make it a `val`.",
                            "whatToSearch": "Kotlin val vs var best practices",
                            "resources": [
                                {
                                    "title": "Variables",
                                    "url": "https://www.geeksforgeeks.org/kotlin-variables/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Understanding Basic Types",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": [
                                "Working with Numbers and Strings",
                                "Using Type Inference for Concise Code",
                                "Converting Between Numeric Types"
                            ],
                            "description": "Kotlin's basic types are similar to Java's but with some important differences. You have `Int`, `Long`, `Double`, `Float`, `Boolean`, `Char`, and `String`. Unlike Java, these are not primitives—they're objects, but the compiler optimizes them where possible. One big difference: Kotlin does not automatically widen numbers. If you have an `Int` and want to assign it to a `Long`, you must call `toLong()` explicitly. This prevents subtle bugs. For strings, you can use templates like `\"Hello, $name\"` or `\"Sum: ${a + b}\"`, which are much cleaner than concatenation. Also, multi‑line strings with triple quotes let you embed quotes and line breaks naturally. Understanding how these types work is the foundation for everything else you'll build.",
                            "whatToSearch": "Kotlin data types explained",
                            "resources": [
                                {
                                    "title": "Data Types",
                                    "url": "https://www.programiz.com/kotlin-programming/data-types",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using Type Inference",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": [
                                "Letting Compiler Infer Types",
                                "When to Explicitly Specify Types",
                                "Type Inference in Lambdas"
                            ],
                            "description": "One of Kotlin's most convenient features is type inference. You can write `val x = 42` and the compiler knows `x` is an `Int`. This reduces clutter without sacrificing safety. You only need to specify the type when it's not obvious, for example, if you want a `Long` but the literal is `42` (so you'd write `val x: Long = 42`). In function parameters and return types, you can often omit the return type for single‑expression functions: `fun double(x: Int) = x * 2` infers `Int`. In lambdas, you can use the implicit parameter `it` when there's only one parameter, which makes code like `list.map { it * 2 }` very concise. However, sometimes being explicit improves readability, especially in public APIs. Learn to strike the balance: let the compiler do the work when it's clear, but add types when they help understanding.",
                            "whatToSearch": "Kotlin type inference examples",
                            "resources": [
                                {
                                    "title": "Type Inference",
                                    "url": "https://kotlinlang.org/docs/basic-types.html#type-inference",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Understanding Null Safety",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": [
                                "Handling Nullable Types with ?",
                                "Using Safe Call (?.) and Elvis (?:)",
                                "Avoiding !! Operator"
                            ],
                            "description": "Null safety is Kotlin's killer feature. In Java, any reference can be null, leading to the dreaded `NullPointerException`. Kotlin flips the default: references cannot be null unless you explicitly mark them with `?`. So `var name: String` cannot hold null, while `var name: String?` can. To safely access a nullable value, you use the safe call operator `?.` which returns null if the receiver is null, and then you can chain calls: `person?.address?.city`. The Elvis operator `?:` provides a default: `val length = name?.length ?: 0`. For blocks that should only run if the value is not null, use `let`: `name?.let { println(it.length) }`. The `!!` operator forces a null check and throws an exception if the value is null—use it sparingly, only when you're absolutely sure. By forcing you to handle nulls at compile time, Kotlin makes your code more robust and eliminates a whole class of runtime crashes.",
                            "whatToSearch": "Kotlin null safety tutorial",
                            "resources": [
                                {
                                    "title": "Null Safety",
                                    "url": "https://www.geeksforgeeks.org/kotlin-null-safety/",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Operators and Expressions",
                    "goals": [
                        "mobile-dev",
                        "backend-dev",
                        "fullstack-dev",
                        "backend-interviews"
                    ],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": [
                        "Using Arithmetic and Comparison Operators",
                        "Building Strings with Templates",
                        "Working with Multi‑line Raw Strings"
                    ],
                    "whatToSearch": "Kotlin operators arithmetic comparison string templates",
                    "preparationIntro": {
                        "intro": "Kotlin has arithmetic (+, -, *, /, %), comparison (==, !=, <, >), and logical (&&, ||, !) operators. String templates embed values with $ and ${} for expressions.",
                        "points": [
                            "Use arithmetic and comparison operators.",
                            "Combine conditions with &&, ||, !.",
                            "Use $name and ${expr} in strings."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Practice arithmetic, comparison, and logical operators",
                            "description": "Write a program that performs basic arithmetic: `val sum = 10 + 5`, `val product = 6 * 7`, `val division = 10 / 3` (observe integer division). Try modulo: `10 % 3`. Use comparison operators: `val isGreater = 10 > 5`, `val isEqual = (10 == 10)`. Combine conditions with `&&` and `||`: `val result = (x > 0) && (y < 10)`. Also test the `in` operator with ranges: `val inRange = 5 in 1..10`. Experiment with the `===` identity operator to compare references. Write small conditional expressions using these operators to see how they behave. This hands‑on will give you a solid grasp of Kotlin's operator semantics.",
                            "whatToSearch": "Kotlin arithmetic comparison operators examples",
                            "resources": [
                                {
                                    "title": "Arithmetic",
                                    "url": "https://www.programiz.com/kotlin-programming/operators",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Experiment with string templates and raw strings",
                            "description": "Declare variables `val name = \"Kotlin\"` and `val version = 1.9`. Create strings using templates: `val message = \"Welcome to $name $version!\"`. Use expressions: `val result = \"Sum: ${2 + 3}\"`. Then create a multi‑line string using triple quotes: `val multiline = \"\"\"\n    This is a\n    multi-line\n    string\n\"\"\".trimIndent()`. Try including quotes and special characters without escaping. Use `trimMargin()` with a custom prefix to align text. Also practice building a small JSON string or SQL query with raw strings. This exercise will show you how Kotlin makes string handling much cleaner than in many other languages.",
                            "whatToSearch": "Kotlin string templates raw strings examples",
                            "resources": [
                                {
                                    "title": "String Templates",
                                    "url": "https://kotlinlang.org/docs/strings.html#string-templates",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Dive into comparison operators and logical short‑circuiting",
                            "description": "Write code that compares different types: `val a = 5; val b = 5; println(a == b)` (true). Compare strings: `val s1 = \"hello\"; val s2 = \"hello\"; println(s1 == s2)` (true). Note that `==` in Kotlin is equivalent to `equals` in Java, while `===` checks reference identity. Now test short‑circuiting: define a function `fun expensiveCheck(): Boolean { println(\"expensive\"); return true }`. Then do `val result = false && expensiveCheck()`—the expensive function won't run. Similarly, with `||`, if the first condition is true, the second won't run. This is important for safe null checks like `if (s != null && s.length > 0)`. Also experiment with the `in` operator: `val range = 1..10; println(5 in range)` (true).",
                            "whatToSearch": "Kotlin comparison logical operators short circuit",
                            "resources": [
                                {
                                    "title": "Comparison",
                                    "url": "https://www.geeksforgeeks.org/kotlin-operators/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Work with multi‑line strings and advanced string features",
                            "description": "Create a multi‑line string using triple quotes and experiment with `trimIndent()` and `trimMargin()`. For example: `val sql = \"\"\"SELECT * FROM users WHERE name = \"Alice\"\"\"\".trimIndent()`. Then try `trimMargin(\"|\")` with a margin prefix: `val text = \"\"\"|Line 1\n|Line 2\"\"\".trimMargin()`. Notice how you can still use string templates inside triple‑quoted strings: `val lang = \"Kotlin\"; val msg = \"\"\"Hello, $lang!\"\"\"`. This is extremely useful when you need to embed code, JSON, or SQL in your source code without escaping quotes or managing newlines manually. Practice by writing a small HTML snippet or a JSON object using raw strings.",
                            "whatToSearch": "Kotlin multiline string trimIndent example",
                            "resources": [
                                {
                                    "title": "Strings",
                                    "url": "https://kotlinlang.org/docs/strings.html#string-literals",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Operators",
                            "url": "https://kotlinlang.org/docs/keyword-reference.html#operators-and-special-symbols",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Using Arithmetic Operators",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": [
                                "Performing Basic Math Operations",
                                "Handling Integer Division",
                                "Converting Types for Division"
                            ],
                            "description": "Kotlin's arithmetic operators (`+`, `-`, `*`, `/`, `%`) work just like in most languages, but there's a catch: integer division truncates the fractional part. For example, `7 / 2` gives `3`, not `3.5`. If you want a floating‑point result, you need to convert one of the operands: `7.toDouble() / 2` or `7 / 2.0`. Kotlin doesn't automatically widen numbers, so mixing types requires explicit conversion. The modulo operator `%` returns the remainder, and it works with negative numbers, keeping the sign of the dividend. There are also bitwise operators (`shl`, `shr`, `and`, `or`, `xor`, `inv`) for integer types, but you'll use them less often. Knowing these nuances will help you avoid surprises when doing calculations.",
                            "whatToSearch": "Kotlin arithmetic operators division modulo",
                            "resources": [
                                {
                                    "title": "Arithmetic",
                                    "url": "https://www.programiz.com/kotlin-programming/operators",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using Comparison and Logical Operators",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": [
                                "Comparing Values with == and !=",
                                "Combining Conditions with && and ||",
                                "Checking Membership with in"
                            ],
                            "description": "Kotlin's comparison operators (`==`, `!=`, `<`, `>`, `<=`, `>=`) work as expected. The important difference from Java is that `==` and `!=` are translated to `equals()` calls for objects, so you don't need to worry about null safety—it's handled automatically. For reference equality, you use `===` and `!==`. Logical operators (`&&`, `||`, `!`) use short‑circuit evaluation: if the left side of `&&` is false, the right side isn't evaluated; similarly for `||` if the left side is true. This is handy for null checks: `if (s != null && s.length > 0)`. The `in` operator checks membership in a range or collection: `if (x in 1..10)`. Combine these to write expressive conditions without a lot of noise.",
                            "whatToSearch": "Kotlin comparison logical operators short circuit",
                            "resources": [
                                {
                                    "title": "Comparison",
                                    "url": "https://www.geeksforgeeks.org/kotlin-operators/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using String Templates",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": [
                                "Embedding Variables with $",
                                "Evaluating Expressions with ${}",
                                "Formatting Strings Readably"
                            ],
                            "description": "String templates are one of Kotlin's most convenient features. Instead of concatenating strings with `+`, you can embed expressions directly inside the string using `$`. For simple variables, use `$variable`. For expressions, wrap them in `${}`: `\"The sum is ${a + b}\"`. This works inside both double‑quoted and triple‑quoted strings. You can also call functions: `\"Length: ${name.length}\"`. Templates make the code cleaner and reduce the chance of missing spaces. They also avoid the need for `StringBuilder` in many cases. When you need a literal `$` character, escape it with `\\$`. Mastering string templates will make your logging, output, and text construction much more readable.",
                            "whatToSearch": "Kotlin string templates examples",
                            "resources": [
                                {
                                    "title": "String Templates",
                                    "url": "https://kotlinlang.org/docs/strings.html#string-templates",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Using Multi-line and Raw Strings",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": [
                                "Writing Multi-line Text with \"\"\"",
                                "Removing Indentation with trimIndent",
                                "Preserving Special Characters"
                            ],
                            "description": "Kotlin's raw strings are delimited by triple quotes `\"\"\"`. They allow you to include line breaks and quotes without escaping. This is perfect for JSON, SQL, HTML, or any text that contains a lot of special characters. For example, `val json = \"\"\"{\"name\": \"Alice\", \"age\": 30}\"\"\"` is clean and readable. By default, the raw string includes the indentation you use in your code. To remove leading whitespace, you can call `trimIndent()` or `trimMargin(\"|\")` to align the text nicely. You can still use string templates inside raw strings, so they remain dynamic. This feature alone makes Kotlin much nicer for writing embedded DSLs or large blocks of text.",
                            "whatToSearch": "Kotlin multiline string trimIndent example",
                            "resources": [
                                {
                                    "title": "Strings",
                                    "url": "https://kotlinlang.org/docs/strings.html#string-literals",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            "section": 2,
            "title": "Control Flow & Functions",
            "description": "Conditional Logic and Function Basics",
            "topics": [
                {
                    "title": "Controlling Flow with Conditionals",
                    "goals": [
                        "mobile-dev",
                        "backend-dev",
                        "fullstack-dev",
                        "backend-interviews"
                    ],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": [
                        "Writing Conditional Expressions with if",
                        "Replacing Switch with when",
                        "Using when for Exhaustive Matching"
                    ],
                    "whatToSearch": "Kotlin if vs when expression examples",
                    "preparationIntro": {
                        "intro": "Kotlin uses if and when for control flow. if is an expression—it returns a value. when replaces switch and can match types, ranges, and conditions.",
                        "points": [
                            "if returns a value; use it as an expression.",
                            "when handles multiple branches; no break needed.",
                            "Use when for exhaustive matching."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Practice using if as an expression in real code",
                            "description": "Open your Kotlin project and create a small function that takes two integers and returns the larger one using an if expression. Write `fun max(a: Int, b: Int) = if (a > b) a else b`. Then modify it to also handle a third parameter using nested if expressions. Observe how the compiler forces you to cover both branches because if is an expression that must produce a value. Next, try using if inside a string template: `println(\"The max is ${if (a > b) a else b}\")`. This helps you see how if expressions can be embedded anywhere a value is expected. Compare this with the Java ternary operator and note how Kotlin's approach is more readable, especially when branches contain blocks with multiple statements. Finally, refactor a small piece of code that uses an if-else statement to use an if expression and assign the result to a val. This will solidify the concept that in Kotlin, if is not just a statement but a way to compute values cleanly.",
                            "whatToSearch": "Kotlin if expression examples",
                            "resources": [
                                {
                                    "title": "If Expression",
                                    "url": "https://www.geeksforgeeks.org/kotlin-if-else-expression/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Experiment with when expressions for multiple conditions",
                            "description": "Create a function that takes a number and returns a string describing it using a when expression. Start with simple cases: `when (number) { 0 -> \"zero\" 1,2 -> \"small\" else -> \"other\" }`. Then extend it to use ranges: `in 10..100 -> \"between ten and hundred\"`. After that, try using when without an argument: `when { number < 0 -> \"negative\" number == 0 -> \"zero\" else -> \"positive\" }`. This form is great for complex boolean conditions. Also experiment with type checks: create a function that accepts `Any` and uses `is` to branch on different types. Notice how when is exhaustive when you use sealed classes or enums—the compiler warns you if you miss a branch. Write a small program that reads a user input (like a grade letter) and maps it to a description using when. Observe that you don't need break statements, and you can combine multiple conditions with commas. This hands‑on practice will make when feel natural and powerful.",
                            "whatToSearch": "Kotlin when expression multiple conditions",
                            "resources": [
                                {
                                    "title": "when",
                                    "url": "https://www.programiz.com/kotlin-programming/when-expression",
                                    "type": "article"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Conditionals",
                            "url": "https://kotlinlang.org/docs/control-flow.html",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Using if as Expression",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": [
                                "Writing Conditional Expressions with if",
                                "Replacing Ternary Operator with if",
                                "Returning Values from if Blocks"
                            ],
                            "description": "In Kotlin, `if` is not just a statement—it's an expression that returns a value. That means you can write `val result = if (condition) a else b` directly, without needing a separate ternary operator. Each branch can be a single expression or a block; if you use a block, the last expression in the block becomes the result. This forces you to handle both sides explicitly, reducing the chance of missing an `else`. It also makes your code more concise and functional. For example, you can inline an `if` inside a string template or when assigning to a `val`. This feature encourages writing immutable variables because you can compute the value in one go. It's a small change from Java, but it leads to cleaner, more predictable code.",
                            "whatToSearch": "Kotlin if expression ternary alternative",
                            "resources": [
                                {
                                    "title": "If Expression",
                                    "url": "https://www.geeksforgeeks.org/kotlin-if-else-expression/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using when Expression",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": [
                                "Replacing Switch with when",
                                "Matching Ranges and Types",
                                "Creating Exhaustive Conditional Logic"
                            ],
                            "description": "The `when` expression is Kotlin's replacement for the `switch` statement, but it's far more powerful. You can match against constants, ranges (`in 1..10`), types (`is String`), or even arbitrary boolean conditions. There's no fall‑through—each branch runs only its own code and then exits. You can combine multiple values with commas, and you can use `when` as an expression (returning a value) or as a statement. When used with sealed classes or enums, the compiler ensures you've covered all possible cases, so you can omit the `else` branch. This makes `when` a safe and expressive tool for branching. It also supports smart casts: inside a branch like `is String`, the variable is automatically cast to `String`, saving you from manual casting. Mastering `when` will make your conditionals much cleaner.",
                            "whatToSearch": "Kotlin when expression examples",
                            "resources": [
                                {
                                    "title": "when",
                                    "url": "https://www.programiz.com/kotlin-programming/when-expression",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Repeating Logic with Loops",
                    "goals": [
                        "mobile-dev",
                        "backend-dev",
                        "fullstack-dev",
                        "backend-interviews"
                    ],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": [
                        "Iterating with Ranges and Progressions",
                        "Using while and do-while for Dynamic Loops",
                        "Controlling Loops with break and continue"
                    ],
                    "whatToSearch": "Kotlin for loop while do-while ranges step",
                    "preparationIntro": {
                        "intro": "Use for to iterate over ranges, collections, or indices. Use while and do-while for condition-based repetition. break and continue control loop flow.",
                        "points": [
                            "for (i in 1..10) or for (item in list).",
                            "while and do-while for condition-based loops.",
                            "break exits; continue skips to next iteration."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Iterate with for loops and ranges in real examples",
                            "description": "Create a Kotlin file and write a loop that prints numbers from 1 to 10 using `for (i in 1..10)`. Then modify it to print only even numbers using `step 2`. Next, print numbers from 10 down to 1 with `downTo`. Then use `until` to print 1 to 9. After that, create a list of strings, e.g., `val fruits = listOf(\"apple\", \"banana\", \"cherry\")`, and iterate over it with `for (fruit in fruits)`. Also try iterating with index using `for ((index, fruit) in fruits.withIndex())`. Write a function that sums all elements of a list using a for loop. Then try using a range to loop over array indices: `for (i in array.indices)`. Experiment with nested loops, e.g., printing multiplication tables. Observe how Kotlin's `for` loop works with any object that provides an iterator, which makes it very flexible. Pay attention to the difference between inclusive and exclusive ranges, and practice using `step`, `downTo`, and `until` to control the iteration direction and step size. This hands‑on will make you comfortable with the various forms of `for`.",
                            "whatToSearch": "Kotlin for loop range step examples",
                            "resources": [
                                {
                                    "title": "For Loop",
                                    "url": "https://www.geeksforgeeks.org/kotlin-for-loop/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Use while and do-while for condition‑based loops",
                            "description": "Implement a simple guessing game where the program picks a number and the user guesses until correct, using a `while` loop. Write it first with `while (guess != secret)`. Then modify it to use a `do-while` loop so the user always gets at least one guess. Observe how `do-while` guarantees the loop body runs once even if the condition is false initially. Next, write a loop that reads input until the user types \"quit\" using `while (input != \"quit\")`. Practice using loops for retry logic, e.g., retrying a network request up to 3 times with a `while` loop and a counter. Also create a loop that processes a queue (e.g., a mutable list) until it's empty: `while (queue.isNotEmpty()) { val item = queue.removeFirst() }`. These exercises will help you understand when to use while vs do-while and how to control loop execution based on dynamic conditions. Pay attention to infinite loops—make sure your condition eventually becomes false or you use `break` to exit.",
                            "whatToSearch": "Kotlin while do-while loop examples",
                            "resources": [
                                {
                                    "title": "While Loop",
                                    "url": "https://www.programiz.com/kotlin-programming/while-loop",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Control loops with break and continue in nested scenarios",
                            "description": "Write a loop that iterates over numbers 1 to 10 and stops when it encounters the first number divisible by 5 using `break`. Then write a loop that skips printing numbers that are multiples of 3 using `continue`. Next, create nested loops: an outer loop for rows (1..5) and an inner loop for columns (1..5). Use `break` to exit only the inner loop when a condition is met, and observe how the outer loop continues. Then use labeled breaks: label `outer@ for (i in 1..5) { for (j in 1..5) { if (i * j > 10) break@outer } }` to exit both loops. Similarly, practice labeled continue to skip the current iteration of an outer loop. Write a function that searches a 2D array and returns the first occurrence of a value, using labeled break to exit both loops when found. These exercises will give you precise control over loop flow and help you avoid common pitfalls like accidentally breaking the wrong loop.",
                            "whatToSearch": "Kotlin break continue labeled loops",
                            "resources": [
                                {
                                    "title": "Break Continue",
                                    "url": "https://kotlinlang.org/docs/returns.html",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Loops",
                            "url": "https://kotlinlang.org/docs/control-flow.html#for-loops",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Using for Loops and Ranges",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": [
                                "Iterating with Ranges and Progressions",
                                "Looping Through Collections with for",
                                "Using step, downTo, and until"
                            ],
                            "description": "Kotlin's `for` loop is designed to work with ranges, collections, and anything that provides an iterator. The syntax `for (i in 1..10)` iterates from 1 to 10 inclusive. If you need an exclusive end, use `until`: `1 until 10`. You can iterate backwards with `downTo` and control the step with `step`. For collections, you can simply write `for (item in list)` or access indices with `for ((index, item) in list.withIndex())`. The `for` loop is not a traditional C‑style loop with an index variable; it's a 'for‑each' style, which makes it less error‑prone and more readable. Because ranges are first‑class citizens, you can use them directly in loops, and you can also combine them with `step` to skip elements. This style eliminates off‑by‑one errors and makes your intent clear.",
                            "whatToSearch": "Kotlin for loop range step downTo",
                            "resources": [
                                {
                                    "title": "For Loop",
                                    "url": "https://www.geeksforgeeks.org/kotlin-for-loop/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using while and do-while",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": [
                                "Writing Condition‑Controlled Loops",
                                "Choosing Between while and do-while",
                                "Implementing Retry and Input Loops"
                            ],
                            "description": "The `while` and `do-while` loops are used when you don't know how many iterations you'll need. `while (condition)` checks the condition before each iteration; if it's false initially, the body never runs. `do { } while (condition)` runs the body once before checking, so it always runs at least once. This is useful for menus, input validation, or retry logic. In Kotlin, these loops work just like in other languages, but you can combine them with `break` and `continue` to fine‑tune the flow. Use `while` when the condition is about stopping, and `do-while` when you need to perform an action before the condition makes sense. For example, reading user input until they enter a valid number is a classic use of `do-while`.",
                            "whatToSearch": "Kotlin while do-while loop differences",
                            "resources": [
                                {
                                    "title": "While Loop",
                                    "url": "https://www.programiz.com/kotlin-programming/while-loop",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using break and continue",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": [
                                "Exiting Loops Early with break",
                                "Skipping Iterations with continue",
                                "Controlling Nested Loops with Labels"
                            ],
                            "description": "`break` terminates the nearest enclosing loop, while `continue` skips the rest of the current iteration and moves to the next. For nested loops, you can use labels to specify which loop to break or continue. For example, `outer@ for (i in 1..5) { for (j in 1..5) { if (i * j > 10) break@outer } }` exits both loops when the condition is met. Labels are also useful for breaking out of a loop from inside a lambda. However, overusing `break` and `continue` can make code harder to follow, so use them sparingly. They're best when you need to stop early after finding a result, or when you want to skip some items without complicating the loop condition.",
                            "whatToSearch": "Kotlin break continue labeled loops",
                            "resources": [
                                {
                                    "title": "Break Continue",
                                    "url": "https://kotlinlang.org/docs/returns.html",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Creating and Using Functions",
                    "goals": [
                        "mobile-dev",
                        "backend-dev",
                        "fullstack-dev",
                        "backend-interviews"
                    ],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": [
                        "Defining Functions with fun",
                        "Using Default and Named Arguments",
                        "Writing Single‑Expression Functions"
                    ],
                    "whatToSearch": "Kotlin function syntax default arguments single expression",
                    "preparationIntro": {
                        "intro": "Define functions with fun. Use parameters with optional defaults and named arguments. Single-expression functions use = for conciseness.",
                        "points": [
                            "fun name(params): ReturnType { }",
                            "Default and named arguments reduce overloads.",
                            "Single-expression: fun double(x: Int) = x * 2"
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Define and call functions with various parameter types",
                            "description": "Create a Kotlin file and define a simple function `fun greet(name: String): String = \"Hello, $name\"`. Call it from `main`. Then define a function with multiple parameters, e.g., `fun add(a: Int, b: Int): Int = a + b`. Practice passing different arguments. Next, create a function that returns `Unit` (no return value) and has side effects, like `fun log(message: String) { println(\"[LOG] $message\") }`. Observe how you can omit the return type for `Unit`. Then try using varargs: `fun printAll(vararg strings: String) { for (s in strings) println(s) }`. Call it with multiple strings. Also experiment with functions inside other functions (local functions) to encapsulate logic. This hands‑on will help you understand the syntax and flexibility of function definitions in Kotlin, including how they differ from Java methods (e.g., top‑level functions, default visibility). Write a few utility functions and call them from different parts of your code to get comfortable with the `fun` keyword and the parameter syntax.",
                            "whatToSearch": "Kotlin function definition examples",
                            "resources": [
                                {
                                    "title": "Function Basics",
                                    "url": "https://www.geeksforgeeks.org/kotlin-functions/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Use default and named arguments to reduce overloads",
                            "description": "Define a function `fun sendMessage(to: String, subject: String = \"No subject\", body: String = \"\")`. Call it with only `to`, then with `to` and `subject`, and finally with all three. Notice how default values allow you to omit parameters. Then try named arguments: `sendMessage(to = \"alice@example.com\", body = \"Hello\", subject = \"Greeting\")`. Observe that order doesn't matter when you use names. This is especially useful when a function has many parameters with defaults, as you can specify only the ones you want to change. Also practice mixing positional and named arguments—remember that all positional arguments must come first. Write a function that configures a user profile with default values, and then override only a few fields using named arguments. This technique eliminates the need for multiple overloaded versions of the same function, making your API cleaner and more expressive. You'll see how Kotlin's default and named arguments are a big step up from Java's method overloading.",
                            "whatToSearch": "Kotlin default named arguments tutorial",
                            "resources": [
                                {
                                    "title": "Default Args",
                                    "url": "https://kotlinlang.org/docs/functions.html#default-arguments",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Write single‑expression functions for simple logic",
                            "description": "Take a simple function that returns a value and rewrite it as a single‑expression function: `fun square(x: Int) = x * x`. Notice you can omit the curly braces and the `return` keyword. The return type is inferred. Practice writing several such functions: `fun isEven(x: Int) = x % 2 == 0`, `fun max(a: Int, b: Int) = if (a > b) a else b`. This syntax is ideal for one‑liner functions and makes code more concise. Then combine single‑expression functions with other constructs, e.g., `fun factorial(n: Int): Int = if (n <= 1) 1 else n * factorial(n - 1)`. See how you can use if expressions directly as the body. Also try using `when` in a single‑expression body. This style is heavily used in Kotlin for utility functions and DSLs. Compare the readability of a multi‑line block version vs. the single‑expression version. You'll find that for simple transformations, the expression form is much cleaner and easier to scan.",
                            "whatToSearch": "Kotlin single expression function",
                            "resources": [
                                {
                                    "title": "Expression Functions",
                                    "url": "https://www.geeksforgeeks.org/kotlin-single-expression-function/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Explore function parameters and return types in depth",
                            "description": "Write a function that takes a nullable parameter: `fun printLength(s: String?) { println(s?.length ?: 0) }`. Then write a function that returns a nullable type: `fun findUser(id: Int): User? { ... }`. Practice using `Unit` for functions that don't return a meaningful value. Also experiment with `vararg` parameters: `fun sum(vararg numbers: Int): Int = numbers.sum()`. Call it with different numbers of arguments. Next, define a function with an optional parameter that has a default value that calls another function: `fun log(level: String = defaultLevel()) { ... }`. Understand how default values are evaluated at each call. Also look at function visibility: top‑level functions are public by default, but you can use `private` to restrict visibility to the file. Write some functions with different return types and parameter combinations, and call them from `main` to ensure you understand the syntax. This will give you a solid grasp of how to design function signatures effectively.",
                            "whatToSearch": "Kotlin function parameters vararg nullable",
                            "resources": [
                                {
                                    "title": "Parameters",
                                    "url": "https://www.programiz.com/kotlin-programming/functions",
                                    "type": "article"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Functions",
                            "url": "https://kotlinlang.org/docs/functions.html",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Defining Functions with fun",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": [
                                "Using fun Keyword for Functions",
                                "Creating Top‑Level and Member Functions",
                                "Understanding Function Scope"
                            ],
                            "description": "In Kotlin, you define functions with the `fun` keyword. The syntax is straightforward: `fun name(parameters): ReturnType { body }`. Parameters are declared as `name: Type`, and the return type is optional if the function is a single‑expression body (using `=`) or if it returns `Unit`. One of the nicest things is that you can define functions at the top level—no need to wrap them in a class. This reduces boilerplate and makes utility functions easy to share. You can also define functions inside other functions (local functions) to encapsulate logic that's only needed within that scope. Functions are `public` by default, but you can use `private`, `internal`, or `protected` to control visibility. Understanding these basics will help you write modular, reusable code from the start.",
                            "whatToSearch": "Kotlin fun function definition syntax",
                            "resources": [
                                {
                                    "title": "Function Basics",
                                    "url": "https://www.geeksforgeeks.org/kotlin-functions/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using Parameters and Return Types",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": [
                                "Declaring Parameter Types",
                                "Specifying Return Types with Colon",
                                "Using vararg and Unit"
                            ],
                            "description": "Function parameters are specified with a name followed by a colon and the type, like `name: String`. They are immutable by default—you can't reassign them inside the function. If you need a mutable copy, you can create a local `var`. Return types are written after a colon, e.g., `: Int`. For functions that don't return a meaningful value, you can use `Unit` (which is similar to `void` in Java) or simply omit the return type. Kotlin also supports `vararg` parameters, allowing you to pass any number of arguments of the same type. Inside the function, a `vararg` parameter behaves like an array. You can also spread an existing array with the `*` operator. Understanding these concepts will let you write flexible and safe function signatures.",
                            "whatToSearch": "Kotlin function parameters return type examples",
                            "resources": [
                                {
                                    "title": "Parameters",
                                    "url": "https://www.programiz.com/kotlin-programming/functions",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using Default and Named Arguments",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": [
                                "Providing Default Values for Parameters",
                                "Calling Functions with Named Arguments",
                                "Eliminating Overloads"
                            ],
                            "description": "Kotlin allows you to specify default values for function parameters. For example, `fun greet(name: String, greeting: String = \"Hello\") = \"$greeting, $name\"`. This means you can call the function with just the first argument, and the default is used for the second. This eliminates the need for many overloaded functions. Additionally, you can use named arguments when calling the function: `greet(greeting = \"Hi\", name = \"Alice\")` — the order doesn't matter. Named arguments make your code more self‑documenting and let you skip parameters that have defaults. Combining defaults with named arguments gives you a powerful way to design APIs with many optional parameters without making callers write cumbersome code.",
                            "whatToSearch": "Kotlin default named arguments tutorial",
                            "resources": [
                                {
                                    "title": "Default Args",
                                    "url": "https://kotlinlang.org/docs/functions.html#default-arguments",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Using Single-Expression Functions",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": [
                                "Writing Concise Functions with =",
                                "Omitting Return Type Inference",
                                "Combining with Conditional Expressions"
                            ],
                            "description": "When a function body consists of a single expression, you can write it concisely using `=`. For example, `fun double(x: Int) = x * 2`. The curly braces and `return` keyword are omitted, and the return type is inferred from the expression. This style is not just shorter; it also makes the function declarative. You can use any expression, including `if` and `when`. For instance, `fun max(a: Int, b: Int) = if (a > b) a else b`. Single‑expression functions are idiomatic in Kotlin, especially for simple transformations and utility methods. They reduce visual clutter and make it easier to see what the function does at a glance. As you become more comfortable, you'll find yourself reaching for this form often.",
                            "whatToSearch": "Kotlin single expression function examples",
                            "resources": [
                                {
                                    "title": "Expression Functions",
                                    "url": "https://www.geeksforgeeks.org/kotlin-single-expression-function/",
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
            "title": "Collections & Arrays",
            "description": "Working with Data Structures",
            "topics": [
                {
                    "title": "Working with Collections",
                    "goals": [
                        "mobile-dev",
                        "backend-dev",
                        "fullstack-dev",
                        "backend-interviews"
                    ],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": [
                        "Creating and Using Lists, Sets, Maps",
                        "Choosing Between Arrays and Collections",
                        "Applying Lazy Sequences for Performance"
                    ],
                    "whatToSearch": "Kotlin collections tutorial List Set Map examples",
                    "preparationIntro": {
                        "intro": "Kotlin provides List, Set, Map, and Arrays. Arrays use arrayOf, IntArray, etc. Sequences enable lazy evaluation for chained operations. Use collection operations: filter, map, forEach for transformations.",
                        "points": [
                            "listOf, setOf, mapOf for read-only.",
                            "arrayOf, IntArray for fixed-size arrays; prefer List for most cases.",
                            "Sequence for lazy pipelines; asSequence() for performance."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create and manipulate lists, sets, and maps in different scenarios",
                            "description": "Start by creating a list of numbers using `listOf(1,2,3)` and a mutable list with `mutableListOf(4,5,6)`. Practice adding, removing, and accessing elements. Then create a set of unique strings with `setOf(\"apple\",\"banana\",\"apple\")`—observe duplicates are dropped. Use `mutableSetOf` to add and remove items. For maps, create a simple map of country codes to names using `mapOf(\"US\" to \"United States\", \"IN\" to \"India\")`. Practice accessing values with `map[\"US\"]` and iterating with `for ((code, name) in map)`. Next, convert a list to a set to remove duplicates, and a set back to a list. Explore the `to` function for creating pairs. Also try using `groupBy` on a list of objects to produce a map. Finally, combine these collections in a small program: read a list of words, count frequencies with a mutable map, and print the results. This will give you a solid foundation for working with Kotlin’s collection types in real code.",
                            "whatToSearch": "Kotlin list set map examples",
                            "resources": [
                                {
                                    "title": "Collections Basics",
                                    "url": "https://www.geeksforgeeks.org/kotlin-collections/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Experiment with arrays and their performance characteristics",
                            "description": "Create an array of integers using `arrayOf(1,2,3)` and a primitive array with `intArrayOf(4,5,6)`. Access and modify elements by index, e.g., `arr[0] = 10`. Note that arrays have fixed size; if you need a resizable collection, use a `MutableList`. Compare memory and speed: create a large list of 1 million integers using `List(1_000_000) { it }` and the equivalent array using `IntArray(1_000_000) { it }`. Use `measureTimeMillis` to see the difference in operations like summing all elements. Practice converting between arrays and lists with `toList()` and `toTypedArray()`. Also explore the `Array` constructor that takes a size and a lambda, useful for initializing arrays with complex logic. Understand that for numeric heavy processing, primitive arrays (`IntArray`, `DoubleArray`) can be more efficient. Write a small benchmark that processes a large array and its list equivalent to appreciate the trade‑offs. This step will help you decide when to use arrays vs. collections based on performance needs.",
                            "whatToSearch": "Kotlin array vs list performance",
                            "resources": [
                                {
                                    "title": "Arrays",
                                    "url": "https://kotlinlang.org/docs/arrays.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Apply lazy sequences to optimize collection processing chains",
                            "description": "Create a large list of numbers, say `val numbers = (1..1_000_000).toList()`. Write a chain of operations: `numbers.filter { it % 2 == 0 }.map { it * 2 }.take(10)`. Run it and observe the time. Then add `.asSequence()` before the chain: `numbers.asSequence().filter { it % 2 == 0 }.map { it * 2 }.take(10).toList()`. Notice that the sequence version runs much faster because it processes elements one by one without creating intermediate lists. Also practice using `sequence { yield(...) }` to generate an infinite sequence, e.g., `val fibonacci = sequence { var a = 0; var b = 1; while (true) { yield(a); a = b.also { b = a + b } } }`. Take the first 20 numbers and print them. This demonstrates lazy evaluation. Use sequences when you have long chains of operations on large data sets, or when you want to work with infinite streams. Try converting a sequence back to a list with `toList()` after a `take()` limit. This hands‑on will help you internalize when to use sequences for performance gains.",
                            "whatToSearch": "Kotlin sequence lazy evaluation performance",
                            "resources": [
                                {
                                    "title": "Sequences",
                                    "url": "https://kotlinlang.org/docs/sequences.html",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Collections",
                            "url": "https://kotlinlang.org/docs/collections-overview.html",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Using Lists, Sets, and Maps",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": [
                                "Creating Read-Only and Mutable Collections",
                                "Iterating Over Collections with for and withIndex",
                                "Transforming Collections with map and filter"
                            ],
                            "description": "Kotlin provides three main collection types: List (ordered, allows duplicates), Set (unique elements), and Map (key‑value pairs). You can create read‑only versions with `listOf`, `setOf`, and `mapOf`, and mutable ones with `mutableListOf`, `mutableSetOf`, `mutableMapOf`. Access elements by index or key: `list[0]`, `map[\"key\"]`. To iterate, use `for (item in list)` or `for ((key, value) in map)`. When you need to remove duplicates from a list, convert it to a set. To build a map from a list, `associateBy` or `groupBy` are your friends. The collections API is rich with functional operations that let you transform data without writing explicit loops. For example, `people.filter { it.age > 18 }.map { it.name }` gives you a list of adult names in one line. This declarative style makes code more readable and less error‑prone. Spend time experimenting with these basics—they form the foundation of almost every Kotlin program.",
                            "whatToSearch": "Kotlin list set map tutorial",
                            "resources": [
                                {
                                    "title": "Collections Basics",
                                    "url": "https://www.geeksforgeeks.org/kotlin-collections/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using Arrays",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": [
                                "Creating Primitive and Object Arrays",
                                "Converting Between Arrays and Lists",
                                "Optimizing Numeric Operations with Primitive Arrays"
                            ],
                            "description": "Arrays in Kotlin are fixed‑size containers. You can create an array of objects with `arrayOf<T>()` or a primitive array with `intArrayOf()`, `doubleArrayOf()`, etc. Primitive arrays are stored as raw values, which saves memory and avoids boxing overhead, making them ideal for performance‑critical numeric code. Use `Array(size) { index -> ... }` to initialize an array with a lambda. To convert to a list, call `.toList()`; to convert a list to an array, use `.toTypedArray()`. While arrays are less common than collections in idiomatic Kotlin, they are still important when you need to interface with Java libraries or when you need the absolute best performance. Practice by implementing a simple sorting algorithm on an `IntArray` and comparing its speed to sorting a `List<Int>`. Understanding when to use arrays will make you a more well‑rounded Kotlin developer.",
                            "whatToSearch": "Kotlin array of primitives vs objects",
                            "resources": [
                                {
                                    "title": "Arrays",
                                    "url": "https://kotlinlang.org/docs/arrays.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Understanding Mutable vs Immutable",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": [
                                "Distinguishing Read-Only from Immutable",
                                "Using Mutable Collections for Modifications",
                                "Designing APIs with Immutable Contracts"
                            ],
                            "description": "Kotlin separates collection interfaces into read‑only (`List`, `Set`, `Map`) and mutable (`MutableList`, `MutableSet`, `MutableMap`). A read‑only reference doesn't guarantee the underlying collection is immutable—it just means you can't change it through that reference. If you receive a `List` parameter, you know the caller promises not to modify it through that reference. However, if you need a truly immutable snapshot, you can call `.toList()` on a mutable list to create a copy. This design encourages defensive programming: return read‑only collections from your functions to prevent accidental modification. In your own code, prefer `val` with a mutable collection when you need to change contents, and `val` with a read‑only collection when you don't. This clear separation reduces bugs and makes your intentions obvious to anyone reading your code.",
                            "whatToSearch": "Kotlin mutable vs immutable collections",
                            "resources": [
                                {
                                    "title": "Mutability",
                                    "url": "https://www.programiz.com/kotlin-programming/collections",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using Collection Operations",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": [
                                "Transforming Data with map and flatMap",
                                "Filtering and Searching with filter and find",
                                "Aggregating with reduce and fold"
                            ],
                            "description": "Kotlin's standard library provides a wealth of collection operations that let you process data declaratively. `map` transforms each element; `filter` keeps only those that match a predicate; `flatMap` flattens nested collections; `groupBy` creates a map of categories; `associate` builds maps from list items; `reduce` and `fold` accumulate values (fold takes an initial value, reduce uses the first element). These operations are chainable, so you can write `list.filter { it > 0 }.map { it * 2 }.sum()` without any intermediate variables. They often replace entire loops and make your code more concise and readable. However, be aware that each operation creates a new collection unless you use sequences. Practice by processing a list of transactions: group them by category, sum amounts, and find the largest transaction. Mastering these operations will let you write expressive, functional‑style code that's easy to maintain.",
                            "whatToSearch": "Kotlin collection operations filter map reduce",
                            "resources": [
                                {
                                    "title": "Operations",
                                    "url": "https://kotlinlang.org/docs/collection-operations.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Using Sequences for Lazy Evaluation",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": [
                                "Avoiding Intermediate Collections",
                                "Working with Infinite Data Streams",
                                "Optimizing Chains of Operations"
                            ],
                            "description": "A `Sequence` is a lazy collection: elements are processed one at a time, and no intermediate collections are created. This is a huge performance win when you have large data sets or long chains of operations. For example, `(1..1_000_000).asSequence().filter { it % 2 == 0 }.map { it * 2 }.take(10).toList()` processes only the first few numbers that meet the criteria, not the entire range. You can create sequences with `sequenceOf`, `asSequence`, or the `sequence` builder that uses `yield`. Sequences are also essential for working with infinite streams, like generating Fibonacci numbers on the fly. But remember: sequences have overhead; for small collections, eager operations are fine. Use sequences when you have many elements or many operations, especially when you only need a subset of the results. They're a powerful tool for writing memory‑efficient code.",
                            "whatToSearch": "Kotlin sequence lazy evaluation performance",
                            "resources": [
                                {
                                    "title": "Sequences",
                                    "url": "https://kotlinlang.org/docs/sequences.html",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Using Higher-Order Functions",
                    "goals": [
                        "mobile-dev",
                        "backend-dev",
                        "fullstack-dev",
                        "backend-interviews"
                    ],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": [
                        "Writing Lambdas with Implicit it",
                        "Chaining map, filter, and reduce",
                        "Passing Functions as Parameters"
                    ],
                    "whatToSearch": "Kotlin higher-order functions lambda map filter",
                    "preparationIntro": {
                        "intro": "Higher-order functions take or return functions. Lambdas provide concise syntax. Use map, filter, and reduce with lambdas. The it keyword is the implicit parameter for single-arg lambdas.",
                        "points": [
                            "Lambdas: { x -> x * 2 } or { it * 2 }.",
                            "Pass lambdas to map, filter, forEach.",
                            "it is the implicit single parameter."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Write lambda expressions and use them with higher-order functions",
                            "description": "Start by defining a lambda that doubles a number: `val double = { x: Int -> x * 2 }`. Call it with `double(5)`. Now use it with a list: `listOf(1,2,3).map(double)`. Next, write a lambda inline: `listOf(1,2,3).map { it * 2 }`. Notice how the `it` shortcut works when there's only one parameter. Also try `listOf(1,2,3).filter { it % 2 == 0 }`. Then combine them: `listOf(1,2,3).filter { it % 2 == 0 }.map { it * 2 }`. For more complex logic, use a block: `listOf(1,2,3).map { val squared = it * it; squared + 1 }`. Practice capturing outer variables: `var total = 0; listOf(1,2,3).forEach { total += it }`. This shows how lambdas can modify variables from their surrounding scope. These exercises will make you comfortable with lambda syntax and the idea of passing behavior as a parameter.",
                            "whatToSearch": "Kotlin lambda expression syntax",
                            "resources": [
                                {
                                    "title": "Lambdas",
                                    "url": "https://www.geeksforgeeks.org/kotlin-lambdas-expressions-and-anonymous-functions/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Use map, filter, reduce and other functional operations",
                            "description": "Create a list of numbers and apply a chain of operations: `val numbers = listOf(1,2,3,4,5,6)`. Use `filter` to keep evens, then `map` to square them, then `reduce` to sum them: `numbers.filter { it % 2 == 0 }.map { it * it }.reduce { acc, i -> acc + i }`. Try using `fold` instead of reduce, starting with an initial value: `.fold(0) { acc, i -> acc + i }`. Next, use `flatMap` to combine lists: `val listOfLists = listOf(listOf(1,2), listOf(3,4)); listOfLists.flatMap { it }`. Use `groupBy` to group a list of strings by their first letter: `listOf(\"apple\", \"banana\", \"apricot\").groupBy { it.first() }`. Also try `associateBy` to create a map from a list of objects using a key selector. This practice will show you how expressive Kotlin's functional style can be, replacing many loops with concise, readable code. You'll also learn about operations like `any`, `all`, `count`, `find`, and `firstOrNull`.",
                            "whatToSearch": "Kotlin map filter reduce examples",
                            "resources": [
                                {
                                    "title": "Functional",
                                    "url": "https://www.programiz.com/kotlin-programming/higher-order-functions",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Create your own higher-order functions to see how they work",
                            "description": "Write a function that takes another function as a parameter: `fun repeat(times: Int, action: () -> Unit) { for (i in 1..times) action() }`. Call it with a lambda: `repeat(3) { println(\"Hello\") }`. Now write a function that returns a function: `fun makeMultiplier(factor: Int): (Int) -> Int = { it * factor }`. Use it: `val triple = makeMultiplier(3); println(triple(5))`. This demonstrates how functions can be treated as values. Next, create a function that accepts a lambda with a receiver (like `apply`): `fun <T> T.myApply(block: T.() -> Unit): T { block(); return this }`. Use it: `val sb = StringBuilder().myApply { append(\"Hello \"); append(\"World\") }`. These exercises will demystify how standard library functions like `apply`, `let`, `run`, and `with` work, and give you the power to build your own DSLs.",
                            "whatToSearch": "Kotlin higher-order function example",
                            "resources": [
                                {
                                    "title": "Higher-Order Functions",
                                    "url": "https://kotlinlang.org/docs/lambdas.html",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Higher-Order Functions",
                            "url": "https://kotlinlang.org/docs/lambdas.html",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Using Lambda Expressions",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": [
                                "Writing Anonymous Functions with { }",
                                "Using it for Single Parameters",
                                "Capturing Variables from Scope"
                            ],
                            "description": "Lambda expressions are essentially anonymous functions that you can treat as values. The syntax is `{ parameters -> body }`. If the lambda has a single parameter and you don't name it, you can use the implicit `it` parameter, which makes code like `list.map { it * 2 }` very clean. Lambdas can capture variables from their enclosing scope, meaning you can modify `var` variables or read `val` variables from inside the lambda. This is similar to closures in other languages. Kotlin also supports trailing lambda syntax: if the last argument to a function is a lambda, you can place it outside the parentheses. For example, `list.forEach { println(it) }` is more readable than `list.forEach({ println(it) })`. Lambdas are used everywhere in Kotlin—for collection operations, callbacks, and building DSLs. Understanding them is key to writing idiomatic Kotlin.",
                            "whatToSearch": "Kotlin lambda expression it",
                            "resources": [
                                {
                                    "title": "Lambdas",
                                    "url": "https://www.geeksforgeeks.org/kotlin-lambdas-expressions-and-anonymous-functions/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using map, filter, and reduce",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": [
                                "Transforming Data with map",
                                "Selecting Elements with filter",
                                "Aggregating Values with reduce and fold"
                            ],
                            "description": "The trio `map`, `filter`, and `reduce` (or `fold`) form the backbone of functional data processing. `map` applies a transformation to each element and returns a new list of the same size. `filter` returns a new list containing only elements that satisfy a predicate. `reduce` combines elements sequentially using a binary operator; `fold` does the same but lets you provide an initial accumulator. Chaining them yields very expressive pipelines. For instance, to compute the sum of squares of even numbers, you can write `list.filter { it % 2 == 0 }.map { it * it }.sum()`—far clearer than a loop with a conditional and an accumulator. Kotlin also provides `flatMap` to flatten nested collections, `groupBy` to categorize, and `associate` to create maps. These operations are not just for lists; they work on sequences, arrays, and any iterable. Mastering them will let you process data with minimal boilerplate.",
                            "whatToSearch": "Kotlin map filter reduce functional",
                            "resources": [
                                {
                                    "title": "Functional",
                                    "url": "https://www.programiz.com/kotlin-programming/higher-order-functions",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Understanding it Keyword",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": [
                                "Using Implicit Parameter it",
                                "When to Avoid it for Clarity",
                                "it with Nested Lambdas"
                            ],
                            "description": "When a lambda has exactly one parameter, you can omit its declaration and refer to the parameter as `it`. This makes many common operations extremely concise. For example, `list.map { it * 2 }` is much shorter than `list.map { x -> x * 2 }`. However, using `it` can reduce readability if the lambda is complex or if there are multiple levels of lambdas where `it` might refer to different things. In such cases, it's better to name the parameter explicitly. The `it` keyword is purely syntactic sugar—it doesn't affect performance. It's part of what makes Kotlin feel lightweight. You'll encounter it everywhere in Kotlin code, so understanding when to use it and when to avoid it is an important skill. Practice by rewriting some lambdas with explicit parameters and then with `it` to get a feel for the trade‑off.",
                            "whatToSearch": "Kotlin lambda it implicit parameter",
                            "resources": [
                                {
                                    "title": "it",
                                    "url": "https://kotlinlang.org/docs/lambdas.html#it-implicit-name-of-a-single-parameter",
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
            "title": "Object-Oriented Programming",
            "description": "Classes, Objects, and Inheritance",
            "topics": [
                {
                    "title": "Creating Classes and Objects",
                    "goals": [
                        "mobile-dev",
                        "backend-dev",
                        "fullstack-dev",
                        "backend-interviews"
                    ],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": [
                        "Defining Classes with Primary Constructors",
                        "Using Data Classes for Value Objects",
                        "Leveraging Destructuring Declarations"
                    ],
                    "whatToSearch": "Kotlin class primary constructor data class tutorial",
                    "preparationIntro": {
                        "intro": "Kotlin classes use primary constructors for concise initialization. Properties can have custom getters/setters. Data classes generate equals, hashCode, copy, toString, and support destructuring.",
                        "points": [
                            "Primary constructor in class header.",
                            "Properties with get/set.",
                            "data class for value objects; destructuring with val (a, b) = pair."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Define a class with primary constructor and init blocks",
                            "description": "Start by creating a simple class `Person` with a primary constructor: `class Person(val name: String, var age: Int)`. Notice how `val` and `var` in the constructor automatically create properties. Then add an `init` block to perform validation, e.g., `init { require(age >= 0) { \"Age cannot be negative\" } }`. Create an instance with `val person = Person(\"Alice\", 30)`. Try accessing `person.name` (read‑only) and `person.age` (mutable). Next, add a secondary constructor that delegates to the primary: `constructor(name: String) : this(name, 0)`. Experiment with creating objects using both constructors. This exercise will show you how Kotlin condenses Java’s verbose constructor code into a clean, expressive syntax.",
                            "whatToSearch": "Kotlin primary constructor init block example",
                            "resources": [
                                {
                                    "title": "Class Basics",
                                    "url": "https://www.geeksforgeeks.org/kotlin-class-and-objects/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Use data classes for DTOs and value objects",
                            "description": "Create a data class: `data class User(val id: Int, val name: String)`. Instantiate it and print the instance—you’ll see a nice `toString()` output. Create two users with the same values and compare them with `==`; it returns true because `equals()` is generated. Use `copy()` to create a modified copy: `val older = user.copy(age = 31)`. Destructure a user: `val (id, name) = user`. Observe how data classes automatically provide `component1()` and `component2()`. Then try adding a property in the body (not in the constructor) and see it’s not included in `equals`/`hashCode`. This practice will show you why data classes are perfect for models, DTOs, and anything that’s defined by its data rather than identity.",
                            "whatToSearch": "Kotlin data class copy destructuring",
                            "resources": [
                                {
                                    "title": "Data Classes",
                                    "url": "https://www.geeksforgeeks.org/kotlin-data-classes/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Add custom getters and setters to properties",
                            "description": "Define a class `Rectangle` with properties `width` and `height`. Add a custom getter for `area` that computes the value: `val area get() = width * height`. Notice there’s no backing field; it’s computed on each access. Then add a custom setter for `width`: `var width: Int = 0 set(value) { field = if (value > 0) value else 0 }`. The `field` identifier refers to the backing field. Write a small program to create a rectangle, modify its width, and observe how the setter validates input. Also try a property with a custom getter that references other properties. This shows you how Kotlin properties are much more than just fields—they can encapsulate behavior seamlessly.",
                            "whatToSearch": "Kotlin property getter setter example",
                            "resources": [
                                {
                                    "title": "Properties",
                                    "url": "https://kotlinlang.org/docs/properties.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Practice destructuring declarations with data classes and maps",
                            "description": "Create a data class `Point(val x: Int, val y: Int)`. Write a function that returns a `Point`. Then destructure it: `val (x, y) = getPoint()`. Print both values. Next, iterate over a map using destructuring: `val map = mapOf(\"a\" to 1, \"b\" to 2); for ((key, value) in map) { println(\"$key -> $value\") }`. Also try destructuring in a lambda: `listOf(Pair(1, \"one\"), Pair(2, \"two\")).forEach { (num, word) -> println(\"$num: $word\") }`. This hands‑on will make destructuring second nature, especially when working with data classes and key‑value pairs. You’ll appreciate how it reduces clutter when extracting multiple values.",
                            "whatToSearch": "Kotlin destructuring declaration examples",
                            "resources": [
                                {
                                    "title": "Destructuring",
                                    "url": "https://kotlinlang.org/docs/destructuring-declarations.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Combine properties, init blocks, and constructors in a realistic example",
                            "description": "Create a class `Account` with a primary constructor `(val accountNumber: String, initialBalance: Double)`. Make `balance` a private var with a custom setter that prevents negative values. Add an `init` block to log account creation. Provide a secondary constructor that uses a default account number. Then write a method `deposit(amount: Double)` that updates balance. Create a few instances and test the validation. This integrated exercise will tie together primary constructors, properties, custom accessors, and init blocks—the core building blocks of Kotlin classes. You’ll see how Kotlin encourages concise, yet expressive, class design that is both safe and readable.",
                            "whatToSearch": "Kotlin class with constructor properties init",
                            "resources": [
                                {
                                    "title": "Constructors",
                                    "url": "https://www.programiz.com/kotlin-programming/constructors",
                                    "type": "article"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Classes",
                            "url": "https://kotlinlang.org/docs/classes.html",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Defining Classes",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": [
                                "Creating Classes with Properties",
                                "Using init Blocks for Setup",
                                "Understanding Default Finality"
                            ],
                            "description": "In Kotlin, classes are defined with the `class` keyword. You can declare properties directly in the primary constructor by adding `val` or `var` to the parameters—these become properties of the class. If you need more complex initialization, use `init` blocks; they run in the order they appear. Unlike Java, Kotlin classes are `final` by default, meaning they cannot be inherited unless marked `open`. This promotes composition over inheritance. You can also define secondary constructors with `constructor()` but they must delegate to the primary constructor. To create an instance, you call the constructor like a regular function: `Person(\"Alice\")`—no `new` keyword. This concise syntax reduces boilerplate significantly and makes class definitions much cleaner.",
                            "whatToSearch": "Kotlin class definition properties init",
                            "resources": [
                                {
                                    "title": "Class Basics",
                                    "url": "https://www.geeksforgeeks.org/kotlin-class-and-objects/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using Primary Constructors",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": [
                                "Declaring Properties in Constructor",
                                "Combining Primary and Secondary Constructors",
                                "Using init Blocks for Validation"
                            ],
                            "description": "The primary constructor is part of the class header. If you add `val` or `var` to a constructor parameter, it becomes a property. If you don't, it's just a constructor parameter. You can't put arbitrary code in the primary constructor, so use `init` blocks for validation, logging, or other setup. You can also have secondary constructors using `constructor` keyword, but they must call the primary constructor via `this()`. This design encourages most initialization to be in the primary constructor or init blocks, keeping the code organized. It's a clean way to define classes with required parameters and optional default values.",
                            "whatToSearch": "Kotlin primary constructor init block",
                            "resources": [
                                {
                                    "title": "Constructors",
                                    "url": "https://www.programiz.com/kotlin-programming/constructors",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using Properties and Getters/Setters",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": [
                                "Customizing Access with get() and set()",
                                "Using Backing Field field",
                                "Creating Computed Properties"
                            ],
                            "description": "Kotlin properties are more than just fields; they come with built‑in getters and setters. For a `var` property, you get a default getter and setter. You can override them to add logic. For example, `var age: Int = 0 set(value) { if (value >= 0) field = value }` ensures age is never negative. For read‑only `val`, you can define a custom getter that computes the value each time, like `val isValid get() = age > 0`. The `field` identifier is used to access the backing field—it’s only available inside getters and setters. Computed properties (without a backing field) are great for derived data. This flexibility makes properties a powerful tool for encapsulation.",
                            "whatToSearch": "Kotlin custom getter setter",
                            "resources": [
                                {
                                    "title": "Properties",
                                    "url": "https://kotlinlang.org/docs/properties.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Using Data Classes",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": [
                                "Generating equals, hashCode, toString",
                                "Using copy() for Immutable Updates",
                                "Auto‑Generated component Functions"
                            ],
                            "description": "A `data class` is a concise way to create classes that are primarily used to hold data. The compiler automatically generates `equals()`, `hashCode()`, `toString()`, `copy()`, and `componentN()` functions based on the properties declared in the primary constructor. This makes them perfect for DTOs, models, and any class where the data itself is what matters. `copy()` lets you create a copy with some fields changed, which is invaluable for immutability patterns. The generated `componentN()` functions enable destructuring declarations. To use data classes effectively, ensure the primary constructor has at least one parameter, and all parameters should be `val` or `var`. They are one of the most beloved features in Kotlin.",
                            "whatToSearch": "Kotlin data class copy equals",
                            "resources": [
                                {
                                    "title": "Data Classes",
                                    "url": "https://www.geeksforgeeks.org/kotlin-data-classes/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using Destructuring Declarations",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": [
                                "Unpacking Data Classes and Pairs",
                                "Iterating Maps with Destructuring",
                                "Creating Custom componentN Functions"
                            ],
                            "description": "Destructuring declarations allow you to unpack an object into multiple variables in one line. For data classes, the compiler creates `component1()`, `component2()`, etc., corresponding to the order of properties in the primary constructor. For example, `val (name, age) = person` works. This also works with standard library classes like `Pair` and `Map.Entry`. You can even define your own `componentN` functions on any class to enable destructuring. It’s especially useful in loops: `for ((key, value) in map) { ... }`. Destructuring makes code more readable by reducing the need for temporary variables. Practice by creating a function that returns a triple and destructuring the result—it’s a clean way to return multiple values.",
                            "whatToSearch": "Kotlin destructuring declaration componentN",
                            "resources": [
                                {
                                    "title": "Destructuring",
                                    "url": "https://kotlinlang.org/docs/destructuring-declarations.html",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Implementing Inheritance",
                    "goals": [
                        "mobile-dev",
                        "backend-dev",
                        "fullstack-dev",
                        "backend-interviews"
                    ],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": [
                        "Using open and override for Extensibility",
                        "Designing with Abstract Classes",
                        "Implementing Interfaces with Default Methods"
                    ],
                    "whatToSearch": "Kotlin inheritance open override abstract class interface",
                    "preparationIntro": {
                        "intro": "Kotlin classes are final by default. Use open to allow inheritance. Override members with override. Abstract classes and interfaces define contracts.",
                        "points": [
                            "open enables inheritance; override overrides members.",
                            "abstract class for base with abstract members.",
                            "interface for contracts; can have default implementations."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Extend a class using open and override",
                            "description": "Create an `open class Animal(val name: String)` with an `open fun makeSound() = println(\"Some sound\")`. Then create a `class Dog(name: String) : Animal(name)` and override `makeSound` using `override fun makeSound() = println(\"Woof!\")`. Try creating a `Cat` class as well. Observe that you must call the superclass constructor (`Animal(name)`). Also, note that `name` is a property passed to the constructor. Add a `final` method (by default) in `Animal` and see you cannot override it. Then use `super` inside an overridden method: `println(\"Dog says: \"); super.makeSound()`. This exercise shows how Kotlin’s inheritance model works, emphasizing explicit control over what can be extended or overridden.",
                            "whatToSearch": "Kotlin open override inheritance example",
                            "resources": [
                                {
                                    "title": "Inheritance Basics",
                                    "url": "https://www.geeksforgeeks.org/kotlin-inheritance/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Use abstract classes to define contracts with implementation",
                            "description": "Define an `abstract class Shape` with an `abstract fun area(): Double` and a concrete method `fun describe() = \"Area: $area\"`. Create concrete classes `Circle(val radius: Double) : Shape()` and `Rectangle(val width: Double, val height: Double) : Shape()`. Implement `area()` in each. Create a list of `Shape` and iterate, calling `describe()`. Notice that you cannot instantiate `Shape` directly. Abstract classes are useful when you have common state or behavior that all subclasses share, but some methods must be implemented by subclasses. This exercise will help you decide when to use abstract classes versus interfaces.",
                            "whatToSearch": "Kotlin abstract class example",
                            "resources": [
                                {
                                    "title": "Abstract",
                                    "url": "https://www.programiz.com/kotlin-programming/abstract-class",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Implement interfaces with default methods and multiple inheritance",
                            "description": "Create an interface `Flyable` with `fun fly()` and a default method `fun takeOff() = println(\"Taking off\")`. Another interface `Swimmable` with `fun swim()`. Implement both in a class `Duck : Flyable, Swimmable`, overriding `fly()` and `swim()`. Test the default method. If there’s a conflict (same method signature in both interfaces), the class must override the method and can choose which super implementation to call using `super<Flyable>.takeOff()`. Also, interfaces can have properties (abstract or with getters). This exercise shows Kotlin’s support for multiple inheritance of behavior, which is safe and flexible. It also highlights the difference between abstract classes (stateful) and interfaces (stateless by design, though you can have computed properties).",
                            "whatToSearch": "Kotlin interface default implementation multiple inheritance",
                            "resources": [
                                {
                                    "title": "Interfaces",
                                    "url": "https://kotlinlang.org/docs/interfaces.html",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Inheritance",
                            "url": "https://kotlinlang.org/docs/inheritance.html",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Using open and override",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": [
                                "Marking Classes and Methods as open",
                                "Overriding Members with override",
                                "Calling Superclass Implementation"
                            ],
                            "description": "In Kotlin, classes and methods are `final` by default—they cannot be inherited or overridden unless explicitly marked `open`. This prevents accidental inheritance and encourages composition. To allow a class to be extended, mark it `open`. To override a method, the method in the base must be `open` and the overriding method must use the `override` modifier. You can also call the superclass implementation using `super`. Properties can be overridden as well, with similar rules. This design gives you fine‑grained control over which parts of your API are extensible, making your code more robust and easier to reason about.",
                            "whatToSearch": "Kotlin open override inheritance",
                            "resources": [
                                {
                                    "title": "Inheritance Basics",
                                    "url": "https://www.geeksforgeeks.org/kotlin-inheritance/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using Abstract Classes",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": [
                                "Defining Abstract Members",
                                "Providing Concrete Methods",
                                "When to Use Abstract Classes vs Interfaces"
                            ],
                            "description": "An abstract class is a class that cannot be instantiated and may contain abstract members (methods or properties without implementation). Subclasses must implement these abstract members. Unlike interfaces, abstract classes can have constructors, state (fields), and non‑abstract methods with implementations. They are ideal when you have a common base with shared behavior and state, but some details are left to subclasses. In Kotlin, abstract classes are still `open` by default, but you don’t need to mark them explicitly. Use abstract classes when you need to share code with state; use interfaces when you only need to define a contract without state.",
                            "whatToSearch": "Kotlin abstract class vs interface",
                            "resources": [
                                {
                                    "title": "Abstract",
                                    "url": "https://www.programiz.com/kotlin-programming/abstract-class",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Implementing Interfaces",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": [
                                "Declaring Contracts with interface",
                                "Providing Default Implementations",
                                "Resolving Conflicts with super<Interface>"
                            ],
                            "description": "Interfaces in Kotlin are similar to those in Java but more powerful: they can have default method implementations (with bodies) and abstract properties. A class can implement multiple interfaces, solving the diamond problem by requiring explicit conflict resolution when two interfaces provide a default method with the same signature. Interfaces cannot hold state (no backing fields), but they can have properties with getters. They are perfect for defining contracts and achieving polymorphism without the constraints of single inheritance. Use interfaces to decouple code and make it easier to test and extend. Kotlin’s standard library heavily uses interfaces (e.g., `List`, `Map`).",
                            "whatToSearch": "Kotlin interface default method",
                            "resources": [
                                {
                                    "title": "Interfaces",
                                    "url": "https://kotlinlang.org/docs/interfaces.html",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Using Visibility Modifiers",
                    "goals": [
                        "mobile-dev",
                        "backend-dev",
                        "fullstack-dev",
                        "backend-interviews"
                    ],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": [
                        "Controlling Access with public, private, protected",
                        "Using internal for Module‑Level Visibility",
                        "Designing APIs with Encapsulation"
                    ],
                    "whatToSearch": "Kotlin visibility modifiers public private protected internal",
                    "preparationIntro": {
                        "intro": "Control access with public (default), private, protected, and internal. Modifiers apply to classes, functions, and properties.",
                        "points": [
                            "public: visible everywhere (default).",
                            "private: visible only inside declaration.",
                            "protected: class and subclasses.",
                            "internal: same module."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Apply visibility modifiers to classes, functions, and properties",
                            "description": "Create a file with a top‑level `private val secret = 42` and a top‑level `internal fun helper() = println(\"Helper\")`. In another file in the same module, try accessing `secret`—you can’t (private top‑level is file‑private). `helper()` should be accessible. Then create a class `Example` with `private var x = 0`, `protected open fun y() = x`, and `internal fun z()`. In a subclass, you can access `y()` but not `x`. In another class in the same module, you can access `z()` but not `y()`. Add a `public` property (default) that is accessible everywhere. This exercise will make you comfortable with each modifier and help you design APIs that expose only what’s necessary.",
                            "whatToSearch": "Kotlin visibility modifiers examples",
                            "resources": [
                                {
                                    "title": "Modifiers",
                                    "url": "https://www.geeksforgeeks.org/kotlin-visibility-modifiers/",
                                    "type": "article"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Visibility",
                            "url": "https://kotlinlang.org/docs/visibility-modifiers.html",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Understanding public, private, protected, internal",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": [
                                "Using public for API Exports",
                                "Encapsulating with private",
                                "Sharing Within Module with internal"
                            ],
                            "description": "Kotlin provides four visibility modifiers: `public` (default, visible everywhere), `private` (visible inside the same class or file for top‑level declarations), `protected` (visible in the class and its subclasses, not top‑level), and `internal` (visible within the same module). A module is a set of Kotlin files compiled together (e.g., a Gradle module, an IntelliJ module). The `internal` modifier is useful for exposing functionality within your library or application without making it public to all users. Using these modifiers properly is key to designing clean APIs that hide implementation details. You can apply them to classes, functions, properties, and even constructors. Understanding the scope of each modifier helps you enforce encapsulation and make your code more maintainable.",
                            "whatToSearch": "Kotlin public private protected internal",
                            "resources": [
                                {
                                    "title": "Modifiers",
                                    "url": "https://www.geeksforgeeks.org/kotlin-visibility-modifiers/",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                }
            ]
        },

        // =========================================================================
        // PHASE 2: ADVANCED KOTLIN (Weeks 5-6)
        // =========================================================================
        {
            "section": 5,
            "title": "Extension Functions & Sealed Classes",
            "description": "Advanced Language Features",
            "topics": [
                {
                    "title": "Using Extension Functions",
                    "goals": [
                        "mobile-dev",
                        "backend-dev",
                        "fullstack-dev",
                        "backend-interviews"
                    ],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": [
                        "Adding Functions to Existing Classes",
                        "Creating Extension Properties",
                        "Building DSLs with Extensions"
                    ],
                    "whatToSearch": "Kotlin extension function property tutorial",
                    "preparationIntro": {
                        "intro": "Extension functions add new functions to existing classes without inheritance. Use ReceiverType.funName() syntax. Extension properties add computed properties.",
                        "points": [
                            "fun String.reversed(): String adds to String.",
                            "Extensions are resolved statically.",
                            "Use for utility functions and DSLs."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Write extension functions to enhance built‑in types",
                            "description": "Create a Kotlin file and define an extension function on `String` that returns the last character: `fun String.lastChar(): Char = this[length - 1]`. Then call it on any string: `\"Hello\".lastChar()`. Next, write an extension function on `Int` that returns the square: `fun Int.square() = this * this`. Use it: `5.square()`. Notice how `this` refers to the receiver object. Also try writing an extension function on a generic type: `fun <T> List<T>.secondOrNull(): T? = if (size >= 2) get(1) else null`. Call it on a list and see the result. This hands‑on will show you how extensions let you add behavior without subclassing, making your code more expressive and readable.",
                            "whatToSearch": "Kotlin extension function example",
                            "resources": [
                                {
                                    "title": "Extension Basics",
                                    "url": "https://www.geeksforgeeks.org/kotlin-extension-function/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Create extension properties to add computed fields",
                            "description": "Define an extension property on `String` that returns whether it's a palindrome: `val String.isPalindrome: Boolean get() = this == this.reversed()`. Test it with `\"racecar\".isPalindrome` and `\"hello\".isPalindrome`. Next, create a `var` extension property (requires a setter): `var MutableList<Int>.lastModified: Int` with a backing map to store the value (you'll need a separate map). Actually, extension properties cannot have backing fields, so they are always computed. For a mutable property, you'd need to store state elsewhere. Practice by creating a `var` extension property using a `HashMap<Any, Int>` as a storage, but note that this is not thread‑safe. This exercise helps you understand that extension properties are just syntactic sugar for getter/setter functions, and they work well for derived values.",
                            "whatToSearch": "Kotlin extension property getter setter",
                            "resources": [
                                {
                                    "title": "Extension Properties",
                                    "url": "https://www.programiz.com/kotlin-programming/extension-functions",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Use extension functions to build a mini DSL",
                            "description": "Write an extension function on `Int` that takes a lambda and repeats the lambda that many times: `fun Int.times(action: () -> Unit) { repeat(this) { action() } }`. Use it: `3.times { println(\"Hello\") }`. Then create a `String` extension that builds a simple HTML DSL: `fun String.h1() = \"<h1>$this</h1>\"`. Chain them: `\"Title\".h1()`. For a more advanced DSL, define a class `HTML` and an extension function `html(init: HTML.() -> Unit): HTML`. This shows how extensions are foundational to Kotlin DSLs. This step will give you a taste of how libraries like Anko or Ktor use extensions to create intuitive APIs.",
                            "whatToSearch": "Kotlin extension function DSL example",
                            "resources": [
                                {
                                    "title": "Extensions",
                                    "url": "https://kotlinlang.org/docs/extensions.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Understand static resolution of extension functions",
                            "description": "Create an open class `Base` with a member function `fun foo() = \"Base\"`. Then define an extension function `fun Base.foo() = \"Extension\"`. Create a subclass `Derived : Base()`. Write a function that takes a `Base` parameter and calls `foo()`. Pass a `Derived` instance and see the output: member function wins because extensions are resolved statically based on the declared type, not the runtime type. Then try the same with a `val` vs `var` to confirm. This exercise illustrates that extensions don't override member functions—they are only called when there is no member with the same signature. Understanding this is crucial to avoid surprises when working with extensions in polymorphic code.",
                            "whatToSearch": "Kotlin extension function static resolution",
                            "resources": [
                                {
                                    "title": "Extensions",
                                    "url": "https://kotlinlang.org/docs/extensions.html",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Extensions",
                            "url": "https://kotlinlang.org/docs/extensions.html",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Creating Extension Functions",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": [
                                "Adding Functions Without Inheritance",
                                "Using Receiver Type",
                                "Static Dispatch Behavior"
                            ],
                            "description": "Extension functions let you add new functionality to existing classes without modifying their source or using inheritance. You define them with the syntax `fun ReceiverType.functionName(params): ReturnType`. Inside the function, `this` refers to the receiver object. These functions are resolved statically based on the declared type of the receiver, not the runtime type. This means they don't override member functions and are purely a compile‑time convenience. They are ideal for writing utility functions that feel like part of the class, such as `String.reversed()` or `List.joinToString()`. Many Kotlin standard library functions are actually extensions. Use them to make your code more readable and to create fluent APIs.",
                            "whatToSearch": "Kotlin extension function receiver static",
                            "resources": [
                                {
                                    "title": "Extension Basics",
                                    "url": "https://www.geeksforgeeks.org/kotlin-extension-function/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using Extension Properties",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": [
                                "Adding Computed Properties",
                                "Extension Properties Without Backing Fields",
                                "Using get() and set()"
                            ],
                            "description": "Extension properties are similar to extension functions but they provide a property syntax. They cannot have a backing field, so they must be implemented with custom getters (and setters for `var`). For example, `val String.isBlank: Boolean get() = trim().isEmpty()`. You can also create `var` extension properties, but you need a way to store the value externally (e.g., using a `HashMap`). They are useful for adding computed properties that feel natural to the type. However, because they don't introduce fields, they are pure syntactic sugar for getter/setter functions. Use them when you want a clean property syntax for derived values.",
                            "whatToSearch": "Kotlin extension property example",
                            "resources": [
                                {
                                    "title": "Extension Properties",
                                    "url": "https://www.programiz.com/kotlin-programming/extension-functions",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Using Sealed Classes and Enums",
                    "goals": [
                        "mobile-dev",
                        "backend-dev",
                        "fullstack-dev",
                        "backend-interviews"
                    ],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": [
                        "Modeling Restricted Hierarchies with Sealed Classes",
                        "Using Enums for Fixed Sets",
                        "Exhaustive when Expressions"
                    ],
                    "whatToSearch": "Kotlin sealed class enum when exhaustive tutorial",
                    "preparationIntro": {
                        "intro": "Sealed classes restrict hierarchies—all subclasses known. Enums define fixed sets of constants. Both enable exhaustive when expressions.",
                        "points": [
                            "sealed class restricts subclass hierarchy.",
                            "enum class for fixed constants.",
                            "when is exhaustive with sealed/enum."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create a sealed class to represent a result type",
                            "description": "Define a sealed class `Result<out T>` with subclasses `Success<T>(val data: T)` and `Error(val exception: Exception)`. Write a function that returns `Result<Int>` based on some condition. Then write a `when` expression that exhaustively handles both `Success` and `Error`. Notice the compiler doesn't require an `else` branch because all possible subclasses are covered. Add a new subclass `Loading` and see the compiler warn about missing branch in the `when`. This exercise demonstrates how sealed classes make state machines and result types safe and expressive.",
                            "whatToSearch": "Kotlin sealed class result type example",
                            "resources": [
                                {
                                    "title": "Sealed",
                                    "url": "https://www.geeksforgeeks.org/kotlin-sealed-classes/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Use enum classes with properties and methods",
                            "description": "Define an enum `Planet` with constants like `MERCURY, VENUS, EARTH`. Add a constructor parameter for mass and radius. Add properties `val mass: Double` and `val radius: Double`. Then add a method `fun surfaceGravity(): Double`. Implement a function that given a planet, returns its surface gravity. Also add a method that iterates over `values()` and prints info. Enums can also implement interfaces. This shows that enums in Kotlin are much richer than in Java—they can have state and behavior, making them ideal for representing domain concepts with a fixed set of instances.",
                            "whatToSearch": "Kotlin enum class properties methods",
                            "resources": [
                                {
                                    "title": "Enums",
                                    "url": "https://kotlinlang.org/docs/enum-classes.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Combine sealed classes and enums for exhaustive when",
                            "description": "Create an enum `Color` with values `RED, GREEN, BLUE`. Then create a sealed class `Shape` with subclasses `Circle`, `Rectangle`, `Triangle`. Write a function that takes a `Shape` and a `Color` and returns a description using a nested `when`. Observe that the compiler can ensure exhaustiveness if you handle all shape subclasses and all enum constants. Add a new shape or color and see the compiler enforce the update. This demonstrates the power of Kotlin's type system in making code robust and easy to refactor.",
                            "whatToSearch": "Kotlin sealed class enum exhaustive when",
                            "resources": [
                                {
                                    "title": "Sealed Classes",
                                    "url": "https://kotlinlang.org/docs/sealed-classes.html",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Sealed Classes",
                            "url": "https://kotlinlang.org/docs/sealed-classes.html",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Creating Sealed Classes",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": [
                                "Defining Restricted Class Hierarchies",
                                "Using Sealed Classes for State Machines",
                                "Exhaustive when Checks"
                            ],
                            "description": "A sealed class defines a limited set of subclasses, all known at compile time. All direct subclasses must be declared in the same file as the sealed class (or nested within it). This allows the compiler to enforce exhaustive `when` expressions—if you handle all subclasses, you don't need an `else` branch. Sealed classes are perfect for modeling state machines, result types (like `Success`/`Failure`), or any scenario where you have a fixed set of possibilities. Unlike enums, sealed classes can have multiple instances and different state per subclass. They are a cornerstone of writing safe, maintainable Kotlin code.",
                            "whatToSearch": "Kotlin sealed class example",
                            "resources": [
                                {
                                    "title": "Sealed",
                                    "url": "https://www.geeksforgeeks.org/kotlin-sealed-classes/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using Enum Classes",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": [
                                "Defining Fixed Constants",
                                "Adding Properties and Methods",
                                "Implementing Interfaces"
                            ],
                            "description": "Enum classes are used to define a fixed set of constants. Each constant is an instance of the enum class, and you can give them properties and methods. For example, `enum class Direction { NORTH, SOUTH, EAST, WEST; fun turnRight(): Direction = ... }`. Enums can also implement interfaces. They are great for representing things like states, colors, or categories where the set is closed. Unlike sealed classes, enums don't allow different types for different constants—all constants share the same set of properties. Use enums when the set is small and doesn't need to vary in structure.",
                            "whatToSearch": "Kotlin enum class tutorial",
                            "resources": [
                                {
                                    "title": "Enums",
                                    "url": "https://kotlinlang.org/docs/enum-classes.html",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Using Object Declarations",
                    "goals": [
                        "mobile-dev",
                        "backend-dev",
                        "fullstack-dev",
                        "backend-interviews"
                    ],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": [
                        "Creating Singletons with object",
                        "Using Companion Objects for Static Members",
                        "Creating Anonymous Objects on the Fly"
                    ],
                    "whatToSearch": "Kotlin object declaration companion object expression",
                    "preparationIntro": {
                        "intro": "object creates singletons—single instance. companion object provides class-level members (like static). object : Interface { } creates anonymous objects (object expressions) for one-off implementations.",
                        "points": [
                            "object = singleton, one instance.",
                            "companion object = class-level members.",
                            "object : Clickable { } = anonymous object (object expression)."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create a singleton using object declaration",
                            "description": "Define an `object Logger` with a property `var level = \"INFO\"` and a method `fun log(message: String) = println(\"[$level] $message\")`. Use it directly: `Logger.log(\"Hello\")`. Notice that you don't need to call a constructor. Now try to create another instance—you can't, because `object` ensures a single instance. This is thread‑safe and lazy. Singletons are useful for configurations, caches, or anything where only one instance should exist. Practice by creating an object that holds application settings.",
                            "whatToSearch": "Kotlin object singleton example",
                            "resources": [
                                {
                                    "title": "Singleton",
                                    "url": "https://www.geeksforgeeks.org/kotlin-object-declarations-and-expressions/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Use companion objects to add class‑level members",
                            "description": "Create a class `User` with a companion object that contains factory methods: `companion object { fun createDefault(): User = User(\"Guest\") }`. Call `User.createDefault()`. Add a constant: `const val DEFAULT_NAME = \"Guest\"` inside the companion. Also, make the companion object implement an interface: `interface Factory<T> { fun create(): T }` and have `companion object : Factory<User> { override fun create(): User = User(\"Factory\") }`. Then use `User.create()`. This shows that companion objects are not just static—they can inherit and are full objects. They are perfect for factory methods, constants, and functions related to the class but not tied to an instance.",
                            "whatToSearch": "Kotlin companion object factory example",
                            "resources": [
                                {
                                    "title": "Companion",
                                    "url": "https://www.programiz.com/kotlin-programming/companion-objects",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Create anonymous objects with object expressions",
                            "description": "Write a function that expects a listener: `fun setClickListener(listener: (String) -> Unit)`. Instead of creating a named class, use an object expression: `setClickListener(object : (String) -> Unit { override fun invoke(text: String) { println(text) } })`. Or more commonly, for interface implementations: `val button = object : Clickable { override fun click() { println(\"Clicked\") } }`. Object expressions create an instance of an anonymous class and are useful for one‑off implementations. They can capture variables from the enclosing scope, just like lambdas. Use them when you need to implement an interface or extend a class but don't want to define a separate named class.",
                            "whatToSearch": "Kotlin object expression anonymous class",
                            "resources": [
                                {
                                    "title": "Object Expressions",
                                    "url": "https://kotlinlang.org/docs/object-declarations.html#object-expressions",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Objects",
                            "url": "https://kotlinlang.org/docs/object-declarations.html",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Creating Singletons with object",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": [
                                "Defining Singletons",
                                "Lazy Initialization and Thread Safety",
                                "Using object for Configurations"
                            ],
                            "description": "An `object` declaration is a concise way to create a singleton—a class with exactly one instance. The instance is created lazily and is thread‑safe. You can define properties, methods, and even extend classes or implement interfaces. It's perfect for utility classes, application‑wide settings, or any scenario where a single instance is required. Unlike Java's static methods, `object` gives you an actual object with its own state. Use `object` instead of a class with all static members when you need a real instance (e.g., for dependency injection or to implement an interface).",
                            "whatToSearch": "Kotlin object declaration singleton",
                            "resources": [
                                {
                                    "title": "Singleton",
                                    "url": "https://www.geeksforgeeks.org/kotlin-object-declarations-and-expressions/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using Companion Objects",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": [
                                "Creating Class‑Level Members",
                                "Implementing Interfaces on Companion",
                                "Factory Patterns"
                            ],
                            "description": "A companion object is an object that belongs to a class. It allows you to define class‑level members (like static in Java) but with more power—companion objects are real objects that can implement interfaces and extend classes. Each class can have one companion object. You can give it a name (by default `Companion`) and refer to its members via the class name: `MyClass.someMethod()`. Companion objects are ideal for factory methods, constants, and functions that are closely related to the class but don't require an instance. They also enable you to define extension functions on the companion itself.",
                            "whatToSearch": "Kotlin companion object tutorial",
                            "resources": [
                                {
                                    "title": "Companion",
                                    "url": "https://www.programiz.com/kotlin-programming/companion-objects",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using Object Expressions",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": [
                                "Creating Anonymous Objects",
                                "One‑off Interface Implementations",
                                "Capturing Outer Variables"
                            ],
                            "description": "Object expressions create anonymous objects on the fly, similar to anonymous inner classes in Java but with more concise syntax. They are written as `object : SuperType { ... }`. They can extend a class or implement one or more interfaces. Object expressions are useful when you need a single instance of a class with a small custom behavior, like a click listener or a comparator. Unlike object declarations (singletons), object expressions are evaluated where they appear and create a new instance each time. They can capture variables from the surrounding scope, making them a powerful tool for callbacks and event handling.",
                            "whatToSearch": "Kotlin object expression example",
                            "resources": [
                                {
                                    "title": "Object Expressions",
                                    "url": "https://kotlinlang.org/docs/object-declarations.html#object-expressions",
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
            "title": "Generics, Delegation & Coroutines",
            "description": "Type Parameters, Code Reuse, and Async Programming",
            "topics": [
                {
                    "title": "Using Generics",
                    "goals": [
                        "mobile-dev",
                        "backend-dev",
                        "fullstack-dev",
                        "backend-interviews"
                    ],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": [
                        "Creating Reusable Generic Code",
                        "Applying Variance for Type Safety",
                        "Using Inline and Reified for Performance"
                    ],
                    "whatToSearch": "Kotlin generics variance in out reified tutorial",
                    "preparationIntro": {
                        "intro": "Generics enable type-safe reusable code. inline removes lambda allocation overhead; use with reified for runtime type checks. Use in and out for variance (producer/consumer).",
                        "points": [
                            "class Box<T>; fun <T> identity(x: T).",
                            "inline fun reduces lambda overhead; reified T for T::class.",
                            "out = producer (covariant); in = consumer (contravariant)."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create generic classes and functions",
                            "description": "Start by defining a generic class `Box<T>(val value: T)`. Create instances with different types: `Box(42)`, `Box(\"Hello\")`. Then write a generic function `fun <T> first(list: List<T>): T = list[0]`. Call it on lists of different types and see type safety preserved. Add constraints: `fun <T : Number> sum(list: List<T>): Double = list.sumOf { it.toDouble() }`. Try to pass a non‑Number and watch the compiler error. This gives you hands‑on experience with type parameters, constraints, and how they prevent runtime errors.",
                            "whatToSearch": "Kotlin generic class function tutorial",
                            "resources": [
                                {
                                    "title": "Generic Basics",
                                    "url": "https://www.geeksforgeeks.org/kotlin-generics/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Use variance to make generic types flexible",
                            "description": "Define a covariant producer interface: `interface Source<out T> { fun nextT(): T }`. Create a class `NumberSource : Source<Number>` and assign it to a variable of type `Source<Int>`. Since `out` makes it covariant, this is allowed. Then define a contravariant consumer: `interface Sink<in T> { fun consume(t: T) }`. Create a `StringSink` and assign to `Sink<Any>`. This demonstrates how `in` and `out` enable subtyping relationships for generic types. Write a function that takes `MutableList<out Number>` and see you can read but not write. This exercise clarifies the often confusing concept of variance.",
                            "whatToSearch": "Kotlin variance in out explained",
                            "resources": [
                                {
                                    "title": "Variance",
                                    "url": "https://kotlinlang.org/docs/generics.html#variance",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Use inline and reified to access generic types at runtime",
                            "description": "Create an inline function `inline fun <reified T> isInstance(value: Any): Boolean = value is T`. Call it with `isInstance<String>(\"Hello\")` and `isInstance<Int>(\"Hello\")`. Notice you can use `T::class` inside the function. Write another inline function that logs the class name: `inline fun <reified T> logType() = println(T::class.simpleName)`. Call `logType<String>()`. This is impossible with regular generics due to type erasure. Then add a `crossinline` or `noinline` to understand when they're needed. This step shows how inline and reified are used in libraries like Gson, Retrofit, and Kotlin coroutines.",
                            "whatToSearch": "Kotlin inline reified type parameter",
                            "resources": [
                                {
                                    "title": "Inline",
                                    "url": "https://kotlinlang.org/docs/inline-functions.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Add constraints and multiple type parameters in real‑world scenarios",
                            "description": "Create a function `fun <T, R> combine(a: T, b: R, transform: (T, R) -> R): R = transform(a, b)`. Call it with `combine(5, 3.14) { a, b -> a + b }`. Next, use upper bounds: `fun <T : Comparable<T>> max(a: T, b: T): T = if (a > b) a else b`. Test with `Int` and `String`. Then create a class `Pair<A, B>` with two type parameters. Implement a method that swaps the pair. This practice solidifies multiple parameters and constraints, which are common in libraries like `Map` and `Pair`.",
                            "whatToSearch": "Kotlin generic constraints multiple parameters",
                            "resources": [
                                {
                                    "title": "Generic Basics",
                                    "url": "https://www.geeksforgeeks.org/kotlin-generics/",
                                    "type": "article"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Generics",
                            "url": "https://kotlinlang.org/docs/generics.html",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Creating Generic Classes and Functions",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": [
                                "Using Type Parameters for Reusability",
                                "Applying Upper Bounds with :",
                                "Handling Multiple Type Parameters"
                            ],
                            "description": "Generic classes and functions allow you to write code that works with different types while preserving type safety. You define type parameters in angle brackets (`<T>`) and use them as placeholders. Constraints like `T : Comparable<T>` restrict what types can be used, enabling operations like comparison. Multiple parameters (`<T, U>`) are common for pairs or maps. This is the foundation for collections, `Result` types, and many libraries. By making code generic, you avoid duplication and reduce bugs. In Kotlin, generics are erased at runtime, but the compiler ensures type correctness during compilation. Mastering them is essential for building robust, reusable components.",
                            "whatToSearch": "Kotlin generic class function tutorial",
                            "resources": [
                                {
                                    "title": "Generic Basics",
                                    "url": "https://www.geeksforgeeks.org/kotlin-generics/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using Inline Functions",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": [
                                "Inlining Lambdas for Performance",
                                "Using noinline to Prevent Inlining",
                                "Understanding crossinline for Non‑Local Returns"
                            ],
                            "description": "`inline` functions tell the compiler to copy the function body and its lambda arguments directly at the call site instead of creating a function object. This eliminates overhead and enables features like `reified` type parameters. It's especially useful for higher‑order functions that accept lambdas (e.g., `repeat`, `apply`). Without `inline`, each lambda would allocate an object. Use `noinline` to mark lambdas that should not be inlined. `crossinline` is used when you want to prevent non‑local returns from inside the lambda, often in inline functions that are used in contexts like builders. Inline functions are a powerful optimization tool, but overuse can increase bytecode size. Use them for small, frequently‑used functions.",
                            "whatToSearch": "Kotlin inline function noinline crossinline",
                            "resources": [
                                {
                                    "title": "Inline Functions",
                                    "url": "https://kotlinlang.org/docs/inline-functions.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Using Variance (in, out)",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": [
                                "Covariant Producers with out",
                                "Contravariant Consumers with in",
                                "Declaration‑Site vs Use‑Site Variance"
                            ],
                            "description": "Variance specifies how generic types with subtyping relationships relate. `out T` (covariant) means you can only produce (return) T; it makes `Source<Derived>` a subtype of `Source<Base>`. `in T` (contravariant) means you can only consume (accept) T; it makes `Sink<Base>` a subtype of `Sink<Derived>`. Kotlin uses declaration‑site variance by default with `in` and `out` on type parameters (e.g., `interface List<out E>`). You can also use use‑site variance with type projections: `MutableList<out Number>`. Understanding variance prevents errors like `List<Int>` not being assignable to `List<Number>` when you want to read, but allows it when you add `out`. This is critical for API design and collection type safety.",
                            "whatToSearch": "Kotlin variance out in explained",
                            "resources": [
                                {
                                    "title": "Variance",
                                    "url": "https://kotlinlang.org/docs/generics.html#variance",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Using Reified Type Parameters",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": [
                                "Accessing Type at Runtime",
                                "Using T::class for Reflection",
                                "Combining reified with inline"
                            ],
                            "description": "In Kotlin, generic types are erased at runtime, meaning you can't check `if (value is T)` or get `T::class` in a regular generic function. `reified` solves this by preserving the type through inlining. You must mark the function `inline` and then use `reified T`. Inside, you can use `T::class` for reflection, type checks, and even construct instances via reflection (with limitations). This is used in libraries like `Gson` for type tokens, in `kotlinx.coroutines` for `launch` with a context, and in `KotlinTest`. Reified type parameters make Kotlin’s generics more powerful than Java's, enabling concise and safe APIs that would otherwise require passing `Class<T>` explicitly.",
                            "whatToSearch": "Kotlin reified type parameter tutorial",
                            "resources": [
                                {
                                    "title": "Reified",
                                    "url": "https://kotlinlang.org/docs/inline-functions.html#reified-type-parameters",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Using Delegation",
                    "goals": [
                        "mobile-dev",
                        "backend-dev",
                        "fullstack-dev",
                        "backend-interviews"
                    ],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": [
                        "Implementing Class Delegation",
                        "Using Delegated Properties",
                        "Building Custom Delegates"
                    ],
                    "whatToSearch": "Kotlin delegation by lazy observable tutorial",
                    "preparationIntro": {
                        "intro": "Class delegation forwards to another object. Property delegation (by lazy, observable) delegates get/set. Use by keyword for both.",
                        "points": [
                            "class Derived(b: Base) : Base by b.",
                            "val x by lazy { compute() }.",
                            "var y by Delegates.observable(init) { _, _, new -> }."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Use class delegation to compose behavior without boilerplate",
                            "description": "Define an interface `Base` with a method `doSomething()`. Create a class `BaseImpl` that implements it. Then create a class `Derived(b: Base) : Base by b`. Now `Derived` automatically delegates all `Base` methods to `b`. Add an overridden method in `Derived` to customize behavior. This eliminates the need to manually forward every method. Use class delegation when you want to add functionality to an existing class without inheritance—it’s a clean alternative to the decorator pattern. Practice by creating a logging wrapper that delegates to a `List` and adds logging for each operation.",
                            "whatToSearch": "Kotlin class delegation example",
                            "resources": [
                                {
                                    "title": "Class Delegation",
                                    "url": "https://www.geeksforgeeks.org/kotlin-delegation/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Use delegated properties for lazy initialization and observation",
                            "description": "Write a property using `by lazy { ... }`. Observe that the initializer runs only the first time you access the property. Then use `Delegates.observable` to track changes: `var name: String by Delegates.observable(\"default\") { _, old, new -> println(\"$old -> $new\") }`. Change the property and see the callback. Also try `vetoable` to reject invalid changes. Next, implement a custom delegate by providing `getValue` and `setValue` operator functions. This step will make you comfortable with property delegation, which is used extensively in Android’s `ViewModel` and `Preference` libraries.",
                            "whatToSearch": "Kotlin delegated property lazy observable",
                            "resources": [
                                {
                                    "title": "Property Delegation",
                                    "url": "https://kotlinlang.org/docs/delegated-properties.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Create a custom delegate for shared preferences or map storage",
                            "description": "Build a delegate that reads/writes from a `Map` or `SharedPreferences`. Define a class `PreferenceDelegate` that takes a `SharedPreferences` reference and a key. Implement `getValue` and `setValue` with appropriate types. Then use `val name by PreferenceDelegate(prefs, \"name\")`. This shows how custom delegates can encapsulate complex storage logic while keeping the property syntax clean. Such patterns are common in dependency injection and configuration frameworks. Practice by creating a delegate that validates email format before setting a string property.",
                            "whatToSearch": "Kotlin custom delegate example",
                            "resources": [
                                {
                                    "title": "Property Delegation",
                                    "url": "https://kotlinlang.org/docs/delegated-properties.html#custom-delegates",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Delegation",
                            "url": "https://kotlinlang.org/docs/delegation.html",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Using Class Delegation with by",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": [
                                "Composing Objects Without Boilerplate",
                                "Forwarding Interface Methods",
                                "Overriding Delegated Methods"
                            ],
                            "description": "Class delegation is a language feature that allows you to implement an interface by delegating all its methods to a provided object. Use the `by` keyword in the class header: `class MyList(list: MutableList<Int>) : MutableList<Int> by list`. This forwards all `MutableList` methods to the `list` instance. You can then override specific methods to add behavior, such as logging or validation, while letting the delegate handle the rest. This is a clean alternative to inheritance and the decorator pattern. It reduces boilerplate and encourages composition. Class delegation works with any interface and is especially useful for wrapper classes, adapters, and when you need to extend third‑party types.",
                            "whatToSearch": "Kotlin class delegation tutorial",
                            "resources": [
                                {
                                    "title": "Class Delegation",
                                    "url": "https://www.geeksforgeeks.org/kotlin-delegation/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using Delegated Properties",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": [
                                "Implementing Lazy Initialization",
                                "Observing Property Changes",
                                "Creating Custom Delegates"
                            ],
                            "description": "Delegated properties let you move property access logic into a delegate object. Common built‑in delegates include `lazy` (computed once), `observable` (callback on changes), and `vetoable` (reject changes). You can also create custom delegates by implementing `getValue` and `setValue`. Delegated properties are used in frameworks for dependency injection, state management, and persistence (e.g., `kotlinx.serialization`, `androidx.compose`). They make property access flexible while keeping the declaration clean. For example, `val user by lazy { loadUser() }` ensures loading only happens when first accessed. Understanding delegated properties helps you write concise, reusable code and leverage Kotlin’s metaprogramming capabilities.",
                            "whatToSearch": "Kotlin delegated properties lazy observable",
                            "resources": [
                                {
                                    "title": "Property Delegation",
                                    "url": "https://kotlinlang.org/docs/delegated-properties.html",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Understanding Coroutines",
                    "goals": [
                        "mobile-dev",
                        "backend-dev",
                        "fullstack-dev",
                        "backend-interviews"
                    ],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": [
                        "Launching Coroutines with launch and async",
                        "Writing Suspend Functions",
                        "Managing Coroutine Lifecycle with Scopes"
                    ],
                    "whatToSearch": "Kotlin coroutines launch async suspend tutorial",
                    "preparationIntro": {
                        "intro": "Coroutines provide structured concurrency for async code. Use launch for fire-and-forget, async for results. suspend functions can pause without blocking threads.",
                        "points": [
                            "launch { } for fire-and-forget.",
                            "async { } returns Deferred for await.",
                            "suspend fun for pausable operations."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Start coroutines with launch and async",
                            "description": "Write a main function with `runBlocking` to start a coroutine scope. Inside, use `launch` to print \"Hello\" after a delay: `launch { delay(1000); println(\"Hello\") }`. Then use `async` to fetch a result: `val deferred = async { delay(500); 42 }` and `println(deferred.await())`. Observe how both coroutines run concurrently. Experiment with `coroutineScope` to ensure all children complete before the scope finishes. This foundation shows how coroutines allow non‑blocking concurrency with a sequential‑looking code. Use the `delay` function instead of `Thread.sleep` to see no thread blocking.",
                            "whatToSearch": "Kotlin coroutines launch async example",
                            "resources": [
                                {
                                    "title": "Coroutine Basics",
                                    "url": "https://www.geeksforgeeks.org/kotlin-coroutines/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Write suspend functions and compose them",
                            "description": "Create a suspend function `suspend fun fetchData(): String { delay(1000); return \"data\" }`. Write another that calls it: `suspend fun process(): String { val data = fetchData(); return \"Processed $data\" }`. Call `process()` inside `runBlocking`. Notice that the code looks sequential but doesn't block threads. Then write a function that performs multiple network calls in parallel using `async`: `val one = async { fetchData() }; val two = async { fetchOther() }; val result = one.await() + two.await()`. This demonstrates how suspend functions enable both sequential and concurrent code without callbacks.",
                            "whatToSearch": "Kotlin suspend function compose",
                            "resources": [
                                {
                                    "title": "suspend",
                                    "url": "https://kotlinlang.org/docs/composing-suspending-functions.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Understand coroutine scope and cancellation",
                            "description": "Create a `CoroutineScope` using `CoroutineScope(Dispatchers.Default)`. Launch a long‑running coroutine inside it. Then call `scope.cancel()` and see the coroutine stop (if it cooperates by checking `isActive` or using `delay`). Also use `withTimeout` to automatically cancel after a timeout. Practice with `Job` and `Deferred` to manage structured concurrency. Write a coroutine that handles cancellation gracefully using `try { ... } finally { ... }` to clean up resources. This exercise is critical for building reliable coroutine‑based applications, especially on Android where view lifecycles need cancellation.",
                            "whatToSearch": "Kotlin coroutine scope cancellation",
                            "resources": [
                                {
                                    "title": "Scope",
                                    "url": "https://www.programiz.com/kotlin-programming/coroutines",
                                    "type": "article"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Coroutines",
                            "url": "https://kotlinlang.org/docs/coroutines-overview.html",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Creating Coroutines with launch and async",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": [
                                "Launching Fire‑and‑Forget Tasks",
                                "Returning Results with Deferred",
                                "Structured Concurrency with CoroutineScope"
                            ],
                            "description": "`launch` and `async` are the two primary coroutine builders. `launch` starts a coroutine that does not return a result; it returns a `Job` that you can use to wait for completion or cancel. `async` returns a `Deferred<T>` (a sub‑type of `Job`) that you can `await` to get the result. Both builders must be called from a coroutine scope (e.g., `runBlocking`, `GlobalScope`, or a custom `CoroutineScope`). Structured concurrency means that a coroutine scope waits for all its child coroutines to complete before completing itself. This prevents resource leaks and ensures predictable execution. Use `launch` for side‑effects and `async` for computations that produce values. They are the foundation for writing concurrent, non‑blocking code.",
                            "whatToSearch": "Kotlin launch vs async",
                            "resources": [
                                {
                                    "title": "Coroutine Basics",
                                    "url": "https://www.geeksforgeeks.org/kotlin-coroutines/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using suspend Functions",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": [
                                "Pausing Coroutines Without Blocking Threads",
                                "Calling Suspend Functions from Coroutines",
                                "Handling Long‑Running Operations"
                            ],
                            "description": "A `suspend` function can be paused and resumed without blocking a thread. It can only be called from another suspend function or a coroutine. Under the hood, the compiler transforms suspend functions into state machines that manage continuations. This allows you to write asynchronous code that looks sequential. Use `delay` to suspend for a given time, `withContext` to switch dispatchers, and `yield` to give up the thread. Suspend functions are the building blocks of coroutine‑based APIs, such as Retrofit’s `suspend` support, Room’s database calls, and network libraries. By marking a function as `suspend`, you declare it as potentially long‑running and enable composition with other suspending code.",
                            "whatToSearch": "Kotlin suspend function tutorial",
                            "resources": [
                                {
                                    "title": "suspend",
                                    "url": "https://kotlinlang.org/docs/composing-suspending-functions.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Understanding Coroutine Scope",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": [
                                "Managing Coroutine Lifecycle",
                                "Cancelling Children Automatically",
                                "Using ViewModelScope and LifecycleScope"
                            ],
                            "description": "A `CoroutineScope` defines the lifecycle of coroutines launched within it. When the scope is cancelled, all its child coroutines are cancelled. This is key to structured concurrency. You can create your own scope with `CoroutineScope(Dispatchers.Default)`. In Android, `viewModelScope` and `lifecycleScope` are provided to tie coroutines to viewmodel or activity lifecycles. Avoid using `GlobalScope` because it lives for the whole application and can lead to memory leaks. Scopes also carry a context that includes a `Dispatcher` and a `Job`. Using scopes properly ensures that coroutines are cleaned up when they're no longer needed, preventing wasted resources and crashes.",
                            "whatToSearch": "Kotlin coroutine scope viewModelScope",
                            "resources": [
                                {
                                    "title": "Scope",
                                    "url": "https://www.programiz.com/kotlin-programming/coroutines",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Using Coroutine Builders and Dispatchers",
                    "goals": [
                        "mobile-dev",
                        "backend-dev",
                        "fullstack-dev",
                        "backend-interviews"
                    ],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": [
                        "Choosing Coroutine Builders",
                        "Switching Threads with Dispatchers",
                        "Working with Flows and StateFlows"
                    ],
                    "whatToSearch": "Kotlin coroutine dispatchers flow stateflow",
                    "preparationIntro": {
                        "intro": "runBlocking blocks for testing. Dispatchers (Main, IO, Default) choose threads. Flow is cold stream; StateFlow and SharedFlow are hot streams for state and events.",
                        "points": [
                            "Dispatchers.Main, IO, Default.",
                            "Flow for cold async streams.",
                            "StateFlow/SharedFlow for hot streams."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Use Dispatchers to control thread pools",
                            "description": "Write a coroutine that logs the thread name before and after a `withContext` switch: `println(Thread.currentThread().name); withContext(Dispatchers.IO) { println(Thread.currentThread().name) }`. Notice how it switches from the default to the IO thread. Use `Dispatchers.Default` for CPU‑intensive work, `Dispatchers.IO` for network/disk, and `Dispatchers.Main` for UI (Android). Practice combining them: `withContext(Dispatchers.IO) { fetchData() }` then update UI on `Main`. This is essential for writing responsive apps that avoid blocking the UI thread.",
                            "whatToSearch": "Kotlin coroutine dispatchers example",
                            "resources": [
                                {
                                    "title": "Dispatchers",
                                    "url": "https://kotlinlang.org/docs/coroutine-context-and-dispatchers.html#dispatchers-and-threads",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Use Flow to handle asynchronous streams",
                            "description": "Create a `flow` that emits numbers: `flow { for (i in 1..5) { delay(100); emit(i) } }`. Collect it with `collect { println(it) }`. Apply operators like `map`, `filter`, and `take`. Observe that the flow runs on the collector thread by default, and you can change with `flowOn`. Use `catch` to handle exceptions. Then convert a flow to `StateFlow` using `stateIn` to share state across collectors. Flows are the reactive stream API in Kotlin, ideal for listening to database updates, network responses, or UI events.",
                            "whatToSearch": "Kotlin Flow tutorial",
                            "resources": [
                                {
                                    "title": "Flow",
                                    "url": "https://kotlinlang.org/docs/flow.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Use StateFlow and SharedFlow for shared state and events",
                            "description": "Create a `StateFlow` with `MutableStateFlow(initialValue)` and update its value. Collect it in multiple places; each collector gets the latest value immediately. Use `SharedFlow` for events that should be collected even if there are no collectors at emission time. Create a `MutableSharedFlow<Event>` and emit events; collect them in a coroutine. This is the recommended way to handle UI state and one‑time events in Android. Practice by building a simple counter with `StateFlow` that updates a UI and a `SharedFlow` that triggers snackbars.",
                            "whatToSearch": "Kotlin StateFlow SharedFlow Android",
                            "resources": [
                                {
                                    "title": "StateFlow",
                                    "url": "https://developer.android.com/kotlin/flow/stateflow-and-sharedflow",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Test coroutines with runBlocking and runTest",
                            "description": "Write a suspend function that performs a delay. Test it using `runBlocking { ... }`. Then write a test with `runTest` from `kotlinx-coroutines-test` that uses virtual time: `runTest { val result = mySuspendFunction(); assertEquals(expected, result) }`. Use `advanceUntilIdle` to handle delays. This practice is crucial for writing reliable coroutine unit tests. Also use `TestDispatcher` to control execution order.",
                            "whatToSearch": "Kotlin coroutine test runTest",
                            "resources": [
                                {
                                    "title": "Builders",
                                    "url": "https://kotlinlang.org/docs/coroutine-context-and-dispatchers.html",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Builders",
                            "url": "https://kotlinlang.org/docs/coroutine-context-and-dispatchers.html",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Using runBlocking, launch, async",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": [
                                "Blocking Test Harness with runBlocking",
                                "Launching Background Work",
                                "Retrieving Results with async"
                            ],
                            "description": "`runBlocking` is a coroutine builder that blocks the current thread until its coroutine completes. It's primarily used for bridging regular code to suspending code, especially in `main` functions and tests. `launch` and `async` are used within a coroutine scope to create new coroutines. `launch` is fire‑and‑forget; `async` returns a `Deferred` that you can `await` for results. Always prefer structured concurrency: use `coroutineScope { }` to launch child coroutines that automatically complete before the scope returns. In production, avoid `runBlocking` except in main functions and tests; use `CoroutineScope` or platform‑specific scopes like `viewModelScope`.",
                            "whatToSearch": "Kotlin runBlocking launch async",
                            "resources": [
                                {
                                    "title": "Builders",
                                    "url": "https://www.geeksforgeeks.org/kotlin-coroutines-on-android/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using Dispatchers for Threading",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": [
                                "Switching Threads with withContext",
                                "Choosing Appropriate Dispatchers",
                                "Understanding Unconfined Dispatcher"
                            ],
                            "description": "Dispatchers determine which thread or thread pool a coroutine runs on. `Dispatchers.Default` uses a shared pool for CPU‑intensive tasks (size equal to number of CPU cores). `Dispatchers.IO` uses a separate pool for blocking I/O operations. `Dispatchers.Main` (available on Android) runs on the UI thread. You can switch dispatchers using `withContext(Dispatchers.IO) { ... }`. `Dispatchers.Unconfined` starts the coroutine in the current thread but resumes in whatever thread the suspended function used—use sparingly. Proper dispatcher usage prevents thread starvation and ensures the UI remains responsive. In tests, you can replace `Main` with `TestDispatcher` for control.",
                            "whatToSearch": "Kotlin Dispatchers threading",
                            "resources": [
                                {
                                    "title": "Dispatchers",
                                    "url": "https://kotlinlang.org/docs/coroutine-context-and-dispatchers.html#dispatchers-and-threads",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Managing State with Flow",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": [
                                "Creating Cold Streams",
                                "Applying Operators (map, filter, catch)",
                                "Handling Backpressure"
                            ],
                            "description": "`Flow` is a cold asynchronous stream. It emits values only when collected. This makes it perfect for data sources like database queries, network responses, or user input. Operators like `map`, `filter`, `transform`, and `catch` allow you to process the stream declaratively. Use `flowOn` to change the context in which the flow runs. Flows support backpressure via `buffer`, `conflate`, and `collectLatest`. For UI state, you often convert a flow to `StateFlow` using `stateIn`. Flows integrate seamlessly with coroutines and are the recommended way to handle streams in modern Kotlin applications.",
                            "whatToSearch": "Kotlin Flow operators",
                            "resources": [
                                {
                                    "title": "Flow",
                                    "url": "https://kotlinlang.org/docs/flow.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Using StateFlow and SharedFlow",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": [
                                "Managing UI State with StateFlow",
                                "Publishing Events with SharedFlow",
                                "Configuring Replay and Buffering"
                            ],
                            "description": "`StateFlow` is a hot flow that always holds a value and replays the latest value to new collectors. It’s ideal for representing UI state. `SharedFlow` is also hot but doesn't have a fixed value; it can replay a configurable number of past events. Use `MutableStateFlow` and `MutableSharedFlow` to create these flows. They are thread‑safe and integrate well with coroutines. In Android, they are used with `viewModelScope` to expose state to the UI and to handle one‑time events like navigation or snackbars. Understanding the difference between cold flows and hot flows is critical for correct state management in reactive applications.",
                            "whatToSearch": "Kotlin StateFlow SharedFlow tutorial",
                            "resources": [
                                {
                                    "title": "StateFlow",
                                    "url": "https://developer.android.com/kotlin/flow/stateflow-and-sharedflow",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                }
            ]
        },

        // =========================================================================
        // PHASE 3: KOTLIN IN PRACTICE (Weeks 7-8)
        // =========================================================================
        {
            "section": 7,
            "title": "Exception Handling, Testing & Kotlin for Android",
            "description": "Error Management, Code Quality, and Android Development",
            "topics": [
                {
                    "title": "Handling Exceptions",
                    "goals": [
                        "mobile-dev",
                        "backend-dev",
                        "fullstack-dev",
                        "backend-interviews"
                    ],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": [
                        "Recovering from Errors with try-catch",
                        "Throwing Meaningful Exceptions",
                        "Using Nothing for Unreachable Code"
                    ],
                    "whatToSearch": "Kotlin exception handling try catch finally throw Nothing",
                    "preparationIntro": {
                        "intro": "Use try-catch-finally for exception handling. Throw with throw. Nothing is the type for functions that never return (throw, infinite loop).",
                        "points": [
                            "try { } catch (e: Exception) { } finally { }.",
                            "throw Exception(\"msg\").",
                            "Nothing for never-returning functions."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Handle exceptions with try-catch-finally and multiple catch blocks",
                            "description": "Write a function that reads a file and parses its content. Use a `try` block to open the file and read it. Add a `catch` for `FileNotFoundException` to handle missing files, and another `catch` for `NumberFormatException` if parsing fails. After the `catch` blocks, add a `finally` block that closes any open resources. Observe that `finally` runs regardless of whether an exception occurred. Then, try to re‑throw an exception after logging it, and see how the exception propagates up the call stack. Experiment with `try` as an expression: assign the result of the `try` to a variable, where the last expression in each `catch` provides a fallback value. This exercise will make you comfortable with Kotlin’s exception handling, which has no checked exceptions—so you only catch what you need.",
                            "whatToSearch": "Kotlin try catch finally multiple catches",
                            "resources": [
                                {
                                    "title": "Try Catch",
                                    "url": "https://www.geeksforgeeks.org/kotlin-exception-handling/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Create and throw custom exceptions for validation and business logic",
                            "description": "Define a custom exception class `class InvalidInputException(message: String) : Exception(message)`. Write a function that validates user input (e.g., age must be between 0 and 120). If invalid, `throw InvalidInputException(\"Age out of range\")`. In the caller, wrap the call in a `try-catch` and handle the custom exception by showing a user‑friendly message. Then create another custom exception `DatabaseException` that wraps a low‑level SQL exception. Throw it from a database layer and catch it in a higher layer, adding context. This practice teaches you to use exceptions for control flow only in exceptional circumstances, and to create meaningful exception types that carry extra information for logging or recovery.",
                            "whatToSearch": "Kotlin custom exception class example",
                            "resources": [
                                {
                                    "title": "Throw",
                                    "url": "https://www.programiz.com/kotlin-programming/exception-handling",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Understand the Nothing type and its use in exhaustive expressions",
                            "description": "Write a function `fun fail(message: String): Nothing = throw IllegalArgumentException(message)`. Call it from another function that returns a `String`. The compiler now knows that after `fail()` the code does not continue, so you can use it as a branch in `when` without an `else`. Create a sealed class `Result` with subclasses `Success` and `Error`. Write a `when` expression that returns a value, and in the `Error` branch, call `fail(\"Unexpected error\")`. Because `fail` returns `Nothing`, the compiler knows the expression is complete without an `else`. Also try using `TODO()` (which also returns `Nothing`) to mark unimplemented code. This step will show you how `Nothing` helps the type system and makes your code more robust, especially in exhaustive checks.",
                            "whatToSearch": "Kotlin Nothing type usage",
                            "resources": [
                                {
                                    "title": "Nothing",
                                    "url": "https://kotlinlang.org/docs/exceptions.html#the-nothing-type",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Exceptions",
                            "url": "https://kotlinlang.org/docs/exceptions.html",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Using try, catch, and finally",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": [
                                "Catching Specific Exceptions",
                                "Cleaning Up with finally",
                                "Using try as an Expression"
                            ],
                            "description": "Kotlin’s exception handling uses `try`, `catch`, and `finally` blocks. You can have multiple `catch` blocks for different exception types, and you should order them from most specific to most general. `finally` always executes, whether an exception occurred or not, making it perfect for releasing resources. Unlike Java, Kotlin does not have checked exceptions, so you are not forced to catch or declare them. You can also use `try` as an expression: the value of the `try` block is the last expression of the `try` body if no exception occurs, or the last expression of the `catch` block that handles the exception. This makes it easy to provide fallback values. For example, `val result = try { parseNumber(input) } catch (e: NumberFormatException) { 0 }`. This conciseness reduces boilerplate and improves readability.",
                            "whatToSearch": "Kotlin try catch as expression",
                            "resources": [
                                {
                                    "title": "Try Catch",
                                    "url": "https://www.geeksforgeeks.org/kotlin-exception-handling/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Throwing Exceptions",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": [
                                "Creating Custom Exceptions",
                                "Throwing with throw",
                                "Using Exceptions for Validation"
                            ],
                            "description": "You throw exceptions in Kotlin with the `throw` keyword. Any exception is an instance of `Throwable`. The standard library includes `Exception` and `RuntimeException`. You can create your own exception classes by extending `Exception` or `RuntimeException`. Throwing an exception should be reserved for truly exceptional situations—don’t use them for normal control flow. When you throw an exception, the runtime searches the call stack for a matching `catch` block. If none is found, the program terminates. In Kotlin, you can also use the `TODO()` function, which returns `Nothing` and throws `NotImplementedError`. This is useful for stubbing during development. Custom exceptions can carry additional data to help with debugging and recovery.",
                            "whatToSearch": "Kotlin throw custom exception",
                            "resources": [
                                {
                                    "title": "Throw",
                                    "url": "https://www.programiz.com/kotlin-programming/exception-handling",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using Nothing Type",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": [
                                "Defining Functions That Never Return",
                                "Using Nothing in Exhaustive when",
                                "Marking Unreachable Code"
                            ],
                            "description": "`Nothing` is a special type in Kotlin that has no values. It is used to indicate that a function never returns normally—it either throws an exception or loops forever. For example, `fun fail(message: String): Nothing = throw IllegalArgumentException(message)`. Because `Nothing` is a subtype of every type, you can use such functions anywhere a value of any type is expected, and the compiler knows that the execution will not continue after that call. This is especially useful in `when` expressions that need to be exhaustive. If you have a sealed class and you handle all subclasses except one that you know is impossible, you can call a `Nothing`‑returning function in the remaining branch, and the compiler will accept it without an `else`. This helps you maintain safety and expressiveness.",
                            "whatToSearch": "Kotlin Nothing type example",
                            "resources": [
                                {
                                    "title": "Nothing",
                                    "url": "https://kotlinlang.org/docs/exceptions.html#the-nothing-type",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Testing Kotlin Code",
                    "goals": [
                        "mobile-dev",
                        "backend-dev",
                        "fullstack-dev",
                        "backend-interviews"
                    ],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": [
                        "Writing Unit Tests with JUnit 5",
                        "Mocking Dependencies with MockK",
                        "Testing Coroutines with runTest"
                    ],
                    "whatToSearch": "Kotlin JUnit MockK runTest tutorial",
                    "preparationIntro": {
                        "intro": "Use JUnit for test structure. MockK for mocking Kotlin classes (handles final by default). Test suspend functions and coroutines with runTest from kotlinx-coroutines-test.",
                        "points": [
                            "@Test, @Before, @After for JUnit.",
                            "MockK for mocks: every { } returns.",
                            "runTest { } for coroutine tests; advanceUntilIdle, virtual time."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Write unit tests with JUnit 5 and assertion libraries",
                            "description": "Set up a Kotlin project with JUnit 5 dependency. Create a simple calculator class with functions like `add`, `divide`. Write test methods annotated with `@Test`. Use `assertEquals` to check results, `assertThrows` to verify exceptions, and `assertTrue` for boolean conditions. Use `@BeforeEach` to set up common test data and `@AfterEach` to clean up. Practice writing descriptive test names like `shouldReturnSumWhenAddingTwoNumbers`. Run the tests from your IDE or Gradle. Also try parameterized tests with `@ParameterizedTest` and `@CsvSource` to test many inputs efficiently. This will give you a solid foundation in unit testing, which is essential for maintaining code quality.",
                            "whatToSearch": "Kotlin JUnit 5 tutorial",
                            "resources": [
                                {
                                    "title": "JUnit",
                                    "url": "https://www.geeksforgeeks.org/unit-testing-in-kotlin/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Mock dependencies with MockK to isolate the unit under test",
                            "description": "Add MockK to your test dependencies. Suppose you have a `UserRepository` interface and a `UserService` that uses it. In your test, create a mock with `val repo = mockk<UserRepository>()`. Stub methods with `every { repo.findById(1) } returns User(1, \"Alice\")`. Then pass the mock to the service. Use `verify` to check that methods were called with expected arguments. For suspend functions, use `coEvery` and `coVerify`. MockK handles Kotlin’s final classes by default, unlike Mockito. Also practice capturing arguments with `slot` and verifying ordering with `verifySequence`. This exercise will teach you to isolate your tests and simulate different scenarios without hitting real dependencies.",
                            "whatToSearch": "Kotlin MockK tutorial",
                            "resources": [
                                {
                                    "title": "MockK",
                                    "url": "https://mockk.io/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Test coroutines with runTest and control virtual time",
                            "description": "Add `kotlinx-coroutines-test` dependency. Write a suspend function that performs a network request with `delay`. In your test, use `runTest { ... }`. Inside, call your suspend function and assert the result. Because `runTest` uses a virtual clock, `delay` does not actually wait. Use `advanceUntilIdle()` to run all pending coroutines. Also test flows: create a `flow` that emits values with delays, and collect them in `runTest`, using `advanceTimeBy` to simulate time passing. Test a `ViewModel` that uses `viewModelScope` by creating a `TestDispatcher` and passing it. This skill is critical for writing reliable, fast tests for coroutine‑based code, especially in Android.",
                            "whatToSearch": "Kotlin coroutine test runTest",
                            "resources": [
                                {
                                    "title": "Coroutine Test",
                                    "url": "https://kotlinlang.org/docs/test-coroutines.html",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Testing",
                            "url": "https://kotlinlang.org/docs/jvm-test-using-junit.html",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Writing Unit Tests with JUnit",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": [
                                "Organizing Tests with Annotations",
                                "Using Assertions",
                                "Parameterized Tests"
                            ],
                            "description": "JUnit is the standard testing framework for Kotlin on the JVM. With JUnit 5, you use `@Test` to mark test methods, `@BeforeEach` and `@AfterEach` for setup and teardown. Assertions like `assertEquals`, `assertTrue`, `assertFalse`, and `assertThrows` help verify behavior. Test methods should be small, focused, and have descriptive names that explain the scenario. Use `@ParameterizedTest` with `@CsvSource` or `@MethodSource` to run the same test with multiple inputs, which reduces duplication. Good tests follow the Arrange‑Act‑Assert pattern: set up the state, perform the action, and verify the result. Writing tests not only catches bugs early but also serves as documentation for your code.",
                            "whatToSearch": "Kotlin JUnit 5 tutorial",
                            "resources": [
                                {
                                    "title": "JUnit",
                                    "url": "https://www.geeksforgeeks.org/unit-testing-in-kotlin/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using MockK for Mocking",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": [
                                "Creating Mocks with mockk",
                                "Stubbing Methods with every",
                                "Verifying Interactions with verify"
                            ],
                            "description": "MockK is a mocking library designed for Kotlin. It handles final classes and can mock static methods, object declarations, and even extension functions. You create mocks with `mockk<ClassName>()`. To define behavior, use `every { mock.method() } returns value`. For suspend functions, use `coEvery`. After exercising your code, you can verify that certain calls happened with `verify { mock.method() }`. You can also capture arguments with `slot` or `capture`. MockK supports `verifyOrder` and `verifySequence` to check the order of calls. Mocking helps you test a class in isolation by replacing its dependencies with controlled substitutes, making your tests fast and deterministic.",
                            "whatToSearch": "Kotlin MockK tutorial",
                            "resources": [
                                {
                                    "title": "MockK",
                                    "url": "https://mockk.io/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Testing Coroutines with runTest",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": [
                                "Using TestDispatcher",
                                "Controlling Virtual Time",
                                "Testing Flows and Suspend Functions"
                            ],
                            "description": "`runTest` from `kotlinx-coroutines-test` provides a controlled environment for testing coroutines. It uses a `TestDispatcher` that virtualizes time, so `delay` calls don’t actually suspend—they advance the virtual clock. You can use `advanceUntilIdle()` to run all pending coroutines, or `advanceTimeBy` to simulate time passing. This makes your tests fast and reliable, even when code uses delays. For flows, you can collect values inside `runTest` and verify emissions. When testing ViewModels, you can create a `TestDispatcher` and inject it to control the execution. This is essential for any Kotlin project that uses coroutines, ensuring that your asynchronous code is testable without actual thread blocking.",
                            "whatToSearch": "Kotlin runTest tutorial",
                            "resources": [
                                {
                                    "title": "Coroutine Test",
                                    "url": "https://kotlinlang.org/docs/test-coroutines.html",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Getting Started with Android Development",
                    "goals": [
                        "mobile-dev",
                        "backend-dev",
                        "fullstack-dev",
                        "backend-interviews"
                    ],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": [
                        "Installing Android Studio and SDK",
                        "Creating Activities and Fragments",
                        "Building UI with Jetpack Compose",
                        "Using View Binding for XML"
                    ],
                    "whatToSearch": "Android Studio Kotlin first app tutorial",
                    "preparationIntro": {
                        "intro": "Install Android Studio and create a Kotlin project. Understand Activities (screens) and Fragments (reusable UI). Use View Binding for XML or Jetpack Compose for declarative UI.",
                        "points": [
                            "Android Studio with Kotlin plugin.",
                            "Activity = screen; Fragment = UI piece.",
                            "Jetpack Compose for declarative UI; View Binding for XML."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Set up Android Studio and create your first project",
                            "description": "Download Android Studio from the official website and install it. Launch it and use the wizard to create a new project. Choose “Empty Activity” and make sure the language is Kotlin. Accept the default package name and minimum SDK. Once the project loads, explore the structure: `app/src/main/java` contains your Kotlin files, `res/layout` holds XML layouts, and `AndroidManifest.xml` declares your app components. Run the app on an emulator (create one via the Device Manager) or a physical device with USB debugging enabled. You should see a “Hello World” screen. This step confirms your environment is ready for Android development and gives you a feel for the project layout.",
                            "whatToSearch": "Android Studio install first project",
                            "resources": [
                                {
                                    "title": "Setup",
                                    "url": "https://www.geeksforgeeks.org/guide-to-install-and-set-up-android-studio/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Create an Activity and understand its lifecycle",
                            "description": "In your project, open `MainActivity.kt`. You'll see it extends `AppCompatActivity`. The `onCreate` method is called when the activity is created—here you set the content view using `setContentView`. Add lifecycle logs: override `onStart`, `onResume`, `onPause`, `onStop`, `onDestroy` and print messages. Run the app and rotate the screen to see how the activity is destroyed and recreated. Then add a second activity: create a new Kotlin class that extends `AppCompatActivity`, and in the first activity, add a button that starts the second activity using an `Intent`. Practice passing data between activities using `putExtra`. Understanding activities and their lifecycle is fundamental to building Android apps.",
                            "whatToSearch": "Android Activity lifecycle tutorial",
                            "resources": [
                                {
                                    "title": "Activities",
                                    "url": "https://developer.android.com/guide/components/activities/intro-activities",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Build a simple UI with Jetpack Compose",
                            "description": "In your project, add Jetpack Compose dependencies (the wizard can create a Compose project). Replace the XML layout with a `@Composable` function in `MainActivity`. Write a `Greeting` composable that takes a name and displays a `Text`. Use `Column` and `Row` for layout, `Button` for interaction, and `remember` to hold state. Add a `TextField` and update the displayed name as the user types. Observe how the UI automatically updates when state changes. This hands‑on will introduce you to declarative UI, which is the modern way to build Android apps. You'll see how Compose reduces boilerplate compared to XML and View Binding.",
                            "whatToSearch": "Jetpack Compose tutorial",
                            "resources": [
                                {
                                    "title": "Compose",
                                    "url": "https://developer.android.com/jetpack/compose",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Use View Binding with XML layouts",
                            "description": "If you prefer XML layouts, enable View Binding in your module’s `build.gradle` by adding `buildFeatures { viewBinding = true }`. In your activity, replace `setContentView(R.layout.activity_main)` with the binding: `val binding = ActivityMainBinding.inflate(layoutInflater); setContentView(binding.root)`. Now you can access views like `binding.textView.text = \"Hello\"`. This is type‑safe and null‑safe, eliminating `findViewById`. Practice by creating a layout with a `TextView` and a `Button`, then handle button clicks via the binding. Also try using `include` layouts and see how the binding works with them. View Binding is still widely used in existing codebases, and understanding it helps you maintain legacy projects.",
                            "whatToSearch": "Android View Binding tutorial",
                            "resources": [
                                {
                                    "title": "View Binding",
                                    "url": "https://developer.android.com/topic/libraries/view-binding",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Android Kotlin",
                            "url": "https://developer.android.com/kotlin",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Setting up Android Studio",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": [
                                "Installing Android Studio and SDK",
                                "Creating a New Project with Kotlin",
                                "Running on Emulator and Device"
                            ],
                            "description": "Android Studio is the official IDE for Android development. It bundles the Android SDK and tools. After installation, use the project wizard to create a new project, selecting Kotlin as the language. The default template includes a simple activity. The project structure includes `app/src/main` where your Kotlin code and resources live. The `build.gradle` files manage dependencies. You can run your app on an emulator (created with AVD Manager) or a physical device with USB debugging enabled. Understanding this setup is the first step to Android development. You'll also need to know about signing your app for release and managing build variants.",
                            "whatToSearch": "Android Studio setup tutorial",
                            "resources": [
                                {
                                    "title": "Setup",
                                    "url": "https://www.geeksforgeeks.org/guide-to-install-and-set-up-android-studio/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Creating Activities and Fragments",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": [
                                "Defining Activities",
                                "Managing Fragments",
                                "Handling Lifecycle Events"
                            ],
                            "description": "An Activity represents a screen with a user interface. Fragments are reusable UI components that live inside an activity, making it easier to build adaptive layouts for different screen sizes. Activities have a lifecycle (onCreate, onStart, onResume, onPause, onStop, onDestroy). You can navigate between activities with Intents. Fragments also have their own lifecycle, closely tied to the hosting activity. You add fragments to activities using a `FragmentManager`. Mastering activities and fragments is essential for structuring Android apps, especially when you need to handle configuration changes (like rotation) and navigation between screens.",
                            "whatToSearch": "Android Activity Fragment tutorial",
                            "resources": [
                                {
                                    "title": "Activities",
                                    "url": "https://developer.android.com/guide/components/activities/intro-activities",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Building UI with Jetpack Compose",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": [
                                "Writing Composable Functions",
                                "Managing State with remember",
                                "Applying Modifiers"
                            ],
                            "description": "Jetpack Compose is a modern toolkit for building UI using a declarative approach. Instead of XML layouts, you write `@Composable` functions that describe what the UI should look like based on the current state. State changes trigger automatic recomposition. Use `remember` to store local state, and `mutableStateOf` to create observable values. Layouts are built with composables like `Column`, `Row`, and `Box`. Styling is done with `Modifier`. Compose integrates seamlessly with coroutines and ViewModel. It reduces boilerplate and makes UI code more predictable. Google recommends Compose for new projects, so learning it is a valuable skill for modern Android development.",
                            "whatToSearch": "Jetpack Compose tutorial",
                            "resources": [
                                {
                                    "title": "Compose",
                                    "url": "https://developer.android.com/jetpack/compose",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Using View Binding",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": [
                                "Enabling View Binding",
                                "Accessing Views Safely",
                                "Using Binding in Activities and Fragments"
                            ],
                            "description": "View Binding generates a binding class for each XML layout, providing direct, type‑safe access to views. It eliminates `findViewById` and reduces the risk of null pointer exceptions. To use it, enable `viewBinding` in your module’s `build.gradle`. In an activity, inflate the binding using `ActivityMainBinding.inflate(layoutInflater)`, then set the root view with `setContentView(binding.root)`. In a fragment, inflate the binding in `onCreateView` and store it. Access views like `binding.textView.text`. View Binding also supports `include` layouts, generating nested binding fields. It’s an essential tool for any project that still uses XML layouts, making UI code safer and more concise.",
                            "whatToSearch": "Android View Binding tutorial",
                            "resources": [
                                {
                                    "title": "View Binding",
                                    "url": "https://developer.android.com/topic/libraries/view-binding",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Using Android Jetpack",
                    "goals": [
                        "mobile-dev",
                        "backend-dev",
                        "fullstack-dev",
                        "backend-interviews"
                    ],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": [
                        "Managing UI State with ViewModel",
                        "Storing Data with Room",
                        "Injecting Dependencies with Hilt",
                        "Navigating with Navigation Component"
                    ],
                    "whatToSearch": "Android Jetpack ViewModel Room Hilt Navigation tutorial",
                    "preparationIntro": {
                        "intro": "Jetpack provides ViewModel (survives config changes), LiveData/StateFlow (reactive data), Room (SQLite ORM), Navigation, and Hilt (dependency injection). Use for modern architecture.",
                        "points": [
                            "ViewModel for UI data that survives rotation.",
                            "Room for local database; Hilt for DI.",
                            "Navigation Component for screens."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Use ViewModel and LiveData to survive configuration changes",
                            "description": "Add the ViewModel dependency. Create a `MyViewModel` class that extends `ViewModel`. Inside, store a `MutableLiveData` and expose it as a `LiveData`. In your activity or fragment, obtain the ViewModel using `ViewModelProvider(this).get(MyViewModel::class.java)`. Observe the LiveData and update the UI. Rotate the screen and see that the data survives. Then migrate to `StateFlow` for a more modern approach: use `MutableStateFlow` in the ViewModel and collect it in the UI using `repeatOnLifecycle`. This pattern is the foundation of the recommended Android architecture, keeping UI logic separate from lifecycle management.",
                            "whatToSearch": "Android ViewModel LiveData tutorial",
                            "resources": [
                                {
                                    "title": "ViewModel",
                                    "url": "https://www.geeksforgeeks.org/viewmodel-in-android-architecture-components/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Add Room database for local storage",
                            "description": "Add Room dependencies. Define an `@Entity` data class `User` with fields like `id` (primary key) and `name`. Create a `UserDao` interface annotated with `@Dao`, containing methods like `@Insert`, `@Update`, `@Delete`, and `@Query('SELECT * FROM user')`. Then create an abstract `AppDatabase` class extending `RoomDatabase`, listing the entity and the DAO. Build the database instance using `Room.databaseBuilder`. Use coroutines to perform database operations off the main thread, calling suspend functions in the DAO. Observe how Room validates your SQL at compile time. This gives you type‑safe local persistence with minimal boilerplate.",
                            "whatToSearch": "Android Room database tutorial",
                            "resources": [
                                {
                                    "title": "Room",
                                    "url": "https://developer.android.com/training/data-storage/room",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Inject dependencies with Hilt",
                            "description": "Add Hilt dependencies. Annotate your `Application` class with `@HiltAndroidApp`. In your Activity, add `@AndroidEntryPoint`. Use `@Inject` to request dependencies in constructors. For interfaces, create a `@Module` and a `@Provides` function. Scope dependencies with `@Singleton` if needed. Inject a `Repository` into your ViewModel using `@Inject constructor` and `@HiltViewModel`. Then, in your activity, get the ViewModel with `by viewModels()`. Hilt reduces the boilerplate of manual dependency injection, making your code more testable and modular.",
                            "whatToSearch": "Hilt Android dependency injection tutorial",
                            "resources": [
                                {
                                    "title": "Hilt",
                                    "url": "https://developer.android.com/training/dependency-injection/hilt-android",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Implement navigation with Navigation Component",
                            "description": "Add Navigation dependencies. Create a navigation graph XML (nav graph) under `res/navigation`. Define destinations (fragments or activities) and actions. In your main activity, add a `NavHostFragment` referencing the nav graph. Use `NavController` to navigate with `findNavController().navigate(R.id.action_source_to_dest)`. Use Safe Args to pass type‑safe arguments between destinations. Support deep links by adding `deeplink` tags. The Navigation Component simplifies in‑app navigation, handles the back stack, and works seamlessly with both XML and Compose.",
                            "whatToSearch": "Android Navigation Component tutorial",
                            "resources": [
                                {
                                    "title": "Navigation",
                                    "url": "https://developer.android.com/guide/navigation",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Jetpack",
                            "url": "https://developer.android.com/jetpack",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Using ViewModel and LiveData",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": [
                                "Storing UI State",
                                "Surviving Configuration Changes",
                                "Observing Data with Lifecycle Awareness"
                            ],
                            "description": "ViewModel is a Jetpack component that stores UI‑related data and survives configuration changes like screen rotations. It is lifecycle‑aware and will not be destroyed until the associated scope (activity or fragment) is finished. LiveData is an observable data holder that respects the lifecycle of its observers, updating only when the observer is in an active state (STARTED or RESUMED). Together, they form a solid foundation for managing UI state. LiveData eliminates memory leaks and crashes due to stopped activities. In newer code, you might prefer StateFlow, which offers more flexibility, but LiveData remains widely used. Learning ViewModel is essential for building robust Android apps.",
                            "whatToSearch": "Android ViewModel LiveData tutorial",
                            "resources": [
                                {
                                    "title": "ViewModel",
                                    "url": "https://www.geeksforgeeks.org/viewmodel-in-android-architecture-components/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using Room Database",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": [
                                "Defining Entities and DAOs",
                                "Performing SQL Queries at Compile Time",
                                "Using Coroutines with Room"
                            ],
                            "description": "Room is an SQLite object mapping library that provides an abstraction layer over SQLite. It verifies your SQL queries at compile time, reducing runtime errors. You define entities (tables) with `@Entity`, data access objects (DAOs) with `@Dao`, and a database class with `@Database`. Room integrates with coroutines: you can mark DAO methods as `suspend` to run them on a background thread automatically. It also supports Flow, allowing you to observe database changes. Room is a core part of the recommended Android architecture, enabling local data persistence with minimal boilerplate.",
                            "whatToSearch": "Android Room database tutorial",
                            "resources": [
                                {
                                    "title": "Room",
                                    "url": "https://developer.android.com/training/data-storage/room",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Using Hilt for Dependency Injection",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": [
                                "Setting Up Hilt",
                                "Injecting Dependencies into Android Classes",
                                "Scoping with @Singleton"
                            ],
                            "description": "Hilt is a dependency injection library built on Dagger that simplifies injecting dependencies into Android components. With annotations like `@HiltAndroidApp`, `@AndroidEntryPoint`, and `@Inject`, you can wire dependencies with little setup. You can create modules with `@Module` and `@Provides` to provide interfaces or third‑party objects. Hilt automatically handles the component hierarchy (Application, Activity, Fragment, ViewModel, etc.) and scopes. It improves testability by allowing you to replace dependencies in tests. Mastering Hilt helps you manage complex dependencies and follow the principle of inversion of control.",
                            "whatToSearch": "Hilt Android tutorial",
                            "resources": [
                                {
                                    "title": "Hilt",
                                    "url": "https://developer.android.com/training/dependency-injection/hilt-android",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Using Navigation Component",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": [
                                "Creating Navigation Graphs",
                                "Passing Data with Safe Args",
                                "Handling Deep Links"
                            ],
                            "description": "The Navigation Component provides a framework for in‑app navigation, including a visual editor in Android Studio. You define a navigation graph (XML) that contains your app’s destinations (fragments, activities) and the actions that connect them. The `NavController` handles navigation and the back stack. Safe Args generates type‑safe argument passing between destinations. The component also supports deep linking, bottom navigation, and navigation drawers. Using Navigation Component makes it easier to visualize your app’s navigation flow and ensures consistent handling of the back stack.",
                            "whatToSearch": "Android Navigation Component tutorial",
                            "resources": [
                                {
                                    "title": "Navigation",
                                    "url": "https://developer.android.com/guide/navigation",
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
            "title": "Best Practices & Projects",
            "description": "Code Quality and Real-World Applications",
            "topics": [
                {
                    "title": "Following Kotlin Best Practices",
                    "goals": [
                        "mobile-dev",
                        "backend-dev",
                        "fullstack-dev",
                        "backend-interviews"
                    ],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": [
                        "Writing Idiomatic Kotlin Code",
                        "Using Scope Functions Effectively",
                        "Interoperating with Java",
                        "Enforcing Code Quality with Linters"
                    ],
                    "whatToSearch": "Kotlin best practices idioms scope functions ktlint detekt tutorial",
                    "preparationIntro": {
                        "intro": "Follow Kotlin idioms: prefer val, use data classes, leverage scope functions. When calling Java, use @JvmStatic, @JvmOverloads; be aware of platform types. Use ktlint and detekt for style.",
                        "points": [
                            "Prefer val, data classes, when over switch.",
                            "Scope functions: let, run, with, apply, also.",
                            "@JvmStatic, @JvmOverloads for Java interop; platform types."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Study and apply Kotlin idioms to make code concise and safe",
                            "description": "Start by reading the official Kotlin idioms documentation. Then pick a piece of existing Java or Kotlin code that uses verbose patterns—like manual null checks, mutable variables, or long if‑else chains—and rewrite it in idiomatic Kotlin. Use `val` instead of `var` where possible, replace if‑else chains with `when` expressions, and replace Java‑style getters/setters with properties. Introduce data classes for simple data holders, use string templates instead of concatenation, and leverage safe call (`?.`) and Elvis (`?:`) operators to handle nulls elegantly. After rewriting, compare the line count and readability. Also, refactor a small function to use expression body syntax. This exercise will internalize the Kotlin way of writing clean, expressive code that leverages the language’s features to avoid common pitfalls.",
                            "whatToSearch": "Kotlin idioms and coding conventions",
                            "resources": [
                                {
                                    "title": "Idioms",
                                    "url": "https://kotlinlang.org/docs/idioms.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Master scope functions to simplify object configuration and null handling",
                            "description": "Create a class `Person` with several properties. Write a block of code that creates an instance and sets its properties using `apply`: `val person = Person().apply { name = \"Alice\"; age = 30 }`. Then write a function that takes a nullable `String?` and returns its length using `let`: `input?.let { it.length } ?: 0`. Practice using `run` to execute a block and return a result, and `with` to call multiple methods on an object without repeating its name. Also use `also` to perform side effects like logging during object creation. Write a small DSL example where you combine these functions to build a configuration object fluently. This step will help you choose the right scope function for each situation—`apply` for configuration, `let` for nullability and transformation, `run` for computing a result from an object, `with` for calling multiple functions, and `also` for extra operations.",
                            "whatToSearch": "Kotlin scope functions let run with apply also examples",
                            "resources": [
                                {
                                    "title": "Scope Functions",
                                    "url": "https://www.geeksforgeeks.org/kotlin-scope-function/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Handle Java interoperability gracefully with annotations and null safety",
                            "description": "Create a Kotlin class with a companion object that contains a method with default arguments. Annotate it with `@JvmStatic` and `@JvmOverloads`, then call it from a Java class to see how the overloads are generated. Write a Kotlin function that accepts a `String` parameter and call it from Java with a `null` value—observe the platform type behavior. Then modify the Kotlin function to expect a `String?` and add a null check. Use `@JvmName` to avoid signature clashes when overloading with generics. Also, write a Kotlin function that returns a nullable type and see how it appears as `@Nullable` in Java. This hands‑on will teach you to write Kotlin code that feels natural to Java callers and to safely handle the nullability ambiguity of platform types.",
                            "whatToSearch": "Kotlin Java interop JvmStatic JvmOverloads platform types",
                            "resources": [
                                {
                                    "title": "Java Interop",
                                    "url": "https://kotlinlang.org/docs/java-interop.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Enforce consistent code style with ktlint and detekt in your project",
                            "description": "Set up a Kotlin project (or use an existing one) and add ktlint and detekt as Gradle plugins. Configure ktlint to format code automatically during build: run `./gradlew ktlintFormat` and observe how it fixes indentation, spacing, and other style issues. Add detekt and run `./gradlew detekt` to see static analysis reports highlighting complexity, unused variables, or potential bugs. Customize the detekt rules to match your team’s guidelines. Then integrate both tools into your CI pipeline (e.g., GitHub Actions) so that every pull request is checked for style and quality. This exercise will help you maintain a clean, consistent codebase and catch issues early. You’ll also learn how to configure these tools and interpret their reports, a vital skill for professional development.",
                            "whatToSearch": "Kotlin ktlint detekt setup tutorial",
                            "resources": [
                                {
                                    "title": "ktlint",
                                    "url": "https://github.com/pinterest/ktlint",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Best Practices",
                            "url": "https://kotlinlang.org/docs/coding-conventions.html",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Writing Idiomatic Kotlin",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": [
                                "Applying Conciseness with val and data classes",
                                "Replacing Verbose Patterns with when and expressions",
                                "Leveraging Null Safety Features"
                            ],
                            "description": "Idiomatic Kotlin means writing code that takes full advantage of the language’s features while staying readable and maintainable. This includes using `val` over `var` to promote immutability, preferring data classes for simple data holders, and using `when` expressions instead of long if‑else chains. String templates eliminate messy concatenation, and the Elvis operator (`?:`) combined with safe calls (`?.`) makes null handling concise and safe. You should also favor single‑expression functions where the body is a single expression, and use the `in` operator for range checks. Following the official coding conventions ensures your code looks familiar to other Kotlin developers. Reading the “Idioms” documentation and regularly refactoring your old code to adopt these patterns will train you to write Kotlin that is both elegant and robust.",
                            "whatToSearch": "Kotlin idioms and coding conventions examples",
                            "resources": [
                                {
                                    "title": "Idioms",
                                    "url": "https://kotlinlang.org/docs/idioms.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Using Scope Functions",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": [
                                "Configuring Objects with apply",
                                "Performing Nullable Operations with let",
                                "Building DSLs with run and with"
                            ],
                            "description": "Scope functions are a family of functions that allow you to execute a block of code within the context of an object. They differ in how they refer to the context object (`this` or `it`) and what they return (the context object or the lambda result). `apply` returns the receiver after configuring it, perfect for object initialization. `also` returns the receiver but is used for side effects. `let` uses `it` and returns the lambda result, ideal for null checks and transformations. `run` works like `apply` but returns the lambda result, useful for computing a value from an object. `with` is a non‑extension version of `run`. Choosing the right one makes your code more expressive and reduces boilerplate. Mastering them is a hallmark of writing idiomatic Kotlin.",
                            "whatToSearch": "Kotlin scope functions differences tutorial",
                            "resources": [
                                {
                                    "title": "Scope Functions",
                                    "url": "https://www.geeksforgeeks.org/kotlin-scope-function/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Calling Java from Kotlin",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": [
                                "Using @JvmStatic and @JvmOverloads",
                                "Handling Platform Types Safely",
                                "Avoiding Naming Conflicts with @JvmName"
                            ],
                            "description": "Kotlin’s seamless Java interoperability is a major strength, but you need to understand some details to avoid surprises. When you expose Kotlin code to Java, annotations like `@JvmStatic` make companion object members accessible as static methods. `@JvmOverloads` generates Java overloads for functions with default arguments. Platform types (e.g., `String!`) come from Java where nullability is unknown—you should treat them as nullable until proven otherwise. Use safe calls or the `!!` operator cautiously. For naming conflicts (e.g., two Kotlin functions that compile to the same JVM signature), use `@JvmName`. Knowing these interop features ensures your mixed codebase works correctly and feels natural from both sides.",
                            "whatToSearch": "Kotlin Java interop best practices",
                            "resources": [
                                {
                                    "title": "Java Interop",
                                    "url": "https://kotlinlang.org/docs/java-interop.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Using Linters and Formatters",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": [
                                "Enforcing Style with ktlint",
                                "Catching Bugs with detekt",
                                "Integrating Tools into CI"
                            ],
                            "description": "Automated code style and static analysis tools are essential for team projects. ktlint formats code according to the Kotlin style guide, and you can run it automatically on save or during build. detekt goes further, analyzing complexity, potential bugs, and code smells. You can configure rule sets to match your team’s preferences. Adding these tools to your Gradle build and CI pipeline (e.g., GitHub Actions) ensures that every commit adheres to the same standards, reducing review time and preventing common errors. Learning to set up and customize these tools will make you more productive in a team environment and help you produce cleaner, more maintainable code.",
                            "whatToSearch": "Kotlin ktlint detekt tutorial",
                            "resources": [
                                {
                                    "title": "ktlint",
                                    "url": "https://github.com/pinterest/ktlint",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Building Real-World Projects",
                    "goals": [
                        "mobile-dev",
                        "backend-dev",
                        "fullstack-dev",
                        "backend-interviews"
                    ],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": [
                        "Creating End‑to‑End Applications",
                        "Integrating JSON Serialization and Networking",
                        "Exploring Multiplatform and Backend Development"
                    ],
                    "whatToSearch": "Kotlin real world project ideas KMP Ktor Android",
                    "preparationIntro": {
                        "intro": "Apply Kotlin skills in full projects. Add serialization (JSON), Retrofit for networking, Gradle Kotlin DSL for builds. Use tailrec for recursion. KMP shares logic; Ktor for backend.",
                        "points": [
                            "Build a complete app (Android + Retrofit + Room, or Ktor backend).",
                            "kotlinx.serialization or Gson for JSON; Retrofit for APIs.",
                            "Gradle Kotlin DSL; tailrec for recursive functions."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Build a complete Android app using modern architecture",
                            "description": "Create an Android app that fetches a list of items from a public REST API and displays them. Use MVVM with ViewModel and StateFlow, Room for caching, and Retrofit for network calls. Implement offline support: when there’s no network, show cached data. Add a detail screen and use Navigation Component for transitions. Write unit tests for the ViewModel and repository using MockK and runTest. Finally, sign the app and generate a release APK. This project will exercise all the major Kotlin and Android components you’ve learned, and give you a portfolio‑ready application.",
                            "whatToSearch": "Kotlin Android MVVM Retrofit Room tutorial",
                            "resources": [
                                {
                                    "title": "Projects",
                                    "url": "https://developer.android.com/courses",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Integrate JSON serialization using kotlinx.serialization",
                            "description": "Take an existing project or create a new one that consumes a REST API. Add the kotlinx.serialization plugin and dependency. Define data classes annotated with `@Serializable`. Write a function that fetches JSON and uses `Json.decodeFromString` to parse it into your objects. Compare this approach with Gson and note how kotlinx.serialization handles default values, nullable types, and polymorphic serialization. Also practice writing a custom serializer if your data format is non‑standard. This hands‑on will make you comfortable with compile‑time safe JSON handling, which is essential for any networked application.",
                            "whatToSearch": "Kotlin kotlinx.serialization tutorial",
                            "resources": [
                                {
                                    "title": "Serialization",
                                    "url": "https://kotlinlang.org/docs/serialization.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Set up Retrofit for type‑safe network calls",
                            "description": "Create a Retrofit service interface with suspend functions for your API endpoints. Use a converter (kotlinx.serialization or Gson) to automatically map JSON to Kotlin objects. Add an OkHttp interceptor to log requests and add authentication headers. Write a repository that calls the service and handles errors using sealed classes. Then integrate the repository into a ViewModel that uses StateFlow to expose the data. Write tests that mock the service using MockK and verify that the ViewModel behaves correctly. This step will teach you how to build a robust networking layer that integrates seamlessly with coroutines and your architecture.",
                            "whatToSearch": "Retrofit Kotlin suspend function tutorial",
                            "resources": [
                                {
                                    "title": "Retrofit",
                                    "url": "https://square.github.io/retrofit/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Convert your Gradle build scripts to Kotlin DSL",
                            "description": "Take a project that uses Groovy for build scripts and convert it to `build.gradle.kts`. Start with the root project, then migrate module‑level scripts. Use Kotlin’s type‑safe accessors for dependencies and plugins. Learn how to define custom tasks and reuse build logic with conventions. Experience how the IDE provides autocomplete and type checking in the scripts, making builds more reliable. This skill is especially valuable in larger projects where maintainability of build logic matters.",
                            "whatToSearch": "Gradle Kotlin DSL migration tutorial",
                            "resources": [
                                {
                                    "title": "Gradle Kotlin DSL",
                                    "url": "https://docs.gradle.org/current/userguide/kotlin_dsl.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Apply tailrec to optimize recursive algorithms",
                            "description": "Write a recursive function to compute Fibonacci numbers using the naive approach, and notice how it quickly crashes with stack overflow for large inputs. Then rewrite it as a tail‑recursive function using the `tailrec` modifier: `tailrec fun fib(n: Int, a: Long = 0, b: Long = 1): Long = if (n == 0) a else fib(n - 1, b, a + b)`. Compare the performance and stack usage. Also implement a tail‑recursive version of factorial or a depth‑first search. This exercise demonstrates how to write efficient recursion in Kotlin without risking stack overflow.",
                            "whatToSearch": "Kotlin tailrec recursive function example",
                            "resources": [
                                {
                                    "title": "tailrec",
                                    "url": "https://kotlinlang.org/docs/functions.html#tail-recursive-functions",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Build a Kotlin Multiplatform module to share code between Android and iOS",
                            "description": "Create a new Kotlin Multiplatform project using the wizard. Define a common module (`commonMain`) that contains your business logic (e.g., a repository, data models). Use expect/actual to provide platform‑specific implementations (e.g., for file access or platform‑specific APIs). Build the shared library and consume it from an Android app and an iOS app. Practice writing tests in the common module that run on all platforms. This will give you hands‑on experience with code sharing, a key advantage of Kotlin for cross‑platform projects.",
                            "whatToSearch": "Kotlin Multiplatform tutorial Android iOS",
                            "resources": [
                                {
                                    "title": "KMP",
                                    "url": "https://kotlinlang.org/docs/multiplatform.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Create a backend service with Ktor",
                            "description": "Set up a Ktor project (using the official generator). Define a simple REST API with routes that return JSON using kotlinx.serialization. Add authentication using JWT, and connect to a database using Exposed or JDBC. Use Ktor’s plugins for logging, compression, and CORS. Test your API with `runBlocking` and the built‑in test client. Deploy the service to a cloud platform like Heroku or a Docker container. This project will teach you how to build lightweight, coroutine‑based backends with Kotlin, opening up server‑side opportunities.",
                            "whatToSearch": "Ktor Kotlin REST API tutorial",
                            "resources": [
                                {
                                    "title": "Ktor",
                                    "url": "https://ktor.io/",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Project Ideas",
                            "url": "https://www.geeksforgeeks.org/kotlin-projects/",
                            "type": "article"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Creating Complete Applications",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": [
                                "Building Full‑Stack Kotlin Apps",
                                "Applying MVVM and Clean Architecture",
                                "Deploying and Publishing Projects"
                            ],
                            "description": "A complete application ties together all the skills you’ve learned: object‑oriented programming, functional constructs, coroutines, testing, and framework specifics. Choose a domain—like a weather app, a note‑taking app, or a simple e‑commerce backend—and implement it end‑to‑end. For Android, follow the recommended architecture (UI layer, domain layer, data layer) using Jetpack Compose or View Binding. For a backend, design RESTful endpoints with Ktor or Spring Boot. Add authentication, error handling, logging, and persistence. Write comprehensive tests (unit, integration, UI). Finally, package your app for distribution (APK/AAB for Android, Docker image for backend). Building such a project consolidates your knowledge and gives you a tangible portfolio piece.",
                            "whatToSearch": "Kotlin complete app tutorial Android backend",
                            "resources": [
                                {
                                    "title": "Projects",
                                    "url": "https://developer.android.com/courses",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Using JSON Serialization",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": [
                                "Parsing JSON with kotlinx.serialization",
                                "Handling Polymorphic Types",
                                "Using Custom Serializers"
                            ],
                            "description": "JSON is the de facto format for data exchange. Kotlin’s official serialization library (`kotlinx.serialization`) provides compile‑time safe conversion between Kotlin objects and JSON. Mark your data classes with `@Serializable`, and use `Json.decodeFromString` and `Json.encodeToString` to convert. Unlike reflection‑based libraries (like Gson), it works on all Kotlin targets (JVM, JS, Native) and handles default values, nullable types, and polymorphic classes seamlessly. You can also write custom serializers for complex scenarios. This approach reduces runtime errors and improves performance. Integrating it with Retrofit or Ktor is straightforward, making it the preferred choice for modern Kotlin projects.",
                            "whatToSearch": "Kotlin kotlinx.serialization tutorial",
                            "resources": [
                                {
                                    "title": "Serialization",
                                    "url": "https://kotlinlang.org/docs/serialization.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Using Retrofit for API Calls",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": [
                                "Defining Type‑Safe HTTP Endpoints",
                                "Integrating with Coroutines",
                                "Handling Errors and Interceptors"
                            ],
                            "description": "Retrofit is a type‑safe HTTP client that turns your API definition into a Kotlin interface. Annotate methods with `@GET`, `@POST`, etc., and use suspend functions for coroutine support. Retrofit automatically converts JSON responses into your data classes using a converter (e.g., kotlinx.serialization or Gson). You can add interceptors for logging, authentication, or caching. Error handling is done by checking the result of the suspend call and using sealed classes to represent success or failure. Retrofit is widely adopted in Android development and works equally well in backend projects, making it a core skill for any Kotlin developer building networked applications.",
                            "whatToSearch": "Retrofit Kotlin suspend coroutines tutorial",
                            "resources": [
                                {
                                    "title": "Retrofit",
                                    "url": "https://square.github.io/retrofit/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Using Gradle Kotlin DSL",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": [
                                "Writing Type‑Safe Build Scripts",
                                "Leveraging IDE Support",
                                "Managing Multi‑Module Builds"
                            ],
                            "description": "The Gradle Kotlin DSL (build.gradle.kts) offers a type‑safe alternative to the traditional Groovy DSL. It provides autocompletion, refactoring, and compile‑time checks, reducing errors in build logic. You can define dependencies, plugins, and tasks using Kotlin syntax, and even share common build logic across modules using convention plugins. While the Groovy DSL is still common, the Kotlin DSL is increasingly the standard for new projects. Migrating existing builds can be done incrementally, but starting new projects with it gives you a better development experience. Mastering it helps you write cleaner, more maintainable build scripts.",
                            "whatToSearch": "Gradle Kotlin DSL build.gradle.kts tutorial",
                            "resources": [
                                {
                                    "title": "Gradle Kotlin DSL",
                                    "url": "https://docs.gradle.org/current/userguide/kotlin_dsl.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Using tailrec for Recursion",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": [
                                "Optimizing Recursive Functions",
                                "Preventing Stack Overflow",
                                "Writing Functional Code"
                            ],
                            "description": "Recursion is a natural way to solve problems like traversing trees or implementing algorithms. However, deep recursion can lead to stack overflow. Kotlin’s `tailrec` modifier instructs the compiler to transform a tail‑recursive function into an efficient iterative loop, eliminating the risk of stack overflow. The key is that the recursive call must be the last operation in the function (tail position). For example, `tailrec fun factorial(n: Int, acc: Int = 1): Int = if (n <= 1) acc else factorial(n - 1, n * acc)`. This allows you to write elegant recursive code without performance penalties. Use `tailrec` whenever you have a recursive algorithm that can be expressed in tail‑recursive form.",
                            "whatToSearch": "Kotlin tailrec function example",
                            "resources": [
                                {
                                    "title": "tailrec",
                                    "url": "https://kotlinlang.org/docs/functions.html#tail-recursive-functions",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Using Kotlin Multiplatform (KMP)",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": [
                                "Sharing Code Across Platforms",
                                "Using expect/actual",
                                "Building for Android and iOS"
                            ],
                            "description": "Kotlin Multiplatform allows you to write common code for Android, iOS, web, and server, while still leveraging platform‑specific APIs. In the common module, you place shared logic—like networking, data models, and business rules. For platform‑specific parts, you use `expect` declarations and provide `actual` implementations on each target. This reduces duplication and ensures consistency across platforms. KMP is especially popular for mobile apps where you want to share business logic but keep native UIs. Learning KMP gives you a competitive edge in cross‑platform development and is supported by a growing ecosystem of libraries.",
                            "whatToSearch": "Kotlin Multiplatform tutorial",
                            "resources": [
                                {
                                    "title": "KMP",
                                    "url": "https://kotlinlang.org/docs/multiplatform.html",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Server-Side Kotlin with Ktor",
                            "goals": [
                                "mobile-dev",
                                "backend-dev",
                                "fullstack-dev",
                                "backend-interviews"
                            ],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": [
                                "Building REST APIs with Ktor",
                                "Using Coroutines on the Server",
                                "Deploying as a Microservice"
                            ],
                            "description": "Ktor is a coroutine‑based framework for building asynchronous servers and clients. It’s lightweight, modular, and runs on the JVM, Android, and native. You define routes, handle requests, and use plugins for authentication, serialization, and logging. Ktor’s engine can run on Netty, Jetty, or even as a standalone server. Its client module is also excellent for making HTTP calls. With coroutines at its core, Ktor lets you write non‑blocking code that’s easy to read and maintain. It’s a great choice for microservices, REST APIs, or even GraphQL endpoints. Learning Ktor opens up the world of server‑side Kotlin, complementing your mobile or backend skills.",
                            "whatToSearch": "Ktor Kotlin server tutorial",
                            "resources": [
                                {
                                    "title": "Ktor",
                                    "url": "https://ktor.io/",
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

