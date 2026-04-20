import { Roadmap } from '@/types/roadmap';

export const androidRoadmap: Roadmap = {
    slug: 'android',
    title: 'Android Development Roadmap',
    description: 'Follow this Android development roadmap to learn Kotlin, Jetpack, UI, APIs, testing, and publishing apps. A step-by-step guide for beginners.',
    type: 'technology',
    introduction: {
        whatIs: 'Android is Google\'s mobile operating system powering billions of devices worldwide. Android development uses Kotlin (or Java) to build apps—from simple utilities to complex social networks, games, and IoT applications. You write code that runs on phones, tablets, wearables, and more.',
        whyNeeded: 'Android has the largest global mobile market share. Companies need Android developers to build and maintain apps. Learning Android with Kotlin, Jetpack, and Compose opens doors to mobile roles, freelance work, and publishing your own apps. Kotlin is the recommended language; Jetpack and Compose are the modern toolkit.',
        technologies: ['Activities & Fragments', 'Jetpack (ViewModel, Room, Navigation)', 'Kotlin Coroutines & Flow', 'Jetpack Compose', 'Hilt & Testing'],
        introStatement: 'Follow this Android development roadmap to learn Kotlin, Jetpack, UI, APIs, testing, and publishing apps. A step-by-step guide for beginners.',
    },
    seo: {
        title: 'Android Development Roadmap – Kotlin, Jetpack, Compose | Coders.sh',
        description: 'Follow this Android development roadmap to learn Kotlin, Jetpack, UI, APIs, testing, and publishing apps. A step-by-step guide for beginners.',
        keywords: [
            'Android roadmap',
            'learn Android development',
            'Android tutorial',
            'Kotlin Android',
            'Jetpack Compose',
            'Android Studio',
            'Android app development',
            'Android course',
            'Android developer roadmap',
            'Jetpack Compose tutorial',
            'MVVM Android',
            'Android Room database',
        ],
        coursePrerequisites: [
            { name: 'Java', roadmapSlug: 'java' },
            { name: 'Kotlin', roadmapSlug: 'kotlin' },
        ],
        educationalLevel: 'Beginner to Intermediate',
        dateModified: '2026-03-25',
        faqs: [
            {
                question: 'What is Android development?',
                answer: 'Android development means building apps for phones, tablets, and other devices that run Google’s Android OS. You use Android Studio, Gradle-based projects, and the Android SDK; most new code is Kotlin (Java is still supported). You ship Android App Bundles (AAB) to Google Play, use Jetpack for architecture and background work, and build UIs with XML plus View Binding or with Jetpack Compose. Debugging with Logcat and testing on emulators or hardware are part of daily work.',
            },
            {
                question: 'How long does it take to learn Android?',
                answer: 'The time required to learn Android depends on the goals you set, the level you want to achieve, and how many hours you can dedicate each week. If your goal is to build basic apps, you may become comfortable with core concepts like Activities, layouts, and navigation within a few weeks of consistent practice. Reaching an intermediate or job-ready level—working with architecture patterns, data storage, networking, and modern UI—takes longer and usually requires building and publishing real apps. The more regularly you practice and ship projects, the faster your skills compound.',
            },
            {
                question: 'Do I need to know Kotlin before Android?',
                answer: 'You should be able to read Kotlin basics: null safety, data classes, extension functions, and coroutines at a glance. You do not need to be an expert before opening Android Studio. This roadmap reinforces Kotlin through Activities, ViewModels, and Android KTX APIs. If syntax is still unfamiliar, skim the Kotlin roadmap first or keep it open alongside your first Android modules.',
            },
            {
                question: 'What will I learn in the Android roadmap?',
                answer: 'You will move from Activities, Fragments, and RecyclerView through Navigation Component, Material components, and ViewModel + LiveData or Flow. You will persist data with Room and DataStore, call APIs with Retrofit, structure apps with MVVM and Hilt, add Jetpack Compose alongside XML, run tests, and walk through signing, Play Console checks, and release. The emphasis is on patterns you will see in Kotlin Android codebases in 2026.',
            },
            {
                question: 'Is Jetpack Compose required?',
                answer: 'Compose is Google’s recommended toolkit for new screens, yet many teams still maintain XML layouts. This roadmap uses XML and View Binding early so you can read legacy projects, then introduces Compose so you can contribute to greenfield UI. Knowing both is a practical advantage in interviews and when migrating older apps.',
            },
            {
                question: 'What is the best way to learn Android?',
                answer: 'Use the official Android Developers documentation and codelabs, keep a small project in Android Studio, and run every sample on an emulator or device. Read stack traces and Logcat output when something breaks. Iterate on one app—add Room, then Retrofit, then a WorkManager job—so each Jetpack piece has a place in your codebase. That beats copying snippets without a running app.',
            },
            {
                question: 'Should I learn everything in this Android roadmap?',
                answer: 'Treat the roadmap as a map, not a mandate. Prioritize the spine: UI layers, lifecycle-aware architecture, one networking stack, one local store, and one way to schedule background work (for example WorkManager). Defer deep dives into CameraX, media pipelines, or custom Views until a job or project needs them. Android’s surface area is huge; depth on core Jetpack beats shallow coverage of every API.',
            },
            {
                question: 'Android vs iOS development: which should I learn first?',
                answer: 'Pick Android first if you care about the widest device reach, Kotlin, and the Play ecosystem on Windows or Linux. Pick iOS first if you already use a Mac and want Swift, Xcode, and the App Store workflow. Skills like REST clients, offline caches, and MVVM transfer, but you will still relearn UI toolkits—Jetpack Compose and SwiftUI solve similar problems with different APIs.',
            },
            {
                question: 'What devices do you need for Android development?',
                answer: 'Install Android Studio on Windows, macOS, or Linux; the bundled emulator is enough to start. Add a physical phone when you need real sensors, varied screen sizes, or OEM-specific behavior. USB debugging and developer options are enough for most learning—no paid account is required until you publish to Google Play.',
            },
            {
                question: 'Can I build iOS apps with Android skills?',
                answer: 'Your Android experience helps with mobile architecture, API design, and release discipline, but iOS uses Swift, Xcode, and UIKit or SwiftUI—not Jetpack. Expect to learn new tooling and Human Interface Guidelines. Kotlin experience maps reasonably to Swift; the bigger shift is Apple’s frameworks and distribution model compared to Gradle and Play.',
            },
            {
                question: 'Is Android development good for freelancing?',
                answer: 'Yes. Clients often want Kotlin Android apps, Play Store delivery, and maintenance on existing Java or XML codebases. A portfolio with a published listing, clear MVVM structure, and screenshots beats tutorial-only projects. Rates vary by region, but mobile Android plus backend integration remains a common freelance stack for small businesses and agencies.',
            },
        ],
    },
    goalWhy: {
        'frontend-dev': 'For frontend developers, you don’t need Android to build web interfaces or UI-heavy applications. However, this roadmap is especially valuable if you want to understand how user-facing products behave on mobile platforms. It helps you think beyond the browser—covering UI performance, state handling, navigation patterns, and real-device constraints. While Android is not mandatory for frontend roles, learning it broadens your product thinking and strengthens collaboration with mobile teams. This roadmap is primarily designed for mobile developers, but frontend developers can selectively use it for practical exposure and portfolio-ready outcomes.',
        'backend-dev': 'For backend developers, you don’t need Android to design APIs, databases, or server-side systems. That said, understanding Android becomes useful when your services directly power mobile apps or when architectural decisions depend on client behavior. This roadmap helps you gain enough Android knowledge to reason about API contracts, performance trade-offs, authentication flows, and production usage. While backend work does not require deep Android expertise, this roadmap—built mainly for mobile developers—helps backend engineers build the right level of context for real-world systems.',
        'fullstack-dev': 'For fullstack developers, you don’t need Android to work across frontend and backend on the web. However, Android adds a strong mobile dimension to your skill set, helping you understand how complete features are shipped end-to-end on real devices. This roadmap focuses on core Android patterns that matter in production, enabling you to connect product requirements, APIs, and user experience more effectively. Although this roadmap is best suited for mobile developers, fullstack developers can use it to expand into mobile with clear boundaries.',
        'mobile-dev': 'As a mobile developer, Android is relevant when your apps, APIs, or workflows depend on this ecosystem. This roadmap is designed specifically for mobile development and focuses on production-ready skills rather than theory. You’ll learn how to build scalable UIs, manage state, handle data storage and networking, apply modern architecture patterns, and ship features that work reliably on real devices. The roadmap emphasizes hands-on implementation, real-world constraints, and end-to-end app delivery, ensuring that what you learn directly transfers to professional Android app development and long-term career growth.',
        'data-analyst': 'For data analysts, you don’t need Android to analyze data, build dashboards, or generate insights. However, limited Android knowledge can help you understand how data is generated, captured, and consumed inside mobile apps. This roadmap allows you to focus only on the parts that support reporting, instrumentation, automation, and better collaboration with engineering teams. While it is best designed for mobile developers, data analysts can treat it as a contextual guide rather than a full learning requirement.',
        'data-engineer': 'For data engineers, you don’t need Android to design pipelines, warehouses, or distributed systems. Android becomes relevant only when mobile apps feed into data pipelines or platform tooling. This roadmap helps you learn the practical subset of Android needed to reason about data generation, reliability, and integration points. Although the roadmap is primarily aimed at mobile developers, data engineers can selectively use it to improve delivery and system alignment.',
        'ml-engineer': 'For ML engineers, you don’t need Android to train models or build ML pipelines. Android is mainly useful when deploying models into production apps, handling on-device inference, or collaborating with mobile teams. This roadmap helps you gain enough engineering depth to integrate ML features without losing focus on core ML priorities. While it is best suited for mobile developers, ML engineers can use it as a supporting roadmap rather than a primary learning path.',
        'frontend-interviews': 'For frontend interviews, you don’t need Android expertise to clear most roles. However, understanding how Android apps are built and used in real products can strengthen your system design discussions and trade-off explanations. This roadmap helps you gain practical context that improves interview answers. Even though it is designed mainly for mobile developers, selective learning from this roadmap can add depth to frontend interview preparation.',
        'backend-interviews': 'For backend interviews, you don’t need Android to demonstrate strong server-side skills. Android knowledge becomes helpful when interview questions touch APIs, performance constraints, client-server interaction, or platform trade-offs. This roadmap strengthens your ability to reason about real-world usage scenarios. While the roadmap is best for mobile developers, backend candidates can use it to enhance practical readiness.',
        'data-interviews': 'For data interviews, you don’t need Android in most cases. However, understanding how mobile applications generate events, sync data, and consume services can improve your system-level reasoning. This roadmap helps you prioritize only the relevant Android concepts without overlearning. Although it is primarily built for mobile developers, it can still support data interview preparation when used selectively.',
    },

    sections: [
        // =========================================================================
        // PHASE 1: ANDROID BASICS (Weeks 1-2)
        // =========================================================================
        {
            "section": 1,
            "title": "Android Fundamentals & UI Components",
            "description": "Introduction to Android, Activities, Layouts, ConstraintLayout, Fragments, and RecyclerView",
            "topics": [
                {
                    "title": "Getting started with Android",
                    "goals": ["mobile-dev"],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": ["Learn Getting started with Android", "Practice Getting started with Android", "Apply Getting started with Android"],
                    "whatToSearch": "What is Android development and why build Android apps",
                    "prerequisites": [
                        { "title": "Java", "roadmapSlug": "java" },
                        { "title": "Kotlin", "roadmapSlug": "kotlin" }
                    ],
                    "preparationIntro": {
                        "intro": "Android is the dominant mobile OS globally. Before coding, understand what Android development is, why companies build for it, and what kinds of apps you can create.",
                        "points": ["Android powers billions of devices.", "Kotlin is the recommended language.", "Reach users via Google Play Store."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Read the Android overview and map out the ecosystem",
                            "description": "Open the official Android developer guide and read the introduction section thoroughly. Pay attention to how Android differs from other platforms: the role of the Linux kernel, the application sandbox, and the component model (Activities, Services, etc.). While reading, open Android Studio and create a dummy project (just the template) to visually match the concepts you're reading about. For example, locate the `AndroidManifest.xml` file and see how it declares the main Activity. Then, sketch a simple diagram on paper that connects the Android OS, the SDK, Android Studio, and your code. This exercise forces you to build a mental model that will help you understand where everything fits. After completing this, you should be able to explain to someone else the difference between an APK and an AAB, and why you'd choose one over the other for distribution.",
                            "whatToSearch": "Android developer guide overview",
                            "resources": [{ "title": "Android Overview", "url": "https://developer.android.com/guide" }]
                        },
                        {
                            "title": "Explore app types and pick your first project idea",
                            "description": "Spend 20 minutes browsing the Google Play Store on your phone or emulator. Look at the top charts and pick three apps from different categories (social, productivity, gaming). For each app, note down the main UI components you see: lists, forms, navigation drawers, tabs, etc. Then, search online for 'Android app ideas for beginners' and list at least five ideas that genuinely excite you. For each idea, write a one-sentence description and the core features. Finally, pick one idea that feels achievable (e.g., a to-do list, a calculator, a habit tracker) and sketch its main screens on paper. This will become your personal project throughout this learning path. Having a concrete goal makes every new concept immediately relevant because you'll constantly think 'how would I use this in my app?'",
                            "whatToSearch": "Types of Android apps examples",
                            "resources": [{ "title": "App Types", "url": "https://www.geeksforgeeks.org/types-of-mobile-applications/" }]
                        },
                        {
                            "title": "Articulate why Android development matters for your career",
                            "description": "Research Android's market share, revenue reports, and job demand. Use sites like Statista, Google's own Android developer site, and job boards to find data. Write a short document (200-300 words) answering three questions: (1) What percentage of smartphones run Android? (2) What types of companies hire Android developers? (3) How can you monetize an app (ads, in-app purchases, subscriptions)? Find at least one real-world example of a successful Android app (e.g., WhatsApp, Spotify) and note how they leverage Android features. Then, record a 2-minute audio or video explaining to a non-technical friend why learning Android is a valuable skill. This forces you to internalize the 'why' behind the effort, which is crucial for motivation when you hit difficult topics.",
                            "whatToSearch": "Android market share and business benefits",
                            "resources": [{ "title": "Why Android", "url": "https://developer.android.com/about", "type": "documentation" }]
                        }
                    ],
                    "resources": [{ "title": "What is Android?", "url": "https://developer.android.com/guide", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "What is Android Development?",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Understanding the Android Ecosystem"],
                            "description": "Android development is the process of creating applications that run on Google's Android operating system. You write code primarily in Kotlin (or Java) using Android Studio, which is the official IDE. The Android SDK provides libraries and tools to interact with hardware (camera, GPS) and system features (notifications, background tasks). Your finished app is packaged as an APK (Android Package) or, more commonly nowadays, an Android App Bundle (AAB). The AAB lets the Play Store deliver optimized APKs for each device, reducing download size. You'll work with core concepts like `Activity` (a screen), `Intent` (navigation), layouts (UI definition), and background components like `Service` or `WorkManager`. Understanding this ecosystem is the first step toward becoming an Android developer. After this subtopic, you should be able to explain in plain English what Android development is and what tools you need to start.",
                            "whatToSearch": "Android development overview for beginners",
                            "resources": [{ "title": "Android Overview", "url": "https://www.geeksforgeeks.org/introduction-to-android-development/", "type": "article" }]
                        },
                        {
                            "title": "Why build Android apps?",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Evaluating Android's Market Opportunity"],
                            "description": "Android powers over 70% of the world's smartphones—that's more than 3 billion active devices. For businesses, that means you can reach an enormous audience, especially in emerging markets where iOS penetration is lower. For developers, it translates to high demand: companies of all sizes need Android engineers. Beyond career opportunities, you can monetize your own apps through in-app purchases, subscriptions, or ads via Google AdMob. Android's open nature also allows you to distribute apps outside the Play Store, giving you flexibility for testing or side projects. This subtopic isn't just about numbers; it's about recognizing that the skills you're about to learn have real-world impact and can open doors to freelancing, startups, or a full-time career. After this, you should be able to list at least three compelling reasons to invest time in Android development, backed by facts or personal goals.",
                            "whatToSearch": "Benefits of learning Android development",
                            "resources": [{ "title": "Why Android", "url": "https://developer.android.com/about", "type": "documentation" }]
                        },
                        {
                            "title": "What can you build?",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Exploring Android App Possibilities"],
                            "description": "The range of apps you can create on Android is vast because the platform provides rich hardware access and software APIs. You can build social networking apps that use push notifications and real-time databases, games that leverage OpenGL ES or Unity, productivity apps that sync with cloud services, and e-commerce apps that handle payments. Android supports sensors like accelerometer, gyroscope, and fingerprint scanner; you can even build IoT apps that control smart home devices. For beginners, starting with a simple app like a calculator, a to-do list, or a weather app is perfect because it lets you practice core concepts without getting overwhelmed. As you gain confidence, you can add features like location, camera, or background sync. The key is to understand that you're not limited – the same fundamental skills (UI, data persistence, networking) apply regardless of the app's complexity. After studying this subtopic, you should be able to identify the type of app you want to build as your first project and outline its main features.",
                            "whatToSearch": "Android app ideas for beginners",
                            "resources": [{ "title": "App Types", "url": "https://www.geeksforgeeks.org/types-of-mobile-applications/", "type": "article" }]
                        }
                    ]
                },
                {
                    "title": "Setting up Android Studio",
                    "goals": ["mobile-dev"],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": ["Learn Setting up Android Studio", "Practice Setting up Android Studio", "Apply Setting up Android Studio"],
                    "whatToSearch": "Install Android Studio setup Kotlin project",
                    "preparationIntro": {
                        "intro": "Android Studio is the official IDE. Install it, create a Kotlin project, and run a Hello World app on an emulator or device.",
                        "points": ["Download Android Studio from developer.android.com.", "Create a new Kotlin project.", "Run on emulator or USB-connected device."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Install Android Studio and configure SDK",
                            "description": "Download the latest version of Android Studio from developer.android.com/studio. Run the installer and follow the setup wizard. When prompted, choose the standard installation, which will install the Android SDK, the emulator, and the necessary platform tools. After installation, open Android Studio and go to SDK Manager (the gear icon). Ensure you have the latest SDK platforms and build tools. Under 'System Settings' -> 'Android SDK', verify that you have at least one system image for an emulator (e.g., API 33 for a Pixel device). If not, download it. This step is critical because without a properly configured SDK and emulator, you won't be able to run your first app. Take your time to verify everything is installed and updated. Once done, you'll have a complete development environment ready to build Android apps.",
                            "whatToSearch": "Android Studio installation guide SDK",
                            "resources": [{ "title": "Installation", "url": "https://developer.android.com/studio/install" }]
                        },
                        {
                            "title": "Create your first Android project with Kotlin",
                            "description": "Launch Android Studio and click 'New Project'. Choose the 'Empty Activity' template – it's the simplest starting point. Give your project a name (e.g., 'MyFirstApp'), make sure 'Language' is set to Kotlin, and set the minimum SDK (API level) to at least 21 for broad compatibility. Click 'Finish' and let Android Studio build the project. This will generate a `MainActivity.kt` file and an `activity_main.xml` layout. Take a moment to explore the project structure: `app/src/main/java` contains your Kotlin code, `res/layout` holds XML files, and `build.gradle` files manage dependencies. Run the app by clicking the green triangle or pressing Shift+F10. When asked, create a new virtual device if you haven't already, or use a physical device with USB debugging enabled. Seeing 'Hello World' on your screen is your first milestone. After this step, you should feel comfortable creating new projects and running them.",
                            "whatToSearch": "Create Android app Kotlin empty activity",
                            "resources": [{ "title": "First App", "url": "https://developer.android.com/training/basics/firstapp" }]
                        },
                        {
                            "title": "Experiment with the project structure and build system",
                            "description": "Now that you have a working project, open the file `build.gradle.kts` (Module: app). This file controls the app's dependencies and build configuration. Look for `implementation` lines – these are libraries your app uses. Try changing the `compileSdk` and `targetSdk` to a different API level (e.g., from 33 to 34) and then click 'Sync Now' to see how Gradle resolves changes. Next, modify the app's `versionCode` and `versionName` in the `defaultConfig` block. Finally, locate `AndroidManifest.xml` – change the app's `android:label` and the main activity's `android:label`. These small experiments will demystify the build system and manifest, which you'll interact with constantly. The goal is to move beyond blindly following instructions and start understanding how the pieces connect. After this, you should be able to explain what Gradle does and where to find the app's name, version, and permissions.",
                            "whatToSearch": "Android Gradle build.gradle explained",
                            "resources": [{ "title": "Build Configuration", "url": "https://developer.android.com/build", "type": "documentation" }]
                        },
                        {
                            "title": "Deep dive: installing Android Studio and understanding the setup",
                            "description": "Go through the official installation guide step by step. Pay attention to the SDK location – on Windows it's usually in `C:\\Users\\[username]\\AppData\\Local\\Android\\Sdk`; on macOS it's in `/Users/[username]/Library/Android/sdk`. Open the SDK Manager and browse through the tabs: SDK Platforms (here you install Android versions), SDK Tools (like emulator, build-tools, platform-tools). Install the latest platform tools and the Android Emulator. Then, create a virtual device using Device Manager: pick a device definition (e.g., Pixel 6) and a system image (e.g., Android 14). Launch the emulator and verify it boots. If you have a physical Android device, enable Developer options (tap Build Number 7 times) and USB debugging, then connect it and run your app on it. This thorough setup ensures you won't run into 'no device' errors later. After this step, you'll be able to set up a clean environment on any machine and troubleshoot common installation issues.",
                            "whatToSearch": "Android Studio installation setup SDK",
                            "resources": [{ "title": "Setup Guide", "url": "https://www.geeksforgeeks.org/guide-to-install-and-set-up-android-studio/", "type": "article" }]
                        },
                        {
                            "title": "Project structure walkthrough: where everything lives",
                            "description": "Open the 'Project' view (usually on the left) and switch from 'Android' to 'Project' to see the actual file system. Navigate to `app/src/main/` – here you'll find `java` (or `kotlin`) for source code, `res` for resources (layouts, drawables, values), and `AndroidManifest.xml`. Inside `res/layout`, open `activity_main.xml` and switch between Design and Code views. In `res/values`, edit `strings.xml` to change the app's name and default text. Create a new file under `res/drawable` – for instance, add a simple shape drawable to see how resources are organized. This hands-on tour will help you quickly locate files when you need to modify them. After this, you should be able to confidently find where to put layouts, images, strings, and how to reference them in code.",
                            "whatToSearch": "Android project structure app folder",
                            "resources": [{ "title": "Project Structure", "url": "https://developer.android.com/studio/projects", "type": "documentation" }]
                        },
                        {
                            "title": "Gradle basics: modifying dependencies and build settings",
                            "description": "Open the `build.gradle` file for your module (app). Look for the `dependencies` block – add a new dependency for a popular library, like `implementation \"androidx.recyclerview:recyclerview:1.3.2\"`. Click 'Sync Now' and watch as Gradle downloads the library. Then, in your code, you'll be able to use `RecyclerView` (even though we haven't covered it yet). Change the `minSdk` to a higher number (e.g., 26) and see how it affects the error messages. This exercise shows you how to extend your app's capabilities with third-party libraries and how build configurations control compatibility. After completing this step, you'll understand how to add libraries, sync your project, and adjust SDK versions – a fundamental skill for any Android developer.",
                            "whatToSearch": "Android Gradle dependencies example",
                            "resources": [{ "title": "Build Configuration", "url": "https://developer.android.com/build", "type": "documentation" }]
                        },
                        {
                            "title": "Create and run your first app with a twist",
                            "description": "Instead of just running the default template, modify it to make it yours. Open `activity_main.xml` and change the `TextView`'s text to something like 'Welcome to Android!'. Then, in `MainActivity.kt`, add a button that, when clicked, changes the text to something else. You'll need to use `findViewById` or view binding to get a reference to the `TextView`. Then set an `OnClickListener` on the button and inside it, call `textView.text = \"You clicked!\"`. Run the app and test it. This simple interaction gives you immediate feedback and demonstrates the flow between UI and code. It's a small but satisfying achievement that builds confidence. After this, you'll have written your first interactive Android app and you'll be ready to dive deeper into UI components.",
                            "whatToSearch": "Android first app button click example",
                            "resources": [{ "title": "First App", "url": "https://developer.android.com/training/basics/firstapp", "type": "documentation" }]
                        }
                    ],
                    "resources": [{ "title": "Installation", "url": "https://developer.android.com/studio/install", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Installing Android Studio",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Setting Up the Development Environment"],
                            "description": "Installing Android Studio is your first practical step toward building Android apps. You'll download the installer from developer.android.com/studio and run it. During installation, you'll be asked to choose components – you should install Android Studio itself, the Android SDK, and the Android Emulator. After installation, you'll configure the SDK path (the location where Android platform versions and tools are stored). Then you'll use the SDK Manager to download additional SDK platforms (like Android 13, 14) and system images for the emulator. Finally, you'll create a virtual device (AVD) using the Device Manager, choosing a phone model and an Android version. This process might seem lengthy, but it's essential: you need a working environment to write, build, and test apps. Once you've completed this, you'll have a fully functional development setup and you can create your first project. You'll also know how to add more SDK versions later as your app requires them.",
                            "whatToSearch": "How to install Android Studio step by step",
                            "resources": [{ "title": "Setup Guide", "url": "https://www.geeksforgeeks.org/guide-to-install-and-set-up-android-studio/", "type": "article" }]
                        },
                        {
                            "title": "Understanding Project Structure",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Navigating Android Projects"],
                            "description": "When you create a new Android project, you're presented with a folder structure that can be intimidating at first. The `app` folder is the heart of your app. Inside it, `src/main/java` (or kotlin) holds your Kotlin source files; `res` holds resources like layouts (XML), images (drawable), and values (strings, colors, themes). `AndroidManifest.xml` is a crucial file that declares your app's components (activities, services), permissions, and metadata. The `build.gradle` files (at project and module levels) define dependencies and build configurations – for example, you specify the minimum SDK version, target SDK, and libraries you want to use. Understanding this structure is not just academic; it affects how you organize code, add images, and manage dependencies. After exploring this, you should be able to locate where to put a new layout, where to add a new Activity, and where to change the app's name or theme.",
                            "whatToSearch": "Android project folder structure explained",
                            "resources": [{ "title": "Project Structure", "url": "https://developer.android.com/studio/projects", "type": "documentation" }]
                        },
                        {
                            "title": "Gradle and Build System Basics",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Managing Dependencies and Builds"],
                            "description": "Gradle is the build system used by Android Studio. It compiles your code, manages dependencies (like Retrofit or Room), and packages your app into an APK or AAB. You'll interact with Gradle primarily through the `build.gradle` files. The module-level `build.gradle` (app/build.gradle) contains settings like `compileSdk` (the Android version you're compiling against), `minSdk` (the oldest Android version your app supports), and `targetSdk` (the version you've tested against). It also has a `dependencies` block where you add libraries using the `implementation` configuration. When you change these files, you must click 'Sync Now' to let Gradle download any new dependencies and update the project. Understanding Gradle helps you troubleshoot build errors, add new libraries, and configure different build variants (debug/release). After this subtopic, you'll be able to add a new library to your project and understand what the version numbers in `build.gradle` mean.",
                            "whatToSearch": "Android Gradle for beginners",
                            "resources": [{ "title": "Build Configuration", "url": "https://developer.android.com/build", "type": "documentation" }]
                        },
                        {
                            "title": "Creating Your First App",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Building a Hello World App"],
                            "description": "Creating your first app is a milestone that turns theory into practice. You'll use the 'Empty Activity' template, which gives you a single screen with a 'Hello World' message. Android Studio generates the `MainActivity` class (Kotlin file) and a layout file (`activity_main.xml`). When you run the app, the layout is inflated and displayed. You'll learn to modify the layout by changing the `TextView`'s text, adding a `Button`, or changing colors. You'll also understand the relationship between the Kotlin code and XML layout: the Activity's `onCreate` method calls `setContentView(R.layout.activity_main)` to link them. Running on an emulator or a physical device shows you the result instantly. This simple app is the foundation; you can later add more complexity, like handling button clicks or navigating to another screen. After this, you'll have completed the classic 'Hello World' ritual and be ready to explore more advanced UI components.",
                            "whatToSearch": "How to create first Android app in Kotlin",
                            "resources": [{ "title": "First App", "url": "https://developer.android.com/training/basics/firstapp", "type": "documentation" }]
                        }
                    ]
                },
                {
                    "title": "Understanding Activities",
                    "goals": ["mobile-dev"],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": ["Learn Understanding Activities", "Practice Understanding Activities", "Apply Understanding Activities"],
                    "whatToSearch": "Android Activity lifecycle Intents",
                    "preparationIntro": {
                        "intro": "An Activity represents a single screen. Learn the lifecycle callbacks and use Intents to navigate between screens.",
                        "points": ["Activity = one screen.", "Lifecycle: onCreate, onStart, onResume, onPause, onStop, onDestroy.", "Intent for navigation."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create an Activity and log its lifecycle",
                            "description": "Create a new project with an Empty Activity. In `MainActivity`, override all lifecycle methods (`onCreate`, `onStart`, `onResume`, `onPause`, `onStop`, `onDestroy`) and add a `Log.d()` statement with a unique tag in each. For example, `Log.d(\"Lifecycle\", \"onCreate called\")`. Run the app, watch the logcat output as the app starts. Then rotate the device (or emulator) and observe the sequence of method calls. Then press the home button, go back to the app, and finally press the back button to destroy the activity. This hands-on experiment will show you exactly when each method is invoked. It's crucial for understanding how to properly initialize and clean up resources. After this, you'll be able to predict what happens when the user interacts with your app, and you'll know where to put code like database connections or network calls.",
                            "whatToSearch": "Android Activity lifecycle log example",
                            "resources": [{ "title": "Activities", "url": "https://developer.android.com/guide/components/activities/intro-activities" }]
                        },
                        {
                            "title": "Add a second Activity and navigate using Intents",
                            "description": "Extend the project by creating a new Activity (File -> New -> Activity -> Empty Activity). Name it `SecondActivity`. In the first Activity, add a button to the layout. In the button's click listener, create an Intent: `Intent(this, SecondActivity::class.java)` and call `startActivity(intent)`. Run the app, click the button, and observe that the second screen appears. Press the back button to return. Then modify the Intent to pass data using `putExtra()` – for example, send a string with a key. In `SecondActivity`, retrieve the data from the intent and display it in a `TextView`. This exercise demonstrates the fundamental navigation mechanism in Android and how to pass data between screens. After this, you'll be comfortable creating multiple activities and sharing data.",
                            "whatToSearch": "Android Intent startActivity example",
                            "resources": [{ "title": "Intents", "url": "https://www.geeksforgeeks.org/android-intent-tutorial-with-examples/" }]
                        },
                        {
                            "title": "Save state across configuration changes with SavedStateHandle",
                            "description": "Create a `ViewModel` that uses `SavedStateHandle`. In `MainActivity`, add a counter with a button that increments a value. Use a `ViewModel` with a `SavedStateHandle` to store the count. When the activity is rotated, the `ViewModel` survives, and the `SavedStateHandle` ensures the count is restored even if the process is killed. To test, increment the counter, rotate the screen, and verify the count persists. Then simulate a process death (e.g., use the 'Terminate Application' button in the Android Studio Logcat or use the 'Don't keep activities' developer option) and see that the count is still there. This teaches you how to handle state in a robust way, which is essential for a professional app. After this, you'll be able to implement a `ViewModel` that survives configuration changes and process death.",
                            "whatToSearch": "Android ViewModel SavedStateHandle example",
                            "resources": [{ "title": "SavedStateHandle", "url": "https://developer.android.com/topic/libraries/architecture/viewmodel-savedstate", "type": "documentation" }]
                        },
                        {
                            "title": "Create an Activity and explore the lifecycle in depth",
                            "description": "Start a new project and name it `LifecycleDemo`. In the `MainActivity`, override `onCreate`, `onStart`, `onResume`, `onPause`, `onStop`, `onDestroy`. In each method, add a log statement and also a `Toast` message so you can visually see when each callback fires. Run the app, then perform the following actions in sequence: launch the app, press the home button, return to the app, press the back button, rotate the screen, and finally press the overview button and swipe away the app. Write down the order of logs for each action. This exercise gives you a visceral understanding of the lifecycle and prepares you to handle common scenarios like saving state before the activity is destroyed. After this, you'll be able to predict exactly what happens during configuration changes and user navigation.",
                            "whatToSearch": "Android Activity lifecycle callback order",
                            "resources": [{ "title": "Lifecycle", "url": "https://developer.android.com/guide/components/activities/activity-lifecycle", "type": "documentation" }]
                        }
                    ],
                    "resources": [{ "title": "Activities", "url": "https://developer.android.com/guide/components/activities/intro-activities", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Creating Activities",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Building Screens"],
                            "description": "An Activity is a single, focused screen that the user can interact with. To create one, you extend `AppCompatActivity` (for backward compatibility) and override `onCreate()`. Inside `onCreate()`, you call `setContentView(R.layout.your_layout)` to inflate the UI from an XML layout file. You must also register every Activity in the `AndroidManifest.xml` file using an `<activity>` tag, and designate one as the launcher Activity with an `<intent-filter>`. Each Activity operates independently, but you can navigate between them using `Intent`s. You can also pass data between Activities using `putExtra()` and retrieve it with `intent.extras`. After this subtopic, you'll be able to create multiple screens and navigate between them with data.",
                            "whatToSearch": "Android Activity create screen",
                            "resources": [{ "title": "Activity Basics", "url": "https://www.geeksforgeeks.org/activity-lifecycle-in-android-with-demo-app/", "type": "article" }]
                        },
                        {
                            "title": "Understanding Activity Lifecycle",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Managing App State"],
                            "description": "The Activity lifecycle consists of seven core callbacks: `onCreate()`, `onStart()`, `onResume()`, `onPause()`, `onStop()`, `onRestart()`, and `onDestroy()`. `onCreate()` is where you perform basic setup; `onStart()` makes the activity visible; `onResume()` begins user interaction; `onPause()` saves state before the activity loses focus; `onStop()` handles when the activity is no longer visible; `onDestroy()` cleans up resources. Configuration changes like rotation trigger the activity to be destroyed and recreated, which can cause data loss if not handled. Use `ViewModel` to retain data across these recreations. Understanding these callbacks is essential for correctly initializing and releasing resources, such as camera, network connections, or database instances. After this subtopic, you'll know which lifecycle method to use for specific tasks and how to survive configuration changes.",
                            "whatToSearch": "Android Activity lifecycle onCreate onResume",
                            "resources": [{ "title": "Lifecycle", "url": "https://developer.android.com/guide/components/activities/activity-lifecycle", "type": "documentation" }]
                        },
                        {
                            "title": "Using Intents for Navigation",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Screen Navigation"],
                            "description": "Intents are messaging objects you can use to request an action from another app component. There are two types: explicit intents specify the component to start by name (e.g., `Intent(this, DetailActivity::class.java)`), used for navigation within your own app. Implicit intents declare a general action (like `ACTION_VIEW` with a URL) and let the system find a suitable app to handle it. You can attach data with `putExtra()` (key-value pairs) and retrieve it in the target Activity using `intent.getStringExtra(\"key\")`. For results, you can use `startActivityForResult()` (deprecated) or the newer `Activity Result API`. Intents are also used to start services or broadcast messages. After this subtopic, you'll be able to navigate between screens, pass data, and launch system apps (like browser or dialer) from your app.",
                            "whatToSearch": "Android Intent explicit implicit navigation",
                            "resources": [{ "title": "Intents", "url": "https://www.geeksforgeeks.org/android-intent-tutorial-with-examples/", "type": "article" }]
                        },
                        {
                            "title": "Using SavedStateHandle with ViewModel",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["State Persistence"],
                            "description": "`SavedStateHandle` is a key-value map that survives both configuration changes and process death. It's provided as a constructor parameter to a `ViewModel` when you use `SavedStateViewModelFactory`. You can read and write values with methods like `get<String>(\"key\")` and `set(\"key\", value)`. This is particularly useful for saving UI state like form input, scroll position, or navigation arguments. Unlike `onSaveInstanceState()`, which is Activity‑specific, `SavedStateHandle` integrates seamlessly with `ViewModel` and doesn't require manual restoration in `onCreate()`. However, it's not meant for large or complex data – use Room or DataStore for that. After this subtopic, you'll be able to build ViewModels that survive process death, ensuring your users never lose their progress even if the system kills your app in the background.",
                            "whatToSearch": "Android ViewModel SavedStateHandle",
                            "resources": [{ "title": "SavedStateHandle", "url": "https://developer.android.com/topic/libraries/architecture/viewmodel-savedstate", "type": "documentation" }]
                        }
                    ]
                },
                {
                    "title": "Building User Interfaces",
                    "goals": ["mobile-dev"],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": ["Learn Building User Interfaces", "Practice Building User Interfaces", "Apply Building User Interfaces"],
                    "whatToSearch": "Android XML layout TextView Button ConstraintLayout",
                    "preparationIntro": {
                        "intro": "Define UI with XML layouts. Use common views (TextView, Button, EditText) and layout containers (ConstraintLayout, LinearLayout). Use View Binding for type-safe view access.",
                        "points": ["XML layouts in res/layout.", "Views: TextView, Button, EditText, ImageView.", "View Binding for findViewById replacement."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create an XML layout and connect views",
                            "description": "In your project, open `res/layout/activity_main.xml`. Switch to the Code view. Change the root layout to `ConstraintLayout` if it isn't already. Add a `TextView` and a `Button`. Use constraints to position them: for example, set the `TextView` to be centered in the parent, and the `Button` to be below the `TextView` with a margin. Add `android:id` attributes to both views. Then, in the `MainActivity`, use `findViewById` to get references to these views and set an `OnClickListener` on the button that changes the text of the `TextView`. Run the app and verify the button click works. This exercise gives you hands-on experience with XML layout design and basic view interaction.",
                            "whatToSearch": "Android XML layout ConstraintLayout",
                            "resources": [{ "title": "Layouts", "url": "https://www.geeksforgeeks.org/android-ui-layouts/" }]
                        },
                        {
                            "title": "Inflate and use in Activity with View Binding",
                            "description": "Enable view binding in your `build.gradle` file by adding `buildFeatures { viewBinding true }`. Sync the project. Then, instead of using `findViewById`, use the generated binding class: `ActivityMainBinding.inflate(layoutInflater)`. Set the content view with `setContentView(binding.root)`. Access views via `binding.textView` and `binding.button`. Set the click listener on the button using the binding reference. This approach is type-safe and eliminates the risk of null pointer exceptions. After this step, you'll adopt a best practice that's used in most modern Android apps.",
                            "whatToSearch": "Android View Binding example",
                            "resources": [{ "title": "UI Basics", "url": "https://developer.android.com/guide/topics/ui" }]
                        },
                        {
                            "title": "Build a form with EditText and Button",
                            "description": "Create a layout with an `EditText` for user input, a `Button`, and a `TextView` to display output. Use `ConstraintLayout` to position them nicely. In the Activity, get references to these views. Set an `OnClickListener` on the button that reads the text from the `EditText` and displays it in the `TextView`. Add a `Toast` that shows a confirmation message when the button is clicked. This will give you practice with input handling and dynamic UI updates. After this, you'll be comfortable building simple forms.",
                            "whatToSearch": "Android EditText getText example",
                            "resources": [{ "title": "Views", "url": "https://developer.android.com/reference/android/view/View", "type": "documentation" }]
                        },
                        {
                            "title": "Experiment with different layouts: LinearLayout and RelativeLayout",
                            "description": "Create a new layout file called `activity_linear.xml`. Use `LinearLayout` with `orientation=\"vertical\"` and place three buttons inside. Add `layout_weight` to one of them to see how it distributes extra space. Then create another layout with `RelativeLayout` and position views using attributes like `layout_alignParentTop` and `layout_below`. Compare the complexity of each approach. This will help you understand when to use which layout. For modern apps, `ConstraintLayout` is preferred, but knowing alternatives is useful for maintaining older code.",
                            "whatToSearch": "Android LinearLayout vs RelativeLayout",
                            "resources": [{ "title": "ViewGroups", "url": "https://www.geeksforgeeks.org/android-layout-types/", "type": "article" }]
                        }
                    ],
                    "resources": [{ "title": "UI Basics", "url": "https://developer.android.com/guide/topics/ui", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Using XML Layouts",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Designing UI with XML"],
                            "description": "XML layouts are the declarative way to define your app's user interface. Each layout file resides in `res/layout/` and uses a root `ViewGroup` (like `ConstraintLayout`) containing child views (like `TextView`, `Button`). You define attributes such as `android:layout_width`, `android:layout_height`, and `android:id`. The Layout Editor provides a visual preview, but you'll often switch to Code view for precise control. You inflate the layout in your Activity with `setContentView(R.layout.activity_main)`. XML layouts are decoupled from business logic, making it easy to change the UI without touching Kotlin code. After this subtopic, you'll be able to create and modify layouts, and understand the relationship between the XML and your Activity.",
                            "whatToSearch": "Android XML layout design",
                            "resources": [{ "title": "Layouts", "url": "https://www.geeksforgeeks.org/android-ui-layouts/", "type": "article" }]
                        },
                        {
                            "title": "Using Common Views",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Working with Widgets"],
                            "description": "Android provides a set of basic views that you'll use in almost every app. `TextView` displays text, `Button` handles clicks, `EditText` accepts user input, `ImageView` shows images, and `CheckBox`/`RadioButton` offer selection. You can set click listeners programmatically with `setOnClickListener` or via the `android:onClick` attribute in XML. For `EditText`, use `getText().toString()` to retrieve input. You can also style views using themes, styles, or inline attributes like `android:textColor` and `android:background`. Understanding these views is the foundation of building any UI. After this subtopic, you'll be able to create a simple interactive screen with multiple input and output controls.",
                            "whatToSearch": "Android TextView Button EditText",
                            "resources": [{ "title": "Views", "url": "https://developer.android.com/reference/android/view/View", "type": "documentation" }]
                        },
                        {
                            "title": "Using ViewGroups and Layouts",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Organizing UI Components"],
                            "description": "ViewGroups are containers that hold and arrange child views. `ConstraintLayout` is the most flexible and recommended layout; it allows you to position views using constraints (e.g., `app:layout_constraintStart_toEndOf`). `LinearLayout` arranges children in a single row or column, with optional `layout_weight` to distribute space. `RelativeLayout` positions views relative to each other or the parent. Using too many nested layouts can hurt performance, so `ConstraintLayout` is preferred because it creates a flat hierarchy. After this subtopic, you'll be able to choose the appropriate layout for different UI structures and create responsive designs that adapt to different screen sizes.",
                            "whatToSearch": "Android ConstraintLayout LinearLayout ViewGroup",
                            "resources": [{ "title": "ViewGroups", "url": "https://www.geeksforgeeks.org/android-layout-types/", "type": "article" }]
                        },
                        {
                            "title": "Using View Binding",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Type-Safe View Access"],
                            "description": "View Binding is a feature that generates a binding class for each XML layout file. Instead of using `findViewById` (which is error-prone and verbose), you get a class with direct properties for each view that has an ID. For example, if your layout has a `Button` with `android:id=\"@+id/button\"`, the binding class will have a `button` property. To use it, enable `viewBinding` in your `build.gradle` and then in the Activity, do `val binding = ActivityMainBinding.inflate(layoutInflater)` and `setContentView(binding.root)`. Then you can access views as `binding.button`. View Binding is null-safe and reduces boilerplate. It's the recommended way to interact with views in new projects. After this subtopic, you'll be able to replace `findViewById` with a safer, more efficient approach.",
                            "whatToSearch": "Android View Binding",
                            "resources": [{ "title": "View Binding", "url": "https://developer.android.com/topic/libraries/view-binding", "type": "documentation" }]
                        }
                    ]
                },
                {
                    "title": "Using ConstraintLayout",
                    "goals": ["mobile-dev"],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": ["Learn Using ConstraintLayout", "Practice Using ConstraintLayout", "Apply Using ConstraintLayout"],
                    "whatToSearch": "Android ConstraintLayout constraints guidelines",
                    "preparationIntro": {
                        "intro": "ConstraintLayout positions views with constraints. Use guidelines and barriers for advanced layouts that adapt to screen size.",
                        "points": ["Constraints link views to parent or each other.", "Guidelines: invisible reference lines.", "Barriers: groups of views for spacing."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Build a layout with constraints",
                            "description": "Create a new layout file and set `ConstraintLayout` as the root. Add a `TextView` and a `Button`. Use the Layout Editor's constraints tool to connect the `TextView`'s top and left to the parent top and left. Then constrain the `Button`'s top to the `TextView`'s bottom, and its left to the parent left. Run the app and rotate the screen; notice how the layout adapts. Then open the XML and manually edit the constraints to understand the attributes like `app:layout_constraintTop_toBottomOf` and `app:layout_constraintStart_toStartOf`. This hands-on experience will solidify your understanding of how constraints work.",
                            "whatToSearch": "Android ConstraintLayout constraints",
                            "resources": [{ "title": "ConstraintLayout", "url": "https://developer.android.com/develop/ui/views/layout/constraint-layout" }]
                        },
                        {
                            "title": "Use guidelines for responsive spacing",
                            "description": "In the same layout, add a vertical `Guideline` from the Palette (in Design view) or directly in XML: `<androidx.constraintlayout.widget.Guideline android:id=\"@+id/guideline\" android:orientation=\"vertical\" app:layout_constraintGuide_percent=\"0.5\" />`. Then constrain a view's start to this guideline, so it's always centered horizontally. Add another view and constrain it to the same guideline but with an offset. Experiment with different percentages and see how the UI adjusts when the screen size changes. Guidelines are perfect for creating responsive designs without hardcoding pixel values.",
                            "whatToSearch": "Android ConstraintLayout Guideline",
                            "resources": [{ "title": "Guideline", "url": "https://developer.android.com/reference/androidx/constraintlayout/widget/Guideline" }]
                        },
                        {
                            "title": "Create a barrier to handle dynamic view sizes",
                            "description": "Place two `TextView`s side by side, each with text of different lengths. Add a `Button` below them. Instead of aligning the button to the bottom of a specific `TextView`, use a `Barrier` that aligns to the bottom of whichever `TextView` is taller. In XML, add a `<androidx.constraintlayout.widget.Barrier android:id=\"@+id/barrier\" app:barrierDirection=\"bottom\" app:constraint_referenced_ids=\"textView1,textView2\" />`. Then constrain the button's top to the barrier. This is useful when you have elements whose sizes are unknown at design time. After this, you'll be able to handle complex, dynamic layouts.",
                            "whatToSearch": "Android ConstraintLayout Barrier example",
                            "resources": [{ "title": "Helpers", "url": "https://developer.android.com/reference/androidx/constraintlayout/widget/Guideline", "type": "documentation" }]
                        }
                    ],
                    "resources": [{ "title": "ConstraintLayout", "url": "https://developer.android.com/develop/ui/views/layout/constraint-layout", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Creating Responsive Layouts",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Adaptive UI Design"],
                            "description": "`ConstraintLayout` allows you to create complex, responsive UIs without nested views. You position views by creating constraints (connections) between their sides and the parent or other views. For example, `app:layout_constraintStart_toEndOf` links the start of one view to the end of another. You can also use `match_constraint` (0dp) to make a view expand to fill available space, combined with `layout_constraintWidth_percent` for proportional sizing. Chains (a group of views linked in a horizontal or vertical chain) let you distribute space evenly. Unlike `RelativeLayout`, `ConstraintLayout` has a flat hierarchy, which improves performance. After this subtopic, you'll be able to build UIs that adapt to different screen sizes and orientations with minimal code.",
                            "whatToSearch": "Android ConstraintLayout responsive",
                            "resources": [{ "title": "Constraints", "url": "https://www.geeksforgeeks.org/constraintlayout-in-android/", "type": "article" }]
                        },
                        {
                            "title": "Using Guidelines and Barriers",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Advanced Positioning"],
                            "description": "Guidelines are invisible lines you can place at a specific percentage or absolute position. They help you create flexible layouts without hardcoding margins. For instance, you can set a vertical guideline at 30% of the parent's width and align views to it. Barriers are more powerful: they group multiple views and create a virtual line at the furthest edge of the group. This is invaluable when you have dynamic content (like text that may wrap) and you want another view to always be below the tallest item in the group. Both features reduce the need for nested layouts and make your UI more maintainable. After this subtopic, you'll be able to create layouts that gracefully handle varying content sizes.",
                            "whatToSearch": "Android Guideline Barrier ConstraintLayout",
                            "resources": [{ "title": "Helpers", "url": "https://developer.android.com/reference/androidx/constraintlayout/widget/Guideline", "type": "documentation" }]
                        }
                    ]
                },
                {
                    "title": "Working with Fragments",
                    "goals": ["mobile-dev"],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": ["Learn Working with Fragments", "Practice Working with Fragments", "Apply Working with Fragments"],
                    "whatToSearch": "Android Fragment lifecycle ViewModel",
                    "preparationIntro": {
                        "intro": "Fragments are reusable UI components within an Activity. Use FragmentManager for transactions. Share data via ViewModel or interfaces.",
                        "points": ["Fragment = modular screen piece.", "FragmentManager for add/replace/remove.", "ViewModel for shared UI data."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create a Fragment and add it to an Activity",
                            "description": "Create a new project with an Empty Activity. Then create a new Fragment: File -> New -> Fragment -> Fragment (Blank). This will generate a Kotlin class and an XML layout file. In the Activity's layout, add a `FragmentContainerView` with an ID. In the Activity's `onCreate`, use the `supportFragmentManager` to begin a transaction and replace the container with an instance of your fragment: `supportFragmentManager.beginTransaction().replace(R.id.container, MyFragment()).commit()`. Run the app; you should see the fragment's UI. This exercise teaches you the basics of fragment creation and hosting.",
                            "whatToSearch": "Android create Fragment onCreateView",
                            "resources": [{ "title": "Fragments", "url": "https://developer.android.com/guide/fragments" }]
                        },
                        {
                            "title": "Replace Fragment in transaction with back stack",
                            "description": "Add a second fragment. In the first fragment, add a button that replaces itself with the second fragment. Use `parentFragmentManager.beginTransaction().replace(R.id.container, SecondFragment()).addToBackStack(null).commit()`. Press the back button to return to the first fragment. This demonstrates how fragment transactions work with back navigation. Also experiment with `add()` instead of `replace()` to stack fragments on top of each other. Understanding transactions is key to building multi-screen apps.",
                            "whatToSearch": "Android Fragment transaction replace",
                            "resources": [{ "title": "Fragment Basics", "url": "https://www.geeksforgeeks.org/introduction-fragments-android/" }]
                        },
                        {
                            "title": "Communicate between fragments using ViewModel",
                            "description": "Create a shared `ViewModel` scoped to the Activity. Use `activityViewModels()` in both fragments to get the same instance. In one fragment, update a `LiveData` or `StateFlow`; in the other, observe the changes and update the UI. This pattern is the recommended way to share data between fragments. After this step, you'll be able to build apps where fragments can seamlessly communicate without tight coupling.",
                            "whatToSearch": "Android Fragment communication ViewModel",
                            "resources": [{ "title": "Communication", "url": "https://www.geeksforgeeks.org/how-to-communicate-between-fragments-in-android/", "type": "article" }]
                        }
                    ],
                    "resources": [{ "title": "Fragments", "url": "https://developer.android.com/guide/fragments", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Creating Fragments",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Modular UI Components"],
                            "description": "A `Fragment` represents a portion of UI that can be reused across different activities. To create one, you extend `Fragment` (or `androidx.fragment.app.Fragment`) and override `onCreateView()` to inflate its layout. You can add a fragment to an activity by using `FragmentManager` transactions: `beginTransaction().add(R.id.container, fragment).commit()`. Fragments have their own lifecycle that is closely tied to the host activity's lifecycle. They are particularly useful for building responsive UIs that adapt to different screen sizes (like master-detail layouts). After this subtopic, you'll be able to create fragments and embed them in activities, making your app modular and reusable.",
                            "whatToSearch": "Android Fragment create add",
                            "resources": [{ "title": "Fragment Basics", "url": "https://www.geeksforgeeks.org/introduction-fragments-android/", "type": "article" }]
                        },
                        {
                            "title": "Understanding Fragment Lifecycle",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Fragment Lifecycle Management"],
                            "description": "The fragment lifecycle includes additional callbacks beyond the activity lifecycle: `onAttach()` (fragment attached to activity), `onCreateView()` (create UI), `onViewCreated()` (view is ready), `onDestroyView()` (UI destroyed), and `onDetach()` (detached from activity). Use `onViewCreated()` for setting up views and observers. Because fragments can be destroyed and recreated separately from the activity, it's crucial to use `viewLifecycleOwner` for observing `LiveData` or `Flow`, ensuring you don't leak observers when the fragment's view is destroyed. Understanding these callbacks prevents common bugs like using views after they've been destroyed. After this subtopic, you'll know exactly where to initialize and clean up resources in a fragment.",
                            "whatToSearch": "Android Fragment lifecycle onViewCreated",
                            "resources": [{ "title": "Fragment Lifecycle", "url": "https://developer.android.com/guide/fragments/lifecycle", "type": "documentation" }]
                        },
                        {
                            "title": "Communicating Between Fragments",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Inter-Fragment Communication"],
                            "description": "Fragments should not communicate directly with each other; instead, they should use a shared `ViewModel` scoped to the activity. Using `activityViewModels()`, both fragments get the same `ViewModel` instance. You can expose `LiveData` or `StateFlow` from the `ViewModel` and observe it in fragments. Alternatively, you can use interfaces with callbacks, but that's more error-prone. The `ViewModel` approach ensures data survives configuration changes and follows the separation of concerns. After this subtopic, you'll be able to build complex UIs where fragments can send and receive data without tight coupling, making your code easier to test and maintain.",
                            "whatToSearch": "Android Fragment communication ViewModel",
                            "resources": [{ "title": "Communication", "url": "https://www.geeksforgeeks.org/how-to-communicate-between-fragments-in-android/", "type": "article" }]
                        }
                    ]
                },
                {
                    "title": "Using RecyclerView",
                    "goals": ["mobile-dev"],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": ["Learn Using RecyclerView", "Practice Using RecyclerView", "Apply Using RecyclerView"],
                    "whatToSearch": "Android RecyclerView Adapter ViewHolder",
                    "preparationIntro": {
                        "intro": "RecyclerView displays scrollable lists efficiently. Implement Adapter and ViewHolder to bind data to items. Use DiffUtil for updates.",
                        "points": ["RecyclerView for lists.", "Adapter + ViewHolder bind data.", "LayoutManager (Linear, Grid) controls layout."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create RecyclerView and Adapter",
                            "description": "In your layout, add a `RecyclerView` with an ID. In your Activity or Fragment, create a simple data class (e.g., `Item(name: String)`). Then create an adapter class that extends `RecyclerView.Adapter<YourViewHolder>`. Inside the adapter, create a `ViewHolder` class that holds the views for each item. Override `onCreateViewHolder`, `onBindViewHolder`, and `getItemCount`. In `onCreateViewHolder`, inflate a layout for each item. In `onBindViewHolder`, bind the data to the views. Finally, set the adapter on the `RecyclerView` along with a `LinearLayoutManager`. Run the app and see a simple list. This is the basic pattern for any list in Android.",
                            "whatToSearch": "Android RecyclerView Adapter ViewHolder",
                            "resources": [{ "title": "RecyclerView", "url": "https://developer.android.com/guide/topics/ui/layout/recyclerview" }]
                        },
                        {
                            "title": "Handle item clicks",
                            "description": "Add a click listener to your adapter. Pass a lambda or an interface from the Activity/Fragment to the adapter constructor. In `onBindViewHolder`, set an `OnClickListener` on the item view that invokes the callback with the item's position or data. Then, in the Activity, implement the callback to navigate to a detail screen or show a `Toast`. This teaches you how to make lists interactive.",
                            "whatToSearch": "Android RecyclerView item click",
                            "resources": [{ "title": "Click Handling", "url": "https://www.geeksforgeeks.org/how-to-create-an-onclick-listener-of-recyclerview-in-a-kotlin-android/" }]
                        },
                        {
                            "title": "Improve performance with DiffUtil and ListAdapter",
                            "description": "Refactor your adapter to extend `ListAdapter` instead of `RecyclerView.Adapter`. Implement `DiffUtil.ItemCallback` to compare items. Then you can call `submitList(newList)` instead of manually updating the list. The adapter will automatically compute differences and perform efficient updates with animations. This is a best practice for any list that updates dynamically.",
                            "whatToSearch": "Android RecyclerView DiffUtil ListAdapter",
                            "resources": [{ "title": "ListAdapter", "url": "https://developer.android.com/reference/androidx/recyclerview/widget/ListAdapter", "type": "documentation" }]
                        },
                        {
                            "title": "Use different LayoutManagers",
                            "description": "Try changing the layout manager from `LinearLayoutManager` to `GridLayoutManager` or `StaggeredGridLayoutManager`. Observe how the list changes. This demonstrates how flexible `RecyclerView` is for different UI patterns.",
                            "whatToSearch": "Android RecyclerView LayoutManager",
                            "resources": [{ "title": "RecyclerView Basics", "url": "https://www.geeksforgeeks.org/android-recyclerview/", "type": "article" }]
                        }
                    ],
                    "resources": [{ "title": "RecyclerView", "url": "https://developer.android.com/guide/topics/ui/layout/recyclerview", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Displaying Lists Efficiently",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Efficient List Rendering"],
                            "description": "`RecyclerView` is the modern, efficient way to display scrollable lists. Unlike `ListView`, it recycles views: when an item scrolls off the screen, its view is reused for the new item, saving memory and CPU. You control the layout via a `LayoutManager` – `LinearLayoutManager` for vertical/horizontal lists, `GridLayoutManager` for grids, and `StaggeredGridLayoutManager` for uneven grids. You can also add item decorations (dividers) and animations. `RecyclerView` is the foundation of most data-heavy apps. After this subtopic, you'll be able to display large datasets smoothly without performance issues.",
                            "whatToSearch": "Android RecyclerView list scroll",
                            "resources": [{ "title": "RecyclerView Basics", "url": "https://www.geeksforgeeks.org/android-recyclerview/", "type": "article" }]
                        },
                        {
                            "title": "Creating Adapters and ViewHolders",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Binding Data to Lists"],
                            "description": "The adapter acts as a bridge between your data and the `RecyclerView`. You create a `ViewHolder` subclass that holds references to views (e.g., `TextView`, `ImageView`). In `onCreateViewHolder`, you inflate the item layout and return a new `ViewHolder`. In `onBindViewHolder`, you populate the views with data from your dataset at the given position. `getItemCount()` returns the total number of items. This pattern decouples the data from the UI and allows efficient recycling. After this subtopic, you'll be able to write adapters for any type of list, handling different item types if needed.",
                            "whatToSearch": "Android RecyclerView Adapter onBindViewHolder",
                            "resources": [{ "title": "Adapter", "url": "https://developer.android.com/guide/topics/ui/layout/recyclerview#implement-adapter", "type": "documentation" }]
                        },
                        {
                            "title": "Using DiffUtil and ListAdapter",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Efficient Data Updates"],
                            "description": "When your dataset changes, manually notifying the adapter (e.g., `notifyDataSetChanged()`) is inefficient and loses animations. `DiffUtil` calculates the difference between old and new lists, and `ListAdapter` uses it to perform minimal, animated updates. You implement `DiffUtil.ItemCallback` to define how items are compared (e.g., by ID and content). Then you call `submitList(newList)` on the adapter. This is especially useful when data comes from network or database updates. After this subtopic, you'll be able to handle list updates smoothly and efficiently, improving user experience.",
                            "whatToSearch": "Android RecyclerView DiffUtil ListAdapter",
                            "resources": [{ "title": "ListAdapter", "url": "https://developer.android.com/reference/androidx/recyclerview/widget/ListAdapter", "type": "documentation" }]
                        },
                        {
                            "title": "Handling Item Clicks",
                            "goals": ["mobile-dev"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Interactive Lists"],
                            "description": "Making items clickable is common in lists. You can set a click listener inside `onBindViewHolder` on the item view, or create a separate interface and pass it to the adapter. For advanced cases, you can use `RecyclerView.addOnItemTouchListener`. When an item is clicked, you typically navigate to a detail screen or show a dialog. Pass the item's data (or an identifier) to the listener. Avoid memory leaks by using weak references or lifecycle-aware components. After this subtopic, you'll be able to turn a static list into an interactive component that responds to user taps.",
                            "whatToSearch": "Android RecyclerView onClick listener",
                            "resources": [{ "title": "Click Handling", "url": "https://www.geeksforgeeks.org/how-to-create-an-onclick-listener-of-recyclerview-in-a-kotlin-android/", "type": "article" }]
                        }
                    ]
                }
            ]
        },
        {
            "section": 2,
            "title": "Data Storage & Networking",
            "description": "DataStore, Room, Files, Retrofit, and Image Loading",
            "topics": [
                {
                    "title": "Using Jetpack DataStore",
                    "goals": ["mobile-dev"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Learn Using Jetpack DataStore", "Practice Using Jetpack DataStore", "Apply Using Jetpack DataStore"],
                    "whatToSearch": "Android DataStore Preferences Proto",
                    "preparationIntro": {
                        "intro": "DataStore replaces SharedPreferences for key-value or typed storage. Coroutine-based, type-safe, and handles migration.",
                        "points": ["Preferences DataStore: key-value.", "Proto DataStore: typed objects.", "Read/write via Flow."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create and use Preferences DataStore",
                            "description": "Add the DataStore dependency to your `build.gradle` file. Then create a `PreferencesDataStore` instance using `preferencesDataStore` delegate. Define a key with `PreferencesKey` (e.g., `val EXAMPLE_KEY = stringPreferencesKey(\"example\")`). In your `ViewModel`, collect the Flow from `dataStore.data` and map it to your UI state. Write to it using `edit { preferences -> preferences[EXAMPLE_KEY] = \"new value\" }`. Run the app, change the value, rotate the screen, and verify that the value persists across configuration changes. Also kill the app and reopen it – the value should still be there. This hands‑on will teach you how DataStore works and why it’s superior to `SharedPreferences` for modern apps.",
                            "whatToSearch": "Android Preferences DataStore create",
                            "resources": [{ "title": "DataStore", "url": "https://developer.android.com/topic/libraries/architecture/datastore" }]
                        },
                        {
                            "title": "Read and write with Preferences DataStore using Flow",
                            "description": "Now that you have a DataStore instance, practice reading and writing. In your `ViewModel`, create a `StateFlow` that collects the DataStore Flow: `val exampleFlow = dataStore.data.map { preferences -> preferences[EXAMPLE_KEY] ?: \"default\" }.stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), \"default\")`. Then, write a function that updates the value: `suspend fun updateValue(newValue: String) { dataStore.edit { it[EXAMPLE_KEY] = newValue } }`. Call this function from your UI when a button is clicked. Observe how the UI updates automatically because the `StateFlow` emits the new value. This demonstrates the reactive nature of DataStore. After this, you’ll be comfortable integrating DataStore into a real‑world app.",
                            "whatToSearch": "Android DataStore read write Flow",
                            "resources": [{ "title": "Preferences", "url": "https://developer.android.com/topic/libraries/architecture/datastore#preferences-datastore" }]
                        },
                        {
                            "title": "Set up Proto DataStore for typed objects",
                            "description": "Create a `.proto` file under `src/main/proto/` defining your message (e.g., `UserPreferences`). Add the necessary protobuf plugin and dependencies. Generate the Java/Kotlin classes. Then create a `Serializer` that implements `Serializer<UserPreferences>`. Instantiate your Proto DataStore using `dataStore` delegate with the serializer. Read and write using `updateData { current -> current.toBuilder().setTheme(theme).build() }`. Observe that you can now store complex objects directly. This step will take some setup, but it’s worth it for apps that need structured storage. After this, you’ll be able to store typed objects safely and efficiently.",
                            "whatToSearch": "Android Proto DataStore typed",
                            "resources": [{ "title": "Proto", "url": "https://developer.android.com/topic/libraries/architecture/datastore#proto-datastore", "type": "documentation" }]
                        }
                    ],
                    "resources": [{ "title": "DataStore", "url": "https://developer.android.com/topic/libraries/architecture/datastore", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Preferences DataStore",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Storing Key-Value Data Asynchronously"],
                            "description": "`PreferencesDataStore` is the modern replacement for `SharedPreferences`. It stores key‑value pairs (strings, ints, booleans, etc.) using Kotlin coroutines and `Flow`. You define keys with `Preferences.Key<T>` and read data via a `Flow` that emits the current value whenever the data changes. Writing is done with `suspend` functions using `edit { }`, which returns a `Flow` of the update. Unlike `SharedPreferences`, DataStore is asynchronous, type‑safe, and can be observed reactively. It also handles migration from `SharedPreferences` automatically if you need to upgrade an existing app. A common pitfall is trying to read from the main thread – DataStore’s `data` flow is safe to collect on the main thread because it dispatches internally. Use `data.first()` for one‑time reads, but prefer `Flow` for reactive UIs. After this subtopic, you’ll be able to replace all `SharedPreferences` code with a more robust, coroutine‑friendly solution.",
                            "whatToSearch": "Android Preferences DataStore key-value example",
                            "resources": [{ "title": "Preferences", "url": "https://developer.android.com/topic/libraries/architecture/datastore#preferences-datastore", "type": "documentation" }]
                        },
                        {
                            "title": "Proto DataStore",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Storing Typed Objects"],
                            "description": "When you need to store structured data (like user settings with nested fields), `Proto DataStore` is the answer. It uses Protocol Buffers (protobuf) to define your data schema in a `.proto` file, which generates Kotlin classes. You provide a `Serializer` that knows how to read and write the protobuf messages. Then you get a `DataStore<T>` that exposes a `Flow<T>` of the current data and a `suspend` function `updateData` to modify it. Because the schema is defined in a `.proto` file, it’s strongly typed and supports migrations. Proto DataStore is ideal for complex settings, user profiles, or any structured data that needs to persist across app restarts. The trade‑off is more setup (protobuf plugin, serializer), but for larger apps it pays off in maintainability. After this subtopic, you’ll be able to store any Kotlin data class safely in a typed, versioned manner.",
                            "whatToSearch": "Android Proto DataStore setup",
                            "resources": [{ "title": "Proto", "url": "https://developer.android.com/topic/libraries/architecture/datastore#proto-datastore", "type": "documentation" }]
                        }
                    ]
                },
                {
                    "title": "Using Room Database",
                    "goals": ["mobile-dev"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Learn Using Room Database", "Practice Using Room Database", "Apply Using Room Database"],
                    "whatToSearch": "Android Room database Entity DAO",
                    "preparationIntro": {
                        "intro": "Room is SQLite abstraction for local persistence. Define Entity, DAO, and Database. Use suspend/Flow for queries.",
                        "points": ["@Entity for tables.", "@Dao for queries.", "@Database ties it together."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Define an Entity and DAO for a simple table",
                            "description": "Create a data class for a user, annotate it with `@Entity(tableName = \"users\")`. Add a primary key with `@PrimaryKey(autoGenerate = true)`. Then create a `@Dao` interface. Add a method to insert a user (`@Insert suspend fun insert(user: User)`) and a method to get all users that returns `Flow<List<User>>` (`@Query(\"SELECT * FROM users\") fun getAll(): Flow<List<User>>`). Run the project to see that Room generates the implementation. This step will give you a solid foundation in defining tables and DAOs.",
                            "whatToSearch": "Android Room Entity DAO",
                            "resources": [{ "title": "Room", "url": "https://developer.android.com/training/data-storage/room" }]
                        },
                        {
                            "title": "Create the Database class and build it",
                            "description": "Define an abstract class that extends `RoomDatabase`. Annotate it with `@Database(entities = [User::class], version = 1)`. Inside, declare an abstract method that returns your `UserDao`. In your application (or using dependency injection), create a `Room.databaseBuilder()` using the application context and the database class. For simplicity, you can add `.allowMainThreadQueries()` during development, but never in production. Also add `fallbackToDestructiveMigration()` to avoid migration errors while learning. Build and run – you now have a working local database. After this, you’ll understand how Room integrates all the pieces.",
                            "whatToSearch": "Android Room setup dependencies",
                            "resources": [{ "title": "Room Setup", "url": "https://www.geeksforgeeks.org/how-to-create-and-add-data-to-sqlite-database-in-android/", "type": "article" }]
                        },
                        {
                            "title": "Perform CRUD operations in a ViewModel",
                            "description": "In your `ViewModel`, inject the `UserDao` (or the database). Inside a coroutine scope (`viewModelScope`), call `insert` and `getAll` functions. Expose the `Flow<List<User>>` to your UI using `stateIn` or collect it in the fragment/activity. Build a simple UI with a button to insert a user and a `RecyclerView` that updates automatically from the Flow. Observe that when you insert a new user, the UI updates without manual refresh. This demonstrates Room’s reactive capabilities. After this, you’ll be able to build a full CRUD app with Room.",
                            "whatToSearch": "Android Room CRUD insert update delete",
                            "resources": [{ "title": "CRUD", "url": "https://www.geeksforgeeks.org/android-room-with-a-view-kotlin/", "type": "article" }]
                        },
                        {
                            "title": "Explore relations: @Embedded and @Relation",
                            "description": "Create a second entity, for example `Address`, and link it to a user with a foreign key. Use `@Embedded` to embed a field inside another entity when you want to store it in the same table. For one‑to‑many relationships, create a data class that holds a user and its list of addresses, and use `@Relation` in a POJO. Write a DAO method that returns `Flow<List<UserWithAddresses>>` using a JOIN query. This step will prepare you for real‑world apps where entities are interconnected. After this, you’ll be able to model complex database schemas with Room.",
                            "whatToSearch": "Android Room Relation Embedded",
                            "resources": [{ "title": "Relations", "url": "https://developer.android.com/training/data-storage/room/relationships", "type": "documentation" }]
                        }
                    ],
                    "resources": [{ "title": "Room", "url": "https://developer.android.com/training/data-storage/room", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Setting up Room",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Integrating SQLite with Kotlin"],
                            "description": "Room is an abstraction layer over SQLite that eliminates boilerplate and provides compile‑time verification of SQL queries. To set it up, add the Room dependencies (`androidx.room:room-runtime`, `room-ktx`, and the KSP or kapt plugin). Then create an `@Entity` class for each table, a `@Dao` interface with query methods, and an `@Database` abstract class that extends `RoomDatabase`. Build the database using `Room.databaseBuilder()` and instantiate it (usually as a singleton). For development, you can use `.allowMainThreadQueries()` temporarily, but avoid it in release. Always use `.fallbackToDestructiveMigration()` during development to avoid schema version issues. After this setup, you can start performing queries. After this subtopic, you’ll be able to configure Room correctly in any project.",
                            "whatToSearch": "Android Room setup dependencies",
                            "resources": [{ "title": "Room Setup", "url": "https://www.geeksforgeeks.org/how-to-create-and-add-data-to-sqlite-database-in-android/", "type": "article" }]
                        },
                        {
                            "title": "Creating Entities and DAOs",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Defining Tables and Queries"],
                            "description": "An `@Entity` represents a table. You define fields as properties, annotate a primary key with `@PrimaryKey`, and optionally use `@ColumnInfo` to specify column names. For DAOs (Data Access Objects), you write methods annotated with `@Query`, `@Insert`, `@Update`, `@Delete`. Room can return `Flow`, `LiveData`, `suspend`, or `List` types. Using `suspend` functions ensures they run on a background thread when called from coroutines. A common pattern is to return `Flow<List<T>>` for reactive UI updates. Use `@Transaction` to combine multiple operations in a single atomic unit. After this subtopic, you’ll be able to define your database schema and write type‑safe, compile‑time verified queries.",
                            "whatToSearch": "Android Room Entity DAO Query",
                            "resources": [{ "title": "Entities DAOs", "url": "https://developer.android.com/training/data-storage/room/defining-data", "type": "documentation" }]
                        },
                        {
                            "title": "Performing CRUD Operations",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Data Manipulation"],
                            "description": "CRUD (Create, Read, Update, Delete) operations are the core of data persistence. Insert a record with `@Insert` (can return `long` row ID). Update with `@Update` (returns number of rows updated). Delete with `@Delete`. For reads, `@Query` supports complex SQL. You can return `LiveData` or `Flow` to observe changes. Call these methods from a coroutine (e.g., in `viewModelScope`) to avoid blocking the main thread. Room also supports `suspend` functions for one‑time queries. Remember that inserts and updates are automatically performed in a transaction when called from a suspend function. After this subtopic, you’ll be able to add, update, delete, and observe data in your database with confidence.",
                            "whatToSearch": "Android Room CRUD insert update delete",
                            "resources": [{ "title": "CRUD", "url": "https://www.geeksforgeeks.org/android-room-with-a-view-kotlin/", "type": "article" }]
                        },
                        {
                            "title": "Using Relations (@Relation, @Embedded)",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Modeling Relationships"],
                            "description": "Real‑world apps often have relationships between tables. `@Embedded` allows you to nest an object inside another entity’s table (like embedding an address in a user table). For one‑to‑many or many‑to‑many relationships, you define a POJO that contains the parent and a list of children, and annotate the children list with `@Relation`. Room then executes the appropriate SQL queries automatically. However, be cautious of N+1 queries – use `@Relation` carefully, and for performance, consider writing custom queries with JOINs. After this subtopic, you’ll be able to model complex data structures (e.g., users with posts, orders with items) in a clean and efficient way.",
                            "whatToSearch": "Android Room Relation Embedded",
                            "resources": [{ "title": "Relations", "url": "https://developer.android.com/training/data-storage/room/relationships", "type": "documentation" }]
                        }
                    ]
                },
                {
                    "title": "Working with Files",
                    "goals": ["mobile-dev"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Learn Working with Files", "Practice Working with Files", "Apply Working with Files"],
                    "whatToSearch": "Android file storage internal external",
                    "preparationIntro": {
                        "intro": "Internal storage is app-private. External storage (scoped or shared) needs permissions for shared files. Use MediaStore for media.",
                        "points": ["Internal: filesDir, cacheDir.", "External: scoped storage or MediaStore.", "SAF for user-chosen files."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Write and read a file in internal storage",
                            "description": "In an Activity or Fragment, use `context.filesDir` to get a directory private to your app. Create a `File` object pointing to a file name, e.g., `File(context.filesDir, \"data.txt\")`. Write to it using `file.writeText(\"Hello\")`. Then read using `file.readText()`. You don’t need any permissions for internal storage. Try writing a larger file and observe that it stays after app restarts. This is the simplest way to store app‑specific data that shouldn’t be accessible to other apps. After this step, you’ll know how to persist small files securely.",
                            "whatToSearch": "Android internal storage filesDir",
                            "resources": [{ "title": "File Storage", "url": "https://developer.android.com/training/data-storage/app-specific" }]
                        },
                        {
                            "title": "Use Storage Access Framework to let the user pick a file",
                            "description": "Launch an intent with `Intent.ACTION_OPEN_DOCUMENT` and set the MIME type (e.g., `*/*`). In `onActivityResult`, get the URI and persist permission using `contentResolver.takePersistableUriPermission()`. Then read the file using `contentResolver.openInputStream(uri)`. This allows you to access files anywhere on the device, with the user’s explicit consent. This is the modern way to handle external files without needing storage permissions. After this, you’ll be able to let users pick any file from their device.",
                            "whatToSearch": "Android SAF open document",
                            "resources": [{ "title": "Storage Options", "url": "https://developer.android.com/training/data-storage/app-specific" }]
                        },
                        {
                            "title": "Save a media file using MediaStore",
                            "description": "For images, videos, or audio, use `MediaStore`. Create a `ContentValues` object with details like `MediaStore.Images.Media.DISPLAY_NAME` and `RELATIVE_PATH`. Insert into the `ContentResolver` to get a URI. Then open an `OutputStream` via `contentResolver.openOutputStream(uri)` and write your media data. This places the file in the user’s shared media collection, and it will appear in the gallery or music player. After this step, you’ll be able to save photos or recordings to the device’s shared storage.",
                            "whatToSearch": "Android MediaStore example",
                            "resources": [{ "title": "File I/O", "url": "https://www.geeksforgeeks.org/file-handling-in-android-with-example/", "type": "article" }]
                        }
                    ],
                    "resources": [{ "title": "File Storage", "url": "https://developer.android.com/training/data-storage/app-specific", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Internal vs External Storage",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Choosing the Right Storage Location"],
                            "description": "Android offers several storage locations, each with its own use case. **Internal storage** (`context.filesDir`) is private to your app and is removed when the app is uninstalled. It’s ideal for sensitive data or files that shouldn’t be shared. **External app‑specific storage** (`getExternalFilesDir()`) is also private but can be removed if the user clears app data or removes the external storage; it’s useful for larger files that you want to survive app updates. **Shared external storage** requires permissions and is managed via `MediaStore` or the Storage Access Framework. Use `MediaStore` for media files that the user expects to see in other apps (like photos). For user‑selected files, use SAF. Avoid the deprecated `READ_EXTERNAL_STORAGE` and `WRITE_EXTERNAL_STORAGE` permissions unless you have a legacy app. After this subtopic, you’ll be able to pick the right storage location for each scenario.",
                            "whatToSearch": "Android internal external storage",
                            "resources": [{ "title": "File Storage", "url": "https://developer.android.com/training/data-storage/app-specific", "type": "documentation" }]
                        },
                        {
                            "title": "Reading and Writing Files",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["File I/O Operations"],
                            "description": "Once you have a file location (either a `File` object or a `Uri`), you can read and write using standard Java/Kotlin I/O. For `File`, use `file.readText()`, `file.writeText()`, or streams like `file.inputStream().use { ... }`. For `Uri`, use `contentResolver.openInputStream(uri)` or `openOutputStream(uri)`. Always close streams with `use` to avoid leaks. When writing to `MediaStore`, use `ContentValues` and `contentResolver.insert()` to get a URI, then open an output stream. Also consider using `FileProvider` to share files with other apps. After this subtopic, you’ll be able to handle file reading and writing in all common Android scenarios, respecting the platform’s permission model.",
                            "whatToSearch": "Android file read write ContentResolver",
                            "resources": [{ "title": "File I/O", "url": "https://www.geeksforgeeks.org/file-handling-in-android-with-example/", "type": "article" }]
                        }
                    ]
                },
                {
                    "title": "Making Network Requests",
                    "goals": ["mobile-dev"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Learn Making Network Requests", "Practice Making Network Requests", "Apply Making Network Requests"],
                    "whatToSearch": "Android Retrofit REST API OkHttp",
                    "preparationIntro": {
                        "intro": "Use Retrofit for REST APIs. Add OkHttp, Gson/Moshi. Define interface with @GET, @POST. Call in coroutine.",
                        "points": ["Retrofit + OkHttp for HTTP.", "Gson/Moshi for JSON.", "Call API in ViewModel with coroutines."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Add Retrofit and create an API interface",
                            "description": "Add the Retrofit, OkHttp, and converter‑gson dependencies. Create a data class representing the response (e.g., `Post`). Define an interface with a suspend function annotated with `@GET(\"posts/{id}\")` and a path parameter `@Path(\"id\") int id`. Then build a Retrofit instance: `Retrofit.Builder().baseUrl(\"https://jsonplaceholder.typicode.com/\").addConverterFactory(GsonConverterFactory.create()).build()`. Create the API service and call it from a coroutine. This foundational step will give you a working network call.",
                            "whatToSearch": "Android Retrofit setup interface",
                            "resources": [{ "title": "Networking", "url": "https://developer.android.com/training/basics/network-ops/connecting" }]
                        },
                        {
                            "title": "Call the API from a ViewModel and handle errors",
                            "description": "In your ViewModel, use `viewModelScope.launch { ... }` to call the API function. Wrap the call in `try/catch`. For successful response, update a `StateFlow` or `LiveData` with the data. For errors, update a separate state (e.g., `errorMessage`). Expose these states to the UI. Also add an interceptor with `HttpLoggingInterceptor` to see requests in logcat. After this, you’ll have a robust network layer that integrates with your UI.",
                            "whatToSearch": "Android Retrofit coroutine ViewModel",
                            "resources": [{ "title": "Retrofit", "url": "https://www.geeksforgeeks.org/retrofit-with-kotlin-coroutine-in-android/" }]
                        },
                        {
                            "title": "Add error handling and retry logic",
                            "description": "Enhance your ViewModel by catching specific exceptions: `IOException` for network issues, `HttpException` for non‑2xx responses. You can also implement a retry mechanism with `retryWhen` in the coroutine builder. Show a Snackbar or a dialog to the user when an error occurs. After this step, you’ll be able to build resilient apps that gracefully handle network failures.",
                            "whatToSearch": "Android Retrofit error handling",
                            "resources": [{ "title": "Error Handling", "url": "https://www.geeksforgeeks.org/how-to-handle-api-errors-using-retrofit-in-android/", "type": "article" }]
                        },
                        {
                            "title": "Add an OkHttp interceptor for authentication",
                            "description": "Create a class that implements `Interceptor`. In its `intercept` method, add a header (e.g., `Authorization`) to the request. Add this interceptor to your OkHttp client: `OkHttpClient.Builder().addInterceptor(YourInterceptor()).build()`. Then pass this client to Retrofit. This is essential for APIs that require tokens. After this, you’ll be able to authenticate your network calls securely.",
                            "whatToSearch": "Android Retrofit OkHttp Interceptor",
                            "resources": [{ "title": "OkHttp Interceptors", "url": "https://square.github.io/okhttp/features/interceptors/", "type": "documentation" }]
                        },
                        {
                            "title": "Implement pagination with Paging 3",
                            "description": "Replace your standard list with Paging 3. Create a `PagingSource` that loads pages from the API. Use `Pager` to get a `Flow<PagingData<T>>`. In your RecyclerView adapter, use `submitData` from `PagingDataAdapter`. This automatically handles loading, error, and empty states. This step is crucial for apps that display large datasets. After this, you’ll be able to build efficient, paginated lists.",
                            "whatToSearch": "Android Paging 3 library",
                            "resources": [{ "title": "Paging 3", "url": "https://developer.android.com/topic/libraries/architecture/paging/v3-overview", "type": "documentation" }]
                        }
                    ],
                    "resources": [{ "title": "Networking", "url": "https://developer.android.com/training/basics/network-ops/connecting", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Using Retrofit for REST APIs",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["REST Client Implementation"],
                            "description": "Retrofit is a type‑safe HTTP client that turns your API into Kotlin interfaces. You define methods with annotations like `@GET`, `@POST`, `@Path`, `@Query`, and mark them as `suspend`. Retrofit automatically handles threading; when you call a suspend function, it runs on a background thread. You can also return `Call<T>` if you prefer callback style. The library uses OkHttp under the hood for efficient networking. A common pattern is to have a singleton `Retrofit` instance with a custom OkHttp client that adds logging, authentication, and timeouts. After this subtopic, you’ll be able to define and use a REST client in a clean, declarative way.",
                            "whatToSearch": "Android Retrofit REST API",
                            "resources": [{ "title": "Retrofit", "url": "https://www.geeksforgeeks.org/retrofit-with-kotlin-coroutine-in-android/", "type": "article" }]
                        },
                        {
                            "title": "Parsing JSON with Gson/Moshi",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["JSON Serialization/Deserialization"],
                            "description": "Retrofit works with converters to parse JSON. Gson is the classic option, using reflection to map JSON to Kotlin data classes. Moshi is a modern alternative that’s Kotlin‑first and more performant. Both require you to define data classes that mirror the JSON structure. Use `@SerializedName` to handle different field names. For Moshi, you can use the `moshi-kotlin` adapter to support Kotlin’s null safety and default values. After this subtopic, you’ll be able to convert JSON responses into Kotlin objects seamlessly.",
                            "whatToSearch": "Android Gson Moshi JSON parsing",
                            "resources": [{ "title": "JSON Parsing", "url": "https://developer.android.com/reference/org/json/JSONObject", "type": "documentation" }]
                        },
                        {
                            "title": "Handling Network Errors",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Robust Error Management"],
                            "description": "Network calls can fail for many reasons: no internet, server error, malformed response. Use `try/catch` around your Retrofit calls. Catch `IOException` for connectivity issues, `HttpException` for HTTP errors. You can also use `Result` or a sealed class to represent success/error in your ViewModel. Show user‑friendly messages (e.g., “Check your connection”) and provide retry options. For critical operations, consider exponential backoff with `retryWhen`. After this subtopic, you’ll be able to build apps that gracefully handle network failures without crashing.",
                            "whatToSearch": "Android Retrofit error handling",
                            "resources": [{ "title": "Error Handling", "url": "https://www.geeksforgeeks.org/how-to-handle-api-errors-using-retrofit-in-android/", "type": "article" }]
                        },
                        {
                            "title": "Using OkHttp Interceptors",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Customizing HTTP Traffic"],
                            "description": "OkHttp interceptors allow you to modify requests and responses globally. You can add authentication headers, log requests, add query parameters, or handle token refresh. Use `addInterceptor` for application‑level interceptors (always run) and `addNetworkInterceptor` for network‑level (run after redirects). To add a header, you create an interceptor that calls `chain.request().newBuilder().addHeader(...).build()` and then `chain.proceed()`. Interceptors are also used for mocking responses during testing. After this subtopic, you’ll be able to centralize common network logic like authentication and logging.",
                            "whatToSearch": "Android Retrofit OkHttp Interceptor",
                            "resources": [{ "title": "OkHttp Interceptors", "url": "https://square.github.io/okhttp/features/interceptors/", "type": "documentation" }]
                        },
                        {
                            "title": "Pagination with Paging 3",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Efficient List Loading"],
                            "description": "Paging 3 simplifies loading large datasets page by page. It works with both network and database sources. You implement a `PagingSource` that defines how to load a page (key) and returns a `LoadResult`. The `Pager` uses this source to produce a `Flow<PagingData<T>>`. In your UI, you collect this flow and feed it into a `PagingDataAdapter`. Paging 3 automatically handles loading states, retries, and prefetching. It also integrates with `Room` via `PagingSource`. After this subtopic, you’ll be able to implement infinite scrolling and paginated lists efficiently.",
                            "whatToSearch": "Android Paging 3 library",
                            "resources": [{ "title": "Paging 3", "url": "https://developer.android.com/topic/libraries/architecture/paging/v3-overview", "type": "documentation" }]
                        }
                    ]
                },
                {
                    "title": "Loading Images",
                    "goals": ["mobile-dev"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Learn Loading Images", "Practice Loading Images", "Apply Loading Images"],
                    "whatToSearch": "Android Glide Coil image loading",
                    "preparationIntro": {
                        "intro": "Use Glide or Coil to load images from URLs. Both handle caching, resizing, and placeholders. Coil is Kotlin-first and uses Coroutines.",
                        "points": ["Glide: widely used, feature-rich.", "Coil: Kotlin-native, lightweight.", "Both support placeholders and caching."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Add Coil and load an image from a URL",
                            "description": "Add Coil dependency to your `build.gradle`. In your layout, place an `ImageView`. In your Activity or Fragment, simply call `imageView.load(\"https://example.com/image.jpg\")`. Coil will handle downloading, caching, and displaying the image. Also add a placeholder: `imageView.load(url) { placeholder(R.drawable.placeholder) }`. This demonstrates how easy it is to load images with Coil. After this, you’ll be able to display remote images in seconds.",
                            "whatToSearch": "Android Coil load image URL",
                            "resources": [{ "title": "Coil", "url": "https://coil-kt.github.io/coil/" }]
                        },
                        {
                            "title": "Use Glide as an alternative",
                            "description": "If you prefer Glide, add its dependency. Then use `Glide.with(context).load(url).into(imageView)`. Experiment with transformations like `centerCrop()` and `placeholder()`. Glide also supports animations and different caching strategies. Compare the two libraries to decide which fits your project. After this, you’ll have experience with both major image loading libraries.",
                            "whatToSearch": "Android Glide load image",
                            "resources": [{ "title": "Glide", "url": "https://www.geeksforgeeks.org/image-loading-caching-library-android-set-1/" }]
                        },
                        {
                            "title": "Handle loading states and errors",
                            "description": "Enhance your image loading by adding an error placeholder and a loading placeholder. With Coil: `imageView.load(url) { placeholder(R.drawable.placeholder) error(R.drawable.error) }`. Also observe that Coil automatically caches images to disk and memory. Try loading the same URL twice – the second time it should appear instantly. This teaches you how to improve user experience and reduce network usage.",
                            "whatToSearch": "Android Coil Glide placeholder loading state",
                            "resources": [{ "title": "Image Loading States", "url": "https://coil-kt.github.io/coil/getting_started/", "type": "documentation" }]
                        }
                    ],
                    "resources": [{ "title": "Image Loading", "url": "https://developer.android.com/topic/performance/graphics", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Using Glide or Coil",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Efficient Image Loading"],
                            "description": "Loading images from the internet efficiently requires handling caching, resizing, and memory management. Glide and Coil both excel at this. Glide is mature and feature‑rich, supporting GIFs, video thumbnails, and complex transformations. Coil is Kotlin‑first, uses coroutines, and has a simpler API. Both libraries automatically cache images to disk and memory, resize images to fit the target `ImageView`, and avoid out‑of‑memory errors. To use them, add the dependency, and then call `load()` on an `ImageView` with a URL. You can also customize the request with placeholders, error images, and transformations like `circleCrop()`. After this subtopic, you’ll be able to integrate robust image loading in your app with minimal code.",
                            "whatToSearch": "Android Glide Coil image cache",
                            "resources": [{ "title": "Glide", "url": "https://www.geeksforgeeks.org/image-loading-caching-library-android-set-1/", "type": "article" }]
                        },
                        {
                            "title": "Loading States and Placeholders",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["User Feedback during Loading"],
                            "description": "While an image is loading, show a placeholder to avoid blank spaces. Both Glide and Coil support placeholders and error images. In Coil, use `placeholder()` and `error()` in the request builder. In Glide, use `placeholder()` and `error()` chained to the request. You can also use `crossfade()` for a smooth transition. For more control, you can use `ImageRequest` to observe the loading state and show a progress bar. This improves perceived performance and gives users feedback. After this subtopic, you’ll be able to implement loading indicators and fallback images, making your app look polished even on slow networks.",
                            "whatToSearch": "Android Coil Glide placeholder loading state",
                            "resources": [{ "title": "Image Loading States", "url": "https://coil-kt.github.io/coil/getting_started/", "type": "documentation" }]
                        }
                    ]
                }
            ]
        },

        // =========================================================================
        // PHASE 2: ANDROID ARCHITECTURE (Weeks 3-4)
        // =========================================================================
        {
            "section": 3,
            "title": "MVVM Architecture & Navigation",
            "description": "MVVM, ViewModel, LiveData, Hilt, and Navigation Component",
            "topics": [
                {
                    "title": "Understanding MVVM Pattern",
                    "goals": ["mobile-dev"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Learn Understanding MVVM Pattern", "Practice Understanding MVVM Pattern", "Apply Understanding MVVM Pattern"],
                    "whatToSearch": "Android MVVM Model View ViewModel",
                    "preparationIntro": {
                        "intro": "MVVM separates UI (View) from business logic (ViewModel) and data (Model). View observes ViewModel; ViewModel does not hold View reference.",
                        "points": ["Model: data sources (Room, Retrofit).", "ViewModel: exposes state and actions.", "View: Activity/Fragment/Composable observes state."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Implement a simple MVVM flow with Repository and ViewModel",
                            "description": "Start by creating a simple `Repository` that provides a `Flow<String>` (e.g., `flow { emit(\"Hello from Repository\") }`). Then create a `ViewModel` that holds a `StateFlow<String>` initialized from the repository: `private val _uiState = MutableStateFlow(\"\")` and `val uiState: StateFlow<String> = _uiState.asStateFlow()`. In the `init` block, launch a coroutine in `viewModelScope` to collect the repository flow and update `_uiState`. In your Activity or Fragment, observe the `uiState` using `repeatOnLifecycle(Lifecycle.State.STARTED) { uiState.collect { text -> binding.textView.text = text } }`. This gives you a complete cycle from data source to UI. After completing this, you'll understand how to separate concerns: the Repository handles data, the ViewModel holds UI state, and the View only displays. You'll also see that the ViewModel survives configuration changes while the repository remains a single source of truth.",
                            "whatToSearch": "Android Repository pattern with Flow",
                            "resources": [{ "title": "MVVM", "url": "https://developer.android.com/topic/architecture" }]
                        }
                    ],
                    "resources": [{ "title": "MVVM", "url": "https://developer.android.com/topic/architecture", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Separating Concerns with MVVM",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Implementing Clean Separation of Concerns"],
                            "description": "MVVM (Model‑View‑ViewModel) is an architectural pattern that divides your code into three distinct layers. **Model** represents your data layer – it could be a `Repository` that fetches from a local database (Room) or a remote API (Retrofit). **ViewModel** holds the UI state and business logic, exposing it via observables like `StateFlow` or `LiveData`. It survives configuration changes (e.g., screen rotation) and never references the View directly. **View** (Activity, Fragment, or Compose) observes the ViewModel and renders the UI, sending user events back to the ViewModel via function calls. This separation makes your code testable (you can test ViewModels and Models independently), maintainable (each layer has a single responsibility), and lifecycle‑aware (the ViewModel cleans up automatically). A typical implementation: you inject a `Repository` into the `ViewModel` constructor, expose `StateFlow` for the UI, and in the `View` you collect the flow and display the data. After this subtopic, you'll be able to structure any Android app using MVVM, reducing bugs and making your codebase scalable.",
                            "whatToSearch": "Android MVVM architecture layers example",
                            "resources": [{ "title": "MVVM Basics", "url": "https://www.geeksforgeeks.org/mvvm-model-view-viewmodel-architecture-pattern-in-android/", "type": "article" }]
                        }
                    ]
                },
                {
                    "title": "Using ViewModel",
                    "goals": ["mobile-dev"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Learn Using ViewModel", "Practice Using ViewModel", "Apply Using ViewModel"],
                    "whatToSearch": "Android ViewModel lifecycle configuration",
                    "preparationIntro": {
                        "intro": "ViewModel holds UI-related data and survives configuration changes (rotation). Use viewModel() or by viewModels() to get instance.",
                        "points": ["Survives rotation and process death (with SavedStateHandle).", "Scoped to Activity or Fragment.", "Use ViewModelProvider or Hilt for creation."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create a ViewModel and observe its state across rotation",
                            "description": "Create a `CounterViewModel` that extends `ViewModel` and contains a `MutableStateFlow<Int>` with an initial value of 0. Expose it as a `StateFlow`. Add a function `increment()` that updates the flow. In your Activity, obtain the ViewModel using `by viewModels<CounterViewModel>()`. Observe the state in `onCreate` with `lifecycleScope.launch { repeatOnLifecycle(Lifecycle.State.STARTED) { viewModel.counter.collect { count -> updateUI(count) } } }`. Add a button that calls `viewModel.increment()`. Run the app, increment the counter, then rotate the screen. You'll see the counter value persists. To demonstrate process death, enable 'Don't keep activities' in developer options, background the app, then reopen it – the value should still be there if you used `SavedStateHandle`. This exercise shows why ViewModel is essential for retaining UI state and how to use it correctly.",
                            "whatToSearch": "Android ViewModel rotation example",
                            "resources": [{ "title": "ViewModel", "url": "https://developer.android.com/topic/libraries/architecture/viewmodel" }]
                        },
                        {
                            "title": "Inject dependencies into ViewModel with ViewModelFactory and Hilt",
                            "description": "Create a `Repository` class (with a simple function returning a string). Now create a `MyViewModel` that takes the `Repository` as a constructor parameter. In your Activity, you can't call the constructor directly, so you need a `ViewModelProvider.Factory`. Implement a factory that creates the ViewModel with the repository. Then use `ViewModelProvider(this, factory).get(MyViewModel::class.java)`. Then, migrate to Hilt: add `@HiltAndroidApp` to your Application, annotate the Activity with `@AndroidEntryPoint`, and the ViewModel with `@HiltViewModel`. In the ViewModel constructor, just add `@Inject` to the repository parameter. Hilt will automatically provide the factory and inject the ViewModel. This step teaches you both manual and automatic dependency injection for ViewModels. After this, you'll be able to create ViewModels with dependencies using best practices.",
                            "whatToSearch": "Android ViewModelFactory Hilt example",
                            "resources": [{ "title": "Factory", "url": "https://developer.android.com/topic/libraries/architecture/viewmodel/viewmodel-factories", "type": "documentation" }]
                        }
                    ],
                    "resources": [{ "title": "ViewModel", "url": "https://developer.android.com/topic/libraries/architecture/viewmodel", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Managing UI-Related Data",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Retaining State Across Configuration Changes"],
                            "description": "`ViewModel` is a class designed to store and manage UI‑related data in a lifecycle‑conscious way. It survives screen rotations because it is scoped to the Activity or Fragment, not to the View instance. When the Activity is recreated (e.g., rotation), you get the same ViewModel instance. This prevents you from having to manually save and restore data in `onSaveInstanceState`. However, if the process is killed by the system, you need `SavedStateHandle` to retain data – which ViewModel supports. To use ViewModel, extend `ViewModel` and expose your data via `StateFlow` or `LiveData`. Never store references to Activity, Fragment, or View inside a ViewModel – that would cause memory leaks. Also, avoid using `context` unless it's `Application` context. After this subtopic, you'll be able to design ViewModels that safely hold data, survive configuration changes, and are easy to test.",
                            "whatToSearch": "Android ViewModel lifecycle rotation",
                            "resources": [{ "title": "ViewModel Basics", "url": "https://www.geeksforgeeks.org/viewmodel-in-android-architecture-components/", "type": "article" }]
                        },
                        {
                            "title": "Using ViewModelFactory",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Injecting Dependencies into ViewModel"],
                            "description": "When your ViewModel needs constructor parameters (e.g., a `Repository` or an ID), you cannot simply use `by viewModels()`. You need a `ViewModelProvider.Factory`. The factory's `create` method is called when the ViewModel is first requested. You implement it to create the ViewModel with the required dependencies. Alternatively, you can use dependency injection frameworks like Hilt, which generate the factory automatically. With Hilt, you annotate the ViewModel with `@HiltViewModel` and its constructor with `@Inject`. Then in your Activity or Fragment, you get it with `by viewModels()` (or `val viewModel: MyViewModel by viewModels()`). The factory approach ensures your ViewModels are created with all needed dependencies, keeping your code testable and maintainable. After this subtopic, you'll be able to create ViewModels that depend on other classes, either manually or with DI, and understand how Hilt simplifies the process.",
                            "whatToSearch": "Android ViewModelFactory Hilt",
                            "resources": [{ "title": "Factory", "url": "https://developer.android.com/topic/libraries/architecture/viewmodel/viewmodel-factories", "type": "documentation" }]
                        }
                    ]
                },
                {
                    "title": "Using LiveData",
                    "goals": ["mobile-dev"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Learn Using LiveData", "Practice Using LiveData", "Apply Using LiveData"],
                    "whatToSearch": "Android LiveData observe lifecycle",
                    "preparationIntro": {
                        "intro": "LiveData is lifecycle-aware observable. Only notifies active observers. Use observe(lifecycleOwner) or observeAsState in Compose. Prefer StateFlow for new code.",
                        "points": ["Lifecycle-aware: only updates active observers.", "MutableLiveData for mutable holder.", "observe() or observeAsState (Compose)."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Expose and observe LiveData in a ViewModel",
                            "description": "In a ViewModel, create a `MutableLiveData<String>` and expose it as `LiveData`. Use `postValue()` when updating from a background thread, or `value =` on the main thread. In your Activity, observe it with `viewModel.data.observe(viewLifecycleOwner) { newData -> binding.textView.text = newData }`. Simulate a background update using `viewModelScope.launch(Dispatchers.IO) { delay(1000); viewModel.updateData(\"New Value\") }`. Notice that the UI updates only when the Activity is in the `STARTED` state (visible). This demonstrates LiveData's lifecycle awareness. Then try rotating the screen: the observer automatically reattaches without data loss because LiveData holds the latest value. After this, you'll have practical experience with LiveData and understand why it's better than raw callbacks.",
                            "whatToSearch": "Android LiveData ViewModel example",
                            "resources": [{ "title": "LiveData", "url": "https://developer.android.com/topic/libraries/architecture/livedata" }]
                        },
                        {
                            "title": "Transform LiveData with map and switchMap",
                            "description": "Suppose you have a `LiveData<User>` and you want to derive a `LiveData<String>` with the user's full name. Use `Transformations.map(userLiveData) { it.firstName + \" \" + it.lastName }`. For dynamic transformations based on a value, use `switchMap`. For example, if you have a `LiveData<Long>` representing a user ID, you can use `switchMap` to return a new LiveData from the repository based on that ID. This pattern is common in MVVM. Implement both transformations in a ViewModel and observe them in the UI. After this step, you'll be able to create derived LiveData objects without cluttering your ViewModel with manual observers.",
                            "whatToSearch": "Android LiveData map switchMap",
                            "resources": [{ "title": "LiveData Basics", "url": "https://www.geeksforgeeks.org/livedata-in-android-architecture-components/", "type": "article" }]
                        }
                    ],
                    "resources": [{ "title": "LiveData", "url": "https://developer.android.com/topic/libraries/architecture/livedata", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Observing Data Changes",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Lifecycle-Aware Observability"],
                            "description": "`LiveData` is an observable data holder that respects the lifecycle of your app components. It only updates observers that are in an active state (STARTED or RESUMED). This prevents memory leaks and crashes from updating a stopped Activity. When you use `observe(lifecycleOwner, observer)`, the observer automatically removes itself when the lifecycle owner is destroyed. `LiveData` also automatically handles configuration changes: the same instance persists across rotation, and the observer reattaches to the latest data. You can combine `LiveData` with Room (Room can return `LiveData` queries) and with Retrofit (via `LiveData` adapters). However, for new projects, `StateFlow` is often preferred because it offers more operators and integrates seamlessly with coroutines. After this subtopic, you'll be able to use `LiveData` to build reactive, lifecycle-safe UIs, and understand its strengths and limitations.",
                            "whatToSearch": "Android LiveData observe lifecycle",
                            "resources": [{ "title": "LiveData Basics", "url": "https://www.geeksforgeeks.org/livedata-in-android-architecture-components/", "type": "article" }]
                        },
                        {
                            "title": "Using MutableLiveData",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Mutable Observables"],
                            "description": "`MutableLiveData` is the mutable subclass of `LiveData`. Use it only inside your ViewModel to set new values. Expose it as `LiveData` to the View to prevent external modification. There are two ways to set a value: `value = x` must be called on the main thread; `postValue(x)` can be called from any thread (it posts to the main thread). When multiple `postValue` calls happen in quick succession, only the latest value is delivered. `MutableLiveData` is often used with `Transformations` to create derived LiveData. However, note that `LiveData` doesn't provide a way to collect values in a stream (like `Flow`), and it doesn't handle backpressure. For complex reactive flows, consider `StateFlow`. After this subtopic, you'll be able to manage mutable state correctly with `LiveData` and understand when to use `value` vs `postValue`.",
                            "whatToSearch": "Android MutableLiveData postValue",
                            "resources": [{ "title": "MutableLiveData", "url": "https://developer.android.com/reference/androidx/lifecycle/MutableLiveData", "type": "documentation" }]
                        }
                    ]
                },
                {
                    "title": "Using Hilt for Dependency Injection",
                    "goals": ["mobile-dev"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Learn Using Hilt for Dependency Injection", "Practice Using Hilt for Dependency Injection", "Apply Using Hilt for Dependency Injection"],
                    "whatToSearch": "Android Hilt dependency injection setup",
                    "preparationIntro": {
                        "intro": "Hilt provides dependency injection for Android. Annotate Application with @HiltAndroidApp, modules with @Module, inject with @Inject.",
                        "points": ["@HiltAndroidApp on Application.", "@Module and @Provides or @Binds.", "@Inject on constructor."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Set up Hilt and inject a simple dependency",
                            "description": "Add the Hilt Gradle plugin to your project-level `build.gradle` and the dependencies to your module-level `build.gradle`. Create an Application class annotated with `@HiltAndroidApp`. Now, create a class `HelloService` with `@Inject` constructor (no arguments). In your Activity, add `@AndroidEntryPoint` and then inject the service with `@Inject lateinit var helloService: HelloService`. Use it in `onCreate` (e.g., `Log.d(\"Hilt\", helloService.sayHello())`). Build and run; Hilt will generate the injection code. This step introduces the core concepts: how Hilt replaces manual `new` calls and why it’s beneficial for testing and maintainability.",
                            "whatToSearch": "Android Hilt setup Application",
                            "resources": [{ "title": "Hilt", "url": "https://developer.android.com/training/dependency-injection/hilt-android" }]
                        },
                        {
                            "title": "Create a module for dependencies that need configuration",
                            "description": "Suppose you have a `Retrofit` instance that needs a base URL. Create a module: `@Module @InstallIn(SingletonComponent::class) object NetworkModule`. Inside, define a `@Provides` function that returns `Retrofit`. Use `@Singleton` to scope it. Then inject `Retrofit` into your repository. This demonstrates how to provide dependencies that can't be created with a simple constructor. After this step, you'll be able to set up Hilt modules for networking, databases, and other third-party libraries.",
                            "whatToSearch": "Android Hilt module Provides",
                            "resources": [{ "title": "Hilt Setup", "url": "https://www.geeksforgeeks.org/dependency-injection-with-hilt-in-android/", "type": "article" }]
                        },
                        {
                            "title": "Inject ViewModels with @HiltViewModel",
                            "description": "Create a ViewModel that depends on a `Repository`. Annotate it with `@HiltViewModel` and the constructor with `@Inject`. In your Activity, obtain it with `by viewModels<MyViewModel>()`. Hilt will automatically provide the ViewModel and its dependencies. This is the most concise way to get ViewModels with dependencies. Test that the ViewModel is retained across rotation and that the dependencies are properly injected. After this, you'll be able to use Hilt for all your DI needs in Android.",
                            "whatToSearch": "Android Hilt ViewModel injection",
                            "resources": [{ "title": "Injection", "url": "https://developer.android.com/training/dependency-injection/hilt-android#inject-dependencies", "type": "documentation" }]
                        }
                    ],
                    "resources": [{ "title": "Hilt", "url": "https://developer.android.com/training/dependency-injection/hilt-android", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Setting up Hilt",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Configuring Hilt in a Project"],
                            "description": "Hilt is the recommended DI library for Android. To set it up, add the Hilt Gradle plugin (`id 'dagger.hilt.android.plugin'`) to your app-level `build.gradle`. Then add the dependencies: `implementation \"com.google.dagger:hilt-android:2.48\"` and `kapt \"com.google.dagger:hilt-compiler:2.48\"`. Create an Application class and annotate it with `@HiltAndroidApp`. This generates the Dagger components. Next, annotate your Activity with `@AndroidEntryPoint` (and Fragments, Services, etc. as needed). Hilt will then allow you to inject dependencies using `@Inject`. You can also create modules with `@Module` and `@InstallIn` to provide dependencies that cannot be injected via constructor (like Retrofit). After this setup, your app is ready for dependency injection, reducing boilerplate and improving testability. After this subtopic, you'll be able to configure Hilt in any new project and understand its basic building blocks.",
                            "whatToSearch": "Android Hilt setup Gradle",
                            "resources": [{ "title": "Hilt Setup", "url": "https://www.geeksforgeeks.org/dependency-injection-with-hilt-in-android/", "type": "article" }]
                        },
                        {
                            "title": "Injecting Dependencies",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Dependency Provision with Hilt"],
                            "description": "Hilt provides dependencies via constructor injection (`@Inject constructor`) for your own classes, and via modules (`@Module`, `@Provides`, or `@Binds`) for interfaces or third‑party classes. For example, you can create a `@Module` that provides a `Retrofit` instance. Use `@Singleton` to scope it to the application. Then, you can inject it into your repository. For ViewModels, use `@HiltViewModel` and `@Inject` constructor – Hilt will automatically provide the ViewModel factory. To inject dependencies into Activities, use `@AndroidEntryPoint` and `@Inject lateinit var`. Hilt also supports qualifiers (`@Named`) for multiple bindings of the same type. After this subtopic, you'll be able to inject dependencies across your app, making your code decoupled and easily testable.",
                            "whatToSearch": "Android Hilt Inject Provides",
                            "resources": [{ "title": "Injection", "url": "https://developer.android.com/training/dependency-injection/hilt-android#inject-dependencies", "type": "documentation" }]
                        }
                    ]
                },
                {
                    "title": "Using Navigation Component",
                    "goals": ["mobile-dev"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Learn Using Navigation Component", "Practice Using Navigation Component", "Apply Using Navigation Component"],
                    "whatToSearch": "Android Navigation Component NavController",
                    "preparationIntro": {
                        "intro": "Navigation Component handles fragment transactions and back stack. Define nav graph in XML or Kotlin DSL. Use NavController to navigate.",
                        "points": ["NavGraph defines destinations and actions.", "NavController.navigate() or findNavController().", "SafeArgs for type-safe arguments."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create a NavGraph and navigate between fragments",
                            "description": "Add the navigation dependencies. Create a new `Navigation Resource File` (e.g., `nav_graph.xml`) under `res/navigation`. In the XML, define two fragments (destinations). Add an action from the first fragment to the second. In your main Activity layout, add a `NavHostFragment` with `app:navGraph=\"@navigation/nav_graph\"`. In the first fragment, add a button that navigates: `findNavController().navigate(R.id.action_firstFragment_to_secondFragment)`. Run the app, click the button, and observe the transition. Press the back button and see it return to the first fragment. This exercise teaches you the basics of the Navigation Component, including how to set up a navigation graph and use `NavController`.",
                            "whatToSearch": "Android NavGraph NavHostFragment",
                            "resources": [{ "title": "Navigation", "url": "https://developer.android.com/guide/navigation" }]
                        },
                        {
                            "title": "Pass arguments with SafeArgs",
                            "description": "Enable SafeArgs by adding the plugin `id 'androidx.navigation.safeargs.kotlin'`. In the nav graph, select a destination and add an argument (e.g., a string called `itemId`). Rebuild the project – this generates a `Directions` class. In the source fragment, navigate using `val directions = FirstFragmentDirections.actionFirstToSecond(itemId = \"123\")` and `findNavController().navigate(directions)`. In the destination fragment, retrieve the argument via `val itemId = arguments?.let { SecondFragmentArgs.fromBundle(it).itemId }`. This ensures type‑safe argument passing and avoids manual bundle handling. After this step, you'll be able to pass data between screens safely and robustly.",
                            "whatToSearch": "Android Navigation SafeArgs",
                            "resources": [{ "title": "Navigation Actions", "url": "https://developer.android.com/guide/navigation/navigation-navigate" }]
                        },
                        {
                            "title": "Implement bottom navigation with NavGraph",
                            "description": "Modify your app to have a bottom navigation bar. Create a new nav graph with three fragments as top‑level destinations. In your Activity layout, add a `BottomNavigationView` and the `NavHostFragment`. Use `NavigationUI.setupWithNavController(bottomNav, navController)` to link them. The navigation component will automatically handle back stack and title updates. This is a common pattern in modern apps. After this, you'll be able to implement complex navigation patterns like bottom navigation, drawer navigation, and nested graphs.",
                            "whatToSearch": "Android Navigation Component bottom navigation",
                            "resources": [{ "title": "Navigation Graph", "url": "https://www.geeksforgeeks.org/navigation-graph-in-android/", "type": "article" }]
                        }
                    ],
                    "resources": [{ "title": "Navigation", "url": "https://developer.android.com/guide/navigation", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Creating Navigation Graphs",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Defining App Navigation Structure"],
                            "description": "The Navigation Component uses a navigation graph to define all the screens (destinations) in your app and how they connect. You create the graph in XML under `res/navigation/` (or using the Navigation Editor in Android Studio). Each destination is typically a `Fragment`. Actions are transitions between destinations; they can include animations. You can also create nested graphs for modularity. The graph is hosted in a `NavHostFragment` in your Activity. The Navigation Component handles fragment transactions, back stack management, and deep linking for you. After this subtopic, you'll be able to create a visual representation of your app's navigation flow and implement it without writing manual fragment transactions.",
                            "whatToSearch": "Android Navigation Graph destinations",
                            "resources": [{ "title": "Navigation Graph", "url": "https://www.geeksforgeeks.org/navigation-graph-in-android/", "type": "article" }]
                        },
                        {
                            "title": "Navigating Between Destinations",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Programmatic Navigation"],
                            "description": "Once your graph is set up, you navigate using a `NavController`. You can obtain it with `findNavController()` in a Fragment or `Navigation.findNavController(view)` in a View. Navigate by ID: `navController.navigate(R.id.action_to_detail)`, or by directions (with SafeArgs). You can also use `navigate(uri)` for deep links. To control the back stack, use `NavOptions` (e.g., popUpTo, popUpToInclusive). To handle back button presses, you can use `OnBackPressedCallback`. The Navigation Component also integrates with the Android system back button automatically. After this subtopic, you'll be able to navigate between screens, customize transitions, and manage the back stack with ease.",
                            "whatToSearch": "Android NavController navigate",
                            "resources": [{ "title": "Navigation Actions", "url": "https://developer.android.com/guide/navigation/navigation-navigate", "type": "documentation" }]
                        },
                        {
                            "title": "Passing Data with SafeArgs",
                            "goals": ["mobile-dev"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Type-Safe Argument Passing"],
                            "description": "SafeArgs is a Gradle plugin that generates type‑safe classes for passing data between destinations. You define arguments in the navigation graph XML (with name, type, and default value). After building, a `Directions` class and an `Args` class are generated. In the source fragment, you create a direction using `MyFragmentDirections.actionToDetail(itemId)` and pass arguments. In the destination fragment, you retrieve the arguments with `MyFragmentArgs.fromBundle(requireArguments()).itemId`. This eliminates the need to manually bundle and parse data, reducing boilerplate and preventing type errors. It also works with `SavedStateHandle` when used with `NavigationUI`. After this subtopic, you'll be able to pass any primitive or parcelable data between screens safely and cleanly.",
                            "whatToSearch": "Android SafeArgs pass arguments",
                            "resources": [{ "title": "SafeArgs", "url": "https://www.geeksforgeeks.org/how-to-pass-data-between-fragments-in-android-using-safeargs-plugin/", "type": "article" }]
                        }
                    ]
                }
            ]
        },
        {
            "section": 4,
            "title": "Coroutines, Flow & Background Work",
            "description": "Kotlin Coroutines, Flow, WorkManager, and Services",
            "topics": [
                {
                    "title": "Using Kotlin Coroutines",
                    "goals": ["mobile-dev"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Learn Using Kotlin Coroutines", "Practice Using Kotlin Coroutines", "Apply Using Kotlin Coroutines"],
                    "whatToSearch": "Android Kotlin Coroutines viewModelScope",
                    "preparationIntro": {
                        "intro": "Coroutines handle async work without callbacks. Use viewModelScope in ViewModel, lifecycleScope in Fragment/Activity. Launch with Dispatchers.IO for network/DB.",
                        "points": ["launch, async, withContext.", "viewModelScope, lifecycleScope.", "Dispatchers.Main, IO, Default."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Launch a coroutine in ViewModel and switch dispatchers",
                            "description": "Create a ViewModel and add a function that fetches data from a fake API (or just simulates a long‑running task). Inside the function, use `viewModelScope.launch` to start a coroutine. Use `withContext(Dispatchers.IO)` to perform the heavy operation on a background thread. After the result is ready, update a `MutableStateFlow` on the main thread (the `withContext` will automatically switch back). In your Activity, collect the `StateFlow` and update the UI. Run the app and observe that the UI remains responsive while the background work runs. Add a button that triggers the task. To verify the dispatcher switch, add log statements before and after `withContext`. This exercise teaches you how to properly handle background work without blocking the UI thread and how to use `viewModelScope` for lifecycle‑scoped coroutines.",
                            "whatToSearch": "Android viewModelScope launch withContext",
                            "resources": [{ "title": "Coroutines", "url": "https://developer.android.com/kotlin/coroutines" }]
                        },
                        {
                            "title": "Handle exceptions in coroutines gracefully",
                            "description": "Modify the previous coroutine to simulate an exception (e.g., throw an `IOException` after a delay). Wrap the `withContext` block in a `try/catch`. In the catch block, update a separate `StateFlow` with an error message. In the UI, display that error message (e.g., a Snackbar). Then, create a `CoroutineExceptionHandler` and pass it to a new `launch` coroutine – see how it catches unhandled exceptions. Finally, use `runCatching` to get a `Result` wrapper and handle both success and failure in a functional style. This step will show you how to make your coroutines robust, preventing crashes and giving users feedback when something goes wrong.",
                            "whatToSearch": "Android Coroutines exception handling",
                            "resources": [{ "title": "Exception Handling", "url": "https://www.geeksforgeeks.org/exception-handling-in-kotlin-coroutines/" }]
                        }
                    ],
                    "resources": [{ "title": "Coroutines", "url": "https://developer.android.com/kotlin/coroutines", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Running Background Tasks",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Asynchronous Programming with Coroutines"],
                            "description": "Coroutines provide a way to write asynchronous code in a sequential style. Use `launch` to start a coroutine that doesn't return a result (fire‑and‑forget). Use `async` when you need a result; it returns a `Deferred` from which you can call `await()`. Both are builder functions that take a `CoroutineContext` (like `Dispatchers.IO`). The most important dispatchers are `Dispatchers.Main` (for UI updates), `Dispatchers.IO` (for network/database), and `Dispatchers.Default` (for CPU‑intensive work). You can switch between them using `withContext`. A common pattern is to call a suspend function from the UI thread, and inside it, switch to `IO` for the heavy part, then return the result. This keeps the UI smooth. Also, you can use `suspend` functions to mark any function that can be called from coroutines. After this subtopic, you'll be able to replace callbacks and RxJava with concise, readable coroutine code.",
                            "whatToSearch": "Android Coroutines launch async example",
                            "resources": [{ "title": "Coroutine Basics", "url": "https://www.geeksforgeeks.org/kotlin-coroutines-on-android/", "type": "article" }]
                        },
                        {
                            "title": "Using viewModelScope and lifecycleScope",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Lifecycle‑Aware Coroutines"],
                            "description": "`viewModelScope` and `lifecycleScope` are built‑in coroutine scopes tied to Android lifecycle. `viewModelScope` is available in any `ViewModel` and is automatically cancelled when the ViewModel is cleared. This is perfect for launching coroutines that should survive configuration changes but stop when the ViewModel is no longer needed. `lifecycleScope` is available in `Activity` and `Fragment` (any `LifecycleOwner`). It is cancelled when the lifecycle reaches `DESTROYED`. However, when collecting flows in the UI, you should use `repeatOnLifecycle(Lifecycle.State.STARTED)` inside `lifecycleScope.launch` to avoid wasting resources when the UI is in the background. Using these scopes eliminates the need to manually manage coroutine cancellation and ensures your background work doesn't leak after the UI is destroyed. After this subtopic, you'll know exactly where to launch coroutines and how to collect flows safely.",
                            "whatToSearch": "Android viewModelScope lifecycleScope",
                            "resources": [{ "title": "Scopes", "url": "https://developer.android.com/topic/libraries/architecture/coroutines", "type": "documentation" }]
                        },
                        {
                            "title": "Handling Exceptions in Coroutines",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Error Handling in Asynchronous Code"],
                            "description": "Exception handling in coroutines differs from traditional synchronous code. If an exception is not caught inside a coroutine, it will propagate to the parent coroutine and cancel it (and all siblings). This is called “structured concurrency”. To prevent cancellation of the whole scope, you can use `supervisorScope`, which isolates a child’s failure. You can catch exceptions with a `try-catch` block inside the coroutine, or use a `CoroutineExceptionHandler` for uncaught exceptions (but it only works on `launch`, not `async`). For one‑off operations, `runCatching` is a convenient way to wrap a block and get a `Result` object. In Android, it's common to handle exceptions in ViewModels by updating a `StateFlow` with an error state, then showing a Snackbar in the UI. After this subtopic, you'll be able to write resilient coroutines that handle errors gracefully without crashing your app.",
                            "whatToSearch": "Kotlin Coroutines exception CoroutineExceptionHandler",
                            "resources": [{ "title": "Exception Handling", "url": "https://www.geeksforgeeks.org/exception-handling-in-kotlin-coroutines/", "type": "article" }]
                        }
                    ]
                },
                {
                    "title": "Using Kotlin Flow",
                    "goals": ["mobile-dev"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Learn Using Kotlin Flow", "Practice Using Kotlin Flow", "Apply Using Kotlin Flow"],
                    "whatToSearch": "Android Kotlin Flow StateFlow collect",
                    "preparationIntro": {
                        "intro": "Flow is cold stream of values. StateFlow and SharedFlow are hot. Collect in UI with repeatOnLifecycle to avoid leaks.",
                        "points": ["Flow: cold, emits on collect.", "StateFlow: hot, always has value.", "SharedFlow: hot, for events."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create a cold Flow and collect it in a lifecycle‑aware way",
                            "description": "In a ViewModel, create a `Flow` that emits values with a delay: `flow { for (i in 1..5) { delay(1000); emit(i) } }`. In your Activity, use `lifecycleScope.launch` and inside it, `repeatOnLifecycle(Lifecycle.State.STARTED) { flow.collect { value -> updateUI(value) } }`. Run the app and observe the values printing. Then rotate the screen or put the app in the background. Notice that collection stops when the lifecycle state goes below `STARTED` and resumes when it returns. This prevents wasted work and potential crashes. After this, you'll understand how to safely collect flows in UI components.",
                            "whatToSearch": "Android Flow collect repeatOnLifecycle",
                            "resources": [{ "title": "Flow", "url": "https://developer.android.com/kotlin/flow" }]
                        },
                        {
                            "title": "Use StateFlow for UI state and SharedFlow for one‑time events",
                            "description": "In a ViewModel, create a `MutableStateFlow<String>` with an initial value. Expose it as `StateFlow`. Also create a `MutableSharedFlow<String>` for one‑time events (e.g., navigation or toast). In your Activity, collect the `StateFlow` with `repeatOnLifecycle` and update a `TextView`. For the `SharedFlow`, use a separate `repeatOnLifecycle` to handle events (e.g., show a Snackbar). Now, trigger an event from the ViewModel (e.g., after a button click, update the state and emit an event). Notice that the state always holds the last value, while events are only consumed once. This pattern is the foundation of modern Android UI architecture. After this step, you'll be able to implement robust UI state management with Flow.",
                            "whatToSearch": "Android StateFlow SharedFlow example",
                            "resources": [{ "title": "StateFlow", "url": "https://www.geeksforgeeks.org/stateflow-in-android/", "type": "article" }]
                        }
                    ],
                    "resources": [{ "title": "Flow", "url": "https://developer.android.com/kotlin/flow", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Creating Reactive Data Streams",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Cold Streams with Operators"],
                            "description": "Flow is a cold asynchronous stream that emits values sequentially. You create flows using `flow { emit(value) }`, `flowOf(1,2,3)`, or converting other sources (e.g., `callbackFlow`, `channelFlow`). Flow operators like `map`, `filter`, `combine`, `catch`, and `retry` allow you to transform data declaratively. Because flows are cold, each collector triggers the producer anew – useful for operations that should be executed per collector. For data that is shared across multiple collectors (like UI state), you use `StateFlow` or `SharedFlow`, which are hot and survive across collections. After this subtopic, you'll be able to create complex asynchronous pipelines that are easy to read and test.",
                            "whatToSearch": "Kotlin Flow emit operators",
                            "resources": [{ "title": "Flow Basics", "url": "https://www.geeksforgeeks.org/kotlin-flows/", "type": "article" }]
                        },
                        {
                            "title": "Collecting Flows in UI",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Lifecycle‑Safe Collection"],
                            "description": "Collecting flows in the UI requires careful handling of lifecycle. The simplest approach – `lifecycleScope.launch { flow.collect { } }` – continues collecting even when the app is in the background, wasting resources. The correct way is to use `repeatOnLifecycle(Lifecycle.State.STARTED)`. This ensures the flow is collected only when the UI is visible (started). It also cancels the collection when the lifecycle moves below `STARTED` and restarts it when it returns. In Compose, you can use `flow.collectAsState()` which respects the lifecycle automatically. Avoid using `launchWhenStarted` or similar deprecated methods. After this subtopic, you'll be able to integrate flows into your UI without memory leaks or unnecessary work.",
                            "whatToSearch": "Android Flow collect lifecycle",
                            "resources": [{ "title": "Collecting", "url": "https://developer.android.com/kotlin/flow/stateflow-and-sharedflow", "type": "documentation" }]
                        },
                        {
                            "title": "Using StateFlow and SharedFlow",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Hot Streams for UI State and Events"],
                            "description": "`StateFlow` and `SharedFlow` are hot flows that survive configuration changes and are suitable for UI. `StateFlow` always has a current value (like `LiveData`), conflates emissions, and is ideal for representing UI state (e.g., loading, data, error). `SharedFlow` is more flexible: you can configure replay count and buffer; it's great for one‑time events like navigation or toasts. To create a `StateFlow`, use `MutableStateFlow(initialValue)` and expose it as `StateFlow`. To create a `SharedFlow`, use `MutableSharedFlow<T>()`. In the ViewModel, you update these flows; in the UI, you collect them. Both are thread‑safe and work seamlessly with coroutines. After this subtopic, you'll be able to replace `LiveData` with `StateFlow` and handle events cleanly with `SharedFlow`.",
                            "whatToSearch": "Android StateFlow SharedFlow",
                            "resources": [{ "title": "StateFlow", "url": "https://www.geeksforgeeks.org/stateflow-in-android/", "type": "article" }]
                        }
                    ]
                },
                {
                    "title": "Using WorkManager",
                    "goals": ["mobile-dev"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Learn Using WorkManager", "Practice Using WorkManager", "Apply Using WorkManager"],
                    "whatToSearch": "Android WorkManager Worker enqueue",
                    "preparationIntro": {
                        "intro": "WorkManager runs deferrable background work. Survives app kill and device reboot. Use for sync, uploads, periodic tasks. Not for immediate or exact-time work.",
                        "points": ["Worker: doWork() returns Result.", "OneTimeWorkRequest, PeriodicWorkRequest.", "Constraints: network, charging, etc."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create a Worker and enqueue a one‑time task",
                            "description": "Create a class that extends `Worker` (or `CoroutineWorker`) and override `doWork()`. Inside, simulate a long operation (e.g., upload data) with a delay. Return `Result.success()` when done. In your Activity or Fragment, enqueue the work: `val request = OneTimeWorkRequestBuilder<MyWorker>().build()` and `WorkManager.getInstance(context).enqueue(request)`. Observe the logs. Then, kill the app and reboot the device – the work should still run when constraints are met. This demonstrates WorkManager's persistence. For `CoroutineWorker`, use `doWork()` as a suspend function. After this step, you'll understand how to schedule deferrable work that survives app restarts.",
                            "whatToSearch": "Android WorkManager Worker doWork",
                            "resources": [{ "title": "WorkManager", "url": "https://developer.android.com/topic/libraries/architecture/workmanager" }]
                        },
                        {
                            "title": "Add constraints and chain multiple workers",
                            "description": "Extend your worker to require a network connection: use `Constraints.Builder().setRequiredNetworkType(NetworkType.CONNECTED).build()` and add it to the `WorkRequest`. Then create a second worker that depends on the first. Use `WorkManager.getInstance(context).beginWith(firstRequest).then(secondRequest).enqueue()`. Observe that the second worker only starts after the first succeeds and the network is available. For periodic tasks, use `PeriodicWorkRequestBuilder`. This step teaches you how to create robust background workflows with dependencies and constraints.",
                            "whatToSearch": "Android WorkManager constraints chain",
                            "resources": [{ "title": "WorkManager Basics", "url": "https://www.geeksforgeeks.org/workmanager-in-android/", "type": "article" }]
                        }
                    ],
                    "resources": [{ "title": "WorkManager", "url": "https://developer.android.com/topic/libraries/architecture/workmanager", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Scheduling Background Work",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Deferrable Task Execution"],
                            "description": "WorkManager is the recommended API for deferrable, guaranteed background work. It chooses the best way to run your work based on the API level: JobScheduler on API 23+, AlarmManager + BroadcastReceiver on older devices. WorkManager persists tasks, so they survive app kills and device reboots. You define a `Worker` class, specify constraints (e.g., network, charging), and enqueue it. WorkManager also supports periodic work and complex chains. However, it's not suitable for immediate, user‑initiated tasks (use coroutines) or exact alarms (use AlarmManager). After this subtopic, you'll be able to schedule background operations that need to run reliably, like syncing data or uploading logs.",
                            "whatToSearch": "Android WorkManager scheduling",
                            "resources": [{ "title": "WorkManager Basics", "url": "https://www.geeksforgeeks.org/workmanager-in-android/", "type": "article" }]
                        },
                        {
                            "title": "Creating Workers",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Implementing Background Logic"],
                            "description": "A `Worker` is the unit of work. Extend `Worker` and override `doWork()` to perform your task. Use `getInputData()` to receive parameters and `outputData` to pass results to the next worker. For long‑running tasks (more than 10 minutes), call `setForegroundAsync()` to run it as a foreground service (Android 12+ requires a foreground service type). For coroutine‑based work, extend `CoroutineWorker`; its `doWork()` is a suspend function, allowing you to call other suspend functions easily. Both return a `Result` (`success`, `failure`, or `retry`). After this subtopic, you'll be able to encapsulate any background logic into a reusable, testable worker.",
                            "whatToSearch": "Android Worker doWork InputData",
                            "resources": [{ "title": "Workers", "url": "https://developer.android.com/topic/libraries/architecture/workmanager/basics", "type": "documentation" }]
                        },
                        {
                            "title": "Chaining Work Requests",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Complex Workflows"],
                            "description": "WorkManager allows you to chain multiple workers to create complex workflows. Use `WorkManager.beginWith(workA).then(workB).then(workC).enqueue()`. The output of workA is automatically passed as input to workB. For parallel execution, use `WorkContinuation.combine()`. You can also create unique work chains with `beginUniqueWork` to avoid duplicate chains. This is ideal for multi‑step processes like image upload (download -> process -> upload). After this subtopic, you'll be able to design robust, sequential or parallel background tasks that can be monitored and retried as needed.",
                            "whatToSearch": "Android WorkManager chain beginWith",
                            "resources": [{ "title": "Chaining", "url": "https://www.geeksforgeeks.org/how-to-chain-multiple-work-requests-in-android/", "type": "article" }]
                        }
                    ]
                },
                {
                    "title": "Using Services and Notifications",
                    "goals": ["mobile-dev"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Learn Using Services and Notifications", "Practice Using Services and Notifications", "Apply Using Services and Notifications"],
                    "whatToSearch": "Android Foreground Service Notification",
                    "preparationIntro": {
                        "intro": "Foreground Service runs with persistent notification. Required for long-running work (audio, downloads). Use startForegroundService then startForeground.",
                        "points": ["Foreground Service: visible notification.", "Use NotificationChannel (Android 8+).", "Declare foregroundServiceType in manifest."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create a foreground service with a persistent notification",
                            "description": "Create a class that extends `Service`. Override `onStartCommand`. Create a `NotificationChannel` (for Android 8+). Build a `NotificationCompat` with the channel ID, title, and content. Call `startForeground(notificationId, notification)`. In the manifest, add the `FOREGROUND_SERVICE` permission and declare the service with `android:foregroundServiceType=\"dataSync\"` (or appropriate type). Start the service from an Activity using `startForegroundService(intent)`. Run the app and verify the notification appears. Add a `Log` to `onStartCommand` to confirm the service runs. This step gives you hands‑on experience with foreground services, which are necessary for tasks that must be visible to the user while running.",
                            "whatToSearch": "Android Foreground Service startForeground",
                            "resources": [{ "title": "Services", "url": "https://developer.android.com/guide/components/services" }]
                        },
                        {
                            "title": "Show and update a notification with progress",
                            "description": "Extend your foreground service to simulate a download with progress. Use a `Handler` or coroutine to post progress updates. Call `NotificationManager.notify()` with an updated notification. Use `setProgress(max, current, false)` to show a progress bar. Also add a stop action using a `PendingIntent`. This mimics real‑world scenarios like file downloads or music playback. After this, you'll be able to create interactive foreground services that provide feedback to the user.",
                            "whatToSearch": "Android Notification update progress",
                            "resources": [{ "title": "Notifications", "url": "https://developer.android.com/develop/ui/views/notifications" }]
                        }
                    ],
                    "resources": [{ "title": "Services", "url": "https://developer.android.com/guide/components/services", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Creating Foreground Services",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Long‑Running User‑Visible Work"],
                            "description": "A foreground service is a service that runs with a persistent notification, making the user aware of the ongoing operation. It's required for tasks that may take a long time and need to continue even when the app is in the background (e.g., music playback, GPS tracking, file upload). To create one, you call `startForeground(notificationId, notification)` within the service. You must also create a `NotificationChannel` (on Android 8+). In the manifest, you need the `FOREGROUND_SERVICE` permission and must declare the service with the appropriate `foregroundServiceType`. Starting the service is done with `startForegroundService(intent)`. After this subtopic, you'll be able to implement services that are allowed to run in the background under modern Android restrictions.",
                            "whatToSearch": "Android Foreground Service notification",
                            "resources": [{ "title": "Foreground Service", "url": "https://www.geeksforgeeks.org/services-in-android-with-example/", "type": "article" }]
                        },
                        {
                            "title": "Showing Notifications",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["User Notifications"],
                            "description": "Notifications are a critical way to communicate with users, even when your app is in the background. On Android 8+, you must create a `NotificationChannel` for each distinct channel (e.g., “General”, “Messages”). You build notifications using `NotificationCompat.Builder`. Set the title, content, small icon, and optionally a large icon. For actions, use `PendingIntent` that starts an Activity or a Service. To show the notification, call `NotificationManager.notify(id, notification)`. Starting with Android 13, you need to request the `POST_NOTIFICATIONS` runtime permission. After this subtopic, you'll be able to create rich, interactive notifications that respect the user's privacy and system guidelines.",
                            "whatToSearch": "Android Notification NotificationCompat",
                            "resources": [{ "title": "Notifications", "url": "https://developer.android.com/develop/ui/views/notifications", "type": "documentation" }]
                        },
                        {
                            "title": "Using Bound Services",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Client‑Server Interaction"],
                            "description": "A bound service allows other components (like an Activity) to bind to it, send requests, and receive results. It runs only while bound. To create one, override `onBind()` and return an `IBinder`. For in‑process binding, you can extend `Binder` and expose methods. For inter‑process communication (IPC), use `Messenger` or AIDL. The binding is initiated with `bindService()`, and the connection is managed by a `ServiceConnection`. Bound services are useful when you need to control a service (e.g., music playback) and get status updates. After this subtopic, you'll be able to create services that interact closely with your UI and share data efficiently.",
                            "whatToSearch": "Android Bound Service onBind",
                            "resources": [{ "title": "Bound Services", "url": "https://developer.android.com/guide/components/bound-services", "type": "documentation" }]
                        }
                    ]
                }
            ]
        },

        // =========================================================================
        // PHASE 3: ADVANCED ANDROID (Weeks 5-6)
        // =========================================================================
        {
            "section": 4,
            "title": "Coroutines, Flow & Background Work",
            "description": "Kotlin Coroutines, Flow, WorkManager, and Services",
            "topics": [
                {
                    "title": "Using Kotlin Coroutines",
                    "goals": ["mobile-dev"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Learn Using Kotlin Coroutines", "Practice Using Kotlin Coroutines", "Apply Using Kotlin Coroutines"],
                    "whatToSearch": "Android Kotlin Coroutines viewModelScope",
                    "preparationIntro": {
                        "intro": "Coroutines handle async work without callbacks. Use viewModelScope in ViewModel, lifecycleScope in Fragment/Activity. Launch with Dispatchers.IO for network/DB.",
                        "points": ["launch, async, withContext.", "viewModelScope, lifecycleScope.", "Dispatchers.Main, IO, Default."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Launch a coroutine in ViewModel and switch dispatchers",
                            "description": "Create a ViewModel and add a function that fetches data from a fake API (or just simulates a long‑running task). Inside the function, use `viewModelScope.launch` to start a coroutine. Use `withContext(Dispatchers.IO)` to perform the heavy operation on a background thread. After the result is ready, update a `MutableStateFlow` on the main thread (the `withContext` will automatically switch back). In your Activity, collect the `StateFlow` and update the UI. Run the app and observe that the UI remains responsive while the background work runs. Add a button that triggers the task. To verify the dispatcher switch, add log statements before and after `withContext`. This exercise teaches you how to properly handle background work without blocking the UI thread and how to use `viewModelScope` for lifecycle‑scoped coroutines.",
                            "whatToSearch": "Android viewModelScope launch withContext",
                            "resources": [{ "title": "Coroutines", "url": "https://developer.android.com/kotlin/coroutines" }]
                        },
                        {
                            "title": "Handle exceptions in coroutines gracefully",
                            "description": "Modify the previous coroutine to simulate an exception (e.g., throw an `IOException` after a delay). Wrap the `withContext` block in a `try/catch`. In the catch block, update a separate `StateFlow` with an error message. In the UI, display that error message (e.g., a Snackbar). Then, create a `CoroutineExceptionHandler` and pass it to a new `launch` coroutine – see how it catches unhandled exceptions. Finally, use `runCatching` to get a `Result` wrapper and handle both success and failure in a functional style. This step will show you how to make your coroutines robust, preventing crashes and giving users feedback when something goes wrong.",
                            "whatToSearch": "Android Coroutines exception handling",
                            "resources": [{ "title": "Exception Handling", "url": "https://www.geeksforgeeks.org/exception-handling-in-kotlin-coroutines/" }]
                        }
                    ],
                    "resources": [{ "title": "Coroutines", "url": "https://developer.android.com/kotlin/coroutines", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Running Background Tasks",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Asynchronous Programming with Coroutines"],
                            "description": "Coroutines provide a way to write asynchronous code in a sequential style. Use `launch` to start a coroutine that doesn't return a result (fire‑and‑forget). Use `async` when you need a result; it returns a `Deferred` from which you can call `await()`. Both are builder functions that take a `CoroutineContext` (like `Dispatchers.IO`). The most important dispatchers are `Dispatchers.Main` (for UI updates), `Dispatchers.IO` (for network/database), and `Dispatchers.Default` (for CPU‑intensive work). You can switch between them using `withContext`. A common pattern is to call a suspend function from the UI thread, and inside it, switch to `IO` for the heavy part, then return the result. This keeps the UI smooth. Also, you can use `suspend` functions to mark any function that can be called from coroutines. After this subtopic, you'll be able to replace callbacks and RxJava with concise, readable coroutine code.",
                            "whatToSearch": "Android Coroutines launch async example",
                            "resources": [{ "title": "Coroutine Basics", "url": "https://www.geeksforgeeks.org/kotlin-coroutines-on-android/", "type": "article" }]
                        },
                        {
                            "title": "Using viewModelScope and lifecycleScope",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Lifecycle‑Aware Coroutines"],
                            "description": "`viewModelScope` and `lifecycleScope` are built‑in coroutine scopes tied to Android lifecycle. `viewModelScope` is available in any `ViewModel` and is automatically cancelled when the ViewModel is cleared. This is perfect for launching coroutines that should survive configuration changes but stop when the ViewModel is no longer needed. `lifecycleScope` is available in `Activity` and `Fragment` (any `LifecycleOwner`). It is cancelled when the lifecycle reaches `DESTROYED`. However, when collecting flows in the UI, you should use `repeatOnLifecycle(Lifecycle.State.STARTED)` inside `lifecycleScope.launch` to avoid wasting resources when the UI is in the background. Using these scopes eliminates the need to manually manage coroutine cancellation and ensures your background work doesn't leak after the UI is destroyed. After this subtopic, you'll know exactly where to launch coroutines and how to collect flows safely.",
                            "whatToSearch": "Android viewModelScope lifecycleScope",
                            "resources": [{ "title": "Scopes", "url": "https://developer.android.com/topic/libraries/architecture/coroutines", "type": "documentation" }]
                        },
                        {
                            "title": "Handling Exceptions in Coroutines",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Error Handling in Asynchronous Code"],
                            "description": "Exception handling in coroutines differs from traditional synchronous code. If an exception is not caught inside a coroutine, it will propagate to the parent coroutine and cancel it (and all siblings). This is called “structured concurrency”. To prevent cancellation of the whole scope, you can use `supervisorScope`, which isolates a child’s failure. You can catch exceptions with a `try-catch` block inside the coroutine, or use a `CoroutineExceptionHandler` for uncaught exceptions (but it only works on `launch`, not `async`). For one‑off operations, `runCatching` is a convenient way to wrap a block and get a `Result` object. In Android, it's common to handle exceptions in ViewModels by updating a `StateFlow` with an error state, then showing a Snackbar in the UI. After this subtopic, you'll be able to write resilient coroutines that handle errors gracefully without crashing your app.",
                            "whatToSearch": "Kotlin Coroutines exception CoroutineExceptionHandler",
                            "resources": [{ "title": "Exception Handling", "url": "https://www.geeksforgeeks.org/exception-handling-in-kotlin-coroutines/", "type": "article" }]
                        }
                    ]
                },
                {
                    "title": "Using Kotlin Flow",
                    "goals": ["mobile-dev"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Learn Using Kotlin Flow", "Practice Using Kotlin Flow", "Apply Using Kotlin Flow"],
                    "whatToSearch": "Android Kotlin Flow StateFlow collect",
                    "preparationIntro": {
                        "intro": "Flow is cold stream of values. StateFlow and SharedFlow are hot. Collect in UI with repeatOnLifecycle to avoid leaks.",
                        "points": ["Flow: cold, emits on collect.", "StateFlow: hot, always has value.", "SharedFlow: hot, for events."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create a cold Flow and collect it in a lifecycle‑aware way",
                            "description": "In a ViewModel, create a `Flow` that emits values with a delay: `flow { for (i in 1..5) { delay(1000); emit(i) } }`. In your Activity, use `lifecycleScope.launch` and inside it, `repeatOnLifecycle(Lifecycle.State.STARTED) { flow.collect { value -> updateUI(value) } }`. Run the app and observe the values printing. Then rotate the screen or put the app in the background. Notice that collection stops when the lifecycle state goes below `STARTED` and resumes when it returns. This prevents wasted work and potential crashes. After this, you'll understand how to safely collect flows in UI components.",
                            "whatToSearch": "Android Flow collect repeatOnLifecycle",
                            "resources": [{ "title": "Flow", "url": "https://developer.android.com/kotlin/flow" }]
                        },
                        {
                            "title": "Use StateFlow for UI state and SharedFlow for one‑time events",
                            "description": "In a ViewModel, create a `MutableStateFlow<String>` with an initial value. Expose it as `StateFlow`. Also create a `MutableSharedFlow<String>` for one‑time events (e.g., navigation or toast). In your Activity, collect the `StateFlow` with `repeatOnLifecycle` and update a `TextView`. For the `SharedFlow`, use a separate `repeatOnLifecycle` to handle events (e.g., show a Snackbar). Now, trigger an event from the ViewModel (e.g., after a button click, update the state and emit an event). Notice that the state always holds the last value, while events are only consumed once. This pattern is the foundation of modern Android UI architecture. After this step, you'll be able to implement robust UI state management with Flow.",
                            "whatToSearch": "Android StateFlow SharedFlow example",
                            "resources": [{ "title": "StateFlow", "url": "https://www.geeksforgeeks.org/stateflow-in-android/", "type": "article" }]
                        }
                    ],
                    "resources": [{ "title": "Flow", "url": "https://developer.android.com/kotlin/flow", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Creating Reactive Data Streams",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Cold Streams with Operators"],
                            "description": "Flow is a cold asynchronous stream that emits values sequentially. You create flows using `flow { emit(value) }`, `flowOf(1,2,3)`, or converting other sources (e.g., `callbackFlow`, `channelFlow`). Flow operators like `map`, `filter`, `combine`, `catch`, and `retry` allow you to transform data declaratively. Because flows are cold, each collector triggers the producer anew – useful for operations that should be executed per collector. For data that is shared across multiple collectors (like UI state), you use `StateFlow` or `SharedFlow`, which are hot and survive across collections. After this subtopic, you'll be able to create complex asynchronous pipelines that are easy to read and test.",
                            "whatToSearch": "Kotlin Flow emit operators",
                            "resources": [{ "title": "Flow Basics", "url": "https://www.geeksforgeeks.org/kotlin-flows/", "type": "article" }]
                        },
                        {
                            "title": "Collecting Flows in UI",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Lifecycle‑Safe Collection"],
                            "description": "Collecting flows in the UI requires careful handling of lifecycle. The simplest approach – `lifecycleScope.launch { flow.collect { } }` – continues collecting even when the app is in the background, wasting resources. The correct way is to use `repeatOnLifecycle(Lifecycle.State.STARTED)`. This ensures the flow is collected only when the UI is visible (started). It also cancels the collection when the lifecycle moves below `STARTED` and restarts it when it returns. In Compose, you can use `flow.collectAsState()` which respects the lifecycle automatically. Avoid using `launchWhenStarted` or similar deprecated methods. After this subtopic, you'll be able to integrate flows into your UI without memory leaks or unnecessary work.",
                            "whatToSearch": "Android Flow collect lifecycle",
                            "resources": [{ "title": "Collecting", "url": "https://developer.android.com/kotlin/flow/stateflow-and-sharedflow", "type": "documentation" }]
                        },
                        {
                            "title": "Using StateFlow and SharedFlow",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Hot Streams for UI State and Events"],
                            "description": "`StateFlow` and `SharedFlow` are hot flows that survive configuration changes and are suitable for UI. `StateFlow` always has a current value (like `LiveData`), conflates emissions, and is ideal for representing UI state (e.g., loading, data, error). `SharedFlow` is more flexible: you can configure replay count and buffer; it's great for one‑time events like navigation or toasts. To create a `StateFlow`, use `MutableStateFlow(initialValue)` and expose it as `StateFlow`. To create a `SharedFlow`, use `MutableSharedFlow<T>()`. In the ViewModel, you update these flows; in the UI, you collect them. Both are thread‑safe and work seamlessly with coroutines. After this subtopic, you'll be able to replace `LiveData` with `StateFlow` and handle events cleanly with `SharedFlow`.",
                            "whatToSearch": "Android StateFlow SharedFlow",
                            "resources": [{ "title": "StateFlow", "url": "https://www.geeksforgeeks.org/stateflow-in-android/", "type": "article" }]
                        }
                    ]
                },
                {
                    "title": "Using WorkManager",
                    "goals": ["mobile-dev"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Learn Using WorkManager", "Practice Using WorkManager", "Apply Using WorkManager"],
                    "whatToSearch": "Android WorkManager Worker enqueue",
                    "preparationIntro": {
                        "intro": "WorkManager runs deferrable background work. Survives app kill and device reboot. Use for sync, uploads, periodic tasks. Not for immediate or exact-time work.",
                        "points": ["Worker: doWork() returns Result.", "OneTimeWorkRequest, PeriodicWorkRequest.", "Constraints: network, charging, etc."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create a Worker and enqueue a one‑time task",
                            "description": "Create a class that extends `Worker` (or `CoroutineWorker`) and override `doWork()`. Inside, simulate a long operation (e.g., upload data) with a delay. Return `Result.success()` when done. In your Activity or Fragment, enqueue the work: `val request = OneTimeWorkRequestBuilder<MyWorker>().build()` and `WorkManager.getInstance(context).enqueue(request)`. Observe the logs. Then, kill the app and reboot the device – the work should still run when constraints are met. This demonstrates WorkManager's persistence. For `CoroutineWorker`, use `doWork()` as a suspend function. After this step, you'll understand how to schedule deferrable work that survives app restarts.",
                            "whatToSearch": "Android WorkManager Worker doWork",
                            "resources": [{ "title": "WorkManager", "url": "https://developer.android.com/topic/libraries/architecture/workmanager" }]
                        },
                        {
                            "title": "Add constraints and chain multiple workers",
                            "description": "Extend your worker to require a network connection: use `Constraints.Builder().setRequiredNetworkType(NetworkType.CONNECTED).build()` and add it to the `WorkRequest`. Then create a second worker that depends on the first. Use `WorkManager.getInstance(context).beginWith(firstRequest).then(secondRequest).enqueue()`. Observe that the second worker only starts after the first succeeds and the network is available. For periodic tasks, use `PeriodicWorkRequestBuilder`. This step teaches you how to create robust background workflows with dependencies and constraints.",
                            "whatToSearch": "Android WorkManager constraints chain",
                            "resources": [{ "title": "WorkManager Basics", "url": "https://www.geeksforgeeks.org/workmanager-in-android/", "type": "article" }]
                        }
                    ],
                    "resources": [{ "title": "WorkManager", "url": "https://developer.android.com/topic/libraries/architecture/workmanager", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Scheduling Background Work",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Deferrable Task Execution"],
                            "description": "WorkManager is the recommended API for deferrable, guaranteed background work. It chooses the best way to run your work based on the API level: JobScheduler on API 23+, AlarmManager + BroadcastReceiver on older devices. WorkManager persists tasks, so they survive app kills and device reboots. You define a `Worker` class, specify constraints (e.g., network, charging), and enqueue it. WorkManager also supports periodic work and complex chains. However, it's not suitable for immediate, user‑initiated tasks (use coroutines) or exact alarms (use AlarmManager). After this subtopic, you'll be able to schedule background operations that need to run reliably, like syncing data or uploading logs.",
                            "whatToSearch": "Android WorkManager scheduling",
                            "resources": [{ "title": "WorkManager Basics", "url": "https://www.geeksforgeeks.org/workmanager-in-android/", "type": "article" }]
                        },
                        {
                            "title": "Creating Workers",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Implementing Background Logic"],
                            "description": "A `Worker` is the unit of work. Extend `Worker` and override `doWork()` to perform your task. Use `getInputData()` to receive parameters and `outputData` to pass results to the next worker. For long‑running tasks (more than 10 minutes), call `setForegroundAsync()` to run it as a foreground service (Android 12+ requires a foreground service type). For coroutine‑based work, extend `CoroutineWorker`; its `doWork()` is a suspend function, allowing you to call other suspend functions easily. Both return a `Result` (`success`, `failure`, or `retry`). After this subtopic, you'll be able to encapsulate any background logic into a reusable, testable worker.",
                            "whatToSearch": "Android Worker doWork InputData",
                            "resources": [{ "title": "Workers", "url": "https://developer.android.com/topic/libraries/architecture/workmanager/basics", "type": "documentation" }]
                        },
                        {
                            "title": "Chaining Work Requests",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Complex Workflows"],
                            "description": "WorkManager allows you to chain multiple workers to create complex workflows. Use `WorkManager.beginWith(workA).then(workB).then(workC).enqueue()`. The output of workA is automatically passed as input to workB. For parallel execution, use `WorkContinuation.combine()`. You can also create unique work chains with `beginUniqueWork` to avoid duplicate chains. This is ideal for multi‑step processes like image upload (download -> process -> upload). After this subtopic, you'll be able to design robust, sequential or parallel background tasks that can be monitored and retried as needed.",
                            "whatToSearch": "Android WorkManager chain beginWith",
                            "resources": [{ "title": "Chaining", "url": "https://www.geeksforgeeks.org/how-to-chain-multiple-work-requests-in-android/", "type": "article" }]
                        }
                    ]
                },
                {
                    "title": "Using Services and Notifications",
                    "goals": ["mobile-dev"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Learn Using Services and Notifications", "Practice Using Services and Notifications", "Apply Using Services and Notifications"],
                    "whatToSearch": "Android Foreground Service Notification",
                    "preparationIntro": {
                        "intro": "Foreground Service runs with persistent notification. Required for long-running work (audio, downloads). Use startForegroundService then startForeground.",
                        "points": ["Foreground Service: visible notification.", "Use NotificationChannel (Android 8+).", "Declare foregroundServiceType in manifest."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create a foreground service with a persistent notification",
                            "description": "Create a class that extends `Service`. Override `onStartCommand`. Create a `NotificationChannel` (for Android 8+). Build a `NotificationCompat` with the channel ID, title, and content. Call `startForeground(notificationId, notification)`. In the manifest, add the `FOREGROUND_SERVICE` permission and declare the service with `android:foregroundServiceType=\"dataSync\"` (or appropriate type). Start the service from an Activity using `startForegroundService(intent)`. Run the app and verify the notification appears. Add a `Log` to `onStartCommand` to confirm the service runs. This step gives you hands‑on experience with foreground services, which are necessary for tasks that must be visible to the user while running.",
                            "whatToSearch": "Android Foreground Service startForeground",
                            "resources": [{ "title": "Services", "url": "https://developer.android.com/guide/components/services" }]
                        },
                        {
                            "title": "Show and update a notification with progress",
                            "description": "Extend your foreground service to simulate a download with progress. Use a `Handler` or coroutine to post progress updates. Call `NotificationManager.notify()` with an updated notification. Use `setProgress(max, current, false)` to show a progress bar. Also add a stop action using a `PendingIntent`. This mimics real‑world scenarios like file downloads or music playback. After this, you'll be able to create interactive foreground services that provide feedback to the user.",
                            "whatToSearch": "Android Notification update progress",
                            "resources": [{ "title": "Notifications", "url": "https://developer.android.com/develop/ui/views/notifications" }]
                        }
                    ],
                    "resources": [{ "title": "Services", "url": "https://developer.android.com/guide/components/services", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Creating Foreground Services",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Long‑Running User‑Visible Work"],
                            "description": "A foreground service is a service that runs with a persistent notification, making the user aware of the ongoing operation. It's required for tasks that may take a long time and need to continue even when the app is in the background (e.g., music playback, GPS tracking, file upload). To create one, you call `startForeground(notificationId, notification)` within the service. You must also create a `NotificationChannel` (on Android 8+). In the manifest, you need the `FOREGROUND_SERVICE` permission and must declare the service with the appropriate `foregroundServiceType`. Starting the service is done with `startForegroundService(intent)`. After this subtopic, you'll be able to implement services that are allowed to run in the background under modern Android restrictions.",
                            "whatToSearch": "Android Foreground Service notification",
                            "resources": [{ "title": "Foreground Service", "url": "https://www.geeksforgeeks.org/services-in-android-with-example/", "type": "article" }]
                        },
                        {
                            "title": "Showing Notifications",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["User Notifications"],
                            "description": "Notifications are a critical way to communicate with users, even when your app is in the background. On Android 8+, you must create a `NotificationChannel` for each distinct channel (e.g., “General”, “Messages”). You build notifications using `NotificationCompat.Builder`. Set the title, content, small icon, and optionally a large icon. For actions, use `PendingIntent` that starts an Activity or a Service. To show the notification, call `NotificationManager.notify(id, notification)`. Starting with Android 13, you need to request the `POST_NOTIFICATIONS` runtime permission. After this subtopic, you'll be able to create rich, interactive notifications that respect the user's privacy and system guidelines.",
                            "whatToSearch": "Android Notification NotificationCompat",
                            "resources": [{ "title": "Notifications", "url": "https://developer.android.com/develop/ui/views/notifications", "type": "documentation" }]
                        },
                        {
                            "title": "Using Bound Services",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Client‑Server Interaction"],
                            "description": "A bound service allows other components (like an Activity) to bind to it, send requests, and receive results. It runs only while bound. To create one, override `onBind()` and return an `IBinder`. For in‑process binding, you can extend `Binder` and expose methods. For inter‑process communication (IPC), use `Messenger` or AIDL. The binding is initiated with `bindService()`, and the connection is managed by a `ServiceConnection`. Bound services are useful when you need to control a service (e.g., music playback) and get status updates. After this subtopic, you'll be able to create services that interact closely with your UI and share data efficiently.",
                            "whatToSearch": "Android Bound Service onBind",
                            "resources": [{ "title": "Bound Services", "url": "https://developer.android.com/guide/components/bound-services", "type": "documentation" }]
                        }
                    ]
                }
            ]
        },
        {
            "section": 6,
            "title": "Performance, Security & Publishing",
            "description": "Optimization, Security, Publishing to Play Store, and Best Practices",
            "topics": [
                {
                    "title": "Optimizing Performance",
                    "goals": ["mobile-dev"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Learn Optimizing Performance", "Practice Optimizing Performance", "Apply Optimizing Performance"],
                    "whatToSearch": "Android R8 ProGuard app size profiler",
                    "preparationIntro": {
                        "intro": "Use R8/ProGuard for shrinking and obfuscation. Profile with Android Profiler. Minimize wake locks and background work for battery.",
                        "points": ["R8 shrinks and obfuscates code.", "Profiler: CPU, memory, network.", "Battery: batch work, avoid wake locks."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Enable R8 minification and analyze APK size reduction",
                            "description": "In your app's `build.gradle` file, locate the `release` build type and set `minifyEnabled true` and `shrinkResources true`. Add a ProGuard rule file (e.g., `proguard-rules.pro`) if needed for libraries that use reflection. Build a signed release APK or AAB (Build → Generate Signed Bundle/APK). Before enabling minification, build a release APK without these flags and note its size. Then enable them, rebuild, and compare the sizes using `Analyze APK` (double-click the APK in Android Studio). You'll see that unused code and resources are stripped. For libraries like Retrofit or Glide, you may need to add keep rules – search for their ProGuard snippets. This hands‑on step shows how R8 reduces APK size, which is critical for user conversion (smaller downloads). After this, you'll be able to configure and verify minification for any project.",
                            "whatToSearch": "Android R8 minifyEnabled ProGuard",
                            "resources": [{ "title": "Performance", "url": "https://developer.android.com/topic/performance" }]
                        },
                        {
                            "title": "Profile CPU, memory, and network with Android Profiler",
                            "description": "Run your app on a device or emulator. Open the Android Profiler (View → Tool Windows → Profiler). Start by recording a CPU trace: click CPU → Record, perform a user action (e.g., scrolling a list), then stop. Examine the trace for long methods or excessive call counts. Then, use the Memory Profiler: take a heap dump, click on the biggest objects, and check if there are references that should have been released (e.g., leaked Activities). For network profiling, perform a network call and inspect request/response sizes and timing. Also, simulate low memory conditions with the `Force Early Notification of OOM` button. This practical profiling will teach you how to identify bottlenecks and memory leaks before they affect users. After this step, you'll be able to systematically profile any performance issue.",
                            "whatToSearch": "Android Profiler CPU memory",
                            "resources": [{ "title": "Profiler", "url": "https://www.geeksforgeeks.org/android-profiler-in-android-studio/" }]
                        }
                    ],
                    "resources": [{ "title": "Performance", "url": "https://developer.android.com/topic/performance", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Reducing App Size",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Shrinking APK/AAB Size"],
                            "description": "App size directly affects installation rates – smaller apps convert better. Enable `minifyEnabled` in your release build to strip unused code via R8 (the default shrinker). Enable `shrinkResources` to remove unused resources (like drawables, layouts). Use the Android App Bundle (AAB) format, which lets Google Play deliver device‑specific APKs, saving even more space. Convert large images to WebP format, and prefer vector drawables for icons. For multi‑ABI apps, consider splitting APKs by ABI using `splits` or let the Play Store handle it via AAB. Analyze your final APK/AAB with `Build → Analyze APK` to see what's taking space (e.g., duplicate libraries, large assets). After this subtopic, you'll be able to reduce your app's size by 30‑60% without sacrificing features.",
                            "whatToSearch": "Android reduce APK size R8",
                            "resources": [{ "title": "App Size", "url": "https://www.geeksforgeeks.org/how-to-reduce-apk-size-in-android/", "type": "article" }]
                        },
                        {
                            "title": "Improving Battery Life",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Power‑Efficient Background Work"],
                            "description": "Poorly optimized background work is a leading cause of battery drain. Use `WorkManager` to batch deferrable tasks, respecting constraints like network or charging. Avoid using `AlarmManager` for frequent or imprecise tasks – prefer `WorkManager` or `JobScheduler`. Minimize network requests; use caching and reduce polling intervals. For location updates, use `FusedLocationProviderClient` with appropriate priority (e.g., `PRIORITY_BALANCED_POWER_ACCURACY`) and listen only when needed. Use `Battery Historian` to analyze battery consumption. Also, avoid `wakelocks` unless absolutely necessary; use `WorkManager` with `setKeepAwake(false)`. After this subtopic, you'll be able to build apps that are respectful of device battery, leading to better user ratings and retention.",
                            "whatToSearch": "Android battery optimization WorkManager",
                            "resources": [{ "title": "Battery", "url": "https://developer.android.com/topic/performance/power", "type": "documentation" }]
                        },
                        {
                            "title": "Using Android Profiler",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Profiling and Performance Debugging"],
                            "description": "Android Studio's Profiler gives you real‑time insight into your app's performance. The **CPU Profiler** lets you record method traces, showing which functions consume the most time. The **Memory Profiler** helps you detect memory leaks by taking heap dumps and comparing them over time. You can also use it to force garbage collection and simulate low‑memory conditions. The **Network Profiler** shows the timeline of network requests, including response sizes and speeds. Use the **Energy Profiler** to estimate battery impact. For production apps, you can create a profileable build (with `<profileable>` in the manifest) to profile on real devices without debug overhead. After this subtopic, you'll be equipped to diagnose and fix performance issues systematically.",
                            "whatToSearch": "Android Profiler memory leak",
                            "resources": [{ "title": "Profiler", "url": "https://www.geeksforgeeks.org/android-profiler-in-android-studio/", "type": "article" }]
                        }
                    ]
                },
                {
                    "title": "Securing Android Apps",
                    "goals": ["mobile-dev"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Learn Securing Android Apps", "Practice Securing Android Apps", "Apply Securing Android Apps"],
                    "whatToSearch": "Android security encryption biometric",
                    "preparationIntro": {
                        "intro": "Use EncryptedSharedPreferences or Jetpack Security for sensitive data. BiometricPrompt for fingerprint/face. Never store secrets in code.",
                        "points": ["EncryptedSharedPreferences for key-value.", "Jetpack Security for files.", "BiometricPrompt for auth."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Store sensitive data with EncryptedSharedPreferences",
                            "description": "Add the `androidx.security:security-crypto` dependency. Create a `MasterKey` (using `MasterKey.Builder(context).setKeyGenParameterSpec(...).build()`). Then instantiate `EncryptedSharedPreferences` with the master key, specifying file name and encryption schemes (e.g., `AES256_GCM_SPEC`). Store a sensitive value like a token: `sharedPrefs.edit().putString(\"auth_token\", token).apply()`. Retrieve it later. In a rooted emulator or device, try to access the file in `/data/data/your.package/shared_prefs/` – you'll see it's encrypted. This exercise shows how to protect local data even if the device is compromised. After this, you'll be able to securely store tokens, pins, and other secrets.",
                            "whatToSearch": "Android EncryptedSharedPreferences",
                            "resources": [{ "title": "Security", "url": "https://developer.android.com/topic/security/best-practices" }]
                        },
                        {
                            "title": "Add BiometricPrompt to authenticate the user",
                            "description": "First, check if biometric hardware is available using `BiometricManager.from(context).canAuthenticate()`. If successful, create a `BiometricPrompt` instance with a `Executor` and callbacks (onAuthenticationSucceeded, onAuthenticationFailed, onAuthenticationError). Show the prompt via `authenticate` with a `CancellationSignal` and optionally a `CryptoObject` for encryption‑bound operations. Test on a device with fingerprint/face enrolled. After a successful authentication, allow the user to access sensitive content or perform a transaction. This step teaches you how to add strong, user‑friendly authentication to your app. After this, you'll be able to integrate biometric login or payment confirmation.",
                            "whatToSearch": "Android BiometricPrompt fingerprint",
                            "resources": [{ "title": "Biometrics", "url": "https://developer.android.com/training/sign-in/biometric-auth" }]
                        }
                    ],
                    "resources": [{ "title": "Security", "url": "https://developer.android.com/topic/security/best-practices", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Encrypting Data",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Data Encryption at Rest"],
                            "description": "Storing sensitive data (tokens, passwords, user info) in plain text is a security risk. `Jetpack Security` provides `EncryptedSharedPreferences` for key‑value storage and `EncryptedFile` for files. Both use the Android Keystore system, which stores encryption keys securely. You create a `MasterKey` with `KeyGenParameterSpec` to define key usage (e.g., `KeyProperties.PURPOSE_ENCRYPT | KeyProperties.PURPOSE_DECRYPT`). The encryption is transparent: you read and write as usual, but the data is encrypted on disk. Always avoid hardcoding secrets; use runtime‑generated keys. Note that obfuscation (ProGuard) is not security – encryption is. After this subtopic, you'll be able to protect sensitive app data from unauthorized access even on rooted devices.",
                            "whatToSearch": "Android Jetpack Security encryption",
                            "resources": [{ "title": "Encryption", "url": "https://www.geeksforgeeks.org/data-encryption-and-decryption-in-android/", "type": "article" }]
                        },
                        {
                            "title": "Using Biometric Authentication",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Biometric User Verification"],
                            "description": "Biometric authentication (fingerprint, face) provides a convenient and secure way to verify the user's identity. `BiometricPrompt` is the recommended API, handling different Android versions. Before showing the prompt, check `BiometricManager.canAuthenticate()` to see if hardware is present and enrolled. You can optionally integrate with `CryptoObject` to perform encryption/decryption bound to the authentication – this ensures that sensitive operations (like accessing a key) only happen after successful authentication. The prompt includes a fallback to device credentials (PIN/pattern/password) for users without biometrics. Handle authentication callbacks to unlock features or confirm transactions. After this subtopic, you'll be able to add a strong, modern authentication layer to your app that works across devices.",
                            "whatToSearch": "Android BiometricPrompt authentication",
                            "resources": [{ "title": "Biometrics", "url": "https://developer.android.com/training/sign-in/biometric-auth", "type": "documentation" }]
                        }
                    ]
                },
                {
                    "title": "Publishing to Google Play",
                    "goals": ["mobile-dev"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Learn Publishing to Google Play", "Practice Publishing to Google Play", "Apply Publishing to Google Play"],
                    "whatToSearch": "Android publish Play Store AAB signed",
                    "preparationIntro": {
                        "intro": "Create release build with signing config. Upload AAB to Play Console. Prepare store listing, screenshots, privacy policy. Submit for review.",
                        "points": ["Sign with upload key.", "AAB preferred over APK.", "versionCode and versionName for updates."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create a signed release AAB",
                            "description": "In Android Studio, go to Build → Generate Signed Bundle / APK. Choose Android App Bundle (AAB). Create a new keystore or use an existing one. Fill in the key alias, password, and validity. Set the `versionCode` (integer) and `versionName` in the `build.gradle` (e.g., `versionCode 1`, `versionName \"1.0\"`). For subsequent releases, you must increment `versionCode`. Build the AAB. Locate it in `app/release/`. Open the AAB with `Analyze APK` to inspect contents. This step ensures you have a correctly signed, optimized artifact ready for distribution. After this, you'll be able to generate production‑ready builds.",
                            "whatToSearch": "Android signed AAB release build",
                            "resources": [{ "title": "Publishing", "url": "https://developer.android.com/studio/publish" }]
                        },
                        {
                            "title": "Upload and configure the app in Google Play Console",
                            "description": "Create a Google Play Developer account (one‑time fee). Go to Play Console and click 'Create app'. Fill in the app name, language, and select 'App or game' and 'Free or paid'. Upload your AAB to an internal or closed testing track first – this allows you to test with a limited audience. Fill out the store listing: short/long description, screenshots (phone, 7‑inch, 10‑inch), high‑res icon, feature graphic. Set content rating by completing the questionnaire. Provide a privacy policy URL (even a simple one hosted on GitHub Pages). Then, upload the AAB to Production and submit for review. This hands‑on process demystifies the publishing pipeline. After this, you'll have published your first app (or prepared for it).",
                            "whatToSearch": "Google Play Console upload app",
                            "resources": [{ "title": "Play Console", "url": "https://developer.android.com/distribute/console" }]
                        }
                    ],
                    "resources": [{ "title": "Publishing", "url": "https://developer.android.com/studio/publish", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Creating Release Builds",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Signing and Building for Production"],
                            "description": "Release builds are optimized and signed with your private key. Configure signing in your `build.gradle` using a `signingConfigs` block referencing your keystore. Set `minifyEnabled true` and `shrinkResources true` to reduce size. For distribution, generate an Android App Bundle (AAB) – Google Play uses it to generate optimized APKs for each device. Always increment `versionCode` for each new release; `versionName` is for user‑visible version. Test the release build thoroughly on different devices before uploading. Use the `Build → Analyze APK` tool to verify that obfuscation and shrinking work correctly. After this subtopic, you'll be able to produce signed, release‑ready artifacts safely.",
                            "whatToSearch": "Android release build signing",
                            "resources": [{ "title": "Release Build", "url": "https://www.geeksforgeeks.org/how-to-generate-apk-and-signed-apk-in-android-studio/", "type": "article" }]
                        },
                        {
                            "title": "Setting up Play Console",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Play Store Listing and Configuration"],
                            "description": "Play Console is where you manage your app's distribution. After creating your app, you fill out store listing details: title, description, screenshots (at least two phone screenshots), feature graphic, icon. Provide a content rating (questionnaire about violence, sexual content, etc.). Set up pricing and distribution countries. Configure app signing: you can let Google manage your app signing key (recommended) or upload your own. Add a privacy policy URL – even a simple page explaining data collection. For testing, use internal or closed tracks before releasing to production. After this subtopic, you'll be confident navigating the Play Console and preparing your app for public launch.",
                            "whatToSearch": "Play Console app listing setup",
                            "resources": [{ "title": "Play Console", "url": "https://developer.android.com/distribute/console", "type": "documentation" }]
                        },
                        {
                            "title": "Managing App Updates",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Versioning and Rollouts"],
                            "description": "Each update requires a new `versionCode` and may include a new `versionName`. Upload the new AAB to the same app in Play Console. Use release tracks: Internal testing (max 100 testers), Closed testing (limited by email), Open testing (anyone can opt‑in), and Production. You can do a staged rollout (e.g., 10% of users) to catch issues early. Monitor ratings and crash reports via Android Vitals. For in‑app updates, use the Play Core library to prompt users to update from within your app. This improves adoption of new versions. After this subtopic, you'll be able to manage the entire lifecycle of your app on Google Play, from initial release to incremental updates.",
                            "whatToSearch": "Android Play Store update version",
                            "resources": [{ "title": "Updates", "url": "https://www.geeksforgeeks.org/how-to-update-an-android-app-in-google-play-store/", "type": "article" }]
                        },
                        {
                            "title": "In-App Updates (App Update API)",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["In‑App Update Flow"],
                            "description": "The In‑App Updates API encourages users to update to the latest version without leaving your app. Use `AppUpdateManager` to check for updates. You can choose a flexible flow (user can continue using the app while the update downloads in the background) or an immediate flow (full‑screen blocking). After requesting the update with `startUpdateFlowForResult`, you handle the result in `onActivityResult`. For immediate updates, the app restarts after the update. This API works on devices running Android 5.0+ and is a key tool to keep users on the latest, most secure version. After this subtopic, you'll be able to implement a seamless update experience, reducing the number of users running outdated versions.",
                            "whatToSearch": "Android In-App Updates App Update API",
                            "resources": [{ "title": "In-App Updates", "url": "https://developer.android.com/guide/playcore/in-app-updates", "type": "documentation" }]
                        }
                    ]
                },
                {
                    "title": "Following Best Practices",
                    "goals": ["mobile-dev"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Learn Following Best Practices", "Practice Following Best Practices", "Apply Following Best Practices"],
                    "whatToSearch": "Android clean architecture modularization",
                    "preparationIntro": {
                        "intro": "Follow Android architecture guide: UI layer, domain layer, data layer. Use modules for large apps. Apply Kotlin style guide.",
                        "points": ["Clean Architecture: UI, Domain, Data.", "Single source of truth (Repository).", "Feature modules for scalability."]
                    },
                    "preparationSteps": [
                        {
                            "title": "Structure with Clean Architecture layers",
                            "description": "Start with a small project that has a Repository (data layer), UseCase (domain layer), and ViewModel (UI layer). For example, a simple weather app: `WeatherRepository` fetches data from API, `GetWeatherUseCase` calls the repository, and `WeatherViewModel` exposes the state. Ensure the domain layer depends only on Kotlin (no Android framework). Then, enforce the dependency rule: UI layer can depend on domain and data, domain depends only on itself, data layer implements domain interfaces. Create packages: `data`, `domain`, `presentation`. Write unit tests for each layer (e.g., test the UseCase with a mock repository). This hands‑on exercise will teach you the separation of concerns that makes large apps maintainable and testable. After this, you'll be able to structure any project following Clean Architecture.",
                            "whatToSearch": "Android Clean Architecture layers",
                            "resources": [{ "title": "Best Practices", "url": "https://developer.android.com/topic/architecture/recommendations" }]
                        },
                        {
                            "title": "Extract feature modules for scalability",
                            "description": "In a multi‑feature app, refactor the codebase into modules. Create a new module: File → New → Module → Android Library. Name it `:feature:home`. Move all home‑screen related files (activities, fragments, viewmodels, etc.) into this module. Create another module `:core:network` to share networking code. Ensure modules depend on each other via `implementation` in their `build.gradle`. You may also create `:core:common` for shared utilities. Use `implementation project(':core:network')` in your app module and feature modules. This modularization enables parallel builds, faster compilation, and better team collaboration. After this step, you'll understand how to modularize a real app for large teams.",
                            "whatToSearch": "Android modularization feature module",
                            "resources": [{ "title": "Modularization", "url": "https://developer.android.com/topic/modularization" }]
                        }
                    ],
                    "resources": [{ "title": "Best Practices", "url": "https://developer.android.com/topic/architecture/recommendations", "type": "documentation" }],
                    "subtopics": [
                        {
                            "title": "Writing Clean Code",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Maintainable and Readable Code"],
                            "description": "Clean code is the foundation of a sustainable Android project. Follow the Kotlin style guide: use `val` over `var`, prefer immutable data, and use meaningful names. Keep functions small and single‑purpose (ideally less than 15 lines). Avoid “God” classes – split large classes into smaller ones with clear responsibilities. Use dependency injection (Hilt) to decouple components. Write KDoc for public APIs. Use linters like `ktlint` and `detekt` to enforce consistency. Embrace unidirectional data flow: UI sends events to ViewModel, ViewModel updates state, UI observes state. This pattern makes the code easier to test and reason about. After this subtopic, you'll be able to produce code that is a joy to work with for you and your team.",
                            "whatToSearch": "Android Kotlin coding standards",
                            "resources": [{ "title": "Clean Code", "url": "https://www.geeksforgeeks.org/android-best-practices-for-developers/", "type": "article" }]
                        },
                        {
                            "title": "Implementing Clean Architecture",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Layered Architecture"],
                            "description": "Clean Architecture separates concerns into layers that depend inward. **Domain layer** contains use cases (interactors) and business entities – it's pure Kotlin/Java. **Data layer** implements repository interfaces defined in domain, using data sources (Room, Retrofit). **UI layer** contains ViewModels and Composables/Activities – it observes data from domain or data. The key rule: inner layers (domain) have no knowledge of outer layers (data, UI). This makes testing easy: you can test use cases with mock repositories, and ViewModels with fake use cases. Use dependency inversion: data layer depends on domain interfaces, not the other way. After this subtopic, you'll be able to design apps that are modular, testable, and resilient to change.",
                            "whatToSearch": "Android Clean Architecture use cases",
                            "resources": [{ "title": "Clean Architecture", "url": "https://developer.android.com/topic/architecture/domain-layer", "type": "documentation" }]
                        },
                        {
                            "title": "Modularizing Android Apps",
                            "goals": ["mobile-dev"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Feature‑Based Modularization"],
                            "description": "Modularization splits your app into independent modules, each with a clear responsibility. Common module types: feature modules (e.g., `:feature:login`, `:feature:feed`), core modules (`:core:network`, `:core:database`), and shared modules (`:core:common`). Modules communicate through well‑defined public APIs (interfaces). This allows parallel development, faster build times (Gradle only compiles changed modules), and easier testing. You can also apply dynamic feature modules for on‑demand downloads. Avoid circular dependencies; use dependency injection to share implementations. After this subtopic, you'll be able to transform a monolithic app into a scalable, maintainable multi‑module project.",
                            "whatToSearch": "Android feature module structure",
                            "resources": [{ "title": "Modularization", "url": "https://developer.android.com/topic/modularization", "type": "documentation" }]
                        }
                    ]
                }
            ]
        }
    ]
};

