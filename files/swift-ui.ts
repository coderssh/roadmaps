import { Roadmap } from '@/types/roadmap';

export const swiftUiRoadmap: Roadmap = {
    slug: 'swift-ui',
    title: 'Swift & SwiftUI Roadmap',
    description: 'Follow a complete beginner-to-advanced Swift & SwiftUI roadmap to build production-ready iOS apps using modern Swift and SwiftUI practices.',
    type: 'technology',
    introduction: {
        whatIs: 'Swift is Apple\'s modern, safe, and fast programming language for iOS, macOS, watchOS, and beyond. SwiftUI is Apple\'s declarative UI framework—you describe what the UI should look like, and SwiftUI handles updates. Together they power modern Apple app development with less code and better performance.',
        whyNeeded: 'Swift and SwiftUI are the future of Apple development. Swift is type-safe, expressive, and used across all Apple platforms. SwiftUI is replacing UIKit for new projects—it\'s declarative, works with Xcode previews, and ships on every Apple platform. Learning both sets you up for iOS, macOS, and cross-platform roles.',
        technologies: ['Swift syntax & types', 'SwiftUI views & modifiers', 'State management (@State, @Binding)', 'Data & networking', 'Animations & gestures'],
        introStatement: 'Follow this 10-week roadmap from Swift fundamentals to SwiftUI mastery—with preparation steps, extended descriptions, and curated resources for each topic.',
    },
    seo: {
        title: 'Swift & SwiftUI Roadmap (Beginner to Advanced) | Coders.sh',
        description: 'Follow a complete beginner-to-advanced Swift & SwiftUI roadmap to build production-ready iOS apps using modern Swift and SwiftUI practices.',
        keywords: [
            'Swift roadmap',
            'SwiftUI roadmap',
            'Swift iOS development',
            'SwiftUI tutorial',
            'Swift programming',
            'iOS app development',
            'SwiftUI MVVM',
            'URLSession async await',
            'Xcode',
            'SwiftData',
            'Apple development roadmap',
        ],
        timeRequired: 'P10W',
        educationalLevel: 'Beginner to Advanced',
        dateModified: '2026-02-16',
        faqs: [
            {
                question: 'What is Swift?',
                answer:
                    'Swift is Apple’s modern programming language for building apps across iOS, macOS, watchOS, and tvOS. It is type-safe, fast, and expressive, and has replaced Objective-C as the primary language for Apple platform development.'
            },
            {
                question: 'What is SwiftUI?',
                answer:
                    'SwiftUI is Apple’s declarative UI framework for building interfaces with state-driven updates. You describe the UI, and SwiftUI updates it automatically across iPhone, iPad, Mac, Apple Watch, and Apple TV with shared code.'
            },
            {
                question: 'How long does it take to learn Swift and SwiftUI?',
                answer:
                    'There is no fixed timeline, but most beginners need a few months of consistent practice to become comfortable. This roadmap adapts to your goals, skill level, and weekly time commitment so you focus on becoming project- or job-ready.'
            },
            {
                question: 'Do I need to learn everything in this roadmap?',
                answer:
                    'No. This roadmap is comprehensive but modular. You only need to learn what matches your goals. For example, hobbyists can skip advanced architecture, while job seekers should focus on Swift fundamentals, SwiftUI, networking, state management, and MVVM. The roadmap helps you prioritize, not overload.'
            },
            {
                question: 'Do I need a Mac to learn Swift?',
                answer:
                    'Yes, for full iOS development you need a Mac because Xcode and the Swift toolchain run on macOS. You can learn and test apps with the iOS Simulator, and a physical iPhone is optional.'
            },
            {
                question: 'Swift vs SwiftUI: what’s the difference?',
                answer:
                    'Swift is the programming language, while SwiftUI is the UI framework built with Swift. Learn Swift basics first, then use SwiftUI to build user interfaces.'
            },
            {
                question: 'What is the difference between SwiftUI and UIKit?',
                answer:
                    'SwiftUI is declarative—you describe the UI and state, and the framework handles updates. UIKit is imperative—you manually manage views and updates. SwiftUI is newer and preferred for new apps, while UIKit is mature and still widely used. Many real-world apps use both.'
            },
            {
                question: 'Is SwiftUI ready for production apps?',
                answer:
                    'Yes. SwiftUI is production-ready and used by Apple and many companies. With iOS 17+, SwiftUI is the primary UI framework. For edge cases or legacy code, SwiftUI interoperates seamlessly with UIKit.'
            },
            {
                question: 'What will I learn in this Swift & SwiftUI roadmap?',
                answer: 'You’ll learn Swift fundamentals (types, optionals, functions, closures), SwiftUI views and modifiers, state management (@State, @Binding, ObservableObject, @Observable), navigation, lists, forms, networking with URLSession and async/await, data persistence with Core Data and SwiftData, animations, gestures, MVVM architecture, testing, and app publishing.'
            },
            {
                question: 'Is this roadmap suitable for beginners?',
                answer: 'Yes. The roadmap starts from the basics and gradually builds up. No prior iOS experience is required. If you already know programming concepts, you can move faster through the early sections.'
            },
            {
                question: 'Is SwiftUI enough to get a job as an iOS developer?',
                answer: 'SwiftUI is essential for modern iOS roles, but many companies still expect some UIKit knowledge. This roadmap prioritizes SwiftUI while introducing UIKit concepts where they matter, helping you stay job-ready.'
            },
            {
                question: 'Can I build real apps while learning?',
                answer: 'Yes. The roadmap emphasizes building small projects, features, and complete apps. You’ll learn by shipping, not just reading—this is critical for interviews and real-world confidence.'
            },
            {
                question: 'Is this roadmap focused on theory or practical skills?',
                answer: 'It is strongly practical. Each section is designed around real app scenarios—state handling, networking, persistence, and architecture—so your learning transfers directly to production apps.'
            },
            {
                question: 'What comes after finishing this roadmap?',
                answer: 'After completing the roadmap, you can focus on advanced topics like performance optimization, accessibility, advanced animations, system design for mobile apps, and preparing for iOS developer interviews.'
            }
        ]
    },
    goalWhy: {
        'frontend-dev': 'For frontend developers, you don’t need every part of SwiftUI. Swift and SwiftUI are used for iOS mobile development, and learning the practical UI and state-management parts can help you understand native app constraints, design systems, and performance trade-offs. This roadmap focuses on portfolio-ready outcomes, not full platform mastery.',
        'backend-dev': 'For backend developers, you don’t need deep UI expertise. Swift and SwiftUI are primarily for iOS mobile development, and this roadmap helps you learn just enough to integrate APIs, understand client-side behavior, and make better architecture decisions in production systems.',
        'fullstack-dev': 'For fullstack developers, you don’t need to master every SwiftUI feature. Since Swift is currently focused on iOS mobile development, this roadmap teaches the core patterns needed to connect backend services with real user-facing mobile features and ship end-to-end functionality.',
        'mobile-dev': 'As a mobile developer, Swift and SwiftUI are core tools for iOS mobile development. This roadmap emphasizes real-world patterns over theory—covering app architecture, state management, navigation, networking, persistence, and performance basics. After this roadmap, you will build production-grade features, integrate APIs, handle app lifecycle and errors, and learn how modern iOS apps are structured so your skills translate directly to shipping and maintaining real apps.', 
        'data-analyst': 'For data analysts, Swift is generally unnecessary. Core analytics work relies on SQL, Python/R, Excel, and BI platforms. Swift is only relevant in rare cases where an analyst is moving into iOS development or needs to read mobile-side code for collaboration—but it is not a required or recommended skill for data analysis roles.',
        'data-engineer': 'Data engineers do not need Swift or SwiftUI. Data engineering focuses on building and maintaining data pipelines, warehouses, streaming systems, and analytics infrastructure using tools like SQL, Python, Java/Scala, Spark, Kafka, and cloud platforms. Swift is an iOS-specific language used for mobile app development and has no practical role in data engineering workflows, responsibilities, or career requirements.',
        'ml-engineer': 'ML engineers do not need Swift or SwiftUI. Machine learning work focuses on model development, training, evaluation, deployment, and infrastructure using Python, frameworks like TensorFlow or PyTorch, and cloud/ML platforms. Swift is an iOS-specific language and is not required for ML engineering roles.',
        'frontend-interviews': 'For frontend interviews, Swift and SwiftUI are not required unless the role is specifically for iOS development. Frontend interviews typically focus on web technologies such as HTML, CSS, JavaScript, frameworks, UI architecture, performance, and accessibility—not iOS mobile development.',
        'backend-interviews': 'For backend interviews, Swift and SwiftUI are not required. Backend roles focus on APIs, databases, scalability, performance, and system design using server-side languages and frameworks. iOS-specific technologies are outside the scope of backend interview expectations.',
        'data-interviews': 'For data interviews, Swift is not required. Data interviews focus on SQL, statistics, data modeling, analytics, and programming languages like Python or R. Swift and SwiftUI are unrelated to data roles and interview evaluation criteria.'
    },
    sections: [
        // =========================================================================
        // PHASE 1: SWIFT & SWIFTUI BASICS (Weeks 1-4)
        // =========================================================================
        {
            "section": 1,
            "title": "Swift Fundamentals",
            "description": "Introduction to Swift Programming",
            "topics": [
                {
                    "title": "Getting started with Swift",
                    "goals": ["mobile-dev"],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": ["Swift Language Fundamentals", "Building First Swift App", "Understanding Swift's Role in Apple Ecosystem"],
                    "whatToSearch": "swift programming language overview for beginners",
                    "preparationIntro": {
                        "intro": "Swift is Apple's modern programming language. Before writing code, understand what Swift is, why it exists, and how it fits into Apple development.",
                        "points": ["Swift is type-safe and fast.", "Used for iOS, macOS, watchOS, tvOS.", "Replaced Objective-C for new projects."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Explore what Swift is and why it matters",
                            "description": "Start by reading the official Swift documentation and third‑party overviews. Focus on understanding Swift's design pillars: safety, performance, and expressiveness. Compare Swift to Objective‑C: note that Swift eliminates pointer manipulation, introduces optionals to handle nil safely, and uses Automatic Reference Counting (ARC) for memory management. After reading, open a playground in Xcode (File → New → Playground) and write a few lines that demonstrate type inference, string interpolation, and basic arithmetic. This hands‑on step will help you internalise the language's syntax and philosophy before you dive into building full apps.",
                            "whatToSearch": "swift programming language safety performance features",
                            "resources": [{ "title": "Swift Basics", "url": "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/" }]
                        },
                        {
                            "title": "Identify what you can build with Swift",
                            "description": "Research real‑world Swift applications: iOS, macOS, watchOS, tvOS, and even server‑side projects using Vapor. Look at open‑source Swift projects on GitHub to see how the language is applied in different domains. Make a list of three types of apps you'd like to create (e.g., a to‑do list, a weather app, a server API). Then, set a small goal: build a simple command‑line tool in Swift that prints a greeting. This exercise will give you a concrete sense of where Swift fits in the development landscape and help you stay motivated by connecting your learning to a tangible outcome.",
                            "whatToSearch": "swift use cases ios server side open source",
                            "resources": [{ "title": "Swift Overview", "url": "https://www.geeksforgeeks.org/swift-programming-language/" }]
                        }
                    ],
                    "resources": [{ "title": "Swift Basics", "url": "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "What is Swift?",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Defining Swift's Core Characteristics", "Understanding Swift's Safety Features", "Recognizing Swift's Platform Reach"],
                            "whatToSearch": "swift programming language features explained",
                            "description": "Swift is Apple’s open‑source programming language designed to be safe, fast, and expressive. It combines the performance of compiled languages with the approachability of scripting languages. At its core, Swift is type‑safe, meaning the compiler catches type mismatches before your code runs. For example, trying to assign a `String` to an `Int` variable causes a compile‑time error, preventing many runtime crashes. Swift also introduces optionals – types that can hold either a value or `nil`. This forces you to explicitly handle missing data, which drastically reduces the “null pointer” bugs common in other languages. Memory management is handled automatically via Automatic Reference Counting (ARC), so you don’t have to manually allocate or deallocate memory. Beyond Apple platforms, Swift runs on Linux and Windows, powering server‑side frameworks like Vapor and even cross‑platform tooling. After studying this topic, you should be able to explain why Swift is considered safer than Objective‑C and list three platforms where Swift can be used.",
                            "resources": [{ "title": "Swift Overview", "url": "https://www.geeksforgeeks.org/swift-programming-language/", "type": "article" }]
                        },
                        {
                            "title": "Why use Swift?",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Evaluating Swift's Advantages", "Identifying Productivity Gains", "Comparing Swift with Other Languages"],
                            "whatToSearch": "benefits of swift over objective c",
                            "description": "Swift offers several compelling advantages that make it the preferred choice for Apple ecosystem development. First, its type safety catches errors at compile time: a line like `let count: Int = \"five\"` won’t even compile, saving you from debugging type mismatches later. Second, Swift is fast – its performance rivals C++ in many benchmarks, thanks to its LLVM compiler and low‑overhead abstractions. Third, the language is designed for readability and maintainability. Features like closures (`{ $0 > 5 }`), concise enumeration handling, and powerful error handling with `try/catch` let you express complex logic in fewer lines than Objective‑C. Swift also seamlessly integrates with Apple’s frameworks (SwiftUI, UIKit, Core Data) and includes modern language features like generics, protocol extensions, and value types (structs). By choosing Swift, you gain access to a vibrant community, extensive documentation, and a language that evolves rapidly with yearly releases. After this topic, you’ll be able to articulate why Swift is safer, faster, and more expressive than its predecessor, and decide when Swift is the right tool for a project.",
                            "resources": [{ "title": "Why Swift", "url": "https://www.hackingwithswift.com/quick-start/beginners/why-swift", "type": "article" }]
                        }
                    ]
                },
                {
                    "title": "Setting up Xcode",
                    "goals": ["mobile-dev"],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": ["Xcode Installation Process", "Creating SwiftUI Projects", "Running Simulator and Previews"],
                    "whatToSearch": "how to install xcode and create first swiftui project",
                    "preparationIntro": {
                        "intro": "Xcode is Apple's IDE. Install it from the Mac App Store, create a Swift project, and run a Hello World app on the simulator.",
                        "points": ["Download Xcode from Mac App Store.", "Create new Swift/SwiftUI project.", "Run on simulator or connected device."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Download and install Xcode from the Mac App Store",
                            "description": "Open the Mac App Store, search for Xcode, and click Get. The download is large (over 10 GB), so ensure you have a stable internet connection and at least 20 GB of free disk space. After installation, launch Xcode – it may take a few minutes to verify and install additional components. Once Xcode opens, go to Preferences → Locations and confirm the Command Line Tools are set to the latest Xcode version. This ensures terminal commands like `xcodebuild` work. Finally, open the Simulator from Xcode’s menu (Window → Devices and Simulators) and add an iPhone simulator if it’s not already present. You’ll need the simulator to run your first app without a physical device.",
                            "whatToSearch": "xcode installation macos requirements",
                            "resources": [{ "title": "Xcode", "url": "https://developer.apple.com/xcode/" }]
                        },
                        {
                            "title": "Create a new SwiftUI project and run it in the simulator",
                            "description": "Launch Xcode and click 'Create a new Xcode project'. Choose the iOS tab, then select 'App'. Name your project (e.g., 'HelloSwiftUI'), set the interface to SwiftUI, and choose a location to save. Xcode will generate a project with `ContentView.swift` and an app entry point (`HelloSwiftUIApp.swift`). Press Cmd+R to build and run. Xcode will launch the simulator (if not already running) and show a 'Hello, World!' label. Experiment by changing the text in `ContentView.swift` – the preview canvas on the right updates live. Use the toolbar to switch between different device sizes and dark mode. This step gives you immediate feedback and introduces you to the Xcode interface, the simulator, and the SwiftUI preview system.",
                            "whatToSearch": "xcode swiftui project setup tutorial",
                            "resources": [{ "title": "First App", "url": "https://www.hackingwithswift.com/quick-start/swiftui" }]
                        }
                    ],
                    "resources": [{ "title": "Xcode", "url": "https://developer.apple.com/xcode/", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Installing Xcode",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Mac App Store Setup", "Xcode Components Installation", "Simulator Management"],
                            "whatToSearch": "xcode installation and configuration guide",
                            "description": "Xcode is Apple’s integrated development environment (IDE) and it’s exclusively available for macOS. You install it through the Mac App Store, which ensures you always get the latest stable version. The installation includes the Swift compiler, the iOS SDK, simulators for every Apple device, and debugging tools. After installation, Xcode might prompt you to install additional components – always accept these. Once Xcode is open, you can manage simulators via Window → Devices and Simulators. Here you can add or delete simulator instances (e.g., iPhone 15 Pro, iPad Air). Keep at least one simulator for each device type you plan to target. A common pitfall is forgetting to install the command line tools, which are needed for package managers like Homebrew and for running builds from the terminal. You can verify they’re installed by running `xcode-select --install` in the terminal. After this subtopic, you’ll be able to independently set up Xcode on any Mac and configure simulators for testing.",
                            "resources": [{ "title": "Setup", "url": "https://www.geeksforgeeks.org/how-to-install-xcode-for-ios-development/", "type": "article" }]
                        },
                        {
                            "title": "Creating a SwiftUI Project",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Xcode Project Templates", "SwiftUI App Lifecycle", "Preview Canvas Usage"],
                            "whatToSearch": "xcode new swiftui project steps",
                            "description": "When you create a new project in Xcode, you choose a template. For SwiftUI apps, select the iOS 'App' template and ensure the interface is set to SwiftUI (not Storyboard). Xcode then generates a minimal project structure: an `App` struct conforming to the `App` protocol (the app’s entry point) and a `ContentView` struct that defines your first screen. The `ContentView` includes a `body` property that returns a `Text` view with a greeting. You can edit the text and immediately see changes in the canvas preview (if the canvas isn’t showing, click the resume button). Running the app (Cmd+R) launches the simulator and shows the same view. The project also contains an `Assets.xcassets` folder for images and colors, and a `Info.plist` for app configuration. A common mistake is to accidentally delete the `@main` attribute from the app struct – that attribute marks the entry point and is essential for the app to launch. After this subtopic, you’ll be confident in creating new SwiftUI projects, navigating the Xcode interface, and using the live preview to iterate on UI design.",
                            "resources": [{ "title": "First App", "url": "https://www.hackingwithswift.com/quick-start/swiftui", "type": "article" }]
                        }
                    ]
                },
                {
                    "title": "Variables, Constants, and Types",
                    "goals": ["mobile-dev"],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": ["Declaring Variables with var", "Using let for Constants", "Understanding Type Safety", "Working with Optionals"],
                    "whatToSearch": "swift var let optionals tutorial",
                    "preparationIntro": {
                        "intro": "Swift uses var for variables and let for constants. Optionals (?) handle values that may be nil. Master types before building UI.",
                        "points": ["var for mutable, let for immutable.", "Int, Double, String, Bool, collections.", "Optionals with ? and unwrapping."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Practice declaring variables and constants with type inference",
                            "description": "Open a Swift playground (File → New → Playground) and experiment with `var` and `let`. Declare a variable with `var age = 25` and change its value later. Declare a constant with `let birthYear = 1995` and try to reassign it – Xcode will show an error. Use type annotations to be explicit: `var name: String = \"Alice\"`. Try different types: `Double`, `Bool`, `String`. Observe that Swift infers types automatically; hover over a variable name to see its inferred type. Understand that `let` ensures the value never changes, which improves safety and performance. Write a small program that calculates the area of a rectangle using `let` for constants and `var` for a mutable result. This step will solidify the difference between mutable and immutable values and give you confidence in declaring variables in Swift.",
                            "whatToSearch": "swift var let playground examples",
                            "resources": [{ "title": "Variables", "url": "https://www.hackingwithswift.com/sixty/1/1/variables-and-constants" }]
                        },
                        {
                            "title": "Master optionals by safely unwrapping values",
                            "description": "In the same playground, create an optional variable: `var middleName: String? = nil`. Assign a value and then try to use it. Notice that you cannot directly concatenate an optional with a string – you must unwrap it first. Use `if let` to conditionally unwrap: `if let name = middleName { print(\"Middle name is \\(name)\") } else { print(\"No middle name\") }`. Then practice `guard let` inside a function: `func greet(middle: String?) { guard let m = middle else { print(\"No middle name\"); return } print(\"Hello \\(m)\") }`. Use the nil‑coalescing operator `??` to provide a default: `let displayName = middleName ?? \"(none)\"`. Finally, try optional chaining: define a `Person` struct with an optional `address` property and safely access `person.address?.city`. Avoid using force unwrap (`!`) unless you’re absolutely certain the optional contains a value – it will crash if nil. After this step, you’ll be able to handle missing data safely and write robust code that doesn’t crash due to unexpected nils.",
                            "whatToSearch": "swift optional if let guard example",
                            "resources": [{ "title": "Optionals", "url": "https://www.hackingwithswift.com/sixty/10/1/handling-missing-data" }]
                        }
                    ],
                    "resources": [{ "title": "Basic Types", "url": "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/thebasics/", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Using var and let",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Mutable vs Immutable Declarations", "Type Inference Practice", "Naming Conventions in Swift"],
                            "whatToSearch": "swift var let difference examples",
                            "description": "In Swift, `var` declares a mutable variable – a value that can change over time. `let` declares a constant – a value that never changes after it’s set. Using `let` wherever possible is a best practice because it communicates intent, prevents accidental modifications, and can allow compiler optimizations. Swift uses type inference, so you can write `var score = 10` and the compiler knows `score` is an `Int`. You can also explicitly specify the type: `let message: String = \"Hello\"`. Type inference reduces clutter while maintaining safety. For example, if you write `var total = 0.0`, Swift infers `Double`. If you later try to assign an `Int` to `total`, Swift will not automatically convert; you must explicitly cast (`Double(5)`). Name your variables using camelCase (e.g., `userName`, `totalPrice`). Avoid single‑letter names except for temporary loop indices. After this subtopic, you’ll be able to choose between `var` and `let` appropriately and leverage type inference to write clean, safe code.",
                            "resources": [{ "title": "Variables", "url": "https://www.hackingwithswift.com/sixty/1/1/variables-and-constants", "type": "article" }]
                        },
                        {
                            "title": "Understanding Type Safety",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Strong Typing Principles", "Primitive Data Types", "Collections and Type Inference"],
                            "whatToSearch": "swift type safety data types explained",
                            "description": "Swift is a strongly typed language, meaning every variable, constant, and expression has a type that the compiler enforces. This catches errors early: you can’t pass a `String` where an `Int` is expected, and operations like addition are only allowed on numeric types. The basic types are `Int` for integers, `Double` for floating‑point numbers, `String` for text, and `Bool` for true/false values. Collections like `Array`, `Set`, and `Dictionary` are also typed – for example, `var names: [String]` can only contain strings. You can create type aliases with `typealias` to make complex types more readable. String interpolation lets you embed variables directly: `\"Hello, \\(name)\"`. A common mistake is assuming Swift will implicitly convert types; it doesn’t. To convert, you must use initializers like `Int(someDouble)`. By the end of this subtopic, you’ll understand how type safety prevents bugs and how to work with Swift’s core data types.",
                            "resources": [{ "title": "Types", "url": "https://www.geeksforgeeks.org/swift-data-types/", "type": "article" }]
                        },
                        {
                            "title": "Using Optionals",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Optional Declaration and Unwrapping", "Safe Nil Handling", "Optional Chaining and Nil Coalescing"],
                            "whatToSearch": "swift optionals if let guard let examples",
                            "description": "Optionals are Swift’s solution to the problem of missing values. A type followed by a question mark (e.g., `String?`) indicates that the variable may hold either a value of that type or `nil`. This forces you to explicitly handle the absence of a value, eliminating the “null pointer” crashes common in other languages. To access the value inside an optional, you must “unwrap” it. The safest ways are `if let` and `guard let`, which conditionally bind the value to a non‑optional constant. Use `if let` when you want to run code only if the value exists, and `guard let` for early returns in functions. The nil‑coalescing operator `??` provides a default: `let display = optionalString ?? \"(none)\"`. Optional chaining (`person?.address?.city`) lets you safely traverse optional properties. Force unwrapping (`!`) should be avoided unless you are 100% certain the optional has a value – otherwise your app will crash. After this subtopic, you’ll be able to write robust Swift code that gracefully handles missing data.",
                            "resources": [{ "title": "Optionals", "url": "https://www.hackingwithswift.com/sixty/10/1/handling-missing-data", "type": "article" }]
                        }
                    ]
                },
                {
                    "title": "Control Flow and Functions",
                    "goals": ["mobile-dev"],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": ["Conditional Statements", "Loops and Iteration", "Defining and Using Functions"],
                    "whatToSearch": "swift if switch guard loops functions tutorial",
                    "preparationIntro": {
                        "intro": "Use if, switch, and guard for conditionals. for-in and while for loops. Define functions with func and parameters. Return values and use closures.",
                        "points": ["if, switch, guard for branching.", "for-in, while for iteration.", "func with parameters and return types."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Practice conditionals with if, switch, and guard",
                            "description": "Open a Swift playground and write a function that takes an integer and returns a string description: use `if` to check ranges (e.g., if `score >= 90` return \"A\"). Then rewrite it using `switch` with pattern matching: `switch score { case 90...100: \"A\"; case 80..<90: \"B\"; default: \"C\" }`. Notice how switch in Swift is more powerful than in many languages – it supports ranges, tuples, and value binding. Next, write a function that validates a username and password: use `guard` to check that neither is empty, returning early if either fails. Compare this to nested `if` statements – `guard` improves readability by flattening the code. Finally, use `where` clauses in a switch to add extra conditions: `case let (x, y) where x == y: print(\"on diagonal\")`. After this step, you’ll be able to choose the right conditional construct for different scenarios and write more expressive branching logic.",
                            "whatToSearch": "swift if switch guard examples",
                            "resources": [{ "title": "Conditionals", "url": "https://www.hackingwithswift.com/sixty/3/1/if-statements" }]
                        },
                        {
                            "title": "Write functions with parameters, return values, and closures",
                            "description": "Create a function that calculates the average of an array of doubles: `func average(of numbers: [Double]) -> Double { ... }`. Use external parameter names: `func greet(person name: String) { ... }` – the caller writes `greet(person: \"Alice\")`. Experiment with default parameter values, variadic parameters (`_ numbers: Double...`), and returning optionals or tuples. Then practice writing closures: define a closure that sorts strings by length: `let sortedNames = names.sorted { $0.count < $1.count }`. Use trailing closure syntax and understand that closures capture their surrounding context. Be mindful of retain cycles – if a closure references `self` and is stored, use `[weak self]` to prevent memory leaks. Finally, try an `inout` parameter to modify a variable from inside a function: `func double(_ number: inout Int) { number *= 2 }`. By the end, you’ll be able to define flexible functions and use closures to pass behavior.",
                            "whatToSearch": "swift function parameters closure tutorial",
                            "resources": [{ "title": "Functions", "url": "https://www.hackingwithswift.com/sixty/5/1/writing-functions" }]
                        }
                    ],
                    "resources": [{ "title": "Control Flow", "url": "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/controlflow/", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Using if, switch, and guard",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Conditional Branching Techniques", "Pattern Matching with Switch", "Early Exit with Guard"],
                            "whatToSearch": "swift if else switch guard examples",
                            "description": "Swift provides several ways to control the flow of your code. `if` and `else` are familiar, but `switch` in Swift is exceptionally powerful. It can match against ranges, tuples, and use pattern matching with `let` and `where` clauses. For example, `switch point { case (0, 0): print(\"origin\"); case (let x, 0): print(\"on x‑axis at \\(x)\") }`. This reduces the need for nested `if` statements. `guard` is another conditional tool: it checks a condition and exits the current scope (function, loop) if the condition fails. `guard let` is the idiomatic way to unwrap optionals early, avoiding deep nesting. Use `guard` to validate inputs at the start of a function, making the happy path clear. A common mistake is to use `guard` when a simple `if` would suffice – guard is meant for early exits, not for branching logic. After this subtopic, you’ll be able to write concise, readable conditionals that leverage Swift’s unique features.",
                            "resources": [{ "title": "Conditionals", "url": "https://www.hackingwithswift.com/sixty/3/1/if-statements", "type": "article" }]
                        },
                        {
                            "title": "Using Loops",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["For‑in Loops", "While Loops", "Iterating with enumerated()"],
                            "whatToSearch": "swift for in while loop examples",
                            "description": "Loops allow you to repeat code. The `for‑in` loop is the most common: it iterates over any sequence, such as arrays, ranges, or strings. For example, `for number in 1...5 { print(number) }` prints numbers 1 through 5. If you need the index and value, use `enumerated()`: `for (index, value) in array.enumerated() { ... }`. For condition‑based loops, use `while` (checks condition before each iteration) and `repeat‑while` (checks after, guaranteeing at least one execution). You can control loop flow with `break` (exit the loop entirely) and `continue` (skip the rest of the current iteration). When iterating over a collection, be careful not to mutate the collection while looping – it can cause runtime errors. Use `stride(from:to:by:)` to create custom step intervals, like `for i in stride(from: 0, to: 10, by: 2)`. After this subtopic, you’ll be able to choose the right loop for any iteration task and write efficient, safe loop code.",
                            "resources": [{ "title": "Loops", "url": "https://www.geeksforgeeks.org/swift-loops/", "type": "article" }]
                        },
                        {
                            "title": "Creating Functions",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Function Definition Syntax", "Parameter Labels and Defaults", "Return Types and Tuples"],
                            "whatToSearch": "swift functions parameters return types",
                            "description": "Functions in Swift are defined with the `func` keyword, followed by a name, parameters, and an optional return type. You can give each parameter both an internal name (used inside the function) and an external name (used when calling). For example, `func greet(person name: String) { ... }` is called as `greet(person: \"Alice\")`. This improves readability. You can provide default parameter values, making some arguments optional. Variadic parameters (`_ numbers: Double...`) allow you to pass any number of values. Functions can return multiple values using tuples: `func getDimensions() -> (width: Int, height: Int)`. Use `inout` parameters when you need to modify a variable passed to the function. Closures are anonymous functions – you can pass them as arguments, assign them to variables, and use trailing closure syntax for cleaner code. A common pitfall is forgetting that closures capture references; use `[weak self]` to avoid retain cycles when the closure is stored. After this subtopic, you’ll be able to write reusable, well‑organized functions that encapsulate logic.",
                            "resources": [{ "title": "Functions", "url": "https://www.hackingwithswift.com/sixty/5/1/writing-functions", "type": "article" }]
                        }
                    ]
                },
                {
                    "title": "Collections and Closures",
                    "goals": ["mobile-dev"],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": ["Working with Arrays", "Using Sets for Uniqueness", "Dictionaries for Key‑Value Pairs", "Closures as First‑Class Citizens"],
                    "whatToSearch": "swift array set dictionary closures tutorial",
                    "preparationIntro": {
                        "intro": "Arrays store ordered elements. Sets store unique unordered elements. Dictionaries store key-value pairs. Closures are anonymous functions used for callbacks and higher-order functions.",
                        "points": ["Array, Set, Dictionary for data.", "Closures: { param in return value }", "Use [weak self] to avoid retain cycles."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Practice using arrays, sets, and dictionaries with higher‑order functions",
                            "description": "Create an array of integers and experiment with `map`, `filter`, and `reduce`. For example, `let squares = numbers.map { $0 * $0 }` creates a new array with each element squared. Use `filter` to get only even numbers, and `reduce` to sum them. Then create a set from the same array to remove duplicates: `let uniqueNumbers = Set(numbers)`. Notice that sets are unordered and require elements to be `Hashable`. Dictionaries store key‑value pairs; iterate over them with `for (key, value) in dict`. Understand value vs. reference semantics: arrays, sets, and dictionaries are value types – when you assign them, you get a copy. Use `append`, `insert`, and `remove` to modify collections. A common mistake is modifying a collection while iterating over it; use `filter` or create a copy if you need to remove items. After this step, you’ll be comfortable using Swift’s collection types and transforming data with functional methods.",
                            "whatToSearch": "swift array map filter reduce examples",
                            "resources": [{ "title": "Collections", "url": "https://www.hackingwithswift.com/sixty/6/1/creating-arrays" }]
                        },
                        {
                            "title": "Write and use closures, handling memory with [weak self]",
                            "description": "Create a closure that takes two integers and returns a boolean: `let isGreater: (Int, Int) -> Bool = { $0 > $1 }`. Use it as a sorting argument: `numbers.sorted(by: isGreater)`. Practice trailing closure syntax: `numbers.sorted { $0 > $1 }`. Write a function that takes a closure as a parameter and executes it after a delay using `DispatchQueue.main.asyncAfter`. Inside that closure, capture `self` – note that this creates a strong reference cycle. To break it, use `[weak self]` in the capture list: `DispatchQueue.main.asyncAfter(deadline: .now() + 1) { [weak self] in self?.doSomething() }`. Also understand `@escaping` closures: if a closure is stored or called after the function returns, it must be marked `@escaping`. By the end, you’ll be able to write closures that capture context safely and avoid memory leaks.",
                            "whatToSearch": "swift closure weak self escaping example",
                            "resources": [{ "title": "Closures", "url": "https://www.geeksforgeeks.org/swift-closures/" }]
                        }
                    ],
                    "resources": [{ "title": "Collections", "url": "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/collectiontypes/", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Using Arrays, Sets, and Dictionaries",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Collection Types Overview", "Functional Transformations", "Value Semantics"],
                            "whatToSearch": "swift array vs set vs dictionary differences",
                            "description": "Swift provides three primary collection types. `Array` stores ordered, possibly duplicate elements. Access by index is fast, and you can append or insert items. `Set` stores unordered, unique elements – ideal for checking membership or eliminating duplicates. `Dictionary` stores key‑value pairs; keys must be unique and hashable. All three are value types, meaning they are copied when assigned to a new variable. However, Swift optimizes copying with copy‑on‑write, so you don’t pay a performance penalty until you modify the copy. Use higher‑order functions like `map`, `filter`, and `reduce` to transform collections in a declarative style. For example, `array.filter { $0 % 2 == 0 }.map { $0 * 2 }` keeps even numbers and doubles them. When you need to iterate with an index, use `enumerated()`. A common mistake is assuming sets and dictionaries preserve insertion order – they don’t. After this subtopic, you’ll be able to choose the right collection for the task and manipulate them efficiently.",
                            "resources": [{ "title": "Collections", "url": "https://www.hackingwithswift.com/sixty/6/1/creating-arrays", "type": "article" }]
                        },
                        {
                            "title": "Using Closures",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Closure Syntax", "Capture Lists and Memory Management", "Higher‑Order Functions"],
                            "whatToSearch": "swift closures capture list weak self",
                            "description": "Closures are self‑contained blocks of functionality that can be passed around and used in your code. They can capture and store references to any constants and variables from the context in which they are defined. The basic syntax is `{ (parameters) -> ReturnType in statements }`. Swift’s type inference allows you to omit types and use shorthand argument names (`$0`, `$1`). Closures are heavily used in higher‑order functions like `map`, `filter`, and `sorted`. When a closure captures `self` and is stored (e.g., as a completion handler), you must use a capture list `[weak self]` to avoid a retain cycle – otherwise the object and the closure will keep each other alive. Closures that are passed as arguments and executed after the function returns must be marked `@escaping`. A practical example: `URLSession.shared.dataTask(with: url) { [weak self] data, _, error in self?.handle(data) }.resume()`. After this subtopic, you’ll be able to write closures that are both expressive and safe, avoiding memory leaks.",
                            "resources": [{ "title": "Closures", "url": "https://www.geeksforgeeks.org/swift-closures/", "type": "article" }]
                        }
                    ]
                }
            ]
        },
        {
            "section": 2,
            "title": "SwiftUI Basics",
            "description": "Introduction to Declarative UI",
            "topics": [
                {
                    "title": "Getting Started with SwiftUI",
                    "goals": ["mobile-dev"],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": ["SwiftUI Declarative Paradigm", "Creating First SwiftUI View", "Using Previews for Rapid Development"],
                    "whatToSearch": "swiftui declarative ui tutorial for beginners",
                    "preparationIntro": {
                        "intro": "SwiftUI uses declarative syntax—you describe the UI and SwiftUI updates it when state changes. Views are built with @ViewBuilder and composed from smaller components.",
                        "points": ["Declarative: describe what, not how.", "Views are structs conforming to View.", "@ViewBuilder for composing views."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Understand SwiftUI's declarative approach and create a new project",
                            "description": "Start by reading an overview of SwiftUI to grasp the core idea: you declare what the UI should look like for a given state, and SwiftUI handles the rest. Contrast this with UIKit, where you manually update each UI element. After reading, open Xcode and create a new iOS project, selecting SwiftUI as the interface. Take note of the generated `ContentView.swift` file: it contains a struct conforming to `View` and a `body` property that returns `some View`. This `body` is where you describe your UI. Build and run the app (Cmd+R) to see a simple \"Hello, World!\" label. This step will solidify the concept that SwiftUI views are lightweight, immutable descriptions that react to state changes.",
                            "whatToSearch": "swiftui vs uikit declarative imperative differences",
                            "resources": [{ "title": "SwiftUI", "url": "https://developer.apple.com/xcode/swiftui/" }]
                        },
                        {
                            "title": "Build a simple SwiftUI view with Text and modifiers",
                            "description": "In the same project, modify `ContentView` to display a `Text` view with a custom message. Experiment with modifiers like `.font(.title)` to change the font, `.foregroundColor(.blue)` to set the text color, and `.padding()` to add spacing. Chain multiple modifiers together – order matters! For example, `.padding().background(Color.yellow)` adds padding before the background, resulting in a yellow rectangle around the text. Run the preview (canvas) to see changes instantly. Then, replace the text with a `Button` that prints a message when tapped. Add an `Image` from SF Symbols using `Image(systemName: \"star\")`. This hands‑on exercise will familiarise you with the most common views and the modifier system that makes SwiftUI both expressive and concise.",
                            "whatToSearch": "swiftui text button image modifiers example",
                            "resources": [{ "title": "SwiftUI Basics", "url": "https://www.hackingwithswift.com/quick-start/swiftui/what-is-swiftui" }]
                        }
                    ],
                    "resources": [{ "title": "SwiftUI", "url": "https://developer.apple.com/xcode/swiftui/", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Understanding Declarative UI",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Declarative vs Imperative UI", "SwiftUI View as Function of State", "Reducing Bugs with Declarative Patterns"],
                            "whatToSearch": "declarative ui swiftui explained",
                            "description": "Declarative UI is a paradigm where you describe what the interface should look like for a given state, and the framework automatically reconciles changes when state updates. In SwiftUI, you build views by composing small, reusable components, and each view’s `body` returns a description of the UI. When the underlying state (marked with `@State`, `@ObservedObject`, etc.) changes, SwiftUI re‑evaluates the `body` and applies only the necessary updates to the screen. This is a fundamental shift from UIKit’s imperative approach, where you manually create, update, and remove views – often leading to bugs when the UI gets out of sync with the data. With SwiftUI, the UI is always a pure function of the state, eliminating a whole class of inconsistencies. After studying this subtopic, you’ll be able to explain the benefits of declarative UI and recognise how SwiftUI enforces this pattern.",
                            "resources": [{ "title": "SwiftUI Basics", "url": "https://www.hackingwithswift.com/quick-start/swiftui/what-is-swiftui", "type": "article" }]
                        },
                        {
                            "title": "Creating Views with @ViewBuilder",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["@ViewBuilder Attribute", "Composing Multiple Views", "Opaque Return Types"],
                            "whatToSearch": "swiftui viewbuilder custom view composition",
                            "description": "In SwiftUI, the `body` of a view must return a single view. However, you often need to return multiple child views. The `@ViewBuilder` attribute enables this by allowing you to write a closure that contains multiple views, which are then grouped into a single view (like `TupleView`). Common containers like `VStack`, `HStack`, and `Group` are implemented with `@ViewBuilder`. You can also create custom views that accept `@ViewBuilder` closures, making them flexible and reusable. For example, a custom `Card` view might take a `@ViewBuilder` for its content, allowing the caller to supply any arrangement of views inside the card. The return type of `body` is `some View`, an opaque return type that hides the concrete type while still providing compile‑time type safety. After this subtopic, you’ll be able to compose complex layouts by combining multiple child views and build your own reusable components that accept builder closures.",
                            "resources": [{ "title": "Views", "url": "https://www.geeksforgeeks.org/swiftui-views/", "type": "article" }]
                        },
                        {
                            "title": "Using SwiftUI Previews",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["PreviewProvider and #Preview", "Live Canvas Workflow", "Testing UI Variants"],
                            "whatToSearch": "swiftui preview tutorial #Preview macro",
                            "description": "Previews are one of SwiftUI’s most productive features. They allow you to see your views rendered in Xcode’s canvas without running the app on a simulator. You can add a preview by including `#Preview { YourView() }` in the same file. Previews automatically update as you change your code, providing instant feedback. You can also preview multiple configurations: use `#Preview(\"Dark Mode\") { YourView().preferredColorScheme(.dark) }` or preview on different device sizes by adding `.previewDevice(\"iPhone 15 Pro\")`. The preview canvas also supports interacting with the UI (like tapping buttons) and can show dynamic type sizes, accessibility states, and even localisations. A common mistake is to think previews are just for static display – they actually run your code, so you can use them to test logic and state changes. After this subtopic, you’ll be able to leverage previews to rapidly iterate on UI design and catch layout issues early, without the overhead of a full app launch.",
                            "resources": [{ "title": "Previews", "url": "https://developer.apple.com/documentation/swiftui/previews-in-xcode", "type": "documentation" }]
                        }
                    ]
                },
                {
                    "title": "Basic Views and Modifiers",
                    "goals": ["mobile-dev"],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": ["Essential SwiftUI Views", "Modifier Chaining", "Layout with Stacks", "Scrollable Content"],
                    "whatToSearch": "swiftui text image button stacks scrollview tutorial",
                    "preparationIntro": {
                        "intro": "Text displays text, Image shows images, Button handles taps. Modifiers like .font() and .padding() customize views. Stacks (VStack, HStack, ZStack) arrange views.",
                        "points": ["Text, Image, Button for basics.", "Modifiers chain: .font().foregroundColor().", "VStack, HStack, ZStack for layout."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Build a user profile card using Text, Image, and Button",
                            "description": "Create a new SwiftUI view called `ProfileCard`. Inside, use a `VStack` to arrange an `Image` (use an SF Symbol like `\"person.circle.fill\"`), a `Text` for the name, and a `Button` that prints \"Followed\" when tapped. Apply modifiers to the image: `.resizable().frame(width: 100, height: 100).clipShape(Circle())` to make it round. Style the text with `.font(.title).fontWeight(.bold)`. Give the button a background with `.padding().background(Color.blue).foregroundColor(.white).cornerRadius(10)`. Run the preview and observe the layout. Try swapping the order of modifiers on the button – notice that changing the order of `.padding()` and `.background()` alters the visual result. This exercise will teach you the basics of combining views and chaining modifiers to achieve polished UI.",
                            "whatToSearch": "swiftui profile card tutorial",
                            "resources": [{ "title": "Basic Views", "url": "https://www.hackingwithswift.com/quick-start/swiftui/swiftuis-built-in-shapes" }]
                        },
                        {
                            "title": "Create a flexible layout using VStack, HStack, and Spacer",
                            "description": "Build a simple layout that mimics a toolbar: an `HStack` containing a `Text(\"Title\")`, a `Spacer()`, and a `Button(\"Settings\")`. The `Spacer()` pushes the button to the right edge. Then create a more complex layout: a `VStack` with three sections, each using an `HStack` for an icon and text, separated by `Divider()`. Experiment with alignment parameters: `.alignment: .leading` for the `VStack` and `.alignment: .top` for `HStack`s. Add padding around the outer `VStack` to give breathing room. Use `ScrollView` to wrap the whole content so it scrolls when the device is small. This step will give you hands‑on experience with the layout system, teaching you how to arrange views precisely.",
                            "whatToSearch": "swiftui vstack hstack spacer alignment example",
                            "resources": [{ "title": "Stacks", "url": "https://www.hackingwithswift.com/quick-start/swiftui/how-to-create-stacks-using-vstack-and-hstack" }]
                        }
                    ],
                    "resources": [{ "title": "Views", "url": "https://developer.apple.com/documentation/swiftui/views", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Using Text, Image, and Button",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Displaying Text", "Loading Images and SF Symbols", "Handling User Taps"],
                            "whatToSearch": "swiftui text image button tutorial",
                            "description": "`Text` is the workhorse for displaying strings – you can pass a string literal or use string interpolation. It supports many modifiers like `.font()`, `.foregroundColor()`, `.multilineTextAlignment()`, and `.lineLimit()`. `Image` can load from your asset catalog (e.g., `Image(\"logo\")`) or from SF Symbols using `Image(systemName: \"star.fill\")`. For remote images, use `AsyncImage`. `Button` takes a label (often a `Text` or `Image`) and an action closure. You can style the button with `.buttonStyle()`, or add custom styling via modifiers. A best practice: use `Button` with a `role` (like `.destructive`) to signal intent to the system. For images, often you’ll want to call `.resizable()` to make them scalable, then `.aspectRatio(contentMode: .fit)` to control how they fill the available space. After this subtopic, you’ll be confident in displaying text and images and making them interactive with buttons.",
                            "resources": [{ "title": "Basic Views", "url": "https://www.hackingwithswift.com/quick-start/swiftui/swiftuis-built-in-shapes", "type": "article" }]
                        },
                        {
                            "title": "Applying Modifiers",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Modifier Chaining", "Modifier Order Effects", "Creating Custom Modifiers"],
                            "whatToSearch": "swiftui modifiers order custom viewmodifier",
                            "description": "Modifiers are methods that return a new view, enabling a fluent API where you chain calls. Each modifier applies a transformation – for instance, `.padding()` adds space around the view, `.background(Color.yellow)` sets the background. The order of modifiers matters because each returns a new view with the transformation applied, and subsequent modifiers work on that transformed view. Example: `.padding().background(Color.yellow)` adds padding then fills the padded area with yellow; conversely, `.background(Color.yellow).padding()` fills the original view with yellow then adds padding around the filled area. This distinction is crucial for layout. Common modifiers include `.font()`, `.foregroundColor()`, `.background()`, `.cornerRadius()`, `.shadow()`, `.frame()`. For reuse, you can create your own modifiers by conforming to the `ViewModifier` protocol and then adding an extension on `View` for a more natural syntax. After this subtopic, you’ll be able to style views effectively and build reusable styling components.",
                            "resources": [{ "title": "Modifiers", "url": "https://www.geeksforgeeks.org/swiftui-modifiers/", "type": "article" }]
                        },
                        {
                            "title": "Using Stacks",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["VStack, HStack, ZStack Layouts", "Alignment and Spacing", "Spacer and Divider"],
                            "whatToSearch": "swiftui vstack hstack zstack layout guide",
                            "description": "Stacks are the primary building blocks for arranging views. `VStack` arranges children vertically; `HStack` horizontally; `ZStack` layers them, with later children appearing on top. Each stack accepts parameters for `alignment` (e.g., `.leading`, `.trailing` for `VStack`, `.top`, `.bottom` for `HStack`) and `spacing` (the distance between children). Use `Spacer()` to push content to the edges or fill available space. For separating items, add `Divider()` between them. `LazyVStack` and `LazyHStack` are optimised for large content – they load views on demand as they scroll into view, reducing memory usage. Combine stacks to build complex layouts: an outer `VStack` can contain `HStack`s for rows, and a `ZStack` can overlay a badge on an image. A common mistake is to use a `VStack` inside a `ScrollView` for long lists – that works, but for performance, prefer `LazyVStack` or `List`. After this subtopic, you’ll be able to construct any layout by nesting stacks appropriately.",
                            "resources": [{ "title": "Stacks", "url": "https://www.hackingwithswift.com/quick-start/swiftui/how-to-create-stacks-using-vstack-and-hstack", "type": "article" }]
                        },
                        {
                            "title": "Using ScrollView",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Scrollable Containers", "Lazy Loading with LazyVStack", "Programmatic Scrolling"],
                            "whatToSearch": "swiftui scrollview lazyvstack tutorial",
                            "description": "`ScrollView` enables scrolling of its content. You wrap it around any view – typically a `VStack` or `LazyVStack` – and the content becomes scrollable. For vertical scrolling, place a `VStack` or `LazyVStack` inside; for horizontal, use `HStack` or `LazyHStack`. The lazy stacks are preferred when you have many items because they only create views as they become visible, significantly improving performance. You can also control scroll direction with the `axes` parameter (`.vertical`, `.horizontal`, or both). To programmatically scroll to a specific position, use `ScrollViewReader` – it provides a proxy that you can call `.scrollTo(id)` on. For fine‑grained control over the scroll offset, use `.scrollPosition` (iOS 17+). A common use case is building a gallery or a feed of cards. After this subtopic, you’ll be able to create scrollable interfaces that perform well even with large amounts of content.",
                            "resources": [{ "title": "ScrollView", "url": "https://developer.apple.com/documentation/swiftui/scrollview", "type": "documentation" }]
                        }
                    ]
                },
                {
                    "title": "State and Data Flow",
                    "goals": ["mobile-dev"],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": ["Local State Management", "Two-Way Bindings", "Data Flow in SwiftUI"],
                    "whatToSearch": "swiftui state binding tutorial",
                    "preparationIntro": {
                        "intro": "@State holds local view state—SwiftUI re-renders when it changes. @Binding passes state to child views so they can read and write it. State flows down; bindings flow up.",
                        "points": ["@State: owned by this view.", "@Binding: two-way connection to parent state.", "Use $ for binding syntax."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Implement a counter with @State",
                            "description": "Create a new SwiftUI view and add `@State private var count = 0` inside it. In the `body`, display the count in a `Text` view, and add a `Button` that increments the count. Use the preview to verify that tapping the button updates the text immediately. Notice that you don’t need to manually tell SwiftUI to redraw – it automatically re‑evaluates the `body` whenever the `@State` property changes. Next, add a second button that decrements the count, ensuring it doesn’t go below zero. This simple exercise demonstrates the core principle: SwiftUI views are reactive to state changes, and `@State` is the tool for mutable local state.",
                            "whatToSearch": "swiftui state counter example",
                            "resources": [{ "title": "@State", "url": "https://www.hackingwithswift.com/quick-start/swiftui/what-is-the-state-property-wrapper" }]
                        },
                        {
                            "title": "Create a reusable toggle component with @Binding",
                            "description": "Build a parent view that contains a `@State private var isOn = false`. Inside, display a `Text` that says \"The light is \\(isOn ? \"on\" : \"off\")\". Now create a child view called `ToggleSwitch` that takes a `@Binding var isOn: Bool`. In the child, use a `Button` that toggles `isOn` when tapped, and changes its appearance based on the binding. In the parent, pass `$isOn` to the child: `ToggleSwitch(isOn: $isOn)`. Test it: tapping the child button toggles the state, and the parent’s text updates accordingly. This shows how bindings allow two‑way communication between views while keeping the source of truth at the parent. It’s a foundational pattern for building reusable controls.",
                            "whatToSearch": "swiftui binding custom toggle example",
                            "resources": [{ "title": "@Binding", "url": "https://www.geeksforgeeks.org/state-and-binding-in-swiftui/" }]
                        }
                    ],
                    "resources": [{ "title": "State", "url": "https://developer.apple.com/documentation/swiftui/state", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Using @State",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Managing Local View State", "State Property Wrapper", "Value Types and State"],
                            "whatToSearch": "swiftui state property wrapper explained",
                            "description": "`@State` is a property wrapper designed for simple, local state that belongs to a single view. It tells SwiftUI to manage the storage of that value and to automatically invalidate the view when the value changes. You typically mark a `@State` property as `private` to encapsulate it within the view. The value itself can be any value type (e.g., `Int`, `String`, `Bool`, or a struct). SwiftUI stores the state outside the view struct, so the view can be re‑created without losing its data. When you need to pass the state to a child view for modification, you use `$` to create a `Binding`. `@State` is best used for UI‑specific state like whether a sheet is presented, a toggle value, or the text in a text field. Avoid using it for persistent app‑wide data – that’s what `@StateObject` or `@ObservableObject` is for. After this subtopic, you’ll be able to add interactive state to your views and understand the lifecycle of `@State`.",
                            "resources": [{ "title": "@State", "url": "https://www.hackingwithswift.com/quick-start/swiftui/what-is-the-state-property-wrapper", "type": "article" }]
                        },
                        {
                            "title": "Using @Binding",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Two‑Way Data Binding", "Creating Reusable Components", "Binding Syntax"],
                            "whatToSearch": "swiftui binding tutorial with examples",
                            "description": "`@Binding` creates a two‑way connection between a view and a source of truth owned by an ancestor. It allows the child view to both read and write the value, with changes automatically propagating back to the source. You create a binding by passing the `$` prefix to a `@State` variable (or any `Binding`). The child view declares a `@Binding` property and uses it like any other variable. This pattern is essential for building reusable components that need to modify state. For instance, a custom `Slider` can take a `Binding<Double>` and update it continuously. `@Binding` can also be created from other bindings (e.g., `Binding(get: { ... }, set: { ... })`). A common pitfall is trying to assign a `Binding` without the `$` – that passes the value, not the binding. After this subtopic, you’ll be able to build interactive child components that seamlessly integrate with their parent’s state.",
                            "resources": [{ "title": "@Binding", "url": "https://www.geeksforgeeks.org/state-and-binding-in-swiftui/", "type": "article" }]
                        }
                    ]
                }
            ]
        },
        {
            "section": 3,
            "title": "Lists & Navigation",
            "description": "Building Dynamic UIs",
            "topics": [
                {
                    "title": "Creating Lists",
                    "goals": ["mobile-dev"],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": ["Building Dynamic Lists", "Implementing List with ForEach", "Designing Custom Row Layouts"],
                    "whatToSearch": "swiftui list tutorial for beginners",
                    "preparationIntro": {
                        "intro": "List displays scrollable rows. ForEach iterates over a collection to create rows. Use identifiable data or explicit id for stable identity.",
                        "points": ["List for scrollable rows.", "ForEach for dynamic content.", "Identifiable or id(:) for keys."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create a dynamic list using ForEach with identifiable data",
                            "description": "Start by defining a simple data model – for example, a struct `Item` that conforms to `Identifiable` with a `let id = UUID()` property. Create an array of sample items. In a SwiftUI view, use `List { ForEach(items) { item in Text(item.name) } }`. Observe how the list automatically renders a row for each item. If your data type isn’t `Identifiable`, you can specify an explicit key path: `ForEach(items, id: \\.self)`. Run the preview to see a scrollable list. Then, add a button that appends a new item to the array – you’ll need to use `@State` to make the array mutable. Notice that the list updates automatically when the state changes. This exercise will teach you how to display dynamic content in a list and keep the UI in sync with the underlying data.",
                            "whatToSearch": "swiftui list foreach identifiable example",
                            "resources": [{ "title": "List", "url": "https://developer.apple.com/documentation/swiftui/list" }]
                        },
                        {
                            "title": "Build a reusable custom row view and style the list",
                            "description": "Extract the row content into a separate struct, e.g., `ItemRow`. Pass the item via an initializer. Inside `ItemRow`, use `HStack` to combine an image (or SF Symbol) and a `VStack` with the title and subtitle. Apply styling like `.font(.headline)` and `.foregroundColor(.primary)`. Back in the main list, replace the inline `Text` with `ItemRow(item: item)`. Next, add a `.swipeActions` modifier to enable swipe‑to‑delete: `.swipeActions { Button(role: .destructive) { delete(item) } }`. Use `Section` to group items, providing headers and footers. Finally, style the list with `.listStyle(.insetGrouped)` to match modern iOS design. This step will give you the skills to create polished, interactive lists with reusable components.",
                            "whatToSearch": "swiftui list custom row swipe actions section",
                            "resources": [{ "title": "Custom Rows", "url": "https://www.geeksforgeeks.org/swiftui-list-view/" }]
                        }
                    ],
                    "resources": [{ "title": "List", "url": "https://developer.apple.com/documentation/swiftui/list", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Using List and ForEach",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Rendering Dynamic Rows", "Stable Identity with Identifiable", "List Customization"],
                            "whatToSearch": "swiftui list foreach identity explained",
                            "description": "`List` is SwiftUI’s container for displaying scrollable rows, similar to `UITableView` but far simpler. It automatically handles reuse, scrolling, and cell lifecycle. To populate a list with dynamic content, you pair `List` with `ForEach`. `ForEach` iterates over a collection and requires each element to have a stable identity so SwiftUI knows which rows have changed, been added, or removed. The most common way is to make your data model conform to `Identifiable` (e.g., using a `UUID`). If that’s not possible, you can provide an explicit `id` key path: `ForEach(items, id: \\.self)`. Using `\\.self` works only when the elements themselves are uniquely identifiable (like strings). Avoid using indices as IDs – they can cause subtle bugs when the list changes. `List` also supports static rows, sections, and editing actions. A common mistake is to put a `List` inside a `ScrollView` – that’s redundant because `List` is already scrollable. After this subtopic, you’ll be able to create dynamic lists that efficiently display and update collections of data.",
                            "resources": [{ "title": "Lists", "url": "https://www.hackingwithswift.com/quick-start/swiftui/working-with-lists", "type": "article" }]
                        },
                        {
                            "title": "Creating Custom Row Views",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Designing Reusable Row Components", "Adding Swipe Actions", "Grouping with Sections"],
                            "whatToSearch": "swiftui list custom row layout swipe actions",
                            "description": "A custom row view extracts the presentation logic for a single item into its own view, improving readability and reusability. You typically create a struct that conforms to `View`, take the data model as a parameter, and build the layout using stacks, images, and text. For example, a contact row might use an `HStack` with an `Image` for the avatar, a `VStack` for the name and email, and a `Spacer` to push a detail indicator to the right. Apply modifiers like `.listRowBackground` to change the row’s background, or `.listRowSeparator` to control separators. Swipe actions are added via the `.swipeActions` modifier inside the row – you can provide buttons with roles (e.g., `.destructive` for delete) and perform actions on the data model. Use `Section` headers and footers to group related rows, which automatically provides a title and optional footer text. After this subtopic, you’ll be able to design visually rich list rows and add interactive gestures.",
                            "resources": [{ "title": "Custom Rows", "url": "https://www.geeksforgeeks.org/swiftui-list-view/", "type": "article" }]
                        }
                    ]
                },
                {
                    "title": "Implementing Navigation",
                    "goals": ["mobile-dev"],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": ["Setting Up Navigation Stacks", "Pushing Views with NavigationLink", "Presenting Modals with Sheet"],
                    "whatToSearch": "swiftui navigationstack navigationlink sheet tutorial",
                    "preparationIntro": {
                        "intro": "NavigationStack (iOS 16+) provides a navigation bar and push/pop. NavigationLink pushes a destination view. Use sheet and fullScreenCover for modals. Pass data via the destination initializer.",
                        "points": ["NavigationStack for nav container.", "NavigationLink for push navigation.", "Sheet and fullScreenCover for modals."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Implement a master‑detail flow with NavigationStack and NavigationLink",
                            "description": "Create a root view wrapped in `NavigationStack`. Add a `List` of items, and inside each row, add a `NavigationLink` that points to a `DetailView`. Pass the selected item to the detail view via its initializer. For example: `NavigationLink(destination: DetailView(item: item)) { RowView(item: item) }`. Set a navigation title with `.navigationTitle(\"Items\")`. Run the app and tap a row – observe the detail view pushes onto the navigation stack and the back button appears automatically. Next, try programmatic navigation: define a `@State` variable for the navigation path and use `NavigationLink(value:)` with `navigationDestination(for:destination:)`. This is more scalable for complex navigation flows. This step will give you a solid grasp of hierarchical navigation in SwiftUI.",
                            "whatToSearch": "swiftui navigationstack master detail example",
                            "resources": [{ "title": "Navigation", "url": "https://www.hackingwithswift.com/quick-start/swiftui/introduction-to-navigation" }]
                        },
                        {
                            "title": "Pass data between views and present a modal sheet",
                            "description": "Extend your example to include a modal sheet. Add a `Button` that toggles a `@State private var showingSheet = false`. Use the `.sheet(isPresented: $showingSheet)` modifier to present a `FormView` that collects user input. To pass data back, create a `Binding` to the parent’s state, or use a closure. For instance, in the sheet, accept a `Binding<String>` for a name and a closure to dismiss. Alternatively, use `.sheet(item: $selectedItem)` to present a sheet for a specific item – this automatically handles dismissal when you set `selectedItem = nil`. Also explore `.fullScreenCover` for immersive modals. This exercise will teach you how to manage modal presentation and two‑way data flow between a parent and a presented view.",
                            "whatToSearch": "swiftui sheet data passing binding example",
                            "resources": [{ "title": "Data Passing", "url": "https://www.geeksforgeeks.org/passing-data-between-views-in-swiftui/" }]
                        }
                    ],
                    "resources": [{ "title": "Navigation", "url": "https://developer.apple.com/documentation/swiftui/navigationview", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Using NavigationStack and NavigationLink",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Navigation Container Setup", "Push vs Programmatic Navigation", "Toolbar Items"],
                            "whatToSearch": "swiftui navigationstack vs navigationlink",
                            "description": "`NavigationStack` is the modern navigation container introduced in iOS 16, replacing `NavigationView`. It manages a stack of views and provides a navigation bar. Inside a `NavigationStack`, you use `NavigationLink` to push new views onto the stack. There are two primary ways: the simple `NavigationLink(destination:label:)` where you specify the destination view directly, and the programmatic approach using `NavigationLink(value:)` combined with `navigationDestination(for:destination:)`. The latter is better for type‑safe routing, especially when dealing with different data types. You can add buttons to the navigation bar using `.toolbar` and `ToolbarItem` placements. The back button is automatically provided when you push a new view. Avoid mixing `NavigationStack` with `NavigationView` – they are incompatible. After this subtopic, you’ll be able to implement both simple and programmatic navigation, and customise the navigation bar.",
                            "resources": [{ "title": "Navigation", "url": "https://www.hackingwithswift.com/quick-start/swiftui/introduction-to-navigation", "type": "article" }]
                        },
                        {
                            "title": "Passing Data Between Views",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Initialiser Injection", "NavigationLink with Value", "Environment for Shared State"],
                            "whatToSearch": "swiftui pass data navigationlink environment",
                            "description": "In SwiftUI, data flows down from parent to child via initialiser parameters. For navigation, you can pass data directly to the destination view: `NavigationLink(destination: DetailView(item: item))`. For more complex flows, use `NavigationLink(value:)` and `navigationDestination` – the value is passed to the destination, and you can switch on the type. To share data across many views without passing it manually, use the environment: inject an observable object via `.environmentObject()` and access it with `@EnvironmentObject`. For simple values, use `@Environment` with custom `EnvironmentKey`s. A common mistake is to rely on `@State` for shared data – it’s local to a view. Use `@StateObject` or `@Observable` for data that lives outside a single view. After this subtopic, you’ll be able to choose the appropriate data‑passing strategy based on the scope and complexity of your app.",
                            "resources": [{ "title": "Data Passing", "url": "https://www.geeksforgeeks.org/passing-data-between-views-in-swiftui/", "type": "article" }]
                        },
                        {
                            "title": "Using Sheet and fullScreenCover",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Modal Presentation", "Item‑Based Sheets", "Dismissal Patterns"],
                            "whatToSearch": "swiftui sheet fullscreencover modal tutorial",
                            "description": "Modals are temporary views that appear above the current context. SwiftUI provides `.sheet` and `.fullScreenCover`. The simplest form is `.sheet(isPresented: $isShowing) { ModalView() }` where a `@State` boolean controls visibility. For presenting a modal based on a selected item, use `.sheet(item: $selectedItem)` – the closure receives the item, and you dismiss by setting `selectedItem = nil`. Inside the modal, you often need to pass a binding or a dismiss closure. To dismiss programmatically, use `@Environment(\\.dismiss) var dismiss` and call `dismiss()` in the modal’s action. `fullScreenCover` works identically but covers the entire screen, ideal for onboarding, login flows, or immersive content. A common pitfall is to try to dismiss the modal by setting the presentation binding from inside the modal without using the environment – that can cause issues if the modal is presented via an item. After this subtopic, you’ll be able to present modals for forms, detail views, and complex user interactions.",
                            "resources": [{ "title": "Sheet", "url": "https://developer.apple.com/documentation/swiftui/view/sheet(item:ondismiss:content:)", "type": "documentation" }]
                        }
                    ]
                },
                {
                    "title": "Using Forms and Controls",
                    "goals": ["mobile-dev"],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": ["Building Forms with Section", "Binding Input Controls", "Keyboard Management"],
                    "whatToSearch": "swiftui form textfield toggle picker tutorial",
                    "preparationIntro": {
                        "intro": "Form groups form controls with native styling. TextField, Toggle, Picker capture input. Bind to @State for two-way updates.",
                        "points": ["Form for grouped controls.", "TextField, Toggle, Picker, Stepper.", "Bind with $state."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Build a user settings form with Form and Section",
                            "description": "Create a new view with a `Form` as the root. Inside, use multiple `Section` views to group related controls. For the first section, add a `TextField` bound to a `@State private var username = \"\"` and a `Toggle` bound to a `@State private var isNotificationsEnabled = false`. For the second section, add a `Picker` that selects a theme – you can use `.pickerStyle(.menu)` for a dropdown. Use `@State` for the selected theme. Add a `Stepper` for a numeric value like `age` bound to an `Int`. Run the preview and interact with each control – notice how the `@State` values update automatically. The `Form` gives a native iOS appearance with proper margins, separators, and keyboard handling. This exercise will teach you how to collect user input with the standard controls.",
                            "whatToSearch": "swiftui form section textfield toggle picker",
                            "resources": [{ "title": "Forms", "url": "https://www.hackingwithswift.com/quick-start/swiftui/basic-form-design" }]
                        },
                        {
                            "title": "Customise input behaviour and manage keyboard",
                            "description": "Enhance your form with customisation. Use `.textFieldStyle(.roundedBorder)` to style the text field, and `.keyboardType(.emailAddress)` to show the appropriate keyboard. Add a `Button` to submit the form and print the collected values. Use `@FocusState` to manage which field has focus – this allows you to dismiss the keyboard automatically after submission. Also, add validation: show an alert if the username is empty when tapping submit, using `.alert(isPresented: $showAlert)`. Finally, store the settings persistently using `@AppStorage`. This step will give you practical experience in building robust forms with proper input handling, validation, and persistence.",
                            "whatToSearch": "swiftui textfield focusstate validation alert",
                            "resources": [{ "title": "Controls", "url": "https://www.geeksforgeeks.org/swiftui-forms/" }]
                        }
                    ],
                    "resources": [{ "title": "Forms", "url": "https://developer.apple.com/documentation/swiftui/form", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Creating Forms",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Form Container", "Section Grouping", "Platform Adaptation"],
                            "whatToSearch": "swiftui form design best practices",
                            "description": "`Form` is a container view that lays out its content with a style optimised for data entry. On iOS, it displays with a grouped background, appropriate margins, and separators between rows. You use `Section` to group related controls and optionally provide a header or footer. Forms are highly customisable: you can embed any view, but the built‑in controls (`TextField`, `Toggle`, `Picker`, `Stepper`, `Slider`) automatically adopt the correct appearance. Forms also handle keyboard avoidance: when the keyboard appears, the form scrolls so the focused field remains visible. A `Form` can be placed inside a `ScrollView` if you need more flexibility, but usually you don’t need to because the form itself scrolls. When building forms, keep sections logically separated and use clear labels. After this subtopic, you’ll be able to create well‑structured forms that look native and behave correctly across platforms.",
                            "resources": [{ "title": "Forms", "url": "https://www.hackingwithswift.com/quick-start/swiftui/basic-form-design", "type": "article" }]
                        },
                        {
                            "title": "Using TextField, Toggle, Picker",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Text Input with TextField", "Boolean Toggles", "Selection with Picker"],
                            "whatToSearch": "swiftui textfield toggle picker binding examples",
                            "description": "These three controls form the backbone of user input. `TextField` takes a binding to a `String` and an optional prompt (placeholder). You can customise the keyboard type, text alignment, and style. `Toggle` binds to a `Bool` and can be styled with `.toggleStyle(.switch)` (the default) or `.toggleStyle(.button)`. `Picker` binds to an enum or comparable type; you provide the options using `ForEach` or directly listing items. The picker style can be `.menu` (dropdown), `.segmented`, `.wheel`, or `.inline`. All controls must be used inside a `Form`, `List`, or a custom container to get proper layout. A common issue is forgetting to use `$` to bind to the state variable – without it, the control is read‑only. Also, when using `Picker` with `ForEach`, ensure your data type is `Hashable`. After this subtopic, you’ll be able to implement any data entry scenario using SwiftUI’s standard controls.",
                            "resources": [{ "title": "Controls", "url": "https://www.geeksforgeeks.org/swiftui-forms/", "type": "article" }]
                        }
                    ]
                }
            ]
        },
        {
            "section": 4,
            "title": "Data Management",
            "description": "Working with Data in SwiftUI",
            "topics": [
                {
                    "title": "Using Observable Objects",
                    "goals": ["mobile-dev"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Creating ObservableObject for Shared State", "Using @Published to Notify Views", "Choosing Between @StateObject and @ObservedObject", "Modern @Observable Macro"],
                    "whatToSearch": "swiftui observableobject vs observedobject vs stateobject tutorial",
                    "preparationIntro": {
                        "intro": "ObservableObject is for reference types that publish changes. @Observable (iOS 17+) is the modern replacement—simpler, no @Published. @StateObject owns; @ObservedObject observes.",
                        "points": ["ObservableObject: class with @Published.", "@Observable (iOS 17+): macro, simpler.", "@StateObject owns, @ObservedObject observes."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create an observable object and inject it into a view",
                            "description": "Start by creating a new Swift file for a `UserSettings` class. Make it conform to `ObservableObject` and mark two properties with `@Published`: `var username = \"\"` and `var isLoggedIn = false`. In your main view, declare a `@StateObject private var settings = UserSettings()`. This tells SwiftUI that the view owns this object and it should persist across view updates. In the view body, add a `TextField` bound to `$settings.username` and a `Toggle` bound to `$settings.isLoggedIn`. Add a `Text` that displays the current username and login status. Run the app and interact with the controls – you’ll see the text update immediately as the `@Published` properties change. This step demonstrates how an observable object becomes the source of truth and automatically refreshes the UI when any of its published properties change.",
                            "whatToSearch": "swiftui observableobject example",
                            "resources": [{ "title": "Observable", "url": "https://www.hackingwithswift.com/quick-start/swiftui/how-to-use-observedobject-to-manage-state-from-external-objects" }]
                        },
                        {
                            "title": "Differentiate between @StateObject and @ObservedObject by passing an object down",
                            "description": "Create a child view that takes an `@ObservedObject var settings: UserSettings`. In the parent, where you created the object with `@StateObject`, pass it to the child: `ChildView(settings: settings)`. Inside the child view, add a `Button` that toggles `settings.isLoggedIn`. Now observe that the child can modify the shared object, and both views update. Next, experiment with creating the object in the child using `@StateObject` and passing it up – this is usually not the pattern. Understand that `@StateObject` is for the view that creates and owns the object; it guarantees the object is not recreated when the view redraws. `@ObservedObject` is for when the object is passed from elsewhere. If you mistakenly use `@ObservedObject` for an object created inside the view, it will be destroyed and recreated on every redraw, losing state. This step solidifies the ownership concept and prevents common bugs.",
                            "whatToSearch": "swiftui stateobject observedobject difference",
                            "resources": [{ "title": "State Management", "url": "https://www.hackingwithswift.com/quick-start/swiftui/whats-the-difference-between-observedobject-state-and-environmentobject" }]
                        }
                    ],
                    "resources": [{ "title": "ObservableObject", "url": "https://developer.apple.com/documentation/combine/observableobject", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Creating ObservableObject Classes",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Defining ObservableObject", "Using @Published for Notifications", "Combine Integration"],
                            "whatToSearch": "swiftui observableobject class tutorial",
                            "description": "An `ObservableObject` is a reference type (class) that can publish changes to its properties, allowing SwiftUI views to automatically update when those properties change. To create one, you make your class conform to the `ObservableObject` protocol. Inside, mark any stored property that should trigger view updates with the `@Published` property wrapper. When a `@Published` property changes, the object sends a notification (via its `objectWillChange` publisher) to any observing views. You can also manually call `objectWillChange.send()` if you need to notify about changes that aren’t tied to a specific property (e.g., after calling a method that modifies internal state). Observable objects work seamlessly with Combine – you can subscribe to their publishers directly. A common mistake is to use `ObservableObject` for simple local state that could be managed with `@State`; use it when multiple views need to share and mutate the same data, or when the data comes from external sources like a database or network. After this subtopic, you’ll be able to build view models that hold and manage shared state across multiple screens.",
                            "resources": [{ "title": "Observable", "url": "https://www.hackingwithswift.com/quick-start/swiftui/how-to-use-observedobject-to-manage-state-from-external-objects", "type": "article" }]
                        },
                        {
                            "title": "Using @Published",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Publishing Properties", "Combine Publishers", "Performance Considerations"],
                            "whatToSearch": "swiftui published property wrapper explained",
                            "description": "`@Published` is a property wrapper that adds a publisher to a stored property. When the property changes, the publisher emits the new value. For `ObservableObject` classes, SwiftUI automatically observes these publishers and invalidates views that depend on the object. Under the hood, `@Published` creates a `Published` type that contains a `Publisher`. You can access the publisher via the `$` prefix (e.g., `$username`). This publisher can be used with Combine operators for debouncing, throttling, or merging streams. However, for simple UI updates, you don’t need to interact with Combine directly. One nuance: if you modify a property that is a collection (like an array) but you mutate the array in place (e.g., `items.append(newItem)`), the `@Published` wrapper does detect the change because the property itself is a reference to the array, but the array’s content changes without the property being reassigned. SwiftUI will still detect the change because the `@Published` wrapper’s publisher uses the `didSet` observer – it sees the mutation as a change. A common pitfall is to use `@Published` on a computed property – that won’t work; it must be stored. After this subtopic, you’ll know how to expose state changes from your view models efficiently.",
                            "resources": [{ "title": "@Published", "url": "https://www.geeksforgeeks.org/observableobject-in-swiftui/", "type": "article" }]
                        },
                        {
                            "title": "Using @StateObject and @ObservedObject",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Ownership with @StateObject", "Observing with @ObservedObject", "Lifetime Management"],
                            "whatToSearch": "swiftui stateobject vs observedobject difference",
                            "description": "When you have an `ObservableObject`, you need to tell SwiftUI how to manage its lifecycle. `@StateObject` is used when the view creates the object and owns it. It guarantees the object is created once and lives for the lifetime of the view, surviving view redraws. Use `@StateObject` for the source of truth in the view that first instantiates the object. `@ObservedObject` is used when the object is passed into the view from outside (e.g., from a parent). It does not own the object – the object’s lifecycle is managed elsewhere. If you use `@ObservedObject` on an object you create inside the view’s initializer, the object will be recreated on every redraw, causing state loss. Conversely, if you pass a `@StateObject` to a child view and the child uses `@ObservedObject`, that’s correct: the child observes the same object without owning it. The distinction is critical for avoiding subtle bugs where state resets unexpectedly. After this subtopic, you’ll confidently decide which property wrapper to use based on ownership.",
                            "resources": [{ "title": "State Management", "url": "https://www.hackingwithswift.com/quick-start/swiftui/whats-the-difference-between-observedobject-state-and-environmentobject", "type": "article" }]
                        },
                        {
                            "title": "Using @Observable (iOS 17+)",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Modern Observable Macro", "Simpler Syntax", "Migration from ObservableObject"],
                            "whatToSearch": "swiftui observable macro ios 17",
                            "description": "Introduced in iOS 17, the `@Observable` macro provides a simpler, more Swift‑native way to make a class observable. Instead of conforming to `ObservableObject` and using `@Published`, you simply mark the class with `@Observable`. Any stored property automatically becomes observable – no need for `@Published`. SwiftUI views can then use `@State` to own the object, or `@Bindable` to create bindings. There’s no separate `@StateObject` or `@ObservedObject` – you just use `@State` for ownership and pass the object around normally. This reduces boilerplate and improves performance because the observation system is more granular. For example, if you have a class `@Observable class User { var name = \"\" }`, a view that reads `user.name` only updates when `name` changes, not when other properties change. The macro works with the `Observation` framework. For new projects targeting iOS 17+, `@Observable` is strongly recommended. For backward compatibility, you can still use `ObservableObject`. After this subtopic, you’ll be able to adopt the modern observation pattern and write cleaner, more efficient SwiftUI code.",
                            "resources": [{ "title": "@Observable", "url": "https://developer.apple.com/documentation/observation/observable()", "type": "documentation" }]
                        }
                    ]
                },
                {
                    "title": "Using @EnvironmentObject",
                    "goals": ["mobile-dev"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Injecting Shared Objects", "Accessing Objects Deep in View Hierarchy", "EnvironmentObject vs Environment"],
                    "whatToSearch": "swiftui environmentobject tutorial",
                    "preparationIntro": {
                        "intro": "@EnvironmentObject injects a shared object from an ancestor. No need to pass through every view. Inject at the root with .environmentObject().",
                        "points": ["Inject at root with .environmentObject().", "Access with @EnvironmentObject.", "Use for app-wide shared state."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Inject an EnvironmentObject at the root and access it in a deep view",
                            "description": "Create a new `UserSettings` class (or reuse the one from previous steps) conforming to `ObservableObject`. In your main app struct, instantiate it and attach it to the root view using the `.environmentObject(_:)` modifier: `ContentView().environmentObject(UserSettings())`. Then, in a view deep in the hierarchy (e.g., a detail view that is several levels down), add `@EnvironmentObject var settings: UserSettings`. Use it to display or modify the settings. You do not need to pass the object through intermediate views. This is extremely useful for data that many views need, like user authentication state, app theme, or a data manager. Test it by toggling a value in the deep view and verifying that a view elsewhere updates. This step demonstrates how `@EnvironmentObject` simplifies dependency injection across complex view hierarchies.",
                            "whatToSearch": "swiftui environmentobject example",
                            "resources": [{ "title": "Environment", "url": "https://www.hackingwithswift.com/quick-start/swiftui/how-to-use-environmentobject-to-share-data-between-views" }]
                        },
                        {
                            "title": "Differentiate between @EnvironmentObject and @Environment and avoid misuse",
                            "description": "Now that you have an `EnvironmentObject` injected, try adding a custom environment value using `@Environment`. For example, define an `EnvironmentKey` for a `Bool` like `isPremiumUser`. Inject it with `.environment(\\.isPremiumUser, true)`. Then in a view, access it with `@Environment(\\.isPremiumUser) var isPremium`. Contrast this with `@EnvironmentObject`: `@Environment` is for simple values (like system values or custom lightweight keys) and does not cause view updates when the value changes unless it’s an observable object. `@EnvironmentObject` is for observable objects that can mutate and cause updates. Overusing `@EnvironmentObject` can make code harder to test – use it only for truly global dependencies. Also, be aware that accessing an `@EnvironmentObject` that hasn’t been injected will crash at runtime, so it’s best used for required dependencies. This step will help you choose the right tool for passing data and avoid common pitfalls.",
                            "whatToSearch": "swiftui environment vs environmentobject",
                            "resources": [{ "title": "Environment", "url": "https://www.hackingwithswift.com/quick-start/swiftui/how-to-use-environmentobject-to-share-data-between-views" }]
                        }
                    ],
                    "resources": [{ "title": "EnvironmentObject", "url": "https://developer.apple.com/documentation/swiftui/environmentobject", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Sharing Data Across Views",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Global State with EnvironmentObject", "Injection at Root", "Required Dependencies"],
                            "whatToSearch": "swiftui environmentobject share data across views",
                            "description": "`@EnvironmentObject` is a property wrapper that allows you to inject an `ObservableObject` into the SwiftUI environment, making it available to any descendant view without explicit passing. You inject the object at the root (or any ancestor) using the `.environmentObject(_:)` modifier. Then, in any child view, you declare `@EnvironmentObject var viewModel: MyViewModel`. SwiftUI automatically finds the nearest injected object of that type and provides it. This is perfect for shared state that many parts of your app need, such as a user session manager, a data store, or a settings object. However, it’s important to use it sparingly: overuse can make the data flow hard to trace and unit tests more complex. Prefer explicit passing when the data is only needed by a few views. Also, remember that `@EnvironmentObject` expects the object to exist – if you forget to inject it, your app crashes. For optional dependencies, use `@Environment` with a custom key. After this subtopic, you’ll be able to share important state across your app while keeping your view code clean and decoupled.",
                            "resources": [{ "title": "Environment", "url": "https://www.hackingwithswift.com/quick-start/swiftui/how-to-use-environmentobject-to-share-data-between-views", "type": "article" }]
                        },
                        {
                            "title": "Using @Environment for Values",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Reading Environment Values", "Custom Environment Keys", "System Environment Values"],
                            "whatToSearch": "swiftui environment custom values",
                            "description": "`@Environment` is a property wrapper that reads values from the SwiftUI environment. It’s commonly used to access system‑provided values like `@Environment(\\.colorScheme) var colorScheme` (light/dark mode) or `@Environment(\\.locale) var locale`. You can also define your own environment values by creating a custom `EnvironmentKey` and extending `EnvironmentValues`. For example, you could define a key for a theme manager or a network reachability status. Unlike `@EnvironmentObject`, `@Environment` is designed for simple values that are set once (or rarely change) and don’t need to trigger view updates themselves. However, if you store an observable object in the environment (by conforming to `DynamicProperty`), it’s not the same as `@EnvironmentObject`. The main difference: `@Environment` is for reading immutable or static values; `@EnvironmentObject` is for mutable, observable objects. Use `@Environment` for configuration, settings that rarely change, and system‑provided values. After this subtopic, you’ll be able to inject and retrieve both system and custom values from the environment, and know when to choose `@Environment` over `@EnvironmentObject`.",
                            "resources": [{ "title": "Environment", "url": "https://developer.apple.com/documentation/swiftui/environmentvalues", "type": "documentation" }]
                        }
                    ]
                }
            ]
        },

        // =========================================================================
        // PHASE 2: INTERMEDIATE SWIFTUI (Weeks 5-7)
        // =========================================================================
        {
            "section": 5,
            "title": "Networking & JSON",
            "description": "Fetching and Parsing Data",
            "topics": [
                {
                    "title": "Making Network Requests",
                    "goals": ["mobile-dev"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Fetching Data with URLSession", "Parsing JSON with Codable", "Handling Async Operations in SwiftUI"],
                    "whatToSearch": "swiftui urlsession async await codable tutorial",
                    "preparationIntro": {
                        "intro": "URLSession fetches data. Codable parses JSON. Use async/await for asynchronous calls. Run network on background; update UI on main.",
                        "points": ["URLSession.data(from: url) with async/await.", "JSONDecoder().decode(Codable.self, from: data).", "Task { } to call async from SwiftUI."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Fetch data from an API using URLSession and async/await",
                            "description": "Start by creating a simple SwiftUI view that will display data from a public API, such as JSONPlaceholder. Define a data model struct (e.g., `Post`) that conforms to `Codable`. In your view, add a `@State private var posts: [Post] = []` and a `@State private var errorMessage: String?`. Create a function `func fetchPosts() async throws -> [Post]` that constructs a `URL` (e.g., `https://jsonplaceholder.typicode.com/posts`), calls `let (data, _) = try await URLSession.shared.data(from: url)`, then `let decoded = try JSONDecoder().decode([Post].self, from: data)`, and returns the decoded array. Call this function from a `.task` modifier in the view: `.task { do { posts = try await fetchPosts() } catch { errorMessage = error.localizedDescription } }`. This ensures the request runs when the view appears and cancels if the view disappears. Add a `List` that displays the posts. Run the app and verify that the data loads. This exercise teaches you the basic pattern of fetching and decoding JSON with modern Swift concurrency.",
                            "whatToSearch": "swiftui urlsession async await fetch json example",
                            "resources": [{ "title": "Networking", "url": "https://www.hackingwithswift.com/books/ios-swiftui/sending-and-receiving-codable-data-with-urlsession-and-swiftui" }]
                        },
                        {
                            "title": "Parse JSON with Codable and handle custom key mapping",
                            "description": "Now that you have a basic fetch, enhance it by handling a more complex API response. Use an API that returns nested JSON or snake_case keys, like `https://api.github.com/users/octocat`. Define a `GitHubUser` struct with properties like `login`, `name`, `publicRepos`. Use `CodingKeys` to map from snake_case (e.g., `public_repos`) to camelCase (`publicRepos`). Implement the `Decodable` conformance (or rely on compiler synthesis). In your fetch function, decode into this struct. Also practice error handling: wrap the decoding in a `do/catch` and print the error to see common issues like key mismatches. Experiment with making some properties optional to handle missing fields. Use `JSONDecoder().keyDecodingStrategy = .convertFromSnakeCase` as an alternative to manual `CodingKeys`. This step will make you comfortable with the flexibility of `Codable` and how to adapt to real‑world API responses.",
                            "whatToSearch": "swift codable custom codingkeys snake case",
                            "resources": [{ "title": "Codable", "url": "https://www.geeksforgeeks.org/json-parsing-in-swift/", "type": "article" }]
                        },
                        {
                            "title": "Use .task and Task to manage asynchronous work lifecycle",
                            "description": "Refine your fetch logic by exploring more advanced async patterns. Instead of calling `fetchPosts` directly inside `.task`, create a view model class (e.g., `PostsViewModel`) that conforms to `ObservableObject` and uses `@MainActor` to publish data. Inside the view model, write a `func loadPosts()` that performs the network request using `async/await`. In the view, use `@StateObject` to hold the view model and call `loadPosts()` in `.task`. Notice that `.task` automatically cancels the task if the view is removed from the hierarchy, which is ideal for network calls. For parallel requests, use `async let` to fetch multiple endpoints simultaneously, e.g., `async let posts = fetchPosts()`, `async let users = fetchUsers()`, then `let (postsResult, usersResult) = try await (posts, users)`. Also add a cancel button that calls `Task.cancel()` and handle cancellation by checking `Task.isCancelled` in your fetch loop. This step teaches you how to integrate network requests robustly with the view lifecycle and manage concurrency effectively.",
                            "whatToSearch": "swiftui task modifier async let cancellation",
                            "resources": [{ "title": "Async", "url": "https://www.hackingwithswift.com/swift/5.5/async-await", "type": "article" }]
                        }
                    ],
                    "resources": [{ "title": "URLSession", "url": "https://developer.apple.com/documentation/foundation/urlsession", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Using URLSession in SwiftUI",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["URLSession with async/await", "Fetching Data from APIs", "Error Handling in Network Calls"],
                            "whatToSearch": "swiftui urlsession async await tutorial",
                            "description": "`URLSession` is Apple’s networking API. With Swift 5.5+, you can use its `data(from: URL)` method with `async/await`, eliminating the need for completion handlers and making network code linear and easy to read. You call `let (data, _) = try await URLSession.shared.data(from: url)`. The call suspends until data arrives, and any errors (network issues, HTTP errors) are thrown and can be caught with `do/catch`. In SwiftUI, you invoke async functions from a `.task` modifier or a `Task` initializer, ensuring the work runs on a background thread. After receiving data, you must update UI‑bound state on the main actor. Use `@MainActor` on your view model or explicitly call `await MainActor.run { self.data = decoded }`. For images, `AsyncImage` simplifies remote image loading. A common pitfall is forgetting to add `try` before `await` or not handling cancellation – use `.task` which automatically cancels when the view disappears. After this subtopic, you’ll be able to fetch and display data from any REST API using modern Swift concurrency.",
                            "resources": [{ "title": "Networking", "url": "https://www.hackingwithswift.com/books/ios-swiftui/sending-and-receiving-codable-data-with-urlsession-and-swiftui", "type": "article" }]
                        },
                        {
                            "title": "Parsing JSON with Codable",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Codable Protocol", "JSONDecoder Usage", "CodingKeys and Custom Mapping"],
                            "whatToSearch": "swift codable json parsing best practices",
                            "description": "`Codable` is a type alias for `Encodable & Decodable`. It allows Swift types to be converted to/from JSON (or other formats) with minimal boilerplate. You define a struct that mirrors the JSON structure, and the compiler automatically synthesises conformance if all stored properties also conform to `Codable`. Use `JSONDecoder().decode(MyType.self, from: data)` to deserialise. For keys that differ from your property names, define an enum `CodingKeys` with the raw value `String` and map them. For example, `case publicRepos = \"public_repos\"`. You can also set the decoder’s `keyDecodingStrategy = .convertFromSnakeCase` to automatically convert snake_case to camelCase. To handle optional fields, mark properties as optional (`?`). If the JSON contains extra fields, they are ignored. When decoding fails, you’ll get a `DecodingError` – you can inspect it to understand the mismatch. A best practice is to separate your network layer from your UI; define your models in a dedicated file. After this subtopic, you’ll be able to convert any JSON payload into Swift data structures safely and efficiently.",
                            "resources": [{ "title": "Codable", "url": "https://www.geeksforgeeks.org/json-parsing-in-swift/", "type": "article" }]
                        },
                        {
                            "title": "Handling Async Operations",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Async/Await in Swift", "Task and TaskGroup", "Cancellation Support"],
                            "whatToSearch": "swift async await task cancellation tutorial",
                            "description": "Modern Swift concurrency uses `async/await` to write asynchronous code that reads like synchronous code. A function marked `async` can suspend itself, freeing the thread. You call it with `await`. To start async work from a synchronous context (like a SwiftUI view’s body), use `Task { ... }`. The `Task` runs on a background thread and can be cancelled. SwiftUI provides the `.task` modifier, which automatically creates a task when the view appears and cancels it when the view disappears – ideal for network calls. Use `async let` to run multiple async operations in parallel; the result is awaited when needed. For dynamic numbers of tasks, use `TaskGroup`. Actors (e.g., `actor DataStore`) provide thread‑safe access to mutable state, preventing data races. To update the UI, ensure you’re on the main actor – either mark the function with `@MainActor` or use `await MainActor.run { ... }`. A common mistake is to ignore cancellation: check `Task.isCancelled` in long‑running loops to respond early. After this subtopic, you’ll be able to orchestrate complex async workflows safely and efficiently.",
                            "resources": [{ "title": "Async", "url": "https://www.hackingwithswift.com/swift/5.5/async-await", "type": "article" }]
                        }
                    ]
                },
                {
                    "title": "Loading and Displaying Images",
                    "goals": ["mobile-dev"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Using AsyncImage for Remote Images", "Customising Loading and Error States", "Implementing Image Caching"],
                    "whatToSearch": "swiftui asyncimage tutorial with caching",
                    "preparationIntro": {
                        "intro": "AsyncImage loads images from a URL. It handles loading, placeholder, and error states. Use for simple remote image display.",
                        "points": ["AsyncImage(url: url) for remote images.", "Built-in loading and error phases.", "Use phase for custom placeholder/error."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Load remote images with AsyncImage and customise the display",
                            "description": "Create a SwiftUI view that displays a list of items, each with an image URL. Use `AsyncImage(url: URL(string: item.imageURL))` inside a row. By default, AsyncImage shows a placeholder while loading and displays the image when successful. To customise, use the `content` closure: `AsyncImage(url: url) { phase in switch phase { case .empty: ProgressView() case .success(let image): image.resizable().aspectRatio(contentMode: .fit) case .failure: Image(systemName: \"photo\") } }`. Apply `.frame(width: 100, height: 100)` to the image. Run the app and see the images load asynchronously. Note that AsyncImage does not cache images – every time the view appears, it will re‑fetch the image. This step demonstrates the basic usage and how to provide a better user experience with placeholders and fallbacks.",
                            "whatToSearch": "swiftui asyncimage custom placeholder error",
                            "resources": [{ "title": "AsyncImage", "url": "https://www.hackingwithswift.com/quick-start/swiftui/how-to-load-a-remote-image-from-a-url" }]
                        },
                        {
                            "title": "Add image caching to improve performance",
                            "description": "Since AsyncImage lacks built‑in caching, you can implement a simple cache using `NSCache`. Create a class `ImageCache` with a static shared instance. Inside, use an `NSCache<NSURL, UIImage>`. Then create a custom view `CachedAsyncImage` that first checks the cache, and if not found, loads the image with `URLSession` and stores it. Alternatively, use a third‑party library like Kingfisher or SDWebImageSwiftUI via Swift Package Manager. These libraries provide advanced caching, retry logic, and placeholder animations. Integrate Kingfisher: add `import Kingfisher` and use `KFImage(url)`. Test by loading the same image multiple times – you’ll see that after the first load, subsequent loads are instant. This step is crucial for building performant apps that avoid redundant network requests and provide a smooth scrolling experience.",
                            "whatToSearch": "swiftui asyncimage caching kingfisher",
                            "resources": [{ "title": "AsyncImage", "url": "https://developer.apple.com/documentation/swiftui/asyncimage", "type": "documentation" }]
                        }
                    ],
                    "resources": [{ "title": "AsyncImage", "url": "https://developer.apple.com/documentation/swiftui/asyncimage", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Using AsyncImage",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["AsyncImage Basics", "Customising with Phase", "Sizing and Clipping"],
                            "whatToSearch": "swiftui asyncimage tutorial",
                            "description": "`AsyncImage` is a SwiftUI view that loads and displays a remote image asynchronously. You initialise it with a URL, and optionally a scale and transaction. The simplest form, `AsyncImage(url: url)`, shows a temporary placeholder while loading and automatically displays the image when ready. For more control, use the `content` closure with a `phase` parameter. The phase can be `.empty` (before loading), `.success(image)`, or `.failure(error)`. This allows you to show a loading indicator, a custom error view, or apply transformations like `resizable()` to the loaded image. For example, you can embed a `ProgressView` in the `.empty` case, and a fallback system image in the `.failure` case. AsyncImage also respects the view’s frame and layout; you can clip it with `.clipShape(Circle())` or add borders. A common limitation is the lack of built‑in caching – each time the view appears, the image is re‑downloaded. For production apps, you should layer a cache on top, either via a custom implementation or a library. After this subtopic, you’ll be able to incorporate remote images into your SwiftUI apps with minimal effort and good user feedback.",
                            "resources": [{ "title": "AsyncImage", "url": "https://www.hackingwithswift.com/quick-start/swiftui/how-to-load-a-remote-image-from-a-url", "type": "article" }]
                        },
                        {
                            "title": "Caching and Custom Image Loading",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Implementing NSCache", "Third‑Party Libraries", "Performance Optimisation"],
                            "whatToSearch": "swiftui remote image caching best practices",
                            "description": "Because `AsyncImage` does not cache images by default, you’ll often need to add caching to avoid repeated network requests and improve scrolling performance. A simple approach is to use `NSCache` with a key (the URL). You can build a custom view that first checks the cache: if the image exists, use it; otherwise, download it with `URLSession`, store it in the cache, and then display it. However, managing concurrency and cancellation correctly is non‑trivial. For production apps, consider using established libraries like Kingfisher, SDWebImage, or Nuke. These libraries offer advanced features: memory and disk caching, progressive loading, animated GIF support, and automatic cancellation when scrolling. They integrate with SwiftUI via dedicated views (e.g., `KFImage`). To use Kingfisher, add the package via SPM, then use `KFImage(url).resizable().aspectRatio(contentMode: .fill)`. You can also set placeholder, transition, and processor options. Another optimisation is to use `.contentTransition(.interpolate)` for smooth image swaps. After this subtopic, you’ll know how to implement efficient image loading with caching, ensuring your app remains responsive even with many images.",
                            "resources": [{ "title": "AsyncImage", "url": "https://developer.apple.com/documentation/swiftui/asyncimage", "type": "documentation" }]
                        }
                    ]
                },
                {
                    "title": "Modern Concurrency",
                    "goals": ["mobile-dev"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Async/Await Basics", "Actors for Safe State", "MainActor for UI Work"],
                    "whatToSearch": "swift async await actor mainactor tutorial",
                    "preparationIntro": {
                        "intro": "async/await writes async code sequentially. Actors isolate mutable state. MainActor ensures UI updates on the main thread.",
                        "points": ["async func and await for sequential async.", "Actor for thread-safe shared state.", "@MainActor for UI code."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Write an async function and call it with await and Task",
                            "description": "Create a new Swift file with a function that simulates a network request: `func fetchUser(id: Int) async throws -> String { try await Task.sleep(for: .seconds(2)); return \"User \\(id)\" }`. This suspends for two seconds without blocking the thread. In a SwiftUI view, add a button that calls `Task { let user = try? await fetchUser(id: 1); print(user) }`. Notice that the UI remains responsive during the sleep. To handle errors, wrap the call in a `do/catch`. For multiple parallel requests, use `async let`: `async let user1 = fetchUser(id: 1); async let user2 = fetchUser(id: 2); let (u1, u2) = try await (user1, user2)`. This runs both concurrently. Also explore `TaskGroup` for dynamic numbers of tasks. This step gives you a solid foundation in using async/await for concurrent operations.",
                            "whatToSearch": "swift async await task group example",
                            "resources": [{ "title": "Async Await", "url": "https://www.avanderlee.com/swift/async-await/" }]
                        },
                        {
                            "title": "Use MainActor to ensure UI updates on the main thread",
                            "description": "Modify your fetch function to update a `@State` property in the view. Without `@MainActor`, you might accidentally update UI from a background task, which can cause unpredictable behaviour. Use `@MainActor` on the view model class, or wrap the UI update in `await MainActor.run { self.result = fetchedString }`. Alternatively, mark your async function with `@MainActor` so it runs on the main actor. Create a view model: `@MainActor class UserViewModel: ObservableObject { @Published var user: String = \"\"; func load() async { user = try! await fetchUser(id: 1) } }`. In the view, call `.task { await viewModel.load() }`. The view model’s `load` function runs on the main actor because of the class annotation, so updating `user` is safe. Test by adding a slow network simulation – the UI still updates correctly. This step demonstrates how to safely update the UI from async code.",
                            "whatToSearch": "swift mainactor tutorial",
                            "resources": [{ "title": "MainActor", "url": "https://www.avanderlee.com/swift/mainactor-dispatch-main-thread/" }]
                        },
                        {
                            "title": "Implement an actor to protect shared mutable state",
                            "description": "Create a simple `actor Counter` with a private `var value = 0` and methods `increment()` and `value()` that return the current value. Actors ensure that only one task can access their state at a time, preventing data races. Write a function that starts 1000 tasks each calling `await counter.increment()`. Use `await withTaskGroup` to run them concurrently. After all tasks complete, print the final value – it should be 1000. Without an actor, using a class would lead to race conditions. Also experiment with calling actor methods – note that you must use `await` because the actor might be busy. For cross‑actor communication, use `Sendable` types to pass data safely. This step teaches you to build thread‑safe components using actors.",
                            "whatToSearch": "swift actor data race example",
                            "resources": [{ "title": "Actors", "url": "https://www.hackingwithswift.com/quick-start/concurrency/what-is-an-actor-and-why-does-swift-have-them", "type": "article" }]
                        }
                    ],
                    "resources": [{ "title": "Concurrency", "url": "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/concurrency/", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Using async/await",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Defining Async Functions", "Parallel Execution", "Task and TaskGroup"],
                            "whatToSearch": "swift async await tutorial",
                            "description": "`async/await` is Swift’s modern concurrency model that makes asynchronous code look and behave like synchronous code. Mark a function with `async` to indicate it may suspend. Inside, you call other async functions with `await`. The compiler transforms the function into a state machine, suspending without blocking threads. To start async work from a synchronous context (e.g., a SwiftUI view’s body), use `Task { ... }`. The `Task` runs on a cooperative thread pool. For parallel tasks, use `async let` – each `async let` starts a child task, and you `await` the results when needed. For dynamic numbers of tasks, use `withTaskGroup` to add tasks in a loop. Tasks support cancellation: you can call `task.cancel()`, and inside the task you can check `Task.isCancelled` to exit early. Combine with `URLSession` and `Codable` to build a robust networking layer. After this subtopic, you’ll be able to write safe, readable, and efficient asynchronous code that replaces the old completion‑handler pattern.",
                            "resources": [{ "title": "Async Await", "url": "https://www.avanderlee.com/swift/async-await/", "type": "article" }]
                        },
                        {
                            "title": "Understanding Actors",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Actor Isolation", "Data Race Prevention", "Sendable Protocol"],
                            "whatToSearch": "swift actor explained",
                            "description": "An `actor` is a reference type that protects its mutable state from data races by isolating it. Only one task can access an actor’s state at a time – any access from outside must be performed with `await`. This makes actors perfect for shared state like caches, counters, or any resource that multiple tasks might access concurrently. To define an actor, use `actor MyActor { private var counter = 0; func increment() { counter += 1 } }`. Call `await myActor.increment()`. You can also have `nonisolated` functions that don’t require the actor’s isolation. Actors are part of the Swift language and integrate with the concurrency system; they don’t rely on locks but use compile‑time guarantees. When passing values across actor boundaries, they must be `Sendable` – types that are safe to share. After this subtopic, you’ll be able to design thread‑safe components using actors, eliminating entire classes of concurrency bugs.",
                            "resources": [{ "title": "Actors", "url": "https://www.hackingwithswift.com/quick-start/concurrency/what-is-an-actor-and-why-does-swift-have-them", "type": "article" }]
                        },
                        {
                            "title": "Using MainActor",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["MainActor Attribute", "Scheduling Work on Main Thread", "UI Safety"],
                            "whatToSearch": "swift mainactor tutorial",
                            "description": "`MainActor` is a global actor that represents the main thread. It’s crucial for UI updates because SwiftUI and UIKit are not thread‑safe. You can apply `@MainActor` to a class, struct, function, or closure to ensure that code runs on the main thread. SwiftUI views automatically run on the main actor. When you’re performing background work (like network requests) and need to update state that drives UI, you have two options: either mark the calling function with `@MainActor`, or wrap the update in `await MainActor.run { self.state = newValue }`. The latter hops to the main thread. Using `@MainActor` on a view model class ensures all its methods run on the main actor, making it safe to update `@Published` properties directly. However, you should still perform heavy work on background threads – you can mark individual methods as `nonisolated` or use `Task.detached`. After this subtopic, you’ll be able to keep your UI responsive and avoid common threading pitfalls by correctly routing work to the main actor.",
                            "resources": [{ "title": "MainActor", "url": "https://www.avanderlee.com/swift/mainactor-dispatch-main-thread/", "type": "article" }]
                        }
                    ]
                }
            ]
        },
        {
            "section": 6,
            "title": "Animations & Gestures",
            "description": "Creating Interactive Experiences",
            "topics": [
                {
                    "title": "Using Animations",
                    "goals": ["mobile-dev"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Implicit vs Explicit Animations", "Spring Animations for Natural Motion", "Custom Animations with Timing Curves"],
                    "whatToSearch": "swiftui animation withanimation spring tutorial",
                    "preparationIntro": {
                        "intro": ".animation() animates state changes implicitly. withAnimation { } wraps state changes for explicit control. Use spring for natural motion.",
                        "points": [".animation() for implicit.", "withAnimation { } for explicit.", "Spring: .spring(response:dampingFraction:)."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create an implicit animation that responds to state changes",
                            "description": "Start by creating a simple SwiftUI view with a `@State private var isExpanded = false`. Add a `Rectangle()` that changes its frame based on `isExpanded`: `.frame(width: isExpanded ? 200 : 100, height: isExpanded ? 200 : 100)`. Attach a `.animation(.default, value: isExpanded)` modifier to the rectangle. Add a `Button` that toggles `isExpanded`. Run the app and tap the button – you’ll see the rectangle smoothly grows and shrinks. Try different animation curves: replace `.default` with `.easeInOut(duration: 0.5)` or `.spring(response: 0.5, dampingFraction: 0.6)`. Notice that the animation is tied to the value: only when `isExpanded` changes does the animation trigger. This is called an implicit animation because SwiftUI automatically animates any animatable changes to the view when the specified value changes. A common pitfall is to apply `.animation()` without the `value` parameter; that can cause animations on every state change, even unintended ones, leading to performance issues. After this step, you’ll be able to add simple, responsive animations to any view with minimal code.",
                            "whatToSearch": "swiftui implicit animation example",
                            "resources": [{ "title": "Implicit", "url": "https://www.hackingwithswift.com/quick-start/swiftui/how-to-create-basic-animations" }]
                        },
                        {
                            "title": "Use explicit animations with withAnimation to coordinate multiple view changes",
                            "description": "Now extend the previous example to control animations explicitly. Remove the `.animation()` modifier from the rectangle. Instead, in the button’s action, wrap the state change in `withAnimation(.spring(response: 0.5, dampingFraction: 0.7)) { isExpanded.toggle() }`. This tells SwiftUI to animate any view that depends on `isExpanded`. Add a second property, say `@State private var color: Color = .blue`, and change it inside the same `withAnimation` block. You’ll see both the size and color animate smoothly, even though only one `withAnimation` call was used. Explicit animations are useful when you want to group multiple state changes together, or when you need to trigger animations from asynchronous code (e.g., after a network request). They also give you precise control over the animation curve without attaching modifiers to every view. A frequent mistake is to forget that only state changes inside the closure are animated; changes outside won’t animate. This step will teach you to coordinate complex animations and keep your code clean.",
                            "whatToSearch": "swiftui withanimation explicit tutorial",
                            "resources": [{ "title": "Explicit", "url": "https://www.geeksforgeeks.org/animations-in-swiftui/", "type": "article" }]
                        },
                        {
                            "title": "Implement spring animations and custom transitions",
                            "description": "Dive deeper by creating a custom transition. Build a view with a `@State private var showDetails = false`. In a `VStack`, place a `Text(\"Tap to reveal\")` and, conditionally, a `Text(\"Details\")` with `.transition(.move(edge: .top).combined(with: .opacity))`. Wrap the toggle in `withAnimation(.spring(response: 0.4, dampingFraction: 0.6))`. Experiment with the spring parameters: `response` controls the duration, `dampingFraction` controls bounce (lower = more bounce). You can also create custom animations using `.timingCurve`. For example, `.animation(.timingCurve(0.2, 0.8, 0.4, 1.0, duration: 0.5))`. Try adding a `Button` that triggers a rotation effect using `.rotationEffect` and watch how spring makes the movement feel natural. Also explore `.scaleEffect`, `.offset`, and `.opacity` – all are animatable. Pay attention to the fact that transitions (`.transition`) only work when views are added to or removed from the hierarchy, which is perfect for showing/hiding content. After this step, you’ll be able to craft delightful, physics‑based animations that enhance user experience.",
                            "whatToSearch": "swiftui spring animation custom transition",
                            "resources": [{ "title": "Spring", "url": "https://www.hackingwithswift.com/quick-start/swiftui/how-to-create-spring-animations", "type": "article" }]
                        }
                    ],
                    "resources": [{ "title": "Animations", "url": "https://developer.apple.com/documentation/swiftui/animation", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Creating Implicit Animations",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Implicit Animation Modifier", "Value‑Triggered Animations", "Performance Considerations"],
                            "whatToSearch": "swiftui implicit animation best practices",
                            "description": "Implicit animations are the simplest way to add motion in SwiftUI. You attach an `.animation(_:value:)` modifier to a view, specifying an animation and a value to watch. When that value changes, SwiftUI automatically animates any animatable changes to the view. For example, if a `Circle()` changes its scale factor based on a `@State` boolean, adding `.animation(.spring, value: isScaled)` will cause the scaling to animate with a spring effect. The animation is implicit because you don’t need to wrap state changes in any special block – SwiftUI observes the value and triggers the animation automatically. This is perfect for simple, isolated animations like a button growing when tapped. However, you must always provide the `value` parameter to avoid animating every state change (which can degrade performance). Also, note that implicit animations only affect the view they are attached to; child views won’t inherit the animation unless they also have an `.animation` modifier. A common mistake is to apply an implicit animation to a container and expect all children to animate – they won’t unless each child explicitly listens to the same value. After this subtopic, you’ll be able to add smooth, low‑effort animations to your UI components and understand when they are appropriate.",
                            "resources": [{ "title": "Implicit", "url": "https://www.hackingwithswift.com/quick-start/swiftui/how-to-create-basic-animations", "type": "article" }]
                        },
                        {
                            "title": "Creating Explicit Animations",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["withAnimation Closure", "Grouped Animations", "Asynchronous Triggers"],
                            "whatToSearch": "swiftui withanimation tutorial",
                            "description": "Explicit animations give you fine‑grained control over when and how animations occur. You wrap state changes inside `withAnimation(_:) { ... }`. Any view that depends on the changed state will animate, regardless of where the `.animation` modifier is placed. This is ideal for coordinating multiple changes – for example, toggling two booleans at once and having them both animate. The closure can be called from anywhere: button actions, network completion handlers, or even from within a `Task`. You can also specify a custom animation inside `withAnimation`, such as `withAnimation(.easeInOut(duration: 0.5))`. If you omit the animation parameter, the default (`.default`) is used. Explicit animations are also the only way to animate changes that happen outside the main view’s body (e.g., from a view model). A common pitfall is to put the `withAnimation` inside the state change’s `didSet` observer, which can lead to infinite loops if not careful. Instead, always wrap the state assignment itself. After this subtopic, you’ll be able to orchestrate complex animations that involve multiple interdependent state changes and trigger them from any part of your app.",
                            "resources": [{ "title": "Explicit", "url": "https://www.geeksforgeeks.org/animations-in-swiftui/", "type": "article" }]
                        },
                        {
                            "title": "Using Spring and Custom Animations",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Spring Animation Parameters", "Timing Curves", "Transitions and Transitions Modifiers"],
                            "whatToSearch": "swiftui spring animation curve tutorial",
                            "description": "Spring animations mimic the physical world, making interactions feel natural and responsive. In SwiftUI, you create a spring with `.spring(response: 0.5, dampingFraction: 0.7, blendDuration: 0)`. `response` controls the duration of the oscillation, `dampingFraction` determines how quickly it settles (lower = more bounce). You can also use `.interpolatingSpring(mass:stiffness:damping:initialVelocity:)` for full physics control. Spring animations are ideal for animations that should feel lively, like a view expanding when dragged. Beyond springs, you can create custom timing curves with `.timingCurve(_:_:_:_:duration:)`, which maps to a cubic Bézier curve. For adding and removing views, use `.transition()`. Common transitions are `.opacity`, `.scale`, `.move(edge:)`, and `.slide`. You can combine them with `.combined(with:)` to create multi‑effect transitions, e.g., `.transition(.opacity.combined(with: .scale))`. To make transitions interactive, pair them with gestures and explicit animations. A best practice is to keep animations subtle and consistent; over‑animating can distract the user. After this subtopic, you’ll be able to craft physics‑based motions and custom transitions that elevate the user experience.",
                            "resources": [{ "title": "Spring", "url": "https://www.hackingwithswift.com/quick-start/swiftui/how-to-create-spring-animations", "type": "article" }]
                        }
                    ]
                },
                {
                    "title": "Handling Gestures",
                    "goals": ["mobile-dev"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Tap, Long Press, and Drag Gestures", "Combining Gestures with Sequence and Simultaneous", "Gesture Modifiers and Precedence"],
                    "whatToSearch": "swiftui gesture handling tutorial",
                    "preparationIntro": {
                        "intro": "TapGesture, DragGesture, LongPressGesture detect user input. Add with .gesture() or .onTapGesture(). Combine with gesture() for sequences.",
                        "points": ["TapGesture, LongPressGesture, DragGesture.", ".gesture() or .onTapGesture().", "Combine with simultaneousGesture or gesture()."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Add tap and long press gestures to detect user interaction",
                            "description": "Create a SwiftUI view with a `Circle()` that changes color when tapped. Use the `.onTapGesture` modifier: `.onTapGesture { color = .red }`. This is the simplest way to handle taps. For more control, use `TapGesture` with `.gesture()`: `TapGesture().onEnded { color = .green }.gesture(tapGesture)`. Now add a `LongPressGesture`. Define `@State private var isPressed = false`. Add `.gesture(LongPressGesture(minimumDuration: 1.0).onEnded { _ in isPressed = true })`. Combine this with a visual effect, like scaling down the circle when pressed. You can also chain gestures: use `.updating` to track progress. A common use case is a button that triggers an action on long press, like deleting an item. This step will give you hands‑on experience with the most common gesture recognisers.",
                            "whatToSearch": "swiftui ontapgesture longpressgesture example",
                            "resources": [{ "title": "Gestures", "url": "https://www.hackingwithswift.com/quick-start/swiftui/how-to-detect-and-respond-to-tap-gestures" }]
                        },
                        {
                            "title": "Implement a draggable view with DragGesture and track translation",
                            "description": "Build a view that follows the user’s finger as they drag. Create a `Circle()` and add a `@State private var offset = CGSize.zero`. Attach a `DragGesture()` with `.onChanged { value in offset = value.translation }` and `.onEnded { _ in offset = .zero }`. Use `.offset(offset)` to move the circle. Run the app and drag the circle – it follows, then snaps back when you release. To make it stick, remove the reset in `.onEnded`. You can also use the gesture’s `value.location` for absolute positioning. Combine with `@GestureState` to track the gesture’s state more easily, and use `.updating` to change a property during the gesture. For example, you could add a `scaleEffect` that grows as the drag distance increases. A common pitfall is to forget that `DragGesture` emits values continuously; use throttling or animation judiciously to avoid performance issues. After this step, you’ll be able to build draggable cards, swipe‑to‑dismiss, and custom sliders.",
                            "whatToSearch": "swiftui draggesture tutorial",
                            "resources": [{ "title": "Combining", "url": "https://www.geeksforgeeks.org/gestures-in-swiftui/", "type": "article" }]
                        },
                        {
                            "title": "Combine gestures using SequenceGesture and SimultaneousGesture",
                            "description": "Now create a gesture that requires a tap followed by a drag. Define a `TapGesture` and a `DragGesture`. Use `SequenceGesture(tap, drag)` and attach it with `.gesture(sequence)`. In the closure, you’ll receive a value that indicates which part of the sequence succeeded. Alternatively, use `SimultaneousGesture` to recognise both gestures at once – for example, a pinch and a rotation simultaneously. Try implementing a view that responds to both `MagnificationGesture` (pinch) and `RotationGesture` (rotate) simultaneously. Store separate `@State` for scale and angle, and combine them with `.simultaneousGesture`. Use `.highPriorityGesture` when you want one gesture to take precedence over another. For example, a scroll view may conflict with a drag gesture; by using `highPriorityGesture`, you can ensure your custom gesture overrides the default. This step teaches you how to build complex interactions that combine multiple gestures.",
                            "whatToSearch": "swiftui sequencegesture simultaneousgesture example",
                            "resources": [{ "title": "Combining", "url": "https://www.geeksforgeeks.org/gestures-in-swiftui/", "type": "article" }]
                        }
                    ],
                    "resources": [{ "title": "Gestures", "url": "https://developer.apple.com/documentation/swiftui/gestures", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Using Tap, Drag, and Long Press",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["TapGesture and onTapGesture", "LongPressGesture minimumDuration", "DragGesture with translation and location"],
                            "whatToSearch": "swiftui tap drag longpress gesture tutorial",
                            "description": "SwiftUI provides several built‑in gesture recognisers that you can attach to any view. `TapGesture` detects a single tap; you can use `.onTapGesture` for simple cases, or `TapGesture(count:)` for double‑taps. `LongPressGesture` triggers after a minimum duration; you can combine it with `.updating` to provide visual feedback during the press. `DragGesture` is the most versatile: it gives you `.translation` (how far the finger moved from the start), `.location` (absolute coordinates), and `.velocity`. You can attach gestures using the `.gesture` modifier, which takes a gesture configuration. For drag gestures, you typically use `.onChanged` to update a `@State` variable that drives the view’s position, and `.onEnded` to finalise. A common pattern is to use `@GestureState` to automatically reset the state when the gesture ends. Gestures can also be added with `.simultaneousGesture` to allow multiple recognisers to fire concurrently. A best practice is to keep gesture logic in the view or a dedicated gesture handler to maintain readability. After this subtopic, you’ll be able to implement all standard touch interactions and customise them to your needs.",
                            "resources": [{ "title": "Gestures", "url": "https://www.hackingwithswift.com/quick-start/swiftui/how-to-detect-and-respond-to-tap-gestures", "type": "article" }]
                        },
                        {
                            "title": "Combining Gestures",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["SequenceGesture", "SimultaneousGesture", "ExclusiveGesture", "HighPriorityGesture"],
                            "whatToSearch": "swiftui gesture composition examples",
                            "description": "Complex interactions often require multiple gestures to work together. SwiftUI offers several gesture composition types. `SequenceGesture` runs gestures in order: the first must succeed before the second begins. For instance, a tap to select an item, then a drag to move it. `SimultaneousGesture` allows both gestures to be recognised at the same time – useful for pinch‑and‑rotate. `ExclusiveGesture` picks only one of the two gestures to succeed (e.g., a single tap vs double tap). You can nest these compositions arbitrarily. To attach a composed gesture, pass it to `.gesture()`. When you have conflicting gestures (like a custom drag inside a `ScrollView`), use `.highPriorityGesture` to make your gesture take precedence, or `.simultaneousGesture` to allow both to coexist. A classic example is adding a drag gesture to a view inside a `List`: by using `.highPriorityGesture`, you ensure your custom drag works without interfering with the list’s scroll. After this subtopic, you’ll be able to create sophisticated multi‑gesture interactions like map pinch‑to‑zoom, drag‑and‑drop, and custom sliders.",
                            "resources": [{ "title": "Combining", "url": "https://www.geeksforgeeks.org/gestures-in-swiftui/", "type": "article" }]
                        }
                    ]
                }
            ]
        },
        {
            "section": 7,
            "title": "Data Persistence",
            "description": "Saving and Managing Data",
            "topics": [
                {
                    "title": "Using UserDefaults",
                    "goals": ["mobile-dev"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Storing Preferences with UserDefaults", "Using @AppStorage for Auto‑Saving", "Encoding Codable Types"],
                    "whatToSearch": "swiftui userdefaults appstorage tutorial",
                    "preparationIntro": {
                        "intro": "UserDefaults stores key-value data (settings, preferences). @AppStorage is the SwiftUI property wrapper—binds a view to a UserDefaults key.",
                        "points": ["UserDefaults for settings.", "@AppStorage binds view to key.", "Use for small data, not large datasets."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Persist simple user preferences with @AppStorage",
                            "description": "Create a new SwiftUI view that represents a settings screen. Add three `@AppStorage` properties: `@AppStorage(\"username\") var username = \"\"`, `@AppStorage(\"notificationsEnabled\") var notificationsEnabled = true`, and `@AppStorage(\"launchCount\") var launchCount = 0`. In the view’s `onAppear`, increment `launchCount` by one. Display a `TextField` bound to `$username` and a `Toggle` bound to `$notificationsEnabled` inside a `Form`. Run the app, change the values, then force‑quit and relaunch – you’ll see that the values persist. This demonstrates how `@AppStorage` automatically synchronises with `UserDefaults.standard` and updates the UI when the stored value changes. Experiment by changing the same key from another view or from a background task; the view will update automatically. A key insight: `@AppStorage` works only with property list types (Bool, Int, Double, String, URL, Data). For custom types, you need to encode them to `Data` and store manually. This step gives you a quick and robust way to persist user preferences.",
                            "whatToSearch": "swiftui appstorage tutorial",
                            "resources": [{ "title": "UserDefaults", "url": "https://www.hackingwithswift.com/quick-start/swiftui/how-to-use-appstorage-to-read-and-write-userdefaults" }]
                        },
                        {
                            "title": "Store and retrieve Codable structs using UserDefaults",
                            "description": "Define a `struct Settings: Codable` with properties like `themeColor: String`, `sortOrder: Int`. In your view, add `@State private var settings = Settings(themeColor: \"blue\", sortOrder: 0)`. When the user changes any setting, call a function `saveSettings()` that encodes `settings` to `Data` using `JSONEncoder()` and stores it with `UserDefaults.standard.set(encodedData, forKey: \"settings\")`. In `onAppear`, try to load the data: if let data = UserDefaults.standard.data(forKey: \"settings\"), let loaded = try? JSONDecoder().decode(Settings.self, from: data) { settings = loaded }`. Test by changing settings, restarting the app, and verifying they persist. This pattern is useful for saving more complex data that isn’t covered by the simple `@AppStorage` types. However, be aware that `UserDefaults` is not meant for large amounts of data – it’s best for small configuration objects. For performance, consider using `@AppStorage` with `Data` if you need automatic UI updates, or use a dedicated persistence layer like Core Data for larger datasets. After this step, you’ll be able to persist any `Codable` type in `UserDefaults` and load it back.",
                            "whatToSearch": "userdefaults codable swiftui example",
                            "resources": [{ "title": "@AppStorage", "url": "https://www.geeksforgeeks.org/appstorage-in-swiftui/", "type": "article" }]
                        }
                    ],
                    "resources": [{ "title": "UserDefaults", "url": "https://developer.apple.com/documentation/foundation/userdefaults", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Storing Simple Data",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["UserDefaults Basics", "Property List Types", "Synchronous Persistence"],
                            "whatToSearch": "userdefaults vs appstorage swiftui",
                            "description": "`UserDefaults` is a lightweight key‑value store designed for small amounts of data like user preferences, settings, and app state flags. It stores property list types: `Bool`, `Int`, `Double`, `String`, `URL`, `Date`, `Data`, and arrays/dictionaries thereof. Each value is accessed via a string key. The storage is synchronous and persists between app launches. In SwiftUI, the `@AppStorage` property wrapper provides a convenient way to bind a view to a `UserDefaults` key – the view updates automatically when the stored value changes. However, `UserDefaults` is not suitable for large datasets (like a list of thousands of items) or sensitive data (like passwords). For the latter, use the Keychain. A common pitfall is to store large blobs of data in `UserDefaults`, which can slow down your app because the entire plist is read into memory on launch. Also, avoid storing complex objects directly; instead, encode them to `Data` using `Codable` and store that. After this subtopic, you’ll know when to use `UserDefaults` and how to store simple data safely and efficiently.",
                            "resources": [{ "title": "UserDefaults", "url": "https://www.hackingwithswift.com/quick-start/swiftui/how-to-use-appstorage-to-read-and-write-userdefaults", "type": "article" }]
                        },
                        {
                            "title": "Using @AppStorage",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["@AppStorage Property Wrapper", "Two‑Way Binding", "Automatic View Updates"],
                            "whatToSearch": "swiftui appstorage property wrapper",
                            "description": "`@AppStorage` is a SwiftUI property wrapper that reads and writes a value from `UserDefaults`. When you declare `@AppStorage(\"username\") var username = \"Guest\"`, the wrapper automatically retrieves the value from `UserDefaults` on initialisation and stores any changes back. Moreover, because it’s a `@State`-like wrapper, SwiftUI invalidates the view whenever the stored value changes – even if the change originates from another view or a background process. This makes it ideal for settings screens, where a toggle in one view can update a label in another. You can also provide a default value that is used if the key hasn’t been set. `@AppStorage` works with all property list types, and you can also use it with `Data` to store `Codable` structs, though you’ll need to handle encoding/decoding manually. A common mistake is to use `@AppStorage` for large amounts of data, causing performance issues; keep it for small preferences. Also note that `@AppStorage` does not support `@Published` or Combine publishers directly – if you need more complex reactive flows, consider using `UserDefaults` with Combine’s `UserDefaults.publisher`. After this subtopic, you’ll be able to integrate persistent settings into your SwiftUI app with minimal code.",
                            "resources": [{ "title": "@AppStorage", "url": "https://www.geeksforgeeks.org/appstorage-in-swiftui/", "type": "article" }]
                        }
                    ]
                },
                {
                    "title": "Using Core Data",
                    "goals": ["mobile-dev"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Setting Up Core Data Stack", "Fetching with @FetchRequest", "Modern SwiftData Alternative"],
                    "whatToSearch": "swiftui core data tutorial",
                    "preparationIntro": {
                        "intro": "Core Data is Apple's persistence framework. Use NSPersistentContainer and inject into the environment. @FetchRequest queries and observes Core Data in SwiftUI.",
                        "points": ["NSPersistentContainer for stack.", "@FetchRequest for queries in views.", "ModelContainer for SwiftData (iOS 17+)."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Set up Core Data in a SwiftUI app and inject the managed object context",
                            "description": "Start by creating a new SwiftUI project and checking the “Use Core Data” option – Xcode will generate a `PersistenceController` with an `NSPersistentContainer` and inject the context into the environment. If you already have a project, add a Core Data model file (`.xcdatamodeld`), define an entity (e.g., `Task` with attributes like `title: String`, `completed: Bool`). In your app’s root view, create a `PersistenceController.shared` and attach it using `.environment(\\.managedObjectContext, persistenceController.container.viewContext)`. Then in a child view, fetch the context with `@Environment(\\.managedObjectContext) var viewContext`. Write a function to insert a new task: `let newTask = Task(context: viewContext); newTask.title = \"Sample\"; try? viewContext.save()`. Run the app, create a few tasks, and verify they persist across launches. This step shows how to set up the Core Data stack and inject the context so all views can interact with it.",
                            "whatToSearch": "swiftui core data setup example",
                            "resources": [{ "title": "Core Data SwiftUI", "url": "https://www.hackingwithswift.com/quick-start/swiftui/introduction-to-using-core-data-with-swiftui" }]
                        },
                        {
                            "title": "Query and display Core Data entities using @FetchRequest",
                            "description": "In a view that needs to display a list of tasks, add `@FetchRequest(sortDescriptors: [SortDescriptor(\\.title)]) var tasks: FetchedResults<Task>`. Use this in a `List` like any other collection: `List(tasks, id: \\.self) { task in Text(task.title ?? \"\") }`. Add a button that toggles the `completed` property of a task, and observe that the list updates automatically because `@FetchRequest` monitors the managed object context. To add dynamic filtering, you can create a `@FetchRequest` with a predicate: `@FetchRequest(sortDescriptors: ..., predicate: NSPredicate(format: \"completed == %@\", NSNumber(value: showCompleted)))`. However, predicates cannot change dynamically after initialisation; for dynamic filtering, use `@State` and pass the predicate to the fetch request in an `init`. A common pitfall is to forget to call `viewContext.save()` after modifying entities; changes will be in memory but won’t persist until saved. After this step, you’ll be able to display, add, and update Core Data entities with SwiftUI, leveraging automatic UI updates.",
                            "whatToSearch": "swiftui fetchrequest tutorial",
                            "resources": [{ "title": "@FetchRequest", "url": "https://www.geeksforgeeks.org/core-data-in-swiftui/", "type": "article" }]
                        },
                        {
                            "title": "Explore SwiftData as the modern alternative to Core Data",
                            "description": "If your app targets iOS 17+, you can use SwiftData, a modern persistence framework that integrates seamlessly with SwiftUI. Create a model by marking a class with `@Model`: `@Model class Task { var title: String; var completed: Bool }`. In your app’s main struct, add `.modelContainer(for: Task.self)` to the root view. In a child view, use `@Query` to fetch tasks: `@Query(sort: \\.title) var tasks: [Task]`. The `@Query` property wrapper automatically updates the view when data changes. To insert, use the model context from the environment: `@Environment(\\.modelContext) var modelContext` and call `modelContext.insert(Task(title: \"New\", completed: false))`. SwiftData eliminates the need for `NSPersistentContainer`, `NSManagedObject`, and the manual context injection setup – it’s much simpler and Swift‑native. However, it only works on iOS 17, macOS 14, and later. For new projects with a minimum deployment of iOS 17, SwiftData is the recommended choice. After this subtopic, you’ll be able to decide whether to use Core Data or SwiftData based on your deployment target and implement persistence in a modern way.",
                            "whatToSearch": "swiftdata tutorial swiftui",
                            "resources": [{ "title": "SwiftData", "url": "https://developer.apple.com/xcode/swiftdata/", "type": "documentation" }]
                        }
                    ],
                    "resources": [{ "title": "Core Data", "url": "https://developer.apple.com/documentation/coredata", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Integrating Core Data with SwiftUI",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["NSPersistentContainer", "Managed Object Context", "Environment Injection"],
                            "whatToSearch": "core data swiftui integration best practices",
                            "description": "Core Data is Apple’s mature object graph and persistence framework. In SwiftUI, you integrate it by creating an `NSPersistentContainer` that loads your data model, then injecting its `viewContext` into the SwiftUI environment using `.environment(\\.managedObjectContext, context)`. This context becomes available to all descendant views via `@Environment(\\.managedObjectContext)`. For reading data, you use `@FetchRequest` which observes the context and updates the view when the data changes. For writing, you call `context.save()` after inserting, updating, or deleting managed objects. To avoid blocking the main thread, use `performBackgroundTask` for heavy operations like importing large datasets. A common mistake is to create multiple `NSPersistentContainer` instances – you should have a single container shared across the app. Also, ensure you save the context at appropriate times (e.g., after a batch of changes) to persist data. Core Data supports relationships, undo, and migrations, making it suitable for complex data models. After this subtopic, you’ll be able to integrate Core Data into any SwiftUI app and manage its lifecycle correctly.",
                            "resources": [{ "title": "Core Data SwiftUI", "url": "https://www.hackingwithswift.com/quick-start/swiftui/introduction-to-using-core-data-with-swiftui", "type": "article" }]
                        },
                        {
                            "title": "Using @FetchRequest",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["FetchRequest Property Wrapper", "Sort Descriptors", "Predicates"],
                            "whatToSearch": "swiftui fetchrequest predicate dynamic",
                            "description": "`@FetchRequest` is a property wrapper that creates a `FetchedResults` collection from a Core Data entity. You initialise it with sort descriptors, a predicate, and optional animation. The results are automatically updated when the underlying data changes, and the view invalidates accordingly. For example, `@FetchRequest(sortDescriptors: [SortDescriptor(\\.date, order: .reverse)], predicate: NSPredicate(format: \"completed == %@\", NSNumber(value: false))) var incompleteTasks: FetchedResults<Task>`. The predicate can be static, but if you need dynamic filtering (like a search text), you must re‑create the fetch request inside an `init`. A common pattern is to declare a `@State` for the search text and then use a computed `FetchRequest` or the `FetchRequest` initialiser inside the `body`. However, that can lead to performance issues; a better approach is to use `@SectionedFetchRequest` for sectioned lists. After this subtopic, you’ll be able to fetch, sort, filter, and display Core Data entities efficiently.",
                            "resources": [{ "title": "@FetchRequest", "url": "https://www.geeksforgeeks.org/core-data-in-swiftui/", "type": "article" }]
                        },
                        {
                            "title": "Using SwiftData (iOS 17+)",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["@Model Macro", "ModelContainer and ModelContext", "@Query Property Wrapper"],
                            "whatToSearch": "swiftdata ios 17 tutorial",
                            "description": "SwiftData is Apple’s new persistence framework introduced in iOS 17, built on top of Swift and Core Data but with a much simpler API. You define models by annotating a class with `@Model` – the macro automatically adds persistence capabilities. For example: `@Model class Note { var title: String; var content: String }`. In your app’s entry point, use `.modelContainer(for: Note.self)` to set up the container. In views, use `@Query` to fetch data: `@Query(sort: \\.title) var notes: [Note]`. The `@Query` property wrapper automatically updates the view when data changes. To insert, get the context via `@Environment(\\.modelContext) var modelContext` and call `modelContext.insert(newNote)`. SwiftData also supports relationships, migrations, and background operations, but with less boilerplate. A key advantage is that it’s fully Swift‑native and integrates seamlessly with SwiftUI, eliminating the need for `NSManagedObject` subclasses and fetch request boilerplate. However, it’s only available on iOS 17, macOS 14, watchOS 10, and tvOS 17. For apps targeting these versions, SwiftData is the preferred choice. After this subtopic, you’ll be able to build persistent apps using the latest and most concise Apple framework.",
                            "resources": [{ "title": "SwiftData", "url": "https://developer.apple.com/xcode/swiftdata/", "type": "documentation" }]
                        }
                    ]
                }
            ]
        },

        // =========================================================================
        // PHASE 3: ADVANCED SWIFTUI (Weeks 8-10)
        // =========================================================================
        {
            "section": 8,
            "title": "Custom Views & Modifiers",
            "description": "Building Reusable Components",
            "topics": [
                {
                    "title": "Creating Custom Views",
                    "goals": ["mobile-dev"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Extracting Subviews for Reusability", "Creating ViewModifiers for Styling", "Using @ViewBuilder for Flexible Composition"],
                    "whatToSearch": "swiftui custom view viewmodifier tutorial",
                    "preparationIntro": {
                        "intro": "Extract complex views into smaller structs. Create ViewModifier for reusable styling. Use @ViewBuilder for flexible composition.",
                        "points": ["Extract subviews to reduce complexity.", "ViewModifier for reusable modifiers.", "Prefer composition over huge views."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Extract a reusable subview to simplify a complex layout",
                            "description": "Start with a view that displays a user profile: an `HStack` containing an `Image` (avatar), a `VStack` with name and email, and a `Button`. The body may be long and difficult to read. Select the code for the avatar (the `Image` and its modifiers) and extract it to a new struct `AvatarView` that conforms to `View`. Pass the image URL or system name as a parameter. Next, extract the name and email into a `UserInfoView`. Then extract the entire row into a `ProfileRow` that composes `AvatarView`, `UserInfoView`, and a `Button`. Notice how the main view now becomes a clean list of `ProfileRow` instances, making it easier to test, preview, and reuse. Also create a preview for each extracted subview to verify they render correctly in isolation. This step will teach you to refactor SwiftUI code for better organisation and reuse, following the principle of composition over monolithic views.",
                            "whatToSearch": "swiftui extract subview refactor tutorial",
                            "resources": [{ "title": "Subviews", "url": "https://www.hackingwithswift.com/quick-start/swiftui/how-to-create-custom-modifiers" }]
                        },
                        {
                            "title": "Create a reusable ViewModifier for consistent styling",
                            "description": "Suppose you have multiple buttons that should all share the same appearance: blue background, white text, rounded corners, and a consistent padding. Instead of repeating the modifiers, create a custom `ViewModifier` called `PrimaryButtonStyle`. Define a struct `struct PrimaryButton: ViewModifier { func body(content: Content) -> some View { content .padding() .background(Color.blue) .foregroundColor(.white) .cornerRadius(10) } }`. Then create an extension on `View`: `extension View { func primaryButtonStyle() -> some View { modifier(PrimaryButton()) } }`. Now you can apply `.primaryButtonStyle()` to any view (usually a `Button`) and get the same style. Extend this by making the modifier configurable: add a parameter for background color or corner radius. This keeps your code DRY and makes global style changes easy. After this step, you’ll be able to build a library of reusable styling components that can be applied consistently across your app.",
                            "whatToSearch": "swiftui custom viewmodifier tutorial",
                            "resources": [{ "title": "Modifiers", "url": "https://www.geeksforgeeks.org/custom-view-modifiers-in-swiftui/", "type": "article" }]
                        }
                    ],
                    "resources": [{ "title": "Custom Views", "url": "https://developer.apple.com/documentation/swiftui/view", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Extracting Subviews",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Refactoring Views", "Composition over Inheritance", "Improved Preview Performance"],
                            "whatToSearch": "swiftui extracting subviews best practices",
                            "description": "Extracting subviews is the primary way to manage complexity in SwiftUI. When a view’s `body` grows beyond a few lines, you can select a portion and use Xcode’s “Extract Subview” refactoring to create a new struct conforming to `View`. This new view takes as parameters any data it needs from the original context. Extracting improves readability, makes each piece independently testable with previews, and promotes reuse. For example, a `ProductRow` can be extracted from a product list, and then reused in search results or favourites screens. When the subview itself needs to return multiple child views, you can use `@ViewBuilder` to allow flexible content. A common mistake is to extract too early (premature optimisation) or too late (when the view is already a tangled mess). Strike a balance: extract when you notice duplication or when a section of the view can stand alone. After this subtopic, you’ll be able to organise your SwiftUI code into small, focused components that are easier to maintain and test.",
                            "resources": [{ "title": "Subviews", "url": "https://www.hackingwithswift.com/quick-start/swiftui/how-to-create-custom-modifiers", "type": "article" }]
                        },
                        {
                            "title": "Creating View Modifiers",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Custom Modifier Protocol", "Reusable Styling", "Parameterised Modifiers"],
                            "whatToSearch": "swiftui custom viewmodifier example",
                            "description": "`ViewModifier` is a protocol that lets you encapsulate a set of transformations into a reusable component. You define a struct conforming to `ViewModifier` and implement `func body(content: Content) -> some View`. Inside, you apply modifiers to `content`. Then you create an extension on `View` that returns `modifier(YourModifier())`, giving you a custom dot‑syntax method. This is perfect for styles that repeat across your app: card styles, shadow styles, or typography. Modifiers can also take parameters, like a corner radius or a color, making them flexible. For example, a `RoundedCorner` modifier can apply a corner radius to only specific corners. A common pitfall is to create a modifier that adds too much logic – keep modifiers focused on styling. If you need to pass environment‑dependent values, use `@Environment` inside the modifier. After this subtopic, you’ll be able to build a design system where consistent styling is enforced through reusable modifiers.",
                            "resources": [{ "title": "Modifiers", "url": "https://www.geeksforgeeks.org/custom-view-modifiers-in-swiftui/", "type": "article" }]
                        }
                    ]
                },
                {
                    "title": "Using Shapes and Paths",
                    "goals": ["mobile-dev"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Drawing with Canvas and Path", "Custom Layouts with Layout Protocol", "Child‑to‑Parent Communication with PreferenceKey"],
                    "whatToSearch": "swiftui canvas path layout tutorial",
                    "preparationIntro": {
                        "intro": "Shape protocol for custom shapes. Canvas for low-level drawing. Layout protocol (iOS 16+) for custom layouts. PreferenceKey passes data up the hierarchy.",
                        "points": ["Shape, Path, Canvas for graphics.", "Layout for custom container layouts.", "PreferenceKey for child-to-parent data."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Draw a custom shape using Path and Shape",
                            "description": "Create a new `HeartShape` struct conforming to `Shape`. In its `path(in rect: CGRect)` method, use `Path` to draw a heart using curves. You can start with a simple shape like a star: define points and use `addLines`. Then use this shape as a `fill` or `stroke` on any view: `HeartShape().fill(Color.red).frame(width: 100, height: 100)`. To animate, add a `trim` modifier. This exercise teaches you how to create vector‑based custom shapes that scale and animate seamlessly. Next, experiment with `Canvas` for more complex drawing. Build a `Canvas` view that draws a grid or a simple chart: `Canvas { context, size in context.fill(Path(ellipseIn: CGRect(origin: .zero, size: size)), with: .color(.blue)) }`. Canvas is more efficient than composing many individual views for complex graphics. After this step, you’ll be able to create any custom visual element, from icons to data visualisations.",
                            "whatToSearch": "swiftui shape path canvas tutorial",
                            "resources": [{ "title": "Canvas", "url": "https://www.geeksforgeeks.org/canvas-in-swiftui/", "type": "article" }]
                        },
                        {
                            "title": "Build a custom layout container using the Layout protocol",
                            "description": "Create a `RadialLayout` that arranges its subviews in a circle. Conform to `Layout` and implement `sizeThatFits` to calculate the container size based on the subviews’ sizes and the proposed size. Then implement `placeSubviews` to position each subview at an angle. Use the `GeometryReader` inside the layout to access the container bounds. Test it by placing a few `Text` views inside `RadialLayout`. Add parameters like `radius` and `startAngle`. Also explore the `LayoutValueKey` to read custom values from subviews (e.g., a priority). A common challenge is to ensure the layout adapts to different screen sizes and orientations. The `Layout` protocol gives you complete control, and the system handles invalidations automatically when subviews change. After this step, you’ll be able to create custom containers like cascading menus, tags clouds, or any non‑standard arrangement.",
                            "whatToSearch": "swiftui custom layout protocol tutorial",
                            "resources": [{ "title": "Layout Protocol", "url": "https://www.hackingwithswift.com/swiftui/custom-layouts-with-layout-protocol", "type": "article" }]
                        },
                        {
                            "title": "Use PreferenceKey to pass geometry information from child to parent",
                            "description": "Build a view that needs to know the frame of a child view. Define a `PreferenceKey` struct with a value type (e.g., `CGRect`). In the child view, use the `.background` modifier with a `GeometryReader` to read its frame, and then use `.preference(key: FramePreferenceKey.self, value: frame)`. In the parent, use `.onPreferenceChange(FramePreferenceKey.self) { value in ... }` to capture the frame and update a `@State`. For example, you could create a tooltip that appears next to a button by capturing the button’s frame and positioning the tooltip accordingly. This pattern is essential for custom toolbars, overlays, or any layout that requires child dimensions. A common mistake is to use `GeometryReader` excessively, which can cause performance issues; use it sparingly and only when needed. After this subtopic, you’ll be able to build components that communicate geometric information up the view hierarchy for precise positioning.",
                            "whatToSearch": "swiftui preferencekey example",
                            "resources": [{ "title": "PreferenceKeys", "url": "https://swiftwithmajid.com/2020/01/15/the-magic-of-view-preferences-in-swiftui/", "type": "article" }]
                        }
                    ],
                    "resources": [{ "title": "Shapes", "url": "https://developer.apple.com/documentation/swiftui/shape", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Using Canvas for Drawing",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Canvas View", "Immediate Mode Drawing", "Performance Optimisation"],
                            "whatToSearch": "swiftui canvas drawing tutorial",
                            "description": "`Canvas` is a SwiftUI view that provides an immediate‑mode drawing surface using a 2D graphics context. Unlike composing many small views, `Canvas` is highly efficient for complex or frequently‑changing graphics because it avoids the overhead of view updates. You use it by providing a closure that receives a `GraphicsContext` and the size of the canvas. Within the closure, you can draw `Path`, `Text`, `Image`, and use transforms, fills, strokes, and gradients. For example, you can draw a line chart by iterating over data points and drawing lines between them. Because `Canvas` is declarative in usage but imperative in drawing, it’s ideal for visualisations, games, or custom UI elements that require fine‑grained control. A key advantage is that you can animate the drawing by updating state that affects the drawing logic, and SwiftUI will redraw the canvas efficiently. However, for simple shapes that need to be interactive (like buttons), it’s better to use `Shape` and `Button` for built‑in hit testing. After this subtopic, you’ll be able to create performant custom graphics without resorting to UIKit.",
                            "resources": [{ "title": "Canvas", "url": "https://www.geeksforgeeks.org/canvas-in-swiftui/", "type": "article" }]
                        },
                        {
                            "title": "Using PreferenceKeys",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["View Preferences", "Child‑to‑Parent Communication", "Geometry Coordination"],
                            "whatToSearch": "swiftui preferencekey geometry tutorial",
                            "description": "PreferenceKeys enable a child view to pass data up to its ancestors. This is essential for scenarios where a parent needs to know something about a child’s layout or state, such as the child’s frame, scroll offset, or a selected item. You define a type conforming to `PreferenceKey`, which specifies a default value and a `reduce` function to combine multiple values. Then a child uses `.preference(key: YourKey.self, value: yourValue)`. A parent (or any ancestor) reads the value with `.onPreferenceChange(YourKey.self) { value in ... }`. Common use cases include: creating a custom navigation bar that adapts to the scroll position, building a parallax effect based on child scroll offset, or aligning a popover to a button. A typical implementation uses `GeometryReader` inside a child’s `.background` to obtain its frame, then sets a preference with that frame. Be mindful that `GeometryReader` can cause performance issues if used too liberally; cache results when possible. After this subtopic, you’ll be able to build components that interact across view hierarchy layers, enabling sophisticated UI patterns.",
                            "resources": [{ "title": "PreferenceKeys", "url": "https://swiftwithmajid.com/2020/01/15/the-magic-of-view-preferences-in-swiftui/", "type": "article" }]
                        },
                        {
                            "title": "Custom Layouts with Layout Protocol",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Custom Container Layouts", "Size That Fits", "Subview Placement"],
                            "whatToSearch": "swiftui layout protocol tutorial",
                            "description": "The `Layout` protocol (iOS 16+) lets you create your own container views with custom arrangement logic. You define a type conforming to `Layout` and implement two required methods: `sizeThatFits(proposal:subviews:cache:)` – which returns the container’s size given a proposed size – and `placeSubviews(in:proposal:subviews:cache:)` – which positions the subviews. You can optionally use a cache for expensive calculations. For example, you could create a `WaterfallLayout` that arranges items in columns of varying heights, or a `MasonryLayout` that places items in a grid. The `Layout` protocol gives you complete control over the placement algorithm while SwiftUI handles invalidation, animations, and accessibility. You can also define custom `LayoutValueKey`s to read values from subviews, like a “flexibility” factor. A common mistake is to attempt to store mutable state inside the layout – instead, keep the layout logic pure and use external state for configuration. After this subtopic, you’ll be able to build any custom container layout that goes beyond the built‑in stacks and grids.",
                            "resources": [{ "title": "Layout Protocol", "url": "https://www.hackingwithswift.com/swiftui/custom-layouts-with-layout-protocol", "type": "article" }]
                        }
                    ]
                }
            ]
        },
        {
            "section": 9,
            "title": "Advanced Patterns",
            "description": "Architecture and Best Practices",
            "topics": [
                {
                    "title": "Using MVVM in SwiftUI",
                    "goals": ["mobile-dev"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Structuring ViewModels with ObservableObject", "Reactive Data Flow with Combine", "Async/Await Integration"],
                    "whatToSearch": "swiftui mvvm viewmodel combine tutorial",
                    "preparationIntro": {
                        "intro": "MVVM separates View (SwiftUI) from ViewModel (logic and state). ViewModel fetches data, transforms it; View displays. Use ObservableObject or @Observable.",
                        "points": ["ViewModel: logic, no View code.", "View: observes ViewModel state.", "Combine or async/await for data flow."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create a ViewModel and bind it to a SwiftUI view",
                            "description": "Start by creating a new class `UserViewModel` that conforms to `ObservableObject`. Add `@Published` properties for the data you want to display, like `var users: [User] = []`, and a `var isLoading = false`. In your SwiftUI view, instantiate the view model with `@StateObject private var viewModel = UserViewModel()`. Inside the view, use `ForEach(viewModel.users)` to list users, and show a `ProgressView` when `viewModel.isLoading` is true. Add a `Button` that calls `viewModel.fetchUsers()`. Now implement the `fetchUsers()` method using `async/await` to fetch data from an API and update the `@Published` properties. Observe that the view automatically updates when the published properties change. This step demonstrates the core MVVM pattern: the view model holds all state and business logic, while the view only displays it and sends user actions to the view model.",
                            "whatToSearch": "swiftui mvvm viewmodel example",
                            "resources": [{ "title": "ViewModel", "url": "https://www.geeksforgeeks.org/mvvm-in-swiftui/" }]
                        },
                        {
                            "title": "Fetch data asynchronously in a ViewModel and handle loading/error states",
                            "description": "Extend the `UserViewModel` to include error handling and loading states. Add a `@Published var errorMessage: String?`. In the `fetchUsers()` method, wrap the network call in a `do/catch` block. Before calling, set `isLoading = true` and `errorMessage = nil`. In the `catch`, set `errorMessage = error.localizedDescription`. Finally, set `isLoading = false`. In the view, show an alert if `errorMessage` is not nil, and a `ProgressView` while loading. To make the network call, use `URLSession` with `async/await`. Ensure that the method is marked `@MainActor` or that you wrap UI updates in `await MainActor.run` because `@Published` properties must be updated on the main thread. This step teaches you to build robust view models that communicate all states to the view, keeping the view clean and the logic testable.",
                            "whatToSearch": "swiftui viewmodel async await error handling",
                            "resources": [{ "title": "Combine", "url": "https://www.hackingwithswift.com/quick-start/swiftui/introduction-to-using-combine-with-swiftui" }]
                        }
                    ],
                    "resources": [{ "title": "MVVM", "url": "https://www.hackingwithswift.com/articles/11/model-view-viewmodel-mvvm-in-ios", "type": "article" }],
                    "subtopics": [
                        {
                            "title": "Creating ViewModels",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Structuring ViewModels for Testability", "Using @Published and ObservableObject", "Separating Logic from UI"],
                            "whatToSearch": "swiftui viewmodel best practices",
                            "description": "A ViewModel in SwiftUI is typically a class that conforms to `ObservableObject` (or uses the `@Observable` macro on iOS 17+). Its purpose is to encapsulate all the state and business logic that drives a view, making the view itself a dumb description of the UI. You mark properties that should trigger view updates with `@Published`. The view then observes the ViewModel using `@StateObject` (if it owns the object) or `@ObservedObject` (if it’s passed in). By keeping SwiftUI imports out of the ViewModel, you make it easy to unit test. The ViewModel should fetch data from repositories, transform it for display, and handle user actions like button taps. It should never directly reference `View` types. A common pattern is to initialise the ViewModel with dependencies (e.g., a network service) to make testing and swapping easier. A pitfall is to put too much logic inside the view or to use `@State` for data that belongs in the ViewModel. After this subtopic, you’ll be able to build testable, reusable view models that separate concerns cleanly.",
                            "resources": [{ "title": "ViewModel", "url": "https://www.geeksforgeeks.org/mvvm-in-swiftui/", "type": "article" }]
                        },
                        {
                            "title": "Using Combine Framework",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Reactive Programming with Combine", "Debouncing and Throttling", "DataTaskPublisher for Networking"],
                            "whatToSearch": "swiftui combine tutorial",
                            "description": "Combine is Apple’s framework for reactive programming. It provides publishers that emit values over time and subscribers that react to those values. In SwiftUI, `@Published` properties are publishers, and the view automatically subscribes. For more complex scenarios, you can create custom publishers, combine them, and handle transformation. For example, to implement a search bar that triggers API calls only after the user stops typing, you can use `.debounce(for: .seconds(0.5), scheduler: RunLoop.main)` on a text field’s publisher. In a ViewModel, you might use `URLSession.shared.dataTaskPublisher(for: url)` to fetch data, then map, decode, and assign to a `@Published` property. Combine also integrates with `ObservableObject` through `objectWillChange`. However, with Swift’s `async/await`, many one‑shot network calls are simpler to write using `async/await` than Combine. Use Combine for continuous streams like user input, timers, or notifications where you need operators like debounce, throttle, or combineLatest. A common mistake is to over‑use Combine where a simple async function would suffice. After this subtopic, you’ll be able to choose the right tool for reactive data flows and implement complex user interactions like live search.",
                            "resources": [{ "title": "Combine", "url": "https://www.hackingwithswift.com/quick-start/swiftui/introduction-to-using-combine-with-swiftui", "type": "article" }]
                        }
                    ]
                },
                {
                    "title": "Testing SwiftUI Apps",
                    "goals": ["mobile-dev"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Unit Testing ViewModels", "Writing UI Tests with XCUITest", "Using Accessibility Identifiers"],
                    "whatToSearch": "swiftui testing unit ui tests tutorial",
                    "preparationIntro": {
                        "intro": "XCTest for unit and UI tests. Test ViewModels in isolation. Use accessibility identifiers for UI tests. Preview for rapid iteration.",
                        "points": ["Unit test ViewModels and logic.", "UI tests with XCUITest.", "accessibilityIdentifier for element targeting."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Write unit tests for a ViewModel with mocked dependencies",
                            "description": "Create a unit test target (File → New → Target → Unit Test Bundle). In your test file, import `XCTest` and your app module. Write a test class for `UserViewModel`. Since the ViewModel should not depend on real network calls, create a mock service that conforms to a protocol the ViewModel expects. For example, `protocol UserService { func fetchUsers() async throws -> [User] }` and a `MockUserService` that returns predefined data. Inject this mock into the ViewModel initializer. Write a test `testFetchUsersSuccess()` that calls `viewModel.fetchUsers()` and uses `XCTAssertEqual` to verify the `users` array matches the mocked data. Also test error handling: inject a mock that throws, and assert that `errorMessage` is set. Use `XCTestExpectation` if you need to wait for asynchronous updates. This step teaches you to write fast, reliable unit tests that verify your business logic in isolation.",
                            "whatToSearch": "swiftui viewmodel unit test async",
                            "resources": [{ "title": "Unit Tests", "url": "https://www.hackingwithswift.com/articles/148/xcode-ui-testing-cheat-sheet" }]
                        },
                        {
                            "title": "Write UI tests to simulate user interaction and verify UI elements",
                            "description": "Create a UI test target (File → New → Target → UI Test Bundle). In your UI test file, you get an `XCUIApplication` instance. Add `app.launch()` to start the app. To interact with elements, you need to identify them. In your SwiftUI views, add `.accessibilityIdentifier(\"someId\")` to buttons, text fields, or any element you need to test. For example, a `Button` with `accessibilityIdentifier(\"fetchButton\")`. In the test, you can then do `app.buttons[\"fetchButton\"].tap()`. Use `app.staticTexts[\"expectedText\"].waitForExistence(timeout: 5)` to assert that after tapping, the expected text appears. Also test navigation by tapping on a list row and verifying the next screen appears. UI tests run the full app, so they are slower but verify end‑to‑end behaviour. A best practice is to keep UI tests focused on critical user flows and keep them independent (reset state between tests). After this subtopic, you’ll be able to automate UI verification and catch regressions before shipping.",
                            "whatToSearch": "swiftui xcuitest accessibilityidentifier",
                            "resources": [{ "title": "UI Tests", "url": "https://www.geeksforgeeks.org/testing-in-swiftui/", "type": "article" }]
                        }
                    ],
                    "resources": [{ "title": "Testing", "url": "https://developer.apple.com/documentation/xctest", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Writing Unit Tests",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Testing ViewModels in Isolation", "Mocking Dependencies", "Async Test Expectations"],
                            "whatToSearch": "swiftui viewmodel unit testing",
                            "description": "Unit tests in SwiftUI are typically written against your ViewModels, not the views themselves. Because ViewModels are plain Swift classes with no SwiftUI imports, they are easy to instantiate and test. You use `XCTest` to verify that given certain inputs, the ViewModel’s published properties change as expected. The key is to inject mock dependencies (e.g., a network service that returns fake data) so you control the environment. For async code, you can use `async/await` directly in tests, or `XCTestExpectation` if you’re using Combine. For example, a ViewModel that loads users might expose a `@Published var users: [User]`. In the test, you call the load method, then `await fulfillment(of: [expectation], timeout: 1)` and assert that users are populated. Keep tests fast and deterministic – avoid real network calls or filesystem access. A common mistake is to test too much (like testing SwiftUI’s own behaviour) or to rely on UI elements. After this subtopic, you’ll be able to build a robust test suite that catches logic errors early.",
                            "resources": [{ "title": "Unit Tests", "url": "https://www.hackingwithswift.com/articles/148/xcode-ui-testing-cheat-sheet", "type": "article" }]
                        },
                        {
                            "title": "Writing UI Tests",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["XCUITest Fundamentals", "Element Identification with Accessibility", "Simulating User Flows"],
                            "whatToSearch": "swiftui xcuitest tutorial",
                            "description": "UI tests simulate user interactions by launching the app and interacting with its interface. They are written using the `XCUITest` framework. You start by obtaining an `XCUIApplication` instance, then you tap buttons, enter text, and assert that expected elements appear. To make tests reliable, you must identify views uniquely. In SwiftUI, add the `.accessibilityIdentifier(\"myId\")` modifier to any view you need to target. For example, `Button(\"Save\").accessibilityIdentifier(\"saveButton\")`. In the test, you can then write `app.buttons[\"saveButton\"].tap()`. For text fields, use `app.textFields[\"nameField\"]`. You can also use `app.staticTexts[\"Welcome\"]` to check if a label exists. Because UI tests run on the full app, they can be slow; focus on critical paths (login, main feature, purchase flow). Use `waitForExistence(timeout:)` to handle asynchronous UI changes. A best practice is to keep UI tests independent and reset state between tests (e.g., by launching with a fresh data store). After this subtopic, you’ll be able to write automated UI tests that give you confidence that your app works correctly from a user’s perspective.",
                            "resources": [{ "title": "UI Tests", "url": "https://www.geeksforgeeks.org/testing-in-swiftui/", "type": "article" }]
                        }
                    ]
                }
            ]
        },
        {
            "section": 10,
            "title": "Publishing & Best Practices",
            "description": "Production-Ready SwiftUI Apps",
            "topics": [
                {
                    "title": "Optimizing Performance",
                    "goals": ["mobile-dev"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Reducing Unnecessary View Updates", "Using Lazy Containers for Large Lists", "Profiling with Instruments"],
                    "whatToSearch": "swiftui performance optimization lazyvstack instruments",
                    "preparationIntro": {
                        "intro": "LazyVStack/LazyHStack load views on demand. Avoid unnecessary @State updates. Use equatable and identity for list efficiency.",
                        "points": ["LazyVStack for long lists.", "Minimize @Published updates.", "Use .equatable() when appropriate."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Replace VStack with LazyVStack in ScrollView and measure the difference",
                            "description": "Create a SwiftUI view that displays a long list of items (say 1000 rows) using a `ScrollView` containing a `VStack` with a `ForEach`. Run the app on a physical device and observe the initial load time and memory usage – you'll likely see a noticeable lag. Then replace the `VStack` with `LazyVStack` (keeping the `ForEach` inside). Run again and compare. The `LazyVStack` will only create views as they scroll into view, dramatically reducing startup time and memory. This is because `VStack` creates all child views upfront, while `LazyVStack` defers creation until needed. To make it work, ensure each item has a stable identity (e.g., conforms to `Identifiable` or use `id: \\.self`). Additionally, add `.id(item.id)` to each row to help SwiftUI reuse views efficiently. This exercise will give you a concrete understanding of how lazy containers improve performance with large datasets.",
                            "whatToSearch": "swiftui lazyvstack vs vstack performance",
                            "resources": [{ "title": "Lazy Stacks", "url": "https://www.geeksforgeeks.org/lazy-stacks-in-swiftui/" }]
                        },
                        {
                            "title": "Use Instruments to profile a SwiftUI app and identify view redraws",
                            "description": "Open your app in Xcode and run it with Instruments (Product → Profile). Select the “SwiftUI” template (or “Time Profiler” for general CPU). Focus on a screen that exhibits slow behaviour. In the SwiftUI template, you can see the view body calls, rendering time, and how often views are re‑evaluated. Try to introduce an inefficient pattern, such as a large view that uses `@State` that changes frequently. Profile it and observe many body evaluations. Then refactor by breaking the view into smaller components and using `@State` only where necessary. Also try using `.equatable()` on a view that receives complex data but rarely changes; you'll see fewer redraws in Instruments. A common mistake is to ignore Instruments and guess where bottlenecks are – this step will teach you to rely on data to find and fix performance issues.",
                            "whatToSearch": "swiftui instruments performance profiling",
                            "resources": [{ "title": "Optimization", "url": "https://www.hackingwithswift.com/articles/117/the-complete-guide-to-ios-performance-optimization" }]
                        }
                    ],
                    "resources": [{ "title": "Performance", "url": "https://developer.apple.com/documentation/swiftui/performance", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Reducing View Updates",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Minimising Body Re‑evaluations", "Using EquatableView", "Efficient State Management"],
                            "whatToSearch": "swiftui reduce view updates best practices",
                            "description": "SwiftUI re‑evaluates a view’s `body` whenever any of its observed state changes. If you have large views with many state properties, even a small change can cause a lot of unnecessary work. To reduce updates, start by splitting large views into smaller subviews, each observing only the state it needs. Use the `Equatable` protocol to let SwiftUI skip re‑evaluating a view when its inputs haven’t changed – you can apply `.equatable()` to a view that conforms to `Equatable` and manually implement `==`. For example, if you have a `UserRow` that only changes when the user ID changes, you can make it equatable and avoid redrawing when unrelated data updates. Also, be careful with `@Published` properties in ViewModels: avoid publishing large collections if only a small part changes; consider using `objectWillChange.send()` manually or using `@Observable` (iOS 17+) which offers finer granularity. Another tip: use `@State` for truly local UI state, and avoid storing large data in `@State` if it doesn’t drive the UI. Finally, use `.task` for async work instead of `.onAppear` with a `Task` to benefit from automatic cancellation. After this subtopic, you’ll be able to identify and eliminate performance bottlenecks caused by excessive view updates.",
                            "resources": [{ "title": "Optimization", "url": "https://www.hackingwithswift.com/articles/117/the-complete-guide-to-ios-performance-optimization", "type": "article" }]
                        },
                        {
                            "title": "Using LazyVStack and LazyHStack",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Lazy Containers for Performance", "Stable Identity in ForEach", "Avoiding Expensive Layouts"],
                            "whatToSearch": "swiftui lazyvstack lazyhstack tutorial",
                            "description": "`LazyVStack` and `LazyHStack` are drop‑in replacements for `VStack` and `HStack` that only create child views when they become visible. This is essential for long lists or grids where creating all views upfront would be expensive. They work best when paired with `ScrollView` and `ForEach`. To get the best performance, ensure each item in the `ForEach` has a stable identity – either by using `Identifiable` models or by providing an explicit `id` parameter. Without stable identities, views may be destroyed and recreated on scroll, negating the benefits. Additionally, avoid putting expensive operations (like image decoding or complex calculations) inside the `LazyVStack`’s content closure – those will run only when the view appears, but you still want them to be fast. Also consider using `LazyVGrid` for grid layouts. A common misconception is that `LazyVStack` always improves performance; for a handful of views (e.g., less than 20), a regular `VStack` is simpler and just fine. Use lazy containers when you have 100+ items or when the cost of creating a view is high. After this subtopic, you’ll be able to build scrolling interfaces that remain smooth even with thousands of items.",
                            "resources": [{ "title": "Lazy Stacks", "url": "https://www.geeksforgeeks.org/lazy-stacks-in-swiftui/", "type": "article" }]
                        }
                    ]
                },
                {
                    "title": "Following SwiftUI Best Practices",
                    "goals": ["mobile-dev"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Clean SwiftUI Code Patterns", "Managing Dependencies with SPM", "CI/CD with Xcode Cloud"],
                    "whatToSearch": "swiftui best practices spm xcode cloud",
                    "preparationIntro": {
                        "intro": "Follow Human Interface Guidelines. Use SPM for dependencies. Xcode Cloud for CI/CD. Build for multiple platforms when possible.",
                        "points": ["HIG for design patterns.", "SPM for package management.", "Xcode Cloud for builds and tests."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Adopt Swift Package Manager to manage third‑party libraries",
                            "description": "Open your project in Xcode, go to File → Add Package Dependencies. Enter the URL of a Swift package (e.g., `https://github.com/onevcat/Kingfisher.git`). Choose the version rule (e.g., “Up to Next Major”). Xcode will fetch and integrate the package. Now you can import and use it in your code. This step demonstrates how SPM simplifies dependency management compared to manual copying or CocoaPods. After adding, note the `Package.resolved` file that locks versions – commit this to ensure reproducible builds. Also, practice updating packages (File → Packages → Update to Latest Package Versions). For production, prefer SPM over other tools because it’s built into Xcode and supports binary targets. A best practice is to only add well‑maintained packages and periodically audit them for security updates. After this step, you’ll be able to manage external dependencies cleanly and safely.",
                            "whatToSearch": "xcode swift package manager add dependency",
                            "resources": [{ "title": "SPM", "url": "https://www.swift.org/package-manager/" }]
                        },
                        {
                            "title": "Configure Xcode Cloud for continuous integration and distribution",
                            "description": "Open your project in Xcode, navigate to Product → Xcode Cloud → Create Workflow. Follow the wizard to set up a workflow that builds, tests, and archives your app. Connect your Git repository (GitHub, GitLab, or Bitbucket). Define triggers: on every push, or manually. Add a step to run unit tests and UI tests. Finally, set up distribution to TestFlight for internal testers. Xcode Cloud will run the workflow on Apple’s infrastructure and report results in Xcode. You can also view logs and artifacts. This step shows how to set up automated CI/CD with minimal effort. For best practices, include a test step, ensure your tests are fast and deterministic, and use environment variables for secrets. Xcode Cloud offers a free tier for Apple Developer Program members. After this step, you’ll have a fully automated pipeline that catches bugs early and streamlines release management.",
                            "whatToSearch": "xcode cloud tutorial",
                            "resources": [{ "title": "Xcode Cloud", "url": "https://developer.apple.com/xcode-cloud/" }]
                        }
                    ],
                    "resources": [{ "title": "Best Practices", "url": "https://developer.apple.com/design/human-interface-guidelines/", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Writing Clean SwiftUI Code",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Code Organisation", "Human Interface Guidelines", "Reusability with ViewModifiers"],
                            "whatToSearch": "swiftui clean code architecture best practices",
                            "description": "Writing clean SwiftUI code means keeping views small, focused, and testable. Start by extracting subviews when a body becomes too long – each extracted view should have a single responsibility. Use `ViewModifier` for reusable styling, and `@ViewBuilder` to create composable components. Follow Apple’s Human Interface Guidelines to ensure your app feels familiar to users – this includes proper spacing, typography, and navigation patterns. Use meaningful names for state variables and avoid force‑unwrapping optionals. For accessibility, add `.accessibilityLabel` and `.accessibilityHint` to interactive elements. Document complex logic with comments, but prefer self‑documenting code. Use `#Preview` (or `PreviewProvider`) to verify each component in isolation, which also serves as a form of documentation. A common anti‑pattern is to put business logic in the view; instead, move it to ViewModels or separate service classes. Also, avoid hard‑coding strings and numbers; use constants or enums. After this subtopic, you’ll be able to write SwiftUI code that is not only functional but also maintainable, scalable, and user‑friendly.",
                            "resources": [{ "title": "Clean Code", "url": "https://www.hackingwithswift.com/articles/227/how-to-become-a-swiftui-expert", "type": "article" }]
                        },
                        {
                            "title": "Managing Dependencies with SPM",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Swift Package Manager Basics", "Version Pinning", "Resolvable Package Conflicts"],
                            "whatToSearch": "swift package manager best practices",
                            "description": "Swift Package Manager (SPM) is the official dependency manager integrated into Xcode. It fetches libraries directly from Git repositories and resolves versions based on semantic versioning. To add a package, use File → Add Package Dependencies and enter the repository URL. You can specify rules like “Up to Next Major” to automatically accept compatible updates, or pin to a specific commit or branch. SPM also supports binary frameworks and resources. A best practice is to commit the `Package.resolved` file to ensure all team members use the same versions. When multiple packages depend on the same library, SPM attempts to resolve version conflicts automatically; if it fails, you may need to adjust your dependency graph. For new projects, SPM is preferred over CocoaPods or Carthage because it’s native, fast, and integrates seamlessly with Xcode Cloud. However, note that SPM works best with open‑source libraries; for closed‑source frameworks, consider using XCFrameworks. After this subtopic, you’ll be able to incorporate third‑party code safely and keep your project reproducible.",
                            "resources": [{ "title": "SPM", "url": "https://www.swift.org/package-manager/", "type": "documentation" }]
                        },
                        {
                            "title": "Continuous Integration with Xcode Cloud",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Xcode Cloud Workflows", "Automated Testing", "TestFlight Distribution"],
                            "whatToSearch": "xcode cloud ci cd setup",
                            "description": "Xcode Cloud is Apple’s integrated CI/CD service that builds, tests, and distributes your app in the cloud. It’s designed for teams of all sizes and integrates directly into Xcode. You create workflows that define what happens on certain triggers: e.g., build on every push, run tests, then archive and upload to TestFlight. You can also configure post‑actions like notifications or Slack messages. Xcode Cloud uses a dedicated macOS environment, ensuring builds are consistent. For best practices, keep your build times short by using caching, avoid running heavy UI tests on every commit, and set up a workflow for release builds that includes full regression testing. Xcode Cloud also checks your code against known issues and can automatically update your test devices. One of the biggest advantages is that it doesn’t require manual server setup – everything is managed within Xcode. After this subtopic, you’ll be able to set up a robust CI/CD pipeline that automates quality checks and speeds up delivery.",
                            "resources": [{ "title": "Xcode Cloud", "url": "https://developer.apple.com/xcode-cloud/", "type": "documentation" }]
                        }
                    ]
                }
            ]
        }
    ]
};
