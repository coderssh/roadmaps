import { Roadmap } from '@/types/roadmap';

export const salesforceRoadmap: Roadmap = {
    slug: 'salesforce',
    title: 'Salesforce Developer Roadmap',
    description: 'A structured path from CRM fundamentals to Apex, LWC, integrations, and Salesforce certifications—built for aspiring Salesforce developers and platform specialists.',
    type: 'career',
    introduction: {
        whatIs: 'Salesforce is the world’s leading cloud-based CRM platform. Developers and administrators build scalable sales, service, and industry solutions using its multi-tenant architecture, declarative tools, Apex, Lightning Web Components, and powerful APIs.',
        whyNeeded: 'Organizations need Salesforce professionals who can customize orgs, automate processes, integrate systems, and deliver reliable releases while maintaining security, compliance, and governance.',
        technologies: [
            'Lightning Experience',
            'Apex & SOQL',
            'Lightning Web Components',
            'Flows & Automation',
            'Salesforce APIs',
            'Salesforce DX / SFDX',
        ],
        introStatement: 'Follow this roadmap from platform basics through declarative customization, Apex, LWC, integrations, deployment, and certifications—aligned with how real Salesforce teams ship.',
        questionTitle: 'Salesforce Development',
    },
    seo: {
        title: 'Salesforce Developer Roadmap – Platform, Apex & LWC | Coders.sh',
        description: 'A practical Salesforce Developer roadmap covering platform basics, Apex, SOQL, Lightning Web Components, integrations, and real-world projects.',
        keywords: [
            'Salesforce developer roadmap',
            'how to become a Salesforce developer',
            'Salesforce certification path',
            'Salesforce Platform Developer I',
            'Salesforce PD1',
            'Platform App Builder',
            'Salesforce admin vs developer',
            'Apex SOQL tutorial',
            'Salesforce Apex tutorial',
            'Lightning Web Components',
            'Salesforce LWC tutorial',
            'Lightning Flow',
            'Salesforce Flow automation',
            'Salesforce integration',
            'Salesforce REST API',
            'Salesforce DX SFDX',
            'SFDX Salesforce CLI',
            'Salesforce Trailhead',
            'Salesforce sandbox',
            'Salesforce governor limits',
        ],
        timeRequired: 'P14W',
        educationalLevel: 'Beginner to Advanced',
        dateModified: '2026-04-01',
        coursePrerequisites: [{ name: 'JavaScript', roadmapSlug: 'javascript' }],
        faqs: [
            {
                question: 'What does a Salesforce developer do?',
                answer: 'Salesforce Developers design, build, and maintain applications on the Salesforce platform to support business processes across sales, service, marketing, and industry-specific use cases. Their role blends declarative configuration and programmatic development. On the declarative side, they work with Flows, validation rules, security models, and data relationships. On the programmatic side, they write Apex and SOQL for custom business logic, triggers, and data access, and build modern user interfaces using Lightning Web Components. Salesforce Developers also integrate external systems using REST and SOAP APIs, handle authentication and data sync, and participate in release management using sandboxes, scratch orgs, and deployment pipelines. In real-world roles, developers must understand governance, performance limits, security, scalability, and long-term maintainability—not just how to write code.'
            },
            {
                question: 'How long does it take to learn Salesforce development with this roadmap?',
                answer: 'This Salesforce roadmap is organized into fourteen structured sections, starting with CRM fundamentals and Salesforce platform basics, then progressing through data modeling, security, automation, Apex, SOQL, Lightning Web Components, integrations, testing, deployments, and certifications. Most learners complete the roadmap in several months of consistent study combined with hands-on practice. The exact duration depends on your background—developers with prior programming experience may progress faster, while beginners benefit from spending more time on fundamentals. The roadmap is intentionally flexible, allowing you to pause, revisit topics, and build real projects in a Developer org or Trailhead playground as you learn.'
            },
            {
                question: 'Do I need coding experience to become a Salesforce developer?',
                answer: 'You do not need prior coding experience to begin learning Salesforce. The platform offers many declarative tools that allow you to build functionality without writing code. However, for Salesforce Developer roles, coding skills are essential. You will need to understand Apex for backend logic, SOQL for querying data, and Lightning Web Components for building custom user interfaces. This roadmap introduces coding concepts gradually, starting with basic logic and data access before moving into advanced development topics. Familiarity with programming fundamentals—such as variables, loops, conditionals, and functions—will make learning easier, but these concepts can also be learned alongside Salesforce development.'
            },
            {
                question: 'Which Salesforce certifications should I get first (Administrator, App Builder, PD1)?',
                answer: 'Salesforce certifications are widely recognized and help validate your skills to employers. A common and practical progression starts with Salesforce Administrator, followed by Platform App Builder, then Platform Developer I and Platform Developer II. As you gain experience, you can pursue specialized certifications such as Integration Architecture Designer, Data Architecture Designer, or work toward full Salesforce Architect credentials. This roadmap includes a dedicated certifications section that explains the recommended order and how each certification maps to real-world responsibilities. Certifications are most valuable when paired with hands-on experience and real projects, rather than being treated as a standalone goal.'
            },
            {
                question: 'What tools do Salesforce developers use every day?',
                answer: 'Salesforce Developers use a mix of Salesforce-native tools and external development tools. Daily work typically includes Salesforce Setup, Developer Console, VS Code with Salesforce extensions, sandboxes, and scratch orgs. Developers write Apex and Lightning Web Components, run and debug unit tests, analyze logs, and deploy changes using change sets or CI/CD pipelines. Many teams also use Git for version control and API testing tools for integrations. Understanding how these tools fit together is essential for working efficiently in professional Salesforce development teams.'
            },
            {
                question: 'What projects should I put in a Salesforce developer portfolio?',
                answer: 'Strong Salesforce Developer projects focus on realistic business workflows rather than isolated technical features. Examples include building a custom object model with role-based security, automating approval and assignment processes using Flows and Apex, creating Lightning Web Component dashboards, integrating Salesforce with an external REST API, or implementing a complete lead-to-opportunity-to-order workflow. Good projects demonstrate clean data modeling, thoughtful automation, secure design, proper error handling, and test coverage. The goal is to show that you can design and deliver maintainable, production-ready Salesforce solutions.'
            },
            {
                question: 'Is Salesforce development a good long-term career?',
                answer: 'Yes, Salesforce development is a strong long-term career path. Salesforce is widely adopted across industries, and demand remains high for professionals who understand both business processes and technical implementation. Salesforce Developers often grow into roles such as Senior Developer, Technical Lead, Solution Architect, or Platform Architect. The ecosystem also offers flexibility, with opportunities in consulting firms, product companies, startups, and independent contracting. Many Salesforce skills—such as automation, integrations, and cloud architecture—are transferable and remain valuable even as technology evolves.'
            },
            {
                question: 'Can a Salesforce admin become a developer?',
                answer: 'Absolutely. Many successful Salesforce Developers start their careers as Salesforce Administrators. Admins already understand core concepts like data models, security, automation, and business requirements, which gives them a strong foundation. By learning Apex, SOQL, and Lightning Web Components, admins can transition into hybrid admin-developer roles or full developer positions. This roadmap is specifically designed to support that transition by building on admin knowledge and gradually introducing programming concepts.'
            },
            {
                question: 'Is Salesforce development a good choice for beginners?',
                answer: 'Yes, Salesforce development can be suitable for beginners, especially because the platform allows you to start with declarative tools before moving into code. Beginners can first learn CRM concepts, data modeling, and automation, then gradually pick up Apex and Lightning Web Components. This roadmap is structured to reduce overwhelm by introducing concepts step by step, making it accessible even if you are new to software development.'
            },
            {
                question: 'Why do Salesforce governor limits and security matter for developers?',
                answer: 'Governor limits and security are critical in Salesforce development because the platform uses a multi-tenant architecture. Developers must design solutions that stay within execution limits for queries, CPU time, and memory usage. Security is equally important—developers need to understand profiles, permission sets, sharing rules, and field-level security. Ignoring limits or security can lead to broken features or production issues. This roadmap emphasizes these concepts early so you build scalable and compliant solutions.'
            },
            {
                question: 'Do Salesforce developers use CI/CD and DevOps?',
                answer: 'Yes. Modern Salesforce development increasingly involves CI/CD and DevOps practices. Developers use source control, automated testing, and deployment pipelines to move changes safely between environments. Understanding sandboxes, scratch orgs, and deployment strategies is essential for working in team-based environments. This roadmap introduces these concepts so you are prepared for real-world Salesforce development workflows.'
            },
        ]
    },
    sections: [
        {
            section: 1,
            title: 'Salesforce Fundamentals & Platform Basics',
            description:
                'Understand the Salesforce CRM model, multi-tenant platform, navigation, data model basics, security layers, and the AppExchange ecosystem.',
            topics: [
                {
                    title: 'Introduction to Salesforce CRM and Cloud Platform',
                    description:
                        'Learn what Salesforce offers beyond CRM: Sales Cloud, Service Cloud, and Platform-as-a-Service capabilities for building custom apps on a shared infrastructure.',
                    preparationIntro: {
                        intro: 'Salesforce delivers CRM and custom business apps as cloud services; everything runs in logical partitions called orgs.',
                        points: [
                            'CRM: manage leads, opportunities, accounts, and cases in one system.',
                            'Platform: build custom objects, automation, and UIs without always writing code.',
                            'Cloud delivery: upgrades roll out on a predictable schedule—design for metadata-driven change.',
                        ],
                    },
                    preparationSteps: [
                        {
                            title: 'Complete Salesforce Basics trail on Trailhead',
                            description: 'Create a free Trailhead account at trailhead.salesforce.com if you do not have one. Search for the Salesforce Basics trail and start it. Go through each unit one by one. Read all explanations and watch every short video. Complete every hands-on challenge inside your Developer Edition org. Pay attention to how leads become opportunities and how accounts connect to contacts. Note the difference between using standard objects and creating your own. After you finish all units and earn the badge, log into your org and look at the App Launcher. Open an Account record and explore its related lists. Write down three things you learned about how Salesforce organizes customer data. This step gives you the basic knowledge you need before you start configuring anything. You will finish able to describe what Salesforce CRM does and how the platform supports custom work.'
                        },
                        {
                            title: 'Create sample records for core CRM objects',
                            description: 'Log into your Developer org. Go to the Accounts tab and create two new Account records with different industries. Create three Contact records and link each to one of the Accounts. Create one Opportunity linked to an Account and add a stage and amount. Convert one Lead into an Account, Contact, and Opportunity. Open each record and check the related lists to see the connections. Take screenshots of the relationships you see. This exercise shows you how the main CRM pieces fit together in practice. You will end up with a small set of connected records you can use for later testing.'
                        },
                        {
                            title: 'Review Salesforce product clouds and licensing options',
                            description: 'In your Developer org go to Setup and explore Company Information to see the current edition. Read the official comparison of Sales Cloud, Service Cloud, and Marketing Cloud features. Note which features require additional licenses. Create a short list of when you would choose each cloud for a business need. This step helps you understand the different clouds and licensing. You will finish able to recommend the right cloud combination for common business scenarios.'
                        }
                    ],
                    whatToSearch: 'Salesforce CRM overview what is Salesforce platform',
                    resources: [],
                    subtopics: [
                        {
                            title: 'CRM concepts',
                            description: 'Salesforce CRM uses standard objects to track common business activities. Leads store information about potential customers. Contacts hold details about individual people. Accounts represent companies. Opportunities track sales deals with stages, amounts, and close dates. Cases manage customer support tickets from creation to closure. These objects include built-in fields and automatic relationships. This structure matters because you can start building processes immediately instead of designing tables from scratch. Companies adopt it because the objects already match how most sales and service teams work. You avoid creating duplicate data and get useful reports without extra effort. Do not create a custom object when a standard one already exists for the same purpose. This causes confusion and makes reporting harder. Instead, use record types on standard objects to handle different business needs. Always check related lists after you create records to confirm connections work as expected. After you study this subtopic you will map real business processes to the correct standard objects and explain the relationships to other team members.',
                            whatToSearch: 'Salesforce CRM objects leads contacts accounts opportunities cases',
                            resources: [],
                            tags: [
                                'Understanding Core CRM Objects',
                                'Mapping Business Processes to Standard Objects',
                                'Lead Conversion Workflow'
                            ]
                        },
                        {
                            title: 'Cloud delivery model',
                            description: 'Salesforce runs as a multi-tenant SaaS platform. Many companies share the same servers and database but stay separated in their own orgs. New features arrive three times a year on fixed release dates. Your org receives updates automatically. This model matters because you do not manage servers or apply patches yourself. You focus only on your business logic. However, you must write code and automation that respects shared limits so one org does not slow down others. Never ignore governor limits when you build automation. Test every process with at least 200 records. Subscribe to release notes and review them before each major release. Plan time to validate your existing configuration after upgrades. After you finish this subtopic you will describe how multi-tenancy affects development and prepare your org for scheduled platform releases without unexpected problems.',
                            whatToSearch: 'Salesforce multi-tenant architecture SaaS delivery model',
                            resources: [],
                            tags: [
                                'Explaining Multi-Tenant Architecture',
                                'Preparing for Salesforce Releases',
                                'Understanding Governor Limits Impact'
                            ]
                        },
                        {
                            title: 'Product clouds',
                            description: 'Salesforce offers different product clouds on the same platform. Sales Cloud handles leads, opportunities, and forecasting. Service Cloud manages cases, knowledge articles, and support queues. Marketing Cloud supports campaigns, journeys, and email sends. Industry Clouds add features for specific sectors. You need to know these clouds because you can start with one and add others later. All clouds use the same security, reporting, and development tools. This reduces training time when you expand. Do not buy every cloud at the beginning. Start with the one that solves your biggest current problem. Always check which features require extra licenses before you promise them to users. Review the edition comparison chart when you plan purchases. After you study this subtopic you will choose the right product cloud for a business need and explain licensing differences to stakeholders.',
                            whatToSearch: 'Salesforce Sales Cloud vs Service Cloud vs Marketing Cloud',
                            resources: [],
                            tags: [
                                'Differentiating Salesforce Product Clouds',
                                'Choosing the Right Cloud for Business Needs',
                                'Understanding Licensing Across Clouds'
                            ]
                        }
                    ]
                },
                {
                    title: 'Salesforce Ecosystem (Org, Editions, Licenses, Multi-tenant Architecture)',
                    description:
                        'Learn how orgs are provisioned, how editions and licenses gate features, and how multi-tenancy affects limits and design.',
                    preparationIntro: {
                        intro: 'An org is your isolated Salesforce instance; edition and user licenses determine which features you can turn on.',
                        points: [
                            'Editions (e.g. Professional, Enterprise) bundle different capabilities and limits.',
                            'Feature licenses and permission set licenses unlock specific add-ons.',
                            'Governor limits protect shared infrastructure—always design with limits in mind.',
                        ],
                    },
                    preparationSteps: [
                        {
                            title: 'Create Developer Edition org and compare editions',
                            description: 'Sign up for a free Developer Edition org at developer.salesforce.com. Log in and go to Setup > Company Information to see the current edition. Create a second user with a different profile. Go to Object Manager and note which automation tools are available. Read the official editions comparison document and list three differences in API calls, storage, and features between Professional and Enterprise editions. Try to enable a feature that requires a higher edition and note the message you receive. This step shows you exactly what your org can do and what changes when you upgrade. You will finish able to explain edition differences to your team and check license needs before you build new functionality.'
                        },
                        {
                            title: 'Assign licenses and permission sets to test users',
                            description: 'Create two test users in your org. Assign different user licenses to each. Create a permission set that gives extra object access and assign it to one user only. Log in as each test user and confirm what they can see and do. Check Setup > Users to verify the license assignments. This exercise teaches you how licenses control access and how permission sets add capabilities without changing the base profile. You will end with working test users you can use for security testing later.'
                        },
                        {
                            title: 'Explore sandbox types and refresh a sandbox',
                            description: 'In Setup go to Sandboxes and create or refresh a Developer sandbox. Note the differences between Developer, Partial Copy, and Full Copy sandboxes. Log into the sandbox and confirm data and configuration. This step helps you understand when to use each sandbox type. You will finish knowing how to use sandboxes safely for development and testing.'
                        }
                    ],
                    whatToSearch: 'Salesforce org editions licenses multi-tenant architecture',
                    resources: [],
                    subtopics: [
                        {
                            title: 'Orgs and environments',
                            description: 'An org is your private Salesforce instance that holds your data and configuration. Production orgs contain live business data. Developer sandboxes are for coding. Partial Copy sandboxes include some real data for testing. Full Copy sandboxes duplicate the entire production org. You use different environments so you can build and test safely before you touch live data. This prevents mistakes from affecting real users. Do not develop or test in production. Refresh sandboxes regularly so they stay current. Use scratch orgs when you work with version control in a team. After you study this subtopic you will pick the correct environment for each task and explain why the choice matters to project timelines.',
                            whatToSearch: 'Salesforce sandbox types developer partial full copy',
                            resources: [],
                            tags: [
                                'Working with Different Salesforce Orgs',
                                'Choosing the Right Sandbox Type',
                                'Safe Development Practices'
                            ]
                        },
                        {
                            title: 'Licensing',
                            description: 'User licenses decide which apps and objects a person can access. Permission set licenses add extra features on top of the user license. Feature licenses turn on specific tools such as API access. Correct licensing controls cost and access. You give people only what they need to do their job. Do not clone profiles for small differences. Use permission sets instead. Review license usage monthly to control costs. After you finish this subtopic you will assign licenses correctly and use permission sets to give targeted access without creating many profiles.',
                            whatToSearch: 'Salesforce user license types permission set licenses',
                            resources: [],
                            tags: [
                                'Managing Salesforce User Licenses',
                                'Using Permission Sets Effectively',
                                'Optimizing License Costs'
                            ]
                        },
                        {
                            title: 'Multi-tenant implications',
                            description: 'Many companies share the same Salesforce servers. Governor limits control CPU time, SOQL queries, and DML statements per transaction to keep the platform stable for everyone. You must respect these limits so your code works when many records are processed at once. This keeps performance consistent. Never write code that runs one record at a time in production. Always bulkify operations. Check limit usage in debug logs after you test. After you study this subtopic you will write code and automation that stays under governor limits even with growing data volumes.',
                            whatToSearch: 'Salesforce governor limits multi-tenant best practices',
                            resources: [],
                            tags: [
                                'Respecting Governor Limits',
                                'Bulkification Techniques',
                                'Designing for Multi-Tenant Platform'
                            ]
                        }
                    ]
                },
                {
                    title: 'Navigation and User Interface (Lightning Experience)',
                    description:
                        'Navigate Lightning Experience, App Launcher, list views, record pages, and the setup area where admins and developers configure the org.',
                    preparationIntro: {
                        intro: 'Lightning Experience is the modern UI; Setup is where metadata and configuration live.',
                        points: [
                            'Use App Launcher to switch between apps and open utilities.',
                            'Record pages combine standard and custom components; Lightning App Builder customizes layout.',
                            'Setup search finds metadata objects, fields, and automation quickly.',
                        ],
                    },
                    preparationSteps: [
                        {
                            title: 'Tour Lightning Experience and Setup in Developer org',
                            description: 'Log into your Developer org. Click the App Launcher and open Sales and Service apps. Switch between them and note changes in the navigation bar. Open an Account record and examine the highlights panel, related lists, and activity section. Use global search to find a record. Click the gear icon and go to Setup. Use Quick Find to locate Object Manager. Create a new list view with filters. This tour helps you move around the interface quickly. You will finish comfortable navigating both user pages and configuration areas.'
                        },
                        {
                            title: 'Customize navigation bar and list views',
                            description: 'In Lightning Experience edit the navigation bar for the Sales app by adding or removing tabs. Create a new list view on the Account object with specific filters. Test how the changes affect usability. This step teaches you how to personalize the user interface for better productivity. You will finish with a cleaner navigation experience.'
                        }
                    ],
                    whatToSearch: 'Lightning Experience navigation Salesforce',
                    resources: [],
                    subtopics: [
                        {
                            title: 'Apps and tabs',
                            description: 'Apps group tabs for specific roles. The navigation bar shows only relevant tabs for that app. Console apps let service users open multiple records at once. Good apps reduce clutter and help users find what they need faster. You create apps to match team responsibilities. Do not add every tab to one app. Let users personalize their navigation when possible. Test the app with real users before you make it available to everyone. After you study this subtopic you will create apps and tabs that improve daily productivity for different teams.',
                            whatToSearch: 'Salesforce Lightning app tabs customization',
                            resources: [],
                            tags: [
                                'Creating and Customizing Apps',
                                'Optimizing Navigation Bars',
                                'Role-Based App Design'
                            ]
                        },
                        {
                            title: 'Setup vs runtime',
                            description: 'Runtime pages are what users see when they work with records and reports. Setup pages let you configure objects, fields, and automation. You reach Setup with the gear icon. You need to know the difference so you help users correctly and make changes in the right place. Do not try to edit metadata from a record page. Learn the different headers so you know where you are. Bookmark common Setup pages you use often. After you study this subtopic you will switch between helping users and configuring the system without confusion.',
                            whatToSearch: 'Salesforce setup menu Lightning Experience',
                            resources: [],
                            tags: [
                                'Navigating Salesforce Setup',
                                'Distinguishing Configuration from Usage',
                                'Efficient Use of Quick Find'
                            ]
                        }
                    ]
                },
                {
                    title: 'Standard and Custom Objects, Fields, and Relationships',
                    description:
                        'Model data with standard and custom objects, field types, and relationships that shape how records link and behave.',
                    preparationIntro: {
                        intro: 'The data model is the backbone of every Salesforce app: objects are tables, fields are columns, relationships define joins.',
                        points: [
                            'Standard objects (Account, Contact, Opportunity) ship with the platform.',
                            'Custom objects store domain-specific entities with their own tab and security.',
                            'Lookup vs master-detail control deletion behavior and roll-up options.',
                        ],
                    },
                    preparationSteps: [
                        {
                            title: 'Create custom object with lookup and master-detail relationships',
                            description: 'In Object Manager create a custom object called Project. Add text, date, and picklist fields. Create a lookup field to Account. Create another custom object called Task with a master-detail relationship to Project. Add sample records for Account, Project, and Task. Delete the Project record and check what happens to Tasks. Open Schema Builder to view the model. This exercise gives you a working data model you can reference later. You will understand how relationships control deletion and reporting.'
                        },
                        {
                            title: 'Add different field types and test them',
                            description: 'On the Project object add fields of type Text, Number, Date, Picklist, and Formula. Test how each field behaves when creating and editing records. This step helps you choose the right field type for different data. You will finish knowing when to use each field type.'
                        }
                    ],
                    whatToSearch: 'Salesforce custom objects fields relationships',
                    resources: [],
                    subtopics: [
                        {
                            title: 'Field types',
                            description: 'Field types include Text, Number, Date, Picklist, Formula, and Roll-Up Summary. Each type controls storage, display, and usage in reports and automation. You choose field types to keep data clean and useful for reporting. Do not store numbers or dates in Text fields. This breaks sorting and calculations. Use Roll-Up Summary fields on master objects instead of manual counting. Test formula fields with different record values. After you study this subtopic you will select correct field types and build basic formulas and roll-ups.',
                            whatToSearch: 'Salesforce field types formula roll-up',
                            resources: [],
                            tags: [
                                'Choosing Correct Field Types',
                                'Creating Formula Fields',
                                'Using Roll-Up Summary Fields'
                            ]
                        },
                        {
                            title: 'Relationship types',
                            description: 'Lookup relationships are loose links. Master-detail relationships make the child dependent on the parent and allow roll-up summaries. Child objects can have up to two master-detail parents. You pick the relationship type based on ownership and reporting needs. Master-detail enforces parent-child deletion. Do not use master-detail if the child record must exist independently. Use junction objects for many-to-many links. Always test deletion behavior before you go live. After you study this subtopic you will choose relationship types that support both data integrity and flexible reporting.',
                            whatToSearch: 'Salesforce lookup vs master detail',
                            resources: [],
                            tags: [
                                'Selecting Relationship Types',
                                'Modeling One-to-Many and Many-to-Many',
                                'Understanding Roll-up and Sharing Implications'
                            ]
                        }
                    ]
                },
                {
                    title: 'Data Management (Import/Export, Data Loader, Data Quality)',
                    description:
                        'Import and export data safely, use Data Loader for bulk operations, and apply data-quality habits for deduplication and validation.',
                    preparationIntro: {
                        intro: 'Bulk data operations are common in migrations and integrations; always plan external IDs and validation.',
                        points: [
                            'Data Loader supports insert, update, upsert, and delete with CSV mapping.',
                            'External IDs enable idempotent upserts from external systems.',
                            'Duplicate rules and validation rules protect data quality at entry.',
                        ],
                    },
                    preparationSteps: [
                        {
                            title: 'Run upsert with Data Loader using external ID',
                            description: 'Download Data Loader from Setup. Create an External ID field on a custom object. Prepare a CSV file with new and existing records. Use the Upsert operation and map the External ID column. Run the job and check success and error logs in Salesforce. Verify records were updated or inserted correctly. This step teaches you safe bulk data handling. You will finish able to import and update data without creating duplicates.'
                        },
                        {
                            title: 'Set up duplicate rules and validation rules',
                            description: 'Create a duplicate rule on the Account object based on name and city. Create a validation rule that requires Amount to be greater than zero on Opportunities. Test both with sample records. This step shows you how to protect data quality at entry. You will finish with rules that reduce dirty data.'
                        }
                    ],
                    whatToSearch: 'Salesforce Data Loader import export',
                    resources: [],
                    subtopics: [
                        {
                            title: 'Import wizards vs Data Loader',
                            description: 'Import wizards work for small one-time loads through the browser. Data Loader handles large volumes, complex mappings, and repeated jobs using CSV files. Use wizards for quick imports under 50,000 records. Use Data Loader for bulk work and better error reporting. Schedule large imports outside business hours. Always test in a sandbox first. Include External ID fields for safe upserts. After you study this subtopic you will choose the right import tool and run bulk operations without errors.',
                            whatToSearch: 'Salesforce import wizard vs data loader',
                            resources: [],
                            tags: [
                                'Choosing Import Tools',
                                'Executing Bulk Data Operations',
                                'Handling Data Migration Safely'
                            ]
                        },
                        {
                            title: 'Data quality',
                            description: 'Duplicate rules and validation rules stop bad data at entry. Matching rules find potential duplicates. Duplicate jobs let you merge records. Clean data gives accurate reports and reduces user complaints. Do not disable duplicate rules for long periods. Run duplicate jobs every month. Combine validation and duplicate rules for best results. After you study this subtopic you will set up rules that keep data clean as the org grows.',
                            whatToSearch: 'Salesforce duplicate management matching rules',
                            resources: [],
                            tags: [
                                'Implementing Duplicate Management',
                                'Creating Validation Rules',
                                'Maintaining High Data Quality'
                            ]
                        }
                    ]
                },
                {
                    title: 'Security Model (Profiles, Permission Sets, Sharing Rules, OWD)',
                    description:
                        'Understand org-wide defaults, role hierarchy, sharing rules, profiles, and permission sets to enforce least privilege.',
                    preparationIntro: {
                        intro: 'Salesforce security is layered: OWD sets baseline, roles and sharing open access, CRUD/FLS refine object and field access.',
                        points: [
                            'Profiles grant baseline app and object permissions; permission sets add entitlements without cloning profiles.',
                            'OWD (organization-wide defaults) is the most restrictive starting point for object visibility.',
                            'Sharing rules are exception mechanisms when OWD + role hierarchy are not enough.',
                        ],
                    },
                    preparationSteps: [
                        {
                            title: 'Test record visibility with different users and profiles',
                            description: 'Set Account OWD to Private. Create a role hierarchy. Create test users under different roles. Create sharing rules. Log in as each test user and check record visibility. Use the Sharing button on records to see why access exists. Assign a permission set and test again. This exercise shows how security layers work together. You will finish able to debug visibility problems quickly.'
                        },
                        {
                            title: 'Configure profiles and permission sets',
                            description: 'Create a new profile based on Minimum Access. Create a permission set that adds object access. Assign both to test users and verify differences in what they can see and do. This step teaches you the difference between profiles and permission sets. You will finish able to apply least privilege security.'
                        }
                    ],
                    whatToSearch: 'Salesforce security model OWD profiles permission sets',
                    resources: [],
                    subtopics: [
                        {
                            title: 'CRUD and FLS',
                            description: 'CRUD permissions control create, read, update, delete at object level. Field Level Security controls visibility and editability of individual fields. These settings protect sensitive data in both the UI and API. Set strict permissions on profiles. Use permission sets to open specific fields. Test both UI and API access. After you study this subtopic you will configure object and field security that follows least privilege.',
                            whatToSearch: 'Salesforce CRUD FLS enforcement',
                            resources: [],
                            tags: [
                                'Setting Object Permissions',
                                'Applying Field-Level Security',
                                'Enforcing Least Privilege'
                            ]
                        },
                        {
                            title: 'Permission sets vs profiles',
                            description: 'Profiles give baseline permissions. Permission sets add extra access. You can assign many permission sets to one user. Permission sets make changes easier when roles change. Keep profiles small. Do most permission work with permission sets. Review assignments regularly. After you study this subtopic you will build maintainable security using permission sets as the main tool.',
                            whatToSearch: 'Salesforce permission sets best practices',
                            resources: [],
                            tags: [
                                'Using Permission Sets Correctly',
                                'Avoiding Profile Sprawl',
                                'Scalable Security Design'
                            ]
                        }
                    ]
                },
                {
                    title: 'Salesforce AppExchange and Managed Packages',
                    description:
                        'Discover AppExchange apps, managed vs unmanaged packages, namespaces, and upgrade implications for your org.',
                    preparationIntro: {
                        intro: 'AppExchange distributes ISV solutions as packages; managed packages support upgrades and hidden intellectual property.',
                        points: [
                            'Managed packages are versioned; subscribers receive upgrades from the publisher.',
                            'Namespaces avoid metadata collisions when multiple packages coexist.',
                            'Evaluate security review and compatibility before installing in production.',
                        ],
                    },
                    preparationSteps: [
                        {
                            title: 'Review and install a free AppExchange package in sandbox',
                            description: 'Go to appexchange.salesforce.com. Find a free, well-rated app. Read the security review status, installed objects, and license details. Install it into a sandbox. Explore the new tabs and components. Check Installed Packages in Setup. Test basic functions with sample data. This step teaches you safe evaluation and installation. You will finish knowing how to add third-party solutions without risking production.'
                        }
                    ],
                    whatToSearch: 'Salesforce AppExchange managed package',
                    resources: [],
                    subtopics: [
                        {
                            title: 'Package types',
                            description: 'Unlocked packages suit internal development and sharing between orgs. Managed packages give version control and IP protection for vendors. Managed packages use namespaces to avoid name conflicts. You use unlocked packages for team modules. You use managed packages when you buy from AppExchange. Test every package in sandbox first. Review what it changes before production install. Never use unmanaged packages in production if upgrades matter. After you study this subtopic you will choose the right package type and install third-party solutions safely.',
                            whatToSearch: 'Salesforce unlocked vs managed package',
                            resources: [],
                            tags: [
                                'Understanding Package Types',
                                'Evaluating Third-Party Apps',
                                'Managing Installed Packages'
                            ]
                        }
                    ]
                }
            ]
        },
        {
            section: 2,
            title: 'Declarative Development (Admin-Level Customization)',
            description:
                'Configure Salesforce without code: validation, automation legacy paths, Flow, approvals, reporting, layouts, and metadata settings.',
            topics: [
                {
                    title: 'Point-and-Click Configuration',
                    description: 'Use Setup and declarative tools to build apps: custom fields, page layouts, apps, and tabs without Apex.',
                    preparationIntro: {
                        intro: 'Declarative tools let non-developers build functional applications quickly.',
                        points: [
                            'Lightning App Builder for custom record pages.',
                            'Dynamic Forms for conditional field display.',
                            'Path settings to guide users through processes.'
                        ]
                    },
                    preparationSteps: [
                        {
                            title: 'Customize a record page using Lightning App Builder and Dynamic Forms',
                            description: 'Log into your Developer Edition org. Go to Setup and search for Object Manager. Open the Opportunity object. Navigate to Lightning Record Pages and click New. Choose the App, Record Type, and Profile. In Lightning App Builder, drag components onto the page layout. Add Dynamic Forms to show or hide fields based on the Stage value. Add a Path component to guide users through sales stages. Save the page and activate it. Create a test Opportunity record and verify that fields appear or hide correctly according to the stage. Make small adjustments and test again. This hands-on work shows you how to build modern record pages without writing any code. You will finish this step with a customized Opportunity page that you can use as a template for other objects.'
                        },
                        {
                            title: 'Create a custom app and adjust navigation tabs',
                            description: 'In Setup go to Apps and create a new Lightning App. Add relevant tabs for your team. Edit the navigation bar to show only the most important items. Assign the app to a profile and test how it looks for users. This step teaches you how to organize the user interface for different roles. You will finish with a clean custom app that improves daily productivity.'
                        },
                        {
                            title: 'Add Path settings to guide users through a process',
                            description: 'Open Object Manager for Opportunity. Go to Path Settings and create a new path based on the Stage field. Add key fields and guidance for each stage. Assign it to the appropriate record types. Test the path while creating and updating records. This exercise shows how to guide users through business processes declaratively. You will finish with a working Path that helps users follow the correct steps.'
                        }
                    ],
                    whatToSearch: 'Salesforce Lightning App Builder Dynamic Forms tutorial',
                    resources: [
                        {
                            title: 'Lightning App Builder Trailhead',
                            url: 'https://trailhead.salesforce.com/content/learn/modules/lightning_app_builder',
                            type: 'course'
                        }
                    ],
                    subtopics: [
                        {
                            title: 'Lightning App Builder',
                            description: 'Lightning App Builder is a drag-and-drop tool that lets you customize record pages, home pages, and app pages without writing code. You can add standard components, custom components, and Dynamic Forms. This tool matters because it allows admins and developers to create modern, tailored user interfaces quickly. Changes can be deployed without a full release cycle. Do not overload pages with too many components because it makes them slow and confusing for users. Always test the layout with the actual users who will work with it. Start with the default layout and add only what is truly needed. After you study this subtopic you will build and customize record pages using Lightning App Builder to improve user experience.',
                            whatToSearch: 'Salesforce Lightning App Builder best practices',
                            resources: [],
                            tags: [
                                'Customizing Record Pages',
                                'Using Lightning App Builder',
                                'Creating Modern UIs Declaratively'
                            ]
                        },
                        {
                            title: 'Dynamic Forms',
                            description: 'Dynamic Forms let you show or hide fields and sections on a record page based on field values or other conditions. They are configured directly in Lightning App Builder. This feature matters because it reduces clutter and shows users only the information they need at each stage of a process. It replaces the need for multiple page layouts in many cases. Always keep the conditions simple so users can understand why fields appear or disappear. Test Dynamic Forms with different record types and user profiles. After you study this subtopic you will use Dynamic Forms to create cleaner and more intelligent record pages.',
                            whatToSearch: 'Salesforce Dynamic Forms examples',
                            resources: [],
                            tags: [
                                'Implementing Dynamic Forms',
                                'Conditional Field Display',
                                'Simplifying Record Layouts'
                            ]
                        },
                        {
                            title: 'Path Settings',
                            description: 'Path Settings guide users through a business process by showing stages and key fields at each step. You can add guidance text and required fields for each stage. This tool matters because it helps users follow the correct process and reduces errors. It works on both standard and custom objects. Keep the number of stages reasonable and make guidance text short and clear. Test the path with real user scenarios. After you study this subtopic you will configure Path Settings to guide users through sales, service, or any other business process.',
                            whatToSearch: 'Salesforce Path Settings configuration',
                            resources: [],
                            tags: [
                                'Guiding Users with Paths',
                                'Process Visualization',
                                'Improving User Productivity'
                            ]
                        }
                    ]
                },
                {
                    title: 'Validation Rules and Formulas',
                    description: 'Enforce data quality with validation rules and cross-object formulas; understand error messages and formula limits.',
                    preparationIntro: {
                        intro: 'Validation rules stop bad data before it is saved.',
                        points: [
                            'Formula syntax for conditions.',
                            'Error messages shown to users.',
                            'Cross-object formula capabilities.'
                        ]
                    },
                    preparationSteps: [
                        {
                            title: 'Create validation rules and formula fields on Opportunity',
                            description: 'In your Developer org go to Object Manager and open the Opportunity object. Go to Validation Rules and click New. Write a rule that requires the Amount field to be greater than zero when the Stage is Closed Won. Add a clear error message and error location. Save and test by trying to save an Opportunity with zero amount. Next create a new Formula field called Days to Close using the formula TODAY() minus CloseDate. Add the field to the page layout. Create test records with different close dates and check the calculated value. This exercise teaches you how to protect data quality and add calculated information without code. You will finish with working validation rules and formula fields ready for real use.'
                        },
                        {
                            title: 'Build cross-object formula fields',
                            description: 'Create a formula field on Contact that pulls information from the related Account. Test the formula with different records. This step shows you how to use data from parent records in formulas.'
                        }
                    ],
                    whatToSearch: 'Salesforce validation rules formula fields examples',
                    resources: [
                        {
                            title: 'Validation Rules Trailhead',
                            url: 'https://trailhead.salesforce.com/content/learn/modules/validation_rules',
                            type: 'course'
                        }
                    ],
                    subtopics: [
                        {
                            title: 'Validation Rules',
                            description: 'Validation rules run when a record is saved and prevent the save if your conditions are not met. You write them using formula syntax and can display a custom error message to the user. This feature matters because it catches bad data at the point of entry and reduces errors in reports and automation. Users get immediate feedback and can fix problems right away. Keep rules focused on one clear business condition. Too many rules on a single object can slow down saves. Test rules with different user profiles because some profiles may bypass validation. After you study this subtopic you will create validation rules that enforce important data quality standards.',
                            whatToSearch: 'Salesforce validation rules best practices',
                            resources: [],
                            tags: [
                                'Creating Validation Rules',
                                'Enforcing Data Quality',
                                'Preventing Bad Data Entry'
                            ]
                        },
                        {
                            title: 'Formula Fields',
                            description: 'Formula fields calculate values automatically based on other fields. They can reference fields on the same record or on related parent records. This capability matters because it provides useful information without storing extra data or requiring manual updates. Formula fields are commonly used for calculations like days to close or account summaries. Be careful with complex formulas because they can impact performance in large reports. Test formula fields with different data scenarios. After you study this subtopic you will build formula fields that deliver accurate calculated information across your objects.',
                            whatToSearch: 'Salesforce formula fields cross-object examples',
                            resources: [],
                            tags: [
                                'Building Formula Fields',
                                'Cross-Object Calculations',
                                'Automating Derived Values'
                            ]
                        }
                    ]
                },
                {
                    title: 'Process Builder and Workflow Rules (legacy)',
                    description: 'Know when legacy automation still exists in orgs and how to migrate toward Flow for maintainability.',
                    preparationIntro: {
                        intro: 'Legacy automation tools still exist in many older orgs.',
                        points: [
                            'Process Builder for record updates and actions.',
                            'Workflow Rules for field updates and email alerts.',
                            'Migration path to Lightning Flow.'
                        ]
                    },
                    preparationSteps: [
                        {
                            title: 'Explore and document existing Process Builder and Workflow Rules',
                            description: 'In Setup search for Process Builder and open any existing processes. Note the object, trigger criteria, and actions. Do the same for Workflow Rules. For each one write down what it does and whether it can be replaced by Flow. Try to deactivate one test process in a sandbox and confirm the behavior. This step helps you understand what legacy automation looks like and why moving to Flow is recommended. You will finish with a clear list of legacy items in your org and a plan to replace them.'
                        }
                    ],
                    whatToSearch: 'Salesforce Process Builder vs Flow migration',
                    resources: [],
                    subtopics: [
                        {
                            title: 'Process Builder',
                            description: 'Process Builder is a legacy declarative tool that lets you perform actions when records are created or updated. It can update fields, send emails, and call other processes. Many older orgs still use it. This tool matters because you will need to maintain or migrate it when working on existing projects. Process Builder is being replaced by Lightning Flow because Flow is more powerful and easier to maintain. Do not create new processes with Process Builder. Document existing ones and plan to replace them with Flow during your next update cycle. After you study this subtopic you will identify Process Builder processes and understand why migration to Flow is recommended.',
                            whatToSearch: 'Salesforce Process Builder legacy overview',
                            resources: [],
                            tags: [
                                'Understanding Legacy Process Builder',
                                'Planning Migration from Process Builder',
                                'Maintaining Existing Automation'
                            ]
                        },
                        {
                            title: 'Workflow Rules',
                            description: 'Workflow Rules are an older automation tool mainly used for field updates and email alerts when records meet certain criteria. They are simpler than Process Builder but have limited functionality. This tool matters because many long-running orgs still have active Workflow Rules. Salesforce recommends replacing them with Flow for better maintainability. Always check for Workflow Rules when you start work on an org. Document what they do before you disable or replace them. After you study this subtopic you will recognize Workflow Rules and plan their migration to modern Lightning Flow.',
                            whatToSearch: 'Salesforce Workflow Rules legacy migration',
                            resources: [],
                            tags: [
                                'Identifying Workflow Rules',
                                'Migrating Legacy Automation',
                                'Replacing Workflow Rules with Flow'
                            ]
                        }
                    ]
                },
                {
                    title: 'Lightning Flow (Screen Flows, Record-Triggered Flows, Scheduled Flows)',
                    description: 'Design Flows for user interaction, record triggers, and scheduled batch automation with fault paths.',
                    preparationIntro: {
                        intro: 'Lightning Flow is the modern way to build automation declaratively.',
                        points: [
                            'Screen Flows for guided user experiences.',
                            'Record-Triggered Flows for automatic actions on record changes.',
                            'Scheduled Flows for batch processing.'
                        ]
                    },
                    preparationSteps: [
                        {
                            title: 'Build a Record-Triggered Flow and a Screen Flow',
                            description: 'In Setup go to Flows and click New Flow. Create a Record-Triggered Flow on the Opportunity object that runs when Stage changes to Closed Won and updates a related field. Add a fault path that sends an email if something fails. Save and activate it. Next create a Screen Flow that asks the user for information and creates a new record. Add the Screen Flow to a button or utility bar. Test both flows with sample records. This exercise gives you practical experience with the two most common flow types. You will finish with working flows you can reference in future projects.'
                        },
                        {
                            title: 'Create a Scheduled Flow for batch processing',
                            description: 'Build a Scheduled Flow that runs daily and updates records based on certain criteria. Add error handling. Test the schedule and verify the results. This step shows you how to automate recurring tasks declaratively.'
                        }
                    ],
                    whatToSearch: 'Salesforce Lightning Flow Record-Triggered Screen Flow tutorial',
                    resources: [
                        {
                            title: 'Lightning Flow Builder Trailhead',
                            url: 'https://trailhead.salesforce.com/content/learn/modules/flow_basics',
                            type: 'course'
                        }
                    ],
                    subtopics: [
                        {
                            title: 'Record-Triggered Flows',
                            description: 'Record-Triggered Flows run automatically when a record is created, updated, or deleted. They can perform updates, send notifications, and call other processes. This flow type matters because it handles most behind-the-scenes automation without user interaction. Always include a fault path so you know when something goes wrong. Keep the flow focused on one main purpose to make it easier to maintain. Test with different record scenarios including bulk updates. After you study this subtopic you will build Record-Triggered Flows that automate business logic reliably.',
                            whatToSearch: 'Salesforce Record-Triggered Flow best practices',
                            resources: [],
                            tags: [
                                'Building Record-Triggered Flows',
                                'Automating on Record Changes',
                                'Adding Fault Paths'
                            ]
                        },
                        {
                            title: 'Screen Flows',
                            description: 'Screen Flows guide users through a series of screens to collect information and perform actions. They can create or update records based on user input. This flow type matters because it provides a guided experience that reduces errors and improves consistency. Add clear instructions on each screen. Keep the number of screens reasonable. Test the flow with real users to make sure it is easy to follow. After you study this subtopic you will create Screen Flows that deliver good user experiences for data entry and processes.',
                            whatToSearch: 'Salesforce Screen Flow examples',
                            resources: [],
                            tags: [
                                'Creating Screen Flows',
                                'Guided User Experiences',
                                'Interactive Automation'
                            ]
                        },
                        {
                            title: 'Scheduled Flows',
                            description: 'Scheduled Flows run at specific times or on a recurring schedule. They are useful for batch updates, data cleanup, or daily calculations. This flow type matters because it handles recurring tasks without manual intervention. Set the schedule carefully and add proper error handling. Monitor the flow runs to make sure they complete successfully. After you study this subtopic you will use Scheduled Flows to automate routine business tasks.',
                            whatToSearch: 'Salesforce Scheduled Flow tutorial',
                            resources: [],
                            tags: [
                                'Using Scheduled Flows',
                                'Batch Automation',
                                'Recurring Tasks'
                            ]
                        }
                    ]
                },
                {
                    title: 'Approval Processes',
                    description: 'Model multi-step approvals with entry criteria, delegated approvers, and recall behavior.',
                    preparationIntro: {
                        intro: 'Approval Processes handle multi-step review workflows.',
                        points: [
                            'Entry criteria to control when approval starts.',
                            'Multiple steps with different approvers.',
                            'Recall and rejection handling.'
                        ]
                    },
                    preparationSteps: [
                        {
                            title: 'Create a multi-step Approval Process on Opportunity',
                            description: 'In Setup search for Approval Processes and create a new one for the Opportunity object. Set entry criteria so it starts only when Amount is above a certain value. Add two approval steps with different approvers. Configure approval and rejection actions. Add a recall option. Test the process by submitting a test Opportunity for approval and approving or rejecting it. Check the approval history related list. This exercise shows you how to build a complete approval workflow. You will finish with a working approval process ready for business use.'
                        }
                    ],
                    whatToSearch: 'Salesforce Approval Process setup tutorial',
                    resources: [],
                    subtopics: [
                        {
                            title: 'Approval Processes',
                            description: 'Approval Processes let you create multi-step review workflows for records. You define entry criteria to decide when approval is needed. Each step can have different approvers and actions for approval or rejection. Users can recall their submission if needed. This feature matters because many business decisions require manager review before final action. You can base routing on amount, region, or other fields. Keep the number of steps small to avoid delays. Test all paths including rejection and recall. After you study this subtopic you will design approval processes that match your organization’s review requirements.',
                            whatToSearch: 'Salesforce multi-step Approval Processes best practices',
                            resources: [],
                            tags: [
                                'Setting Up Approval Processes',
                                'Configuring Multi-Step Approvals',
                                'Handling Approval Actions'
                            ]
                        }
                    ]
                },
                {
                    title: 'Reports and Dashboards',
                    description: 'Build report types, filters, bucket fields, and dashboards for operational and executive views.',
                    preparationIntro: {
                        intro: 'Reports and Dashboards turn your data into useful information.',
                        points: [
                            'Custom report types for related objects.',
                            'Filters and bucket fields for grouping.',
                            'Dashboards to combine multiple charts.'
                        ]
                    },
                    preparationSteps: [
                        {
                            title: 'Create reports and a dashboard for Opportunity data',
                            description: 'In your org go to the Reports tab and create a new report on Opportunities. Add filters for open opportunities and group by Stage. Create a bucket field to group amounts into ranges. Save the report. Then go to Dashboards and create a new dashboard. Add the report as a component and add a chart. Share the dashboard with a test user profile. View the dashboard and make adjustments. This step teaches you how to turn raw data into visual insights. You will finish with a working dashboard that shows opportunity status at a glance.'
                        }
                    ],
                    whatToSearch: 'Salesforce reports dashboards tutorial',
                    resources: [
                        {
                            title: 'Reports and Dashboards Trailhead',
                            url: 'https://trailhead.salesforce.com/content/learn/modules/reports_dashboards',
                            type: 'course'
                        }
                    ],
                    subtopics: [
                        {
                            title: 'Custom Reports',
                            description: 'Custom reports let you select fields, apply filters, group data, and add summaries. You can create custom report types to include data from related objects. This capability matters because good reports give you accurate insights into your business. Keep reports focused on answering one specific question. Use bucket fields to group data into meaningful categories. Test reports with different data volumes. After you study this subtopic you will build useful custom reports that support decision making.',
                            whatToSearch: 'Salesforce custom report types tutorial',
                            resources: [],
                            tags: [
                                'Creating Custom Reports',
                                'Using Report Filters',
                                'Building Report Types'
                            ]
                        },
                        {
                            title: 'Dashboards',
                            description: 'Dashboards combine multiple report charts into a single view. They provide quick visual summaries for managers and executives. This tool matters because it gives a high-level overview without opening many reports. Add clear titles and use appropriate chart types. Share dashboards with the correct profiles. Refresh dashboards regularly so the data stays current. After you study this subtopic you will create dashboards that deliver useful operational and executive insights.',
                            whatToSearch: 'Salesforce dashboard best practices',
                            resources: [],
                            tags: [
                                'Building Dashboards',
                                'Visual Data Presentation',
                                'Executive Reporting'
                            ]
                        }
                    ]
                },
                {
                    title: 'List Views, Record Types, and Page Layouts',
                    description: 'Tailor per-record-type experiences and optimize list views for productivity.',
                    preparationIntro: {
                        intro: 'These tools let you show different views and layouts based on record type.',
                        points: [
                            'Record Types to segment processes.',
                            'Page Layouts assigned per record type and profile.',
                            'List Views for quick filtering.'
                        ]
                    },
                    preparationSteps: [
                        {
                            title: 'Set up Record Types and Page Layouts for Opportunity',
                            description: 'In Object Manager for Opportunity create two Record Types. Assign different Page Layouts to each Record Type and profile. Create a List View that shows only records of one Record Type. Test by creating records with each Record Type and checking the layout and list view. This exercise shows how to give different teams tailored experiences on the same object. You will finish with configured Record Types and layouts that you can expand to other objects.'
                        }
                    ],
                    whatToSearch: 'Salesforce Record Types Page Layouts List Views',
                    resources: [],
                    subtopics: [
                        {
                            title: 'Record Types',
                            description: 'Record Types let you divide one object into different business processes. Each Record Type can have its own picklist values, page layouts, and business rules. This feature matters because different teams often need slightly different experiences on the same object. Record Types help keep the data model clean while supporting varied processes. Assign Record Types carefully and train users on when to use each one. After you study this subtopic you will use Record Types to tailor processes without creating duplicate objects.',
                            whatToSearch: 'Salesforce Record Types best practices',
                            resources: [],
                            tags: [
                                'Using Record Types',
                                'Segmenting Business Processes',
                                'Customizing Object Behavior'
                            ]
                        },
                        {
                            title: 'Page Layouts',
                            description: 'Page Layouts control which fields, sections, and related lists appear on a record page. You can assign different layouts to different Record Types and profiles. This tool matters because it lets you show only relevant information to each user. Keep layouts clean and logical. Group related fields together. Test layouts with the users who will work with them. After you study this subtopic you will create page layouts that improve usability for different roles.',
                            whatToSearch: 'Salesforce Page Layouts configuration',
                            resources: [],
                            tags: [
                                'Customizing Page Layouts',
                                'Tailoring User Experience',
                                'Profile and Record Type Layouts'
                            ]
                        },
                        {
                            title: 'List Views',
                            description: 'List Views give users quick filtered lists of records. You can add filters, choose visible columns, and share views with specific groups. This feature matters because good list views help users find the records they need without running reports. Create clear names and useful default filters. Share list views with the right profiles. After you study this subtopic you will optimize list views to increase team productivity.',
                            whatToSearch: 'Salesforce List Views best practices',
                            resources: [],
                            tags: [
                                'Optimizing List Views',
                                'Creating Filtered Lists',
                                'Improving Daily Productivity'
                            ]
                        }
                    ]
                },
                {
                    title: 'Custom Metadata and Custom Settings',
                    description: 'Store configuration in metadata or hierarchy settings for environment-specific behavior without hard-coding.',
                    preparationIntro: {
                        intro: 'These objects store configuration data that you can reference in flows and code.',
                        points: [
                            'Custom Metadata Types for deployable configuration.',
                            'Custom Settings for hierarchy or list data.',
                            'Using them to avoid hard-coded values.'
                        ]
                    },
                    preparationSteps: [
                        {
                            title: 'Create Custom Metadata Type and use it in a Flow',
                            description: 'In Setup create a new Custom Metadata Type with a few fields. Add records to it. Create a Flow that reads from the Custom Metadata Type and uses the values to set fields on a record. Test the Flow with different metadata records. This step shows you how to store configuration separately from code or flows. You will finish able to manage settings without changing automation every time values change.'
                        }
                    ],
                    whatToSearch: 'Salesforce Custom Metadata Types vs Custom Settings',
                    resources: [],
                    subtopics: [
                        {
                            title: 'Custom Metadata Types',
                            description: 'Custom Metadata Types let you store configuration data that can be deployed between environments using change sets or packages. You can reference the data in flows, Apex, and validation rules. This approach matters because it removes hard-coded values and makes configuration changes easy to manage. Custom Metadata is the preferred choice for most configuration needs today. Protect sensitive values and test changes in a sandbox first. After you study this subtopic you will use Custom Metadata Types to store and manage configuration data declaratively.',
                            whatToSearch: 'Salesforce Custom Metadata Types best practices',
                            resources: [],
                            tags: [
                                'Using Custom Metadata',
                                'Deployable Configuration',
                                'Avoiding Hard-Coded Values'
                            ]
                        },
                        {
                            title: 'Custom Settings',
                            description: 'Custom Settings store data that can vary by user, profile, or organization. They come in list and hierarchy types. This tool matters when you need settings that change based on who is logged in. However, Custom Metadata is usually preferred for new work because it deploys more cleanly. Use Custom Settings only when hierarchy or list behavior is specifically required. After you study this subtopic you will understand when to choose Custom Settings versus Custom Metadata.',
                            whatToSearch: 'Salesforce Custom Settings hierarchy list',
                            resources: [],
                            tags: [
                                'Working with Custom Settings',
                                'Hierarchy-Based Configuration',
                                'Managing Environment-Specific Data'
                            ]
                        }
                    ]
                }
            ]
        },
        {
            section: 3,
            title: 'Data Modeling and Architecture',
            description:
                'Design scalable Salesforce data models: relationships, schema considerations, special object types, and performance-minded field choices.',
            topics: [
                {
                    title: 'Object Relationships (Master-Detail, Lookup, Many-to-Many via Junction Objects)',
                    description: 'Choose relationship types for data integrity, reporting, and sharing behavior; model many-to-many with junction objects.',
                    preparationIntro: {
                        intro: 'Relationships define how objects connect and control deletion, sharing, and roll-up behavior.',
                        points: [
                            'Master-detail for tight parent-child control.',
                            'Lookup for independent records.',
                            'Junction objects for many-to-many relationships.'
                        ]
                    },
                    preparationSteps: [
                        {
                            title: 'Create objects with different relationship types',
                            description: 'In your Developer org go to Object Manager and create a custom object called Project with name and status fields. Create a Task object and add a master-detail relationship to Project. Create a Resource object and add a lookup relationship to Project. Create a junction object called Project Assignment with master-detail relationships to both Project and Resource. Add sample records for each object. Test what happens when you delete a Project record. Open Schema Builder to visualize the model. Write down the pros and cons you observed for each relationship type. This hands-on exercise helps you understand real-world behavior differences. You will finish with a working mini data model and clear notes on when to use each relationship type in future projects.'
                        },
                        {
                            title: 'Build a many-to-many relationship using a junction object',
                            description: 'Create two custom objects called Skill and Employee. Create a junction object called Employee Skill with master-detail relationships to both Skill and Employee. Add sample records and test reporting across the junction. Try different deletion scenarios. Document how sharing and roll-up summaries behave. This step gives you practical experience modeling many-to-many relationships. You will finish confident in using junction objects when a simple lookup is not enough.'
                        },
                        {
                            title: 'Compare sharing and deletion behavior across relationship types',
                            description: 'Using the objects you created earlier, create test users with different roles. Test record visibility and deletion for master-detail versus lookup relationships. Note how ownership and sharing rules affect each type. This exercise reinforces the security implications of your relationship choices. You will finish able to predict how changes in relationships will impact user access and data integrity.'
                        }
                    ],
                    whatToSearch: 'Salesforce master-detail vs lookup vs junction object',
                    resources: [],
                    subtopics: [
                        {
                            title: 'Master-Detail Relationships',
                            description: 'Master-detail relationships create a strong parent-child connection. The child record cannot exist without the parent. The child inherits the parent’s sharing and security settings. You can create roll-up summary fields on the parent to count or sum data from the child. This relationship type matters because it enforces data integrity and simplifies security management. It is ideal when the child record has no independent meaning. However, you can only have two master-detail relationships per object. Deleting the parent automatically deletes all children. Do not use master-detail if the child needs its own independent ownership or sharing rules. Always test deletion behavior before going live. After you study this subtopic you will confidently decide when to use master-detail relationships and build them correctly in your data models.',
                            whatToSearch: 'Salesforce master-detail relationship best practices',
                            resources: [],
                            tags: [
                                'Using Master-Detail Relationships',
                                'Enforcing Data Integrity',
                                'Creating Roll-Up Summaries'
                            ]
                        },
                        {
                            title: 'Lookup Relationships',
                            description: 'Lookup relationships create a loose link between two objects. Both records can exist independently. Each object has its own sharing and security settings. Lookup is the most common relationship type in Salesforce. This relationship matters because it gives you flexibility when records need to stand alone. It does not support roll-up summaries by default. You can still create reports that join the objects. Avoid using lookup when you need automatic deletion of child records or inherited sharing. Always consider future reporting needs when choosing lookup over master-detail. After you study this subtopic you will select lookup relationships when independence is required and understand their impact on security and reporting.',
                            whatToSearch: 'Salesforce lookup relationship examples and best practices',
                            resources: [],
                            tags: [
                                'Implementing Lookup Relationships',
                                'Flexible Data Linking',
                                'Independent Record Management'
                            ]
                        },
                        {
                            title: 'Many-to-Many Relationships with Junction Objects',
                            description: 'Many-to-many relationships are built using a junction object that has two master-detail relationships. This pattern lets one record connect to many records on both sides. Junction objects are very common for modeling real business scenarios like skills to employees or products to opportunities. This approach matters because it gives you full flexibility while still allowing roll-up summaries and proper security. Creating the junction object correctly is important for reporting and performance. Do not try to force many-to-many with only lookups because it becomes hard to maintain. Always name the junction object clearly. After you study this subtopic you will design and implement many-to-many relationships using junction objects in your Salesforce data models.',
                            whatToSearch: 'Salesforce many-to-many junction object tutorial',
                            resources: [],
                            tags: [
                                'Modeling Many-to-Many Relationships',
                                'Building Junction Objects',
                                'Advanced Relationship Patterns'
                            ]
                        }
                    ]
                },
                {
                    title: 'Schema Builder and Data Architecture Best Practices',
                    description: 'Visualize and document your schema; align object granularity with reporting and integration needs.',
                    preparationIntro: {
                        intro: 'Schema Builder gives you a visual view of your entire data model.',
                        points: [
                            'Drag and drop to create relationships.',
                            'View all objects and fields in one place.',
                            'Plan schema before building.'
                        ]
                    },
                    preparationSteps: [
                        {
                            title: 'Build and document a data model using Schema Builder',
                            description: 'Open Schema Builder in your Developer org. Add standard objects like Account and Opportunity. Create two new custom objects and connect them with relationships. Add fields to each object. Organize the diagram neatly. Export or take a screenshot of the schema. Write a short document explaining your design choices and how the model supports reporting. This exercise teaches you how to design and document a clean data model. You will finish with a visual schema and documentation you can share with your team.'
                        },
                        {
                            title: 'Review an existing schema for granularity issues',
                            description: 'Look at a current or sample data model in your org. Identify objects that might be too granular or too broad. Suggest improvements for better reporting and future integrations. Document your recommendations. This step builds your ability to evaluate and improve existing data models.'
                        }
                    ],
                    whatToSearch: 'Salesforce Schema Builder data modeling best practices',
                    resources: [],
                    subtopics: [
                        {
                            title: 'Using Schema Builder',
                            description: 'Schema Builder is a visual tool that displays all your objects, fields, and relationships in one diagram. You can create new fields and relationships directly from the interface. It helps you see the big picture of your data model. This tool matters because it makes it easier to spot problems early and communicate the design to other team members. Always keep the diagram organized and labeled clearly. Use different colors or groups to separate standard and custom objects. Update the diagram whenever you make significant changes. After you study this subtopic you will use Schema Builder to design, visualize, and document your Salesforce data models effectively.',
                            whatToSearch: 'Salesforce Schema Builder tutorial and tips',
                            resources: [],
                            tags: [
                                'Visualizing Data Models',
                                'Using Schema Builder',
                                'Documenting Salesforce Schema'
                            ]
                        },
                        {
                            title: 'Data Architecture Best Practices',
                            description: 'Good data architecture means choosing the right number of objects and the correct level of detail. Too many objects make reporting complex. Too few objects mix unrelated data and cause maintenance issues. This matters because a well-designed schema supports fast reports, clean integrations, and easy future growth. Plan for integrations by adding External ID fields early. Consider how data will be used in reports and automation. Keep custom objects focused on clear business concepts. Review and refactor your schema as the business changes. After you study this subtopic you will design data architectures that are scalable, maintainable, and aligned with business and reporting needs.',
                            whatToSearch: 'Salesforce data architecture best practices',
                            resources: [],
                            tags: [
                                'Designing Clean Data Models',
                                'Aligning Schema with Business Needs',
                                'Scalable Architecture Planning'
                            ]
                        }
                    ]
                },
                {
                    title: 'Field Types and Indexing',
                    description: 'Understand selective indexes, standard vs custom indexes, and formula field implications for queries.',
                    preparationIntro: {
                        intro: 'Field types and indexes affect query performance and selectivity.',
                        points: [
                            'Choose field types carefully for reporting.',
                            'External ID and unique fields get indexes.',
                            'Formula fields can impact performance.'
                        ]
                    },
                    preparationSteps: [
                        {
                            title: 'Add fields with different types and test query performance',
                            description: 'In Object Manager create several fields on a custom object including Text, Number, Picklist, External ID, and a Formula field. Mark the External ID field as unique. Create 200 test records. Run SOQL queries that filter on different fields and compare the results. Note which fields return results quickly. This step shows you how field choices affect query speed. You will finish understanding when to use indexed fields and when to avoid heavy formula fields.'
                        },
                        {
                            title: 'Request and test a custom index on a field',
                            description: 'Identify a frequently filtered field in your model. Follow the process to request a custom index. Test query performance before and after. Document the improvement. This exercise teaches you how indexing helps with large data sets.'
                        }
                    ],
                    whatToSearch: 'Salesforce field types indexing selective queries',
                    resources: [],
                    subtopics: [
                        {
                            title: 'Choosing Field Types',
                            description: 'Salesforce offers many field types such as Text, Number, Date, Picklist, and Formula. Each type has different capabilities for storage, display, sorting, and reporting. Choosing the correct field type matters because it affects data quality, report accuracy, and query performance. Using the wrong type, such as storing numbers in Text fields, causes sorting and calculation problems. Formula fields are useful but can slow down queries if they are complex. Always pick the most specific type that fits the data. Test how the field behaves in reports and list views. After you study this subtopic you will select appropriate field types that support clean data and good performance.',
                            whatToSearch: 'Salesforce choosing field types best practices',
                            resources: [],
                            tags: [
                                'Selecting Proper Field Types',
                                'Avoiding Common Field Mistakes',
                                'Optimizing for Reporting'
                            ]
                        },
                        {
                            title: 'Understanding Indexing',
                            description: 'Salesforce automatically indexes certain fields like External ID, unique fields, and lookup fields. You can request custom indexes on frequently used filter fields. Indexes make queries faster by avoiding full table scans. This matters because selective queries help you stay under governor limits and return results quickly. Non-selective queries on large objects can time out. Use External ID fields for integration points because they are indexed. Test your queries with large data volumes. After you study this subtopic you will understand how indexing works and apply it to improve query performance in your data models.',
                            whatToSearch: 'Salesforce indexing and selective queries',
                            resources: [],
                            tags: [
                                'Working with Indexes',
                                'Improving Query Speed',
                                'Using External ID Fields'
                            ]
                        }
                    ]
                },
                {
                    title: 'Big Object and External Objects',
                    description: 'Use Big Objects for massive append-only datasets; External Objects for OData-backed external data.',
                    preparationIntro: {
                        intro: 'Special object types solve specific data volume and integration problems.',
                        points: [
                            'Big Objects for billions of records.',
                            'External Objects for real-time external data.',
                            'Different query and storage rules.'
                        ]
                    },
                    preparationSteps: [
                        {
                            title: 'Create a Big Object and an External Object',
                            description: 'In Setup create a Big Object with several fields. Insert test records using Data Loader or Apex. Then create an External Object connected to a public OData service if available or use a mock. Query both objects and compare the experience. Note the limitations of each. This step introduces you to special object types. You will finish knowing when to use Big Objects versus External Objects instead of standard custom objects.'
                        }
                    ],
                    whatToSearch: 'Salesforce Big Objects External Objects tutorial',
                    resources: [],
                    subtopics: [
                        {
                            title: 'Big Objects',
                            description: 'Big Objects are designed to store very large amounts of data, often billions of records, for archiving, audit logs, or historical data. They have simpler functionality than custom objects and support only specific operations. Big Objects matter when you need to keep massive datasets without impacting the performance of your main custom objects. They are append-only in most cases. Use them when standard objects would hit storage or performance limits. Always plan how you will query and report on Big Object data because the options are more limited. After you study this subtopic you will know when and how to use Big Objects in your architecture.',
                            whatToSearch: 'Salesforce Big Objects use cases and limitations',
                            resources: [],
                            tags: [
                                'Working with Big Objects',
                                'Handling Massive Data Volumes',
                                'Archiving Strategies'
                            ]
                        },
                        {
                            title: 'External Objects',
                            description: 'External Objects allow you to access data stored outside Salesforce in real time through OData connections without copying the data into Salesforce. This keeps your org lighter and ensures you always see the latest external data. External Objects matter when you need to display or search external system data inside Salesforce without duplication. They have limitations on the types of relationships and automation you can use. Always test performance because external calls add latency. After you study this subtopic you will decide when to use External Objects instead of importing data into custom objects.',
                            whatToSearch: 'Salesforce External Objects OData integration',
                            resources: [],
                            tags: [
                                'Using External Objects',
                                'Real-Time External Data Access',
                                'Lightweight Integration Patterns'
                            ]
                        }
                    ]
                },
                {
                    title: 'Data Modeling for Scalability and Performance',
                    description: 'Avoid excessive automation per record, skinny tables mindset, and integration-friendly keys.',
                    preparationIntro: {
                        intro: 'Good data models plan for growth and performance from the start.',
                        points: [
                            'Minimize automation that runs on every record.',
                            'Consider skinny tables for large objects.',
                            'Use External ID fields for integrations.'
                        ]
                    },
                    preparationSteps: [
                        {
                            title: 'Review and optimize an existing data model for performance',
                            description: 'Look at the data model you built in previous sections. Identify areas where too many automations might run on every record. Add External ID fields where integrations might occur. Consider whether any object might benefit from a skinny table approach in the future. Document your recommendations. This step teaches you how to think about long-term scalability. You will finish with practical improvements you can apply to real projects.'
                        }
                    ],
                    whatToSearch: 'Salesforce data modeling scalability performance best practices',
                    resources: [],
                    subtopics: [
                        {
                            title: 'Avoiding Performance Anti-Patterns',
                            description: 'Many data models fail because they put too much automation on every record save. This quickly hits governor limits when data volume grows. Scalable modeling means keeping per-record automation light. This matters because poor designs cause slow performance and failed transactions in production. Review every automation and ask if it really needs to run on every record. Move heavy logic to scheduled or batch processes when possible. After you study this subtopic you will spot and avoid common performance anti-patterns in your data models.',
                            whatToSearch: 'Salesforce data modeling performance anti-patterns',
                            resources: [],
                            tags: [
                                'Avoiding Performance Issues',
                                'Lightweight Automation Design',
                                'Scalable Data Modeling'
                            ]
                        },
                        {
                            title: 'Integration-Friendly Data Modeling',
                            description: 'Good data models include External ID fields and clear keys that make integrations reliable and fast. This helps with upsert operations and reduces duplicates. Integration-friendly modeling matters because most Salesforce orgs exchange data with other systems. Without proper keys, integrations become slow and error-prone. Always add External ID fields early for any object that will receive data from outside. Keep field names and data formats consistent with external systems. After you study this subtopic you will design data models that support smooth and reliable integrations.',
                            whatToSearch: 'Salesforce integration friendly data modeling',
                            resources: [],
                            tags: [
                                'Designing for Integrations',
                                'Using External ID Fields',
                                'Preventing Duplicate Data'
                            ]
                        }
                    ]
                }
            ]
        },
        {
            section: 4,
            title: 'Apex Programming Language',
            description:
                'Write server-side Apex: language fundamentals, asynchronous patterns, triggers, limits, errors, patterns, and dynamic capabilities.',
            topics: [
                {
                    title: 'Apex Basics (Variables, Data Types, Collections, Loops, Conditionals)',
                    description: 'Learn strongly typed Apex syntax, collections, and control flow for bulk-safe logic.',
                    preparationIntro: {
                        intro: 'Apex is a strongly typed, object-oriented language similar to Java but optimized for the Salesforce platform.',
                        points: [
                            'Variables and data types',
                            'Collections for bulk processing',
                            'Control structures for logic flow'
                        ]
                    },
                    preparationSteps: [
                        {
                            title: 'Declare variables and work with different data types',
                            description: 'Open the Developer Console in your Developer org and create an anonymous Apex script. Declare variables using String, Integer, Boolean, Date, and DateTime types. Assign values to each and use System.debug to print them. Create a simple conditional statement to check values. Execute the code and review the debug log. This step builds your foundation in Apex syntax. You will finish comfortable declaring and using basic data types correctly in Apex code.'
                        },
                        {
                            title: 'Practice using collections and bulk-safe loops',
                            description: 'In the Developer Console, write code that creates a List of Account records, adds sample data, and iterates over the list using a for loop. Use a Map to store records by ID for fast lookup. Avoid any DML or SOQL inside the loop. Execute with different record counts and check the debug log for limit usage. This exercise teaches you how to handle multiple records efficiently. You will finish able to use collections and loops in a bulk-safe manner.'
                        },
                        {
                            title: 'Write conditionals and control flow in Apex',
                            description: 'Create an anonymous script that uses if-else statements to filter records based on conditions. Combine loops with conditionals to process only matching records. Run the code and verify results in the debug log. This step reinforces control flow patterns. You will finish able to write clear conditional logic that works safely with bulk data.'
                        }
                    ],
                    whatToSearch: 'Salesforce Apex basics variables collections loops',
                    resources: [],
                    subtopics: [
                        {
                            title: 'Variables and Data Types',
                            description: 'Apex is strongly typed so you must declare the type of every variable. Common types include String, Integer, Boolean, Date, DateTime, and sObject types like Account or Opportunity. You can also use collections such as List, Set, and Map. This foundation matters because correct typing prevents runtime errors and helps the compiler catch mistakes early. Always use the most specific type possible. Prefer List and Map over arrays for flexibility. Initialize variables properly to avoid null pointer issues. Do not overuse global variables. After you study this subtopic you will declare and use variables and data types confidently in Apex code.',
                            whatToSearch: 'Salesforce Apex variables data types examples',
                            resources: [],
                            tags: [
                                'Declaring Variables in Apex',
                                'Understanding Data Types',
                                'Working with Collections'
                            ]
                        },
                        {
                            title: 'Collections and Bulk Patterns',
                            description: 'Collections are List, Set, and Map. They allow you to process many records efficiently. Bulk patterns mean querying or updating records in groups instead of one by one. This matters because Salesforce processes up to 200 records at a time in triggers and you must stay within governor limits. Always query once and process in collections. Use Maps for fast lookups by ID. Avoid nested loops when possible. After you study this subtopic you will write bulk-safe code using collections that handles large data volumes without hitting limits.',
                            whatToSearch: 'Salesforce Apex bulk patterns collections best practices',
                            resources: [],
                            tags: [
                                'Using Lists Sets and Maps',
                                'Implementing Bulkification',
                                'Avoiding Governor Limits'
                            ]
                        },
                        {
                            title: 'Loops and Conditionals',
                            description: 'For loops, while loops, and if-else statements control the flow of your code. In Apex you must use them carefully to avoid processing records one at a time. This matters because loops inside loops or DML inside loops quickly hit limits. Always iterate over collections and keep logic simple. Use enhanced for loops when working with Lists. Test your loops with 200 records to ensure they stay efficient. After you study this subtopic you will write clean loops and conditionals that support bulk processing.',
                            whatToSearch: 'Salesforce Apex loops conditionals bulk safe',
                            resources: [],
                            tags: [
                                'Writing Safe Loops in Apex',
                                'Using Conditionals Effectively',
                                'Bulk-Safe Control Flow'
                            ]
                        }
                    ]
                },
                {
                    title: 'Classes and Methods (Controller Classes, Batch Apex, Queueable, Schedulable, Future Methods)',
                    description: 'Structure code into classes; choose async execution models for scale and limits.',
                    preparationIntro: {
                        intro: 'Classes organize your Apex code and enable different execution contexts.',
                        points: [
                            'Controller classes for Visualforce and Lightning',
                            'Async patterns for long-running work',
                            'Choosing the right async type'
                        ]
                    },
                    preparationSteps: [
                        {
                            title: 'Create an Apex class with methods',
                            description: 'In Developer Console create a new Apex class. Add public methods that perform simple calculations or data operations. Call these methods from an anonymous script and verify results in the debug log. This step teaches you how to structure reusable code. You will finish able to create and use methods inside Apex classes.'
                        },
                        {
                            title: 'Implement different asynchronous Apex patterns',
                            description: 'Create a class with a future method, a Queueable class, and a Schedulable class. Write basic logic in each and execute them. Check the Apex Jobs page to see them running. Compare behavior and limits. This exercise helps you understand when to use each async type. You will finish knowing how to choose and implement the right async pattern.'
                        }
                    ],
                    whatToSearch: 'Salesforce Apex classes async patterns Batch Queueable Future',
                    resources: [],
                    subtopics: [
                        {
                            title: 'Apex Classes and Methods',
                            description: 'Classes are containers for your code. Methods define reusable logic. You can make classes public or with sharing to enforce security. This structure matters because well-organized classes make code easier to test and maintain. Always put related logic in the same class. Use meaningful names for methods and parameters. Avoid putting too much logic in one method. After you study this subtopic you will create clean, organized Apex classes and methods.',
                            whatToSearch: 'Salesforce Apex classes and methods best practices',
                            resources: [],
                            tags: [
                                'Creating Apex Classes',
                                'Writing Reusable Methods',
                                'Organizing Code Structure'
                            ]
                        },
                        {
                            title: 'Asynchronous Apex Patterns',
                            description: 'Apex offers several async options: Future methods for simple background work, Queueable for chained jobs, Batch Apex for large data volumes, and Schedulable for timed execution. Choosing the right pattern matters because synchronous code has strict limits while async patterns allow longer processing. Future methods are simple but cannot be chained easily. Batch Apex is best for millions of records. Always handle errors in async jobs. After you study this subtopic you will select and implement the correct async pattern for different processing requirements.',
                            whatToSearch: 'Salesforce async Apex Batch Queueable Schedulable Future',
                            resources: [],
                            tags: [
                                'Using Asynchronous Apex',
                                'Choosing Execution Context',
                                'Scaling Long-Running Jobs'
                            ]
                        }
                    ]
                },
                {
                    title: 'Triggers (Context Variables, Bulkification, Trigger Frameworks)',
                    description: 'Write triggers that handle up to 200 records; use handler patterns and recursion guards.',
                    preparationIntro: {
                        intro: 'Triggers run automatically when records are inserted, updated, deleted, or undeleted.',
                        points: [
                            'Trigger context variables',
                            'Bulkification is required',
                            'Trigger frameworks for maintainability'
                        ]
                    },
                    preparationSteps: [
                        {
                            title: 'Write a bulkified trigger using a handler class',
                            description: 'Create a trigger on the Opportunity object. Move all logic into a separate handler class. Use Trigger.new and Trigger.old correctly. Add recursion protection. Test with single and bulk updates. Check the debug log for limit usage. This exercise teaches you proper trigger structure. You will finish with a safe, bulkified trigger pattern.'
                        },
                        {
                            title: 'Implement context variables and bulkification in a trigger',
                            description: 'Write a trigger that uses different context variables for insert and update events. Process records in bulk using collections. Avoid DML inside loops. Test with 200 records and verify correct behavior. This step reinforces bulk-safe trigger writing.'
                        }
                    ],
                    whatToSearch: 'Salesforce Apex trigger bulkification handler framework',
                    resources: [],
                    subtopics: [
                        {
                            title: 'Trigger Context Variables',
                            description: 'Trigger context variables like Trigger.new, Trigger.old, Trigger.isInsert, and Trigger.isUpdate tell you what operation is happening and provide the records. This information matters because you must write different logic for insert versus update. Always check the context before processing. Use Trigger.newMap and Trigger.oldMap for fast lookups. Do not assume the trigger runs only once. After you study this subtopic you will use context variables correctly to write triggers that behave properly in all situations.',
                            whatToSearch: 'Salesforce Apex trigger context variables',
                            resources: [],
                            tags: [
                                'Using Trigger Context',
                                'Understanding Trigger Events',
                                'Working with Trigger.new and Trigger.old'
                            ]
                        },
                        {
                            title: 'Bulkification in Triggers',
                            description: 'Bulkification means writing triggers that handle up to 200 records efficiently without hitting governor limits. You must avoid DML or SOQL statements inside loops. This practice matters because triggers can be called with many records at once. Always collect records first, then perform one query or DML outside the loop. Use Maps for lookups. Test every trigger with bulk data. After you study this subtopic you will write triggers that are safe for bulk operations.',
                            whatToSearch: 'Salesforce Apex trigger bulkification best practices',
                            resources: [],
                            tags: [
                                'Bulkifying Triggers',
                                'Avoiding Limits in Triggers',
                                'Efficient Trigger Logic'
                            ]
                        },
                        {
                            title: 'Trigger Frameworks and Handler Classes',
                            description: 'A trigger framework moves logic out of the trigger into handler classes. This makes code easier to test and maintain. Common patterns include one handler per object with methods for before insert, after update, etc. This approach matters because plain triggers become messy as logic grows. Use a framework to control recursion and execution order. After you study this subtopic you will implement a trigger framework that keeps your codebase clean and testable.',
                            whatToSearch: 'Salesforce Apex trigger framework handler pattern',
                            resources: [],
                            tags: [
                                'Implementing Trigger Frameworks',
                                'Using Handler Classes',
                                'Managing Trigger Complexity'
                            ]
                        }
                    ]
                },
                {
                    title: 'Governor Limits and Best Practices',
                    description: 'Stay within CPU, heap, SOQL, and DML limits; profile and optimize hot paths.',
                    preparationIntro: {
                        intro: 'Governor limits protect the shared multi-tenant platform.',
                        points: [
                            'Common limits you must respect',
                            'How to monitor usage',
                            'Optimization techniques'
                        ]
                    },
                    preparationSteps: [
                        {
                            title: 'Profile and optimize Apex code against governor limits',
                            description: 'Write a piece of Apex code that performs queries and updates. Run it with 200 records while monitoring SOQL, DML, and CPU usage in the debug log. Identify any statements that consume too many resources and refactor them. Run the optimized version again and compare results. This exercise teaches you how to write limit-aware code. You will finish able to profile and optimize Apex to stay within governor limits.'
                        }
                    ],
                    whatToSearch: 'Salesforce Apex governor limits best practices',
                    resources: [],
                    subtopics: [
                        {
                            title: 'Understanding Governor Limits',
                            description: 'Governor limits control CPU time, heap size, SOQL queries, DML statements, and other resources per transaction. They exist to protect the shared platform. This matters because exceeding limits causes your code to fail. Limits reset per transaction. Async contexts have higher limits. Always design with limits in mind. Monitor usage in debug logs. After you study this subtopic you will write code that respects governor limits in all contexts.',
                            whatToSearch: 'Salesforce Apex governor limits overview',
                            resources: [],
                            tags: [
                                'Respecting Governor Limits',
                                'Monitoring Resource Usage',
                                'Avoiding Limit Exceptions'
                            ]
                        },
                        {
                            title: 'Optimization Techniques',
                            description: 'Optimization means reducing SOQL and DML calls, using collections efficiently, and moving heavy work to async processes. This matters because optimized code runs faster and handles more data. Query only the fields you need. Use Maps instead of lists for lookups. After you study this subtopic you will apply optimization techniques to keep your Apex code performant.',
                            whatToSearch: 'Salesforce Apex performance optimization',
                            resources: [],
                            tags: [
                                'Optimizing Apex Code',
                                'Reducing SOQL and DML',
                                'Improving Transaction Efficiency'
                            ]
                        }
                    ]
                },
                {
                    title: 'Error Handling and Exception Framework',
                    description: 'Use custom exceptions, logging, and user-friendly error propagation in UIs and integrations.',
                    preparationIntro: {
                        intro: 'Good error handling prevents silent failures and helps with debugging.',
                        points: [
                            'Try-catch blocks',
                            'Custom exception classes',
                            'Logging errors for later review'
                        ]
                    },
                    preparationSteps: [
                        {
                            title: 'Implement try-catch and custom exceptions',
                            description: 'Create a custom exception class. Add try-catch blocks in a trigger or class to handle potential errors. Log caught exceptions to a custom object. Test with invalid data to ensure errors are caught gracefully. This step teaches you how to make code more robust. You will finish with proper error handling that improves reliability and debugging.'
                        }
                    ],
                    whatToSearch: 'Salesforce Apex error handling custom exceptions',
                    resources: [],
                    subtopics: [
                        {
                            title: 'Error Handling in Apex',
                            description: 'Use try-catch blocks to handle exceptions gracefully. Create custom exception classes for specific business errors. This matters because unhandled exceptions cause transactions to roll back and users to see generic error messages. Always provide meaningful messages. Log errors so you can investigate later. Do not catch exceptions and do nothing. After you study this subtopic you will implement robust error handling that improves user experience and makes debugging easier.',
                            whatToSearch: 'Salesforce Apex exception handling best practices',
                            resources: [],
                            tags: [
                                'Handling Exceptions in Apex',
                                'Creating Custom Exceptions',
                                'Improving Error Messages'
                            ]
                        }
                    ]
                }
            ]
        },
        {
            section: 5,
            title: 'Query Languages',
            description:
                'Master SOQL and SOSL for data retrieval, aggregation, and search—optimized for selectivity and governor limits.',
            topics: [
                {
                    title: 'SOQL (Salesforce Object Query Language)',
                    description: 'Write selective queries with relationship queries, subqueries, and aggregates for analytics and Apex.',
                    preparationIntro: {
                        intro: 'SOQL is the primary language for retrieving data from Salesforce objects.',
                        points: [
                            'Basic SELECT syntax',
                            'Relationship and parent-child queries',
                            'Aggregate functions for reporting'
                        ]
                    },
                    preparationSteps: [
                        {
                            title: 'Write basic and relationship SOQL queries',
                            description: 'In your Developer org open the Query Editor or Developer Console. Write simple SOQL queries to retrieve Account records with filters. Add relationship queries to pull related Contact data in one query. Use parent-to-child subqueries to get Opportunities under Accounts. Execute the queries and review the results. Test with different filter conditions. This step builds your SOQL skills from basic to advanced. You will finish able to write efficient relationship queries that reduce the number of database calls.'
                        },
                        {
                            title: 'Use aggregate functions and grouping in SOQL',
                            description: 'Create SOQL queries using COUNT, SUM, AVG, and GROUP BY clauses on Opportunity records. Filter and group by Stage or Close Date. Run the queries and verify the summarized results. This exercise teaches you how to perform analytics directly in SOQL. You will finish comfortable using aggregate functions for reporting needs.'
                        },
                        {
                            title: 'Optimize SOQL queries for selectivity',
                            description: 'Write queries on a large object and test performance with selective versus non-selective filters. Add indexes where needed and compare execution time. This step shows you how to keep queries fast and within governor limits.'
                        }
                    ],
                    whatToSearch: 'Salesforce SOQL relationship queries aggregate functions',
                    resources: [],
                    subtopics: [
                        {
                            title: 'Basic SOQL Queries',
                            description: 'SOQL lets you retrieve records using SELECT statements with WHERE, ORDER BY, and LIMIT clauses. You can filter on standard and custom fields. This foundation matters because almost every Apex class and Flow needs to read data efficiently. Always include only the fields you need to reduce heap usage. Use meaningful filters to make queries selective. Test queries with realistic data volumes. Do not retrieve more records than necessary. After you study this subtopic you will write basic SOQL queries that are safe and efficient.',
                            whatToSearch: 'Salesforce SOQL basic queries examples',
                            resources: [],
                            tags: [
                                'Writing Basic SOQL Queries',
                                'Filtering Records Efficiently',
                                'Understanding SOQL Syntax'
                            ]
                        },
                        {
                            title: 'Relationship and Parent-Child Queries',
                            description: 'SOQL supports relationship queries that let you pull data from parent and child objects in a single query. Parent-to-child queries use subqueries while child-to-parent queries use dot notation. This capability matters because it reduces the number of SOQL calls and helps you stay under governor limits. Use relationship queries whenever you need related data. Be careful with nested subqueries because they can become complex. Test the query with bulk data to ensure performance. After you study this subtopic you will write relationship queries that efficiently fetch connected data.',
                            whatToSearch: 'Salesforce SOQL relationship parent-child queries',
                            resources: [],
                            tags: [
                                'Using Relationship Queries',
                                'Parent-to-Child Subqueries',
                                'Child-to-Parent Dot Notation'
                            ]
                        },
                        {
                            title: 'Aggregate Functions and Grouping',
                            description: 'SOQL provides aggregate functions like COUNT, SUM, AVG, MIN, and MAX along with GROUP BY and HAVING clauses. These functions let you perform calculations directly in the database. This matters because it reduces the need for Apex processing and improves performance for reporting. Always combine aggregates with selective filters. Test grouping logic with different data sets. After you study this subtopic you will use aggregate functions to create efficient summary queries for analytics and reporting.',
                            whatToSearch: 'Salesforce SOQL aggregate functions GROUP BY',
                            resources: [],
                            tags: [
                                'Using Aggregate Functions',
                                'Grouping Data in SOQL',
                                'Building Summary Queries'
                            ]
                        }
                    ]
                },
                {
                    title: 'SOSL (Salesforce Object Search Language)',
                    description: 'Search across multiple objects when full-text search fits better than structured SOQL.',
                    preparationIntro: {
                        intro: 'SOSL is used for text-based searches across multiple objects.',
                        points: [
                            'Finding records by keywords',
                            'Searching multiple objects at once',
                            'When to choose SOSL over SOQL'
                        ]
                    },
                    preparationSteps: [
                        {
                            title: 'Write and test SOSL search queries',
                            description: 'In the Query Editor write SOSL queries to search for keywords across Account, Contact, and Opportunity objects. Use different search groups and filters. Execute the queries and compare results with equivalent SOQL queries. This step shows you when SOSL is more appropriate than SOQL. You will finish able to write effective SOSL queries for full-text search needs.'
                        }
                    ],
                    whatToSearch: 'Salesforce SOSL search queries examples',
                    resources: [],
                    subtopics: [
                        {
                            title: 'SOSL Queries',
                            description: 'SOSL allows you to perform full-text searches across multiple objects in one query. You specify search terms and the objects and fields to search. This tool matters when users need to find records based on keywords rather than exact field matches. SOSL returns results from different objects together. It is useful for global search functionality. Be aware that SOSL has different limits and behavior compared to SOQL. Test search terms with real user scenarios. After you study this subtopic you will write SOSL queries that provide powerful text-based search capabilities.',
                            whatToSearch: 'Salesforce SOSL queries tutorial',
                            resources: [],
                            tags: [
                                'Writing SOSL Search Queries',
                                'Performing Full-Text Search',
                                'Searching Multiple Objects'
                            ]
                        }
                    ]
                },
                {
                    title: 'Query Optimization and Selectivity',
                    description: 'Use indexes, selective filters, and query plans to avoid table scans and timeouts.',
                    preparationIntro: {
                        intro: 'Query optimization ensures fast performance and avoids governor limit issues.',
                        points: [
                            'Making queries selective',
                            'Using indexes effectively',
                            'Understanding query plans'
                        ]
                    },
                    preparationSteps: [
                        {
                            title: 'Optimize SOQL queries for better performance',
                            description: 'Write several SOQL queries on a large object. Test selective versus non-selective filters. Use the Query Plan tool to analyze performance. Add indexes where needed and retest. Document which changes improved speed. This exercise teaches you how to keep queries fast. You will finish able to write selective queries that perform well with large data volumes.'
                        }
                    ],
                    whatToSearch: 'Salesforce SOQL query optimization selectivity',
                    resources: [],
                    subtopics: [
                        {
                            title: 'Query Optimization Techniques',
                            description: 'Query optimization involves writing selective SOQL statements that use indexes and avoid full table scans. Selective queries return results faster and use fewer resources. This matters because non-selective queries can time out or hit governor limits on large objects. Always filter on indexed fields when possible. Use the Query Plan tool to check selectivity. Limit the number of records returned with LIMIT and OFFSET when appropriate. After you study this subtopic you will write optimized queries that run efficiently even with growing data.',
                            whatToSearch: 'Salesforce SOQL optimization and selectivity best practices',
                            resources: [],
                            tags: [
                                'Optimizing SOQL Queries',
                                'Making Queries Selective',
                                'Using Query Plans'
                            ]
                        }
                    ]
                },
                {
                    title: 'Querying External Data',
                    description: 'Access external objects and external services with appropriate patterns and limits.',
                    preparationIntro: {
                        intro: 'External data requires special handling in queries.',
                        points: [
                            'Querying External Objects',
                            'Using External Services',
                            'Performance considerations'
                        ]
                    },
                    preparationSteps: [
                        {
                            title: 'Query External Objects and test performance',
                            description: 'Create or connect to an External Object. Write SOQL queries against it. Compare performance with standard objects. Note any limitations. This step introduces you to querying data that lives outside Salesforce. You will finish understanding the differences and best practices for external data access.'
                        }
                    ],
                    whatToSearch: 'Salesforce querying external objects SOQL',
                    resources: [],
                    subtopics: [
                        {
                            title: 'Querying External Objects',
                            description: 'External Objects let you query data stored outside Salesforce in real time using SOQL. The syntax is similar to standard objects but with some limitations on relationships and functions. This capability matters when you want to show external system data without copying it into Salesforce. External queries add latency so you must be careful with volume. Always test performance with realistic usage. After you study this subtopic you will query External Objects efficiently and understand their limitations.',
                            whatToSearch: 'Salesforce SOQL external objects best practices',
                            resources: [],
                            tags: [
                                'Querying External Objects',
                                'Accessing External Data',
                                'Handling Latency in Queries'
                            ]
                        }
                    ]
                }
            ]
        },
        {
            section: 6,
            title: 'User Interface Development',
            description:
                'Build UIs: Visualforce legacy, Lightning Web Components, web standards, data services, events, and Lightning App Builder.',
            topics: [
                {
                    title: 'Visualforce Pages and Components (Legacy)',
                    description: 'Maintain legacy pages; understand when to wrap or replace with LWC for modern UX.',
                    preparationIntro: {
                        intro: 'Visualforce is the older UI framework still present in many orgs.',
                        points: [
                            'Basic page and component structure',
                            'When to keep versus migrate',
                            'Integration with modern tools'
                        ]
                    },
                    preparationSteps: [
                        {
                            title: 'Explore and modify an existing Visualforce page',
                            description: 'In your Developer org go to Setup and find or create a simple Visualforce page. Open it in the editor and make small changes to the layout and fields displayed. Add a standard controller and test the page. Note how it differs from Lightning Experience. This step helps you understand legacy UI code. You will finish able to read, modify, and decide when to keep or replace Visualforce pages.'
                        },
                        {
                            title: 'Wrap a Visualforce page inside Lightning Experience',
                            description: 'Take an existing Visualforce page and embed it in a Lightning page using the Visualforce component. Test how it behaves inside Lightning Experience. This exercise shows you a common migration approach. You will finish knowing how to keep legacy functionality while moving toward modern UIs.'
                        }
                    ],
                    whatToSearch: 'Salesforce Visualforce pages components legacy migration',
                    resources: [],
                    subtopics: [
                        {
                            title: 'Visualforce Pages and Components',
                            description: 'Visualforce lets you build custom pages using markup and Apex controllers. Pages can use standard controllers or custom controllers for complex logic. Components allow you to reuse pieces of UI across pages. This technology matters because many older orgs still rely on Visualforce for critical functionality. You need to understand it to maintain existing solutions. However, Salesforce recommends moving to Lightning Web Components for better performance and modern user experience. When maintaining Visualforce, keep controllers thin and logic in Apex classes. After you study this subtopic you will read, modify, and decide when to keep or replace Visualforce pages and components.',
                            whatToSearch: 'Salesforce Visualforce pages and components overview',
                            resources: [],
                            tags: [
                                'Working with Visualforce Pages',
                                'Creating Visualforce Components',
                                'Maintaining Legacy UIs'
                            ]
                        },
                        {
                            title: 'Migrating from Visualforce to Lightning Web Components',
                            description: 'Many organizations are replacing Visualforce with Lightning Web Components for better mobile support and performance. This migration matters because Lightning Web Components follow modern web standards and integrate seamlessly with Lightning Experience. Start by identifying simple pages that can be replaced first. Use Lightning Out or Visualforce components as a temporary bridge when full replacement is not immediate. After you study this subtopic you will evaluate Visualforce pages and plan a practical migration path to Lightning Web Components.',
                            whatToSearch: 'Salesforce migrate Visualforce to Lightning Web Components',
                            resources: [],
                            tags: [
                                'Planning Visualforce Migration',
                                'Comparing VF and LWC',
                                'Modernizing Legacy UIs'
                            ]
                        }
                    ]
                },
                {
                    title: 'Lightning Web Components (LWC)',
                    description: 'Build reusable components with HTML, CSS, and JavaScript aligned with web standards.',
                    preparationIntro: {
                        intro: 'Lightning Web Components is the modern framework for building UIs on the Salesforce platform.',
                        points: [
                            'Component structure and lifecycle',
                            'Properties and reactivity',
                            'Composition and reuse'
                        ]
                    },
                    preparationSteps: [
                        {
                            title: 'Create and test your first Lightning Web Component',
                            description: 'In VS Code with Salesforce extensions, create a new LWC component. Add basic HTML, CSS, and JavaScript. Include a public property and display it on the page. Deploy the component to your org and add it to a Lightning record page. Test how it behaves with different data. This step introduces you to the LWC development workflow. You will finish with a working Lightning Web Component deployed in your org.'
                        },
                        {
                            title: 'Build a reusable LWC component with properties',
                            description: 'Create a component that accepts data through public properties. Use it on a record page and pass different values. Observe how the component reacts to changes. This exercise teaches component reusability and data binding. You will finish able to create flexible, reusable Lightning Web Components.'
                        }
                    ],
                    whatToSearch: 'Salesforce Lightning Web Components LWC tutorial',
                    resources: [],
                    subtopics: [
                        {
                            title: 'Lightning Web Components Core Concepts',
                            description: 'Lightning Web Components use standard web technologies — HTML, CSS, and JavaScript — wrapped in a Salesforce-specific framework. Each component has a markup file, JavaScript file, and CSS file. This modern approach matters because it delivers better performance, follows web standards, and works seamlessly across desktop and mobile. Components are reusable and can be placed on Lightning pages or used inside other components. Always keep business logic in JavaScript and avoid heavy processing in templates. After you study this subtopic you will understand the core structure of Lightning Web Components and build simple reusable components.',
                            whatToSearch: 'Salesforce Lightning Web Components core concepts',
                            resources: [],
                            tags: [
                                'Building Lightning Web Components',
                                'Understanding LWC Structure',
                                'Creating Reusable Components'
                            ]
                        },
                        {
                            title: 'Properties and Reactivity in LWC',
                            description: 'Public properties allow data to flow into a component from the outside. Reactive properties automatically update the UI when their values change. This mechanism matters because it creates dynamic and responsive user interfaces without manual DOM manipulation. Use the @api decorator for public properties and @track for private reactive properties. Always keep data flow predictable. After you study this subtopic you will use properties correctly to build interactive Lightning Web Components.',
                            whatToSearch: 'Salesforce LWC properties reactivity @api @track',
                            resources: [],
                            tags: [
                                'Using Public Properties in LWC',
                                'Handling Reactivity',
                                'Data Binding in Components'
                            ]
                        }
                    ]
                },
                {
                    title: 'Web Components Basics',
                    description: 'Shadow DOM, decorators, and reactive properties in LWC programming model.',
                    preparationIntro: {
                        intro: 'LWC follows modern web component standards.',
                        points: [
                            'HTML templates and slots',
                            'JavaScript decorators',
                            'Styling with CSS'
                        ]
                    },
                    preparationSteps: [
                        {
                            title: 'Build an LWC with templates, JavaScript, and CSS',
                            description: 'Create a new Lightning Web Component. Use HTML templates with conditional rendering and loops. Add JavaScript to handle user events and update data. Apply CSS to style the component. Deploy and test on a Lightning page. This step reinforces the basic web technologies used in LWC. You will finish with a styled, interactive component.'
                        }
                    ],
                    whatToSearch: 'Salesforce LWC HTML templates JavaScript CSS',
                    resources: [],
                    subtopics: [
                        {
                            title: 'HTML Templates and Rendering',
                            description: 'LWC uses HTML templates with directives like if:true, for:each, and slot for content projection. This templating system matters because it allows you to create dynamic UIs that respond to data changes. Keep templates clean and focused on presentation. Move complex logic to the JavaScript file. Use slots to make components more flexible and reusable. After you study this subtopic you will write clean HTML templates that render data effectively in Lightning Web Components.',
                            whatToSearch: 'Salesforce LWC HTML templates for each if true',
                            resources: [],
                            tags: [
                                'Using LWC Templates',
                                'Conditional Rendering',
                                'Building Dynamic UIs'
                            ]
                        },
                        {
                            title: 'JavaScript in LWC',
                            description: 'The JavaScript file in an LWC component handles data, events, and business logic. You use decorators like @api and @track to control reactivity. This separation matters because it keeps presentation and logic clearly divided. Write clean, readable JavaScript and avoid direct DOM manipulation. Handle events properly to respond to user actions. After you study this subtopic you will write effective JavaScript that powers Lightning Web Components.',
                            whatToSearch: 'Salesforce LWC JavaScript best practices',
                            resources: [],
                            tags: [
                                'Writing LWC JavaScript',
                                'Using Decorators',
                                'Handling Events in LWC'
                            ]
                        }
                    ]
                },
                {
                    title: 'Lightning Data Service and Wire Service',
                    description: 'Load and mutate data with @wire and Lightning Data Service for cache-aware UIs.',
                    preparationIntro: {
                        intro: 'Lightning Data Service provides declarative data access in LWC.',
                        points: [
                            'Using the wire service',
                            'Cache management',
                            'Performing CRUD operations'
                        ]
                    },
                    preparationSteps: [
                        {
                            title: 'Use Lightning Data Service and wire service in an LWC',
                            description: 'Create a Lightning Web Component that uses @wire to fetch a record using getRecord. Display the data on the page. Add a button that updates a field using updateRecord. Test the component on a record page. This step teaches you how to work with data declaratively. You will finish with a component that loads and updates data using Lightning Data Service.'
                        }
                    ],
                    whatToSearch: 'Salesforce LWC Lightning Data Service wire service',
                    resources: [],
                    subtopics: [
                        {
                            title: 'Lightning Data Service and Wire Service',
                            description: 'Lightning Data Service gives you access to Salesforce data without writing SOQL in most cases. The @wire service lets you declaratively load data and automatically updates the UI when data changes. This approach matters because it reduces boilerplate code and handles caching for you. Use getRecord, getListUi, and other wire adapters for common operations. Always handle loading and error states properly. After you study this subtopic you will use Lightning Data Service and the wire service to build responsive, cache-aware Lightning Web Components.',
                            whatToSearch: 'Salesforce LWC wire service Lightning Data Service tutorial',
                            resources: [],
                            tags: [
                                'Using Wire Service in LWC',
                                'Working with Lightning Data Service',
                                'Declarative Data Access'
                            ]
                        }
                    ]
                },
                {
                    title: 'Events and Communication (Custom Events, Pub/Sub)',
                    description: 'Communicate between components; use Lightning Message Service for loose coupling.',
                    preparationIntro: {
                        intro: 'Components need to communicate with each other and with the Lightning page.',
                        points: [
                            'Custom events for parent-child communication',
                            'Lightning Message Service for broader communication',
                            'Best practices for loose coupling'
                        ]
                    },
                    preparationSteps: [
                        {
                            title: 'Implement custom events and Lightning Message Service',
                            description: 'Create two Lightning Web Components. Make one dispatch a custom event when a button is clicked. Make the other listen for that event. Then replace the direct event with Lightning Message Service for looser coupling. Test both approaches on the same page. This exercise teaches you different ways components can communicate. You will finish able to choose the right communication method for different scenarios.'
                        }
                    ],
                    whatToSearch: 'Salesforce LWC custom events Lightning Message Service',
                    resources: [],
                    subtopics: [
                        {
                            title: 'Custom Events in LWC',
                            description: 'Custom events allow a child component to send data to its parent component. You dispatch events with details and listen for them using addEventListener. This pattern matters because it creates clear data flow from child to parent. Always use descriptive event names and pass only necessary data. Avoid deep nesting of events. After you study this subtopic you will use custom events to enable communication between parent and child Lightning Web Components.',
                            whatToSearch: 'Salesforce LWC custom events best practices',
                            resources: [],
                            tags: [
                                'Dispatching Custom Events',
                                'Handling Events in Parent Components',
                                'Child to Parent Communication'
                            ]
                        },
                        {
                            title: 'Lightning Message Service',
                            description: 'Lightning Message Service allows components to communicate even when they are not in a direct parent-child relationship. It uses a publish-subscribe pattern across the Lightning page. This service matters because it promotes loose coupling and makes components more reusable. Use it when components need to share data across different areas of the page. Always clean up subscriptions when components are removed. After you study this subtopic you will use Lightning Message Service for flexible component communication.',
                            whatToSearch: 'Salesforce Lightning Message Service LWC',
                            resources: [],
                            tags: [
                                'Using Lightning Message Service',
                                'Pub-Sub Pattern in LWC',
                                'Loose Coupling Between Components'
                            ]
                        }
                    ]
                },
                {
                    title: 'Navigation and Apex Integration in LWC',
                    description: 'Use NavigationMixin, call Apex imperatively, and handle errors in UI.',
                    preparationIntro: {
                        intro: 'LWC components often need to navigate and call server-side logic.',
                        points: [
                            'NavigationMixin for page navigation',
                            'Imperative Apex calls',
                            'Error handling in the UI'
                        ]
                    },
                    preparationSteps: [
                        {
                            title: 'Add navigation and Apex calls to an LWC',
                            description: 'Create a Lightning Web Component that uses NavigationMixin to navigate to a record page or list view. Add a button that calls an Apex method imperatively and displays the result or error message. Test the component thoroughly. This step combines navigation and server communication. You will finish able to build interactive components that call Apex and navigate within Lightning Experience.'
                        }
                    ],
                    whatToSearch: 'Salesforce LWC NavigationMixin imperative Apex calls',
                    resources: [],
                    subtopics: [
                        {
                            title: 'Navigation in LWC',
                            description: 'NavigationMixin provides methods to navigate to records, lists, and other pages from within Lightning Web Components. This capability matters because users expect seamless navigation inside Lightning Experience. Use the navigate method with the correct page reference. Handle navigation errors gracefully. After you study this subtopic you will implement navigation inside your Lightning Web Components.',
                            whatToSearch: 'Salesforce LWC NavigationMixin examples',
                            resources: [],
                            tags: [
                                'Navigating with NavigationMixin',
                                'Page Navigation in LWC',
                                'Improving User Flow'
                            ]
                        },
                        {
                            title: 'Imperative Apex Calls from LWC',
                            description: 'You can call Apex methods imperatively from JavaScript in LWC when you need more control than the wire service provides. This approach matters for operations like saving data or performing complex calculations. Always handle promises correctly and show loading states to users. Provide clear error messages when calls fail. After you study this subtopic you will call Apex methods from Lightning Web Components and handle results and errors properly.',
                            whatToSearch: 'Salesforce LWC imperative Apex calls best practices',
                            resources: [],
                            tags: [
                                'Calling Apex from LWC',
                                'Imperative Method Calls',
                                'Handling Server Responses'
                            ]
                        }
                    ]
                }
            ]
        },
        {
            section: 7,
            title: 'Automation and Business Logic',
            description:
                'Coordinate declarative and programmatic automation: when to use Flow vs triggers, async processing, and platform events.',
            topics: [
                {
                    title: 'Declarative vs Programmatic Automation',
                    description: 'Choose Flow, Apex, or hybrid approaches based on complexity, limits, and testing.',
                    preparationIntro: {
                        intro: 'Salesforce offers both declarative and programmatic tools for automation.',
                        points: [
                            'Flow for admin-owned logic',
                            'Apex for complex transactions',
                            'Hybrid approaches when needed'
                        ]
                    },
                    preparationSteps: [
                        {
                            title: 'Compare Flow and Apex for the same business requirement',
                            description: 'Choose a simple business process such as updating a field when another field changes. Implement it first using a Record-Triggered Flow. Then implement the same logic using an Apex trigger and handler class. Test both solutions with single and bulk records. Compare ease of maintenance, performance, and debuggability. Document the pros and cons of each approach. This exercise helps you understand when to choose declarative versus programmatic automation. You will finish able to make informed decisions about which tool to use for different scenarios.'
                        },
                        {
                            title: 'Build a hybrid automation solution',
                            description: 'Create a Record-Triggered Flow that calls an Apex action for complex logic that Flow cannot handle easily. Test the combined solution with different data sets. This step shows you how to combine the strengths of both tools. You will finish with a working hybrid automation pattern.'
                        }
                    ],
                    whatToSearch: 'Salesforce declarative vs programmatic automation Flow vs Apex',
                    resources: [],
                    subtopics: [
                        {
                            title: 'Declarative Automation with Flow',
                            description: 'Declarative automation uses Lightning Flow to build logic without writing code. Record-Triggered Flows, Screen Flows, and Scheduled Flows cover many common business requirements. This approach matters because admins and citizen developers can own and maintain the logic, changes deploy faster, and testing is often simpler. However, Flow has limitations with very complex transactions or heavy calculations. Always keep flows focused and avoid making them too large. After you study this subtopic you will build declarative automation with Flow and know its strengths and limitations.',
                            whatToSearch: 'Salesforce Lightning Flow declarative automation best practices',
                            resources: [],
                            tags: [
                                'Building Automation with Flow',
                                'Declarative Development',
                                'When to Use Flow'
                            ]
                        },
                        {
                            title: 'Programmatic Automation with Apex',
                            description: 'Apex is used when business logic is too complex for Flow or when you need fine-grained control over transactions, error handling, or performance. Triggers, classes, and async patterns are common tools. This matters because Apex gives you the power to implement advanced requirements while staying within platform limits. However, it requires developers to write, test, and maintain the code. Always bulkify Apex and handle errors properly. After you study this subtopic you will decide when Apex is the right choice and write clean programmatic automation.',
                            whatToSearch: 'Salesforce Apex programmatic automation best practices',
                            resources: [],
                            tags: [
                                'Using Apex for Complex Logic',
                                'Programmatic Automation',
                                'When to Choose Apex over Flow'
                            ]
                        },
                        {
                            title: 'Hybrid Automation Approaches',
                            description: 'Hybrid automation combines Flow and Apex to get the best of both worlds. You can call Apex actions from Flow or use Flow to orchestrate simpler steps while Apex handles complex parts. This approach matters because it lets admins maintain simple logic while developers handle the difficult parts. It improves maintainability and reduces the amount of custom code. Design clear boundaries between Flow and Apex. Document the hand-off points. After you study this subtopic you will design hybrid solutions that balance ease of maintenance with technical power.',
                            whatToSearch: 'Salesforce hybrid automation Flow and Apex',
                            resources: [],
                            tags: [
                                'Combining Flow and Apex',
                                'Hybrid Automation Patterns',
                                'Balanced Development Approach'
                            ]
                        }
                    ]
                },
                {
                    title: 'Triggers vs Flows (When to Use Each)',
                    description: 'Use record-triggered Flow for many admin-owned scenarios; Apex for complex transactions and bulk edge cases.',
                    preparationIntro: {
                        intro: 'Both triggers and flows can respond to record changes.',
                        points: [
                            'Flow for most admin-owned automation',
                            'Triggers for advanced control',
                            'Decision criteria for choosing'
                        ]
                    },
                    preparationSteps: [
                        {
                            title: 'Implement the same logic with Flow and with a Trigger',
                            description: 'Choose a business requirement that involves updating related records when a record changes. Build it first as a Record-Triggered Flow. Then implement the same logic using an Apex trigger and handler class. Test both with bulk data and compare performance, debuggability, and ease of changes. Document when you would choose one over the other. This exercise gives you practical experience comparing the two approaches. You will finish able to decide whether to use Flow or a Trigger for different requirements.'
                        }
                    ],
                    whatToSearch: 'Salesforce triggers vs record-triggered flows when to use each',
                    resources: [],
                    subtopics: [
                        {
                            title: 'Record-Triggered Flows',
                            description: 'Record-Triggered Flows run automatically when records are created, updated, or deleted. They are configured declaratively and can be maintained by admins. This tool matters because it covers most common automation needs without requiring code. Flows are easier to debug and change than triggers for simple to medium complexity. However, they have some limitations with very complex logic or strict bulk performance requirements. Always add fault paths to important flows. After you study this subtopic you will build Record-Triggered Flows and know when they are the best choice.',
                            whatToSearch: 'Salesforce record-triggered flows best practices',
                            resources: [],
                            tags: [
                                'Using Record-Triggered Flows',
                                'Declarative Trigger Alternatives',
                                'Admin-Owned Automation'
                            ]
                        },
                        {
                            title: 'Apex Triggers',
                            description: 'Apex triggers give you full control over record events. They are necessary when you need complex transaction handling, custom error messages, or advanced bulkification that Flow cannot provide. This approach matters for edge cases where performance and reliability are critical. Triggers require careful bulkification and testing. Use handler classes and frameworks to keep them maintainable. After you study this subtopic you will write Apex triggers for scenarios where Flow is not sufficient.',
                            whatToSearch: 'Salesforce Apex triggers vs flows decision guide',
                            resources: [],
                            tags: [
                                'Writing Apex Triggers',
                                'Complex Transaction Logic',
                                'When Triggers Are Necessary'
                            ]
                        }
                    ]
                },
                {
                    title: 'Batch Processing and Scheduled Jobs',
                    description: 'Schedule Batch Apex and schedulable jobs for large data volumes.',
                    preparationIntro: {
                        intro: 'Batch processing handles large data volumes without hitting limits.',
                        points: [
                            'Batch Apex for millions of records',
                            'Schedulable jobs for recurring tasks',
                            'Monitoring and error handling'
                        ]
                    },
                    preparationSteps: [
                        {
                            title: 'Create and schedule a Batch Apex job',
                            description: 'Write a Batch Apex class that processes a large set of records. Implement start, execute, and finish methods. Schedule the job to run nightly. Monitor the job in Setup and handle any errors. This exercise teaches you how to handle large-scale data processing. You will finish with a working Batch Apex job that can process thousands or millions of records safely.'
                        }
                    ],
                    whatToSearch: 'Salesforce Batch Apex and Schedulable jobs tutorial',
                    resources: [],
                    subtopics: [
                        {
                            title: 'Batch Apex',
                            description: 'Batch Apex lets you process large numbers of records in chunks while staying within governor limits. You implement start, execute, and finish methods. This pattern matters when you need to work with thousands or millions of records. Batch jobs run in the background and can be monitored in Setup. Always handle errors in the execute method and send notifications if needed. After you study this subtopic you will implement Batch Apex for large data processing tasks.',
                            whatToSearch: 'Salesforce Batch Apex best practices',
                            resources: [],
                            tags: [
                                'Implementing Batch Apex',
                                'Processing Large Data Volumes',
                                'Background Job Patterns'
                            ]
                        },
                        {
                            title: 'Schedulable Jobs',
                            description: 'Schedulable jobs let you run Apex code on a schedule, such as daily or weekly. You implement the Schedulable interface and can schedule the job from code or the UI. This feature matters for recurring tasks like data cleanup or nightly calculations. Combine schedulable jobs with Batch Apex for heavy work. Monitor scheduled jobs to ensure they run successfully. After you study this subtopic you will create and schedule recurring automation jobs.',
                            whatToSearch: 'Salesforce Schedulable Apex jobs',
                            resources: [],
                            tags: [
                                'Creating Schedulable Jobs',
                                'Recurring Automation',
                                'Scheduling Batch Processes'
                            ]
                        }
                    ]
                },
                {
                    title: 'Platform Events and Change Data Capture',
                    description: 'Publish and subscribe to event-driven integrations for loosely coupled systems.',
                    preparationIntro: {
                        intro: 'Platform Events enable event-driven architecture on Salesforce.',
                        points: [
                            'Publishing and subscribing to events',
                            'Change Data Capture for automatic events',
                            'Loose coupling benefits'
                        ]
                    },
                    preparationSteps: [
                        {
                            title: 'Publish and subscribe to Platform Events',
                            description: 'Create a Platform Event. Publish the event from Apex or Flow when a record changes. Create a subscriber that listens for the event and performs an action. Test the end-to-end flow. This step introduces you to event-driven automation. You will finish able to use Platform Events for decoupled integrations.'
                        }
                    ],
                    whatToSearch: 'Salesforce Platform Events and Change Data Capture',
                    resources: [],
                    subtopics: [
                        {
                            title: 'Platform Events',
                            description: 'Platform Events allow you to publish and subscribe to custom events in a loosely coupled way. You can publish events from Apex, Flow, or Process Builder. Subscribers can be other Salesforce orgs, external systems, or internal components. This architecture matters because it decouples systems and makes integrations more resilient. Events are delivered reliably even if subscribers are temporarily unavailable. After you study this subtopic you will design event-driven solutions using Platform Events.',
                            whatToSearch: 'Salesforce Platform Events publishing and subscribing',
                            resources: [],
                            tags: [
                                'Working with Platform Events',
                                'Event-Driven Architecture',
                                'Loose Coupling'
                            ]
                        },
                        {
                            title: 'Change Data Capture',
                            description: 'Change Data Capture automatically publishes events when records are created, updated, or deleted. You subscribe to these events to react to data changes without writing triggers. This feature matters because it reduces custom code and provides a standard way to integrate with external systems. It works alongside Platform Events. After you study this subtopic you will use Change Data Capture for real-time data synchronization.',
                            whatToSearch: 'Salesforce Change Data Capture tutorial',
                            resources: [],
                            tags: [
                                'Using Change Data Capture',
                                'Automatic Change Events',
                                'Real-Time Data Sync'
                            ]
                        }
                    ]
                },
                {
                    title: 'Einstein Automation and AI Features (Overview)',
                    description: 'Understand high-level AI capabilities and governance constraints in production orgs.',
                    preparationIntro: {
                        intro: 'Einstein brings AI capabilities directly into the Salesforce platform.',
                        points: [
                            'Einstein Prediction and automation',
                            'Governance and data privacy',
                            'When to use AI features'
                        ]
                    },
                    preparationSteps: [
                        {
                            title: 'Explore Einstein features in your org',
                            description: 'Go to Setup and enable Einstein features that are available in your edition. Review Prediction Builder or Einstein Next Best Action. Create a simple prediction or recommendation rule. Test how it works with sample data. Document the governance considerations you need to keep in mind. This step gives you a high-level understanding of AI features. You will finish knowing what Einstein can do and the important governance aspects to consider before using it in production.'
                        }
                    ],
                    whatToSearch: 'Salesforce Einstein automation features overview',
                    resources: [],
                    subtopics: [
                        {
                            title: 'Einstein Automation Overview',
                            description: 'Einstein provides AI-powered features such as predictive scoring, next best action recommendations, and automated case classification. These capabilities are built into the platform and can be enabled declaratively in many cases. This matters because AI can improve decision making and user productivity without requiring deep data science skills. However, you must consider data quality, bias, and governance before turning on AI features. Start with simple use cases and monitor results. After you study this subtopic you will understand the high-level capabilities of Einstein automation and the governance constraints you need to respect in production orgs.',
                            whatToSearch: 'Salesforce Einstein AI features governance',
                            resources: [],
                            tags: [
                                'Understanding Einstein Automation',
                                'AI Capabilities Overview',
                                'Governance for AI Features'
                            ]
                        }
                    ]
                }
            ]
        },
        {
            section: 8,
            title: 'Testing and Debugging',
            description:
                'Meet Salesforce testing requirements with high-quality tests, factories, and debugging tools.',
            topics: [
                {
                    title: 'Writing Test Classes and Test Methods',
                    description: 'Structure @isTest classes, use Test.startTest/stopTest, and assert behavior.',
                    preparationIntro: {
                        intro: 'Every piece of Apex code must be covered by tests before it can be deployed to production.',
                        points: [
                            '@isTest annotation',
                            'Test.startTest and Test.stopTest',
                            'Assertions to verify results'
                        ]
                    },
                    preparationSteps: [
                        {
                            title: 'Create a basic test class for a simple Apex method',
                            description: 'In your Developer org open the Developer Console and create a new Apex class marked with @isTest. Write a test method that calls an existing Apex method or trigger handler. Use Test.startTest and Test.stopTest around the main logic. Add System.assertEquals statements to verify the expected outcome. Run the test and review the code coverage report. This step gives you hands-on experience writing your first test class. You will finish with a working test class that meets the minimum coverage requirement and can be used as a template for future tests.'
                        },
                        {
                            title: 'Add test methods for different scenarios',
                            description: 'Expand the test class to include methods for positive, negative, and bulk scenarios. Use different sets of test data for each method. Run all tests together and confirm that each scenario behaves as expected. This exercise teaches you how to cover multiple paths in one test class. You will finish able to write complete test methods that validate different behaviors.'
                        },
                        {
                            title: 'Use Test.startTest and Test.stopTest correctly',
                            description: 'Modify an existing test to wrap the main logic with Test.startTest and Test.stopTest. Observe how this resets governor limits for the test execution. Run the test before and after adding these methods and compare the limit usage. This step shows you why these methods are important for realistic testing. You will finish understanding how to use them to test code that would otherwise hit limits.'
                        }
                    ],
                    whatToSearch: 'Salesforce Apex test classes and test methods tutorial',
                    resources: [],
                    subtopics: [
                        {
                            title: 'Writing Test Classes',
                            description: 'Test classes are marked with the @isTest annotation and contain one or more test methods. Each test method exercises a specific piece of Apex logic and verifies the results with assertions. This structure matters because Salesforce requires at least 75% code coverage before you can deploy to production, and good tests catch bugs early. Keep test classes focused on one main class or trigger. Use descriptive method names so anyone can understand what is being tested. After you study this subtopic you will create well-structured test classes that meet Salesforce requirements and provide reliable validation.',
                            whatToSearch: 'Salesforce Apex @isTest classes best practices',
                            resources: [],
                            tags: [
                                'Creating Test Classes',
                                'Structuring Test Methods',
                                'Meeting Coverage Requirements'
                            ]
                        },
                        {
                            title: 'Using Test.startTest and Test.stopTest',
                            description: 'Test.startTest and Test.stopTest reset governor limits inside a test method so you can test code that would normally hit limits during normal execution. This is essential for testing bulk operations and long-running logic. The pair matters because it lets you simulate real-world conditions without hitting limits prematurely. Always place the main logic between these two calls. After you study this subtopic you will use Test.startTest and Test.stopTest correctly to write realistic and reliable tests.',
                            whatToSearch: 'Salesforce Test.startTest Test.stopTest usage',
                            resources: [],
                            tags: [
                                'Resetting Governor Limits in Tests',
                                'Testing Bulk Operations',
                                'Realistic Test Execution'
                            ]
                        }
                    ]
                },
                {
                    title: 'Unit Testing Best Practices and Test Coverage (Minimum 75%)',
                    description: 'Aim for meaningful coverage beyond the minimum; test positive and negative paths.',
                    preparationIntro: {
                        intro: 'Good unit tests go beyond the 75% minimum and test real scenarios.',
                        points: [
                            'Positive and negative test cases',
                            'Bulk testing',
                            'Meaningful assertions'
                        ]
                    },
                    preparationSteps: [
                        {
                            title: 'Improve test coverage with positive and negative scenarios',
                            description: 'Take an existing test class and add methods for both successful and error scenarios. Include bulk tests with 200 records. Add clear assertions that check not only the final result but also intermediate values when appropriate. Run the tests and review the coverage report. Aim for coverage that is meaningful rather than just meeting the minimum. This step teaches you how to write high-quality tests. You will finish with improved tests that provide real confidence in your code.'
                        }
                    ],
                    whatToSearch: 'Salesforce Apex unit testing best practices coverage',
                    resources: [],
                    subtopics: [
                        {
                            title: 'Unit Testing Best Practices',
                            description: 'Unit testing best practices include testing one thing per method, covering positive and negative paths, and testing bulk scenarios. You should aim for meaningful coverage beyond the 75% minimum required by Salesforce. This matters because well-written tests catch bugs early and make future changes safer. Avoid testing implementation details that might change. Focus on the public behavior of the class. Use test data factories to keep tests clean and fast. After you study this subtopic you will write unit tests that are reliable, maintainable, and provide real value.',
                            whatToSearch: 'Salesforce Apex unit testing best practices',
                            resources: [],
                            tags: [
                                'Writing High-Quality Unit Tests',
                                'Positive and Negative Testing',
                                'Beyond Minimum Coverage'
                            ]
                        },
                        {
                            title: 'Achieving Meaningful Test Coverage',
                            description: 'Test coverage measures how much of your Apex code is executed by tests. Salesforce requires at least 75% overall coverage, but you should aim higher for critical code. This metric matters because high coverage reduces the risk of bugs reaching production. However, coverage alone is not enough — you must test different paths and edge cases. Focus on the most important and complex parts of your code first. After you study this subtopic you will create tests that achieve meaningful coverage while testing real business scenarios.',
                            whatToSearch: 'Salesforce Apex test coverage best practices',
                            resources: [],
                            tags: [
                                'Understanding Test Coverage',
                                'Achieving High Coverage',
                                'Testing Edge Cases'
                            ]
                        }
                    ]
                },
                {
                    title: 'Mocking and Test Data Factories',
                    description: 'Mock HTTP callouts and centralize test data creation for maintainability.',
                    preparationIntro: {
                        intro: 'Test data factories and mocks keep tests fast and isolated.',
                        points: [
                            'Creating reusable test data',
                            'Mocking external callouts',
                            'Keeping tests independent'
                        ]
                    },
                    preparationSteps: [
                        {
                            title: 'Build a test data factory and use it in tests',
                            description: 'Create a test data factory class with methods to generate test records for common objects. Use the factory in several test methods instead of creating data directly in each test. Run the tests and confirm that data creation is consistent and fast. This step shows you how factories improve test maintainability. You will finish with a reusable factory that you can use across multiple test classes.'
                        },
                        {
                            title: 'Implement mocking for HTTP callouts',
                            description: 'Create a mock class that implements the HttpCalloutMock interface. Use it in a test method that makes an HTTP callout. Verify that the mock returns the expected response. This exercise teaches you how to test code that interacts with external systems without making real calls. You will finish able to mock external services in your tests.'
                        }
                    ],
                    whatToSearch: 'Salesforce Apex test data factories and mocking',
                    resources: [],
                    subtopics: [
                        {
                            title: 'Test Data Factories',
                            description: 'Test data factories are classes that create consistent test records in one place. You call factory methods from your test methods instead of creating data directly. This pattern matters because it keeps test classes clean, makes data creation fast, and ensures consistency across tests. Factories also make it easy to update test data when object fields change. Always create only the data you need for each test. After you study this subtopic you will use test data factories to write cleaner and more maintainable tests.',
                            whatToSearch: 'Salesforce Apex test data factory pattern',
                            resources: [],
                            tags: [
                                'Creating Test Data Factories',
                                'Reusable Test Data',
                                'Improving Test Maintainability'
                            ]
                        },
                        {
                            title: 'Mocking External Callouts',
                            description: 'Mocking lets you simulate HTTP callouts so your tests do not make real external requests. You create a class that implements HttpCalloutMock and return predefined responses. This technique matters because tests must run quickly and reliably without depending on external systems. Mocking also lets you test error scenarios easily. Use Test.setMock to activate the mock in your test method. After you study this subtopic you will mock external callouts and keep your tests fast and isolated.',
                            whatToSearch: 'Salesforce Apex HttpCalloutMock best practices',
                            resources: [],
                            tags: [
                                'Mocking HTTP Callouts',
                                'Testing External Integrations',
                                'Isolating Tests from External Systems'
                            ]
                        }
                    ]
                },
                {
                    title: 'Debugging Tools (Developer Console, VS Code Debugger)',
                    description: 'Use logs, checkpoints, and replay debugger for Apex and Flow issues.',
                    preparationIntro: {
                        intro: 'Debugging tools help you find and fix problems quickly.',
                        points: [
                            'Developer Console for quick debugging',
                            'VS Code debugger for complex issues',
                            'Checkpoints and log analysis'
                        ]
                    },
                    preparationSteps: [
                        {
                            title: 'Use Developer Console to debug Apex code',
                            description: 'Open the Developer Console and run a piece of Apex code. Set checkpoints and examine the debug log. Filter the log to focus on important statements. Identify any errors or unexpected behavior. This step teaches you how to use the built-in debugging tools. You will finish comfortable using the Developer Console to troubleshoot Apex code.'
                        },
                        {
                            title: 'Set up and use the VS Code debugger',
                            description: 'Configure the Salesforce extensions in VS Code. Set breakpoints in an Apex class. Run the code and step through it line by line. Inspect variables at each breakpoint. This exercise shows you a more powerful debugging workflow. You will finish able to use the VS Code debugger for detailed troubleshooting.'
                        }
                    ],
                    whatToSearch: 'Salesforce Apex debugging tools Developer Console VS Code',
                    resources: [],
                    subtopics: [
                        {
                            title: 'Developer Console Debugging',
                            description: 'The Developer Console provides quick access to debug logs, checkpoints, and execution results. You can run anonymous Apex, view logs, and set checkpoints to pause execution. This tool matters because it is always available and lets you debug problems directly in the org. Learn to filter logs to focus on the important parts. Use checkpoints to inspect variable values at specific points. After you study this subtopic you will use the Developer Console effectively to diagnose and fix issues in Apex and Flow.',
                            whatToSearch: 'Salesforce Developer Console debugging tutorial',
                            resources: [],
                            tags: [
                                'Debugging with Developer Console',
                                'Analyzing Debug Logs',
                                'Using Checkpoints'
                            ]
                        },
                        {
                            title: 'VS Code Debugger',
                            description: 'The VS Code debugger with Salesforce extensions lets you set breakpoints, step through code, and inspect variables in a full IDE environment. This tool matters for complex debugging sessions where you need more control than the Developer Console provides. It works with both Apex and Lightning Web Components. Configure the debugger once and reuse it for all your projects. After you study this subtopic you will use the VS Code debugger to troubleshoot difficult issues efficiently.',
                            whatToSearch: 'Salesforce VS Code debugger setup and usage',
                            resources: [],
                            tags: [
                                'Debugging with VS Code',
                                'Advanced Debugging Techniques',
                                'Step-by-Step Code Inspection'
                            ]
                        }
                    ]
                },
                {
                    title: 'Apex Governor Limits Monitoring',
                    description: 'Interpret limit usage in logs and optimize hot loops and SOQL.',
                    preparationIntro: {
                        intro: 'Monitoring limits helps you catch performance problems early.',
                        points: [
                            'Reading limit usage in debug logs',
                            'Identifying hot spots',
                            'Optimizing common patterns'
                        ]
                    },
                    preparationSteps: [
                        {
                            title: 'Monitor and optimize governor limit usage',
                            description: 'Run a piece of Apex code and examine the limit usage section in the debug log. Identify statements that consume the most resources. Refactor the code to reduce SOQL or DML calls. Run the optimized version and compare the results. This step teaches you how to keep code within limits. You will finish able to monitor limits and make targeted improvements.'
                        }
                    ],
                    whatToSearch: 'Salesforce Apex governor limits monitoring and optimization',
                    resources: [],
                    subtopics: [
                        {
                            title: 'Monitoring Governor Limits',
                            description: 'Every debug log shows how many SOQL queries, DML statements, CPU time, and other resources were used. Monitoring these numbers matters because it helps you catch problems before they reach production. Look at the limit usage section at the end of the log. Pay special attention to code that approaches the limit. Use this information to guide your optimization efforts. After you study this subtopic you will read and interpret governor limit usage in debug logs and use it to improve your code.',
                            whatToSearch: 'Salesforce Apex debug log governor limits',
                            resources: [],
                            tags: [
                                'Reading Limit Usage in Logs',
                                'Monitoring Resource Consumption',
                                'Identifying Performance Issues'
                            ]
                        }
                    ]
                },
                {
                    title: 'Performance Testing and Optimization',
                    description: 'Profile synchronous transaction time and async job duration under realistic load.',
                    preparationIntro: {
                        intro: 'Performance testing ensures your code works well with real data volumes.',
                        points: [
                            'Testing under load',
                            'Profiling synchronous and async code',
                            'Continuous optimization'
                        ]
                    },
                    preparationSteps: [
                        {
                            title: 'Perform performance testing on Apex code',
                            description: 'Create a large set of test data and run your Apex code under realistic load. Measure execution time and limit usage. Identify any slow parts and optimize them. Repeat the test after changes to confirm improvement. This step teaches you how to validate performance before going live. You will finish able to test and optimize code for real-world conditions.'
                        }
                    ],
                    whatToSearch: 'Salesforce Apex performance testing and optimization',
                    resources: [],
                    subtopics: [
                        {
                            title: 'Performance Testing and Optimization',
                            description: 'Performance testing involves running code with realistic data volumes and measuring execution time and resource usage. You profile both synchronous and asynchronous processes. This practice matters because code that works in small tests can fail under production load. Use large test data sets and monitor logs carefully. Focus optimization efforts on the slowest parts first. After you study this subtopic you will test and optimize Apex code to ensure it performs well in production.',
                            whatToSearch: 'Salesforce Apex performance testing best practices',
                            resources: [],
                            tags: [
                                'Testing Under Realistic Load',
                                'Profiling Apex Performance',
                                'Continuous Optimization'
                            ]
                        }
                    ]
                }
            ]
        },
        {
            "section": 9,
            "title": "Integration and APIs",
            "description": "Integrate Salesforce with external systems using REST, SOAP, Connect, callouts, event‑driven APIs, and middleware. Learn authentication, patterns, and real‑world implementation.",
            "topics": [
                {
                    "title": "REST and SOAP APIs",
                    "description": "Use REST for modern JSON‑based integrations and SOAP for legacy enterprise systems. Understand API versions, composite resources, and bulk operations.",
                    "preparationIntro": {
                        "intro": "REST and SOAP are the primary APIs to read and write data in Salesforce. REST is lightweight; SOAP is verbose but strongly typed.",
                        "points": [
                            "REST uses HTTP methods (GET, POST, PATCH, DELETE) and JSON payloads.",
                            "SOAP uses XML and WSDLs; often required for enterprise service buses.",
                            "Both require OAuth or session ID authentication."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Call REST API using Postman",
                            "description": "Create a connected app in Salesforce with OAuth scopes (e.g., `full` and `refresh_token`). In Postman, configure an OAuth 2.0 authorization using your connected app's consumer key and secret. Obtain an access token. Then make a GET request to `/services/data/v58.0/sobjects/Account/describe`. Examine the JSON response. Next, try a POST to create a new Account: `POST /services/data/v58.0/sobjects/Account` with body `{\"Name\":\"Test Account\"}`. Finally, use PATCH to update a field and DELETE to remove the record. This step gives you hands‑on experience with the REST API lifecycle.",
                            "whatToSearch": "Salesforce REST API Postman OAuth example",
                            "resources": []
                        },
                        {
                            "title": "Explore SOAP API with Workbench",
                            "description": "Open Workbench (workbench.developerforce.com) and log in. Navigate to the 'SOAP' tab. Generate the enterprise WSDL for your org (Setup > API > Enterprise WSDL). In Workbench, use the 'describeSObjects' operation to retrieve metadata for Account and Contact. Parse the XML response. Then try 'create' to insert an Account via SOAP. Compare the request/response with the REST equivalent. Understand that SOAP requires envelope XML and is more verbose, but some legacy systems (e.g., SAP PI/PO) rely on it. Practice handling SOAP faults by sending invalid data.",
                            "whatToSearch": "Salesforce SOAP API Workbench describeSObjects",
                            "resources": []
                        },
                        {
                            "title": "Use Composite API for batch operations",
                            "description": "In Postman or a script, construct a composite request that creates an Account and then a Contact linked to that Account in a single HTTP call. The composite endpoint is `/services/data/v58.0/composite`. Your request body should have a `compositeRequest` array with two subrequests: the first creates the Account (with `referenceId` 'newAccount'), the second creates the Contact using `\"AccountId\": \"@{newAccount.id}\"`. Execute the request and verify both records are created. Then try a composite request that updates multiple records of different types. This reduces network round trips and improves performance for multi‑step transactions.",
                            "whatToSearch": "Salesforce REST composite API batch example",
                            "resources": []
                        }
                    ],
                    "whatToSearch": "Salesforce REST API vs SOAP API integration",
                    "resources": [],
                    "subtopics": [
                        {
                            "title": "REST API basics and resources",
                            "description": "The REST API exposes resources via URL patterns: `/services/data/vXX.X/sobjects/Account` for records, `/query` for SOQL, and `/composite` for batched calls. Use HTTP methods: GET (retrieve), POST (create), PATCH (update), DELETE (delete). Responses are JSON. Always specify the API version (e.g., `v58.0`). A common mistake is using the wrong method (e.g., POST instead of PATCH for update). For large data sets, use the Bulk API instead of standard REST. After this subtopic, you should be able to write a cURL command to create an Account with custom fields.",
                            "whatToSearch": "Salesforce REST API resources endpoints example",
                            "resources": []
                        },
                        {
                            "title": "SOAP API and WSDL usage",
                            "description": "SOAP API uses XML and requires a WSDL (Web Services Description Language) file to generate client stubs. Salesforce provides two WSDLs: Enterprise (includes all custom objects) and Partner (dynamic, works with any org). SOAP operations include `query`, `create`, `update`, `upsert`, `delete`, and `describeSObjects`. SOAP is strongly typed, so field names must match exactly. A common pitfall is exceeding the SOAP message size limit (10 MB). Use REST for browser‑based or mobile apps, SOAP only when forced by middleware. After this, you should be able to generate a Java client from the Enterprise WSDL and call `query` to fetch Accounts.",
                            "whatToSearch": "Salesforce SOAP API WSDL enterprise vs partner",
                            "resources": []
                        },
                        {
                            "title": "Composite and Bulk APIs",
                            "description": "The Composite API groups up to 25 subrequests in one call, useful for creating parent-child records atomically. The Bulk API is designed for large data volumes (millions of records) – it processes data asynchronously in CSV format. Use Bulk API 2.0 for simpler job management. Example: submit a CSV file to the Bulk API, poll for completion, then download results. A common mistake is using Bulk API for small jobs (under 10k records) – it has higher latency. After this, you should be able to write a Python script using the `simple-salesforce` library to perform a bulk upsert.",
                            "whatToSearch": "Salesforce Bulk API 2.0 composite API differences",
                            "resources": []
                        }
                    ]
                },
                {
                    "title": "Salesforce Connect and External Data Sources",
                    "description": "Access data stored outside Salesforce without copying it. Use OData adapters, external objects, and cross‑org adapters to query and update external systems in real time.",
                    "preparationIntro": {
                        "intro": "Salesforce Connect maps external data to virtual objects. You can query them via SOQL and even perform write operations if the external system supports it.",
                        "points": [
                            "External objects look like custom objects but data lives remotely.",
                            "OData 4.0 and custom adapters are supported.",
                            "Authentication can be per‑user or named principal."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Set up an external data source with OData",
                            "description": "First, find a public OData service (e.g., TripPin). In Setup, go to 'External Data Sources' and create a new one of type 'OData 4.0'. Enter the service root URL. Choose 'Named Principal' and provide a username/password if required. Validate and save. Then click 'Validate and Sync' to generate external objects. Run a SOQL query in the Query Editor: `SELECT * FROM People` (or whatever entity was synced). Observe that the data comes from the external service, not from Salesforce storage. This teaches you how to surface live external data without replication.",
                            "whatToSearch": "Salesforce Connect OData external data source example",
                            "resources": []
                        },
                        {
                            "title": "Create an external object and use it in Apex",
                            "description": "After syncing an external data source, you'll see external objects (suffixed with `__x`). In Apex, you can query them like standard objects: `List<People__x> records = [SELECT Name, Email__c FROM People__x WHERE Name = 'Russell Whyte' LIMIT 10];`. However, you cannot perform DML unless the external system supports writes and you've enabled 'Writeable External Objects'. Try to update a field – it will fail if the OData service is read‑only. Also, note that triggers and flows do not fire on external objects. After this, you should be able to write a REST API that exposes external data via a custom Apex REST endpoint.",
                            "whatToSearch": "Salesforce external object SOQL Apex example",
                            "resources": []
                        },
                        {
                            "title": "Configure cross‑org adapter for multiple Salesforce orgs",
                            "description": "Salesforce Connect also includes a cross‑org adapter. In Setup, create a new external data source of type 'Salesforce'. Enter the target org's instance URL and choose 'Named Principal' with a connected app's consumer key/secret. After validating, sync the desired objects (e.g., `Account` from the other org). You can then query `Account__x` in your current org. This is useful for multi‑org scenarios without ETL. Test by creating an external object record and verifying it reads from the remote org. A common mistake is forgetting to set field‑level security on the external object – users will see no data.",
                            "whatToSearch": "Salesforce cross org adapter Salesforce Connect",
                            "resources": []
                        }
                    ],
                    "whatToSearch": "Salesforce Connect external data sources OData",
                    "resources": [],
                    "subtopics": [
                        {
                            "title": "External objects and their limits",
                            "description": "External objects are virtual tables that map to external data. They support SOQL queries with `WHERE` clauses, but only filters that can be pushed down to the external system. You cannot use aggregate functions, relationships (except lookup to external objects), or SOSL. Each external object counts toward your org’s object limit (default 2000). A common pitfall is building a report on an external object – reports often time out because each row requires a remote call. After this, you should be able to decide whether to use an external object or to replicate data into a custom object based on query patterns.",
                            "whatToSearch": "Salesforce external object limits SOQL pushdown",
                            "resources": []
                        },
                        {
                            "title": "OData adapters and authentication",
                            "description": "OData is a RESTful protocol. Salesforce’s OData adapter supports OData 4.0 and basic authentication, OAuth 2.0 (client credentials), or named principal. To set up OAuth, you must register your Salesforce instance as a client in the external system. The adapter also supports passing the logged‑in user’s identity (per‑user) via `User-Id` header. A common mistake is using OData for high‑frequency, low‑latency requirements – network latency and external system limits will hurt performance. After this, you should be able to configure an OData external data source with OAuth and test it using Workbench.",
                            "whatToSearch": "Salesforce OData adapter OAuth 2.0 setup",
                            "resources": []
                        },
                        {
                            "title": "Write operations to external objects",
                            "description": "Some external data sources (e.g., custom REST APIs with OData support) allow create, update, and delete. On the external data source, check 'Writable External Object'. Then you can use `insert`, `update`, `upsert`, and `delete` on the external object in Apex. However, the operation is not transactional with Salesforce – if the external system fails, the Salesforce transaction still commits unless you manually roll back. Also, you cannot use `Database.upsert` with an external ID field. A common mistake is assuming atomicity across systems. After this, you should be able to implement a retry mechanism for failed external writes using a custom error queue.",
                            "whatToSearch": "Salesforce writable external object upsert",
                            "resources": []
                        }
                    ]
                },
                {
                    "title": "Outbound Messaging and Callouts (HTTP, Named Credentials)",
                    "description": "Send data from Salesforce to external systems using HTTP callouts and legacy outbound messaging. Secure credentials with Named Credentials.",
                    "preparationIntro": {
                        "intro": "Outbound messaging sends XML to a configured endpoint. HTTP callouts offer more flexibility and are the modern approach. Named Credentials store endpoints and secrets safely.",
                        "points": [
                            "Outbound messaging is declarative but limited to XML and only after record save.",
                            "HTTP callouts can be made from Apex, flows, or processes.",
                            "Named Credentials avoid hard‑coding URLs and passwords."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create a Named Credential and call it from Apex",
                            "description": "In Setup, go to Named Credentials. Create a new one with label 'JSONPlaceholder', URL `https://jsonplaceholder.typicode.com`. Choose 'Named Principal' and leave username/password blank (public API). Then write an Apex class: `HttpRequest req = new HttpRequest(); req.setEndpoint('callout:JSONPlaceholder/posts/1'); req.setMethod('GET'); Http http = new Http(); HttpResponse res = http.send(req); System.debug(res.getBody());`. Execute the code and verify you get JSON data. This shows how to avoid hard‑coding endpoints. Then modify the named credential to add a dummy username/password and see how the callout fails – this simulates real‑world authentication.",
                            "whatToSearch": "Salesforce Named Credential Apex callout example",
                            "resources": []
                        },
                        {
                            "title": "Configure outbound messaging",
                            "description": "Go to Setup > Outbound Messages. Create a new outbound message on the Account object. Set the endpoint URL to a public request bin (e.g., webhook.site). Select fields to send (e.g., Id, Name). Save and activate. Then create or update an Account record. Check the request bin – you should see an XML SOAP message. Outbound messaging is declarative but only triggers on record save (after triggers). It has built‑in retry logic (up to 24 hours). A common pitfall is that outbound messages cannot be used in flows or to send JSON. After this, you should be able to decide when outbound messaging is sufficient (simple XML to legacy systems) vs when to use Apex callouts.",
                            "whatToSearch": "Salesforce outbound messaging endpoint setup",
                            "resources": []
                        },
                        {
                            "title": "Implement callout from a trigger using Queueable",
                            "description": "You cannot make callouts directly from a trigger because the trigger runs inside a transaction that may roll back. To work around this, use a Queueable Apex job. Write a Queueable class that accepts a record ID and performs an HTTP callout. In the trigger, call `System.enqueueJob(new MyCalloutQueueable(recordId))`. Write a test using `Test.startTest()` and `Test.stopTest()` to run the Queueable synchronously, and mock the callout with `HttpCalloutMock`. This pattern is essential for any real‑time integration that must not block the user’s save. After this, you should be able to integrate Salesforce with an external payment gateway without violating governor limits.",
                            "whatToSearch": "Salesforce trigger callout Queueable example",
                            "resources": []
                        }
                    ],
                    "whatToSearch": "Salesforce outbound messaging callout Named Credential",
                    "resources": [],
                    "subtopics": [
                        {
                            "title": "Named Credentials and callout limits",
                            "description": "Named Credentials store endpoint URLs, usernames, passwords, or OAuth tokens. Use them in `callout:MyCredential/path` format. They support OAuth 2.0 (client credentials, JWT bearer) and certificate‑based authentication. Callout limits: maximum 100 callouts per transaction, each timeout 120 seconds (or 60 seconds for synchronous). A common mistake is using a Named Credential for every callout but forgetting to add the remote site setting – you still need to allowlist the endpoint domain. After this, you should be able to configure a Named Credential with OAuth 2.0 client credentials and use it in a flow.",
                            "whatToSearch": "Salesforce Named Credential OAuth callout limits",
                            "resources": []
                        },
                        {
                            "title": "Outbound messaging vs HTTP callouts",
                            "description": "Outbound messaging is legacy and uses SOAP XML. It's easy to set up declaratively but has no control over the request format (XML only). It also cannot be used in batch or scheduled contexts. HTTP callouts from Apex or flows give you full control over headers, body, and HTTP method. Use outbound messaging only for simple, non‑critical integrations with systems that expect SOAP. For everything else, use HTTP callouts. After this, you should be able to convert an outbound message into an Apex callout that sends JSON to a REST API.",
                            "whatToSearch": "Salesforce outbound message vs HTTP callout",
                            "resources": []
                        },
                        {
                            "title": "Handling callout failures and retries",
                            "description": "Network issues or external system downtime will cause callout exceptions. In Apex, catch `System.CalloutException` and implement a retry logic with exponential backoff. You can use `Queueable` to chain retries. For outbound messaging, Salesforce automatically retries for 24 hours. For both approaches, ensure idempotency – the external system should handle duplicate requests safely using a unique transaction ID. A common mistake is retrying a callout that is not idempotent (e.g., creating an order twice). After this, you should be able to implement a dead‑letter queue that stores failed callout requests for manual inspection.",
                            "whatToSearch": "Salesforce callout retry idempotency dead letter",
                            "resources": []
                        }
                    ]
                },
                {
                    "title": "Integration Patterns (Real-time, Batch, Event-driven)",
                    "description": "Choose the right pattern for your integration: synchronous request‑reply, batch processing, or asynchronous event‑driven. Understand trade‑offs in latency, consistency, and scalability.",
                    "preparationIntro": {
                        "intro": "Integration patterns solve common challenges like data volume, timing, and coupling. Each pattern fits different business requirements.",
                        "points": [
                            "Real‑time patterns are synchronous and block the user until complete.",
                            "Batch patterns handle large data volumes but have latency.",
                            "Event‑driven patterns decouple systems using platform events or CDC."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Implement a synchronous real‑time callout",
                            "description": "Write a trigger on the Opportunity object that calls a REST API (mock it first). Use a Queueable to make the callout asynchronously? No – for real‑time, you want the user to wait for the response. But you cannot make callouts from a trigger directly because of governor limits. So instead, use an invocable Apex method called from a before‑save flow. In the flow, call the Apex action and use the response to update a field. Deploy and test by saving an Opportunity. Observe that the save waits for the callout to complete. This pattern is good for low‑volume, high‑importance checks (e.g., credit approval). After this, you should be able to build a real‑time address validation integration.",
                            "whatToSearch": "Salesforce real-time callout invocable method flow",
                            "resources": []
                        },
                        {
                            "title": "Build a batch integration using Batch Apex",
                            "description": "Create a Batch Apex class that queries Opportunities closed yesterday. In the `execute` method, send each batch of 200 records to an external system via HTTP callout (aggregate into one request if possible). Use `Database.executeBatch` and schedule it daily using a Schedulable class. Test by inserting test data and running the batch manually. Monitor limits: each callout in the batch counts toward the 100 callout limit per transaction, but each `execute` chunk is a new transaction. A common mistake is making one callout per record – use bulk API on the external side. After this, you should be able to synchronize Salesforce with an external data warehouse nightly.",
                            "whatToSearch": "Salesforce batch integration callout example",
                            "resources": []
                        },
                        {
                            "title": "Create an event‑driven integration with platform events",
                            "description": "Create a platform event `Order_Shipped__e` with fields `OrderId__c` and `TrackingNumber__c`. In Apex, publish the event when an Order record status changes to 'Shipped'. Then build a subscriber (an external Node.js app) that listens to the event using the Pub/Sub API. When the event arrives, the external app sends a shipping confirmation email. This pattern decouples Salesforce from the email service – if the email service is down, the event is stored and replayed later. Test by publishing an event and using Workbench to subscribe to the streaming channel. After this, you should be able to implement a real‑time inventory sync using Change Data Capture.",
                            "whatToSearch": "Salesforce platform events event-driven integration",
                            "resources": []
                        }
                    ],
                    "whatToSearch": "Salesforce integration patterns real-time batch event-driven",
                    "resources": [],
                    "subtopics": [
                        {
                            "title": "Request‑reply (synchronous) pattern",
                            "description": "The client sends a request and waits for a response. In Salesforce, this is implemented via Apex REST endpoints or SOAP API. It's simple but tightly couples systems – if the external service is slow, the user waits. Use it for low‑volume, low‑latency requirements (e.g., tax calculation). A common mistake is using synchronous patterns for long‑running operations (over 60 seconds) – the transaction will time out. After this, you should be able to design a synchronous integration that includes a timeout and fallback behavior.",
                            "whatToSearch": "Salesforce synchronous integration request reply",
                            "resources": []
                        },
                        {
                            "title": "Batch (bulk) pattern",
                            "description": "Data is collected over time and processed in scheduled jobs. Use Batch Apex or scheduled flows. This pattern is ideal for large data volumes (millions of records) and when real‑time updates are not needed (e.g., nightly data warehouse load). The trade‑off is latency – changes are not reflected immediately. A common pitfall is using batch for time‑sensitive operations like payment authorization. After this, you should be able to choose between synchronous and batch patterns based on SLA requirements.",
                            "whatToSearch": "Salesforce batch integration pattern limits",
                            "resources": []
                        },
                        {
                            "title": "Event‑driven (pub‑sub) pattern",
                            "description": "Salesforce publishes events (platform events, CDC) and external systems subscribe. No direct coupling – the publisher does not wait for subscribers. Events are persisted for up to 72 hours (platform events) or 24 hours (CDC). This pattern is excellent for microservices, real‑time notifications, and when you need to replay events after downtime. A common mistake is not handling duplicate events – design idempotent subscribers. After this, you should be able to implement an event‑driven order processing system where Salesforce emits an event and three different services react independently.",
                            "whatToSearch": "Salesforce pub sub event-driven pattern",
                            "resources": []
                        }
                    ]
                },
                {
                    "title": "OAuth, Authentication, and Security for Integrations",
                    "description": "Secure your integrations with OAuth 2.0, connected apps, and proper permission management. Learn different OAuth flows and how to protect secrets.",
                    "preparationIntro": {
                        "intro": "OAuth allows external applications to access Salesforce on behalf of a user or as a service account. Connected apps define the OAuth settings.",
                        "points": [
                            "Use OAuth 2.0 – never share passwords.",
                            "JWT Bearer flow is best for server‑to‑server integrations.",
                            "Always follow the principle of least privilege."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create a connected app and use OAuth web server flow",
                            "description": "In Setup, create a connected app. Enable OAuth settings, select scopes (e.g., `full`, `refresh_token`). Note the consumer key and secret. Then, in a browser, construct the authorization URL: `https://login.salesforce.com/services/oauth2/authorize?client_id=...&redirect_uri=...&response_type=code`. After user logs in and approves, you get a code. Exchange that code for an access token and refresh token using a POST to `/services/oauth2/token`. Store the refresh token securely. This flow is for apps with a user interface. After this, you should be able to implement a simple Python script that uses the refresh token to get a new access token and call the REST API.",
                            "whatToSearch": "Salesforce OAuth web server flow connected app",
                            "resources": []
                        },
                        {
                            "title": "Set up JWT Bearer flow for server‑to‑server",
                            "description": "Generate a certificate (self‑signed). Upload it to the connected app under 'Digital Signature'. Create a permission set for the integration user. In your integration code (e.g., Node.js), create a JWT (JSON Web Token) with the correct claims (`iss` = consumer key, `sub` = username, `aud` = login URL). Sign it with the private key. POST the JWT to `/services/oauth2/token` with `grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer`. You receive an access token with no refresh token (because it's a server app). This flow is ideal for background jobs and microservices. A common mistake is forgetting to set the `sub` to a valid Salesforce username that has the appropriate permissions.",
                            "whatToSearch": "Salesforce JWT bearer flow connected app certificate",
                            "resources": []
                        },
                        {
                            "title": "Implement least privilege for integration users",
                            "description": "Create a dedicated integration user (e.g., `integration@yourorg.com`). Assign a profile with minimal object permissions (e.g., 'Salesforce API Only'). Then create a permission set that grants exactly the CRUD and FLS needed for the integration – nothing more. Do not assign 'Modify All Data' or 'View All'. Test by making API calls with that user and verify that it cannot access objects it shouldn't. Document the permission set. A common mistake is reusing a human administrator account for integrations – that account has far too many privileges and its password may expire. After this, you should be able to audit your integration users and reduce their permissions.",
                            "whatToSearch": "Salesforce integration user least privilege permission set",
                            "resources": []
                        }
                    ],
                    "whatToSearch": "Salesforce OAuth authentication connected app security",
                    "resources": [],
                    "subtopics": [
                        {
                            "title": "OAuth flows and their use cases",
                            "description": "Salesforce supports multiple flows: Web Server (user‑interactive), User‑Agent (browser‑based), JWT Bearer (server‑to‑server), and Client Credentials (machine‑to‑machine). Use Web Server for web apps with a backend. Use JWT Bearer for automated integrations. Client Credentials is new and works without a username – only client ID/secret. A common mistake is choosing the wrong flow, leading to security issues (e.g., storing refresh tokens in client‑side code). After this, you should be able to select the correct flow for a mobile app, a backend service, and a third‑party dashboard.",
                            "whatToSearch": "Salesforce OAuth 2.0 flows differences",
                            "resources": []
                        },
                        {
                            "title": "Connected apps and session policies",
                            "description": "A connected app is a container for OAuth settings. You can set session timeout, IP restrictions, and refresh token policies. For high‑security integrations, enforce `refresh token policy = Revoke when session expires` and set a short session timeout. Also, use the 'Permitted Users' setting to restrict which profiles can use the app. A common mistake is leaving the connected app with 'All users may self‑authorize' – this allows any user to generate tokens. After this, you should be able to configure a connected app that only allows the integration user to obtain tokens and expires refresh tokens after 30 days.",
                            "whatToSearch": "Salesforce connected app session policy refresh token",
                            "resources": []
                        },
                        {
                            "title": "Securing integration secrets and certificates",
                            "description": "Never hard‑code consumer secrets or private keys in source code. Use environment variables, CI/CD secrets, or a secrets manager. For certificates, store them in a secure vault. Rotate certificates before expiration – Salesforce will reject expired certificates. Also, monitor connected app usage via the 'OAuth Connected App Usage' report. A common mistake is committing a private key to Git – it's like committing a password. After this, you should be able to set up a certificate rotation reminder in your calendar and use a CI secret to store the consumer key.",
                            "whatToSearch": "Salesforce integration certificate rotation secrets",
                            "resources": []
                        }
                    ]
                },
                {
                    "title": "MuleSoft and Other Middleware (High-level)",
                    "description": "Understand when to use middleware like MuleSoft to orchestrate integrations, transform data, and manage APIs. Compare with point‑to‑point connections.",
                    "preparationIntro": {
                        "intro": "Middleware sits between systems, handling transformation, routing, and protocol conversion. MuleSoft is Salesforce’s preferred integration platform.",
                        "points": [
                            "Middleware reduces point‑to‑point spaghetti.",
                            "It provides centralized logging, monitoring, and retry.",
                            "MuleSoft offers connectors for Salesforce and many other systems."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Compare point‑to‑point vs middleware architecture",
                            "description": "Draw a diagram with three systems: Salesforce, an ERP, and a CRM (from another vendor). First, show point‑to‑point integrations: each system connects directly to every other – that's 6 connections. Then show a middleware hub: each system connects only to the middleware – that's 3 connections. List the pros of middleware: single place for transformation, retry, monitoring, and security. Cons: additional cost and latency. This exercise helps you justify middleware for complex landscapes. After this, you should be able to present a business case for using MuleSoft when you have more than 3 systems to integrate.",
                            "whatToSearch": "MuleSoft vs point to point integration",
                            "resources": []
                        },
                        {
                            "title": "Explore MuleSoft’s Salesforce connector",
                            "description": "Go to MuleSoft’s Anypoint Exchange and search for 'Salesforce Connector'. Read the documentation. Understand how to configure the connector with OAuth, which operations it supports (CRUD, bulk, streaming), and how to use DataWeave for transformation. If possible, create a trial MuleSoft account and build a simple flow that polls Salesforce for new Accounts and writes them to a CSV file. This hands‑on step, even with a trial, gives you practical experience. A common mistake is assuming MuleSoft is the only middleware – also consider Boomi, Workato, or custom .NET services based on your team’s skills.",
                            "whatToSearch": "MuleSoft Salesforce connector example",
                            "resources": []
                        },
                        {
                            "title": "Learn about API‑led connectivity",
                            "description": "Read MuleSoft’s concept of API‑led connectivity: System APIs (access raw data), Process APIs (orchestrate), and Experience APIs (tailored for specific channels). For a Salesforce integration, a System API might wrap the Salesforce REST API, a Process API might combine Salesforce data with an ERP, and an Experience API might expose a mobile‑friendly view. Draw this three‑layer architecture for an order management scenario. After this, you should be able to explain how API‑led connectivity reduces rework and increases reuse across projects.",
                            "whatToSearch": "MuleSoft API led connectivity Salesforce",
                            "resources": []
                        }
                    ],
                    "whatToSearch": "MuleSoft middleware Salesforce integration",
                    "resources": [],
                    "subtopics": [
                        {
                            "title": "When to introduce middleware",
                            "description": "Add middleware when you have more than two systems, need complex transformations, or require advanced error handling (retries, dead‑letter queues). Also use it to decouple release cycles – Salesforce can change without touching each downstream system directly. A common mistake is using middleware for a single point‑to‑point integration – the overhead is not justified. After this, you should be able to evaluate an integration landscape and decide whether to use middleware or a direct callout.",
                            "whatToSearch": "When to use middleware Salesforce integration",
                            "resources": []
                        },
                        {
                            "title": "MuleSoft vs other iPaaS",
                            "description": "MuleSoft is powerful but expensive. Alternatives include Boomi, Workato, Zapier (for simple workflows), and Azure Logic Apps. Each has different pricing models (per connection, per operation, per user). MuleSoft excels at on‑premise to cloud and complex routing. Boomi is strong in EDI. Workato is user‑friendly for citizen integrators. A common mistake is choosing a middleware based only on features, not on total cost of ownership and available skills. After this, you should be able to create a comparison matrix for your specific integration requirements.",
                            "whatToSearch": "MuleSoft vs Boomi vs Workato Salesforce",
                            "resources": []
                        },
                        {
                            "title": "Middleware best practices for Salesforce",
                            "description": "Always use named credentials when connecting from Salesforce to middleware. For the reverse direction, use OAuth with a connected app. Design idempotent APIs in the middleware so that retries don't cause duplicates. Monitor middleware health and set up alerts for failed messages. Use correlation IDs to trace a request across Salesforce, middleware, and downstream systems. A common mistake is not logging enough information – when something fails, you can't debug. After this, you should be able to define a logging standard that includes timestamp, request ID, payload, and response status.",
                            "whatToSearch": "Salesforce middleware integration best practices",
                            "resources": []
                        }
                    ]
                },
                {
                    "title": "Platform Events, Streaming API, and Change Events",
                    "description": "Build real‑time, event‑driven integrations using platform events, Change Data Capture (CDC), and the Streaming API. Subscribe to data changes and custom business events.",
                    "preparationIntro": {
                        "intro": "Platform events and CDC allow external systems to react to changes in Salesforce asynchronously. The Streaming API is the underlying protocol.",
                        "points": [
                            "Platform events are custom events you publish.",
                            "CDC automatically publishes change events for standard and custom objects.",
                            "Subscribe using CometD or the Pub/Sub API."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Publish and subscribe to a platform event",
                            "description": "Create a platform event `Invoice_Generated__e` with a field `Invoice_Number__c`. In an Apex trigger on a custom object, use `EventBus.publish(new Invoice_Generated__e(Invoice_Number__c='INV-001'));`. Then create a simple trigger on the platform event itself: `trigger InvoiceTrigger on Invoice_Generated__e (after insert) { for (Invoice_Generated__e evt : Trigger.new) { System.debug('Invoice: ' + evt.Invoice_Number__c); } }`. Update the custom object and check debug logs. This shows how to react to events within Salesforce. After this, you should be able to replace a batch job with a platform event for near‑real‑time processing.",
                            "whatToSearch": "Salesforce platform event publish subscribe trigger",
                            "resources": []
                        },
                        {
                            "title": "Subscribe to Change Data Capture from an external app",
                            "description": "Enable CDC for the Account object (Setup > Change Data Capture). Then use a simple Node.js script with the `jsforce` library to subscribe to `/event/AccountChangeEvent`. When you update an Account field, the script should print the change. This demonstrates real‑time external synchronization. You'll need a streaming API client. A common mistake is not handling replay IDs – your script should store the last replay ID to resume after a crash. After this, you should be able to build a lightweight sync to an external search engine.",
                            "whatToSearch": "Salesforce CDC Node.js subscribe example",
                            "resources": []
                        },
                        {
                            "title": "Use the Pub/Sub API for high‑volume event consumption",
                            "description": "The Pub/Sub API (gRPC‑based) is more efficient than CometD for high throughput. Install the `sfdx` plugin for Pub/Sub API or use a client library. Create a topic (e.g., `/data/AccountChangeEvent`). Publish a test event via Apex, then write a Python script using the `pubsub_api` library that subscribes to the topic and prints events. Compare the latency and throughput with CometD. The Pub/Sub API also supports replay from a specific event ID. After this, you should be able to stream thousands of change events per second to a downstream data lake.",
                            "whatToSearch": "Salesforce Pub Sub API Python example",
                            "resources": []
                        }
                    ],
                    "whatToSearch": "Salesforce platform events streaming API CDC",
                    "resources": [],
                    "subtopics": [
                        {
                            "title": "Platform events: definition and limits",
                            "description": "Platform events are custom sObjects ending with `__e`. You can publish up to 250,000 events per 24 hours (standard) or millions with high‑volume platform events. Event payloads are limited to 1 MB. Subscribers can be Apex triggers, flows, or external apps. Events are stored for up to 72 hours. A common mistake is publishing events in a loop without batching – use `EventBus.publish(List<Event>)` for bulk. After this, you should be able to design a platform event for order status changes that includes all necessary fields in one event.",
                            "whatToSearch": "Salesforce platform event limits batch",
                            "resources": []
                        },
                        {
                            "title": "Change Data Capture (CDC) vs platform events",
                            "description": "CDC is a special type of platform event that Salesforce publishes automatically when a record is created, updated, deleted, or undeleted. You don't write code to publish CDC. CDC includes the old and new field values. Use CDC for data synchronization (e.g., to an external database). Use custom platform events for business events not tied to a single record (e.g., 'user logged in', 'batch job completed'). A common mistake is using CDC for everything, then paying for high event volumes. After this, you should be able to decide which to use for a loyalty points update service.",
                            "whatToSearch": "Salesforce CDC vs platform events differences",
                            "resources": []
                        },
                        {
                            "title": "Streaming API and Pub/Sub API",
                            "description": "The Streaming API uses CometD (Bayeux protocol) over long‑polling. It supports generic push topics and platform events. The Pub/Sub API is gRPC‑based, more efficient, and supports replay from any point. For new projects, use Pub/Sub API. Both require a Streaming API user license (included with most editions). A common pitfall is keeping a subscription open indefinitely without heartbeat – the connection may drop. Implement reconnection logic. After this, you should be able to monitor streaming API usage in Setup > Event Monitoring.",
                            "whatToSearch": "Salesforce Streaming API vs Pub Sub API",
                            "resources": []
                        }
                    ]
                }
            ]
        },
        {
            "section": 10,
            "title": "Deployment and Release Management",
            "description": "Ship changes safely: change sets, Metadata API, SFDX, packages, Git, CI/CD, and sandboxes. Learn source‑driven development and DevOps practices.",
            "topics": [
                {
                    "title": "Change Sets",
                    "description": "Use change sets for simple org‑to‑org promotions. Understand their limitations and when to replace them with modern tools.",
                    "preparationIntro": {
                        "intro": "Change sets move metadata between connected orgs via a point‑and‑click UI. They are easy but lack version control and automation.",
                        "points": [
                            "Only work between orgs with a network connection.",
                            "Limited metadata type support – not all components are covered.",
                            "No built‑in testing or rollback."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create and deploy a change set",
                            "description": "In a Developer sandbox, go to Setup > Outbound Change Sets. Create a new change set named 'Test Deployment'. Add a custom field from any object (e.g., `Account.Industry_Code__c`). Click 'Upload' and select your production org (or another sandbox). Then switch to the target org, go to Setup > Inbound Change Sets. Find the change set, click 'Validate'. If validation passes, click 'Deploy'. Check the deployment status. This hands‑on exercise shows the classic change set workflow. Note that you cannot see the field’s metadata until after deployment. A common mistake is forgetting to upload dependencies (e.g., the custom field’s picklist values). After this, you should be able to list three metadata types that change sets do not support (e.g., Lightning pages, flows).",
                            "whatToSearch": "Salesforce change set deployment example",
                            "resources": []
                        },
                        {
                            "title": "Identify change set limitations",
                            "description": "Research the official Salesforce help article on 'Metadata Types Supported by Change Sets'. Write down five metadata types that are partially supported (e.g., Apex classes require tests to pass) and five types not supported at all (e.g., Lightning Web Components, custom metadata records). Then try to deploy an LWC using a change set – you will see that it's missing from the component list. This limitation forces you to use Metadata API or SFDX for modern development. After this, you should be able to explain why change sets are being deprecated in favor of DevOps Center and SFDX.",
                            "whatToSearch": "Salesforce change set limitations metadata types",
                            "resources": []
                        }
                    ],
                    "whatToSearch": "Salesforce change set deployment limitations",
                    "resources": [],
                    "subtopics": [
                        {
                            "title": "Change set components and dependencies",
                            "description": "Change sets include metadata components like custom objects, fields, Apex classes, triggers, and flows. When you add a component, Salesforce automatically includes some dependencies (e.g., adding a custom field includes its parent object). However, not all dependencies are automatic – you must manually add picklist value sets, custom labels, or profiles. Use the 'View Dependencies' button to check. A common mistake is deploying a field but forgetting its controlling picklist, causing a validation error. After this, you should be able to use the dependency viewer to identify missing components before uploading.",
                            "whatToSearch": "Salesforce change set dependencies custom field",
                            "resources": []
                        },
                        {
                            "title": "Testing requirements for production deployment",
                            "description": "When you deploy a change set to production, Salesforce runs all Apex tests in the org. The deployment fails if any test fails or if overall code coverage is below 75%. You can choose 'Run specified tests' to run only a subset – useful for large orgs. However, skipping tests is not allowed. A common mistake is deploying a change set that passes in sandbox but fails in production because of different data. Always run all tests in a full sandbox before deploying to production. After this, you should be able to configure a change set to run only your new tests.",
                            "whatToSearch": "Salesforce change set run specified tests",
                            "resources": []
                        },
                        {
                            "title": "When to replace change sets with SFDX",
                            "description": "Change sets are adequate for solo admins or very small teams. However, they lack version control, peer review, automated testing, and rollback. For any team with more than one developer, switch to Salesforce CLI and Git. Use change sets only for emergency hotfixes when you cannot wait for a CI/CD pipeline. After this, you should be able to migrate a change set‑based workflow to a source‑driven model using scratch orgs and GitHub pull requests.",
                            "whatToSearch": "Salesforce change sets vs SFDX migration",
                            "resources": []
                        }
                    ]
                },
                {
                    "title": "Metadata API and ANT Migration Tool",
                    "description": "Automate metadata retrieval and deployment using the Metadata API. Understand the legacy ANT tool and its replacement, Salesforce CLI.",
                    "preparationIntro": {
                        "intro": "Metadata API allows programmatic deployment and retrieval of metadata. ANT Migration Tool wraps this API in an XML‑based build script.",
                        "points": [
                            "Metadata API is the foundation for all deployment tools.",
                            "ANT is deprecated but still used in some legacy pipelines.",
                            "Use `package.xml` to specify metadata components."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Retrieve metadata using package.xml and SFDX",
                            "description": "Create a file `package.xml` with the following content: `<Package><types><members>*</members><name>CustomObject</name></types><version>58.0</version></Package>`. In a terminal, run `sf project retrieve start -o dev -m \"ApexClass, ApexTrigger\"`. This retrieves all Apex classes and triggers into your local project. Open the retrieved files and inspect the XML structure. This is the same mechanism ANT uses, but the CLI is simpler. A common mistake is forgetting to specify the API version – always set it to match your org. After this, you should be able to retrieve a single custom object’s metadata by name.",
                            "whatToSearch": "Salesforce metadata API retrieve package.xml",
                            "resources": []
                        },
                        {
                            "title": "Deploy metadata with destructive changes",
                            "description": "Sometimes you need to delete metadata (e.g., a field). Create a `destructiveChanges.xml` file that lists components to delete. Then run `sf project deploy start -o target -d destructiveChanges.xml`. This will remove the specified components. Practice by creating a dummy custom field, deploying it, then deleting it with a destructive change. A common mistake is not including a `package.xml` with the deployment – destructive changes require an accompanying package to define the API version. After this, you should be able to clean up unused fields from a sandbox using destructive changes.",
                            "whatToSearch": "Salesforce destructiveChanges.xml example",
                            "resources": []
                        }
                    ],
                    "whatToSearch": "Salesforce Metadata API ANT migration tool",
                    "resources": [],
                    "subtopics": [
                        {
                            "title": "package.xml syntax and wildcards",
                            "description": "`package.xml` uses `<types>` sections. The `<members>` can be a specific name (e.g., `MyClass`) or `*` for all. For custom objects, you must include both the object and its fields. Example: `<types><members>MyObject__c</members><name>CustomObject</name></types>` and separately `<types><members>MyObject__c.MyField__c</members><name>CustomField</name></types>`. A common mistake is using `*` for custom fields – it retrieves all fields, which may include sensitive ones. After this, you should be able to write a `package.xml` that retrieves only three specific fields on the Account object.",
                            "whatToSearch": "Salesforce package.xml wildcard custom field",
                            "resources": []
                        },
                        {
                            "title": "ANT Migration Tool basics (legacy)",
                            "description": "ANT is a Java‑based build tool. The Migration Tool provides ANT tasks (`sf:deploy`, `sf:retrieve`). You need a `build.properties` file with your org credentials and a `build.xml` with targets. Although functional, ANT is cumbersome compared to SFDX. Only use it if you have existing scripts. A common pitfall is storing passwords in plain text in `build.properties` – use environment variables instead. After this, you should be able to explain why Salesforce CLI has replaced ANT for new projects.",
                            "whatToSearch": "Salesforce ANT migration tool build.xml",
                            "resources": []
                        },
                        {
                            "title": "Metadata coverage and API versions",
                            "description": "Not every metadata type is available via the Metadata API – some require the Tooling API. Check the 'Metadata Coverage Report' on Developer Salesforce. Also, each API version (e.g., 58.0, 59.0) corresponds to a Salesforce release. New components appear in new versions. A common mistake is using an old API version and missing new features. Always use the version that matches your org’s release. After this, you should be able to upgrade your `package.xml` to a newer version and verify that new metadata types become available.",
                            "whatToSearch": "Salesforce metadata API version coverage",
                            "resources": []
                        }
                    ]
                },
                {
                    "title": "Salesforce CLI (SFDX) and Salesforce DX",
                    "description": "Adopt source‑driven development with Salesforce CLI. Use scratch orgs, source tracking, and second‑generation packaging.",
                    "preparationIntro": {
                        "intro": "SFDX (now `sf`) is the command‑line tool for Salesforce development. It enables source control, scratch orgs, and automated CI/CD.",
                        "points": [
                            "Source format is more Git‑friendly than metadata format.",
                            "Scratch orgs are disposable, config‑driven environments.",
                            "Commands: `sf project`, `sf org`, `sf data`, `sf apex`."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create a scratch org and push source",
                            "description": "Install Salesforce CLI. Run `sf org login web -d -a DevHub` to log into your Dev Hub. Create a new SFDX project with `sf project generate -n MyProject`. Edit `config/project-scratch-def.json` to set edition and features. Then run `sf org create scratch -f config/project-scratch-def.json -a MyScratch`. After creation, push source from your project to the scratch org using `sf project deploy start -o MyScratch`. Now add a new Apex class locally, then push again. This teaches the fast, iterative development cycle. A common mistake is not having a Dev Hub enabled – you need a Dev Hub for scratch orgs.",
                            "whatToSearch": "Salesforce CLI scratch org create push source",
                            "resources": []
                        },
                        {
                            "title": "Use source tracking and conflict resolution",
                            "description": "In the same scratch org, make a change directly in the org (e.g., add a field via Setup). Run `sf project retrieve start -o MyScratch` to pull that change to your local source. Now make a conflicting change locally (e.g., change the same field’s label). Run `sf project deploy start -o MyScratch` – you will get a conflict error. Use `sf project deploy start -o MyScratch -c` to preview conflicts. Resolve by choosing which version to keep. This exercise teaches two‑way source tracking. After this, you should be able to avoid losing work by pulling before pushing.",
                            "whatToSearch": "Salesforce source tracking conflict resolve",
                            "resources": []
                        }
                    ],
                    "whatToSearch": "Salesforce CLI SFDX scratch org source tracking",
                    "resources": [],
                    "subtopics": [
                        {
                            "title": "SFDX project structure and source format",
                            "description": "An SFDX project has a `sfdx-project.json` defining package directories, namespace, and source version. The `force-app` folder contains metadata in source format (e.g., `classes/MyClass.cls` and `classes/MyClass.cls-meta.xml`). Source format splits metadata into human‑readable files, making Git diffs clean. A common mistake is converting a metadata‑format org to source format incorrectly – use `sf force:mdapi:convert`. After this, you should be able to convert a change set into a source‑format project.",
                            "whatToSearch": "Salesforce SFDX project structure source format",
                            "resources": []
                        },
                        {
                            "title": "Scratch org definition and configuration",
                            "description": "A `scratch-def.json` file defines the shape of a scratch org: edition, features, settings, and user count. Example: `{\"orgName\":\"My Scratch\",\"edition\":\"Developer\",\"features\":[\"DevelopmentWave\"],\"settings\":{\"lightningExperienceSettings\":{\"enableS1DesktopEnabled\":true}}}`. You can also include a `user` array to create multiple users. Scratch orgs expire after a set number of days (default 7). A common mistake is using the same definition for all orgs – customize per feature branch. After this, you should be able to create a scratch org with a custom setting pre‑configured.",
                            "whatToSearch": "Salesforce scratch org definition file",
                            "resources": []
                        },
                        {
                            "title": "SFDX plugins and automation",
                            "description": "Extend CLI with plugins: `sf plugins install sfdx-git-delta` for change detection, `sf plugins install sfdx-hardis` for DevOps. Use CLI in CI scripts: `sf project deploy start -o ci -l RunLocalTests` and `sf apex run test --wait 10`. A common mistake is not setting the default Dev Hub or using outdated plugin versions. After this, you should be able to write a shell script that creates a scratch org, deploys source, runs tests, and deletes the org.",
                            "whatToSearch": "Salesforce CLI plugins automation",
                            "resources": []
                        }
                    ]
                },
                {
                    "title": "Packages (Unlocked, Managed)",
                    "description": "Modularize your metadata into packages. Use unlocked packages for internal distribution and managed packages for ISV apps.",
                    "preparationIntro": {
                        "intro": "Packages group metadata into versioned, installable units. Unlocked packages are source‑driven; managed packages support namespace and upgrades.",
                        "points": [
                            "Unlocked packages: no namespace required, easy to create, upgradeable.",
                            "Managed packages: require namespace, protected code, subscriber support.",
                            "Second‑generation packaging (2GP) is the modern standard."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create and install an unlocked package",
                            "description": "In an SFDX project, edit `sfdx-project.json` to add a package directory: `\"packageDirectories\": [{\"path\": \"force-app\", \"package\": \"MyLib\", \"versionName\": \"v1.0\", \"versionNumber\": \"1.0.0.NEXT\"}]`. Run `sf package create -n MyLib -t Unlocked`. Then create a package version: `sf package version create -p MyLib -x -c --wait 10`. Note the package version ID. Install it in a scratch org: `sf package install -p 04t... -o MyScratch -w 10`. Verify that the components are present. This hands‑on shows the entire unlocked package lifecycle. A common mistake is forgetting to bypass installation key (`-x`) – set a key for production.",
                            "whatToSearch": "Salesforce unlocked package create version install",
                            "resources": []
                        },
                        {
                            "title": "Promote a package version and install in a test org",
                            "description": "After creating an unlocked package version, promote it to be a released version: `sf package version promote -p <versionID>`. Then install it in a different sandbox using the promoted version. Try to upgrade to a new version: change a component in the package, create a new version (e.g., 1.1.0), and install with `sf package install --upgrade`. Observe that existing records are preserved. This teaches versioning and upgrade strategies. A common mistake is creating a new version without incrementing `versionNumber` – the CLI will error.",
                            "whatToSearch": "Salesforce unlocked package upgrade promote",
                            "resources": []
                        }
                    ],
                    "whatToSearch": "Salesforce unlocked managed package 2GP",
                    "resources": [],
                    "subtopics": [
                        {
                            "title": "Unlocked packages vs managed packages",
                            "description": "Unlocked packages are for internal orgs. They have no namespace (or you can use one) and your code is visible. Managed packages are for AppExchange or ISVs: they use a registered namespace, code is protected, and subscribers cannot modify your components. Managed packages also support licensing and subscriber‑specific configuration. A common mistake is starting with a managed package for internal use – it adds unnecessary complexity. After this, you should be able to decide which package type to use for a shared component library.",
                            "whatToSearch": "Salesforce unlocked vs managed package differences",
                            "resources": []
                        },
                        {
                            "title": "Package dependencies and versioning",
                            "description": "Packages can depend on other packages. Declare dependencies in `sfdx-project.json`. When you create a new version, the CLI validates that all dependencies are satisfied. Use semantic versioning (MAJOR.MINOR.PATCH). Patch versions should be backwards compatible; minor versions can add features; major versions can break compatibility. A common pitfall is creating a major version without testing upgrade path – subscribers may face conflicts. After this, you should be able to add a dependency on a standard package (like `Salesforce Knowledge`) and create a package version.",
                            "whatToSearch": "Salesforce package dependencies semantic version",
                            "resources": []
                        },
                        {
                            "title": "Second‑generation packaging (2GP) best practices",
                            "description": "2GP uses source tracking, scratch orgs, and supports multiple namespaces. Always test package installation in a clean scratch org. Use `sf package version create --code-coverage` to enforce test coverage. Keep packages small and focused – one package per logical component. Document the package’s API. A common mistake is creating a monolithic package that includes everything – it becomes hard to upgrade. After this, you should be able to split a large org into three unlocked packages with proper dependencies.",
                            "whatToSearch": "Salesforce 2GP best practices small packages",
                            "resources": []
                        }
                    ]
                },
                {
                    "title": "Git and Version Control Integration",
                    "description": "Store metadata in Git. Use branching strategies, pull requests, and code reviews for team collaboration.",
                    "preparationIntro": {
                        "intro": "Git is the industry standard for version control. All source‑form Salesforce metadata belongs in Git.",
                        "points": [
                            "Use `.forceignore` to exclude generated files.",
                            "Branching strategies: trunk‑based or GitFlow.",
                            "Pull requests enforce peer review and automated checks."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Initialize a Git repository for an SFDX project",
                            "description": "Create an SFDX project. Run `git init` and create a `.gitignore` file that includes `.sfdx/`, `.vscode/`, and `*.log`. Also create a `.forceignore` file (similar to `.gitignore`) to exclude metadata you don’t want to track (e.g., profiles if you manage them separately). Commit your initial source. Then make a change to an Apex class, commit it, and view the diff using `git diff`. This teaches basic Git for Salesforce metadata. A common mistake is committing scratch org configuration files – they should stay local.",
                            "whatToSearch": "Salesforce Git ignore forceignore",
                            "resources": []
                        },
                        {
                            "title": "Use a feature branch and pull request",
                            "description": "Create a new branch: `git checkout -b feature/new-field`. Add a custom field via the CLI or manually edit XML. Commit and push to a remote repository (GitHub). Open a pull request against the `main` branch. Ask a colleague to review the diff. Merge the PR. Then pull `main` locally and deploy to a sandbox. This simulates a team workflow. A common mistake is merging without resolving conflicts – always test the merge locally first. After this, you should be able to enforce a rule that no one commits directly to `main`.",
                            "whatToSearch": "Salesforce Git feature branch pull request",
                            "resources": []
                        }
                    ],
                    "whatToSearch": "Salesforce Git version control branching",
                    "resources": [],
                    "subtopics": [
                        {
                            "title": ".forceignore best practices",
                            "description": "`.forceignore` prevents certain metadata from being pushed or pulled. Common entries: `**/*.cls-meta.xml` (if you prefer to version only the `.cls` file), `profiles/`, `permissionsets/` (if you manage permissions separately). Also ignore scratch org configuration files. A common mistake is ignoring too much – then deployments fail because required files are missing. After this, you should be able to create a `.forceignore` that excludes all report folders but keeps custom objects.",
                            "whatToSearch": "Salesforce forceignore file example",
                            "resources": []
                        },
                        {
                            "title": "Branching strategies for Salesforce",
                            "description": "Trunk‑based development: developers work on short‑lived feature branches directly off `main`, merge frequently. GitFlow: longer‑lived branches (`develop`, `release`, `hotfix`). For Salesforce, trunk‑based works well with scratch orgs and CI. GitFlow adds overhead. A common mistake is using GitFlow with long‑running release branches that drift from `main` – conflicts become painful. After this, you should be able to explain why trunk‑based development reduces merge hell in Salesforce.",
                            "whatToSearch": "Salesforce trunk based development vs GitFlow",
                            "resources": []
                        },
                        {
                            "title": "Handling metadata conflicts in Git",
                            "description": "XML metadata files often conflict. When two developers add fields to the same custom object, Git may mark the `object-meta.xml` as conflicted. Resolve by opening the file, manually merging the `<fields>` sections, and keeping both fields. Use a merge tool like VS Code. A common mistake is using `git checkout --ours` and losing the other developer’s work. After this, you should be able to resolve a conflict in a custom object’s field definition without data loss.",
                            "whatToSearch": "Salesforce metadata merge conflict resolution",
                            "resources": []
                        }
                    ]
                },
                {
                    "title": "CI/CD Pipelines and Salesforce DevOps",
                    "description": "Automate testing and deployment using continuous integration and delivery pipelines. Integrate Salesforce CLI with GitHub Actions, Jenkins, or GitLab CI.",
                    "preparationIntro": {
                        "intro": "CI/CD pipelines run automated deployments every time you push code. They catch errors early and enforce quality gates.",
                        "points": [
                            "Run validation deployments on pull requests.",
                            "Automatically deploy to sandboxes after merging to main.",
                            "Use package promotion for production releases."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Set up a GitHub Actions pipeline for validation",
                            "description": "Create a `.github/workflows/validate.yml` file. In it, add a job that installs Salesforce CLI, authenticates to a Dev Hub (using JWT), creates a scratch org, deploys source, runs Apex tests, and tears down the org. Use GitHub Secrets to store consumer key, private key, and username. Run the workflow on every pull request. Check that it fails if tests fail. This exercise gives you a production‑ready CI pipeline. A common mistake is hard‑coding credentials – always use secrets.",
                            "whatToSearch": "Salesforce GitHub Actions CI scratch org",
                            "resources": []
                        },
                        {
                            "title": "Create a deployment pipeline to sandboxes",
                            "description": "Set up a second workflow that triggers when code is merged to `main`. This workflow deploys to a QA sandbox (not a scratch org). Authenticate using JWT to that sandbox. Run all tests, then if successful, deploy the source. After QA passes, promote to UAT sandbox manually or via a dispatch event. Document each stage. A common mistake is deploying to production directly from main without a manual approval gate. After this, you should be able to add a manual approval step in GitHub Actions using environment protection rules.",
                            "whatToSearch": "Salesforce CI CD pipeline multiple sandboxes",
                            "resources": []
                        }
                    ],
                    "whatToSearch": "Salesforce CI CD pipeline DevOps",
                    "resources": [],
                    "subtopics": [
                        {
                            "title": "Validation deployments vs destructive changes",
                            "description": "A validation deployment (`sf project deploy start --check-only`) validates metadata and runs tests without applying changes. Use it on pull requests. For destructive changes, you need a separate deployment with `destructiveChanges.xml`. Some CI tools combine them in one step. A common mistake is not running validation on every PR – you only catch failures at merge time. After this, you should be able to configure a CI job that validates, runs tests, and reports coverage.",
                            "whatToSearch": "Salesforce validation deploy check only",
                            "resources": []
                        },
                        {
                            "title": "Environment promotion and package versioning",
                            "description": "Instead of deploying source directly, promote a package version through environments. Create a package version in CI, install it in QA, then promote that same version to UAT and production. This guarantees that the exact same artifact is tested and released. Use `sf package version promote` to mark a version as released. A common mistake is rebuilding from source for each environment – which may produce different results. After this, you should be able to implement a pipeline that uses package versions instead of source deployment.",
                            "whatToSearch": "Salesforce package version promotion CI",
                            "resources": []
                        },
                        {
                            "title": "Monitoring and rollback strategies",
                            "description": "After deployment, monitor Apex jobs, flows, and user reports. Use Event Monitoring to detect errors. To roll back, deploy the previous package version or use destructive changes. Keep at least three previous package versions available. A common mistake is having no rollback plan – you must be able to revert within minutes. After this, you should be able to write a rollback script that installs a previous package version and runs sanity tests.",
                            "whatToSearch": "Salesforce deployment rollback package version",
                            "resources": []
                        }
                    ]
                },
                {
                    "title": "Sandboxes (Developer, Partial Copy, Full)",
                    "description": "Choose the right sandbox type for development, testing, and training. Understand refresh schedules, data seeding, and sandbox lifecycle.",
                    "preparationIntro": {
                        "intro": "Sandboxes are copies of your production org. They allow you to develop and test without risking live data.",
                        "points": [
                            "Developer sandboxes: metadata only, ideal for coding.",
                            "Partial Copy: includes sample data based on a template.",
                            "Full sandbox: exact replica of production (including all data)."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create and refresh a Developer sandbox",
                            "description": "In Setup, go to Sandboxes. Click 'Create Sandbox'. Choose 'Developer'. Name it 'Dev_MyFeature'. Wait for the sandbox to be created (may take a few minutes). Once ready, log in. Make a change (e.g., create a new custom field). Then refresh the sandbox: click 'Refresh' next to the sandbox name. After refresh, verify that your custom field is gone (because the sandbox was overwritten with production). This shows that refreshing erases all changes. A common mistake is not communicating with your team before a refresh – you will lose work. After this, you should be able to schedule regular refreshes and communicate them.",
                            "whatToSearch": "Salesforce developer sandbox create refresh",
                            "resources": []
                        },
                        {
                            "title": "Set up a Partial Copy sandbox with a data template",
                            "description": "Create a Partial Copy sandbox. Before creation, define a sandbox template (Setup > Sandbox Templates). Choose which objects to include and the number of records (e.g., 1000 Accounts). Apply filters like `WHERE AnnualRevenue > 1000000`. Then create the Partial Copy sandbox using that template. After creation, verify that only the filtered data appears. This is essential for testing with production‑like data without copying everything. A common mistake is not defining a template – the Partial Copy will have no data. After this, you should be able to create a template that copies only active customers.",
                            "whatToSearch": "Salesforce partial copy sandbox template",
                            "resources": []
                        }
                    ],
                    "whatToSearch": "Salesforce sandbox types developer partial full",
                    "resources": [],
                    "subtopics": [
                        {
                            "title": "Sandbox types and use cases",
                            "description": "Developer: metadata only, small storage, good for unit testing. Developer Pro: adds more storage and Apex test data. Partial Copy: metadata + sample data (configurable via template). Full: complete copy of production, including all data and storage. Use Full for performance testing and UAT. A common mistake is using a Developer sandbox to test a report that needs millions of records – you need a Full sandbox. After this, you should be able to match a testing phase to the right sandbox type.",
                            "whatToSearch": "Salesforce sandbox comparison use cases",
                            "resources": []
                        },
                        {
                            "title": "Sandbox refresh cadence and data retention",
                            "description": "Developer sandboxes can be refreshed daily, Partial Copy every 5 days, Full every 29 days. Refreshing deletes all changes in the sandbox and replaces with production metadata/data. Plan refreshes around sprints. For long‑running features, use source control to store changes and reapply after refresh. A common mistake is never refreshing sandboxes – they drift from production, causing deployment conflicts. After this, you should be able to set a refresh calendar for each sandbox.",
                            "whatToSearch": "Salesforce sandbox refresh limits",
                            "resources": []
                        },
                        {
                            "title": "Data masking in sandboxes",
                            "description": "Full sandboxes contain sensitive production data (PII). Enable sandbox data masking (Setup > Sandboxes > Data Mask) to obfuscate fields like name, email, phone. You can define custom masking rules (e.g., randomize emails). Masking happens automatically during refresh. A common mistake is forgetting to mask PII – this violates compliance. After this, you should be able to configure a masking rule for the Contact email field and verify that it changes after refresh.",
                            "whatToSearch": "Salesforce sandbox data masking PII",
                            "resources": []
                        }
                    ]
                }
            ]
        },
        {
            "section": 11,
            "title": "Security, Governance, and Best Practices",
            "description": "Secure your Salesforce org: secure coding, sharing enforcement, CRUD/FLS in code, audit trails, GDPR compliance, and code review tools.",
            "topics": [
                {
                    "title": "Secure Coding Practices",
                    "description": "Write Apex and LWC code that resists injection, XSS, and CSRF attacks. Protect secrets and validate inputs.",
                    "preparationIntro": {
                        "intro": "Secure coding prevents attackers from exploiting your code. Always treat user input as untrusted.",
                        "points": [
                            "Use bind variables in SOQL to prevent injection.",
                            "Escape output in LWC to prevent XSS.",
                            "Never hard‑code secrets – use Named Credentials."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Fix a SOQL injection vulnerability",
                            "description": "Take a vulnerable Apex method: `String name = ApexPages.currentPage().getParameters().get('name'); String query = 'SELECT Id FROM Account WHERE Name = \\'' + name + '\\''; Database.query(query);`. Refactor it to use a bind variable: `String query = 'SELECT Id FROM Account WHERE Name = :name'; Database.query(query);`. Test by passing a malicious input like `' OR Name LIKE '%` – the bind variable version will treat it as a literal string. This exercise shows how injection works and how to prevent it. A common mistake is using `escapeSingleQuotes()` – it's not enough for all cases. After this, you should be able to audit your dynamic SOQL queries and replace string concatenation with bind variables.",
                            "whatToSearch": "Salesforce SOQL injection bind variable fix",
                            "resources": []
                        },
                        {
                            "title": "Prevent XSS in Lightning Web Components",
                            "description": "Create an LWC that displays user‑supplied input. Use `innerHTML` directly: `this.template.querySelector('.output').innerHTML = userInput`. Then pass a malicious string like `<img src=x onerror=alert('XSS')>`. Observe the alert. Now refactor to use safe DOM methods: `this.template.querySelector('.output').textContent = userInput` or use `{userInput}` in the template (which auto‑escapes). LWC’s default template escaping protects against XSS, but `innerHTML` bypasses it. A common mistake is using `innerHTML` when `textContent` would work. After this, you should be able to sanitize user input using a library like `DOMPurify` if HTML is required.",
                            "whatToSearch": "Salesforce LWC XSS prevention innerHTML",
                            "resources": []
                        },
                        {
                            "title": "Store secrets securely with Named Credentials",
                            "description": "Hard‑code an API key in Apex: `String apiKey = 'sk_live_12345';`. Then replace it with a Named Credential. In Setup, create a Named Credential with label `ExternalAPI`, URL `https://api.example.com`, and set the API key in the password field (or OAuth). In Apex, call `req.setEndpoint('callout:ExternalAPI/orders')` and `req.setHeader('Authorization', 'Bearer {!$Credential.Password}')`. The password never appears in source code. A common mistake is committing secrets to Git – they remain in history forever. After this, you should be able to rotate a compromised key by updating the Named Credential without changing code.",
                            "whatToSearch": "Salesforce Named Credential API key secure",
                            "resources": []
                        }
                    ],
                    "whatToSearch": "Salesforce secure coding SOQL injection XSS",
                    "resources": [],
                    "subtopics": [
                        {
                            "title": "SOQL injection prevention",
                            "description": "SOQL injection occurs when user input is concatenated into a query string. Example: `' OR Name LIKE '%` can alter the query logic. Always use bind variables: `[SELECT Id FROM Account WHERE Name = :userInput]`. For dynamic SOQL (varying object/field names), use `escapeSingleQuotes()` on string parts, but still prefer bind variables for values. A common mistake is assuming `String.escapeSingleQuotes()` is sufficient – it only escapes single quotes, not other SQL characters. After this, you should be able to write a safe dynamic query that builds field names from a whitelist and uses bind variables for values.",
                            "whatToSearch": "Salesforce SOQL injection prevention bind variable",
                            "resources": []
                        },
                        {
                            "title": "Cross‑site scripting (XSS) protection",
                            "description": "XSS happens when untrusted data is rendered as HTML. In LWC, template expressions `{data}` automatically escape HTML entities. However, using `innerHTML` or `insertAdjacentHTML` bypasses this. Use `textContent` for plain text. For LWC components that need to render HTML, use `lightning-formatted-rich-text` or sanitize with `DOMPurify`. In Visualforce, use `HTMLENCODE` function. A common mistake is using `apex:outputText` without escaping. After this, you should be able to review your LWC components for any `innerHTML` usage and replace it with safer alternatives.",
                            "whatToSearch": "Salesforce LWC XSS escape output",
                            "resources": []
                        },
                        {
                            "title": "Secure integration secrets and certificates",
                            "description": "Never store passwords, API keys, or private keys in Apex code, custom settings, or custom metadata (they are visible in metadata exports). Use Named Credentials for HTTP callouts. For JWT, store the private key in a Named Credential of type 'Certificate'. For CI/CD, use environment variables or GitHub Secrets. Rotate secrets quarterly. A common mistake is storing a private key in a static resource – anyone with download access can get it. After this, you should be able to configure a Named Credential with OAuth 2.0 client credentials and test it.",
                            "whatToSearch": "Salesforce secure integration secrets Named Credential",
                            "resources": []
                        }
                    ]
                },
                {
                    "title": "Sharing and Visibility",
                    "description": "Control record access using OWD, role hierarchy, sharing rules, and Apex sharing. Use `with sharing`, `without sharing`, and `inherited sharing` correctly.",
                    "preparationIntro": {
                        "intro": "Sharing determines which records a user can see. OWD sets the baseline; sharing rules open access; Apex can enforce or bypass sharing.",
                        "points": [
                            "OWD is the most restrictive default.",
                            "Role hierarchy grants access to subordinates’ records.",
                            "Apex `with sharing` enforces record‑level security."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Compare with sharing vs without sharing",
                            "description": "Create two Apex classes: `public with sharing class SharingClass` and `public without sharing class NoSharingClass`. Both contain a method that queries `SELECT Id FROM Account` and returns the count. Run them as a user who has access to only 5 Accounts (e.g., due to OWD Private and role). The `with sharing` class returns 5; the `without sharing` returns all Accounts (system context). Then create a third class with `inherited sharing` and call it from a trigger (which runs in system context). The method will run without sharing. Call it from a Visualforce page (user context) – it will enforce sharing. This experiment shows how sharing keywords work. A common mistake is adding `with sharing` on a class that is called from a batch – the batch runs in system context unless you specify. After this, you should be able to choose the right sharing keyword for a service class.",
                            "whatToSearch": "Salesforce with sharing without sharing inherited",
                            "resources": []
                        },
                        {
                            "title": "Create a sharing rule and trace visibility",
                            "description": "Set OWD on a custom object to Private. Create two users in different roles. As user A, create a record. User B cannot see it. Then create a sharing rule: 'Share records from role A to role B' based on criteria (e.g., field value). After activation, user B can see the record. Use the 'Sharing' button on the record to see why access was granted (role hierarchy or sharing rule). This exercise teaches declarative sharing. A common mistake is creating a sharing rule that is too broad, exposing sensitive data. After this, you should be able to use the 'Sharing' related list to debug visibility issues.",
                            "whatToSearch": "Salesforce sharing rule trace visibility",
                            "resources": []
                        }
                    ],
                    "whatToSearch": "Salesforce sharing visibility Apex with sharing",
                    "resources": [],
                    "subtopics": [
                        {
                            "title": "Organization‑wide defaults (OWD) and role hierarchy",
                            "description": "OWD defines the baseline access for an object: Public Read/Write, Public Read Only, or Private. Role hierarchy automatically gives managers access to records owned by their subordinates. Use OWD Private for sensitive data (e.g., salary information). Role hierarchy cannot reduce access – it only adds. A common mistake is setting OWD to Public Read/Write when it should be Private, then trying to restrict with sharing rules (impossible). After this, you should be able to configure OWD for a custom object to be Private and then create a role hierarchy that grants access to managers.",
                            "whatToSearch": "Salesforce OWD role hierarchy sharing",
                            "resources": []
                        },
                        {
                            "title": "Apex sharing with `with sharing` keyword",
                            "description": "Classes declared `with sharing` enforce record‑level sharing for SOQL queries. Classes declared `without sharing` bypass sharing (system mode). `inherited sharing` runs with the sharing context of the calling code. Use `inherited sharing` for service classes that may be called from both triggers (system) and controllers (user). A common mistake is putting `with sharing` on a batch class – each batch chunk runs in system context anyway, so it has no effect. After this, you should be able to annotate a public API endpoint with `with sharing` to ensure users only see their own data.",
                            "whatToSearch": "Salesforce inherited sharing batch apex",
                            "resources": []
                        },
                        {
                            "title": "Programmatic sharing using share objects",
                            "description": "For dynamic sharing, you can insert records into a custom object’s share table (e.g., `MyObject__Share`). Set `UserOrGroupId` and `AccessLevel`. This is useful for approval processes or team‑based access. However, avoid doing this in triggers on high‑volume objects – it can cause massive sharing recalculation. Use criteria‑based sharing rules instead. A common mistake is inserting share records without deleting old ones, causing duplicates. After this, you should be able to write an Apex method that grants read access to a specific user for a specific record.",
                            "whatToSearch": "Salesforce Apex insert share object",
                            "resources": []
                        }
                    ]
                },
                {
                    "title": "CRUD/FLS Enforcement in Code",
                    "description": "Check object‑level (CRUD) and field‑level (FLS) permissions before performing DML. Use `stripInaccessible` and describe calls.",
                    "preparationIntro": {
                        "intro": "Apex runs in system mode by default. You must manually enforce CRUD and FLS to prevent data leaks.",
                        "points": [
                            "Use `Schema.sObjectType` describe methods to check permissions.",
                            "`stripInaccessible` removes inaccessible fields from query results.",
                            "User mode database operations (Winter ’24) enforce permissions automatically."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Add CRUD checks before DML",
                            "description": "Write an Apex method that updates a custom field on Account. Before the update, add: `if (!Schema.sObjectType.Account.isUpdateable()) { throw new AuraHandledException('You cannot update Accounts'); }`. For the specific field, add: `if (!Schema.sObjectType.Account.fields.MyField__c.isUpdateable()) { throw new AuraHandledException('You cannot update MyField'); }`. Then test with a user profile that has object update but field read‑only – the field check should throw. This ensures you don't expose a 'System Exception' to the user. A common mistake is checking only object permissions, not field permissions. After this, you should be able to write a utility method `checkUpdateAccess(SObject record)` that iterates over all fields being changed.",
                            "whatToSearch": "Salesforce Apex CRUD FLS check before DML",
                            "resources": []
                        },
                        {
                            "title": "Use stripInaccessible to filter query results",
                            "description": "Query all fields from Account: `List<Account> accs = [SELECT Id, Name, Phone, My_Sensitive_Field__c FROM Account];` But the user may not have access to `My_Sensitive_Field__c`. Use `Security.stripInaccessible(AccessType.READABLE, accs)` which returns a `StripInaccessibleResult` containing only the accessible fields. Then use `getRecords()` to get the safe list. A common mistake is assuming the query will fail if a field is inaccessible – it does not fail; the field is just null. This can cause logic errors. After this, you should be able to replace raw queries with `stripInaccessible` in all public APIs.",
                            "whatToSearch": "Salesforce stripInaccessible example",
                            "resources": []
                        }
                    ],
                    "whatToSearch": "Salesforce CRUD FLS enforcement Apex",
                    "resources": [],
                    "subtopics": [
                        {
                            "title": "CRUD checks using Schema describe",
                            "description": "Use `Schema.sObjectType.Account.isCreateable()`, `isReadable()`, `isUpdateable()`, `isDeletable()`. For fields: `Schema.sObjectType.Account.fields.Name.isAccessible()`, `isUpdateable()`. Describe calls are expensive; cache results in static maps. A common mistake is calling describe inside a loop – cache at class level. After this, you should be able to write a generic method that accepts an sObject type and field names and returns a map of accessible fields.",
                            "whatToSearch": "Salesforce Schema describe CRUD FLS",
                            "resources": []
                        },
                        {
                            "title": "User mode database operations",
                            "description": "Starting from API version 59.0 (Winter ’24), you can run DML and queries in user mode: `Database.update(records, AccessLevel.USER_MODE)`. This automatically enforces CRUD and FLS, and also applies sharing rules. Use it to replace manual checks in many cases. However, it doesn't work for all operations (e.g., `Database.upsert` with external IDs). A common mistake is mixing user mode and system mode in the same transaction – inconsistent behavior. After this, you should be able to convert a trigger to use `Database.update` with `AccessLevel.USER_MODE` to respect field permissions.",
                            "whatToSearch": "Salesforce user mode database operation",
                            "resources": []
                        },
                        {
                            "title": "Handling NoAccessException",
                            "description": "If you attempt to access a field without permission in Apex, Salesforce throws `System.NoAccessException`. Catch it and return a friendly error. For example, `try { String name = acc.Name; } catch (NoAccessException e) { throw new AuraHandledException('You cannot view Account name'); }`. Better to check permissions first to avoid exceptions. A common mistake is not catching the exception, causing the transaction to roll back silently. After this, you should be able to add a global exception handler in your REST services that converts `NoAccessException` to HTTP 403.",
                            "whatToSearch": "Salesforce NoAccessException handling",
                            "resources": []
                        }
                    ]
                },
                {
                    "title": "Audit Trails and Field History",
                    "description": "Track changes to records and system configuration. Use field history tracking, Setup Audit Trail, and Event Monitoring for compliance.",
                    "preparationIntro": {
                        "intro": "Audit trails help you meet compliance requirements and debug changes. Salesforce stores history for a limited time; export it for long‑term retention.",
                        "points": [
                            "Field history tracks changes to specific fields.",
                            "Setup Audit Trail logs admin changes.",
                            "Event Monitoring captures API and login events."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Enable field history and query it",
                            "description": "On a custom object, go to Object Manager > Fields & Relationships. Enable 'Track Field History' for two fields (e.g., Status, Amount). Update the object’s records a few times. Then run a SOQL query: `SELECT Id, Field, OldValue, NewValue, CreatedDate FROM MyObject__History`. This returns all tracked changes. Use it in a report. A common mistake is enabling history on too many fields – each tracked field consumes storage (up to 10 MB per field, but still limited). After this, you should be able to schedule a weekly export of history records using Data Export.",
                            "whatToSearch": "Salesforce field history tracking query",
                            "resources": []
                        },
                        {
                            "title": "Review Setup Audit Trail",
                            "description": "Go to Setup > Security > Setup Audit Trail. Click 'View Audit Trail'. You'll see a list of administrative changes (profile edits, permission changes, new fields) with timestamp and user. Export this as a CSV for compliance audits. A common mistake is assuming the audit trail keeps data forever – it only retains 6 months. Set up a scheduled export to an external system. After this, you should be able to identify who changed a specific permission set and when.",
                            "whatToSearch": "Salesforce Setup Audit Trail export",
                            "resources": []
                        }
                    ],
                    "whatToSearch": "Salesforce audit trail field history event monitoring",
                    "resources": [],
                    "subtopics": [
                        {
                            "title": "Field history tracking limits",
                            "description": "You can track up to 20 fields per object. History data is stored for 18 months (or 24 months for some editions). To extend retention, export history to an external data warehouse or Big Object. Use `MyObject__History` object in SOQL to access history. A common mistake is building a report on history for millions of records – reports time out. Use Batch Apex to process history. After this, you should be able to create a scheduled batch that archives history older than 12 months to a custom Big Object.",
                            "whatToSearch": "Salesforce field history retention limits",
                            "resources": []
                        },
                        {
                            "title": "Setup Audit Trail contents",
                            "description": "The Setup Audit Trail logs changes made via Setup, including profile modifications, permission set assignments, sharing rule changes, and Apex class deployments. It does NOT log record‑level changes (that's field history) nor changes made via API (use Event Monitoring). Each entry includes user, timestamp, action, and target. A common mistake is relying on Setup Audit Trail for API changes – it won't show them. After this, you should be able to differentiate between an admin change (logged) and an integration user change (needs Event Monitoring).",
                            "whatToSearch": "Salesforce Setup Audit Trail contents",
                            "resources": []
                        },
                        {
                            "title": "Event Monitoring for security events",
                            "description": "Event Monitoring (paid add‑on) provides event types like `LoginEvent`, `UriEvent`, `ApexExecutionEvent`, and `ReportEvent`. Use the `EventLogFile` object to query these events. For example, `SELECT CreatedDate, UserId, Status FROM LoginEvent WHERE Status = 'FAILED'`. This helps detect brute‑force attacks. A common mistake is not enabling Event Monitoring for critical objects – you need to turn it on in Setup. After this, you should be able to set up a dashboard that shows failed login attempts in the last 24 hours.",
                            "whatToSearch": "Salesforce Event Monitoring LoginEvent query",
                            "resources": []
                        }
                    ]
                },
                {
                    "title": "Compliance and Data Privacy (GDPR Overview)",
                    "description": "Understand GDPR, CCPA, and other privacy regulations. Implement data subject access requests (DSAR), consent management, and data retention policies.",
                    "preparationIntro": {
                        "intro": "Privacy regulations require you to provide access to, correct, or delete personal data upon request. Salesforce provides tools to help.",
                        "points": [
                            "Individual object stores consent.",
                            "Use the Data Export API for data portability.",
                            "Anonymous Apex can delete or anonymize data."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create a consent record for a Contact",
                            "description": "In Setup, enable the 'Individual Object' (Setup > Individual Object). Then, in Apex, create an `Individual` record linked to a Contact: `Individual indiv = new Individual(FirstName='John', LastName='Doe', ContactId=contactId); insert indiv;`. Then create a `Consent` record: `Consent consent = new Consent(IndividualId=indiv.Id, ConsentType='Marketing', Status='Given'); insert consent;`. Query the consent to verify. This shows how Salesforce models consent. A common mistake is not linking the Individual to a Contact – the consent won't apply. After this, you should be able to write a flow that captures consent on a web form and stores it.",
                            "whatToSearch": "Salesforce GDPR Individual object consent",
                            "resources": []
                        },
                        {
                            "title": "Perform a data subject access request (DSAR)",
                            "description": "When a user asks for all data you hold about them, you need to export records. Use the Data Export API to create a report of all objects related to that Individual. Write an Apex method that queries all objects with a foreign key to the Contact (or Individual) and writes the results to a CSV. Then encrypt and email the CSV to the requester. A common mistake is forgetting related data in files, activities, or custom objects. After this, you should be able to create a custom metadata type that lists all objects containing personal data and automate the export.",
                            "whatToSearch": "Salesforce DSAR export personal data",
                            "resources": []
                        }
                    ],
                    "whatToSearch": "Salesforce GDPR compliance data privacy",
                    "resources": [],
                    "subtopics": [
                        {
                            "title": "Individual object and consent management",
                            "description": "The Individual object (enabled in Setup) stores personal data like name, email, and data processing preferences. The Consent object links to Individual and records a person’s agreement for a specific purpose (e.g., marketing emails). Use flows or Apex to capture consent on forms. A common mistake is not checking consent before sending marketing emails – you can use Consent fields in email filters. After this, you should be able to build a checkbox on a Lead form that, when checked, creates a Consent record with status 'Given'.",
                            "whatToSearch": "Salesforce Individual object consent GDPR",
                            "resources": []
                        },
                        {
                            "title": "Right to erasure (deletion) of personal data",
                            "description": "When a person requests deletion, you must erase their data from all systems. In Salesforce, you can delete the Contact or Lead, but related records (cases, opportunities) may need to be anonymized instead of deleted (e.g., for financial audit). Use `Database.delete(contact, false)` to delete, but also anonymize foreign keys in child records. Write an anonymization batch that sets name fields to 'REDACTED', email to null, etc. A common mistake is hard‑deleting records that are subject to legal hold. After this, you should be able to implement a custom `AnonymizeContact` batch that preserves transaction history but removes PII.",
                            "whatToSearch": "Salesforce GDPR right to erasure anonymization",
                            "resources": []
                        },
                        {
                            "title": "Data portability and data retention",
                            "description": "Data portability (right to data) requires exporting personal data in a machine‑readable format (CSV, JSON). Use the Data Export Service or write a custom REST endpoint. For data retention, define a policy (e.g., delete inactive Contacts after 7 years). Implement a scheduled batch that checks `LastActivityDate` and either deletes or archives. A common mistake is having no retention policy – you accumulate stale data. After this, you should be able to create a retention rule that moves old records to a Big Object and deletes them from standard objects.",
                            "whatToSearch": "Salesforce data retention policy GDPR",
                            "resources": []
                        }
                    ]
                },
                {
                    "title": "Code Review and Static Analysis Tools",
                    "description": "Enforce code quality with PMD, ESLint, and peer reviews. Automate checks in CI pipelines to catch security and style issues early.",
                    "preparationIntro": {
                        "intro": "Static analysis tools automatically find bugs and security flaws. Code reviews catch logic errors and design issues.",
                        "points": [
                            "PMD for Apex: security rules, naming conventions, complexity.",
                            "ESLint for LWC: best practices, accessibility.",
                            "Review checklists: sharing, limits, bulk patterns."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Run PMD on an Apex class",
                            "description": "Install Salesforce CLI and the `sf scanner` plugin: `sf plugins install @salesforce/sfdx-scanner`. Run `sf scanner run -t force-app/main/default/classes/MyClass.cls -f json -o pmd-report.json`. Review the report. Fix a 'cognitive complexity' warning by splitting a method into smaller methods. Run again and verify the warning disappears. A common mistake is ignoring PMD warnings – they often indicate real issues. After this, you should be able to configure a pre‑commit hook that runs PMD and rejects commits with high‑severity violations.",
                            "whatToSearch": "Salesforce PMD sf scanner run",
                            "resources": []
                        },
                        {
                            "title": "Set up ESLint for LWC",
                            "description": "In your SFDX project, install ESLint: `npm init -y` and `npm install eslint @salesforce/eslint-plugin-lwc --save-dev`. Create an `.eslintrc.json` with `{\"extends\": [\"plugin:@salesforce/eslint-plugin-lwc/recommended\"]}`. Run `npx eslint force-app/main/default/lwc/**/*.js`. Fix any warnings (e.g., missing display density). A common mistake is not running ESLint on all LWC files – some issues only appear in specific components. After this, you should be able to integrate ESLint into your CI pipeline so that pull requests fail if linting errors exist.",
                            "whatToSearch": "Salesforce LWC ESLint setup",
                            "resources": []
                        }
                    ],
                    "whatToSearch": "Salesforce PMD ESLint code review checklist",
                    "resources": [],
                    "subtopics": [
                        {
                            "title": "PMD rulesets for Apex",
                            "description": "PMD has built‑in rules for Apex: `AvoidDebugStatements`, `AvoidGlobalModifier`, `CognitiveComplexity`, `OneMethodPerTestClass`, `SOQLInLoop`. You can customize the ruleset XML. Run PMD locally and in CI. A common mistake is running PMD with default rules (too strict) – create a balanced ruleset. After this, you should be able to create a ruleset that flags SOQL inside loops as an error but allows up to 5 debug statements.",
                            "whatToSearch": "Salesforce PMD ruleset apex custom",
                            "resources": []
                        },
                        {
                            "title": "Code review checklist for Salesforce",
                            "description": "A good checklist includes: Are all SOQL queries bulkified? Are there any hard‑coded IDs? Is sharing enforced (`with sharing`)? Are CRUD/FLS checks present? Are there appropriate test classes with negative scenarios? Does the code handle governor limits? Use this checklist in pull requests. A common mistake is reviewing only style, not logic. After this, you should be able to create a pull request template that includes these checklist items.",
                            "whatToSearch": "Salesforce code review checklist apex",
                            "resources": []
                        },
                        {
                            "title": "Pre‑commit hooks and CI integration",
                            "description": "Use Husky and lint‑staged to run PMD and ESLint before every commit. Example `package.json`: `\"husky\": {\"hooks\": {\"pre-commit\": \"lint-staged\"}}`, `\"lint-staged\": {\"*.cls\": [\"sf scanner run --target\"], \"*.js\": [\"eslint\"]}`. In CI (GitHub Actions), run the same commands and fail the build if violations are found. This catches issues early. A common mistake is running only in CI – developers get feedback too late. After this, you should be able to enforce that all code pushed to `main` passes static analysis.",
                            "whatToSearch": "Salesforce pre-commit hook PMD ESLint",
                            "resources": []
                        }
                    ]
                }
            ]
        },
        {
            "section": 12,
            "title": "Certifications (Recommended Path)",
            "description": "Plan your certification journey from Administrator through Platform Developer and advanced architect tracks. Validate your Salesforce skills with industry‑recognized credentials.",
            "topics": [
                {
                    "title": "Salesforce Certified Administrator",
                    "description": "Validate core admin skills: org setup, user management, security, automation, reports, and data management.",
                    "preparationIntro": {
                        "intro": "The Administrator credential proves you can configure and maintain a Salesforce org. It is the foundation for all other certifications.",
                        "points": [
                            "Covers security, objects, automation (Flows, validation rules), and reporting.",
                            "Requires hands‑on experience, not just theory.",
                            "Exam has 60 multiple‑choice questions; 105 minutes."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Complete the Admin Trailmix on Trailhead",
                            "description": "Go to Trailhead and search for 'Administrator Trailmix'. Complete all modules, including 'Data Security', 'Reports & Dashboards', and 'Flow Builder'. Each module takes 1‑2 hours. Use the hands‑on challenges to practice in a real org. After finishing, take the official practice test on Webassessor. Identify weak areas (e.g., sharing rules) and review the corresponding Trailhead modules again. A common mistake is memorizing answers instead of understanding concepts – the exam changes frequently. After this, you should be able to score at least 80% on the practice test before scheduling the real exam.",
                            "whatToSearch": "Salesforce Administrator certification exam guide",
                            "resources": []
                        },
                        {
                            "title": "Take a mock exam and review weak areas",
                            "description": "Purchase a mock exam from a reputable provider (e.g., Focus on Force, Quizlet). Simulate exam conditions: no interruptions, 105 minutes. After finishing, review every incorrect answer and read the explanation. For each missed topic, go back to the official Salesforce help documentation and build a small example in a sandbox (e.g., if you missed a question on permission sets, create a permission set and assign it to a user). Repeat this process until you consistently score above 85%. A common mistake is taking only one mock exam – take at least three different ones to cover all question patterns. After this, you should be able to identify which exam objectives (e.g., 'Salesforce Mobile App') need more study.",
                            "whatToSearch": "Salesforce Admin mock exam Focus on Force",
                            "resources": []
                        }
                    ],
                    "whatToSearch": "Salesforce Certified Administrator exam prep",
                    "resources": [],
                    "subtopics": [
                        {
                            "title": "Exam structure and objectives",
                            "description": "The Administrator exam has 60 scored questions (plus 5 unscored pretest questions). You have 105 minutes. Topics: Configuration and Setup (20%), Object Manager and Lightning App Builder (20%), Sales and Marketing Applications (15%), Service and Support Applications (15%), Productivity and Collaboration (10%), Data and Analytics Management (15%), and Workflow/Process Automation (5%). Passing score is 65%. A common mistake is underestimating the weight of Configuration and Setup – it is the largest section. After this, you should be able to download the exam guide from Salesforce and create a study plan that allocates time proportionally to each section.",
                            "whatToSearch": "Salesforce Admin exam guide weightage",
                            "resources": []
                        },
                        {
                            "title": "Hands‑on experience requirements",
                            "description": "Salesforce recommends 6–12 months of hands‑on admin experience before taking the exam. You should have created users, set up profiles and permission sets, built flows, created reports and dashboards, and managed data imports. Use a Developer Edition org to practice scenarios that are not available in your job (e.g., multi‑currency, territory management). A common mistake is taking the exam with only theoretical knowledge – scenario‑based questions will expose gaps. After this, you should be able to perform common admin tasks (create a validation rule, build a flow, set up a sharing rule) without looking up documentation.",
                            "whatToSearch": "Salesforce Admin hands-on practice",
                            "resources": []
                        },
                        {
                            "title": "Maintenance and recertification",
                            "description": "Salesforce certifications expire after one year. You must complete a maintenance module on Trailhead each release (Spring, Summer, Winter) to keep your certification active. Each module takes about 30 minutes. If you miss a maintenance window, you must retake the full exam. A common mistake is ignoring maintenance emails – set a calendar reminder for each release. After this, you should be able to check your certification status in Webassessor and complete a maintenance module within 30 days of release.",
                            "whatToSearch": "Salesforce certification maintenance Trailhead",
                            "resources": []
                        }
                    ]
                },
                {
                    "title": "Salesforce Certified Platform App Builder",
                    "description": "Demonstrate expertise in declarative app development: data modeling, UI customization, business logic, and security.",
                    "preparationIntro": {
                        "intro": "Platform App Builder focuses on clicks, not code. It covers custom objects, fields, relationships, page layouts, flows, and approvals.",
                        "points": [
                            "Build apps without Apex using Lightning App Builder and Flow.",
                            "Understand data modeling best practices (relationships, roll‑ups).",
                            "Exam includes scenario‑based questions on security and automation."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Build a complete declarative app from scratch",
                            "description": "In a Developer Edition org, create a custom object 'Project__c' with fields (Name, Status picklist, Start Date, End Date). Add a master‑detail relationship to Account. Build a screen flow that creates a Project and related Tasks. Create a report type that shows Projects with their parent Account. Build a Lightning record page with dynamic forms. Then add a validation rule that prevents end dates before start dates. Finally, create an approval process for Project budgets over $10,000. This end‑to‑end project covers all exam topics. A common mistake is focusing only on one area (e.g., flows) and neglecting data modeling. After this, you should be able to build a fully functional app without writing any Apex.",
                            "whatToSearch": "Salesforce Platform App Builder declarative app example",
                            "resources": []
                        },
                        {
                            "title": "Take the official practice exam and review data modeling",
                            "description": "Purchase the official practice exam from Webassessor or a third‑party provider. Pay special attention to data modeling questions: relationship types (lookup vs master‑detail), roll‑up summary fields, and schema builder. For every question you miss, build a small example in a sandbox. For instance, if you miss a question about cascade delete, create a master‑detail and a lookup relationship and test deleting the parent. This active learning solidifies concepts. A common mistake is treating data modeling as theoretical – you must practice. After this, you should be able to model a many‑to‑many relationship using a junction object without hesitation.",
                            "whatToSearch": "Salesforce Platform App Builder data modeling practice",
                            "resources": []
                        }
                    ],
                    "whatToSearch": "Salesforce Platform App Builder certification prep",
                    "resources": [],
                    "subtopics": [
                        {
                            "title": "Exam topics and weightage",
                            "description": "The exam has 60 questions, 105 minutes. Topics: Data Modeling and Management (25%), Security (15%), Business Logic and Process Automation (30%), User Interface (15%), App Deployment (15%). The heaviest sections are Data Modeling and Business Logic. You must know when to use a roll‑up summary vs a formula field, and when to use a before‑save flow vs an after‑save flow. A common mistake is underestimating the 'App Deployment' section (change sets, packages). After this, you should be able to list all metadata types that can be deployed with change sets.",
                            "whatToSearch": "Salesforce Platform App Builder exam guide",
                            "resources": []
                        },
                        {
                            "title": "Flow mastery for App Builder",
                            "description": "You are expected to build flows fluently: screen flows, record‑triggered flows, scheduled flows. Know how to use loops, collections, fault paths, and subflows. Practice converting a Process Builder process into a flow. Understand the difference between before‑save and after‑save flows. A common mistake is relying on Process Builder (legacy) in the exam – the exam focuses on Flow. After this, you should be able to build a record‑triggered flow that updates parent records using a collection of IDs and a single update element.",
                            "whatToSearch": "Salesforce Platform App Builder flow examples",
                            "resources": []
                        },
                        {
                            "title": "Security and sharing for app builders",
                            "description": "You must understand profiles, permission sets, OWD, sharing rules, and record types. Know how to give a user access to a specific set of records using criteria‑based sharing rules. Understand that field‑level security (FLS) overrides page layouts. A common mistake is assuming that hiding a field on a page layout also hides it from reports – it does not; you need FLS. After this, you should be able to design a security model where a custom object is Private by default, but managers see all records in their department via a role hierarchy.",
                            "whatToSearch": "Salesforce Platform App Builder security sharing",
                            "resources": []
                        }
                    ]
                },
                {
                    "title": "Salesforce Certified Platform Developer I",
                    "description": "Prove your ability to build custom business logic using Apex, triggers, SOQL, and Lightning Web Components.",
                    "preparationIntro": {
                        "intro": "Platform Developer I is the entry‑level developer certification. It covers Apex, triggers, testing, SOQL, SOSL, and basic LWC.",
                        "points": [
                            "Write safe, bulk‑safe triggers and Apex classes.",
                            "Create unit tests with at least 75% coverage.",
                            "Build simple Lightning Web Components that call Apex."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Write a bulk‑safe trigger and test it",
                            "description": "Create an Apex trigger on Account that updates a custom field 'Total_Contacts__c' with the count of related Contacts. Bulkify it: collect all Account IDs, query Contacts in one query, build a map, then update. Write a test class that inserts 200 Accounts and 200 Contacts, then asserts the field is correct. Run the test and check coverage (should be 100% for that trigger). This exercise mirrors real exam tasks. A common mistake is writing a trigger that works for 1 record but fails for 200 – the exam will test bulk scenarios. After this, you should be able to explain the difference between `Trigger.new` and `Trigger.old` and when to use each.",
                            "whatToSearch": "Salesforce PD1 bulk trigger test example",
                            "resources": []
                        },
                        {
                            "title": "Build an LWC that calls an Apex method",
                            "description": "Create an LWC that displays a list of Accounts. Use `@wire` to call an Apex method marked `@AuraEnabled(cacheable=true)`. Add a button that calls an imperative Apex method to update a field, then use `refreshApex` to reload the data. Write a Jest test for the LWC. This covers the LWC portion of the exam. A common mistake is forgetting `cacheable=true` – the wire adapter will not work. After this, you should be able to pass a parameter from LWC to Apex and handle the response.",
                            "whatToSearch": "Salesforce PD1 LWC Apex wire imperative",
                            "resources": []
                        }
                    ],
                    "whatToSearch": "Salesforce Platform Developer I certification prep",
                    "resources": [],
                    "subtopics": [
                        {
                            "title": "Exam outline and key topics",
                            "description": "The exam has 60 questions, 105 minutes. Topics: Apex (35%), Testing and Debugging (15%), SOQL and SOSL (20%), Lightning Components (15%), Process Automation (10%), and Integration (5%). You must know: `List`, `Map`, `Set`, `for` loops, DML statements, exception handling, `Test.startTest()/stopTest()`, `@isTest`, querying parent‑child relationships, and basic LWC decorators (`@api`, `@wire`). A common mistake is spending too little time on LWC – it now appears more frequently. After this, you should be able to write a SOQL query with a parent‑child subquery and access the child records in Apex.",
                            "whatToSearch": "Salesforce PD1 exam guide topics",
                            "resources": []
                        },
                        {
                            "title": "Governor limits in the exam",
                            "description": "You will be tested on governor limits: maximum SOQL queries (100), DML rows (10,000), heap size (6 MB), CPU time (10,000 ms). You must identify code that violates limits. For example, a loop that contains a SOQL query will exceed the 100 query limit if the loop runs more than 100 times. Practice identifying such patterns. A common mistake is thinking that a single query inside a loop is acceptable if the loop runs only 10 times – the exam considers best practices, not just absolute limits. After this, you should be able to refactor a method that uses a query inside a loop into a bulkified version.",
                            "whatToSearch": "Salesforce PD1 governor limits questions",
                            "resources": []
                        },
                        {
                            "title": "Testing best practices for PD1",
                            "description": "You must write unit tests that cover positive and negative scenarios. Use `Test.startTest()` and `Test.stopTest()` to reset governor limits. Use `System.assert()` to validate outcomes. Mock callouts with `HttpCalloutMock`. Avoid `@isTest(SeeAllData=true)`. A common mistake is writing tests that only achieve coverage but do not assert anything – such tests will not help in the exam scenarios. After this, you should be able to write a test that verifies a validation rule prevents saving a record with invalid data.",
                            "whatToSearch": "Salesforce PD1 unit test best practices",
                            "resources": []
                        }
                    ]
                },
                {
                    "title": "Salesforce Certified Platform Developer II",
                    "description": "Advanced certification for experienced developers. Covers design patterns, performance, integration, security, and complex Apex.",
                    "preparationIntro": {
                        "intro": "Platform Developer II is for developers with 2+ years of experience. It requires deep knowledge of Apex, triggers, asynchronous processing, and integration patterns.",
                        "points": [
                            "Design patterns (service layer, selector, domain).",
                            "Performance tuning and large data volumes.",
                            "Advanced security (cryptography, sharing)."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Implement a service layer with dependency injection",
                            "description": "Create an interface `ICalculationService` with a method `calculate(Decimal input)`. Implement a real service and a mock service. In a trigger, inject the service via a setter (or use a factory). Write a test that injects the mock service and verifies behavior without hitting the database. This exercise teaches design patterns that are essential for PDII. A common mistake is hard‑coding dependencies, making testing impossible. After this, you should be able to refactor a monolithic trigger handler into a service class with injected dependencies.",
                            "whatToSearch": "Salesforce PDII service layer dependency injection",
                            "resources": []
                        },
                        {
                            "title": "Optimize a slow batch job using selective queries",
                            "description": "Write a batch Apex that processes 1 million records. Use `Database.getQueryLocator` with a query that filters on an indexed field. Add `System.debug` to log execution time. Then modify the query to be non‑selective (e.g., `WHERE Name LIKE '%a%'`) and observe the performance difference. Use the Query Plan tool to check selectivity. This exercise mimics real PDII performance questions. A common mistake is assuming all queries perform the same – selective queries are critical for large data volumes. After this, you should be able to identify a non‑selective query by looking at its execution plan.",
                            "whatToSearch": "Salesforce PDII batch selective query",
                            "resources": []
                        }
                    ],
                    "whatToSearch": "Salesforce Platform Developer II certification prep",
                    "resources": [],
                    "subtopics": [
                        {
                            "title": "Exam structure and advanced topics",
                            "description": "The PDII exam has 60 questions, 105 minutes. Topics: Architecture (15%), Logic and Process Automation (30%), Integration (15%), Testing (15%), Debugging and Performance (15%), Security (10%). You need to know: Batch Apex, Queueable, Platform Events, Change Data Capture, HTTP callouts, `stripInaccessible`, custom permissions, and mocking frameworks. A common mistake is underestimating integration topics – you must know REST and SOAP API patterns. After this, you should be able to explain the difference between `@future` and Queueable and when to use each.",
                            "whatToSearch": "Salesforce PDII exam guide topics",
                            "resources": []
                        },
                        {
                            "title": "Performance and large data volume strategies",
                            "description": "You will be tested on LDV (large data volume) patterns: skinny tables, custom indexes, selective filters, and asynchronous processing. Understand when to use `LIMIT` and `OFFSET`, and when to use a query locator with `WHERE CreatedDate > :lastRun`. Know how to avoid full table scans. A common mistake is thinking that adding an index automatically solves performance – the query must still be selective. After this, you should be able to design a data archival process that moves old records to a Big Object.",
                            "whatToSearch": "Salesforce PDII large data volume performance",
                            "resources": []
                        },
                        {
                            "title": "Advanced security for developers",
                            "description": "You must know how to encrypt data at rest (shield platform encryption), implement crypto in Apex (`Crypto` class), and use `Database.encrypt`/`decrypt`. Also, understand how to enforce sharing in Apex with `with sharing` and `Security.stripInaccessible`. A common mistake is assuming that `with sharing` is sufficient for field‑level security – it is not. After this, you should be able to write a method that encrypts a social security number before storing it and decrypts it on read, while checking FLS.",
                            "whatToSearch": "Salesforce PDII encryption Crypto class",
                            "resources": []
                        }
                    ]
                },
                {
                    "title": "Advanced Certifications (e.g., Integration Architect, Application Architect)",
                    "description": "Architect‑level certifications for enterprise design. Validate your ability to design scalable, secure, and integrated solutions.",
                    "preparationIntro": {
                        "intro": "Architect certifications require multiple prerequisite certifications and deep experience. They focus on governance, integration, data strategy, and solution architecture.",
                        "points": [
                            "Application Architect requires Platform Developer I, App Builder, and Data Architecture & Management Designer.",
                            "Integration Architect requires Integration Architecture Designer and System Architect.",
                            "All architect exams include scenario‑based questions and a review board (for Certified Technical Architect)."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Map your certification path to Application Architect",
                            "description": "Go to the Salesforce Architect Certification page. List the required certifications: Platform App Builder, Platform Developer I, Data Architecture & Management Designer, Sharing & Visibility Designer, and Development Lifecycle & Deployment Designer. Check your current certifications and identify gaps. Create a study plan for each missing designer certification (each has 45‑60 questions). For example, for Data Architecture & Management Designer, focus on master‑detail vs lookup, external objects, big objects, and multi‑org strategies. A common mistake is skipping the designer certifications – they are mandatory. After this, you should be able to draw a roadmap with estimated completion dates for each exam.",
                            "whatToSearch": "Salesforce Application Architect certification path",
                            "resources": []
                        },
                        {
                            "title": "Practice integration scenario questions",
                            "description": "For Integration Architect, you need to solve complex integration scenarios. Download the Integration Architecture Designer exam guide. Practice scenarios like: 'A retail company uses Salesforce, an ERP, and a payment gateway. They need real‑time inventory updates and order creation. Design an integration architecture.' Draw your solution with OAuth, platform events, and middleware. Compare with official patterns. A common mistake is choosing the wrong integration pattern (e.g., real‑time callout for a batch job). After this, you should be able to select between synchronous callout, event‑driven, and batch patterns for a given set of requirements.",
                            "whatToSearch": "Salesforce Integration Architect scenario practice",
                            "resources": []
                        }
                    ],
                    "whatToSearch": "Salesforce Integration Architect Application Architect certification",
                    "resources": [],
                    "subtopics": [
                        {
                            "title": "Architect certification hierarchy",
                            "description": "There are four architect domains: Application Architect (functional and technical), System Architect (platform, identity, security), Integration Architect, and Data Architect. To become a Certified Technical Architect (CTA), you need to pass the review board. Each architect certification has prerequisites. For example, Integration Architect requires Integration Architecture Designer and System Architect (or Application Architect + Integration Designer). A common mistake is taking the wrong order – some certifications require others. After this, you should be able to navigate the architect pyramid on Salesforce’s certification website and list the exams you need for your target role.",
                            "whatToSearch": "Salesforce architect certification pyramid",
                            "resources": []
                        },
                        {
                            "title": "Review board for CTA",
                            "description": "The Certified Technical Architect (CTA) is the highest Salesforce certification. It requires passing a multiple‑choice exam (the 'Architect Journey') and then a four‑hour review board where you present a solution to a panel of architects. You must design a scalable, secure, and integrated architecture on the spot. A common mistake is underestimating the preparation – you need months of mock boards. After this, you should be able to describe the four pillars of the review board: analysis, architecture, governance, and communication.",
                            "whatToSearch": "Salesforce CTA review board preparation",
                            "resources": []
                        },
                        {
                            "title": "Designer certifications as stepping stones",
                            "description": "Before architect certifications, you must pass 'Designer' exams: Data Architecture & Management Designer, Sharing & Visibility Designer, Development Lifecycle & Deployment Designer, etc. Each focuses on a specific domain. For example, Sharing & Visibility Designer covers role hierarchy, sharing rules, Apex sharing, and territory management. These exams are multiple‑choice and shorter (45 questions, 75 minutes). A common mistake is jumping to architect exams without taking designers – you will lack depth. After this, you should be able to pass the Data Architecture & Management Designer exam by mastering external objects, big objects, and multi‑org data sync.",
                            "whatToSearch": "Salesforce designer certifications study guide",
                            "resources": []
                        }
                    ]
                }
            ]
        }
    ]
};
