import { Roadmap } from '@/types/roadmap';

export const iosRoadmap: Roadmap = {
    slug: 'ios',
    title: 'iOS Development Roadmap',
    description: 'A comprehensive path to master iOS app development with Swift, UIKit, and SwiftUI.',
    type: 'technology',
    introduction: {
        whatIs: 'iOS is Apple\'s mobile operating system powering iPhone and iPad. iOS development uses Swift (or Objective-C) with Xcode to build apps—from utilities and games to enterprise solutions and AR experiences. Apps run on a curated ecosystem with strong monetization and design standards.',
        whyNeeded: 'iOS users spend more per device and drive significant app revenue. Companies need iOS developers for consumer apps, enterprise tools, and cross-platform products. Learning Swift, UIKit, and SwiftUI opens doors to Apple ecosystem roles, freelance work, and publishing on the App Store.',
        technologies: ['Swift & Xcode', 'UIKit & SwiftUI', 'Core Data & CloudKit', 'URLSession & Concurrency', 'App Store & TestFlight'],
        introStatement: 'Complete iOS development roadmap covering Swift, UIKit, SwiftUI, MVVM, APIs, testing, and real-world app projects.',
    },
    seo: {
        title: 'iOS Development Roadmap (Swift, UIKit, SwiftUI) | Coders.sh',
        description: 'Complete iOS development roadmap covering Swift, UIKit, SwiftUI, MVVM, APIs, testing, and real-world app projects.',
        keywords: [
            'iOS roadmap',
            'learn iOS development',
            'iOS app development',
            'Swift iOS development',
            'SwiftUI roadmap',
            'UIKit tutorial',
            'Xcode',
            'Core Data',
            'async/await iOS',
            'MVVM iOS',
            'URLSession iOS',
            'App Store submission',
            'TestFlight'
        ],
        timeRequired: 'P6W',
        coursePrerequisites: [
            { name: 'Swift & SwiftUI', roadmapSlug: 'swift-ui' },
        ],
        dateModified: '2026-03-26',
        faqs: [
            {
                question: 'What is iOS development?',
                answer: 'iOS development is the process of building mobile applications for Apple devices such as iPhone and iPad. Developers primarily use Swift (and occasionally Objective-C) with Xcode, Apple’s official development environment. Apps are built using frameworks like UIKit or SwiftUI and distributed through the Apple App Store.'
            },
            {
                question: 'How long does it take to learn iOS?',
                answer: 'The time required depends on your background, goals, and the amount of time you can practice. If you already have programming experience, you can become productive relatively quickly. Becoming confident with architecture, performance, testing, and App Store standards takes longer and improves mainly through building and shipping real apps.'
            },
            {
                question: 'Do I need to know Swift before iOS?',
                answer: 'Swift is the primary language for iOS development, so learning it is essential. Many iOS concepts are easier once you understand Swift basics like optionals, structs, classes, and closures. This roadmap introduces Swift early, but prior experience with Swift or another programming language can make learning smoother.'
            },
            {
                question: 'What will I learn in the iOS roadmap?',
                answer: 'You will learn Swift fundamentals, working with Xcode, UI development using UIKit, layout with Auto Layout, navigation, lists, local storage, networking, app architecture patterns like MVVM, concurrency, animations, testing, debugging, and the complete App Store publishing process.'
            },
            {
                question: 'UIKit vs SwiftUI: which should I learn first?',
                answer: 'UIKit teaches foundational concepts that are deeply embedded in many existing apps, while SwiftUI is a modern, declarative framework used heavily in newer projects. Learning UIKit helps you understand how iOS works under the hood, and adding SwiftUI later gives you access to modern development workflows.'
            },
            {
                question: 'What is the best way to learn iOS development?',
                answer: 'The most effective approach is to follow a structured roadmap, practice consistently, and build small real-world apps. Reading documentation alone is not enough—writing code, debugging issues, and improving apps over time leads to real understanding. Shipping at least one complete app greatly accelerates learning.'
            },
            {
                question: 'What do you need for iOS development?',
                answer: 'You need a Mac running macOS, Xcode installed from the Mac App Store, and an Apple ID. You can learn and test apps using the iOS simulator for free. An Apple Developer account is only required when testing on physical devices or publishing apps to the App Store.'
            },
            {
                question: 'iOS vs Android development: which should I learn first?',
                answer: 'iOS focuses on Swift and Apple’s ecosystem, while Android uses Kotlin and targets a wider range of devices. iOS users generally generate higher revenue per app, while Android has broader reach. The best choice depends on your career goals, target market, and personal preference.'
            },
            {
                question: 'Can you build Android apps with iOS skills?',
                answer: 'Many core concepts such as app architecture, networking, state management, and testing transfer well between platforms. While UI frameworks and platform APIs differ, learning iOS first makes it easier to pick up Android development later.'
            },
            {
                question: 'Is iOS development good for freelancing?',
                answer: 'Yes. iOS development is in demand for startups, businesses, and enterprise tools. Clients often value quality, performance, and design polish in iOS apps. A strong portfolio with published apps and clean code significantly improves freelancing opportunities.'
            },
            {
                question: 'Should I learn everything in iOS development?',
                answer: 'No. You do not need to learn every framework or API. Focus on core skills such as Swift, UI development, networking, data storage, and app architecture. Specialized areas like ARKit, Core ML, or advanced animations can be learned later based on your goals.'
            },
            {
                question: 'Is it okay to skip older topics and focus only on modern tools?',
                answer: 'Modern tools like SwiftUI and async/await are important, but understanding foundational concepts is still valuable. Many real-world apps combine older and newer approaches. Learning the basics first helps you adapt to any codebase you encounter.'
            },
            {
                question: 'Do I need to be good at design to build iOS apps?',
                answer: 'You don’t need to be a designer, but understanding basic design principles improves your apps. iOS provides strong design guidelines that help you build clean and usable interfaces even without advanced design skills.'
            },
            {
                question: 'Can beginners with no programming experience learn iOS?',
                answer: 'Yes. Beginners can start with Swift fundamentals and gradually move into app development. Progress may be slower at first, but consistent practice and small projects help build confidence. Prior programming experience is helpful but not required.'
            },
            {
                question: 'Is building personal projects really necessary?',
                answer: 'Yes. Personal projects turn theory into practical skills. They expose you to real problems like app structure, bugs, performance issues, and user experience decisions. Projects also form the foundation of a strong portfolio.'
            },
            {
                question: 'What matters more: completing the roadmap or building apps?',
                answer: 'Building apps matters more. A roadmap is a guide, not a checklist. Real learning happens when you apply concepts, refactor code, and improve apps over time. Treat the roadmap as support for building real products.'
            }
        ],
    },
    goalWhy: {
        'frontend-dev': 'As a frontend developer, you do not need deep iOS expertise because iOS development is primarily focused on building native mobile applications. However, learning iOS can still be valuable for understanding mobile UI patterns, performance constraints, and user experience expectations. This roadmap helps you focus on practical UI concepts, component structuring, and product-level thinking without going deep into platform-specific internals.',
        'backend-dev': 'As a backend developer, you do not need to master iOS development since it is a client-side mobile discipline. iOS becomes relevant mainly when your APIs, authentication flows, data contracts, or performance decisions are consumed by mobile apps. This roadmap helps you learn enough iOS to reason about integrations, debugging, and production trade-offs without shifting focus away from backend systems.',
        'fullstack-dev': 'As a fullstack developer, you do not need to specialize deeply in iOS unless mobile is a core part of your product. iOS development is mainly for mobile-focused roles, but having working knowledge helps you connect frontend behavior with backend services. This roadmap focuses on essential patterns that allow you to ship end-to-end features and collaborate effectively with mobile teams.',
        'mobile-dev': 'As a mobile developer, iOS is a core skill for building native iPhone and iPad applications. This roadmap focuses on practical, production-ready concepts so what you learn directly transfers to real-world app development.',  
        'data-analyst': 'As a data analyst, you do not need iOS development skills because iOS is designed for building mobile applications rather than analyzing data. Basic awareness of iOS can help you understand how data is generated, tracked, and consumed in mobile apps. This roadmap helps you focus only on the parts that support reporting, experimentation, and collaboration with engineering teams.',
        'data-engineer': 'As a data engineer, you do not need to learn full iOS development since it is outside your core responsibilities. iOS is useful only when mobile apps act as data sources or sinks in your pipelines. This roadmap helps you understand the practical subset needed to support reliable data collection, event tracking, and integration with backend systems.',
        'ml-engineer': 'As an ML engineer, you do not need deep iOS development skills because iOS is primarily a mobile application platform. iOS knowledge becomes relevant when deploying models on-device or integrating ML features into mobile products. This roadmap helps you gain enough engineering context to support productionization without losing focus on ML work.',
        'frontend-interviews': 'For frontend interviews, you do not need iOS-specific expertise because iOS development is a mobile specialization. However, understanding how mobile apps are built helps you discuss UI performance, user experience trade-offs, and cross-platform considerations. This roadmap prepares you with practical knowledge that strengthens architectural and design discussions.',
        'backend-interviews': 'For backend interviews, you do not need to be an iOS developer, but familiarity with how iOS clients consume APIs can strengthen your answers. iOS development is mainly for mobile engineers, yet this roadmap helps you reason about API design, performance constraints, and real-world integration scenarios.',
        'data-interviews': 'For data interviews, iOS development is generally not required since it is focused on building mobile apps. However, understanding how mobile apps generate events and interact with data systems can improve system-level reasoning. This roadmap helps you prioritize only the relevant concepts without unnecessary platform depth.'
    },

    sections: [
        // =========================================================================
        // PHASE 1: iOS BASICS (Weeks 1-2)
        // =========================================================================
        {
            "section": 1,
            "title": "iOS Fundamentals & UIKit",
            "description": "Introduction to iOS, Swift, Xcode, ViewControllers, Storyboards, and UI Elements",
            "topics": [
                {
                    "title": "Getting started with iOS",
                    "goals": ["mobile-dev"],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": ["Understanding iOS Ecosystem", "Setting Up Development Environment", "Exploring App Types"],
                    "whatToSearch": "iOS development overview for beginners",
                    "prerequisites": [
                        { "title": "Swift", "roadmapSlug": "swift-ui" }
                    ],
                    "preparationIntro": {
                        "intro": "iOS is Apple's mobile OS powering iPhone and iPad. Before coding, understand what iOS development is, why companies build for it, and what kinds of apps you can create.",
                        "points": ["iOS powers premium mobile devices.", "Swift is the primary language.", "Reach users via the App Store."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Understand what iOS development is",
                            "description": "Start by exploring the fundamentals of iOS development. iOS is the operating system for iPhone and iPad, and you build apps using Swift (or Objective‑C) within Xcode. Apple provides a rich SDK with frameworks like UIKit, Core Data, and ARKit. The development process involves designing interfaces, writing code, testing on simulators or devices, and finally distributing through the App Store. You'll also need to understand the sandboxing model – each app runs in its own secure environment, which affects file access and inter‑app communication. By the end of this step, you should be able to describe the key components of iOS development and the role each plays in creating an app.",
                            "whatToSearch": "What is iOS development and how it works",
                            "resources": [{ "title": "iOS Overview", "url": "https://developer.apple.com/ios/" }]
                        },
                        {
                            "title": "Explore why developers build for iOS",
                            "description": "Dive into the reasons behind choosing iOS as a platform. iOS users tend to spend more on apps and in‑app purchases compared to Android, making it a lucrative market. The App Store has a curated review process that can increase user trust. As a developer, you benefit from a consistent hardware ecosystem – fewer screen sizes and device variants to test. Companies often prioritise iOS because of its strong security model and higher engagement rates. Understanding this will help you appreciate the business value you bring. After this step, you'll be able to list at least three compelling reasons why companies invest in iOS development.",
                            "whatToSearch": "Why build iOS apps business advantages",
                            "resources": [{ "title": "Why iOS", "url": "https://developer.apple.com/develop/" }]
                        },
                        {
                            "title": "Identify types of apps you can build",
                            "description": "iOS isn't limited to simple utilities. You can build consumer apps like social media, productivity tools, or games. Enterprise apps are also common – companies use iOS for internal tools, sales force automation, or custom business solutions. iOS supports advanced features: ARKit for augmented reality, HealthKit for health data, Core ML for machine learning, and integration with Apple Watch. By exploring different categories, you can decide what kind of app you'd like to create. This step will give you a broad view of the possibilities and help you set your learning goals.",
                            "whatToSearch": "Types of iOS apps examples",
                            "resources": [{ "title": "App Types", "url": "https://www.geeksforgeeks.org/types-of-ios-applications/" }]
                        }
                    ],
                    "resources": [{ "title": "What is iOS?", "url": "https://developer.apple.com/ios/", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "What is iOS Development?",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Defining iOS Development", "Understanding the Toolchain", "App Distribution Basics"],
                            "description": "iOS development is the process of creating applications for Apple's iPhone and iPad using Swift (or Objective‑C) and Xcode, Apple's integrated development environment (IDE). The iOS SDK provides frameworks like UIKit for UI components, Core Data for persistence, and URLSession for networking. Apps are packaged as `.ipa` files and distributed through the App Store, which handles installation, updates, and user reviews. Because iOS runs on a controlled set of devices, you have predictable hardware performance and screen sizes, which simplifies testing. The development lifecycle includes writing code, debugging with Xcode's tools, testing on simulators and real devices, and finally submitting for App Store review. By understanding this end‑to‑end process, you'll be ready to start building your first app.",
                            "whatToSearch": "What is iOS development process overview",
                            "resources": [{ "title": "iOS Overview", "url": "https://www.geeksforgeeks.org/introduction-to-ios-development/", "type": "article" }]
                        },
                        {
                            "title": "Why build iOS apps?",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Monetization Opportunities", "Premium Audience", "Career Prospects"],
                            "description": "Building iOS apps is attractive for several reasons. iOS users tend to have higher disposable income and are more willing to pay for apps and in‑app purchases, making the platform a top choice for monetisation. The App Store's review process, while strict, ensures a level of quality and security that builds user trust. From a career perspective, iOS developers are in high demand, especially for companies targeting the premium market. Additionally, Apple provides excellent developer tools, documentation, and a supportive community. Even if you're a backend developer, learning iOS can help you understand the full stack and improve collaboration with mobile teams. By the end of this subtopic, you'll appreciate why iOS remains a priority for businesses and developers alike.",
                            "whatToSearch": "Benefits of iOS development for developers and businesses",
                            "resources": [{ "title": "Why iOS", "url": "https://developer.apple.com/develop/", "type": "documentation" }]
                        },
                        {
                            "title": "What can you build?",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["App Categories", "Hardware Integration", "Project Ideas"],
                            "description": "The range of apps you can build on iOS is vast. You can create consumer apps like weather, note‑taking, or social networking. For businesses, you can build enterprise tools that integrate with internal APIs or use Core Data for offline sync. Gaming is another huge category – SpriteKit and SceneKit make 2D and 3D game development accessible. iOS also supports cutting‑edge features: ARKit lets you place virtual objects in the real world, Core ML enables on‑device machine learning, and HealthKit allows health and fitness tracking. You can even extend your app to the Apple Watch with watchOS. Starting with a simple app like a calculator or to‑do list is a great way to learn, but knowing the possibilities helps you think bigger. After this, you'll be able to choose a project that matches your interests and the skills you want to develop.",
                            "whatToSearch": "iOS app ideas for beginners",
                            "resources": [{ "title": "App Types", "url": "https://www.geeksforgeeks.org/types-of-ios-applications/", "type": "article" }]
                        }
                    ]
                },
                {
                    "title": "Setting up Xcode",
                    "goals": ["mobile-dev"],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": ["Installing Xcode", "Creating a Project", "Running on Simulator"],
                    "whatToSearch": "How to install Xcode and create first iOS app",
                    "preparationIntro": {
                        "intro": "Xcode is Apple's official IDE. Install it from the App Store, create a Swift project, and run a Hello World app on the simulator.",
                        "points": ["Download Xcode from the Mac App Store.", "Create a new iOS project with Swift.", "Run on simulator or connected device."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Install Xcode from the Mac App Store",
                            "description": "Open the Mac App Store, search for Xcode, and click 'Get' to install. This will download the IDE, the iOS SDK, simulators for all device sizes, and the Swift compiler. Installation can take a while (up to an hour depending on your connection). After installation, open Xcode and accept the license agreement. You may need to install additional components (like simulators) via Xcode → Preferences → Components. Ensure you have at least 15 GB of free disk space. Once installed, launch Xcode to verify it opens without errors. This step gives you the essential tool for all iOS development.",
                            "whatToSearch": "Install Xcode Mac App Store requirements",
                            "resources": [{ "title": "Xcode", "url": "https://developer.apple.com/xcode/" }]
                        },
                        {
                            "title": "Create your first Xcode project and run it",
                            "description": "Launch Xcode, then click 'Create a new Xcode project'. Choose the 'iOS' tab, then select 'App' under the Application section. Click Next. Enter a product name (e.g., 'HelloWorld'), choose 'Swift' as the language, and select 'Storyboard' for the interface. Ensure 'Use Core Data' is unchecked for now. Choose a location to save the project. Once created, you'll see the project navigator on the left. Click the triangle ▶️ button (or press Cmd+R) to run the app. Xcode will build the project and launch the simulator. You should see a white screen with a label that says 'Hello, World!' (or the default template text). This confirms your environment is working correctly.",
                            "whatToSearch": "Xcode first iOS app Hello World tutorial",
                            "resources": [{ "title": "First App", "url": "https://www.hackingwithswift.com/quick-start/beginners" }]
                        }
                    ],
                    "resources": [{ "title": "Xcode", "url": "https://developer.apple.com/xcode/", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Installing Xcode",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Xcode Installation", "Mac Requirements", "Simulator Setup"],
                            "description": "Xcode is Apple's free integrated development environment (IDE) for macOS, and it's the only way to build iOS apps. You can install it directly from the Mac App Store – just search for 'Xcode'. The download is large (several gigabytes), so a fast internet connection helps. After installation, you'll also need to install simulators for different iOS versions: open Xcode, go to Preferences → Components, and download the simulators you want (e.g., iOS 17.x). Xcode includes the iOS SDK, Swift compiler, Interface Builder, and debugging tools. Without Xcode, you can't develop for iOS. Make sure your Mac runs a recent version of macOS that supports the Xcode version you need. Once installed, you're ready to create projects. A common pitfall: if you have limited disk space, Xcode can fill it quickly – consider cleaning old simulator data occasionally.",
                            "whatToSearch": "How to install Xcode for iOS development",
                            "resources": [{ "title": "Setup", "url": "https://www.geeksforgeeks.org/how-to-install-xcode-for-ios-development/", "type": "article" }]
                        },
                        {
                            "title": "Understanding Project Structure",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Xcode Navigation", "Key Files", "Organizing Code"],
                            "description": "When you create a new Xcode project, you'll see several files and folders. `AppDelegate.swift` (and `SceneDelegate.swift` for iOS 13+) handles the app's lifecycle – responding to events like launch, background, and termination. `ViewController.swift` is the default view controller where you'll write UI logic. The `Main.storyboard` file contains the visual interface. `Assets.xcassets` stores images and app icons. `Info.plist` holds configuration like bundle identifier, version number, and permissions. In the project navigator, groups (yellow folders) are logical groupings, not necessarily matching the file system. You can create new groups to organise your code. Understanding what each file does helps you navigate and debug effectively. For example, you'll often add new view controllers, model files, and resource folders. After this subtopic, you'll be comfortable finding and modifying the essential files in any Xcode project.",
                            "whatToSearch": "Xcode iOS project structure explained",
                            "resources": [{ "title": "Project Structure", "url": "https://developer.apple.com/documentation/xcode/creating-an-xcode-project-for-an-app", "type": "documentation" }]
                        },
                        {
                            "title": "Creating Your First App",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Xcode Templates", "Running Apps", "Simulator Basics"],
                            "description": "To create your first app, open Xcode and select 'Create a new Xcode project'. Choose the 'App' template under iOS. Give it a name, select Swift as the language, and Storyboard for the interface. The template generates a single view controller with a basic storyboard. Press Cmd+R to build and run. Xcode will launch the iOS simulator – by default it shows the latest iPhone model. You'll see a white screen with a label. Now, open `Main.storyboard`, double‑click the label and change its text to 'Hello, iOS!'. Run again; the label updates. This demonstrates the edit‑run cycle. You can also change the background color in the storyboard's attributes inspector. The simulator behaves like a real device – you can interact with taps, gestures, and even simulate hardware features. By the end of this, you'll have a running app and understand the basic workflow of coding and testing.",
                            "whatToSearch": "How to create and run first iOS app in Xcode",
                            "resources": [{ "title": "First App", "url": "https://www.hackingwithswift.com/quick-start/beginners", "type": "article" }]
                        }
                    ]
                },
                {
                    "title": "Swift Basics",
                    "goals": ["mobile-dev"],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": ["Variables & Constants", "Data Types", "Optionals"],
                    "whatToSearch": "Swift variables optionals data types tutorial",
                    "preparationIntro": {
                        "intro": "Swift uses var for variables and let for constants. Optionals (?) handle nil safely. Master types, optionals, and control flow before building UI.",
                        "points": ["var and let for mutable and immutable values.", "Optionals for values that may be nil.", "Int, Double, String, Bool, and collections."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Practice variables and constants",
                            "description": "Open a Swift playground (File → New → Playground) or create a new iOS project and experiment in `ViewController.swift`. Declare a variable using `var` and a constant using `let`. For example: `var score = 10` and `let maxScore = 100`. Try reassigning the variable; then try reassigning the constant – Xcode will show an error. Experiment with type inference: `let name = \"Alice\"` (String) and `let age = 25` (Int). Use explicit types when needed: `let price: Double = 9.99`. Understand that `let` is preferred unless you need to change the value – it makes your code safer and more predictable. After this step, you'll be comfortable declaring and using variables and constants in Swift.",
                            "whatToSearch": "Swift var let variables constants",
                            "resources": [{ "title": "Swift Book", "url": "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/" }]
                        },
                        {
                            "title": "Master optionals",
                            "description": "Optionals represent values that may be absent. Declare an optional by appending `?` to the type: `var middleName: String?`. Assign `nil` or a string. To access the value, you must unwrap it. Practice using `if let` to conditionally unwrap: `if let name = middleName { print(name) } else { print(\"No middle name\") }`. Also try `guard let` for early exits. Use the nil‑coalescing operator `??` to provide a default: `let displayName = middleName ?? \"Unknown\"`. Avoid force unwrapping (`!`) unless you are absolutely sure the value is not nil; it can crash your app. By the end, you'll handle optional values safely – a critical skill for iOS development because many APIs return optionals.",
                            "whatToSearch": "Swift optionals if let guard tutorial",
                            "resources": [{ "title": "Optionals", "url": "https://www.geeksforgeeks.org/swift-optionals/" }]
                        }
                    ],
                    "resources": [{ "title": "Swift", "url": "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Understanding Variables and Constants",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Immutability", "Type Inference", "Naming Conventions"],
                            "description": "In Swift, you declare variables with `var` and constants with `let`. Use `let` whenever the value won't change – it makes your intentions clear and helps the compiler optimise. For example, `let maxRetries = 3` and `var currentAttempt = 1`. Swift uses type inference, so you rarely need to write the type explicitly: `let city = \"Paris\"` is a `String`. But you can add a type annotation for clarity: `let temperature: Double = 36.6`. Use camelCase for names (e.g., `userName`). Choosing descriptive names improves code readability. A common best practice is to default to `let` and only switch to `var` when you need mutability. This reduces bugs from unintended changes. After mastering this, you'll write safer, more predictable Swift code.",
                            "whatToSearch": "Swift var let variables constants",
                            "resources": [{ "title": "Variables", "url": "https://www.geeksforgeeks.org/swift-variables-constants-literals/", "type": "article" }]
                        },
                        {
                            "title": "Working with Data Types",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Primitives", "Collections", "Type Safety"],
                            "description": "Swift is a strongly typed language, meaning every variable has a specific type. Common types include `Int` for integers, `Double` for floating‑point numbers, `String` for text, and `Bool` for true/false. Collections are `Array`, `Dictionary`, and `Set`. You can declare an array like `var fruits = [\"Apple\", \"Banana\"]` and access items with `fruits[0]`. Dictionaries map keys to values: `var capitals = [\"France\": \"Paris\", \"Italy\": \"Rome\"]`. Type safety ensures you can't assign a `String` to an `Int` variable – the compiler catches this. Use type annotations when needed: `let count: Int = 5`. String interpolation lets you embed values: `\"Hello \\(name)\"`. Understanding these types is essential because they form the building blocks of any app, from storing user data to handling API responses.",
                            "whatToSearch": "Swift data types Int Double String Bool",
                            "resources": [{ "title": "Data Types", "url": "https://www.hackingwithswift.com/sixty/1/1/variables-and-constants", "type": "article" }]
                        },
                        {
                            "title": "Understanding Optionals",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Nil Handling", "Unwrapping Techniques", "Safety"],
                            "description": "Optionals are Swift's way of handling values that might be absent. You declare an optional by appending `?` to the type: `var name: String?`. This variable can hold a `String` or `nil`. To use the value, you must unwrap it. The safest ways are `if let` and `guard let`, which conditionally bind the value to a non‑optional constant. Example: `if let unwrappedName = name { print(\"Hello, \\(unwrappedName)\") } else { print(\"No name\") }`. `guard let` is useful for early exits, keeping the happy path unindented. You can also use the nil‑coalescing operator `??` to provide a default: `let display = name ?? \"Guest\"`. Force unwrapping (`!`) should be used sparingly – only when you're absolutely certain the value exists. Many iOS APIs return optionals (e.g., `UserDefaults` values), so mastering optionals is crucial to avoid crashes and write robust apps.",
                            "whatToSearch": "Swift optionals nil if let guard tutorial",
                            "resources": [{ "title": "Optionals", "url": "https://www.geeksforgeeks.org/swift-optionals/", "type": "article" }]
                        }
                    ]
                },
                {
                    "title": "Control Flow and Functions",
                    "goals": ["mobile-dev"],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": ["Conditionals", "Loops", "Functions", "Closures"],
                    "whatToSearch": "Swift control flow functions closures tutorial",
                    "preparationIntro": {
                        "intro": "Use if, switch, and guard for conditionals. for-in and while for loops. Define functions with func and parameters. Return values and use closures.",
                        "points": ["if, switch, guard for branching.", "for-in, while for iteration.", "func with parameters and return types."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Practice conditionals",
                            "description": "Write code using `if`, `else`, and `else if`. For example, `if score > 90 { print(\"A\") } else if score > 80 { print(\"B\") } else { print(\"C\") }`. Then experiment with `switch` – it's more powerful than many languages: `switch value { case 0: ... case 1...5: ... default: ... }`. Use `guard` for early exits: `guard let value = optional else { return }`. This flattens nested conditionals. In a playground, try combining these. Notice how `guard` forces you to handle the nil case immediately, improving readability. By the end, you'll write clean conditional logic without deep nesting.",
                            "whatToSearch": "Swift if switch guard examples",
                            "resources": [{ "title": "Control Flow", "url": "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/controlflow/" }]
                        },
                        {
                            "title": "Write functions",
                            "description": "Define a function with `func`. Include parameter names and return type. For instance: `func greet(name: String) -> String { return \"Hello, \\(name)\" }`. Call it with `greet(name: \"Alice\")`. Experiment with default parameters: `func multiply(_ a: Int, by b: Int = 2) -> Int { return a * b }`. Note the underscore `_` to omit the external name. Use tuples to return multiple values: `func minMax(array: [Int]) -> (min: Int, max: Int)`. Functions can be passed as arguments (e.g., in `map`). After this, you'll be able to define reusable logic, a core part of organising code.",
                            "whatToSearch": "Swift function parameters return examples",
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
                            "tags": ["Branching Logic", "Pattern Matching", "Early Exit"],
                            "description": "Swift provides several ways to control program flow. `if` and `else` work as in most languages, but you can also chain conditions with `else if`. `switch` is exceptionally powerful: you can match against values, ranges, tuples, and even use pattern matching with `where` clauses. For example, `switch (x, y) { case (0, 0): print(\"origin\"); case (_, 0): print(\"on x‑axis\"); default: ... }`. The `guard` statement is used for early exits: it requires an expression to be true, otherwise it runs the `else` block (which must exit the current scope). This keeps the happy path unindented and makes your code more readable. A common pitfall is forgetting that `guard`'s unwrapped value stays in scope after the `guard`. Mastering these constructs allows you to write concise, clear logic – especially important when handling user input or API responses.",
                            "whatToSearch": "Swift if switch guard statements tutorial",
                            "resources": [{ "title": "Conditionals", "url": "https://www.hackingwithswift.com/sixty/3/1/if-statements", "type": "article" }]
                        },
                        {
                            "title": "Using Loops",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Iteration", "For-In", "While", "Enumerated"],
                            "description": "Swift offers `for‑in` loops for iterating over collections, ranges, and sequences. Example: `for i in 1...5 { print(i) }`. To iterate over an array with indices, use `array.enumerated()`: `for (index, value) in items.enumerated() { print(\"\\(index): \\(value)\") }`. `while` loops repeat while a condition is true, and `repeat‑while` executes at least once. You can use `break` to exit early and `continue` to skip the rest of the current iteration. Loops are fundamental for processing lists of data, such as populating a table view with items. A best practice is to prefer `for‑in` over `while` when you know the number of iterations, as it's more expressive and less error‑prone.",
                            "whatToSearch": "Swift for-in while loops examples",
                            "resources": [{ "title": "Loops", "url": "https://www.geeksforgeeks.org/swift-loops/", "type": "article" }]
                        },
                        {
                            "title": "Creating Functions",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Function Syntax", "Parameters", "Return Values"],
                            "description": "Functions in Swift are defined with the `func` keyword. You specify parameters with internal and external names; by default, the first parameter name is omitted in the call, but you can control that with `_`. For example, `func add(_ a: Int, to b: Int) -> Int { return a + b }` is called as `add(5, to: 10)`. Functions can return multiple values using tuples. Default parameters reduce overloads. Variadic parameters (`...`) accept zero or more values. Functions are first‑class citizens – they can be stored in variables and passed as arguments. This is crucial for closures and higher‑order functions like `map` and `filter`. After understanding functions, you'll be able to structure your app into reusable, testable pieces, which is key to maintainable code.",
                            "whatToSearch": "Swift function parameters return types",
                            "resources": [{ "title": "Functions", "url": "https://www.hackingwithswift.com/sixty/5/1/writing-functions", "type": "article" }]
                        },
                        {
                            "title": "Using Closures",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Closure Syntax", "Capture Lists", "Escaping"],
                            "description": "Closures are self‑contained blocks of code that can be passed around. The basic syntax: `{ (parameters) -> returnType in statements }`. For example, `let add = { (a: Int, b: Int) -> Int in return a + b }`. Closures are heavily used in Swift for callbacks (e.g., `URLSession` completion handlers) and higher‑order functions like `sorted(by:)`. A critical concept is capture lists: when a closure captures `self`, it can create a retain cycle. Use `[weak self]` to avoid that: `{ [weak self] in self?.doSomething() }`. Closures marked `@escaping` can outlive the function they were passed into – typical for asynchronous operations. Understanding closures is essential for modern iOS development, especially when working with networking, animations, and SwiftUI.",
                            "whatToSearch": "Swift closures weak self escaping explained",
                            "resources": [{ "title": "Closures", "url": "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/closures/", "type": "documentation" }]
                        }
                    ]
                },
                {
                    "title": "Understanding View Controllers",
                    "goals": ["mobile-dev"],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": ["UIViewController Basics", "Lifecycle Methods", "App Lifecycle"],
                    "whatToSearch": "iOS UIViewController lifecycle tutorial",
                    "preparationIntro": {
                        "intro": "UIViewController manages a screen. Lifecycle methods (viewDidLoad, viewWillAppear, etc.) control setup and teardown. Each screen is typically one ViewController.",
                        "points": ["UIViewController = one screen.", "viewDidLoad: one-time setup.", "viewWillAppear/viewDidAppear: each time visible."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create a ViewController",
                            "description": "In an existing Xcode project, create a new file: File → New → File → iOS → Source → Cocoa Touch Class. Name it `SecondViewController`, subclass `UIViewController`. Open `Main.storyboard`, drag a new View Controller from the object library onto the canvas. In the identity inspector, set its custom class to `SecondViewController`. Now you have a new screen. Add a button to the original view controller and control‑drag a segue to the new controller (choose Show). This connects the screens. You'll later pass data. By the end, you'll know how to create and connect view controllers in storyboards.",
                            "whatToSearch": "iOS create UIViewController storyboard",
                            "resources": [{ "title": "View Controllers", "url": "https://developer.apple.com/documentation/uikit/view_controllers" }]
                        },
                        {
                            "title": "Use lifecycle methods",
                            "description": "In your `SecondViewController`, override the lifecycle methods: `viewDidLoad`, `viewWillAppear`, `viewDidAppear`, `viewWillDisappear`, `viewDidDisappear`. Add a print statement in each: `print(\"viewDidLoad\")`, etc. Run the app, navigate to the second screen, and go back. Watch the console to see the order of calls. Notice that `viewDidLoad` runs only once when the view loads. `viewWillAppear` runs every time the screen is about to appear – ideal for refreshing data. `viewDidAppear` is good for starting animations. Use `viewWillDisappear` to save state. This exercise shows how to hook into the screen lifecycle to manage resources correctly.",
                            "whatToSearch": "UIViewController lifecycle viewDidLoad viewWillAppear",
                            "resources": [{ "title": "Lifecycle", "url": "https://www.hackingwithswift.com/example-code/uikit/what-is-the-uiviewcontroller-lifecycle" }]
                        }
                    ],
                    "resources": [{ "title": "View Controllers", "url": "https://developer.apple.com/documentation/uikit/view_controllers", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Creating View Controllers",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Subclassing", "Storyboard Integration", "Programmatic Creation"],
                            "description": "A view controller is the cornerstone of an iOS app, managing a single screen and its content. To create one, you subclass `UIViewController`. In a storyboard, you can drag a View Controller object onto the canvas and assign your custom class in the identity inspector. Alternatively, you can create it programmatically: `let vc = MyViewController()` and then present it. Each view controller has a `view` property, which is the root view of its hierarchy. You can add subviews to it. For complex screens, you might use child view controllers (via `addChild(_:)`) to compose interfaces. Understanding how to instantiate and present view controllers is essential because every screen you build will be one. A common mistake is forgetting to set the custom class in storyboard, resulting in a blank screen. After this, you'll be able to create new screens and navigate to them.",
                            "whatToSearch": "iOS UIViewController creation storyboard programmatic",
                            "resources": [{ "title": "ViewController Basics", "url": "https://www.geeksforgeeks.org/ios-view-controller-lifecycle/", "type": "article" }]
                        },
                        {
                            "title": "Understanding Lifecycle Methods",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["View Lifecycle", "Resource Management", "Event Hooks"],
                            "description": "UIViewController provides a set of methods that are called at key moments in its life. `viewDidLoad` is called after the view is loaded from a storyboard or created programmatically – it's the perfect place for one‑time setup like setting up data sources, registering notifications, or configuring subviews. `viewWillAppear` runs just before the view appears on screen; use it to refresh data that may have changed while the screen was hidden. `viewDidAppear` is good for starting animations or analytics tracking. `viewWillDisappear` and `viewDidDisappear` are for stopping tasks, saving state, or removing observers. A common pitfall is putting heavy work in `viewDidLoad` that should be in `viewWillAppear` (e.g., network calls that depend on fresh data). Mastering these methods helps you create efficient, responsive apps that behave correctly when the user navigates or the app goes to the background.",
                            "whatToSearch": "UIViewController lifecycle methods order",
                            "resources": [{ "title": "Lifecycle", "url": "https://www.hackingwithswift.com/example-code/uikit/what-is-the-uiviewcontroller-lifecycle", "type": "article" }]
                        },
                        {
                            "title": "Understanding App Lifecycle",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["AppDelegate", "SceneDelegate", "State Transitions"],
                            "description": "The app lifecycle refers to how the app transitions between states: not running, inactive, active, background, and suspended. For iOS 13 and later, `SceneDelegate` manages each window's lifecycle, while `AppDelegate` handles the overall app launch and some global events. Key methods: `application(_:didFinishLaunchingWithOptions:)` runs when the app starts – you can set up services like Firebase or Core Data. `applicationWillResignActive` occurs when the app is about to become inactive (e.g., user gets a phone call). `applicationDidEnterBackground` gives you a few seconds to save data and release resources. `applicationWillEnterForeground` is a chance to refresh data before the user returns. For apps supporting multiple scenes (e.g., iPad), you'll work with `scene(_:willConnectTo:options:)` in `SceneDelegate`. Understanding these states is crucial for handling background tasks, push notifications, and ensuring the app behaves well under system constraints.",
                            "whatToSearch": "iOS AppDelegate SceneDelegate app lifecycle explained",
                            "resources": [{ "title": "App Lifecycle", "url": "https://developer.apple.com/documentation/uikit/app_and_environment/managing_your_app_s_life_cycle", "type": "documentation" }]
                        }
                    ]
                },
                {
                    "title": "Building UIs with Storyboards",
                    "goals": ["mobile-dev"],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": ["Visual Design", "Interface Builder", "Auto Layout"],
                    "whatToSearch": "iOS Storyboard Auto Layout tutorial",
                    "preparationIntro": {
                        "intro": "Storyboards let you design UI visually in Interface Builder. Connect views to code with IBOutlets and IBActions. Use Auto Layout for responsive layouts.",
                        "points": ["Storyboard = visual UI design.", "IBOutlet for references, IBAction for events.", "Auto Layout constraints for all screen sizes."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Add views in Interface Builder",
                            "description": "Open `Main.storyboard`. From the object library (bottom‑right), drag a `UILabel` onto the view. Then drag a `UIButton`. Use the attributes inspector to change the label text to 'Hello' and the button title to 'Tap'. To position them, use Auto Layout: select the label, click the 'Add New Constraints' button (the tie‑fighter icon), and add constraints for leading, trailing, top, and height. Do the same for the button, pinning it below the label. Alternatively, you can use stack views. After adding constraints, check for errors in the issue navigator. The interface will adapt to different screen sizes. This step gives you hands‑on experience with building a simple UI visually.",
                            "whatToSearch": "iOS Storyboard add constraints tutorial",
                            "resources": [{ "title": "Storyboards", "url": "https://developer.apple.com/library/archive/documentation/ToolsLanguages/Conceptual/Xcode_Overview/DesigningwithStoryboards.html" }]
                        },
                        {
                            "title": "Connect with IBOutlet and IBAction",
                            "description": "Open the assistant editor (two circles icon) so you see the storyboard and `ViewController.swift` side by side. Control‑drag from the label to the code area, create an outlet named `titleLabel`. Control‑drag from the button to the code, but choose Action instead of Outlet. Name it `buttonTapped`. In the generated method, add `titleLabel.text = \"Tapped!\"`. Now run the app, tap the button – the label updates. This connects the UI to your code. You can also create actions for events like touch up inside. After this, you'll understand how to link visual elements to code, enabling interactivity.",
                            "whatToSearch": "IBOutlet IBAction connection Xcode",
                            "resources": [{ "title": "IBOutlet", "url": "https://www.hackingwithswift.com/example-code/uikit/what-are-ibaction-and-iboutlet" }]
                        }
                    ],
                    "resources": [{ "title": "Storyboards", "url": "https://developer.apple.com/library/archive/documentation/ToolsLanguages/Conceptual/Xcode_Overview/DesigningwithStoryboards.html", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Using Interface Builder",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Visual Layout", "Object Library", "Preview"],
                            "description": "Interface Builder is the visual design tool inside Xcode for storyboards and xib files. You drag views from the object library onto the canvas, then arrange them using Auto Layout constraints. The inspector panes allow you to change properties like text, color, and font without writing code. You can also preview your UI on different device sizes (iPhone SE, iPhone Pro Max, etc.) using the preview assistant (the plus button in the top‑right). Storyboards can contain multiple view controllers, and you define segues between them. While Interface Builder is powerful, it's also easy to accidentally break constraints or create conflicts. Xcode shows warnings and errors in the issue navigator to help you fix them. Learning to use Interface Builder efficiently speeds up UI development, especially for simple screens. After this, you'll be comfortable designing UIs visually and resolving common layout issues.",
                            "whatToSearch": "iOS Interface Builder tutorial",
                            "resources": [{ "title": "Interface Builder", "url": "https://www.geeksforgeeks.org/ios-storyboards/", "type": "article" }]
                        },
                        {
                            "title": "Creating IBOutlets and IBActions",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Connections", "Event Handling", "Weak Outlets"],
                            "description": "IBOutlets and IBActions are the bridge between your storyboard and your Swift code. An `@IBOutlet` is a property that holds a reference to a UI element, allowing you to modify it (e.g., change its text). Outlets should be declared as `weak` to avoid retain cycles, since the storyboard already holds a strong reference. An `@IBAction` is a method that gets called when a user interacts with a UI element (e.g., tapping a button). You create both by control‑dragging from the element to your code file – Xcode will prompt you to choose Outlet or Action. When naming outlets, use descriptive names like `userNameTextField` or `submitButton`. Actions receive the sender (the element that triggered the event), which you can use to access properties like its title or tag. Mastering these connections is fundamental because every interactive app requires handling user input and updating the UI accordingly.",
                            "whatToSearch": "IBOutlet IBAction Swift example",
                            "resources": [{ "title": "IBOutlet", "url": "https://www.hackingwithswift.com/example-code/uikit/what-are-ibaction-and-iboutlet", "type": "article" }]
                        },
                        {
                            "title": "Using Auto Layout",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Constraints", "Adaptive Layout", "Stack Views"],
                            "description": "Auto Layout is a constraint‑based layout system that allows your UI to adapt to different screen sizes, orientations, and dynamic type changes. Constraints define relationships between views: e.g., the leading edge of a label should be 20 points from the superview's leading edge. You can add constraints using Interface Builder's constraint tools, or programmatically with `NSLayoutConstraint`. A common mistake is adding ambiguous constraints (the system doesn't know how to position a view) or conflicting constraints. Use the 'Add New Constraints' button to pin edges, width, height, and centre. Stack views (`UIStackView`) simplify layouts by automatically managing constraints for their arranged subviews – just set axis, spacing, and alignment. Auto Layout also supports size classes, allowing you to customise layouts for compact (iPhone portrait) vs regular (iPad) widths. Learning Auto Layout is essential for creating apps that look great on all devices, from the smallest iPhone to the largest iPad.",
                            "whatToSearch": "iOS Auto Layout constraints tutorial",
                            "resources": [{ "title": "Auto Layout", "url": "https://www.geeksforgeeks.org/auto-layout-in-ios/", "type": "article" }]
                        }
                    ]
                },
                {
                    "title": "Working with Common UI Elements",
                    "goals": ["mobile-dev"],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": ["UILabel", "UIButton", "UITextField", "UIImageView", "UIStackView"],
                    "whatToSearch": "iOS UILabel UIButton UITextField UIStackView tutorial",
                    "preparationIntro": {
                        "intro": "UILabel displays text, UIButton handles taps, UITextField captures input. UIImageView shows images. UIStackView arranges views in rows or columns.",
                        "points": ["UILabel, UIButton, UITextField for basics.", "UIImageView for images.", "UIStackView for automatic layout."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Add and configure views",
                            "description": "Open a storyboard and drag a `UILabel`, `UIButton`, and `UITextField` onto the view. In the attributes inspector, set the label's text to 'Name:' and the button's title to 'Submit'. For the text field, set a placeholder like 'Enter your name'. In the assistant editor, create outlets for the label and text field, and an action for the button. In the button action, set the label's text to whatever the text field contains, e.g., `greetingLabel.text = \"Hello, \\(nameTextField.text!)\"`. Run and test. This shows how to capture user input and update the UI. You can also customise fonts, colors, and borders. By the end, you'll be comfortable with these three core controls.",
                            "whatToSearch": "iOS UILabel UIButton UITextField example",
                            "resources": [{ "title": "UI Elements", "url": "https://developer.apple.com/documentation/uikit/views_and_controls" }]
                        },
                        {
                            "title": "Use UIStackView",
                            "description": "In the same storyboard, select the three views (label, text field, button) and click the 'Stack' button (the one with a horizontal line) in the Auto Layout bar. This embeds them in a `UIStackView`. In the attributes inspector, set the stack view's axis to Vertical, spacing to 8, and alignment to Fill. Then add constraints to pin the stack view to the edges (e.g., leading, trailing, top). Now the layout automatically adjusts to different screen sizes. You can also nest stack views for complex layouts. Experiment with adding more views or changing distribution. This drastically reduces the number of constraints needed and makes the layout resilient to changes.",
                            "whatToSearch": "UIStackView iOS tutorial",
                            "resources": [{ "title": "StackView", "url": "https://www.hackingwithswift.com/example-code/uikit/what-is-a-uistackview" }]
                        }
                    ],
                    "resources": [{ "title": "UI Elements", "url": "https://developer.apple.com/documentation/uikit/views_and_controls", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Using UILabel, UIButton, UITextField",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Displaying Text", "Handling Taps", "User Input"],
                            "description": "UILabel is used to display static or dynamic text. You can set its `text` property, control `numberOfLines`, and adjust alignment. UIButton is the primary way to handle user taps; you can set titles, images, and background colors. Buttons send actions (IBAction) when tapped, which you can connect to code. UITextField allows user text input; it provides a delegate (`UITextFieldDelegate`) for handling editing events like return key or validation. You can also customise its keyboard type, secure text entry, and placeholder. A common practice is to use `@IBOutlet` for these elements to update them, and `@IBAction` for button taps. For text fields, you may need to dismiss the keyboard when the user taps return or outside the field – use `resignFirstResponder()`. Mastering these three controls gives you the foundation for most interactive apps.",
                            "whatToSearch": "UILabel UIButton UITextField Swift",
                            "resources": [{ "title": "Basic Views", "url": "https://www.hackingwithswift.com/read/0/11/uibutton", "type": "article" }]
                        },
                        {
                            "title": "Using UIImageView",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Displaying Images", "Content Modes", "Image Caching"],
                            "description": "UIImageView displays images. You can set its `image` property to a `UIImage` loaded from the asset catalog or from a file. The `contentMode` property determines how the image scales within the view: `scaleAspectFit` keeps the entire image visible (may leave empty space), `scaleAspectFill` fills the view but may crop the image. For remote images, you would typically use `URLSession` to download the data and then create a `UIImage`; however, for production apps, use a library like `SDWebImage` or `Kingfisher` that handles caching and loading asynchronously. `UIImageView` can also be interactive – set `isUserInteractionEnabled = true` and add a tap gesture recognizer if you need it to respond to taps. Remember to use the asset catalog for app icons and standard images; it automatically optimises for different screen scales (1x, 2x, 3x). After this, you'll be able to display images in your app and understand how to handle scaling.",
                            "whatToSearch": "UIImageView contentMode image loading",
                            "resources": [{ "title": "ImageView", "url": "https://www.geeksforgeeks.org/uiimageview-in-ios/", "type": "article" }]
                        },
                        {
                            "title": "Handling Keyboard and UITextField",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Keyboard Management", "TextField Delegate", "Dismissal"],
                            "description": "When a `UITextField` becomes first responder, the keyboard appears. To dismiss it, you can call `resignFirstResponder()` on the text field. Typically, you'd do this in a button action or when the user taps the return key. To handle the return key, implement `UITextFieldDelegate` and the method `textFieldShouldReturn(_:)`, where you call `textField.resignFirstResponder()` and return `true`. You also need to handle the keyboard covering the text field: observe `UIResponder.keyboardWillShowNotification` and `keyboardWillHideNotification` to adjust your view's insets or scroll the active field into view. This is often done with a scroll view. A common helper is to add a tap gesture to the view to dismiss the keyboard: `view.endEditing(true)`. For forms with multiple text fields, use the `return` key to navigate to the next field. Mastering keyboard handling is essential because poor keyboard management leads to a frustrating user experience.",
                            "whatToSearch": "iOS keyboard dismiss UITextField delegate",
                            "resources": [{ "title": "Keyboard", "url": "https://developer.apple.com/documentation/uikit/uiresponder", "type": "documentation" }]
                        },
                        {
                            "title": "Using UIStackView",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Auto Layout Helper", "Dynamic Layout", "Composition"],
                            "description": "UIStackView is a non‑rendering view that manages the layout of its arranged subviews automatically. You set the `axis` (horizontal or vertical), `spacing` between views, `alignment` (how views align along the perpendicular axis), and `distribution` (how they fill the space). Stack views can be nested to create complex layouts with minimal constraints. They are especially powerful for forms, toolbars, and card layouts. For example, to create a vertical list of label‑textfield pairs, you can embed each pair in a horizontal stack view, then embed those in a vertical stack view. Stack views also adapt to dynamic type and content changes – adding or removing arranged subviews triggers an automatic layout update. A common pitfall is forgetting that the stack view itself needs constraints to define its position and size (unless it's inside another stack view). Learning to use stack views reduces constraint complexity and makes your UI code more maintainable.",
                            "whatToSearch": "UIStackView iOS tutorial",
                            "resources": [{ "title": "StackView", "url": "https://www.hackingwithswift.com/example-code/uikit/what-is-a-uistackview", "type": "article" }]
                        }
                    ]
                }
            ]
        },
        {
            "section": 2,
            "title": "Navigation, Table Views & Data Persistence",
            "description": "Moving Between Screens, Displaying Lists, UserDefaults, Core Data, and File I/O",
            "topics": [
                {
                    "title": "Implementing Navigation",
                    "goals": ["mobile-dev"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Building Navigation Stacks", "Storyboard Segues", "Data Passing Techniques", "Tab Bar Interfaces"],
                    "whatToSearch": "iOS UINavigationController segue navigation tutorial",
                    "preparationIntro": {
                        "intro": "UINavigationController provides a navigation bar and back button. Use segues for storyboard transitions. Pass data via prepare(for:sender:) or dependency injection.",
                        "points": ["UINavigationController = nav stack.", "Segues for storyboard transitions.", "prepare(for:sender:) to pass data."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Embed your view controller in a navigation controller",
                            "description": "Open your storyboard and select the initial view controller. In the Xcode menu, choose Editor → Embed In → Navigation Controller. This wraps your view controller inside a `UINavigationController`. You'll see a navigation bar appear at the top of the screen. You can now add bar button items to the navigation bar by dragging a `UIBarButtonItem` onto it. In code, you can push new view controllers using `navigationController?.pushViewController(_:animated:)` or via segues. After this step, you'll have a working navigation stack with a back button automatically provided when you push another screen.",
                            "whatToSearch": "UINavigationController embed storyboard",
                            "resources": [{ "title": "Navigation", "url": "https://developer.apple.com/documentation/uikit/uinavigationcontroller" }]
                        },
                        {
                            "title": "Create a segue and pass data to the destination",
                            "description": "In your storyboard, control‑drag from a button (or table view cell) to another view controller. Choose 'Show' (push) as the segue type. Give the segue an identifier in the attributes inspector, e.g., `showDetail`. In your source view controller, override `prepare(for:sender:)`. Use `segue.identifier` to identify which segue is being performed, then access `segue.destination` (cast to the appropriate class) and set properties on it. For example: `if let detailVC = segue.destination as? DetailViewController { detailVC.item = selectedItem }`. This is the standard way to pass data forward. After this step, you'll be able to push a new screen and pass any necessary data to it.",
                            "whatToSearch": "iOS segue prepare for sender data passing",
                            "resources": [{ "title": "Segues", "url": "https://www.hackingwithswift.com/read/1/5/building-a-detail-screen" }]
                        },
                        {
                            "title": "Implement an unwind segue to return data",
                            "description": "Add an `@IBAction` method in the view controller you want to return to, with a parameter of type `UIStoryboardSegue`. For example: `@IBAction func unwindToMain(segue: UIStoryboardSegue) { ... }`. In the storyboard of the source view controller, control‑drag from a button (or the view controller's exit icon) to the Exit icon and choose the unwind action. You can then access the source view controller from the segue and retrieve any data you need. This allows you to pass data back when popping or dismissing a screen. After this step, you'll understand bidirectional data flow between screens.",
                            "whatToSearch": "iOS unwind segue tutorial",
                            "resources": [{ "title": "Unwind Segues", "url": "https://developer.apple.com/library/archive/featuredarticles/ViewControllerPGforiPhoneOS/UsingSegues.html" }]
                        },
                        {
                            "title": "Set up a tab bar controller for multiple top-level sections",
                            "description": "In your storyboard, add a `UITabBarController` from the object library. Set it as the initial view controller. Control‑drag from the tab bar controller to other view controllers to create relationship segues (the 'view controllers' relationship). This adds them as tabs. Customize each tab's bar item by selecting the item in the view controller's navigation bar (or tab bar item) and setting its title and image. You can also embed each view controller in its own navigation controller if you need push navigation inside a tab. After this step, you'll have a tab‑based interface common in many apps.",
                            "whatToSearch": "UITabBarController setup storyboard",
                            "resources": [{ "title": "Tab Bar", "url": "https://developer.apple.com/documentation/uikit/uitabbarcontroller" }]
                        }
                    ],
                    "resources": [{ "title": "Navigation", "url": "https://developer.apple.com/documentation/uikit/uinavigationcontroller", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Using UINavigationController",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Navigation Stack Management", "Push and Pop", "Bar Customization"],
                            "description": "`UINavigationController` manages a stack of view controllers, giving you a navigation bar with a back button and a title area. You push new view controllers onto the stack with `pushViewController(_:animated:)` and pop them with `popViewController(animated:)` or via the back button. The navigation controller also provides a `navigationBar` that you can customise – set its `titleTextAttributes`, bar tint color, or add bar button items to the top‑level view controllers. For storyboard projects, embedding the initial controller in a navigation controller automatically creates the navigation stack and makes push segues available. One common mistake is to push a view controller that is already on the stack, causing an infinite loop. Always ensure you're creating a new instance. After mastering `UINavigationController`, you can build hierarchical apps like settings screens, mail apps, or any list‑detail workflow.",
                            "whatToSearch": "UINavigationController push pop tutorial",
                            "resources": [{ "title": "Navigation Controller", "url": "https://www.geeksforgeeks.org/uinavigationcontroller-in-ios/", "type": "article" }]
                        },
                        {
                            "title": "Performing Segues",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Storyboard Transitions", "Segue Identifiers", "Unwind Segues"],
                            "description": "Segues are visual connectors in a storyboard that define transitions between view controllers. The most common segue type for navigation stacks is 'Show' (push), which requires a `UINavigationController`. Other types include 'Present Modally', 'Present As Popover', etc. To trigger a segue programmatically, call `performSegue(withIdentifier:sender:)`. You can pass the `sender` (often the object that initiated the segue) to be used in `prepare(for:sender:)`. Unwind segues let you go back and optionally pass data to the previous screen. To create one, define an `@IBAction` method in the destination view controller with a `UIStoryboardSegue` parameter, then control‑drag from a button to the exit icon. Unwind segues are more reliable than popping manually because they automatically handle the correct navigation flow. After this subtopic, you'll be able to design clean transitions between screens and handle both forward and backward data flow.",
                            "whatToSearch": "iOS storyboard segues and unwind segues",
                            "resources": [{ "title": "Segues", "url": "https://www.hackingwithswift.com/read/1/5/building-a-detail-screen", "type": "article" }]
                        },
                        {
                            "title": "Passing Data Between Views",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Dependency Injection", "Closures", "Delegates"],
                            "description": "Passing data forward is typically done in `prepare(for:sender:)` by setting properties on the destination view controller. For example, if you have a list of items and a detail screen, you set `detailViewController.item = selectedItem`. This is a form of dependency injection – the destination gets its data before it appears. To pass data back, you have several options: delegates, closures, or unwind segues. Delegates are common when the source needs to know about actions in the child (e.g., a custom delegate protocol). Closures are simpler: the child view controller stores a callback (like `var onSave: ((String) -> Void)?`) and calls it when done. Avoid using singletons or shared managers for passing data, as they can lead to tight coupling and hard‑to‑trace bugs. After learning this, you'll be able to manage data flow in any navigation scenario, keeping your view controllers loosely coupled and testable.",
                            "whatToSearch": "iOS pass data between view controllers delegate closure",
                            "resources": [{ "title": "Data Passing", "url": "https://www.geeksforgeeks.org/how-to-pass-data-between-view-controllers-in-ios/", "type": "article" }]
                        },
                        {
                            "title": "Using UITabBarController",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Tab Bar Interfaces", "Relationship Segues", "Tab Customization"],
                            "description": "`UITabBarController` provides a tab bar at the bottom of the screen that lets users switch between different top‑level view controllers. You set its `viewControllers` array (either in code or via relationship segues in a storyboard). Each view controller can be a plain `UIViewController`, but often you'll embed each one in its own `UINavigationController` so that you get a navigation bar and push behavior inside each tab. You can customise the tab bar items by setting the `tabBarItem` property with a title, image, and selected image. The selected view controller is managed automatically when the user taps a tab. A common pattern is to combine tab bars with navigation controllers – this is used in many apps like Instagram, where each tab has its own navigation stack. After this subtopic, you'll be able to create multi‑section apps that feel native and intuitive.",
                            "whatToSearch": "iOS UITabBarController tutorial",
                            "resources": [{ "title": "Tab Bar", "url": "https://developer.apple.com/documentation/uikit/uitabbarcontroller", "type": "documentation" }]
                        }
                    ]
                },
                {
                    "title": "Using UITableView",
                    "goals": ["mobile-dev"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["List Interfaces", "Data Source Pattern", "Cell Reusability", "Custom Cells"],
                    "whatToSearch": "iOS UITableView DataSource Delegate tutorial",
                    "preparationIntro": {
                        "intro": "UITableView displays scrollable lists. Implement numberOfRowsInSection and cellForRowAt (DataSource). Implement didSelectRowAt (Delegate). Use default or custom cells.",
                        "points": ["UITableView for lists.", "DataSource provides data.", "Delegate handles selection."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Set up a table view with basic data source",
                            "description": "Drag a `UITableView` onto your view controller in the storyboard. Set its constraints to fill the view. Connect the table view to an `@IBOutlet` in your view controller. Set the view controller as the table view's `dataSource` and `delegate` (either in storyboard by control‑dragging or in `viewDidLoad`). Implement `numberOfRowsInSection` and `cellForRowAt`. In `cellForRowAt`, dequeue a cell using `dequeueReusableCell(withIdentifier:for:)` after registering a cell class or prototype cell. For a prototype cell, set its reuse identifier in the storyboard. Return the configured cell. Run the app – you'll see a list of rows.",
                            "whatToSearch": "UITableView data source implementation",
                            "resources": [{ "title": "TableView", "url": "https://developer.apple.com/documentation/uikit/uitableview" }]
                        },
                        {
                            "title": "Handle row selection and navigation",
                            "description": "Add `tableView(_:didSelectRowAt:)` to your delegate. Inside, you can optionally deselect the row with `tableView.deselectRow(at:animated:)`. Then perform a segue or push a new view controller. If using segues, you can pass the selected item in `prepare(for:sender:)`. You can also customise the accessory type of the cell (e.g., disclosure indicator) by setting `cell.accessoryType = .disclosureIndicator` in `cellForRowAt`. After this step, you'll be able to respond to user taps and navigate to details.",
                            "whatToSearch": "UITableView didSelectRowAt navigation",
                            "resources": [{ "title": "DataSource", "url": "https://www.hackingwithswift.com/example-code/uikit/how-to-create-a-uitableview-using-a-custom-uitableviewcell" }]
                        },
                        {
                            "title": "Create a custom table view cell",
                            "description": "Create a new Cocoa Touch Class subclassing `UITableViewCell`. In the storyboard, select the prototype cell and set its custom class to your new class. Add labels, images, or other views to the cell. Create `@IBOutlet` connections to those views in the custom cell class. In `cellForRowAt`, cast the dequeued cell to your custom class and set its properties. For example, `cell.titleLabel.text = items[indexPath.row].title`. This keeps your cell configuration clean and reusable. After this step, you'll be able to design rich list items with custom layouts.",
                            "whatToSearch": "UITableView custom cell storyboard",
                            "resources": [{ "title": "Custom Cells", "url": "https://www.geeksforgeeks.org/custom-uitableviewcell-in-ios/", "type": "article" }]
                        },
                        {
                            "title": "Add sections and headers to your table view",
                            "description": "Implement `numberOfSections(in:)` to return the number of sections. In `numberOfRowsInSection`, use the section parameter to return the correct count. Implement `titleForHeaderInSection` or `viewForHeaderInSection` to provide header titles or custom views. For example, you can group items by date or category. After this, you'll be able to build multi‑section lists like settings screens or grouped data.",
                            "whatToSearch": "UITableView sections headers",
                            "resources": [{ "title": "Table View Sections", "url": "https://developer.apple.com/documentation/uikit/views_and_controls/table_views/creating_a_table_view_with_sections" }]
                        }
                    ],
                    "resources": [{ "title": "TableView", "url": "https://developer.apple.com/documentation/uikit/uitableview", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Creating Table Views",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Table View Setup", "Style and Sections", "Storyboard Integration"],
                            "description": "A `UITableView` displays a scrollable, vertically arranged list of data. You can add it to a storyboard by dragging it onto a view controller, or create it programmatically. The table view has two main styles: `.plain` (continuous list) and `.grouped` (sections with spacing). You configure sections by implementing `numberOfSections` and using the section index in `numberOfRowsInSection`. Headers and footers can be added with `titleForHeaderInSection` or custom views via `viewForHeaderInSection`. For dynamic content, you need to set the `dataSource` and `delegate`. A common mistake is to forget to set the reuse identifier or to register the cell class, leading to crashes. After learning this, you'll be able to add a list to any screen and understand the core concepts behind `UITableView`.",
                            "whatToSearch": "UITableView iOS tutorial",
                            "resources": [{ "title": "TableView Basics", "url": "https://www.geeksforgeeks.org/uitableview-in-ios/", "type": "article" }]
                        },
                        {
                            "title": "Implementing DataSource and Delegate",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Data Source Methods", "Delegate Methods", "Reuse Queue"],
                            "description": "The data source provides the data: `numberOfRowsInSection` returns the number of rows, `cellForRowAt` returns a configured cell. Always dequeue cells with `dequeueReusableCell(withIdentifier:for:)` to reuse cells for performance – the system recycles cells that scroll offscreen. The delegate handles user interaction and appearance: `didSelectRowAt` for selection, `heightForRowAt` for variable heights, `willDisplay` for tracking visibility. For iOS 13+, you can use `UITableViewDiffableDataSource` which simplifies updates by handling animations automatically. A common pitfall is not calling `register(_:forCellReuseIdentifier:)` or setting the reuse identifier in the storyboard, which causes crashes. After mastering this, you'll be able to build efficient, dynamic lists.",
                            "whatToSearch": "UITableView DataSource Delegate Swift",
                            "resources": [{ "title": "DataSource", "url": "https://www.hackingwithswift.com/example-code/uikit/how-to-create-a-uitableview-using-a-custom-uitableviewcell", "type": "article" }]
                        },
                        {
                            "title": "Creating Custom Cells",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Cell Subclassing", "Interface Builder", "Configuration"],
                            "description": "Custom cells let you display more than just text. Subclass `UITableViewCell` and add the views you need – labels, image views, buttons, etc. In the storyboard, design the cell's layout and connect outlets to your subclass. In `cellForRowAt`, cast the dequeued cell to your custom class and set its properties. This keeps the view controller clean because the cell handles its own appearance. You can also create cells programmatically, but using storyboards or xibs is more visual. Remember to set the reuse identifier and register the cell (if using xib, call `register(_:forCellReuseIdentifier:)`). A best practice is to provide a `configure(with:)` method on the cell to populate it with data. After this, you'll be able to create sophisticated list items that match your app's design.",
                            "whatToSearch": "UITableView custom cell tutorial",
                            "resources": [{ "title": "Custom Cells", "url": "https://www.geeksforgeeks.org/custom-uitableviewcell-in-ios/", "type": "article" }]
                        }
                    ]
                },
                {
                    "title": "Using UserDefaults",
                    "goals": ["mobile-dev"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Persistent Preferences", "Key‑Value Storage", "Codable Integration"],
                    "whatToSearch": "iOS UserDefaults key-value storage tutorial",
                    "preparationIntro": {
                        "intro": "UserDefaults stores small key-value data (settings, preferences). Synchronous API. Use for app settings, not large data.",
                        "points": ["UserDefaults for settings.", "Keys are strings.", "Store primitives and Data."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Save and retrieve simple values",
                            "description": "Use `UserDefaults.standard` to access the standard user defaults database. Save a value with `set(_:forKey:)`. For example: `UserDefaults.standard.set(true, forKey: \"isFirstLaunch\")`. Read it back using the appropriate method: `let isFirstLaunch = UserDefaults.standard.bool(forKey: \"isFirstLaunch\")`. You can store strings, integers, booleans, floats, doubles, dates, and data. Remember to use a consistent key naming convention (e.g., \"com.yourapp.settingName\") to avoid conflicts. After this step, you'll be able to store simple user preferences that persist across app launches.",
                            "whatToSearch": "UserDefaults save read Swift",
                            "resources": [{ "title": "UserDefaults", "url": "https://developer.apple.com/documentation/foundation/userdefaults" }]
                        },
                        {
                            "title": "Store Codable objects",
                            "description": "For complex settings, encode your custom struct to `Data` using `JSONEncoder`, then store the data in `UserDefaults`. Example: `let data = try JSONEncoder().encode(mySettings); UserDefaults.standard.set(data, forKey: \"settings\")`. To retrieve, decode: `if let data = UserDefaults.standard.data(forKey: \"settings\") { let settings = try JSONDecoder().decode(Settings.self, from: data) }`. Always handle decoding errors gracefully (e.g., provide a default value). This technique is great for storing a small object like user preferences. After this step, you'll be able to persist structured data without needing a full database.",
                            "whatToSearch": "UserDefaults Codable JSONEncoder",
                            "resources": [{ "title": "UserDefaults Basics", "url": "https://www.hackingwithswift.com/example-code/system/how-to-save-user-settings-using-userdefaults" }]
                        },
                        {
                            "title": "Store sensitive data using Keychain",
                            "description": "`UserDefaults` is not encrypted, so never store passwords, tokens, or other sensitive data there. Use the Keychain instead. You can use Apple's `Security` framework directly, or a wrapper like `KeychainSwift`. For example, with `KeychainSwift`: `let keychain = KeychainSwift(); keychain.set(\"myToken\", forKey: \"authToken\")`. The Keychain is encrypted and stays even after app deletion. You'll need to add the Keychain Sharing entitlement if you want to share data between apps or extensions. After this step, you'll understand how to securely store credentials.",
                            "whatToSearch": "iOS Keychain secure storage tutorial",
                            "resources": [{ "title": "Keychain", "url": "https://developer.apple.com/documentation/security/keychain_services", "type": "documentation" }]
                        }
                    ],
                    "resources": [{ "title": "UserDefaults", "url": "https://developer.apple.com/documentation/foundation/userdefaults", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Storing Simple Data",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Persistent Storage", "Synchronous API", "Use Cases"],
                            "description": "`UserDefaults` is a lightweight key‑value store for user preferences, settings, and small amounts of data. It's synchronous – reading and writing happen immediately, so avoid using it on the main thread for large data. You can store `String`, `Int`, `Bool`, `Float`, `Double`, `Date`, `Data`, and `Array`/`Dictionary` of those types. Common use cases: whether the user has seen a tutorial, the last selected tab, or app theme. To organise keys, consider using an enum with a static property for each key, e.g., `static let isFirstLaunch = \"isFirstLaunch\"`. Never store sensitive data here – it's stored in plain text in the app's preferences. After understanding this, you'll know when to use `UserDefaults` and when to reach for a more robust solution like Core Data or the Keychain.",
                            "whatToSearch": "UserDefaults iOS save load",
                            "resources": [{ "title": "UserDefaults Basics", "url": "https://www.hackingwithswift.com/example-code/system/how-to-save-user-settings-using-userdefaults", "type": "article" }]
                        },
                        {
                            "title": "Storing Codable Objects",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Custom Objects", "JSON Encoding", "Decoding"],
                            "description": "You can store your own structs or classes in `UserDefaults` by converting them to `Data` using `JSONEncoder`. The object must conform to `Codable`. After encoding, you store the `Data` object. When reading, you attempt to decode back. Because `UserDefaults` can only store a limited set of types, this is the only way to persist custom objects. For example, `let settings = Settings(theme: .dark, notificationsEnabled: true); let data = try? JSONEncoder().encode(settings); UserDefaults.standard.set(data, forKey: \"settings\")`. Later: `if let data = UserDefaults.standard.data(forKey: \"settings\"), let savedSettings = try? JSONDecoder().decode(Settings.self, from: data) { use savedSettings }`. Always provide a default if decoding fails. This technique is suitable for small objects (like app settings), not for large lists or complex graphs.",
                            "whatToSearch": "UserDefaults Codable JSONEncoder Swift",
                            "resources": [{ "title": "UserDefaults Codable", "url": "https://www.hackingwithswift.com/example-code/system/how-to-save-user-settings-using-userdefaults", "type": "article" }]
                        },
                        {
                            "title": "Using Keychain for Sensitive Data",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Secure Storage", "Keychain Services", "Credentials"],
                            "description": "The Keychain is the right place for passwords, tokens, and any sensitive data. It's encrypted and protected by the device's security. The `Security` framework provides C‑based APIs (`SecItemAdd`, `SecItemCopyMatching`, etc.), which can be cumbersome. Many developers use third‑party wrappers like `KeychainSwift` or `Valet` for a simpler Swift interface. For example, with `KeychainSwift`: `keychain.set(\"myToken\", forKey: \"token\")` and `let token = keychain.get(\"token\")`. Keychain items survive app deletion and can be shared across apps from the same developer using access groups. When storing passwords, consider using the `kSecAttrAccessible` attribute to control when the item is available (e.g., after first unlock). After learning this, you'll be able to securely handle authentication tokens and other sensitive information.",
                            "whatToSearch": "iOS Keychain Swift tutorial",
                            "resources": [{ "title": "Keychain", "url": "https://developer.apple.com/documentation/security/keychain_services", "type": "documentation" }]
                        }
                    ]
                },
                {
                    "title": "Using Core Data",
                    "goals": ["mobile-dev"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Object Graph", "Persistent Storage", "Managed Objects", "CRUD"],
                    "whatToSearch": "iOS Core Data NSManagedObjectContext tutorial",
                    "preparationIntro": {
                        "intro": "Core Data is Apple's object graph and persistence framework. Define entities in the model editor. Use NSManagedObjectContext for CRUD.",
                        "points": ["Core Data = local database.", "Entities and relationships in model.", "NSManagedObjectContext for operations."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Set up Core Data stack",
                            "description": "When creating a new Xcode project, check 'Use Core Data' – this adds a `.xcdatamodeld` file and boilerplate code for the persistent container. Alternatively, add Core Data manually: create a model file, then in your app delegate, create an `NSPersistentContainer`. The container loads the model and creates the persistent store. Access the main context via `container.viewContext`. For background operations, use `container.performBackgroundTask { context in ... }`. After this step, you'll have a working Core Data stack.",
                            "whatToSearch": "Core Data NSPersistentContainer setup",
                            "resources": [{ "title": "Core Data", "url": "https://developer.apple.com/documentation/coredata" }]
                        },
                        {
                            "title": "Define entities and generate managed object subclasses",
                            "description": "Open the `.xcdatamodeld` file. Add an entity (e.g., `Person`) and attributes (e.g., `name: String`, `age: Int32`). You can also create relationships. In the inspector, set the code generation to 'Class Definition' to let Xcode automatically generate the `NSManagedObject` subclasses, or manually generate them via Editor → Create NSManagedObject Subclass. These subclasses give you type‑safe access to your entities. After this step, you'll have a model that represents your data.",
                            "whatToSearch": "Core Data entity relationship",
                            "resources": [{ "title": "Entities", "url": "https://www.hackingwithswift.com/read/38/2/creating-an-nsmanagedobject-subclass", "type": "article" }]
                        },
                        {
                            "title": "Perform CRUD operations",
                            "description": "Insert: `let person = Person(context: context)`. Fetch: create an `NSFetchRequest<Person>`, optionally add a predicate, then `try context.fetch(request)`. Update: modify the object's properties (the context tracks changes). Delete: `context.delete(person)`. To persist, call `try context.save()`. Always handle errors with `do‑try‑catch`. For table views, consider using `NSFetchedResultsController` to automatically update the UI when data changes. After this step, you'll be able to store and retrieve data in Core Data.",
                            "whatToSearch": "Core Data CRUD fetch save delete",
                            "resources": [{ "title": "CRUD", "url": "https://www.geeksforgeeks.org/crud-operations-in-core-data-ios/", "type": "article" }]
                        }
                    ],
                    "resources": [{ "title": "Core Data", "url": "https://developer.apple.com/documentation/coredata", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Setting up Core Data",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Persistent Container", "Model Editor", "Stack Configuration"],
                            "description": "Core Data is Apple's object graph and persistence framework. Setting up involves creating a `.xcdatamodeld` file (the model) and an `NSPersistentContainer`. The container loads the model and initialises the persistent store coordinator, managed object model, and managed object context. You access the main context via `container.viewContext`. For background work, use `container.performBackgroundTask` which gives you a separate context. A common mistake is not calling `save()` after making changes, which means data won't persist. Also, ensure you load the persistent store correctly – errors can occur if the model doesn't match the store. After this, you'll have a solid foundation for any Core Data–based app.",
                            "whatToSearch": "Core Data setup NSPersistentContainer",
                            "resources": [{ "title": "Core Data Setup", "url": "https://www.geeksforgeeks.org/core-data-in-ios/", "type": "article" }]
                        },
                        {
                            "title": "Creating Entities and Attributes",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Data Modeling", "Relationships", "Code Generation"],
                            "description": "In the Core Data model editor, you define entities (like tables), attributes (like columns), and relationships. Each entity is represented by an `NSManagedObject` subclass. You can add attributes with types like String, Int32, Date, Boolean, etc. Relationships can be to‑one or to‑many; set inverse relationships to maintain consistency. You can also set constraints to enforce uniqueness. The code generation setting (Class Definition) automatically creates the Swift classes for you, which is convenient. A best practice is to use scalar types (e.g., `Int32` instead of `NSNumber`) and mark attributes as optional if they can be nil. After this step, you'll be able to design a data model that fits your app's needs.",
                            "whatToSearch": "Core Data entity relationship attributes",
                            "resources": [{ "title": "Entities", "url": "https://www.hackingwithswift.com/read/38/2/creating-an-nsmanagedobject-subclass", "type": "article" }]
                        },
                        {
                            "title": "Performing CRUD Operations",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Insert", "Fetch", "Update", "Delete", "NSFetchedResultsController"],
                            "description": "CRUD in Core Data is done through a managed object context. To create an object, call `NSEntityDescription.insertNewObject(forEntityName:into:)` or simply initialise the generated subclass with `Person(context: context)`. Fetching requires an `NSFetchRequest` – you can set `sortDescriptors` and `predicate`. To update, just modify the object's properties; the context tracks changes. Delete with `context.delete(object)`. Finally, call `context.save()` to commit. For efficient updates with table views, use `NSFetchedResultsController` – it automatically watches changes and informs the delegate. A common issue is forgetting that `NSManagedObjectContext` is not thread‑safe; always use the context on the thread it was created on. After this, you'll be able to implement full data persistence in your app.",
                            "whatToSearch": "Core Data fetch request delete save",
                            "resources": [{ "title": "CRUD", "url": "https://www.geeksforgeeks.org/crud-operations-in-core-data-ios/", "type": "article" }]
                        }
                    ]
                },
                {
                    "title": "Working with Files",
                    "goals": ["mobile-dev"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["File Manager", "Sandbox Directories", "Codable Files", "CloudKit", "SwiftData"],
                    "whatToSearch": "iOS FileManager sandbox CloudKit SwiftData tutorial",
                    "preparationIntro": {
                        "intro": "Use FileManager for file I/O in the app sandbox. CloudKit syncs data to iCloud. SwiftData (iOS 17+) is the modern alternative to Core Data.",
                        "points": ["FileManager for Documents, Caches.", "CloudKit for iCloud sync.", "SwiftData for modern persistence."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Read and write files in the sandbox",
                            "description": "Use `FileManager.default` to locate directories: `let documentsURL = FileManager.default.urls(for: .documentDirectory, in: .userDomainMask).first!`. To write data, create a file URL: `let fileURL = documentsURL.appendingPathComponent(\"data.json\")`. Write with `try data.write(to: fileURL)`. Read with `let data = try Data(contentsOf: fileURL)`. The Documents directory is for user data that should persist. The Caches directory is for temporary data that can be recreated. Always handle errors with `do‑try‑catch`. After this step, you'll be able to save and load files in your app.",
                            "whatToSearch": "iOS FileManager read write file",
                            "resources": [{ "title": "File System", "url": "https://developer.apple.com/documentation/foundation/filemanager" }]
                        },
                        {
                            "title": "Store Codable objects as JSON files",
                            "description": "Convert your Codable object to `Data` using `JSONEncoder`, then write it to a file. For example: `let data = try JSONEncoder().encode(myObject); try data.write(to: fileURL)`. To read: `let data = try Data(contentsOf: fileURL); let object = try JSONDecoder().decode(MyType.self, from: data)`. This is perfect for configuration files, cached API responses, or any structured data that you want to manage as a file. After this step, you'll be able to persist complex objects with just a few lines of code.",
                            "whatToSearch": "Swift Codable JSON file",
                            "resources": [{ "title": "File I/O", "url": "https://www.hackingwithswift.com/example-code/system/how-to-read-and-write-json-using-codable" }]
                        },
                        {
                            "title": "Set up CloudKit for iCloud sync",
                            "description": "Enable iCloud capability in your project and select CloudKit. In the CloudKit dashboard, you define record types (similar to Core Data entities). In code, you use `CKContainer.default().privateCloudDatabase` to read/write records. Save a record: `let record = CKRecord(recordType: \"Note\"); record[\"title\"] = \"Hello\"; database.save(record)`. Query with `CKQuery`. CloudKit also supports subscriptions to get notifications when data changes. This allows your app to sync across devices. After this step, you'll be able to add iCloud sync to your app.",
                            "whatToSearch": "CloudKit iOS tutorial",
                            "resources": [{ "title": "CloudKit", "url": "https://developer.apple.com/documentation/cloudkit", "type": "documentation" }]
                        }
                    ],
                    "resources": [{ "title": "File System", "url": "https://developer.apple.com/documentation/foundation/filemanager", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Reading and Writing Files",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["File System Access", "Sandbox Directories", "Error Handling"],
                            "description": "Each iOS app has its own sandbox, limiting file access to its own directories. The most important directories are: Documents – for user‑created data that should be backed up; Caches – for temporary data that can be recreated; tmp – for temporary files that are deleted when the app terminates. Use `FileManager.default.urls(for:in:)` to get the path. For example, `let documentsURL = FileManager.default.urls(for: .documentDirectory, in: .userDomainMask).first!`. Write and read using `Data(contentsOf:)` and `write(to:)`. Always wrap these operations in `do‑try‑catch`. A common pitfall is writing large files on the main thread – offload to a background queue. After this, you'll be able to manage file storage effectively, from caching images to exporting user data.",
                            "whatToSearch": "iOS FileManager sandbox directories",
                            "resources": [{ "title": "File I/O", "url": "https://www.hackingwithswift.com/example-code/system/how-to-read-and-write-json-using-codable", "type": "article" }]
                        },
                        {
                            "title": "Syncing with CloudKit",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["iCloud Storage", "Record Management", "Sync Across Devices"],
                            "description": "CloudKit is Apple's backend‑as‑a‑service that lets you store data in iCloud and sync across devices. You create record types in the CloudKit dashboard (or in code). In your app, you use `CKContainer.default().privateCloudDatabase` for the user's private database. You can save, fetch, and delete records using `CKRecord`. To keep data up‑to‑date, you can set up a `CKQuerySubscription` to get push notifications when data changes. CloudKit also provides a public database for shared data. A great feature is that it integrates with Core Data via `NSPersistentCloudKitContainer`, enabling automatic sync of your Core Data store. However, CloudKit has limits on data storage and requests. After learning this, you'll be able to add cloud sync to your apps without managing a custom server.",
                            "whatToSearch": "iOS CloudKit sync tutorial",
                            "resources": [{ "title": "CloudKit", "url": "https://developer.apple.com/documentation/cloudkit", "type": "documentation" }]
                        },
                        {
                            "title": "Using SwiftData (iOS 17+)",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Modern Persistence", "@Model", "SwiftUI Integration"],
                            "description": "SwiftData is Apple's new persistence framework introduced in iOS 17, designed as a modern replacement for Core Data. It uses Swift macros (`@Model`) to define persistent models, and `ModelContainer`/`ModelContext` for the stack. For example: `@Model class Person { var name: String; var age: Int }`. You create a container with `ModelContainer(for: Person.self)` and a context from the container. Fetching uses `FetchDescriptor`, and you can use `@Query` in SwiftUI views. SwiftData integrates seamlessly with SwiftUI, simplifying data‑driven UIs. It also supports CloudKit sync out of the box. However, it's only available on iOS 17+, so you must consider your deployment target. After this, you'll be ready to use the latest persistence technology in your apps.",
                            "whatToSearch": "SwiftData iOS 17 tutorial",
                            "resources": [{ "title": "SwiftData", "url": "https://developer.apple.com/xcode/swiftdata/", "type": "documentation" }]
                        }
                    ]
                }
            ]
        },

        // =========================================================================
        // PHASE 2: INTERMEDIATE iOS (Weeks 3-4)
        // =========================================================================
        {
            "section": 3,
            "title": "Networking, APIs & Design Patterns",
            "description": "URLSession, JSON, Alamofire, MVC, MVVM, Protocols, Delegation, and Coordinator",
            "topics": [
                {
                    "title": "Making Network Requests",
                    "goals": ["mobile-dev"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Performing HTTP Requests", "Parsing JSON with Codable", "Error Handling Strategies"],
                    "whatToSearch": "iOS URLSession JSON Codable tutorial",
                    "preparationIntro": {
                        "intro": "URLSession is Apple's HTTP client. Use dataTask or async/await. Parse JSON with Codable. Handle errors and loading states.",
                        "points": ["URLSession for HTTP.", "Codable for JSON parsing.", "Run network on background, update UI on main."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Fetch data from a REST API using URLSession with async/await",
                            "description": "Start by creating a simple function that fetches data from a public API (e.g., JSONPlaceholder). Use `URLSession.shared.data(from: url)` – this async method returns a tuple of `(Data, URLResponse)`. Wrap the call in a `do‑try‑catch` block to handle errors. For example: `let (data, _) = try await URLSession.shared.data(from: url)`. Because it's async, you'll call it from a `Task` or from an async function. Ensure you update the UI on the main actor: after getting the data, use `await MainActor.run { ... }` to update your labels or table views. This step teaches you the modern way to make network calls without completion handlers.",
                            "whatToSearch": "URLSession async await Swift",
                            "resources": [{ "title": "URLSession", "url": "https://developer.apple.com/documentation/foundation/urlsession" }]
                        },
                        {
                            "title": "Parse JSON using Codable and handle decoding errors",
                            "description": "Define a struct that conforms to `Codable` that mirrors the JSON structure you expect. For example, for a user: `struct User: Codable { let id: Int; let name: String }`. Then use `JSONDecoder().decode(User.self, from: data)`. If the JSON has different key names, provide a `CodingKeys` enum. Always wrap decoding in a `do‑catch`; in the catch, inspect the error type (e.g., `DecodingError`) to understand what went wrong. Log the error to help debugging. After this step, you'll be able to convert raw JSON into typed Swift objects safely.",
                            "whatToSearch": "Swift Codable JSONDecoder tutorial",
                            "resources": [{ "title": "Codable", "url": "https://www.hackingwithswift.com/articles/119/codable-cheat-sheet" }]
                        },
                        {
                            "title": "Handle network errors and show user‑friendly messages",
                            "description": "Extend your network function to catch `URLError` (network failures like no connection) and `DecodingError` (malformed JSON). In your UI, display appropriate messages – e.g., “No internet connection” or “Something went wrong”. Also, add a loading indicator while the request is in flight. You can use a `@State` variable or a `ProgressView` to show a spinner. Consider adding a retry button for failed requests. This step ensures your app communicates network status clearly, improving user experience.",
                            "whatToSearch": "iOS URLSession error handling user feedback",
                            "resources": [{ "title": "Error Handling", "url": "https://www.geeksforgeeks.org/error-handling-in-swift/", "type": "article" }]
                        }
                    ],
                    "resources": [{ "title": "URLSession", "url": "https://developer.apple.com/documentation/foundation/urlsession", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Using URLSession",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["HTTP Client", "Async/Await", "Configuration"],
                            "description": "`URLSession` is Apple's networking API. It manages HTTP requests, background downloads, caching, and authentication. The simplest way is `URLSession.shared` with `data(from:)` in async/await or `dataTask(with:)` with a completion handler. For example, using async/await: `let (data, _) = try await URLSession.shared.data(from: url)`. You can customise sessions with `URLSessionConfiguration` – e.g., `.ephemeral` for no caching, or `.background` for downloads that continue after the app suspends. For POST requests, you create a `URLRequest` with an `httpBody` and appropriate headers. Always ensure you switch to the main queue when updating UI. A common mistake is to forget that `data(from:)` can throw both network and cancellation errors. After learning this, you'll be able to make any kind of HTTP request and handle responses robustly.",
                            "whatToSearch": "URLSession iOS networking tutorial",
                            "resources": [{ "title": "URLSession Basics", "url": "https://www.geeksforgeeks.org/urlsession-in-ios/", "type": "article" }]
                        },
                        {
                            "title": "Parsing JSON with Codable",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["JSON Decoding", "Coding Keys", "Nested Objects"],
                            "description": "`Codable` is Swift's protocol for encoding and decoding data to/from external representations like JSON. You conform a struct to `Decodable` (or `Codable` for both). The `JSONDecoder` automatically maps JSON keys to property names if they match. If they differ, you define a `CodingKeys` enum with the correct string values. For example: `enum CodingKeys: String, CodingKey { case id = \"userId\", name = \"full_name\" }`. Nested objects are handled by having nested structs that also conform to `Decodable`. Use `decodeIfPresent` for optional keys. Always handle decoding errors; they often indicate a mismatch between your model and the actual JSON. After mastering `Codable`, you'll write clean, type‑safe code for handling API responses.",
                            "whatToSearch": "Swift Codable JSON parsing examples",
                            "resources": [{ "title": "Codable", "url": "https://www.hackingwithswift.com/articles/119/codable-cheat-sheet", "type": "article" }]
                        },
                        {
                            "title": "Handling Network Errors",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Error Propagation", "HTTP Status Codes", "User Experience"],
                            "description": "Network requests can fail for many reasons: no internet, server down, invalid JSON, or authentication failure. In async/await, you catch `URLError` and `DecodingError`. For completion handlers, you receive an `Error?` parameter and a `URLResponse`. Check the `HTTPURLResponse`'s `statusCode` – 200‑299 are success, others are errors. You can present user‑friendly messages based on the error type, e.g., “Check your internet connection” for `.notConnectedToInternet`. Also consider retry logic: you might attempt the request again with exponential backoff. Use `Task` to handle cancellations if the user navigates away. A common pitfall is ignoring errors and crashing on force‑unwrapping optional data. After this subtopic, you'll be able to build resilient apps that handle network failures gracefully.",
                            "whatToSearch": "iOS URLSession error handling best practices",
                            "resources": [{ "title": "Error Handling", "url": "https://www.geeksforgeeks.org/error-handling-in-swift/", "type": "article" }]
                        }
                    ]
                },
                {
                    "title": "Using Third-Party Libraries",
                    "goals": ["mobile-dev"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Integrating Alamofire", "Image Caching with SDWebImage", "Dependency Management"],
                    "whatToSearch": "iOS Alamofire SDWebImage CocoaPods SPM tutorial",
                    "preparationIntro": {
                        "intro": "Alamofire simplifies URLSession. SDWebImage loads and caches remote images. Add via Swift Package Manager or CocoaPods.",
                        "points": ["Alamofire: cleaner HTTP API.", "SDWebImage: image loading and cache.", "SPM or CocoaPods for dependencies."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Add Alamofire using Swift Package Manager",
                            "description": "Open your Xcode project, go to File → Add Package Dependencies. In the search field, paste the Alamofire GitHub URL: `https://github.com/Alamofire/Alamofire`. Choose the version (usually “Up to Next Major”). Xcode will fetch and integrate the package. After it's added, import Alamofire in your code. Then replace your URLSession call with `AF.request(url).responseDecodable(of: MyType.self) { response in … }`. This reduces boilerplate and adds automatic validation, parameter encoding, and logging. After this step, you'll be using Alamofire to simplify networking.",
                            "whatToSearch": "Alamofire Swift Package Manager integration",
                            "resources": [{ "title": "Alamofire", "url": "https://github.com/Alamofire/Alamofire" }]
                        },
                        {
                            "title": "Load remote images with SDWebImage",
                            "description": "Add SDWebImage similarly via SPM (URL: `https://github.com/SDWebImage/SDWebImage`). Import SDWebImage. Then on any `UIImageView`, call `imageView.sd_setImage(with: url, placeholderImage: placeholder)`. SDWebImage handles downloading, caching (memory and disk), and automatically cancels stale requests when the image view recycles. You can also configure the cache size and expiration. After this, you'll be able to load images efficiently without reinventing the wheel.",
                            "whatToSearch": "SDWebImage UIImageView tutorial",
                            "resources": [{ "title": "SDWebImage", "url": "https://github.com/SDWebImage/SDWebImage" }]
                        },
                        {
                            "title": "Compare SPM, CocoaPods, and Carthage",
                            "description": "Create a small project and try adding a library with CocoaPods: install CocoaPods, create a `Podfile`, run `pod install`. Notice the `.xcworkspace` it creates. Then compare with SPM's built‑in integration. Understand the tradeoffs: SPM is integrated into Xcode and is the future, but some libraries only support CocoaPods. CocoaPods gives you a unified workspace, but can sometimes cause dependency conflicts. After this step, you'll know how to choose a dependency manager based on the library's support and your project's needs.",
                            "whatToSearch": "Swift Package Manager vs CocoaPods vs Carthage",
                            "resources": [{ "title": "SPM", "url": "https://developer.apple.com/documentation/xcode/adding-package-dependencies-to-your-app", "type": "documentation" }]
                        }
                    ],
                    "resources": [{ "title": "Alamofire", "url": "https://github.com/Alamofire/Alamofire", "type": "article" }],
                    "subtopics": [
                        {
                            "title": "Using Alamofire for Networking",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["HTTP Client Wrapper", "Request Chaining", "Interceptors"],
                            "description": "Alamofire is a Swift library that wraps `URLSession` with a more expressive API. You make requests with `AF.request(url)`. It supports method chaining for adding headers, parameters, and validation. For JSON, use `.responseDecodable(of: MyType.self)`. It also handles multipart uploads, authentication, and request retry through interceptors. Alamofire is particularly useful when you have many endpoints and need consistent handling (e.g., logging, adding auth tokens). However, for simple apps, native `URLSession` with async/await is often sufficient. A best practice is to create a network layer that uses Alamofire but keeps the rest of the app unaware of it. After learning this, you'll be able to write clean, maintainable networking code.",
                            "whatToSearch": "Alamofire iOS tutorial",
                            "resources": [{ "title": "Alamofire Basics", "url": "https://www.geeksforgeeks.org/alamofire-in-ios/", "type": "article" }]
                        },
                        {
                            "title": "Loading Images with SDWebImage",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Image Caching", "Placeholder Support", "Background Decoding"],
                            "description": "SDWebImage (or Kingfisher) simplifies loading remote images. Its main method is `sd_setImage(with:placeholder:completed:)` on `UIImageView`. It automatically caches images to memory and disk, handles retries, and cancels downloads when the image view is reused (critical in table views). You can also set a placeholder image while loading, and a completion block to handle success/failure. For advanced use, you can customise the cache behaviour, add image transformations, or use it with SwiftUI via a wrapper. A common mistake is not using the image view's built‑in cancellation, leading to flickering images. After this subtopic, you'll be able to efficiently load images in any list or detail view.",
                            "whatToSearch": "SDWebImage iOS tutorial",
                            "resources": [{ "title": "SDWebImage", "url": "https://github.com/SDWebImage/SDWebImage", "type": "article" }]
                        },
                        {
                            "title": "Swift Package Manager vs CocoaPods",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Dependency Management", "Integration Workflows", "Tradeoffs"],
                            "description": "Swift Package Manager (SPM) is Apple's built‑in tool, integrated into Xcode. Adding a package is as simple as File → Add Package Dependencies. No extra setup, and it works well with Xcode's build system. CocoaPods requires installing the tool, creating a `Podfile`, and using `.xcworkspace`. Some libraries, especially older ones, only support CocoaPods. Carthage is a decentralised option that builds binaries, but it's less common now. For new projects, SPM is the recommended choice because of its simplicity and deep Xcode integration. However, if you need to manage dependencies that aren't yet SPM‑compatible, CocoaPods remains valuable. Understanding these tools helps you integrate third‑party code effectively.",
                            "whatToSearch": "SPM vs CocoaPods vs Carthage comparison",
                            "resources": [{ "title": "SPM", "url": "https://developer.apple.com/documentation/xcode/adding-package-dependencies-to-your-app", "type": "documentation" }]
                        }
                    ]
                },
                {
                    "title": "Understanding MVC Pattern",
                    "goals": ["mobile-dev"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Architecture Basics", "Separating Concerns", "Refactoring"],
                    "whatToSearch": "iOS MVC Model View Controller tutorial",
                    "preparationIntro": {
                        "intro": "MVC separates Model (data), View (UI), and Controller (logic). Apple's default pattern. Controllers can become large—MVVM often preferred for complex screens.",
                        "points": ["Model: data and business logic.", "View: UI (Storyboard, views).", "Controller: connects Model and View."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Implement a simple app using MVC",
                            "description": "Create a project with a `ViewController` that shows a list of items. Define a `struct Item` as your model. In the view controller, have an array of `Item`. Use a table view to display them. The view controller acts as the data source and delegate. This is the classic MVC: Model (`Item`), View (table view cells), Controller (the view controller). Notice how the view controller handles both data manipulation and UI updates. After this step, you'll have a working MVC app and can identify the roles.",
                            "whatToSearch": "MVC iOS example",
                            "resources": [{ "title": "MVC", "url": "https://developer.apple.com/library/archive/documentation/General/Conceptual/DevPedia-CocoaCore/MVC.html" }]
                        },
                        {
                            "title": "Identify and refactor a massive view controller",
                            "description": "Take the app you just built and move data fetching logic into a separate `Service` class. Create a `NetworkService` that fetches the items and returns them via a completion closure. In the view controller, call the service and update the array. Also move cell configuration into a custom cell class with a `configure` method. After this, the view controller becomes thinner. This exercise shows you how to avoid the massive view controller antipattern.",
                            "whatToSearch": "iOS massive view controller refactor",
                            "resources": [{ "title": "MVC Tips", "url": "https://www.hackingwithswift.com/articles/11/model-view-viewmodel-mvvm-in-ios", "type": "article" }]
                        }
                    ],
                    "resources": [{ "title": "MVC", "url": "https://developer.apple.com/library/archive/documentation/General/Conceptual/DevPedia-CocoaCore/MVC.html", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Separating Model, View, Controller",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Design Patterns", "Code Organisation", "Testability"],
                            "description": "MVC divides an app into three roles: Model holds data and business logic; View displays UI elements and receives user input; Controller mediates between Model and View. In UIKit, the `UIViewController` is the controller, the storyboard/xib is part of the View, and your custom structs/classes are the Model. The controller sets up the view, handles user actions, and updates the model. A common problem is “Massive View Controller” where the controller grows to thousands of lines. To avoid this, you can move networking, data parsing, and validation out of the controller. You can also use child view controllers for sections. After understanding this separation, you'll be able to structure your app in a maintainable way, making it easier to test and modify.",
                            "whatToSearch": "MVC Model View Controller iOS",
                            "resources": [{ "title": "MVC Basics", "url": "https://www.geeksforgeeks.org/mvc-design-pattern/", "type": "article" }]
                        },
                        {
                            "title": "Avoiding Massive View Controller",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Refactoring", "Single Responsibility", "Extracting Logic"],
                            "description": "Massive View Controller occurs when a single `UIViewController` handles too many responsibilities: data fetching, parsing, formatting, view creation, navigation, and user interaction. To fix it, you extract responsibilities into separate classes: create a `Service` for network calls, a `Formatter` for data presentation, a `ViewModel` for state management (if moving toward MVVM), or use child view controllers for complex sections. You can also use extensions to group related methods. This improves testability and reusability. A common sign that a view controller is too big is when it's hard to find a specific piece of logic or when changes cause unintended side effects. After mastering this, you'll be able to keep your controllers slim and focused.",
                            "whatToSearch": "iOS massive view controller refactoring techniques",
                            "resources": [{ "title": "MVC Tips", "url": "https://www.hackingwithswift.com/articles/11/model-view-viewmodel-mvvm-in-ios", "type": "article" }]
                        }
                    ]
                },
                {
                    "title": "Using MVVM Pattern",
                    "goals": ["mobile-dev"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["ViewModel Creation", "Data Binding", "Testability"],
                    "whatToSearch": "iOS MVVM ViewModel binding tutorial",
                    "preparationIntro": {
                        "intro": "MVVM separates View (UI) from ViewModel (logic and state). ViewModel exposes data; View observes and renders. Use Combine, closures, or manual binding.",
                        "points": ["ViewModel: logic, no UIKit.", "View: observes ViewModel.", "Binding: Combine, closures, or KVO."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create a ViewModel for a user profile screen",
                            "description": "Define a `UserProfileViewModel` class that takes a `User` model and exposes `@Published` properties for the UI: `@Published var name: String`, `@Published var email: String`, `@Published var isLoading: Bool`. In the initialiser, you might fetch data from a service. The ViewModel should not import UIKit – it should be pure business logic and state. This makes it easy to unit test. After this step, you'll have a testable ViewModel that separates UI concerns.",
                            "whatToSearch": "iOS ViewModel MVVM tutorial",
                            "resources": [{ "title": "MVVM", "url": "https://www.hackingwithswift.com/articles/11/model-view-viewmodel-mvvm-in-ios" }]
                        },
                        {
                            "title": "Bind the ViewController to the ViewModel using Combine",
                            "description": "In your view controller, create an instance of the ViewModel. Use `cancellables` to observe the `@Published` properties. For example: `viewModel.$name.sink { [weak self] in self?.nameLabel.text = $0 }.store(in: &cancellables)`. Also subscribe to `$isLoading` to show/hide a progress indicator. When the user taps a button, call a method on the ViewModel (e.g., `viewModel.updateName()`), which can change the state and trigger UI updates automatically. This creates a clean, reactive architecture. After this step, you'll understand how to bind data.",
                            "whatToSearch": "Combine MVVM binding iOS",
                            "resources": [{ "title": "Data Binding", "url": "https://www.hackingwithswift.com/articles/11/model-view-viewmodel-mvvm-in-ios" }]
                        },
                        {
                            "title": "Write unit tests for the ViewModel",
                            "description": "Create a test target and write a test class for the ViewModel. Since the ViewModel has no UIKit dependencies, you can test its state changes. For example, mock a service that returns a user, instantiate the ViewModel, and verify that `name` property updates correctly. You can also test that `isLoading` toggles appropriately during async operations. This demonstrates the testability advantage of MVVM.",
                            "whatToSearch": "MVVM unit testing Swift",
                            "resources": [{ "title": "Testing", "url": "https://developer.apple.com/documentation/xctest" }]
                        }
                    ],
                    "resources": [{ "title": "MVVM", "url": "https://www.hackingwithswift.com/articles/11/model-view-viewmodel-mvvm-in-ios", "type": "article" }],
                    "subtopics": [
                        {
                            "title": "Creating ViewModels",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["State Management", "Presentation Logic", "Testability"],
                            "description": "In MVVM, the ViewModel is responsible for presenting data and handling user interactions. It should contain no UIKit references, making it platform‑independent and easily testable. You typically mark its properties as `@Published` (when using Combine) so that the view can observe changes. The ViewModel fetches data from services, transforms it for display, and exposes ready‑to‑render strings, booleans, or images. For example, it might expose a `formattedDate` string instead of a raw `Date`. It also contains methods that the view calls in response to user actions, like `didTapSave()`. A best practice is to inject dependencies (like network services) via the initialiser, making the ViewModel modular. After this subtopic, you'll be able to build ViewModels that cleanly separate logic from UI.",
                            "whatToSearch": "iOS ViewModel creation best practices",
                            "resources": [{ "title": "MVVM Basics", "url": "https://www.geeksforgeeks.org/mvvm-model-view-viewmodel-architecture-pattern-in-ios/", "type": "article" }]
                        },
                        {
                            "title": "Using Data Binding",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Reactive Programming", "Combine", "Observers"],
                            "description": "Data binding is the mechanism that keeps the view in sync with the ViewModel. In UIKit, you can implement binding using Combine (iOS 13+), callbacks, or simple KVO. Combine is the most idiomatic: the ViewModel exposes `@Published` properties, and the view subscribes using `.sink`. This ensures the UI updates automatically when the ViewModel's state changes. Alternatively, you can use closure callbacks: the ViewModel has a `onDataUpdate: (() -> Void)?` closure that the view sets, and the ViewModel calls it whenever relevant data changes. Avoid manual setting of UI elements in response to every user action – let the binding do the work. A common pitfall is creating retain cycles: always use `[weak self]` in closures and cancellables. After mastering data binding, you'll write reactive, bug‑resistant UI code.",
                            "whatToSearch": "iOS MVVM Combine data binding",
                            "resources": [{ "title": "Data Binding", "url": "https://www.hackingwithswift.com/articles/11/model-view-viewmodel-mvvm-in-ios", "type": "article" }]
                        }
                    ]
                },
                {
                    "title": "Using Delegation and Protocols",
                    "goals": ["mobile-dev"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Protocol Design", "Delegate Pattern", "Coordinator Pattern", "App Extensions"],
                    "whatToSearch": "iOS delegation protocol Coordinator tutorial",
                    "preparationIntro": {
                        "intro": "Protocols define contracts. Delegation passes callbacks (e.g. UITableViewDelegate). Coordinator pattern manages navigation. App Extensions add widgets and share targets.",
                        "points": ["Protocol: define interface.", "Delegate: weak reference, callbacks.", "Coordinator: navigation flow."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create and use a custom delegate",
                            "description": "Define a protocol `DataEntryDelegate` with a method `func didEnterData(_ data: String)`. In the source view controller, add a `weak var delegate: DataEntryDelegate?`. When the user taps a button, call `delegate?.didEnterData(textField.text)`. In the destination view controller, conform to the protocol and implement the method. Set the delegate when presenting the source. This is a classic delegation pattern used throughout UIKit. After this, you'll understand how to communicate between objects without tight coupling.",
                            "whatToSearch": "Swift protocol delegate example",
                            "resources": [{ "title": "Protocols", "url": "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/protocols/" }]
                        },
                        {
                            "title": "Implement the Coordinator pattern for navigation",
                            "description": "Create a `Coordinator` protocol with `start()` and `navigationController`. Then create a `MainCoordinator` that conforms to it. Inside the coordinator, create the root view controller and pass a reference to the coordinator. When the view controller needs to navigate to another screen, it calls a method on the coordinator (e.g., `coordinator?.showDetail()`). The coordinator then creates the new view controller and pushes it. This removes navigation logic from view controllers, making them reusable. After this step, you'll have a decoupled navigation system.",
                            "whatToSearch": "Coordinator pattern iOS tutorial",
                            "resources": [{ "title": "Coordinator", "url": "https://www.hackingwithswift.com/articles/71/how-to-use-the-coordinator-pattern-in-ios-apps" }]
                        },
                        {
                            "title": "Add an app extension (widget) to your app",
                            "description": "In Xcode, add a new target: File → New → Target → Widget Extension. Xcode creates a separate target with a `TimelineProvider`. Use an app group to share data between the main app and the widget. Configure the widget to display data from your app. Build and run on the simulator, then add the widget to the home screen. This exercise introduces you to app extensions and their capabilities. After this, you'll know how to extend your app's functionality beyond the main app.",
                            "whatToSearch": "iOS widget extension tutorial",
                            "resources": [{ "title": "Extensions", "url": "https://developer.apple.com/widgets/", "type": "documentation" }]
                        }
                    ],
                    "resources": [{ "title": "Protocols", "url": "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/protocols/", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Creating Protocols",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Interface Definition", "Protocol Extensions", "Dependency Injection"],
                            "description": "Protocols define a blueprint of methods and properties. In Swift, you can use them to enforce contracts, enable polymorphism, and improve testability by mocking. For example, you might have a `DataServiceProtocol` with `fetchData() async throws -> [Item]`. Your real service and a mock service both conform. Protocols can also provide default implementations through extensions. A key feature is `associatedtype` for generic protocols. When using protocols for delegation, declare them as `AnyObject` so you can mark the delegate as `weak` to avoid retain cycles. Understanding protocols is essential for writing flexible, decoupled code.",
                            "whatToSearch": "Swift protocol tutorial",
                            "resources": [{ "title": "Protocol Basics", "url": "https://www.geeksforgeeks.org/swift-protocols/", "type": "article" }]
                        },
                        {
                            "title": "Implementing Delegation",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Callback Pattern", "Weak References", "UIKit Patterns"],
                            "description": "Delegation is a design pattern where one object acts on behalf of another. The delegator defines a protocol that the delegate implements. The delegator holds a weak reference to the delegate to avoid retain cycles. UIKit heavily uses this – e.g., `UITableViewDelegate`. To implement your own, you define a protocol with methods like `func didSelect(item: Item)`. The delegator then calls `delegate?.didSelect(item: selectedItem)`. This is great for one‑to‑one communication and is more flexible than notifications or KVO. A common pitfall is forgetting to mark the delegate as `weak`, causing memory leaks. After this subtopic, you'll be able to implement delegation in your own components.",
                            "whatToSearch": "iOS delegation pattern example",
                            "resources": [{ "title": "Delegation", "url": "https://www.hackingwithswift.com/example-code/language/what-is-a-delegate-in-ios", "type": "article" }]
                        },
                        {
                            "title": "Using Coordinator Pattern",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Navigation Management", "Flow Control", "View Controller Decoupling"],
                            "description": "The Coordinator pattern moves navigation logic out of view controllers. Each coordinator is responsible for a flow (e.g., login flow, main tab flow). The app delegate or scene delegate starts the main coordinator. When a view controller needs to go to another screen, it calls a method on its coordinator, which creates the new view controller and pushes or presents it. Coordinators can also have child coordinators for nested flows. This makes view controllers reusable and testable, and it centralises navigation logic. A typical implementation uses a `UINavigationController` property and a `start()` method. After learning this, you'll be able to handle complex navigation flows without cluttering your view controllers.",
                            "whatToSearch": "Coordinator pattern iOS navigation",
                            "resources": [{ "title": "Coordinator", "url": "https://www.hackingwithswift.com/articles/71/how-to-use-the-coordinator-pattern-in-ios-apps", "type": "article" }]
                        },
                        {
                            "title": "Building App Extensions",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Widgets", "Share Extensions", "App Groups"],
                            "description": "App extensions let your app provide functionality outside the main app, like home screen widgets, share sheets, or custom keyboards. Each extension is a separate target with its own bundle. To share data, you use app groups – a shared container accessible to both the main app and its extensions. For a widget, you implement a `TimelineProvider` that returns snapshots of your content. Extensions have limited APIs and shorter execution times, so they must be efficient. You can also create a share extension to let users share content directly into your app. Understanding extensions expands your app's reach and user engagement. After this subtopic, you'll be able to add widgets and other extensions to your app.",
                            "whatToSearch": "iOS app extension widget tutorial",
                            "resources": [{ "title": "Extensions", "url": "https://developer.apple.com/widgets/", "type": "documentation" }]
                        }
                    ]
                }
            ]
        },
        {
            "section": 4,
            "title": "Concurrency, GCD & Advanced UI",
            "description": "async/await, GCD, UICollectionView, Custom Views, and Core Graphics",
            "topics": [
                {
                    "title": "Using Grand Central Dispatch",
                    "goals": ["mobile-dev"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Offloading Tasks to Background", "Updating UI on Main Queue", "QoS and Priorities"],
                    "whatToSearch": "iOS DispatchQueue GCD main thread tutorial",
                    "preparationIntro": {
                        "intro": "GCD (Grand Central Dispatch) manages concurrent execution. Use global queues for background work. DispatchQueue.main for UI updates.",
                        "points": ["DispatchQueue.global() for background.", "DispatchQueue.main for UI.", "DispatchQueue.async for offloading."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Offload a heavy computation to a background queue",
                            "description": "Create a function that performs a time‑consuming task, like calculating Fibonacci numbers or processing a large array. Use `DispatchQueue.global(qos: .userInitiated).async { }` to run the work on a background thread. Inside the closure, perform the heavy computation. When done, you'll need to update the UI – but you must not do that from the background queue. Instead, call `DispatchQueue.main.async { }` inside the closure to update your labels or progress views. This demonstrates the fundamental pattern: heavy work off the main thread, UI updates back on the main thread. After this step, you'll understand how to prevent the UI from freezing.",
                            "whatToSearch": "DispatchQueue global async example",
                            "resources": [{ "title": "GCD", "url": "https://developer.apple.com/documentation/dispatch" }]
                        },
                        {
                            "title": "Update the UI from a background completion handler",
                            "description": "Write a network call using `URLSession`'s completion handler (which runs on a background thread). In the completion, parse the data, then wrap the UI update in `DispatchQueue.main.async { }`. For instance, after decoding JSON, assign the result to a label or reload a table view. Also observe that if you forget the `main.async`, you might get runtime warnings or even crashes. After this step, you'll be able to safely handle asynchronous callbacks and update the UI correctly.",
                            "whatToSearch": "DispatchQueue main async UI update",
                            "resources": [{ "title": "Main Queue", "url": "https://www.hackingwithswift.com/example-code/system/how-to-use-dispatchqueue-main-async-to-run-code-on-the-main-thread" }]
                        }
                    ],
                    "resources": [{ "title": "GCD", "url": "https://developer.apple.com/documentation/dispatch", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Running Tasks on Background Threads",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Concurrent Queues", "QoS Classes", "Blocking vs Non‑Blocking"],
                            "description": "Grand Central Dispatch (GCD) manages thread pools and queues. You use `DispatchQueue.global()` to obtain a concurrent background queue. The `.async` method submits a task without waiting for completion, which is ideal for I/O, networking, or long computations. For tasks that must not run concurrently (e.g., file writes), you can create a serial queue with `DispatchQueue(label:)`. The Quality of Service (QoS) class sets priority: `.userInitiated` for tasks initiated by the user that need results quickly, `.utility` for long‑running tasks like downloading, `.background` for maintenance. A common mistake is using `.sync` on a global queue, which can deadlock if called from the same queue. For new code, Swift’s `async/await` is preferred, but you'll encounter GCD in many existing codebases. After this subtopic, you'll be able to choose the right queue and method for background work.",
                            "whatToSearch": "GCD background thread tutorial",
                            "resources": [{ "title": "GCD Basics", "url": "https://www.geeksforgeeks.org/grand-central-dispatch-in-ios/", "type": "article" }]
                        },
                        {
                            "title": "Using Main Queue for UI Updates",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["UI Responsiveness", "Thread Safety", "DispatchQueue.main"],
                            "description": "All UI updates in UIKit must happen on the main thread. GCD provides `DispatchQueue.main` – a serial queue that runs on the main thread. You submit UI update blocks with `DispatchQueue.main.async { ... }`. If you update a label or view from a background thread, the results are unpredictable (app may crash or show visual glitches). Always use `.async`, not `.sync`, to avoid blocking the background thread unnecessarily. For animations, you can also use `UIView.animate` directly on the main thread. A common pattern: after a background task completes, you call `DispatchQueue.main.async` to refresh the UI. Starting with iOS 13, you can use `@MainActor` in Swift concurrency to enforce this automatically. After mastering this, you'll ensure your app remains responsive and thread‑safe.",
                            "whatToSearch": "iOS main queue UI updates",
                            "resources": [{ "title": "Main Queue", "url": "https://www.hackingwithswift.com/example-code/system/how-to-use-dispatchqueue-main-async-to-run-code-on-the-main-thread", "type": "article" }]
                        }
                    ]
                },
                {
                    "title": "Using async/await",
                    "goals": ["mobile-dev"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Writing Async Functions", "Task Management", "Actors for Isolation"],
                    "whatToSearch": "Swift async await Task Actor tutorial",
                    "preparationIntro": {
                        "intro": "async/await is Swift's modern concurrency model. Use async functions and await. Task for launching. Actors for thread-safe state.",
                        "points": ["async func and await.", "Task { } for launching.", "Actor for shared mutable state."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Convert a completion‑handler method to async/await",
                            "description": "Take an existing network method that uses `URLSession.dataTask(with:completionHandler:)`. Wrap it in a `withCheckedThrowingContinuation` to create an async version. Then use `await` to call it. For example: `func fetchUser() async throws -> User { … }`. Call it with `let user = try await fetchUser()`. This step teaches you how to bridge old callback‑based APIs to the new concurrency model.",
                            "whatToSearch": "Swift completion handler to async await",
                            "resources": [{ "title": "Concurrency", "url": "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/concurrency/" }]
                        },
                        {
                            "title": "Launch concurrent tasks with async let and TaskGroup",
                            "description": "Write a function that fetches data from two different URLs concurrently. Use `async let` for two independent tasks: `async let userData = fetchUser(); async let postsData = fetchPosts()`. Then `let (user, posts) = try await (userData, postsData)`. For variable‑sized tasks, use a `TaskGroup`. After this, you'll be able to run multiple asynchronous operations in parallel and wait for all results.",
                            "whatToSearch": "Swift async let TaskGroup example",
                            "resources": [{ "title": "Async Basics", "url": "https://www.hackingwithswift.com/swift/5.5/async-await" }]
                        },
                        {
                            "title": "Create an Actor to protect shared mutable state",
                            "description": "Define an `actor` with a property that multiple tasks might modify. For instance, `actor Counter { private var value = 0; func increment() { value += 1 } }`. Then in a `Task` group, call `await counter.increment()` from many tasks. The actor guarantees that only one task can access its state at a time, preventing data races. After this step, you'll understand how actors simplify thread‑safe code.",
                            "whatToSearch": "Swift actor tutorial",
                            "resources": [{ "title": "Tasks Actors", "url": "https://www.geeksforgeeks.org/swift-concurrency/", "type": "article" }]
                        }
                    ],
                    "resources": [{ "title": "Async Await", "url": "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/concurrency/", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Writing Asynchronous Code",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Async Functions", "Await", "Structured Concurrency"],
                            "description": "Swift’s async/await provides a structured way to write asynchronous code. Mark a function with `async` to indicate it may suspend. Inside, you use `await` to call other async functions. The compiler automatically checks that you handle errors with `try await` for throwing functions. This eliminates callback pyramids and makes asynchronous code look sequential. For example: `func downloadImage() async throws -> UIImage { let (data, _) = try await URLSession.shared.data(from: url); return UIImage(data: data)! }`. The function suspends while waiting for the network, but does not block the thread. Under the hood, the Swift runtime manages continuations. Async/await is now the preferred way for networking, file I/O, and any operation that may take time. After learning this, you'll be able to write clean, readable asynchronous code.",
                            "whatToSearch": "Swift async await tutorial",
                            "resources": [{ "title": "Async Basics", "url": "https://www.hackingwithswift.com/swift/5.5/async-await", "type": "article" }]
                        },
                        {
                            "title": "Using Tasks and Actors",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Task Creation", "Cancellation", "Actor Isolation"],
                            "description": "A `Task` is a unit of asynchronous work. You create one with `Task { … }` to run async code from a synchronous context. Tasks can be cancelled; you should check `Task.checkCancellation()` in long‑running operations. For UI work, use `@MainActor` to ensure code runs on the main thread, or wrap calls in `Task { @MainActor in … }`. An `actor` is a reference type that protects its mutable state from data races. Only one task can access an actor's properties or methods at a time. You call actor methods with `await`. Actors are great for shared counters, caches, or any state that would otherwise require locks. After mastering tasks and actors, you'll be able to build concurrent, safe apps without manual locking.",
                            "whatToSearch": "Swift Task Actor concurrency",
                            "resources": [{ "title": "Tasks Actors", "url": "https://www.geeksforgeeks.org/swift-concurrency/", "type": "article" }]
                        }
                    ]
                },
                {
                    "title": "Using UICollectionView",
                    "goals": ["mobile-dev"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Grid Layouts", "Flow Layout", "Custom Layouts", "Diffable Data Source"],
                    "whatToSearch": "iOS UICollectionView UICollectionViewLayout tutorial",
                    "preparationIntro": {
                        "intro": "UICollectionView displays items in customizable layouts. UICollectionViewFlowLayout for grids. Use DiffableDataSource for modern updates.",
                        "points": ["UICollectionView for grids and custom layouts.", "FlowLayout for default grid.", "DiffableDataSource for updates."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create a collection view with a basic flow layout",
                            "description": "Drag a `UICollectionView` onto your view controller. Set its constraints. In the storyboard, set the collection view's layout to `Flow` (or create a `UICollectionViewFlowLayout` in code). In the view controller, adopt `UICollectionViewDataSource` and `UICollectionViewDelegate`. Implement `numberOfItemsInSection` and `cellForItemAt`. Register a cell (either prototype in storyboard or via `register(_:forCellWithReuseIdentifier:)`). Configure the cell. Run the app; you'll see a grid of items. After this, you'll have a basic collection view.",
                            "whatToSearch": "UICollectionView flow layout tutorial",
                            "resources": [{ "title": "CollectionView", "url": "https://developer.apple.com/documentation/uikit/uicollectionview" }]
                        },
                        {
                            "title": "Implement a custom cell with image and label",
                            "description": "Create a custom `UICollectionViewCell` subclass with outlets for an `UIImageView` and a `UILabel`. In `cellForItemAt`, dequeue the custom cell and set its properties. Also implement `sizeForItemAt` to control each cell's size. Use `estimatedItemSize` for self‑sizing cells if the content varies. After this, you'll be able to create rich, reusable cells.",
                            "whatToSearch": "UICollectionView custom cell",
                            "resources": [{ "title": "CollectionView Basics", "url": "https://www.geeksforgeeks.org/uicollectionview-in-ios/", "type": "article" }]
                        },
                        {
                            "title": "Switch to DiffableDataSource for easier updates",
                            "description": "Instead of manually calling `reloadData()`, use `UICollectionViewDiffableDataSource`. Define a `section` enum and an item struct. Create a snapshot, apply it, and the collection view animates changes automatically. This reduces bugs and improves performance. After this step, you'll have a modern, maintainable data source.",
                            "whatToSearch": "UICollectionViewDiffableDataSource tutorial",
                            "resources": [{ "title": "Diffable Data Source", "url": "https://developer.apple.com/documentation/uikit/uicollectionviewdiffabledatasource" }]
                        }
                    ],
                    "resources": [{ "title": "CollectionView", "url": "https://developer.apple.com/documentation/uikit/uicollectionview", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Creating Grid Layouts",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Flow Layout", "Self‑Sizing Cells", "Headers and Footers"],
                            "description": "`UICollectionView` with `UICollectionViewFlowLayout` is the easiest way to create grid‑based layouts. You set `itemSize` (or use `estimatedItemSize` for dynamic heights), `minimumInteritemSpacing`, and `minimumLineSpacing`. The flow layout supports section headers and footers via supplementary views. To implement self‑sizing cells, set `estimatedItemSize = .automatic` and ensure your cell’s content has constraints that define its height. Flow layout is great for photo galleries, product grids, or any two‑dimensional list. A common challenge is making the layout responsive to different screen sizes; you can override `sizeForItemAt` to adjust based on width. After mastering this, you'll be able to build complex, adaptive grids with ease.",
                            "whatToSearch": "UICollectionView flow layout grid tutorial",
                            "resources": [{ "title": "CollectionView Basics", "url": "https://www.geeksforgeeks.org/uicollectionview-in-ios/", "type": "article" }]
                        },
                        {
                            "title": "Creating Custom Layouts",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Subclassing UICollectionViewLayout", "Layout Attributes", "Pinterest‑style"],
                            "description": "When flow layout isn't enough, you can create a custom layout by subclassing `UICollectionViewLayout`. You override `prepare()` to compute the layout attributes for all items, store them, and then implement `layoutAttributesForElements(in:)` to return attributes for a given rectangle. For a Pinterest‑style waterfall layout, you track column heights and place each item in the shortest column. You also need to provide `collectionViewContentSize`. Custom layouts give you complete control, but they require careful performance considerations – avoid recomputing on every scroll. Use `invalidateLayout()` when the data changes. After this subtopic, you'll be able to design any layout you can imagine, from circular carousels to tiled dashboards.",
                            "whatToSearch": "UICollectionView custom layout tutorial",
                            "resources": [{ "title": "Custom Layouts", "url": "https://www.hackingwithswift.com/example-code/uikit/how-to-create-a-custom-uicollectionviewlayout", "type": "article" }]
                        }
                    ]
                },
                {
                    "title": "Creating Custom Views",
                    "goals": ["mobile-dev"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Subclassing UIView", "Custom Drawing", "Core Graphics"],
                    "whatToSearch": "iOS custom UIView Core Graphics tutorial",
                    "preparationIntro": {
                        "intro": "Subclass UIView for custom reusable views. Override draw(_:) for custom drawing. Use Core Graphics (CGContext) for paths, shapes, images.",
                        "points": ["Subclass UIView for custom views.", "draw(_:) for custom rendering.", "Core Graphics for paths and shapes."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create a UIView subclass with programmatic layout",
                            "description": "Create a new class `RoundedView` that subclasses `UIView`. Override `init(frame:)` and `init(coder:)` (to support storyboards). In `init(frame:)`, set up the view's background color and layer properties, like `layer.cornerRadius`. Add any subviews (e.g., a label) using `addSubview`. Use `translatesAutoresizingMaskIntoConstraints = false` and set constraints. Also override `intrinsicContentSize` if the view has a natural size. Then use this custom view in your view controller. After this, you'll know how to create reusable, configurable views.",
                            "whatToSearch": "UIView subclass tutorial",
                            "resources": [{ "title": "UIView", "url": "https://developer.apple.com/documentation/uikit/uiview" }]
                        },
                        {
                            "title": "Draw a custom shape using Core Graphics",
                            "description": "Subclass `UIView` and override `draw(_:)`. In this method, get the current graphics context with `UIGraphicsGetCurrentContext()`. Use `CGContext` functions to draw a path – e.g., `addEllipse(in:)`, `setFillColor`, `fillPath`. Alternatively, use `UIBezierPath` to draw a star or a progress arc. Set `contentMode` appropriately. Then call `setNeedsDisplay()` when the shape should change. This step teaches you how to create vector graphics that scale perfectly.",
                            "whatToSearch": "Core Graphics draw rect tutorial",
                            "resources": [{ "title": "Core Graphics", "url": "https://www.hackingwithswift.com/example-code/core-graphics/how-to-draw-a-circle-using-core-graphics-addellipse", "type": "article" }]
                        },
                        {
                            "title": "Make the view @IBDesignable for live preview",
                            "description": "Add `@IBDesignable` above your custom view class and `@IBInspectable` for properties like `cornerRadius` or `fillColor`. In `prepareForInterfaceBuilder()`, you can configure the view for preview. This allows you to see the view’s appearance directly in Interface Builder without running the app. After this step, you'll be able to create designable components that speed up UI development.",
                            "whatToSearch": "@IBDesignable @IBInspectable tutorial",
                            "resources": [{ "title": "Custom Views", "url": "https://developer.apple.com/documentation/uikit/uiview", "type": "documentation" }]
                        }
                    ],
                    "resources": [{ "title": "Custom Views", "url": "https://developer.apple.com/documentation/uikit/uiview", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Subclassing UIView",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Reusable Components", "Initialisers", "Intrinsic Content Size"],
                            "description": "Subclassing `UIView` allows you to create custom, reusable UI components. Override `init(frame:)` and `init(coder:)` to set up subviews and layout constraints. To support Auto Layout, set `translatesAutoresizingMaskIntoConstraints = false` on subviews and define constraints in the view’s initialiser. Implement `intrinsicContentSize` if the view has a natural size (e.g., a label that fits its text). For storyboard integration, you can use `@IBDesignable` to see the view at design time. Custom views encapsulate both appearance and behavior, making them easy to reuse across your app. A common mistake is forgetting to call `super.init` or to set `backgroundColor` when needed. After mastering this, you'll be able to build your own library of custom UI components.",
                            "whatToSearch": "UIView subclass tutorial",
                            "resources": [{ "title": "Custom UIView", "url": "https://www.geeksforgeeks.org/custom-uiview-in-ios/", "type": "article" }]
                        },
                        {
                            "title": "Drawing with Core Graphics",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["CGContext", "UIBezierPath", "Custom Rendering"],
                            "description": "Core Graphics (Quartz 2D) is a low‑level drawing API. Override `draw(_:)` to perform custom drawing. You obtain the current context with `UIGraphicsGetCurrentContext()` and then use `CGContext` functions to set fill/stroke colors, draw paths, images, and text. Alternatively, use `UIBezierPath` for a more Swift‑friendly interface. For example, to draw a circle: `let path = UIBezierPath(ovalIn: bounds); UIColor.red.setFill(); path.fill()`. After drawing, the system composites the content. Custom drawing is efficient for static shapes or dynamic graphs. Remember to call `setNeedsDisplay()` when the view’s visual appearance changes. A common pitfall is not considering performance – heavy drawing on the main thread can cause stutters. After this subtopic, you'll be able to create any custom graphic, from progress rings to complex charts.",
                            "whatToSearch": "Core Graphics drawing tutorial",
                            "resources": [{ "title": "Core Graphics", "url": "https://www.hackingwithswift.com/example-code/core-graphics/how-to-draw-a-circle-using-core-graphics-addellipse", "type": "article" }]
                        }
                    ]
                }
            ]
        },

        // =========================================================================
        // PHASE 3: ADVANCED iOS (Weeks 5-6)
        // =========================================================================
        {
            "section": 5,
            "title": "Animations, Gestures, Testing & Debugging",
            "description": "UIView Animations, Gestures, XCTest, Xcode Debugger, and Instruments",
            "topics": [
                {
                    "title": "Using UIView Animations",
                    "goals": ["mobile-dev"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Animating View Properties", "Spring Animations", "Chaining and Completion"],
                    "whatToSearch": "iOS UIView animate spring animation tutorial",
                    "preparationIntro": {
                        "intro": "UIView.animate creates smooth transitions. Animate frame, alpha, transform. Use spring animations for natural motion.",
                        "points": ["UIView.animate for property changes.", "Duration and completion block.", "Spring: damping, velocity."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Animate a view's position and alpha",
                            "description": "Create a new iOS project and add a `UIView` to the main view. Connect it as an `@IBOutlet`. Add a button that triggers an animation. In the button action, call `UIView.animate(withDuration: 1.0) { self.animatedView.center = CGPoint(x: 200, y: 300); self.animatedView.alpha = 0.5 }`. Run the app and tap the button – the view moves and fades. Then add a completion block to reset the view after the animation. This step teaches you the basic animation method and how to chain animations using the completion handler.",
                            "whatToSearch": "UIView animate withDuration example",
                            "resources": [{ "title": "Animations", "url": "https://developer.apple.com/documentation/uikit/uiview/1622418-animate" }]
                        },
                        {
                            "title": "Create a spring animation for a bounce effect",
                            "description": "Modify the previous animation to use `UIView.animate(withDuration:delay:usingSpringWithDamping:initialSpringVelocity:options:animations:completion:)`. Use `damping: 0.5` and `velocity: 0.5`. Animate the view's transform scale: `self.animatedView.transform = CGAffineTransform(scaleX: 1.5, y: 1.5)`. Notice the bounce effect. Experiment with different damping values (0.2 for very bouncy, 1.0 for no bounce). After this step, you'll understand how to make animations feel natural.",
                            "whatToSearch": "UIView spring animation damping example",
                            "resources": [{ "title": "Spring Animations", "url": "https://www.hackingwithswift.com/example-code/uikit/how-to-animate-views-using-animate-with-duration" }]
                        }
                    ],
                    "resources": [{ "title": "Animations", "url": "https://developer.apple.com/documentation/uikit/uiview/1622418-animate", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Animating View Properties",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Property Animation", "Completion Blocks", "Auto Layout Animations"],
                            "description": "`UIView.animate` is the simplest way to animate changes to a view's animatable properties – these include `frame`, `bounds`, `center`, `alpha`, `backgroundColor`, and `transform`. You specify a duration and a closure where you change the properties. The system interpolates between the current and new values over that duration. For Auto Layout‑based animations, you need to call `layoutIfNeeded()` inside the animation block after changing constraints. You can also add a completion closure to perform actions after the animation ends. A common mistake is trying to animate properties that aren't animatable, or forgetting to set the final state outside the animation block. After learning this, you'll be able to add smooth transitions to your UI, such as fading in views or moving elements into position.",
                            "whatToSearch": "UIView property animation tutorial",
                            "resources": [{ "title": "Animation Basics", "url": "https://www.geeksforgeeks.org/animations-in-ios/", "type": "article" }]
                        },
                        {
                            "title": "Using Spring Animations",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Natural Motion", "Damping Ratio", "Velocity"],
                            "description": "Spring animations add a realistic bounce to transitions, mimicking physical springs. The method `animate(withDuration:delay:usingSpringWithDamping:initialSpringVelocity:options:animations:completion:)` takes two extra parameters: `dampingRatio` (0.0–1.0) controls how much bounce – lower values create more oscillation; `initialSpringVelocity` sets the initial speed of the animation. Use spring animations for modal presentations, button scale effects, or any interactive feedback that should feel lively. For example, a dismiss gesture with spring gives a natural “rubber band” effect. A best practice is to test the feel on device; too much bounce can feel cartoony. After mastering spring animations, you'll be able to make your app's interactions feel polished and responsive.",
                            "whatToSearch": "iOS spring animation tutorial",
                            "resources": [{ "title": "Spring Animations", "url": "https://www.hackingwithswift.com/example-code/uikit/how-to-animate-views-using-animate-with-duration", "type": "article" }]
                        }
                    ]
                },
                {
                    "title": "Handling Gestures",
                    "goals": ["mobile-dev"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Gesture Recognizers", "Tap, Swipe, Pinch, Pan", "Custom Gestures"],
                    "whatToSearch": "iOS UIGestureRecognizer tap swipe pinch tutorial",
                    "preparationIntro": {
                        "intro": "UIGestureRecognizer detects taps, swipes, pinches, pans. Add to view with addGestureRecognizer. Handle in action or delegate.",
                        "points": ["UITapGestureRecognizer, UISwipeGestureRecognizer.", "Add to view, set target-action.", "Delegate for advanced behavior."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Add a tap gesture recognizer to an image view",
                            "description": "Add a `UIImageView` to your storyboard. In the view controller, create a `UITapGestureRecognizer` with target self and action `#selector(imageTapped)`. Add it to the image view using `imageView.addGestureRecognizer(tap)`. Ensure `imageView.isUserInteractionEnabled = true`. In the action method, print a message and optionally animate the image. This step shows you how to detect a simple tap.",
                            "whatToSearch": "UITapGestureRecognizer example",
                            "resources": [{ "title": "Gestures", "url": "https://developer.apple.com/documentation/uikit/touches_presses_and_gestures" }]
                        },
                        {
                            "title": "Implement a pinch and pan gesture for scaling and moving",
                            "description": "Add a `UIView` that you want to scale and drag. Add a `UIPinchGestureRecognizer` and a `UIPanGestureRecognizer`. In the pinch action, update the view's transform: `view.transform = view.transform.scaledBy(x: gesture.scale, y: gesture.scale); gesture.scale = 1`. In the pan action, update the view's center. This simulates a draggable, scalable object. After this step, you'll be able to add interactive controls.",
                            "whatToSearch": "UIPinchGestureRecognizer UIPanGestureRecognizer tutorial",
                            "resources": [{ "title": "Gesture Basics", "url": "https://www.geeksforgeeks.org/gesture-recognizers-in-ios/", "type": "article" }]
                        }
                    ],
                    "resources": [{ "title": "Gestures", "url": "https://developer.apple.com/documentation/uikit/touches_presses_and_gestures", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Using Gesture Recognizers",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Gesture Types", "State Management", "Target‑Action"],
                            "description": "Gesture recognizers are reusable objects that detect common touch patterns. UIKit provides many: `UITapGestureRecognizer`, `UILongPressGestureRecognizer`, `UISwipeGestureRecognizer`, `UIPanGestureRecognizer`, `UIPinchGestureRecognizer`, and `UIRotationGestureRecognizer`. You add them to a view with `addGestureRecognizer(_:)`. Each recognizer has a target‑action method that gets called when the gesture changes; you check its `state` property to respond to `.began`, `.changed`, `.ended`, etc. For example, in a pan, you update a view's position only when the state is `.changed`. You can also set properties like `numberOfTapsRequired` or `numberOfTouchesRequired`. A common pitfall is forgetting to enable user interaction on views that are not interactive by default (e.g., `UIImageView`). After learning this, you'll be able to add rich touch interactions to your app.",
                            "whatToSearch": "UIGestureRecognizer tutorial",
                            "resources": [{ "title": "Gesture Basics", "url": "https://www.geeksforgeeks.org/gesture-recognizers-in-ios/", "type": "article" }]
                        },
                        {
                            "title": "Creating Custom Gestures",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Subclassing UIGestureRecognizer", "Touch Handling", "State Transitions"],
                            "description": "When the built‑in gestures aren't enough, you can subclass `UIGestureRecognizer`. Override `touchesBegan(_:with:)`, `touchesMoved(_:with:)`, `touchesEnded(_:with:)`, and `touchesCancelled(_:with:)`. Inside, you evaluate the touches and set the recognizer's `state` to `.began`, `.changed`, `.ended`, or `.failed`. For example, a custom “circle gesture” could track if the user draws a circular motion. You also need to implement `reset()` to clear any stored state. Custom gestures are powerful for unique interactions, but they require careful handling of multiple touches and coordinate spaces. After mastering this, you'll be able to create any gesture you can imagine.",
                            "whatToSearch": "Custom UIGestureRecognizer tutorial",
                            "resources": [{ "title": "Custom Gestures", "url": "https://www.hackingwithswift.com/example-code/uikit/how-to-detect-a-tap-gesture-using-uitapgesturerecognizer", "type": "article" }]
                        }
                    ]
                },
                {
                    "title": "Testing iOS Apps",
                    "goals": ["mobile-dev"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Unit Testing with XCTest", "UI Testing with XCUITest", "Test Automation"],
                    "whatToSearch": "iOS XCTest unit test UI test tutorial",
                    "preparationIntro": {
                        "intro": "XCTest is Apple's testing framework. Unit tests run on simulator. UI tests automate interactions. Use test targets in Xcode.",
                        "points": ["XCTest for unit and UI tests.", "Assertions: XCTAssertEqual, etc.", "UI tests: XCUIElement."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Write a unit test for a ViewModel",
                            "description": "Create a new Xcode project and check “Include Tests”. Open the test target and create a new test class for a ViewModel. Write a test that verifies a computed property, e.g., `func testFullName() { let vm = UserViewModel(firstName: \"John\", lastName: \"Doe\"); XCTAssertEqual(vm.fullName, \"John Doe\") }`. Run with Cmd+U. Add a `setUp` method to instantiate dependencies. This teaches you how to verify business logic.",
                            "whatToSearch": "XCTest unit test Swift",
                            "resources": [{ "title": "XCTest", "url": "https://developer.apple.com/documentation/xctest" }]
                        },
                        {
                            "title": "Write a UI test that taps a button and verifies a label",
                            "description": "In your test target, create a new UI test class. Use `XCUIApplication()` to launch the app. Find a button by its `accessibilityIdentifier` (set in storyboard or code). Tap it. Then wait for a label to appear and assert its text. Use `app.buttons[\"submitButton\"].tap()` and `XCTAssertTrue(app.staticTexts[\"successMessage\"].exists)`. This step automates user interactions.",
                            "whatToSearch": "XCUITest UI testing example",
                            "resources": [{ "title": "UI Tests", "url": "https://www.hackingwithswift.com/articles/148/xcode-ui-testing-cheat-sheet" }]
                        }
                    ],
                    "resources": [{ "title": "Testing", "url": "https://developer.apple.com/documentation/xctest", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Writing Unit Tests with XCTest",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Test Cases", "Assertions", "Mocking"],
                            "description": "XCTest is the framework for unit testing in Xcode. You create a test class that subclasses `XCTestCase`. Test methods must start with `test` and have no parameters. Use assertions like `XCTAssertEqual`, `XCTAssertTrue`, `XCTAssertNil` to validate outcomes. Use `setUp()` to create common objects before each test, and `tearDown()` to clean up. To isolate code, you can inject mocks (e.g., a fake network service) to avoid real dependencies. Running tests with Cmd+U gives you quick feedback. Unit tests help you catch regressions and design modular code. A common mistake is writing tests that are too large or rely on external state. After this, you'll be able to test your business logic reliably.",
                            "whatToSearch": "XCTest unit testing tutorial",
                            "resources": [{ "title": "Unit Tests", "url": "https://www.geeksforgeeks.org/unit-testing-in-ios/", "type": "article" }]
                        },
                        {
                            "title": "Writing UI Tests",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["XCUITest", "Element Queries", "Async Waiting"],
                            "description": "UI tests (XCUITest) simulate user interactions. You launch the app with `XCUIApplication()`. Then you query elements using `app.buttons`, `app.textFields`, etc. To make tests robust, add `accessibilityIdentifier` to your UI elements in the storyboard or code. Use `.tap()`, `.typeText()`, `.swipe()` to interact. For asynchronous operations, use `waitForExistence(timeout:)` to wait for elements to appear. UI tests are slower than unit tests and can be flaky if not well‑written, but they verify that the entire user flow works. A best practice is to keep UI tests focused on happy paths and critical user journeys. After mastering UI testing, you'll be able to automate end‑to‑end scenarios and catch UI regressions.",
                            "whatToSearch": "XCUITest tutorial",
                            "resources": [{ "title": "UI Tests", "url": "https://www.hackingwithswift.com/articles/148/xcode-ui-testing-cheat-sheet", "type": "article" }]
                        }
                    ]
                },
                {
                    "title": "Debugging iOS Apps",
                    "goals": ["mobile-dev"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Xcode Debugger", "Breakpoints", "Instruments Profiling"],
                    "whatToSearch": "Xcode debugger Instruments breakpoint tutorial",
                    "preparationIntro": {
                        "intro": "Xcode debugger: breakpoints, step over/into, variable inspection. Instruments: profile CPU, memory, allocations. Use Console for logs.",
                        "points": ["Breakpoints and variable inspection.", "Instruments for performance.", "print, os.log for logging."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Use breakpoints and LLDB commands",
                            "description": "Set a breakpoint in your code by clicking the line number. Run the app. When the breakpoint hits, use the debug bar to Step Over (F6), Step Into (F7), or Step Out (F8). Inspect variables in the Variables View or type `po variableName` in the console to print objects. Also try `expr variableName = newValue` to modify state. This step teaches you to navigate code execution and inspect state.",
                            "whatToSearch": "Xcode breakpoint LLDB commands",
                            "resources": [{ "title": "Debugging", "url": "https://developer.apple.com/documentation/xcode/debugging" }]
                        },
                        {
                            "title": "Profile your app with Instruments to find a memory leak",
                            "description": "Run your app with Product → Profile. Choose the “Leaks” template. Interact with your app, then look for red bars indicating leaks. Drill into the stack to find where the leaked object was allocated. Also try the “Time Profiler” to see which functions consume the most CPU. This step helps you identify performance issues and memory problems.",
                            "whatToSearch": "Instruments iOS memory leak tutorial",
                            "resources": [{ "title": "Instruments", "url": "https://www.hackingwithswift.com/articles/2/how-to-use-instruments-to-profile-your-swiftui-code-and-identify-slow-layouts" }]
                        }
                    ],
                    "resources": [{ "title": "Debugging", "url": "https://developer.apple.com/documentation/xcode/debugging", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Using Xcode Debugger",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Breakpoints", "Step Execution", "LLDB"],
                            "description": "The Xcode debugger is your primary tool for diagnosing runtime issues. You set breakpoints by clicking the gutter. Conditional breakpoints let you pause only when a condition is true (e.g., `index == 5`). When paused, you can inspect variables, view the call stack, and use LLDB commands like `po` (print object), `p` (print primitive), and `expr` (evaluate expression). The Debug View Hierarchy tool helps debug layout problems by showing the 3D structure of your views. A common pitfall is not understanding that breakpoints can affect timing; use `continue` to let the app run. After mastering the debugger, you'll be able to find and fix bugs much faster.",
                            "whatToSearch": "Xcode debugger tutorial",
                            "resources": [{ "title": "Debugger", "url": "https://www.geeksforgeeks.org/debugging-in-xcode/", "type": "article" }]
                        },
                        {
                            "title": "Using Instruments",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Performance Profiling", "Memory Analysis", "Leaks Detection"],
                            "description": "Instruments is a powerful performance analysis tool. Launch it via Product → Profile. Common templates: Time Profiler shows CPU usage by method; Allocations tracks object allocations and can help identify high memory usage; Leaks detects memory leaks (objects still alive that shouldn't be); Network tracks HTTP requests. You can also create custom instruments or use the Core Animation instrument to detect layout issues. When you see a leak, inspect the allocation stack to find which object was not released. Instruments can also record the app's energy usage. After learning Instruments, you'll be able to optimize your app for speed and memory, ensuring a smooth user experience.",
                            "whatToSearch": "Instruments iOS tutorial",
                            "resources": [{ "title": "Instruments", "url": "https://www.hackingwithswift.com/articles/2/how-to-use-instruments-to-profile-your-swiftui-code-and-identify-slow-layouts", "type": "article" }]
                        }
                    ]
                }
            ]
        },
        {
            "section": 6,
            "title": "App Store, Distribution & Best Practices",
            "description": "Publishing, ASO, Performance, Security, Accessibility, Localization, and SwiftUI",
            "topics": [
                {
                    "title": "Preparing for App Store",
                    "goals": ["mobile-dev"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Setting Up App Store Connect", "Code Signing and Provisioning", "Submitting for Review", "Beta Testing with TestFlight", "Automating with Fastlane", "App Tracking Transparency"],
                    "whatToSearch": "How to submit iOS app to App Store step by step",
                    "preparationIntro": {
                        "intro": "Create App Store Connect account. Configure code signing and provisioning. Build archive, upload to TestFlight or App Store. Use Fastlane for automation.",
                        "points": ["App Store Connect for metadata.", "Certificates and provisioning profiles.", "TestFlight for beta testing."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Enroll in Apple Developer Program and create an App Store Connect record",
                            "description": "Go to developer.apple.com and enroll in the Apple Developer Program ($99/year). Once enrolled, sign in to App Store Connect (appstoreconnect.apple.com). Click \"My Apps\" and then the + button to create a new app. Fill in the basic information: app name, primary language, bundle ID (which must match your Xcode project), and SKU (a unique identifier for your own reference). This step creates the container for your app's metadata, screenshots, and builds. After this, you'll have a record ready to receive your binary.",
                            "whatToSearch": "Create new app in App Store Connect",
                            "resources": [{ "title": "App Store", "url": "https://developer.apple.com/app-store/" }]
                        },
                        {
                            "title": "Set up code signing and provisioning profiles",
                            "description": "In Xcode, go to your project's Signing & Capabilities tab. Select your team under the Team dropdown. Xcode will automatically create development and distribution certificates and provisioning profiles if you use automatic signing. For manual signing, you would create these in the Apple Developer portal. To verify, connect a real device and build – Xcode should resolve signing issues. For distribution, you'll later archive and use the distribution profile. After this, you'll be able to build for device and prepare for submission.",
                            "whatToSearch": "Xcode automatic code signing setup",
                            "resources": [{ "title": "Code Signing", "url": "https://www.hackingwithswift.com/example-code/xcode/how-to-fix-the-error-failed-to-code-sign" }]
                        },
                        {
                            "title": "Archive, upload, and submit your app",
                            "description": "With a release scheme selected (e.g., \"Any iOS Device\"), go to Product → Archive. Xcode builds and opens the Organizer. Select the archive, then click \"Distribute App\". Choose \"App Store Connect\" as the destination. Follow the prompts – you'll be asked about app thinning and signing (use automatic signing). After uploading, the build appears in App Store Connect under the app's \"TestFlight\" or \"iOS App\" section. Fill in all required metadata: description, keywords, screenshots, privacy policy URL, and set the pricing. Finally, click \"Submit for Review\". This step culminates in your app being reviewed by Apple.",
                            "whatToSearch": "Xcode archive and submit to App Store",
                            "resources": [{ "title": "Submission", "url": "https://www.geeksforgeeks.org/steps-to-submit-ios-app-to-app-store/", "type": "article" }]
                        },
                        {
                            "title": "Distribute a beta build via TestFlight",
                            "description": "After uploading a build to App Store Connect, go to the TestFlight tab. You can add internal testers (up to 25, your App Store Connect team members) by email. For external testing (up to 10,000), you create a group, add testers, and submit the build for beta review. Once approved, testers receive an email to install the TestFlight app and your beta. Use this to gather feedback before final release. After this step, you'll know how to beta test your app at scale.",
                            "whatToSearch": "TestFlight beta testing tutorial",
                            "resources": [{ "title": "TestFlight", "url": "https://developer.apple.com/testflight/", "type": "documentation" }]
                        },
                        {
                            "title": "Automate distribution with Fastlane",
                            "description": "Install Fastlane (`gem install fastlane`). In your project directory, run `fastlane init`. Create a `Fastfile` with lanes like `beta` (which builds, signs, and uploads to TestFlight) and `release` (which does the same and submits to App Store). Fastlane can also automate screenshot generation, code signing, and metadata updates. Integrate it with CI services like GitHub Actions or Bitrise. After this, you'll be able to push a new version with a single command.",
                            "whatToSearch": "Fastlane iOS automation tutorial",
                            "resources": [{ "title": "Fastlane", "url": "https://fastlane.tools/", "type": "documentation" }]
                        },
                        {
                            "title": "Implement App Tracking Transparency (ATT) correctly",
                            "description": "If your app uses the IDFA for tracking (e.g., for advertising), you must request permission. Add the `NSUserTrackingUsageDescription` key to your `Info.plist` with a string explaining why you need to track. In code, call `ATTrackingManager.requestTrackingAuthorization { status in ... }` before accessing IDFA. Only request after a meaningful user action, not at launch, to increase acceptance. Declare tracking in App Store Connect when submitting your app. After this, you'll be compliant with Apple's privacy requirements.",
                            "whatToSearch": "iOS App Tracking Transparency implementation",
                            "resources": [{ "title": "ATT", "url": "https://developer.apple.com/documentation/apptrackingtransparency", "type": "documentation" }]
                        }
                    ],
                    "resources": [{ "title": "App Store", "url": "https://developer.apple.com/app-store/", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Creating App Store Connect Account",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Apple Developer Enrollment", "App Metadata Management", "Pricing and Availability"],
                            "description": "Before you can distribute an app, you need an Apple Developer account. Enroll at developer.apple.com (individual or organization) for $99/year. Once enrolled, you access App Store Connect – the portal where you manage your app's metadata, screenshots, pricing, and submission. You'll create a new app record with a unique bundle ID (must match your Xcode project). Here you also set up your app's privacy policy, categories, and rating. App Store Connect is also where you view analytics and respond to user reviews. A common mistake is forgetting to complete all required metadata before submission; missing fields will block your release. After understanding this, you'll be ready to start the official Apple publishing process.",
                            "whatToSearch": "Apple Developer Program enrollment and App Store Connect setup",
                            "resources": [{ "title": "App Store Connect", "url": "https://www.geeksforgeeks.org/how-to-publish-ios-app-on-app-store/", "type": "article" }]
                        },
                        {
                            "title": "Creating Certificates and Provisioning Profiles",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Code Signing Identity", "Provisioning Profiles", "Automatic vs Manual"],
                            "description": "Code signing ensures your app is trusted and hasn't been tampered with. A development certificate allows you to run on your devices; a distribution certificate is required for App Store submission. Provisioning profiles tie certificates to a specific app ID and (for development) a set of devices. Xcode's automatic signing handles this for you if you've set up your Apple ID and team. For manual signing, you create these in the Apple Developer portal and download them. When moving from development to distribution, you switch to a distribution certificate and a distribution provisioning profile. A common pitfall is forgetting to regenerate provisioning profiles after adding new devices. After this, you'll be able to build your app for any environment.",
                            "whatToSearch": "iOS code signing certificates provisioning profiles",
                            "resources": [{ "title": "Code Signing", "url": "https://www.hackingwithswift.com/example-code/xcode/how-to-fix-the-error-failed-to-code-sign", "type": "article" }]
                        },
                        {
                            "title": "Submitting to App Store",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Archiving", "Organizer", "App Review"],
                            "description": "To submit your app, you archive it (Product → Archive) with a release configuration. In the Organizer, you validate and distribute to App Store Connect. This uploads the binary and makes it available for testing (TestFlight) and submission. In App Store Connect, you complete the metadata: description, keywords, screenshots (for all required device sizes), support URL, privacy policy, and age rating. Once everything is ready, you click \"Submit for Review\". Apple’s review usually takes 24–48 hours. They check for guidelines compliance, functionality, and content. If rejected, you get feedback to fix and resubmit. A best practice is to test with TestFlight first and ensure you've addressed all guideline points. After learning this, you'll be able to successfully publish your app to millions of users.",
                            "whatToSearch": "iOS app submission process",
                            "resources": [{ "title": "Submission", "url": "https://www.geeksforgeeks.org/steps-to-submit-ios-app-to-app-store/", "type": "article" }]
                        },
                        {
                            "title": "Beta Testing with TestFlight",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Internal Testers", "External Testing", "Beta Review"],
                            "description": "TestFlight is Apple's platform for distributing beta builds. You upload builds to App Store Connect, then add testers. Internal testers are members of your App Store Connect team; they can test immediately. External testers (up to 10,000) require a beta review (a lighter version of full App Review) before they can install. You can send email invitations, and testers install the TestFlight app from the App Store. You can also collect feedback and crash logs via TestFlight. Use TestFlight to catch issues before your public release, especially with a broader audience. A common mistake is forgetting to set a compliance status (e.g., encryption) for the build. After mastering this, you'll have a robust beta testing pipeline.",
                            "whatToSearch": "TestFlight beta testing guide",
                            "resources": [{ "title": "TestFlight", "url": "https://developer.apple.com/testflight/", "type": "documentation" }]
                        },
                        {
                            "title": "Automating with Fastlane",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["CI/CD Integration", "Screenshots Automation", "Lane Configuration"],
                            "description": "Fastlane is a Ruby‑based tool that automates the entire release process. You define lanes (e.g., `beta`, `release`) in a `Fastfile`. A lane can increment the build number, build the app, run tests, take screenshots, and upload to TestFlight or App Store. Fastlane also manages certificates and provisioning profiles (via `match`). It integrates with CI services like GitHub Actions, Bitrise, or Jenkins. For example, a `beta` lane could be triggered on every push to a release branch. This reduces human error and saves time. A common pitfall is not keeping the `Fastfile` in sync with project changes. After learning Fastlane, you'll be able to deploy reliably with a single command.",
                            "whatToSearch": "Fastlane iOS tutorial",
                            "resources": [{ "title": "Fastlane", "url": "https://fastlane.tools/", "type": "documentation" }]
                        },
                        {
                            "title": "Privacy and App Tracking Transparency",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["User Privacy", "ATT Framework", "IDFA Consent"],
                            "description": "Since iOS 14.5, apps that track users across other apps or websites must request permission using App Tracking Transparency (ATT). Tracking includes using the IDFA (Identifier for Advertisers). You must add the `NSUserTrackingUsageDescription` key to your `Info.plist` with a clear explanation of why you need to track. Then, call `ATTrackingManager.requestTrackingAuthorization { status in ... }` before accessing IDFA. You should also declare that your app uses tracking in App Store Connect. If you don't request permission, the IDFA returns all zeros. Even if you don't track, you must not call the ATT API. A best practice is to request permission only when it's contextually relevant, not at launch, to improve acceptance rates. After implementing ATT correctly, your app will comply with Apple's privacy rules and maintain user trust.",
                            "whatToSearch": "iOS App Tracking Transparency implementation",
                            "resources": [{ "title": "ATT", "url": "https://developer.apple.com/documentation/apptrackingtransparency", "type": "documentation" }]
                        }
                    ]
                },
                {
                    "title": "App Store Optimization",
                    "goals": ["mobile-dev"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Keyword Research", "Metadata Optimization", "Screenshot Design", "A/B Testing"],
                    "whatToSearch": "App Store Optimization ASO best practices",
                    "preparationIntro": {
                        "intro": "ASO improves discoverability. Optimize title, subtitle, keywords. Use compelling screenshots and preview video. A/B test with StoreKit.",
                        "points": ["Keywords for search.", "Screenshots: first impressions.", "Preview video for engagement."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Research and select keywords for your app",
                            "description": "Start by brainstorming words that describe your app's core features. Use Apple's Search Ads or third‑party ASO tools to see keyword popularity and competition. The keyword field is limited to 100 characters, so choose high‑impact terms. Separate keywords with commas, no spaces. Place the most important keywords in your app's subtitle (30 characters). Avoid keyword stuffing; aim for relevance. After this, you'll have a keyword set that can improve your app's search ranking.",
                            "whatToSearch": "App Store keywords research",
                            "resources": [{ "title": "Product Page", "url": "https://developer.apple.com/app-store/product-page/" }]
                        },
                        {
                            "title": "Design compelling screenshots and preview video",
                            "description": "Create screenshots for each required device size (iPhone 6.5-inch, 5.5-inch, etc.). Use tools like Sketch, Figma, or Photoshop to overlay text and graphics that highlight key features. The first screenshot is the most important – it appears first in the gallery. For a preview video, keep it under 30 seconds, show the app in use, and make sure the first frame is engaging. Upload all assets to App Store Connect. After this, your product page will be visually appealing and improve conversion.",
                            "whatToSearch": "App Store screenshot design tips",
                            "resources": [{ "title": "Screenshots", "url": "https://developer.apple.com/app-store/product-page/", "type": "documentation" }]
                        },
                        {
                            "title": "A/B test your product page with StoreKit",
                            "description": "In App Store Connect, go to Product Page Optimization (if available in your territory). Create a test variant with different screenshots, text, or icons. Set a percentage of visitors to see the variant. After a period, compare conversion rates. Use the results to choose the winning version. This step allows you to data‑drive your ASO decisions.",
                            "whatToSearch": "Apple StoreKit product page A/B testing",
                            "resources": [{ "title": "Product Page", "url": "https://developer.apple.com/app-store/product-page/", "type": "documentation" }]
                        }
                    ],
                    "resources": [{ "title": "ASO", "url": "https://developer.apple.com/app-store/product-page/", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Creating App Metadata",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Title & Subtitle", "Keyword Field", "Localization"],
                            "description": "App Store metadata includes your app name, subtitle, description, keywords, and promotional text. The title and subtitle (together up to 30 characters for the title, 30 for the subtitle) are the most important for search ranking. Choose a title that includes your main keyword. The keyword field (100 characters) is also indexed – use commas to separate terms, and avoid repeating words already in your title. The description is for conversion, not search ranking, but it should clearly explain features and benefits. Localizing your metadata for different markets can significantly increase downloads. A common mistake is ignoring keywords or using irrelevant terms. After mastering this, you'll be able to craft metadata that boosts discoverability.",
                            "whatToSearch": "App Store metadata optimization",
                            "resources": [{ "title": "Metadata", "url": "https://www.geeksforgeeks.org/app-store-optimization-aso/", "type": "article" }]
                        },
                        {
                            "title": "Designing Screenshots and Previews",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Visual Assets", "Conversion Optimization", "Video Previews"],
                            "description": "Screenshots are often the first thing a user sees. You must provide screenshots for all required device sizes (iPhone and iPad). Use the first screenshot to communicate your app's value proposition. Add text overlays and callouts to explain features. Consider using device frames to give context. The preview video (optional) can show the app in action; it auto‑plays in the store. Keep it short (15–30 seconds) and highlight key interactions. You can A/B test different screenshot sets to see which converts better. A common mistake is using generic screenshots that don't convey the app's unique value. After this, you'll be able to create a product page that captures attention and converts visitors into downloads.",
                            "whatToSearch": "App Store screenshot design best practices",
                            "resources": [{ "title": "Screenshots", "url": "https://developer.apple.com/app-store/product-page/", "type": "documentation" }]
                        }
                    ]
                },
                {
                    "title": "Following iOS Best Practices",
                    "goals": ["mobile-dev"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Human Interface Guidelines", "Performance Optimization", "Accessibility Implementation", "Localization"],
                    "whatToSearch": "iOS Human Interface Guidelines accessibility performance",
                    "preparationIntro": {
                        "intro": "Follow Apple Human Interface Guidelines. Optimize for performance. Implement VoiceOver and Dynamic Type for accessibility.",
                        "points": ["HIG for design patterns.", "Performance: avoid main-thread blocking.", "Accessibility: VoiceOver, Dynamic Type."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Study the Human Interface Guidelines",
                            "description": "Read the HIG on Apple's website. It covers design principles, layout, navigation, and patterns like tab bars and navigation controllers. Pay attention to platform conventions (e.g., using system fonts, respecting safe areas). Apply these guidelines to your app to ensure it feels familiar and intuitive to users. After this, you'll be able to design interfaces that fit seamlessly into the iOS ecosystem.",
                            "whatToSearch": "Apple Human Interface Guidelines summary",
                            "resources": [{ "title": "HIG", "url": "https://developer.apple.com/design/human-interface-guidelines/" }]
                        },
                        {
                            "title": "Optimize performance and responsiveness",
                            "description": "Profile your app using Instruments (Time Profiler, Allocations). Look for long‑running tasks on the main thread. Offload heavy work to background queues (DispatchQueue.global, async/await). Optimize images by using asset catalogs and appropriate scales. Implement lazy loading for lists. Use efficient data structures. After this, your app will be smooth and responsive.",
                            "whatToSearch": "iOS performance optimization techniques",
                            "resources": [{ "title": "Performance", "url": "https://www.hackingwithswift.com/articles/117/the-complete-guide-to-ios-performance-optimization", "type": "article" }]
                        },
                        {
                            "title": "Make your app accessible",
                            "description": "Add accessibility labels to all meaningful UI elements: `button.accessibilityLabel = \"Submit form\"`. Test with VoiceOver: go to Settings → Accessibility → VoiceOver, then navigate through your app using gestures. Ensure Dynamic Type works: use system fonts and adjust for larger text sizes. Ensure tap targets are at least 44x44 points. After this, your app will be usable by everyone, including those with disabilities.",
                            "whatToSearch": "iOS accessibility VoiceOver tutorial",
                            "resources": [{ "title": "Accessibility", "url": "https://www.geeksforgeeks.org/accessibility-in-ios/", "type": "article" }]
                        },
                        {
                            "title": "Localize your app for multiple languages",
                            "description": "Extract all user‑visible strings into `NSLocalizedString` calls: `titleLabel.text = NSLocalizedString(\"welcome.message\", comment: \"\")`. Add a `Localizable.strings` file for each language (e.g., `fr.lproj/Localizable.strings`). Use Xcode's localization tools to export and import translations. Also localize storyboards and assets (by adding language folders). Test by changing your device language. After this, you'll be able to reach a global audience.",
                            "whatToSearch": "iOS localization NSLocalizedString tutorial",
                            "resources": [{ "title": "Localization", "url": "https://developer.apple.com/documentation/xcode/localizing-and-varying-text-with-a-string-catalog", "type": "documentation" }]
                        }
                    ],
                    "resources": [{ "title": "Best Practices", "url": "https://developer.apple.com/design/human-interface-guidelines/", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Following Human Interface Guidelines",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Design Consistency", "Platform Conventions", "Layout and Navigation"],
                            "description": "Apple's Human Interface Guidelines (HIG) are the blueprint for designing apps that feel native to iOS. They cover everything from icon sizes to navigation patterns. Following the HIG ensures your app is intuitive and comfortable for users. For example, use standard gestures (tap, swipe, pinch), place primary actions at the bottom of the screen for easy thumb reach, and use system fonts and colors unless you have a strong brand reason. The HIG also includes advice on accessibility and internationalization. A common mistake is creating custom UI elements that behave unexpectedly, frustrating users. After mastering the HIG, you'll build apps that users can pick up and use immediately, reducing friction and increasing engagement.",
                            "whatToSearch": "Apple Human Interface Guidelines iOS",
                            "resources": [{ "title": "HIG", "url": "https://www.geeksforgeeks.org/ios-design-guidelines/", "type": "article" }]
                        },
                        {
                            "title": "Optimizing Performance",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Main Thread Avoidance", "Image Optimization", "Memory Management"],
                            "description": "Performance directly impacts user retention. Slow or janky apps get uninstalled. Key practices: never block the main thread with network calls, file I/O, or heavy calculations – offload them to background queues. Use Instruments to profile CPU and memory usage. Optimize images: use asset catalogs with appropriate scales (1x, 2x, 3x) and consider using compressed formats like JPEG or WebP. Implement lazy loading for lists and images. For Core Data, batch operations in background contexts. Avoid layout thrashing by batching constraint changes. After learning these techniques, you'll ensure your app runs smoothly even on older devices, giving you a competitive edge.",
                            "whatToSearch": "iOS performance optimization guide",
                            "resources": [{ "title": "Performance", "url": "https://www.hackingwithswift.com/articles/117/the-complete-guide-to-ios-performance-optimization", "type": "article" }]
                        },
                        {
                            "title": "Implementing Accessibility",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["VoiceOver", "Dynamic Type", "Color Contrast"],
                            "description": "Accessibility means making your app usable for everyone, including people with visual, auditory, or motor impairments. In UIKit, you set `accessibilityLabel`, `accessibilityHint`, and `accessibilityTraits` on views. For example, `button.accessibilityLabel = \"Add to shopping cart\"`. You can also group elements using `UIAccessibilityElement`. Dynamic Type allows users to adjust text size; use system fonts and test with large sizes. Ensure sufficient color contrast for text. Use VoiceOver to navigate your app and fix any missing or confusing announcements. A common mistake is relying solely on visual cues without providing proper accessibility metadata. After this, you'll build inclusive apps that comply with accessibility standards and reach a wider audience.",
                            "whatToSearch": "iOS accessibility tutorial",
                            "resources": [{ "title": "Accessibility", "url": "https://www.geeksforgeeks.org/accessibility-in-ios/", "type": "article" }]
                        },
                        {
                            "title": "Localizing Your App",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["NSLocalizedString", "String Catalogs", "RTL Support"],
                            "description": "Localization adapts your app for different languages and regions. Use `NSLocalizedString` for all user‑visible text. Xcode's string catalogs simplify this: you can export and import translations. Localize storyboards by adding language‑specific versions. Also consider right‑to‑left (RTL) languages like Arabic and Hebrew – your layout should automatically mirror if you use leading/trailing constraints instead of left/right. Test by changing your device language and region. A common mistake is hard‑coding strings or forgetting to localize images with text. After mastering localization, you can expand your app's reach globally and provide a native experience for users everywhere.",
                            "whatToSearch": "iOS localization tutorial",
                            "resources": [{ "title": "Localization", "url": "https://developer.apple.com/documentation/xcode/localizing-and-varying-text-with-a-string-catalog", "type": "documentation" }]
                        }
                    ]
                },
                {
                    "title": "Building Real-World Projects",
                    "goals": ["mobile-dev"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Full‑stack iOS Development", "Portfolio Project", "SwiftUI Integration"],
                    "whatToSearch": "iOS real world project ideas portfolio",
                    "preparationIntro": {
                        "intro": "Apply all skills in a complete app. Combine networking, persistence, UI, and architecture. Build a portfolio piece.",
                        "points": ["Choose a project (notes, weather, todo).", "Use MVVM or MVC.", "Publish to App Store or TestFlight."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Choose a project idea and define its scope",
                            "description": "Select a project that interests you: a notes app with iCloud sync, a weather app using a public API, a task manager with local persistence, or a recipe catalog with image loading. Define the core features, data model, and UI screens. Set a realistic timeline. After this, you'll have a clear plan to build a portfolio‑worthy app.",
                            "whatToSearch": "iOS project ideas for beginners",
                            "resources": [{ "title": "Project Ideas", "url": "https://www.geeksforgeeks.org/ios-project-ideas/", "type": "article" }]
                        },
                        {
                            "title": "Implement the app using best practices",
                            "description": "Set up the architecture: use MVVM with Combine or async/await. Implement networking with URLSession, parse JSON with Codable. Persist data with Core Data or UserDefaults. Create a clean UI with storyboards or SwiftUI. Add features like search, filters, and image caching. Write unit tests for your ViewModels and services. After this, you'll have a fully functional app that demonstrates your skills.",
                            "whatToSearch": "iOS MVVM networking Core Data tutorial",
                            "resources": [{ "title": "100 Days", "url": "https://www.hackingwithswift.com/100" }]
                        },
                        {
                            "title": "Polish, test, and publish the app",
                            "description": "Add finishing touches: animations, haptics, error handling. Test on multiple devices and iOS versions. Prepare App Store assets: icons, screenshots, description. Submit to TestFlight for beta testing, then to the App Store. After this, you'll have a published app that you can showcase to employers.",
                            "whatToSearch": "iOS app submission checklist",
                            "resources": [{ "title": "Project Ideas", "url": "https://www.geeksforgeeks.org/ios-project-ideas/", "type": "article" }]
                        }
                    ],
                    "resources": [{ "title": "Project Ideas", "url": "https://www.hackingwithswift.com/100", "type": "article" }],
                    "subtopics": [
                        {
                            "title": "Creating Complete Applications",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["End‑to‑End Development", "Integration of Frameworks", "Portfolio Piece"],
                            "description": "A real‑world project combines everything you've learned: UI, networking, persistence, concurrency, and architecture. For example, build a GitHub client that lists repositories, shows details, and allows starring. Use MVVM with Combine, URLSession for API calls, Core Data for caching, and UICollectionView for the list. Handle errors gracefully and show loading states. Add unit tests for the ViewModel and UI tests for critical flows. Such a project demonstrates your ability to deliver a complete, polished app. A common mistake is starting too large – pick a manageable scope and iterate. After building a complete app, you'll have concrete evidence of your skills and be ready for professional iOS development roles.",
                            "whatToSearch": "iOS complete app tutorial",
                            "resources": [{ "title": "Projects", "url": "https://www.geeksforgeeks.org/ios-project-ideas/", "type": "article" }]
                        },
                        {
                            "title": "Introduction to SwiftUI",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Declarative UI", "SwiftUI Basics", "Integration with UIKit"],
                            "description": "SwiftUI is Apple's modern, declarative UI framework. You define views using structs that conform to the `View` protocol and use modifiers to change appearance. State is managed with `@State`, `@Binding`, and `@ObservedObject`. For example, `Text(\"Hello\").padding().background(Color.blue)`. SwiftUI automatically handles layout and updates when state changes. It works seamlessly with Combine for data flow. You can mix SwiftUI with UIKit using `UIHostingController` (to embed SwiftUI in UIKit) or `UIViewRepresentable` (to embed UIKit in SwiftUI). SwiftUI is the future, so learning it alongside UIKit is essential. A common pitfall is trying to use UIKit patterns in SwiftUI; embrace the declarative style. After this subtopic, you'll be able to start building views in SwiftUI, future‑proofing your skills.",
                            "whatToSearch": "SwiftUI tutorial for beginners",
                            "resources": [{ "title": "SwiftUI", "url": "https://developer.apple.com/xcode/swiftui/", "type": "documentation" }]
                        }
                    ]
                }
            ]
        }
    ]
};

