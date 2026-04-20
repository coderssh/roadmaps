import { Roadmap } from '@/types/roadmap';

export const powerbiRoadmap: Roadmap = {
    slug: 'powerbi',
    title: 'Power BI (BI Analyst) Roadmap',
    description:
        'Master Power BI for BI and data analyst roles: Power Query, data modeling, DAX, dashboards, and the Power BI service. This 10-week roadmap uses clear steps and real-world style projects—not fluff.',
    type: 'technology',
    introduction: {
        whatIs: 'Power BI is Microsoft\'s business analytics and visualization platform. It lets you connect to data sources, transform and model data with Power Query and DAX, build interactive reports and dashboards, and share insights across your organization. Power BI Desktop is the free authoring tool; the Power BI service hosts and distributes reports in the cloud.',
        whyNeeded: 'Business Intelligence (BI) skills are in high demand. Power BI is widely used in enterprises for reporting, self-service analytics, and data-driven decision making. Learning Power BI opens roles as a BI Analyst, Data Analyst, or Report Developer. It integrates with Excel, Azure, and Microsoft 365, making it a core tool in data-heavy organizations.',
        technologies: ['Power Query & ETL', 'Data Modeling & DAX', 'Reports & Visualizations', 'Power BI Service', 'Data Refresh & Performance'],
        introStatement: 'Follow this 10-week roadmap from Power BI basics to advanced DAX, report design, service deployment, and best practices—with preparation steps, extended descriptions, and Perplexity links for each topic.',
    },
    seo: {
        title: 'Power BI (BI Analyst) Roadmap 2026: Zero to Industry-Ready | Coders.sh',
        description:
            'Master Power BI for BI and data analyst roles: Power Query, data modeling, DAX, dashboards, and the Power BI service. This 10-week roadmap uses clear steps and real-world style projects—not fluff.',
        keywords: [
            'Power BI roadmap 2026',
            'Power BI roadmap',
            'learn Power BI',
            'Microsoft Power BI',
            'Power BI learning path',
            'BI Analyst roadmap',
            'Power BI data analyst',
            'DAX Power BI',
            'Power Query tutorial',
            'Power BI Desktop',
            'Power BI service',
            'Power BI dashboards',
            'Power BI semantic model',
            'PL-300 Power BI',
            'Power BI certification path',
            'Microsoft Fabric Power BI',
            'business intelligence roadmap',
            'data visualization Power BI',
        ],
        timeRequired: 'P10W',
        educationalLevel: 'Beginner to Intermediate',
        dateModified: '2026-03-28',
        author: 'Coders.sh',
        coursePrerequisites: [{ name: 'SQL Roadmap', roadmapSlug: 'sql' }],
        faqs: [
            {
                question: 'What is Power BI?',
                answer:
                    'Power BI is Microsoft’s BI and visualization platform: connect sources, shape data in Power Query, model relationships, write DAX measures, and publish interactive reports. Use Desktop to build; the Power BI service handles sharing, refresh, and collaboration.',
            },
            {
                question: 'Who is this Power BI roadmap for?',
                answer:
                    'Beginners through experienced Excel users and career switchers targeting BI Analyst, Data Analyst, or report developer roles—anyone who needs dashboards and clear metrics, not just charts.',
            },
            {
                question: 'What exactly is Power BI used for in real jobs?',
                answer:
                    'Teams use it for sales, finance, operations, and marketing KPIs—replacing static spreadsheets with refreshable dashboards and governed reports so leaders see one version of the truth.',
            },
            {
                question: 'How long does it realistically take to learn Power BI?',
                answer:
                    'Basic reports often appear within a few weeks; solid modeling and DAX usually need one to two months of practice. Speed depends on SQL or Excel background and how often you use real data.',
            },
            {
                question: 'Do I need Excel before learning Power BI?',
                answer:
                    'No, but tables, pivot tables, and simple formulas transfer well to Power Query and DAX. You can still start from zero and follow this roadmap step by step.',
            },
            {
                question: 'Is DAX hard to learn?',
                answer:
                    'DAX syntax is manageable; filter context is the hard part. Most jobs need solid basics, not exotic patterns—build measures on real reports and complexity grows naturally.',
            },
            {
                question: 'Do I need SQL to use Power BI?',
                answer:
                    'Not to start—Power Query covers a lot—but SQL helps with databases, performance, and job descriptions. Many analyst roles expect both; pair this roadmap with SQL practice when you can.',
            },
            {
                question: 'What skills should I focus on first in Power BI?',
                answer:
                    'Connect data, clean it in Power Query, model relationships, then add simple visuals and basic measures. Accurate data and clear metrics beat decorative charts every time.',
            },
            {
                question: 'Do I need to learn everything in the Power BI roadmap?',
                answer:
                    'No—use it as a map. Prioritize reporting, core DAX, and service basics for most roles; leave optimization and heavy governance until your job needs them.',
            },
            {
                question: 'Is Power BI enough to get a data analyst job?',
                answer:
                    'It is often required but rarely sufficient. Expect interviews to touch SQL, communication, and basic analytics; combine Power BI with projects you can explain end to end.',
            },
            {
                question: 'What kind of projects should I build while learning Power BI?',
                answer:
                    'Mirror real work: sales or revenue trends, costs, cohorts, or operational KPIs. Show a clean model, a handful of trusted measures, and a short narrative—not ten unrelated charts.',
            },
            {
                question: 'Can I learn Power BI without a technical background?',
                answer:
                    'Yes—it targets business users as well as engineers. Curiosity about the data and consistent practice matter more than prior coding experience.',
            },
            {
                question: 'Is Power BI better than Tableau for beginners?',
                answer:
                    'Often yes for Microsoft-heavy teams: free Desktop, Excel overlap, and broad hiring demand. Tableau remains strong; choose based on your target employers and stack.',
            },
            {
                question: 'What should I know before applying for Power BI jobs?',
                answer: 'Before applying for jobs, you should be comfortable with Power BI Desktop, Power Query, basic to intermediate DAX, data modeling, and dashboard design. You should also be able to explain your reports, the business logic behind your measures, and the decisions your dashboards support.'
            }
        ],
    },
    goalWhy: {
        'frontend-dev': 'For frontend developers, Power BI is not required. Frontend roles focus on UI, UX, performance, accessibility, and frontend architecture. Power BI is a business intelligence tool used for reporting and analytics, not for building user-facing application interfaces. Learning Power BI will not significantly improve your frontend development skills or job prospects unless you are explicitly working on internal analytics dashboards. Frontend developers should prioritize frameworks, state management, performance optimization, and design systems instead of Power BI.',
        'backend-dev': 'For backend developers, Power BI is not required. Backend engineering focuses on APIs, databases, system design, scalability, and performance. Power BI sits at the reporting layer and is typically handled by analysts or BI developers. Backend developers do not need to build dashboards or write DAX. Unless your role specifically involves supporting analytics teams or data platforms, learning Power BI does not add meaningful value. Backend developers should focus on SQL, system design, caching, queues, and data modeling at the database level.',
        'fullstack-dev': 'For fullstack developers, Power BI is usually not required. Fullstack roles focus on delivering application features across frontend and backend systems. Power BI is used for business reporting rather than product features. However, in some organizations, fullstack developers support internal admin panels or reporting tools. In those cases, basic familiarity with Power BI can help, but it is not a core skill. Fullstack developers should only consider Power BI if their role explicitly involves analytics dashboards or reporting workflows.',
        'mobile-dev': 'For mobile developers, Power BI is not required. Mobile development centers on platform APIs, performance, offline support, and user experience. Power BI is not used to build mobile apps or mobile UIs. While Power BI dashboards can be viewed on mobile devices, mobile developers are not responsible for creating or managing them. Learning Power BI will not improve mobile development skills and should not be a priority unless your role directly involves analytics or BI teams.',
        'data-analyst': 'For data analysts, Power BI is a core and highly relevant skill. Many data analyst roles use Power BI daily for cleaning data, modeling relationships, writing DAX measures, and building dashboards for stakeholders. You do not need deep engineering or platform administration knowledge, but you must be strong in fundamentals. This roadmap is primarily designed for data analysts who want to move from raw data to clear, decision-ready insights using Power BI.',
        'data-engineer': 'For data engineers, Power BI is not required. Data engineers focus on pipelines, data quality, orchestration, and storage systems. Power BI is a downstream consumer of engineered data, not a tool data engineers work with regularly. Some familiarity can help when supporting analysts, but learning Power BI deeply does not align with core data engineering responsibilities. Data engineers should prioritize SQL, ETL tools, distributed systems, and data modeling instead.',
        'ml-engineer': 'For ML engineers, Power BI is not required. Machine learning roles focus on model development, training, evaluation, and deployment. Power BI is sometimes used to visualize model outputs, but this is usually handled by analysts or BI teams. Learning Power BI provides limited value compared to improving ML, statistics, and deployment skills. ML engineers should only learn Power BI if they are expected to present model results directly to business stakeholders.',
        'frontend-interviews': 'For frontend interviews, Power BI knowledge is not expected. Interviewers evaluate frontend fundamentals such as JavaScript, frameworks, performance, and UI architecture. Power BI is unrelated to frontend interview requirements and will not improve your interview outcomes. Time is better spent strengthening frontend-specific skills and system design at the UI level.',
        'backend-interviews': 'For backend interviews, Power BI knowledge is not expected. Backend interviews focus on APIs, databases, scalability, and system design. Power BI sits outside the backend interview scope. Learning Power BI will not help you answer backend interview questions and should not be treated as a preparation topic.',
        'data-interviews': 'For data interviews, Power BI is often relevant but not always mandatory. Many data roles expect familiarity with at least one BI tool. This roadmap helps candidates focus on Power BI skills that interviewers care about—data modeling, meaningful metrics, and clear insights—without overemphasizing advanced or irrelevant features.'
    },
    sections: [
        // =========================================================================
        // PHASE 1: POWER BI BASICS (Weeks 1-4)
        // =========================================================================
        {
            "section": 1,
            "title": "Power BI Fundamentals",
            "description": "Introduction to Business Intelligence and Power BI",
            "topics": [
                {
                    "title": "Getting started with Power BI",
                    "goals": ["data-analyst", "data-interviews"],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": ["Understanding Power BI Architecture", "Hands-On Power BI Setup", "Building Your First Report"],
                    "whatToSearch": "Power BI overview business intelligence platform",
                    "preparationIntro": {
                        "intro": "Power BI is Microsoft's platform for business analytics. Before building reports, understand what it is, why organizations use it, and what you can build—dashboards, reports, and data-driven insights.",
                        "points": [
                            "Power BI connects to many data sources (Excel, databases, web).",
                            "You transform data with Power Query and model it with relationships and DAX.",
                            "Reports and dashboards are built in Power BI Desktop and shared via the Power BI service."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Read the Power BI overview and compare Desktop vs service",
                            "description": "Open the official Microsoft Power BI overview page. Read the sections that explain what Power BI is, the difference between Power BI Desktop (the free authoring tool) and the Power BI service (the cloud platform for sharing and collaboration). Pay special attention to the diagram showing how data flows from sources into Desktop, then to the service, and finally to dashboards and reports. After reading, write down in your own words the three main stages of a Power BI workflow: connect and transform, model and visualize, publish and share. This exercise ensures you understand where each component fits before you start building anything.",
                            "whatToSearch": "Power BI overview Desktop service comparison",
                            "resources": [
                                {
                                    "title": "Power BI overview",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/fundamentals/power-bi-overview"
                                }
                            ]
                        },
                        {
                            "title": "Explore real-world Power BI use cases and choose a project idea",
                            "description": "Visit the GeeksforGeeks article on Power BI use cases. Read through examples such as sales dashboards, financial reports, operational KPIs, and customer analytics. As you read, think about a dataset you have access to or a business problem you'd like to solve. For instance, if you work in sales, imagine building a dashboard that shows monthly revenue by region. Write down one specific use case you want to build as your first project. This step gives you a concrete goal that will keep you motivated throughout the learning process.",
                            "whatToSearch": "Power BI use cases dashboards examples",
                            "resources": [
                                {
                                    "title": "Use Cases",
                                    "url": "https://www.geeksforgeeks.org/power-bi-use-cases/"
                                }
                            ]
                        },
                        {
                            "title": "Verify system requirements and download Power BI Desktop",
                            "description": "Check the official Microsoft documentation for Power BI Desktop system requirements. Ensure your Windows machine meets the minimum specifications (Windows 8.1 or later, at least 4 GB RAM, 1 GB free disk space). If your OS is compatible, download the installer from the official Microsoft link. Run the installer and follow the prompts. When asked to sign in, you can use a work or school account if you have one, or skip sign‑in for now. After installation, launch the application and confirm it opens without errors. This step guarantees your environment is ready for the hands‑on exercises that follow.",
                            "whatToSearch": "Power BI Desktop system requirements install",
                            "resources": [
                                {
                                    "title": "Get Power BI Desktop",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/fundamentals/desktop-get-the-desktop"
                                }
                            ]
                        },
                        {
                            "title": "Map Power BI components to a real-world business workflow",
                            "description": "Open a blank document or whiteboard. Draw a simple diagram that maps the Power BI components you've learned about to a business scenario. Label three sections: 'Data Sources' (list Excel, SQL Server, etc.), 'Power BI Desktop' (write 'Transform, Model, Visualize'), and 'Power BI Service' (write 'Publish, Share, Collaborate'). Under each, note what happens. For example, under 'Power BI Desktop', add bullet points: 'Connect to sales data', 'Clean data with Power Query', 'Create relationships', 'Build a revenue chart'. Then imagine you are a sales manager: write a short paragraph describing how you would use this workflow to share a monthly sales report with your team. This step solidifies the conceptual framework before you touch the software.",
                            "whatToSearch": "Power BI workflow diagram example",
                            "resources": []
                        },
                        {
                            "title": "Research the benefits of Power BI for a specific job role",
                            "description": "Go to the official Power BI website's 'What is Power BI?' page. Read the sections that explain why organizations adopt Power BI. Then, search for job descriptions for roles like 'Data Analyst' or 'BI Analyst' on LinkedIn or Indeed. Look for mentions of Power BI. Note down at least three benefits that are highlighted in the job ads (e.g., 'self‑service analytics', 'integration with Microsoft 365', 'real‑time dashboards'). Write a one‑paragraph summary explaining how these benefits align with the responsibilities of a BI Analyst. This preparation helps you connect the tool to career outcomes.",
                            "whatToSearch": "Why use Power BI benefits business intelligence",
                            "resources": [
                                {
                                    "title": "Why Power BI",
                                    "url": "https://powerbi.microsoft.com/en-us/what-is-power-bi/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "List five concrete deliverables you can build with Power BI",
                            "description": "Use the GeeksforGeeks 'Use Cases' article and the Microsoft documentation to identify five types of outputs you can create with Power BI. For each, write one sentence describing what it does. Examples: 'Sales dashboard – shows revenue by region, product, and month with filters.' 'Financial report – displays profit and loss statements with variance analysis.' 'Operational KPI card – shows current inventory turnover with a gauge visual.' 'Executive summary – combines key metrics into a single page with bookmarks.' 'Embedded analytics – integrates a report into a company intranet.' After listing them, pick one that interests you most and explain why in two sentences. This step gives you a tangible list of goals to aim for as you progress.",
                            "whatToSearch": "What can you do with Power BI reports dashboards",
                            "resources": [
                                {
                                    "title": "Use Cases",
                                    "url": "https://www.geeksforgeeks.org/power-bi-use-cases/",
                                    "type": "article"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "What is Power BI?",
                            "url": "https://learn.microsoft.com/en-us/power-bi/fundamentals/power-bi-overview",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "What is Power BI?",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Explaining Power BI Architecture", "Differentiating Desktop and Service", "Identifying Core Components"],
                            "description": "Power BI is Microsoft's business analytics platform that lets you connect to hundreds of data sources, transform messy data into clean structures, build interactive reports, and share them across your organization. The platform splits into two main parts: Power BI Desktop, a free Windows application where you do the heavy lifting—connecting, shaping, modeling, and visualizing—and the Power BI service, a cloud-based workspace where you publish finished reports, create dashboards, set up scheduled refresh, and collaborate with colleagues. Think of Desktop as your workshop and the service as your gallery. If you only use Desktop, you're building in isolation; publishing to the service unlocks sharing, alerts, and mobile access. A common mistake is trying to share reports directly from Desktop—you must publish first. After studying this subtopic, you should be able to explain the difference between Desktop and service and describe the typical flow of a Power BI project from raw data to shared dashboard.",
                            "whatToSearch": "Power BI Desktop vs service difference",
                            "resources": [
                                {
                                    "title": "Power BI Overview",
                                    "url": "https://www.geeksforgeeks.org/introduction-to-power-bi/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Why use Power BI?",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Evaluating Power BI Benefits", "Connecting Tool to Career Roles", "Understanding Enterprise Adoption"],
                            "description": "Organizations choose Power BI because it bridges the gap between raw data and decision-making. With Power BI, business users can create their own reports without relying on IT for every request—a concept called self‑service analytics. It integrates deeply with Microsoft 365, Azure, and other enterprise tools, making it a natural fit for companies already using Office or Teams. For data professionals, Power BI skills translate directly into job opportunities: BI Analysts, Data Analysts, and Report Developers are in high demand, especially in finance, sales, and operations. A key advantage is the unified platform: you can go from connecting to an Excel file to publishing an interactive dashboard in under an hour. However, a pitfall is assuming Power BI replaces proper data warehousing—it works best when backed by clean, well‑structured data. By the end of this subtopic, you'll be able to articulate three business reasons and three career reasons for learning Power BI.",
                            "whatToSearch": "Why use Power BI benefits business intelligence",
                            "resources": [
                                {
                                    "title": "Why Power BI",
                                    "url": "https://powerbi.microsoft.com/en-us/what-is-power-bi/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "What can you do with Power BI?",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Listing Power BI Deliverables", "Describing End‑to‑End Capabilities", "Connecting Features to Real Projects"],
                            "description": "Power BI lets you perform the entire analytics lifecycle: connect to almost any data source (Excel, SQL Server, Salesforce, web APIs), shape the data using Power Query (removing columns, filtering, merging tables), model relationships, write calculations with DAX (e.g., `Total Sales = SUM(Sales[Amount])`), and design interactive reports with charts, maps, and slicers. Once your report is ready, you publish it to a workspace in the Power BI service, where you can create dashboards by pinning visuals, set up scheduled data refresh, and share with colleagues via apps or direct links. You can even embed reports into your own applications or use natural language Q&A to let users ask questions in plain English. Common deliverables include sales performance dashboards, financial statements, operational monitoring centers, and executive summary pages. A frequent oversight is forgetting to consider data refresh—if your source data changes, you must configure refresh so reports stay current. After this subtopic, you will be able to list at least five distinct outputs you can produce with Power BI and describe the high‑level steps to create each.",
                            "whatToSearch": "Power BI features reports dashboards",
                            "resources": [
                                {
                                    "title": "Use Cases",
                                    "url": "https://www.geeksforgeeks.org/power-bi-use-cases/",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Setting up Power BI",
                    "goals": ["data-analyst", "data-interviews"],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": ["Installing and Launching Power BI Desktop", "Navigating the Interface", "Creating a First Visual"],
                    "whatToSearch": "Install Power BI Desktop setup first report",
                    "preparationIntro": {
                        "intro": "Power BI Desktop is the free application where you build reports. You need to install it, learn the main areas (Report view, Data view, Model view), and create your first simple report.",
                        "points": [
                            "Download and install Power BI Desktop from the official Microsoft page.",
                            "Familiarize yourself with Report view, Data view, and Model view.",
                            "Create a first report by adding a data source and a simple chart."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Download and install Power BI Desktop",
                            "description": "Navigate to the official Microsoft 'Get Power BI Desktop' page. Click the download link for the 64‑bit version (unless your system is 32‑bit). Once the installer (`.exe`) is downloaded, run it as administrator. Follow the installation wizard: accept the license terms, choose the default installation location, and click Install. After installation, launch Power BI Desktop from the Start menu. If prompted to sign in, you can use a Microsoft work or school account or click 'Cancel' to use Desktop without signing in. Verify that the application opens to the start screen, which shows options to get data, open recent files, or view samples. This step ensures your environment is correctly installed and ready for the following exercises.",
                            "whatToSearch": "Power BI Desktop download install Windows",
                            "resources": [
                                {
                                    "title": "Get the desktop",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/fundamentals/desktop-get-the-desktop"
                                }
                            ]
                        },
                        {
                            "title": "Explore Report, Data, and Model views",
                            "description": "Open Power BI Desktop and, if you have a sample report open, close it. Locate the three view icons on the left sidebar: Report view (top, looks like a chart), Data view (middle, looks like a table), and Model view (bottom, looks like a diagram). Click each one and observe how the main canvas changes. In Report view, you'll see a blank canvas with Visualizations and Fields panes. In Data view, you'll see tables and columns as a spreadsheet. In Model view, you'll see tables as boxes that can be connected. Practice using the ribbon: go to Home → Get Data → Excel and choose a simple file to load (any small Excel file works). After loading, switch between views and note how the Fields pane updates. This step helps you internalize where you'll perform different tasks: visuals in Report view, data inspection in Data view, relationships in Model view.",
                            "whatToSearch": "Power BI Desktop interface Report Data Model view",
                            "resources": [
                                {
                                    "title": "What is Desktop",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/fundamentals/desktop-what-is-desktop"
                                }
                            ]
                        },
                        {
                            "title": "Create your first report with sample data",
                            "description": "After installing Power BI Desktop, click 'Get data' on the start screen or from the Home ribbon. Choose 'Excel' and navigate to a simple Excel file you have (or use the built‑in sample: under Get data → Samples → 'Financial Sample'). Load the data. In the Navigator, select the table you want, then click 'Load'. Once loaded, go to Report view. In the Fields pane, find a numeric column (e.g., `Sales`) and a categorical column (e.g., `Product`). Drag the numeric column onto the canvas; Power BI automatically creates a column chart. Then drag the categorical column into the 'Axis' field well of the chart to group the numbers. Experiment by clicking different visual types in the Visualizations pane (e.g., bar chart, line chart). Save the file as `MyFirstReport.pbix`. This step gives you hands‑on experience with the core workflow: import, visualize, save.",
                            "whatToSearch": "Power BI first report create visualization",
                            "resources": [
                                {
                                    "title": "First Report",
                                    "url": "https://www.geeksforgeeks.org/creating-first-report-in-power-bi/"
                                }
                            ]
                        },
                        {
                            "title": "Install Power BI Desktop and verify the installation",
                            "description": "Go to the official Microsoft Power BI download page. Click 'Download' and choose the 64‑bit version. Once the file is saved, double‑click it and follow the installer prompts. After completion, launch Power BI Desktop. If a dialog asks you to sign in, you can skip by clicking 'Cancel'. Confirm that the main window appears with a welcome screen that includes 'Get data', 'Recent sources', and sample reports. To verify the installation is complete, click 'Get data' and select 'Excel'. Browse to any `.xlsx` file on your computer and click 'Open'. If the Navigator appears and shows sheets or tables, your installation is working correctly. Close the Navigator without loading anything. This step ensures you have a functional installation and that your machine meets the necessary prerequisites (Windows 8.1 or later, at least 4 GB RAM).",
                            "whatToSearch": "How to install Power BI Desktop step by step",
                            "resources": [
                                {
                                    "title": "Setup",
                                    "url": "https://www.geeksforgeeks.org/how-to-install-power-bi/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Navigate the Power BI Desktop interface and identify each pane",
                            "description": "Launch Power BI Desktop. On the left side, locate the three icons: Report (top), Data (middle), Model (bottom). Click each and note the name in the top‑left corner of the canvas. In Report view, look at the right side: you'll see the Visualizations pane (with icons for chart types) and the Fields pane (lists tables and columns). In Data view, the Fields pane remains, and the main area shows a data grid. In Model view, the Fields pane shows tables and you can drag between columns to create relationships. Explore the ribbon: Home, Insert, Modeling, etc. Hover over buttons to see tooltips. Click 'Insert' and try adding a text box, then delete it. This exercise builds muscle memory for where key tools are located, which will speed up your future report development.",
                            "whatToSearch": "Power BI Desktop interface ribbon panes Report Data Model",
                            "resources": [
                                {
                                    "title": "Interface",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/fundamentals/desktop-what-is-desktop",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Build a complete report with two visuals and a slicer",
                            "description": "Start a new Power BI Desktop file. Use the 'Financial Sample' data: click Get data → Samples → Financial Sample → Load. In Report view, create a stacked column chart: drag `Sales` to Values, `Product` to Axis. Create a line chart: drag `Sales` to Values, `Date` to Axis. Add a slicer: click the Slicer icon in Visualizations pane, then drag `Country` to the Field well. Now interact: click different countries in the slicer and watch both charts update. Format the visuals by selecting them and using the Format pane (paint roller). Change the column chart title to 'Sales by Product' and the line chart title to 'Sales Trend'. Save the file. This step gives you a mini‑project that combines multiple visuals with interactivity, preparing you for more complex reports.",
                            "whatToSearch": "Power BI create first report visualization step by step",
                            "resources": [
                                {
                                    "title": "First Report",
                                    "url": "https://www.geeksforgeeks.org/creating-first-report-in-power-bi/",
                                    "type": "article"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Installation",
                            "url": "https://learn.microsoft.com/en-us/power-bi/fundamentals/desktop-get-the-desktop",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Installing Power BI Desktop",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Installing and Verifying Power BI Desktop", "Understanding Update Mechanism", "Handling Installation Issues"],
                            "description": "Installing Power BI Desktop is a straightforward process: download the latest version from Microsoft's official site, run the installer, and follow the prompts. The application installs as a standard Windows program and does not require administrative privileges for basic use, though admin rights may be needed for the installation itself. After installation, you can launch Power BI Desktop from the Start menu. A key point: the software updates automatically every month, so you always have the latest features. If you encounter installation errors, ensure your Windows version is supported (Windows 8.1 or later) and that you have enough disk space (at least 1 GB free). A common mistake is downloading the wrong architecture (32‑bit vs 64‑bit); choose the 64‑bit version for modern systems. After this subtopic, you will have successfully installed Power BI Desktop and verified that it opens without errors, ready for report development.",
                            "whatToSearch": "How to install Power BI Desktop step by step",
                            "resources": [
                                {
                                    "title": "Setup",
                                    "url": "https://www.geeksforgeeks.org/how-to-install-power-bi/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Understanding Power BI Interface",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Navigating Power BI Desktop Views", "Using the Ribbon and Panes", "Organizing Work Area"],
                            "description": "The Power BI Desktop interface is divided into three primary views accessible from the left sidebar: Report view (where you design visuals and arrange pages), Data view (where you see the actual data in tables), and Model view (where you create and manage relationships between tables). The ribbon at the top contains context‑sensitive tabs like Home (data import, visuals), Insert (shapes, text boxes), and Modeling (calculations, parameters). The right side features the Visualizations pane (lists available chart types and field wells) and the Fields pane (shows all tables and columns in your data model). Understanding these areas is crucial because each serves a distinct purpose: you'll spend most of your time in Report view, but you'll frequently switch to Data view to inspect raw values and to Model view to build a star schema. A common pitfall is trying to create relationships in Report view—they must be set up in Model view. By the end of this subtopic, you should be able to confidently switch between views and locate any tool you need.",
                            "whatToSearch": "Power BI Desktop interface ribbon panes Report Data Model",
                            "resources": [
                                {
                                    "title": "Interface",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/fundamentals/desktop-what-is-desktop",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Creating Your First Report",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Importing Data", "Building Visuals", "Saving and Publishing"],
                            "description": "Creating your first report in Power BI Desktop follows a simple loop: get data, load it, then drag fields onto the canvas to build visuals. Start by clicking 'Get data' from the Home ribbon; choose an Excel file or a sample dataset. After loading, the Fields pane populates with tables and columns. In Report view, click on a numeric column (e.g., `Sales`) and a categorical column (e.g., `Product`); Power BI automatically creates a chart. You can change the visual type using the Visualizations pane. To add a second visual, click a blank area of the canvas and repeat. Use slicers to add interactivity. Once satisfied, save the file as a `.pbix` file. A common beginner mistake is loading data without cleaning it first; later you'll learn Power Query for that. This first report gives you a tangible output and the confidence to explore more advanced features. After this subtopic, you'll be able to import data, create basic visuals, and save your work.",
                            "whatToSearch": "Power BI create first report visualization step by step",
                            "resources": [
                                {
                                    "title": "First Report",
                                    "url": "https://www.geeksforgeeks.org/creating-first-report-in-power-bi/",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Connecting to Data Sources",
                    "goals": ["data-analyst", "data-interviews"],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": ["Connecting to Excel Files", "Connecting to Databases", "Using Web and API Sources"],
                    "whatToSearch": "Power BI connect to data sources Excel database",
                    "preparationIntro": {
                        "intro": "Power BI can connect to many data sources: files (Excel, CSV), databases (SQL Server, MySQL, PostgreSQL), and web or APIs. You choose Get data, pick the connector, configure the connection, and then shape the data in Power Query.",
                        "points": [
                            "Use Get data to see all available connectors (Excel, SQL, web, etc.).",
                            "For files, you typically select a path; for databases, you enter server and database name.",
                            "After connecting, you land in Power Query Editor to transform data before loading."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Connect to an Excel file and explore Power Query",
                            "description": "Create a simple Excel file with two sheets: 'Sales' (columns: Product, Amount, Date) and 'Products' (columns: ProductID, Category). Save it. In Power BI Desktop, click Get data → Excel. Browse to your file and select it. In the Navigator, check both sheets and click 'Transform Data' instead of 'Load'. This opens Power Query Editor. Observe that each sheet appears as a separate query. In the Sales query, click the filter dropdown on the Date column and remove nulls. In the Products query, right‑click the Category column and choose 'Remove Duplicates'. Now click 'Close & Apply'. Back in Report view, you'll see both tables in the Fields pane. This step shows you how to import multiple tables and perform basic cleaning before they enter the model.",
                            "whatToSearch": "Power BI import data from Excel Power Query",
                            "resources": [
                                {
                                    "title": "Excel Import",
                                    "url": "https://www.geeksforgeeks.org/import-data-from-excel-to-power-bi/"
                                }
                            ]
                        },
                        {
                            "title": "Connect to a database and understand Import vs DirectQuery",
                            "description": "If you have access to a SQL Server instance (or use a free sample like AdventureWorks), click Get data → SQL Server. Enter the server name and database. In the Navigator, select a table (e.g., Sales). Notice the 'Load' and 'Transform Data' options at the bottom. But before loading, note the 'Select related tables' link. More importantly, understand the two storage modes: 'Import' (default) loads a copy into Power BI; 'DirectQuery' leaves data in the source and queries it live. After connecting, try creating a report with a simple visual using each mode (if you have permissions). This step helps you grasp the trade‑offs: Import is faster for reports but requires refresh; DirectQuery gives real‑time data but can be slower for complex queries.",
                            "whatToSearch": "Power BI connect to SQL Server DirectQuery Import",
                            "resources": [
                                {
                                    "title": "Database Connection",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-connect-to-data",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Try a web or API source",
                            "description": "Find a public dataset with a REST API (e.g., JSONPlaceholder for testing). In Power BI Desktop, click Get data → Web. Enter a URL that returns JSON data, such as `https://jsonplaceholder.typicode.com/posts`. In the dialog that appears, choose 'JSON' as the file format if needed. Power BI will attempt to parse the JSON into a table. You may need to expand records using the expand button (double arrow) in the column header. For authenticated APIs, you'd enter credentials in the connection settings. This step introduces you to web data sources, which are increasingly common for pulling data from cloud services or internal web endpoints.",
                            "whatToSearch": "Power BI web data source API REST",
                            "resources": [
                                {
                                    "title": "Web Data",
                                    "url": "https://www.geeksforgeeks.org/connect-to-web-data-in-power-bi/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Import data from Excel and clean it in Power Query",
                            "description": "Download a sample Excel file with messy data (e.g., missing values, merged headers, extra columns). In Power BI Desktop, use Get data → Excel and select the file. In the Navigator, choose the sheet you want and click 'Transform Data'. Once in Power Query Editor, practice the following: use 'Remove Columns' to delete unnecessary columns; use 'Filter Rows' to exclude nulls; use 'Change Type' to set numeric columns to 'Whole Number' and date columns to 'Date'. Look at the Applied Steps pane on the right to see the history. Click each step to see how the preview changes. This exercise teaches you that Power Query records every transformation, making it repeatable when you refresh data later.",
                            "whatToSearch": "Power BI import Excel data Power Query",
                            "resources": [
                                {
                                    "title": "Excel Import",
                                    "url": "https://www.geeksforgeeks.org/import-data-from-excel-to-power-bi/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Connect to a database and write a custom SQL query",
                            "description": "If you have a database, click Get data → SQL Server. Instead of selecting a table, click the 'Advanced options' section and paste a custom SQL query like `SELECT ProductID, SUM(SalesAmount) AS TotalSales FROM Sales GROUP BY ProductID`. This is useful when you want to pre‑aggregate data before importing. After testing the query, click 'OK' and then 'Load'. Verify that only the aggregated data appears in the Fields pane. This technique reduces the amount of data imported and can improve performance. For databases you don't have, you can use a sample like the `AdventureWorks` database provided by Microsoft. This step gives you control over exactly what data enters your model.",
                            "whatToSearch": "Power BI connect to SQL Server custom query",
                            "resources": [
                                {
                                    "title": "Database Connection",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-connect-to-data",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Connect to a web page and extract a table",
                            "description": "Find a Wikipedia page with a table (e.g., 'List of countries by GDP'). In Power BI Desktop, click Get data → Web, enter the full URL. In the Navigator, you'll see a list of tables detected on the page. Select the one you want (e.g., 'Table with GDP data') and click 'Load'. After loading, you'll have a table in your model. Notice that the data may need cleaning (e.g., removing footnotes, converting text to numbers). Go to Power Query (Transform Data) and use 'Replace Values' to remove commas or currency symbols, then change type to decimal. This step shows you how to scrape web data, which is handy for adding external benchmarks or public datasets to your reports.",
                            "whatToSearch": "Power BI web data source table",
                            "resources": [
                                {
                                    "title": "Web Data",
                                    "url": "https://www.geeksforgeeks.org/connect-to-web-data-in-power-bi/",
                                    "type": "article"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Data Sources",
                            "url": "https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-data-sources",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Importing Data from Excel",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Connecting to Excel Files", "Using Power Query for Excel Data", "Handling Multiple Sheets"],
                            "description": "Importing data from Excel is often the first step for new Power BI users because Excel is so widely used. You click Get data → Excel, select your `.xlsx` file, and Power BI shows a Navigator window with all sheets and named tables. You can select one or multiple items to import. After selection, you have a choice: 'Load' brings the data directly into the model, while 'Transform Data' opens Power Query Editor where you can clean and shape the data. A typical workflow is to use Power Query to remove unnecessary columns, filter out blank rows, change data types, and even merge multiple sheets before loading. For example, if you have monthly sales in separate sheets, you can append them into one table using Power Query. One pitfall is importing entire sheets with thousands of columns—only bring what you need to keep the model lean. After this subtopic, you'll be able to import Excel data, perform basic transformations in Power Query, and load the clean data into your model.",
                            "whatToSearch": "Power BI import Excel data Power Query",
                            "resources": [
                                {
                                    "title": "Excel Import",
                                    "url": "https://www.geeksforgeeks.org/import-data-from-excel-to-power-bi/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Connecting to Databases",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Connecting to SQL Server", "Choosing Import vs DirectQuery", "Writing Custom SQL"],
                            "description": "Connecting to a database like SQL Server, MySQL, or Oracle is a core skill for Power BI developers. You use Get data → your database type, then provide server name, database, and credentials. Once connected, you can select tables, views, or write custom SQL queries. The most important decision is the storage mode: Import copies data into Power BI's in‑memory engine, offering fast performance and DAX capabilities, but requires scheduled refresh. DirectQuery leaves data in the source, giving real‑time results but potentially slower performance and limitations on DAX. A hybrid approach (Composite models) allows mixing both. You also need appropriate database permissions. A common mistake is using Import for huge tables that don't fit in memory, causing refresh failures. After this subtopic, you'll know how to connect to a database, select tables, and understand when to use Import vs DirectQuery.",
                            "whatToSearch": "Power BI connect database SQL Server DirectQuery Import",
                            "resources": [
                                {
                                    "title": "Database Connection",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-connect-to-data",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Using Web Data Sources",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Connecting to Web Pages", "Using REST APIs", "Handling Authentication"],
                            "description": "Web data sources let you bring data from websites, REST APIs, OData feeds, and even HTML tables directly into Power BI. You use Get data → Web and enter a URL. For HTML pages, Power BI automatically detects tables; you select the one you need. For APIs, you often need to provide an API key or use OAuth authentication. A challenge is pagination—APIs often return data in pages. In Power Query, you can write M code to loop through pages. Another challenge is handling JSON data; you may need to expand nested records. Web data is excellent for pulling external benchmarks, social media stats, or internal microservice data. But be mindful of rate limits and ensure your gateway can reach the endpoints if you schedule refresh. After this subtopic, you'll be able to import data from a web page or a simple REST API and perform basic transformations on the result.",
                            "whatToSearch": "Power BI web data source API REST",
                            "resources": [
                                {
                                    "title": "Web Data",
                                    "url": "https://www.geeksforgeeks.org/connect-to-web-data-in-power-bi/",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Basic Data Transformations",
                    "goals": ["data-analyst", "data-interviews"],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": ["Using Power Query Editor", "Cleaning Data", "Shaping Tables"],
                    "whatToSearch": "Power Query Editor clean shape data Power BI",
                    "preparationIntro": {
                        "intro": "Power Query Editor is where you clean and shape data before it loads into the model. You remove duplicates, filter out nulls, change data types, split columns, and add custom columns—all with a record of steps that replay on refresh.",
                        "points": [
                            "Open Power Query from the Home ribbon or when you first connect to data.",
                            "Each transformation adds an applied step; you can edit or remove steps in the right pane.",
                            "Close & Apply loads the result into the data model."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Open Power Query and try basic steps",
                            "description": "After connecting to a data source (e.g., an Excel file), instead of clicking 'Load', click 'Transform Data'. This opens Power Query Editor. In the editor, practice the following: select a column and click 'Remove Columns' from the Home ribbon. Then click the filter dropdown on another column and uncheck 'null' to exclude blank rows. Change a text column to a number by clicking the data type icon next to the column header. As you perform each action, notice the 'Applied Steps' pane on the right adding a new step. Click any step to see the data state at that point. To remove a step, click the 'X' next to it. This hands‑on exploration helps you understand that Power Query is a non‑destructive, step‑based transformation tool.",
                            "whatToSearch": "Power Query Editor basics transform data",
                            "resources": [
                                {
                                    "title": "Power Query Basics",
                                    "url": "https://www.geeksforgeeks.org/power-query-in-power-bi/"
                                }
                            ]
                        },
                        {
                            "title": "Remove duplicates and nulls",
                            "description": "Load a dataset that contains duplicate rows and missing values. In Power Query, select the columns that define uniqueness (e.g., CustomerID). On the Home ribbon, click 'Remove Rows' → 'Remove Duplicates'. Verify that the row count decreases. To handle nulls, click the filter dropdown on a column, uncheck 'null' (or '(blank)'), and click OK. You can also use 'Remove Rows' → 'Remove Blank Rows' to delete any row where all columns are empty. These transformations are essential for ensuring accurate aggregates later. For example, if you have duplicate sales transactions, your total revenue would be inflated. After this step, you'll be able to clean common data quality issues before they affect your reports.",
                            "whatToSearch": "Power Query remove duplicates filter nulls",
                            "resources": [
                                {
                                    "title": "Data Cleaning",
                                    "url": "https://learn.microsoft.com/en-us/power-query/data-profiling-tools",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Change data types and split columns",
                            "description": "Open a table with mixed data types (e.g., a column with numbers stored as text, or a column like 'First|Last' containing two values). To change a data type, click the icon next to the column header (e.g., 'ABC' for text) and select 'Whole Number' or 'Date'. If conversion fails, Power Query may show 'Error'. You can handle errors by replacing them or filtering them out. For splitting, select a column, go to the Transform tab, and click 'Split Column' → 'By Delimiter'. Choose the delimiter (e.g., pipe `|`) and decide how to split (into rows or columns). This step is crucial for turning poorly formatted data into a clean, usable structure. After this, you'll be comfortable with data type conversions and splitting operations.",
                            "whatToSearch": "Power Query change data type split column",
                            "resources": [
                                {
                                    "title": "Data Types",
                                    "url": "https://www.geeksforgeeks.org/data-types-in-power-bi/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Merge or append two queries",
                            "description": "Simulate having two related tables: e.g., Sales table and Product table. In Power Query, with both queries loaded, select one (the fact table), then on the Home ribbon click 'Merge Queries'. Choose the second table and the key columns (e.g., ProductID). Select the join type (usually Left Outer). After merging, click the expand button (double arrow) on the new column to choose which columns to bring in. For appending, if you have two tables with the same columns (e.g., Sales 2023 and Sales 2024), select one, then click 'Append Queries' → 'Append as New', select the second table. This creates a combined table. These operations mimic SQL JOIN and UNION and are fundamental for building a single dataset from multiple sources.",
                            "whatToSearch": "Power Query merge append combine tables",
                            "resources": [
                                {
                                    "title": "Merge queries",
                                    "url": "https://learn.microsoft.com/en-us/power-query/merge-queries-overview",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Add a custom column using Power Query formula",
                            "description": "Open a table with existing columns (e.g., Quantity and Price). On the Add Column tab, click 'Custom Column'. In the dialog, give the column a name like 'Total' and write a simple M formula: `[Quantity] * [Price]`. Click OK and see the new column appear. You can also use conditional logic: `if [Amount] > 1000 then 'High' else 'Low'`. Custom columns are computed at refresh time and stored in the model, unlike DAX measures that compute on the fly. A best practice is to use custom columns for row‑by‑row calculations that you need for filtering or grouping. After this, you'll be able to extend your data with derived columns directly in Power Query.",
                            "whatToSearch": "Power Query add custom column M formula",
                            "resources": [
                                {
                                    "title": "Custom Columns",
                                    "url": "https://learn.microsoft.com/en-us/power-query/add-custom-column"
                                }
                            ]
                        },
                        {
                            "title": "Group and aggregate data in Power Query",
                            "description": "Suppose you have a sales table with many rows and you want a summary by product category. In Power Query, select the table, go to the Transform tab, and click 'Group By'. Choose a column to group by (e.g., Category). Then add aggregations: new column name 'Total Sales', operation 'Sum', column 'SalesAmount'. Click OK. The result is a summary table with fewer rows. Grouping before loading reduces model size and can improve performance. You can also group by multiple columns. This step teaches you how to pre‑aggregate data in Power Query, which is especially useful for large datasets where you don't need transaction‑level detail.",
                            "whatToSearch": "Power Query group by aggregate sum",
                            "resources": [
                                {
                                    "title": "Grouping",
                                    "url": "https://learn.microsoft.com/en-us/power-query/group-rows"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Power Query",
                            "url": "https://learn.microsoft.com/en-us/power-query/power-query-what-is-power-query",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Using Power Query Editor",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Navigating Power Query", "Applying Transformations", "Understanding Applied Steps"],
                            "description": "Power Query Editor is the dedicated interface for data transformation in Power BI. It opens when you click 'Transform Data' after connecting to a source. The editor shows a preview of your data and a list of 'Applied Steps' on the right, each representing a transformation you performed. You can click any step to see the state at that point, insert steps in between, or delete steps. The underlying language is M, but most common operations are available through the ribbon: Remove Columns, Filter Rows, Change Type, Split Column, Merge, Append, and Group By. A key advantage is that these steps are stored in the dataset and re‑executed every time you refresh, ensuring consistent transformation. A pitfall is performing transformations that break query folding, causing performance issues with large data sources. After this subtopic, you'll be able to open Power Query, perform basic cleaning, and understand how the applied steps work.",
                            "whatToSearch": "Power Query Editor Power BI clean shape data",
                            "resources": [
                                {
                                    "title": "Power Query Basics",
                                    "url": "https://www.geeksforgeeks.org/power-query-in-power-bi/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Removing Duplicates and Nulls",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Deduplicating Data", "Handling Missing Values", "Ensuring Data Quality"],
                            "description": "Removing duplicates ensures each row in a table is unique based on selected columns. In Power Query, you select one or more columns, then choose 'Remove Duplicates' from the Home ribbon. The first occurrence of each unique combination is kept. For null values, you typically use filtering: click the filter dropdown on a column and uncheck 'null' or '(blank)'. Alternatively, 'Remove Blank Rows' removes rows where all columns are empty. These operations are vital for data quality. For example, if you have a customer table with duplicate emails, you might end up with incorrect counts in your reports. A best practice is to perform deduplication at the query stage rather than in DAX, because it reduces the model size and ensures consistency. After this subtopic, you'll be able to clean duplicate rows and null values effectively.",
                            "whatToSearch": "Power Query remove duplicates nulls filter",
                            "resources": [
                                {
                                    "title": "Data Cleaning",
                                    "url": "https://learn.microsoft.com/en-us/power-query/data-profiling-tools",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Changing Data Types",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Setting Data Types", "Handling Type Conversion Errors", "Improving Model Efficiency"],
                            "description": "Data types in Power Query determine how values are stored and how they behave in calculations. You set the type by clicking the icon next to the column header (e.g., `ABC` for text, `123` for number, calendar for date). Choosing the correct type is crucial: numbers stored as text won't sum correctly; dates stored as text break time intelligence functions. If conversion fails for some rows, Power Query will mark those cells as 'Error'. You can fix errors by replacing them with a default value or by filtering out the problematic rows. Setting types in Power Query is preferred over changing them later in the model because it ensures the data is clean before it enters the model, reducing memory usage and preventing DAX issues. After this subtopic, you'll be confident in assigning the right data types and handling conversion errors.",
                            "whatToSearch": "Power Query change data type column",
                            "resources": [
                                {
                                    "title": "Data Types",
                                    "url": "https://www.geeksforgeeks.org/data-types-in-power-bi/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Merging and Appending Queries",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Joining Tables", "Combining Similar Tables", "Building Single Dataset"],
                            "description": "Merging queries in Power Query combines two tables based on matching keys, similar to SQL JOIN. You choose the primary table, then Merge Queries, select the secondary table, pick the key columns, and choose a join type (Left Outer, Inner, etc.). After merging, you expand the new column to bring in specific fields from the secondary table. Appending queries stacks rows from two or more tables that have the same column structure, like SQL UNION. This is useful for combining monthly files or data from different regions. Both operations are essential for building a single dataset from disparate sources. A common mistake is merging on columns that contain duplicates on the many‑side, causing row multiplication. After this subtopic, you'll be able to combine tables horizontally (merge) and vertically (append) to create a unified data model.",
                            "whatToSearch": "Power Query merge append combine tables",
                            "resources": [
                                {
                                    "title": "Merge queries",
                                    "url": "https://learn.microsoft.com/en-us/power-query/merge-queries-overview",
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
            "title": "Data Modeling Basics",
            "description": "Creating Relationships and Calculated Columns",
            "topics": [
                {
                    "title": "Understanding Data Models",
                    "goals": ["data-analyst", "data-interviews"],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": ["Designing Star Schemas", "Creating Table Relationships", "Configuring Cardinality"],
                    "whatToSearch": "Power BI data model relationships star schema",
                    "preparationIntro": {
                        "intro": "A good data model has tables linked by relationships so that filters and measures flow correctly. You need to create relationships between fact and dimension tables, understand cardinality (one-to-many, etc.), and follow star schema principles where possible.",
                        "points": [
                            "Create relationships in Model view by dragging between key columns.",
                            "Cardinality is usually one-to-many (e.g. one Product to many Sales).",
                            "Star schema: fact table in the center, dimension tables around it."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create a relationship between two tables in Model view",
                            "description": "Open Power BI Desktop and load at least two tables that share a common key—for example, a 'Sales' table with a ProductID column and a 'Products' table with a ProductID column. Switch to Model view by clicking the icon on the left sidebar. Locate the two tables. Click and drag from the ProductID column in the 'Products' table to the ProductID column in the 'Sales' table. Release the mouse. A relationship line appears. A dialog will pop up asking you to confirm cardinality and cross-filter direction. Accept the defaults (one-to-many, cross-filter direction single). After closing the dialog, verify that the line shows 1 on the Products side and * on the Sales side. This visual confirmation tells you that filters from Products will flow to Sales, but not the reverse. This step ensures you understand the core gesture for creating relationships, which is the foundation of any Power BI model.",
                            "whatToSearch": "Power BI create relationship between tables",
                            "resources": [
                                {
                                    "title": "Relationships",
                                    "url": "https://www.geeksforgeeks.org/relationships-in-power-bi/"
                                }
                            ]
                        },
                        {
                            "title": "Understand cardinality options by experimenting with sample data",
                            "description": "Using the same two tables from the previous step, double‑click the relationship line to open the Edit Relationship dialog. Here you can change cardinality: one-to-many, many-to-one (the same as one-to-many but reversed), one-to-one, or many-to-many. Try setting it to many-to-many (if your data supports it) and click OK. Observe how the relationship line changes (it will show two asterisks). Now create a simple report: add a slicer from a dimension column (e.g., Product Category) and a visual from the fact table (e.g., Sum of Sales). If you set many-to-many incorrectly, you might see unexpected results. Reset to one-to-many. Next, experiment with cross-filter direction: set it to Both. Notice that the relationship line becomes bidirectional. Understand that Both allows filters to flow in both directions, which can sometimes lead to ambiguous or unintended filtering. This hands‑on exploration helps you internalize when to use each cardinality and direction.",
                            "whatToSearch": "Power BI relationship cardinality one-to-many",
                            "resources": [
                                {
                                    "title": "Cardinality",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-create-and-manage-relationships"
                                }
                            ]
                        },
                        {
                            "title": "Design a simple star schema from a sample dataset",
                            "description": "Open a sample dataset that contains a fact table (e.g., Sales) and several dimension tables (Product, Date, Customer). In Model view, arrange the tables so that the fact table is in the center and dimension tables around it. Create relationships by dragging key columns: e.g., ProductID from Product to Sales, DateKey from Date to Sales, CustomerID from Customer to Sales. Ensure all relationships are one-to-many with cross‑filter direction single (from dimension to fact). After building the relationships, test the model: add a slicer from the Product table (e.g., Category) and a card showing Total Sales from the fact table. When you select a category, the card updates. This confirms that filters flow correctly. This exercise reinforces the star schema pattern, which is the most efficient and intuitive model for Power BI.",
                            "whatToSearch": "Power BI star schema fact dimension",
                            "resources": [
                                {
                                    "title": "Star Schema",
                                    "url": "https://www.geeksforgeeks.org/star-schema-in-power-bi/"
                                }
                            ]
                        },
                        {
                            "title": "Create table relationships and verify filter propagation",
                            "description": "Load a fact table (e.g., Orders) and a dimension table (e.g., Customers). Ensure both contain a common key, like CustomerID. In Model view, drag from CustomerID in Customers to CustomerID in Orders to create a one‑to‑many relationship. Now go to Report view. Add a slicer from the Customers table (e.g., CustomerName) and a table visual from the Orders table showing OrderAmount. Click different customer names in the slicer and verify that the order amounts change accordingly. If they don't, check that the relationship direction is set correctly (Customers filters Orders). Next, add a second dimension table, Products, and relate it to Orders via ProductID. Add a slicer from Products and test again. This step demonstrates how relationships enable cross‑table filtering, which is the heart of interactive reporting in Power BI.",
                            "whatToSearch": "Power BI create table relationships Model view",
                            "resources": [
                                {
                                    "title": "Relationships",
                                    "url": "https://www.geeksforgeeks.org/relationships-in-power-bi/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Analyze cardinality by counting rows in related tables",
                            "description": "Open Power Query and load two tables: a dimension (e.g., Products) with unique ProductIDs, and a fact (e.g., Sales) with multiple rows per ProductID. In Model view, create a relationship. Open Data view and inspect the number of rows in each table. Use the 'New table' DAX function to create a summary table that counts rows per key: `ProductSalesCount = SUMMARIZE(Sales, Sales[ProductID], 'Count', COUNTROWS(Sales))`. Compare the counts to the unique ProductIDs in the Products table. If a ProductID appears multiple times in Sales, that's a one‑to‑many relationship; if a ProductID appears only once in both, it's one‑to‑one; if both sides have duplicates, it's many‑to‑many. This quantitative check helps you confirm cardinality matches your data reality, preventing unexpected totals or performance issues.",
                            "whatToSearch": "Power BI relationship cardinality one-to-many filter",
                            "resources": [
                                {
                                    "title": "Cardinality",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-create-and-manage-relationships",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Convert a flat table into a star schema",
                            "description": "Start with a single flat table that contains both dimension attributes and fact measures (e.g., a sales table with ProductName, Category, Region, SalesAmount). In Power Query, duplicate the table. In one copy, keep only the fact columns (e.g., SalesAmount, and foreign keys you'll create). In the other copies, extract each dimension: for Product, keep ProductName and Category and remove duplicates; for Region, keep Region and remove duplicates. Create keys (e.g., add an index column) if needed. Load all tables, then create relationships between the fact table (using the keys) and the dimension tables. This exercise shows you how to reframe a denormalized table into a star schema, which reduces redundancy, improves performance, and makes DAX easier.",
                            "whatToSearch": "Power BI star schema fact dimension design",
                            "resources": [
                                {
                                    "title": "Star Schema",
                                    "url": "https://www.geeksforgeeks.org/star-schema-in-power-bi/",
                                    "type": "article"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Data Modeling",
                            "url": "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Creating Table Relationships",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Building Relationships in Model View", "Configuring Active vs Inactive", "Understanding Cross‑Filter Direction"],
                            "description": "Table relationships in Power BI are the connections that allow filters from one table to propagate to another. You create them in Model view by dragging from a column in one table to a matching column in another. Power BI automatically detects cardinality, but you can override it. The most common pattern is one‑to‑many, where a dimension table (one side) filters a fact table (many side). You can also have multiple relationships between the same tables; only one is active at a time. For example, you might have an active relationship between OrderDate and Date, and an inactive relationship between ShipDate and Date. You can activate the inactive one in a measure using `USERELATIONSHIP`. A common pitfall is creating relationships on columns that aren't unique on the one side, leading to ambiguous filtering. After this subtopic, you'll be able to create, edit, and manage relationships in Model view, and know when to use inactive relationships.",
                            "whatToSearch": "Power BI create table relationships Model view",
                            "resources": [
                                {
                                    "title": "Relationships",
                                    "url": "https://www.geeksforgeeks.org/relationships-in-power-bi/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Understanding Cardinality",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Identifying One‑to‑Many Relationships", "Using Many‑to‑Many Sparingly", "Setting Cross‑Filter Direction"],
                            "description": "Cardinality defines how rows in one table relate to rows in another. The most common is one‑to‑many (1:*), meaning a single row in the dimension matches many rows in the fact table. One‑to‑one (1:1) is rare and often indicates two tables that could be merged. Many‑to‑many (*:*) occurs when both tables have duplicate values in the key columns; it can be useful but can also lead to ambiguous totals if not handled carefully. Cross‑filter direction determines how filters propagate: single direction (the default) flows from the one side to the many side; bidirectional allows filters to flow both ways, which can cause unexpected behavior in complex models. A best practice is to keep relationships one‑to‑many with single direction unless you have a compelling reason to do otherwise. After this subtopic, you'll be able to inspect and set cardinality and cross‑filter direction correctly, avoiding common pitfalls like duplicate totals or missing data.",
                            "whatToSearch": "Power BI relationship cardinality one-to-many filter",
                            "resources": [
                                {
                                    "title": "Cardinality",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-create-and-manage-relationships",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Using Star Schema",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Designing Star Schema", "Fact vs Dimension Tables", "Optimizing Model Performance"],
                            "description": "A star schema is a data modeling pattern where a central fact table (containing measures and foreign keys) is surrounded by dimension tables (containing descriptive attributes). This design is ideal for Power BI because it simplifies DAX, improves performance, and makes relationships intuitive. For example, a Sales fact table might have columns like ProductKey, CustomerKey, DateKey, and SalesAmount. Dimension tables like Product, Customer, and Date each have a unique key and descriptive fields. Avoid linking dimension tables directly to each other; always route through the fact table. Snowflaking (normalizing dimensions into multiple tables) is possible but often adds complexity without benefit in Power BI. A key pitfall is forgetting to hide foreign key columns in the fact table to avoid confusion for report authors. After this subtopic, you'll be able to design a star schema from a set of tables and understand why it's the recommended approach for Power BI models.",
                            "whatToSearch": "Power BI star schema fact dimension design",
                            "resources": [
                                {
                                    "title": "Star Schema",
                                    "url": "https://www.geeksforgeeks.org/star-schema-in-power-bi/",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Creating Calculated Columns",
                    "goals": ["data-analyst", "data-interviews"],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": ["Writing DAX for Columns", "Using RELATED", "Understanding Row Context"],
                    "whatToSearch": "Power BI calculated column DAX row context",
                    "preparationIntro": {
                        "intro": "Calculated columns are computed with DAX and stored in the model; they have row context (one result per row). Use them for attributes you need in visuals or for filtering, not for numeric totals—use measures for that.",
                        "points": [
                            "Add a calculated column in Table tools or right-click a table → New column.",
                            "DAX runs row by row; you can reference other columns in the same row.",
                            "Calculated columns use model storage; prefer measures when you only need aggregations."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Add a simple calculated column",
                            "description": "Open Power BI Desktop and load a table that contains at least two numeric columns (e.g., Quantity and UnitPrice) and a text column (e.g., ProductName). In the Fields pane, right‑click the table and choose 'New column'. In the formula bar, enter: `Total = [Quantity] * [UnitPrice]`. Press Enter. A new column appears in the table. In Data view, verify that the values are computed correctly row by row. Now add another column: `CategoryFlag = IF([Quantity] > 100, \"High\", \"Low\")`. Use this column in a slicer to filter the report. This exercise shows you how calculated columns can add attributes that are stored in the model and can be used for filtering or grouping.",
                            "whatToSearch": "Power BI DAX calculated column formula",
                            "resources": [
                                {
                                    "title": "DAX Columns",
                                    "url": "https://www.geeksforgeeks.org/calculated-columns-in-power-bi/"
                                }
                            ]
                        },
                        {
                            "title": "Use RELATED in a calculated column",
                            "description": "Load two related tables: a fact table (e.g., Sales) with a ProductID column, and a dimension table (e.g., Products) with ProductID and ProductName. Ensure a one‑to‑many relationship exists from Products to Sales (Products is the one side). In the Sales table, add a new column: `ProductName = RELATED(Products[ProductName])`. Observe that each Sales row now shows the product name. This is a common way to bring dimension attributes into a fact table when you need them for row‑level calculations or filtering without creating a separate dimension relationship. However, note that this duplicates data and increases model size; if you only need the name in visuals, you can just use the related table directly. After this step, you'll be able to use `RELATED` to pull values from dimension tables into fact tables.",
                            "whatToSearch": "DAX RELATED calculated column",
                            "resources": [
                                {
                                    "title": "Row Context",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-calculated-columns#row-context"
                                }
                            ]
                        },
                        {
                            "title": "Create a calculated column with conditional logic",
                            "description": "Load a table with a numeric column (e.g., OrderAmount). Add a new column: `Tier = IF([OrderAmount] < 100, \"Low\", IF([OrderAmount] < 500, \"Medium\", \"High\"))`. This creates three tiers. Use this column as a slicer and in a table visual to see how it groups data. You can also use the SWITCH function for more complex conditions: `Tier = SWITCH(TRUE(), [OrderAmount] < 100, \"Low\", [OrderAmount] < 500, \"Medium\", \"High\")`. Conditional columns are useful for creating categorical bins, risk scores, or status flags directly in the data model. A pitfall is using them for aggregations (e.g., summing tiers), which is better done with measures. After this step, you'll be comfortable writing IF and SWITCH logic in calculated columns.",
                            "whatToSearch": "Power BI DAX calculated column formula examples",
                            "resources": [
                                {
                                    "title": "DAX Columns",
                                    "url": "https://www.geeksforgeeks.org/calculated-columns-in-power-bi/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Add a calculated column and compare with a measure",
                            "description": "Create a simple model with a Sales table containing Quantity and UnitPrice. Add a calculated column: `LineTotal = [Quantity] * [UnitPrice]`. Then add a measure: `TotalSales = SUMX(Sales, [Quantity] * [UnitPrice])`. Use both in visuals. Notice that the calculated column consumes storage and is computed at refresh; the measure is computed at query time. If you need to filter by LineTotal (e.g., show only high‑value rows), a calculated column is appropriate. If you just need the total sum, the measure is more efficient. This exercise helps you understand the trade‑offs and choose the right tool for each scenario.",
                            "whatToSearch": "Power BI DAX calculated column vs measure",
                            "resources": [
                                {
                                    "title": "Row Context",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-calculated-columns#row-context",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Use row context to understand calculated column behavior",
                            "description": "Create a table with columns A and B. Add a calculated column: `C = [A] + [B]`. In Data view, observe that each row's C is computed independently. Now try to write a column that references the entire column: `TotalA = SUM(Table[A])`. This will give an error because in row context, `SUM` expects a column reference, but it will still produce the same total for every row (because the expression is evaluated in row context, but SUM does not respect row context; it returns the total of the column regardless). This demonstrates that row context allows you to access other columns in the same row, but not to perform aggregations that need to see other rows—those require measures or iterator functions. After this step, you'll understand what row context is and what it isn't.",
                            "whatToSearch": "DAX row context vs filter context calculated column",
                            "resources": [
                                {
                                    "title": "Row Context",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-calculated-columns#row-context",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Calculated Columns",
                            "url": "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-calculated-columns",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Using DAX for Columns",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Writing Calculated Columns", "Using RELATED", "Applying Conditional Logic"],
                            "description": "DAX for calculated columns lets you add new columns to a table based on expressions evaluated row by row. You write a formula that can reference other columns in the same table using simple arithmetic or logical operators: e.g., `TotalPrice = [Quantity] * [UnitPrice]`. You can also use `RELATED` to pull values from a related table on the one side, effectively denormalizing data. Calculated columns are stored in the model, consuming memory, so use them judiciously. They are ideal for attributes you need in slicers, row‑level filters, or grouping (e.g., `Category = IF([Sales] > 1000, \"High\", \"Low\")`). Avoid using them for numeric aggregations that depend on report filters—use measures instead. A common mistake is creating many calculated columns that could be replaced by measures or Power Query transformations. After this subtopic, you'll be able to write effective DAX for calculated columns and know when they are appropriate.",
                            "whatToSearch": "Power BI DAX calculated column formula examples",
                            "resources": [
                                {
                                    "title": "DAX Columns",
                                    "url": "https://www.geeksforgeeks.org/calculated-columns-in-power-bi/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Understanding Row Context",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Defining Row Context", "Differentiating from Filter Context", "Applying in Calculated Columns"],
                            "description": "Row context in DAX is the concept that an expression is evaluated for each row of a table individually. It exists automatically in calculated columns, where you can reference other columns in the same row. In measures, there is no row context by default; you get filter context from the visual. To introduce row context in a measure, you use iterator functions like `SUMX`, `AVERAGEX`, etc., which loop through a table row by row. Understanding the distinction is critical: a calculated column will always compute a value for every row regardless of filters; a measure will recalculate based on the current filter context. A classic pitfall is trying to use `SUM` inside a calculated column expecting it to sum only visible rows—it will sum the entire column instead. After this subtopic, you'll be able to explain row context, identify when it applies, and decide whether a calculated column or a measure is the right tool for a given task.",
                            "whatToSearch": "DAX row context vs filter context calculated column",
                            "resources": [
                                {
                                    "title": "Row Context",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-calculated-columns#row-context",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            "section": 3,
            "title": "DAX Fundamentals",
            "description": "Data Analysis Expressions",
            "topics": [
                {
                    "title": "Understanding DAX Basics",
                    "goals": ["data-analyst", "data-interviews"],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": ["Mastering DAX Syntax", "Using Basic Aggregation Functions", "Differentiating Measures and Columns"],
                    "whatToSearch": "DAX basics syntax Power BI functions",
                    "preparationIntro": {
                        "intro": "DAX (Data Analysis Expressions) is the formula language for measures and calculated columns in Power BI. You need to learn syntax (functions, operators, references to tables and columns), and the basic aggregation functions: SUM, AVERAGE, COUNT, MIN, MAX.",
                        "points": [
                            "DAX formulas reference tables and columns: Table[Column].",
                            "Aggregation functions: SUM, AVERAGE, COUNT, COUNTROWS, MIN, MAX.",
                            "Measures are written in the formula bar and respond to report filters."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Read the DAX overview and distinguish between measures and calculated columns",
                            "description": "Open the official Microsoft DAX documentation and read the introductory sections. Focus on the differences between calculated columns and measures. Write down in your own words: (1) where each is stored (column vs memory at query time), (2) when each is evaluated (refresh vs query), (3) how each handles filter context. Then open Power BI Desktop and create a simple table. Add a calculated column using `= [Column1] * 2` and a measure using `SUMX(Table, [Column1] * 2)`. Compare their behavior in a table visual. This exercise ensures you understand the fundamental distinction, which prevents common mistakes like using calculated columns for aggregations that need to respond to slicers.",
                            "whatToSearch": "DAX overview Power BI introduction",
                            "resources": [
                                {
                                    "title": "DAX",
                                    "url": "https://learn.microsoft.com/en-us/dax/dax-overview"
                                }
                            ]
                        },
                        {
                            "title": "Write a simple measure and test filter context",
                            "description": "Load a sales dataset with at least one numeric column (e.g., Amount) and a category column (e.g., Region). In the Modeling tab, click 'New measure' and enter: `Total Sales = SUM(Sales[Amount])`. Drag the measure into a card visual; it shows the overall total. Now add a table visual with Region and the measure; it shows totals per region. Then add a slicer for Region. Select one region and observe that the card updates to show only that region's total. This demonstrates that measures automatically respect filter context. Next, create another measure: `Total Sales All = CALCULATE(SUM(Sales[Amount]), ALL(Sales))`. Place it next to the first measure; when you select a region, this measure remains constant. This exercise builds intuition for filter context and the effect of `CALCULATE`.",
                            "whatToSearch": "Power BI DAX measure SUM AVERAGE",
                            "resources": [
                                {
                                    "title": "DAX Basics",
                                    "url": "https://www.geeksforgeeks.org/dax-in-power-bi/"
                                }
                            ]
                        },
                        {
                            "title": "Try COUNT, COUNTROWS, MIN, MAX in different scenarios",
                            "description": "Using the same sales table, create measures: `CountOfSales = COUNT(Sales[Amount])`, `CountRows = COUNTROWS(Sales)`, `MinAmount = MIN(Sales[Amount])`, `MaxAmount = MAX(Sales[Amount])`. Place them in a multi‑row card visual. Notice that `COUNT` counts only non‑blank values in the Amount column, while `COUNTROWS` counts all rows regardless of blanks. Add a slicer on a category column and observe how all measures update. Now create a new measure: `CountDistinctProducts = DISTINCTCOUNT(Sales[ProductID])`. Use it in a card. This introduces the concept of distinct counts. By the end, you'll be comfortable with these fundamental aggregation functions and understand their subtle differences.",
                            "whatToSearch": "DAX COUNT MIN MAX functions",
                            "resources": [
                                {
                                    "title": "Basic Functions",
                                    "url": "https://learn.microsoft.com/en-us/dax/dax-function-reference"
                                }
                            ]
                        },
                        {
                            "title": "Write DAX expressions using proper syntax and operators",
                            "description": "Create a new table in Power BI Desktop (Enter Data) with two columns: Price and Quantity. Add a calculated column: `Total = [Price] * [Quantity]`. Write a measure: `Average Price = AVERAGE(Table[Price])`. Then write a measure that uses logical operators: `High Value = IF(SUM(Table[Total]) > 1000, \"High\", \"Low\")`. In the formula bar, practice typing references with square brackets and table names. Use IntelliSense to see suggestions. Deliberately make a syntax error (e.g., forget the closing parenthesis) and notice the red squiggle and error message. This hands‑on practice will make DAX syntax second nature, so you can write formulas without constant reference to documentation.",
                            "whatToSearch": "DAX syntax Power BI table column reference",
                            "resources": [
                                {
                                    "title": "DAX Basics",
                                    "url": "https://www.geeksforgeeks.org/dax-in-power-bi/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Use basic aggregation functions in a real‑world scenario",
                            "description": "Download a sample dataset (e.g., AdventureWorks or the built‑in Financial Sample). Create measures for: `Total Sales = SUM(Financials[Sales])`, `Average Sales = AVERAGE(Financials[Sales])`, `Total Transactions = COUNTROWS(Financials)`, `Max Sale = MAX(Financials[Sales])`, `Min Sale = MIN(Financials[Sales])`, and `Distinct Products = DISTINCTCOUNT(Financials[Product])`. Build a dashboard with cards showing each measure and a slicer for Country. Click different countries and observe how each measure updates. Write a short description of why each measure behaves the way it does. This exercise grounds abstract functions in a concrete business context, preparing you to apply them in your own projects.",
                            "whatToSearch": "DAX SUM AVERAGE COUNT MIN MAX Power BI",
                            "resources": [
                                {
                                    "title": "Basic Functions",
                                    "url": "https://learn.microsoft.com/en-us/dax/dax-function-reference",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "DAX",
                            "url": "https://learn.microsoft.com/en-us/dax/dax-overview",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Learning DAX Syntax",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Writing DAX Formulas", "Using Table and Column References", "Applying Operators"],
                            "description": "DAX syntax is built around functions, operators, and references. Table and column references are always enclosed in square brackets: `TableName[ColumnName]`. When a column name is unique, you can omit the table name, but it's a best practice to include it to avoid ambiguity. Operators include arithmetic (`+`, `-`, `*`, `/`), comparison (`=`, `>`, `<`, `<>`), and logical (`&&`, `||`). A formula can return a scalar (single value) or a table. For example, `SUM(Sales[Amount])` returns a scalar, while `FILTER(Sales, Sales[Amount] > 1000)` returns a table. The formula bar provides IntelliSense to help you complete function names and column references. A common pitfall is using `=` for assignment in measures (you don't; you just write the expression). After this subtopic, you'll be able to read and write basic DAX formulas, use IntelliSense effectively, and understand the structure of a DAX expression.",
                            "whatToSearch": "DAX syntax Power BI table column reference",
                            "resources": [
                                {
                                    "title": "DAX Basics",
                                    "url": "https://www.geeksforgeeks.org/dax-in-power-bi/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using Basic Functions",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Aggregating with SUM and AVERAGE", "Counting with COUNT and COUNTROWS", "Finding Extremes with MIN and MAX"],
                            "description": "Basic DAX functions form the foundation of any data model. `SUM` adds all values in a numeric column. `AVERAGE` returns the arithmetic mean. `COUNT` counts non‑blank values in a column; `COUNTROWS` counts rows in a table regardless of blanks. `MIN` and `MAX` return the smallest and largest values. `DIVIDE` is a safer alternative to `/` because it handles division by zero gracefully (`DIVIDE(10, 0)` returns blank, while `10/0` returns an error). All these functions respect filter context, so when used in a measure, they automatically reflect slicers and visual filters. For example, `Total Sales = SUM(Sales[Amount])` in a table with Region will show sales per region. A common mistake is using `SUM` in a calculated column for a total that should change with filters—use measures instead. After this subtopic, you'll be able to write measures using these functions and understand how they interact with report filters.",
                            "whatToSearch": "DAX SUM AVERAGE COUNT MIN MAX Power BI",
                            "resources": [
                                {
                                    "title": "Basic Functions",
                                    "url": "https://learn.microsoft.com/en-us/dax/dax-function-reference",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Creating Measures",
                    "goals": ["data-analyst", "data-interviews"],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": ["Building Measures", "Leveraging Filter Context", "Using CALCULATE"],
                    "whatToSearch": "Power BI DAX measures filter context",
                    "preparationIntro": {
                        "intro": "Measures are dynamic calculations that respond to the filters and dimensions in the report. They do not store values per row; they compute at query time. Understanding filter context and the CALCULATE function is key to powerful measures.",
                        "points": [
                            "Create a measure in the formula bar or via Table tools → New measure.",
                            "Measures respond to slicers, filters, and axis/legend—that is filter context.",
                            "CALCULATE changes filter context (add, remove, or override filters)."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create and use a measure in a visual",
                            "description": "Load a fact table with a numeric column (e.g., SalesAmount) and a dimension column (e.g., ProductCategory). In the Modeling tab, click 'New measure'. Name it `Total Sales` and enter `SUM(Sales[SalesAmount])`. Press Enter. Drag the measure into a card visual; it shows the grand total. Then add a table visual with ProductCategory and the measure; it shows totals per category. This demonstrates that measures are defined once and automatically adapt to the visual's grouping. Next, create a second measure: `Total Quantity = SUM(Sales[Quantity])`. Place both in a multi‑row card. Notice they update together when you add filters. This step gives you hands‑on experience with creating and using measures, which is the primary way to add business logic in Power BI.",
                            "whatToSearch": "Power BI create measure visual",
                            "resources": [
                                {
                                    "title": "Measures",
                                    "url": "https://www.geeksforgeeks.org/measures-in-power-bi/"
                                }
                            ]
                        },
                        {
                            "title": "See how filters affect a measure",
                            "description": "Using the same dataset, add a slicer for ProductCategory. Place the `Total Sales` measure in a card and a table. Click different categories and watch the measure update. Now add a page‑level filter on a date column; observe the measure again. Then add a visual‑level filter by selecting a visual and using the Filters pane. This exercise shows that measures respect all filters applied at any level (visual, page, report, slicer). To contrast, create a calculated column in the Sales table: `TotalRow = [Quantity] * [UnitPrice]`. Notice that this column does not change with filters—it's static. This reinforces that measures are dynamic and the right tool for aggregations.",
                            "whatToSearch": "DAX filter context slicer measure",
                            "resources": [
                                {
                                    "title": "Filter Context",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-measures#filter-context"
                                }
                            ]
                        },
                        {
                            "title": "Use CALCULATE to change context",
                            "description": "Continuing with the sales dataset, create a measure: `Total Sales` (as before). Then create: `Total Sales 2023 = CALCULATE(SUM(Sales[SalesAmount]), Sales[Year] = 2023)`. Place both in a card and add a slicer for Year. Notice that `Total Sales` changes with the slicer, but `Total Sales 2023` stays fixed to 2023. Next, create `Total Sales All = CALCULATE(SUM(Sales[SalesAmount]), ALL(Sales))`. This removes all filters from the Sales table. Place it in a card; it shows the grand total regardless of slicers. Now combine them: `% of Total = DIVIDE([Total Sales], [Total Sales All])`. This calculates the share of each selection relative to the overall total. This exercise introduces you to the most powerful DAX function and shows how to control filter context for advanced calculations.",
                            "whatToSearch": "DAX CALCULATE modify filter context",
                            "resources": [
                                {
                                    "title": "CALCULATE",
                                    "url": "https://www.geeksforgeeks.org/calculate-function-in-dax/"
                                }
                            ]
                        },
                        {
                            "title": "Build measures with different aggregation types",
                            "description": "Using a fact table with multiple numeric columns (e.g., SalesAmount, Quantity, Discount), create measures: `Avg Sales = AVERAGE(Sales[SalesAmount])`, `Max Sales = MAX(Sales[SalesAmount])`, `Min Sales = MIN(Sales[SalesAmount])`, `Distinct Products = DISTINCTCOUNT(Sales[ProductID])`, `Total Quantity = SUM(Sales[Quantity])`. Place them in a multi‑row card and add a slicer for Category. Observe how each responds. Then create a measure that uses `SUMX` to compute weighted average: `Weighted Price = SUMX(Sales, Sales[Quantity] * Sales[UnitPrice]) / SUM(Sales[Quantity])`. This introduces iterator functions. By the end, you'll have a toolkit of basic measures and understand when to use each aggregation type.",
                            "whatToSearch": "Power BI build DAX measures examples",
                            "resources": [
                                {
                                    "title": "Measures",
                                    "url": "https://www.geeksforgeeks.org/measures-in-power-bi/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Explore filter context with multiple tables",
                            "description": "Create a star schema: fact table (Sales) and dimension tables (Product, Customer, Date). Create measures: `Total Sales = SUM(Sales[Amount])`, `Total Cost = SUM(Sales[Cost])`, `Profit = [Total Sales] - [Total Cost]`. Add slicers from different dimensions (e.g., Product Category, Customer Region, Year). Observe how the measures update. Then create a measure that uses `CALCULATE` with `ALLSELECTED` to show a percentage relative to the current selection: `% of Selected = DIVIDE([Total Sales], CALCULATE([Total Sales], ALLSELECTED(Sales)))`. This demonstrates that filter context can be complex when multiple tables are involved. You'll learn that measures automatically propagate filters across relationships, and you can manipulate that propagation with CALCULATE and its filter modifiers.",
                            "whatToSearch": "DAX filter context Power BI slicer visual",
                            "resources": [
                                {
                                    "title": "Filter Context",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-measures#filter-context",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Measures",
                            "url": "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-measures",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Building DAX Measures",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Creating Measures", "Using Aggregations", "Organizing Measures"],
                            "description": "DAX measures are calculations that are evaluated at query time based on the current filter context. Unlike calculated columns, they do not consume storage space per row and are ideal for aggregations, ratios, and any calculation that must respond to user interactions. To create a measure, click 'New measure' in the Modeling tab and write an expression like `Total Sales = SUM(Sales[Amount])`. Measures are stored in the model and appear with a calculator icon in the Fields pane. A best practice is to create a dedicated table called 'Measures' to hold them, making the model cleaner. Measures can reference other measures, enabling reusability and cleaner formulas. A common mistake is using a measure where a calculated column would be more appropriate (e.g., row‑level categorization). After this subtopic, you'll be able to create measures, understand when to use them, and organize them effectively in your model.",
                            "whatToSearch": "Power BI build DAX measures examples",
                            "resources": [
                                {
                                    "title": "Measures",
                                    "url": "https://www.geeksforgeeks.org/measures-in-power-bi/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Understanding Filter Context",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Defining Filter Context", "Observing Filter Propagation", "Modifying with CALCULATE"],
                            "description": "Filter context is the set of filters that are applied to the data model when a measure is evaluated. These filters come from slicers, report‑level filters, page filters, and visual axes/legends. A measure like `SUM(Sales[Amount])` automatically respects all these filters. For example, if you put that measure in a table with Product, it shows sales per product because the Product column becomes part of the filter context for each cell. Understanding filter context is crucial for debugging why a measure returns unexpected results. You can modify filter context using `CALCULATE` and its filter modifiers (e.g., `ALL`, `KEEPFILTERS`). Row context (used in calculated columns and iterators) is separate from filter context; they interact through context transition. After this subtopic, you'll be able to explain filter context, predict how a measure will behave with given filters, and use CALCULATE to alter it intentionally.",
                            "whatToSearch": "DAX filter context Power BI slicer visual",
                            "resources": [
                                {
                                    "title": "Filter Context",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-measures#filter-context",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Using CALCULATE Function",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Applying CALCULATE", "Using Filter Modifiers", "Creating Dynamic Measures"],
                            "description": "`CALCULATE` is the most versatile DAX function because it lets you modify filter context. The syntax is `CALCULATE(expression, filter1, filter2, ...)`. The expression is evaluated in a context that is the existing context with the specified filters added or modified. Common uses: `CALCULATE(SUM(Sales[Amount]), Sales[Year] = 2023)` filters to a specific year; `CALCULATE(SUM(Sales[Amount]), ALL(Sales))` removes all filters from the Sales table; `CALCULATE(SUM(Sales[Amount]), ALLEXCEPT(Sales, Sales[Region]))` removes all filters except those on Region. You can also use table expressions like `FILTER` for complex conditions. A common pattern is `% of Total = DIVIDE([Total Sales], CALCULATE([Total Sales], ALL(Sales)))`. Mastering `CALCULATE` unlocks time intelligence, dynamic comparisons, and many other advanced calculations. After this subtopic, you'll be able to write measures that override or preserve filters and understand the order of filter application.",
                            "whatToSearch": "DAX CALCULATE function filter context",
                            "resources": [
                                {
                                    "title": "CALCULATE",
                                    "url": "https://www.geeksforgeeks.org/calculate-function-in-dax/",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Using Time Intelligence",
                    "goals": ["data-analyst", "data-interviews"],
                    "difficulty": "beginner",
                    "numberOfHours": 2,
                    "tags": ["Building Date Tables", "Applying YTD/QTD/MTD", "Comparing Periods"],
                    "whatToSearch": "Power BI time intelligence DAX date table",
                    "preparationIntro": {
                        "intro": "Time intelligence in DAX relies on a proper date table (one row per date, no gaps) and functions like TOTALYTD, TOTALQTD, TOTALMTD, SAMEPERIODLASTYEAR. You need a date dimension and a relationship to your fact table.",
                        "points": [
                            "Create or use a date table that spans your data and has columns like Year, Quarter, Month.",
                            "Relate the date table to the date column in your fact table.",
                            "Use TOTALYTD, TOTALQTD, TOTALMTD, and SAMEPERIODLASTYEAR in measures."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Create a date table using DAX",
                            "description": "Open a Power BI model that has a fact table with a date column (e.g., OrderDate). Go to the Modeling tab and click 'New table'. Enter: `DateTable = CALENDAR(MIN(Sales[OrderDate]), MAX(Sales[OrderDate]))`. This creates a contiguous date range from the earliest to latest order date. Now add calculated columns: `Year = YEAR(DateTable[Date])`, `Quarter = QUARTER(DateTable[Date])`, `Month = MONTH(DateTable[Date])`, `MonthName = FORMAT(DateTable[Date], \"MMM\")`. Mark the table as a date table: select it, then in the Table tools, click 'Mark as date table' and choose the Date column. Finally, create a relationship from DateTable[Date] to Sales[OrderDate]. This step ensures you have a proper date dimension, which is required for time intelligence to work correctly.",
                            "whatToSearch": "Power BI date table create Calendar",
                            "resources": [
                                {
                                    "title": "Date Table",
                                    "url": "https://www.geeksforgeeks.org/date-table-in-power-bi/"
                                }
                            ]
                        },
                        {
                            "title": "Write YTD and prior year measures",
                            "description": "Using the date table created above, create a measure: `Total Sales = SUM(Sales[Amount])`. Then create: `Sales YTD = TOTALYTD([Total Sales], DateTable[Date])`. Place both in a table visual with DateTable[Date] (or Year) as rows. Observe that YTD accumulates values up to each date within the year. Next, create: `Sales PY = CALCULATE([Total Sales], SAMEPERIODLASTYEAR(DateTable[Date]))`. Add this to the table to see year‑over‑year comparison. Create a measure for year‑over‑year change: `YoY % = DIVIDE([Total Sales] - [Sales PY], [Sales PY])`. Format as percentage. This exercise demonstrates how to build standard time‑based calculations that are essential for business reporting.",
                            "whatToSearch": "DAX TOTALYTD SAMEPERIODLASTYEAR",
                            "resources": [
                                {
                                    "title": "Time Functions",
                                    "url": "https://learn.microsoft.com/en-us/dax/totalytd-function-dax"
                                }
                            ]
                        },
                        {
                            "title": "Create a date table in Power Query for advanced control",
                            "description": "Instead of using DAX, create a date table in Power Query. Start with a blank query: `= List.Dates(#date(2020,1,1), 1461, #duration(1,0,0,0))`. Convert to table, add columns for Year, Quarter, Month, MonthName, and also add a column for Weekday. Then add a column for Fiscal Year using conditional logic. Load the table and mark it as a date table. This gives you complete control over the date table and is often preferred because Power Query transformations can be more flexible than DAX for complex calendars. After this step, you'll be able to build custom date tables that include fiscal periods, holidays, or any business‑specific attributes.",
                            "whatToSearch": "Power BI date table Power Query custom",
                            "resources": [
                                {
                                    "title": "Date Table",
                                    "url": "https://www.geeksforgeeks.org/date-table-in-power-bi/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Implement YTD, QTD, MTD measures",
                            "description": "Using the date table and relationship, create: `Sales YTD = TOTALYTD([Total Sales], DateTable[Date])`, `Sales QTD = TOTALQTD([Total Sales], DateTable[Date])`, `Sales MTD = TOTALMTD([Total Sales], DateTable[Date])`. Place them in a line chart with DateTable[Date] on the axis to see the accumulation. Also create: `Sales LY = CALCULATE([Total Sales], DATEADD(DateTable[Date], -1, YEAR))` and similar for quarter and month. Compare the performance of these measures when slicing by different date ranges. This step gives you a full toolkit for period‑to‑date calculations and period‑over‑period comparisons, which are staples of business intelligence.",
                            "whatToSearch": "DAX TOTALYTD TOTALQTD TOTALMTD Power BI",
                            "resources": [
                                {
                                    "title": "Time Functions",
                                    "url": "https://learn.microsoft.com/en-us/dax/totalytd-function-dax",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Use DATESYTD and CALCULATE for custom fiscal years",
                            "description": "If your fiscal year does not align with the calendar year, you can modify YTD calculations. Create a measure: `Sales Fiscal YTD = CALCULATE([Total Sales], DATESYTD(DateTable[Date], \"6-30\"))` (assuming fiscal year ends June 30). Test it by adding a table with Year (fiscal year) and comparing with the standard YTD. Also experiment with `DATESQTD` and `DATESMTD` for quarter and month. This demonstrates how to adapt time intelligence to business‑specific calendars, a common requirement in financial reporting.",
                            "whatToSearch": "DAX DATESYTD fiscal year",
                            "resources": [
                                {
                                    "title": "Time Functions",
                                    "url": "https://learn.microsoft.com/en-us/dax/datesytd-function-dax"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Time Intelligence",
                            "url": "https://learn.microsoft.com/en-us/dax/time-intelligence-functions-dax",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Creating Date Tables",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Building Date Tables", "Marking Date Tables", "Adding Calendar Columns"],
                            "description": "A date table is a required component for time intelligence in Power BI. It must contain one row per date, with no gaps, and span the full range of dates in your fact table. You can create a date table in DAX using `CALENDAR` or `CALENDARAUTO`, or in Power Query by generating a list of dates. After creating the table, you add columns for Year, Quarter, Month, Week, etc., using DAX or Power Query formulas. Then you must mark it as a date table (Table tools → Mark as date table) and relate it to the date column(s) in your fact tables with a one‑to‑many relationship. Without a proper date table, time intelligence functions like `TOTALYTD` will not work correctly. A common mistake is using the auto‑generated date hierarchies that Power BI creates—they are not full date tables and lack control. After this subtopic, you'll be able to create a robust date table and connect it to your model, setting the stage for all time‑based analysis.",
                            "whatToSearch": "Power BI create date table Calendar mark date table",
                            "resources": [
                                {
                                    "title": "Date Table",
                                    "url": "https://www.geeksforgeeks.org/date-table-in-power-bi/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using YTD, QTD, MTD",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "beginner",
                            "numberOfHours": 2,
                            "tags": ["Computing Year‑to‑Date", "Computing Quarter‑to‑Date", "Computing Month‑to‑Date"],
                            "description": "Year‑to‑date (YTD), quarter‑to‑date (QTD), and month‑to‑date (MTD) are common time aggregates that show cumulative values from the start of the period to the current date. In DAX, you use `TOTALYTD`, `TOTALQTD`, and `TOTALMTD`. For example, `Sales YTD = TOTALYTD(SUM(Sales[Amount]), DateTable[Date])`. These functions respect the filter context and work with any date selection. They also accept an optional year‑end date parameter for fiscal calendars. For more flexibility, you can use `DATESYTD` inside `CALCULATE` to achieve the same result. A common mistake is forgetting to have a proper date table and relationship, which causes these functions to return incorrect results. After this subtopic, you'll be able to implement period‑to‑date calculations and use them in reports to show running totals.",
                            "whatToSearch": "DAX TOTALYTD TOTALQTD TOTALMTD Power BI",
                            "resources": [
                                {
                                    "title": "Time Functions",
                                    "url": "https://learn.microsoft.com/en-us/dax/totalytd-function-dax",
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
            "title": "Visualizations Basics",
            "description": "Creating Charts and Visuals",
            "topics": [
                {
                    "title": "Using Basic Visuals",
                    "goals": ["data-analyst", "data-interviews"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Building Bar and Column Charts", "Creating Line Charts", "Designing Pie and Donut Charts"],
                    "whatToSearch": "Power BI bar column line pie chart",
                    "preparationIntro": {
                        "intro": "Power BI comes with many built-in visuals: bar and column charts for comparisons, line charts for trends over time, and pie or donut charts for proportions. Choose the right visual for the story you want to tell.",
                        "points": [
                            "Bar/column: drag a category to Axis, a measure to Values.",
                            "Line: use a date or category on Axis and one or more measures on Values.",
                            "Pie/donut: one category and one measure; use for shares of a whole."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Build a bar and a column chart",
                            "description": "Open Power BI Desktop and load a dataset with at least one categorical field (e.g., Product Category) and one numeric measure (e.g., Sales Amount). From the Visualizations pane, select 'Clustered bar chart'. Drag the category field to the Axis well and the numeric measure to the Values well. Notice that bars appear horizontally. Now, select 'Clustered column chart' from the same pane. This time, the bars appear vertically. Experiment with switching to stacked versions: 'Stacked bar' or 'Stacked column' adds a Legend field. Drag a second categorical field (e.g., Region) into the Legend well. Observe how the bars split into segments. Adjust formatting: change the data label position, axis titles, and colors. This exercise gives you hands‑on experience with the two most common comparison charts and teaches you when to use each orientation.",
                            "whatToSearch": "Power BI bar chart column chart create",
                            "resources": [
                                {
                                    "title": "Bar Charts",
                                    "url": "https://www.geeksforgeeks.org/bar-chart-in-power-bi/"
                                }
                            ]
                        },
                        {
                            "title": "Build a line chart for trends",
                            "description": "Using the same dataset, insert a 'Line chart' visual. Drag a date or time field (e.g., Order Date) to the Axis well. Drag a numeric measure (e.g., Sales Amount) to the Values well. Power BI automatically aggregates the measure over the time period. To add multiple lines, drag another measure (e.g., Profit) to the Values well or a categorical field (e.g., Product Category) to the Legend well. Format the line chart: change line thickness, add markers at data points, adjust the X‑axis to show months or quarters. If the dataset has many dates, use the 'Drill down' feature to expand hierarchies. This step teaches you how to visualize trends and patterns over time, a fundamental skill for any time‑series analysis.",
                            "whatToSearch": "Power BI line chart trend time",
                            "resources": [
                                {
                                    "title": "Line Charts",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-line-charts"
                                }
                            ]
                        },
                        {
                            "title": "Build a pie or donut chart",
                            "description": "Insert a 'Pie chart' visual. Drag a categorical field (e.g., Product Category) to the Legend well and a numeric measure (e.g., Sales Amount) to the Values well. Power BI automatically calculates the percentage share for each category. To create a donut chart, select the 'Donut chart' visual instead. Format the chart: turn on data labels, adjust the label position to show percentages, and set the colors. Experiment with a 'Donut chart' and place a card visual in the center to show the total. Be mindful of the number of slices: if you have more than five or six, the chart becomes cluttered and hard to read. In such cases, consider using a bar chart for better comparability. This exercise helps you understand when pie charts are appropriate and how to format them effectively.",
                            "whatToSearch": "Power BI pie chart donut proportion",
                            "resources": [
                                {
                                    "title": "Pie Charts",
                                    "url": "https://www.geeksforgeeks.org/pie-chart-in-power-bi/"
                                }
                            ]
                        },
                        {
                            "title": "Create a clustered column chart with drill‑down",
                            "description": "Load a dataset that includes a date hierarchy (e.g., Year, Quarter, Month). Insert a 'Clustered column chart'. Drag the date hierarchy to the Axis well. Notice that Power BI automatically creates a drill‑down icon. Click the double‑arrow icon to enable drill‑down; then click on a year to see quarterly breakdown, and on a quarter to see monthly. To drill back up, use the up‑arrow icon. This feature is invaluable for reports where users need to explore data at different granularities. Format the chart to show data labels only when drilling down. After this step, you'll be able to create interactive reports that let users explore hierarchies without additional pages or filters.",
                            "whatToSearch": "Power BI bar chart drill down hierarchy",
                            "resources": [
                                {
                                    "title": "Bar Charts",
                                    "url": "https://www.geeksforgeeks.org/bar-chart-in-power-bi/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Use a line chart with forecast",
                            "description": "With a line chart displaying a time series, enable the 'Forecast' feature. Select the visual, go to the Analytics pane (magnifying glass icon), and expand 'Forecast'. Set a number of forecast points (e.g., 5) and adjust the confidence interval. Power BI uses exponential smoothing to project future values based on the existing trend and seasonality. This is a powerful way to add predictive insight without writing DAX. Note that forecast works only with line charts and requires a continuous date axis. This step introduces you to built‑in analytics capabilities in Power BI visuals.",
                            "whatToSearch": "Power BI line chart forecast",
                            "resources": [
                                {
                                    "title": "Line Charts",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-line-charts",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Create a combination chart (line and column)",
                            "description": "Sometimes you need to show two different measures on the same axis—e.g., sales (columns) and profit margin (line). Insert a 'Line and stacked column chart' visual. Drag a category to the Shared axis, a measure (e.g., Sales) to Column values, and another measure (e.g., Profit Margin %) to Line values. Format the secondary axis so the line uses a different scale. You can also switch to 'Line and clustered column chart' if you have multiple columns. This technique helps you tell more complex stories without cluttering the report with multiple visuals.",
                            "whatToSearch": "Power BI line and column chart combo",
                            "resources": [
                                {
                                    "title": "Combination charts",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-combo-chart"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Visualizations",
                            "url": "https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-types-for-reports-and-q-and-a",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Creating Bar and Column Charts",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Comparing Categories with Bars", "Using Stacked and Clustered Variants", "Formatting Axis and Data Labels"],
                            "description": "Bar and column charts are the go‑to visuals for comparing values across categories. In Power BI, you choose a column chart when categories have short names (e.g., months) and a bar chart when categories have long names or there are many of them (e.g., product names). The Axis well holds the categorical field, and Values holds the measure. You can also add a Legend to break the bars into segments (stacked) or place them side by side (clustered). For example, a stacked column chart can show sales by product category, with each column divided by region. A common pitfall is using stacked charts when the primary goal is to compare totals across categories—clustered is often clearer. Formatting options include data labels, axis scaling, and color schemes. After this subtopic, you'll be able to create bar and column charts that clearly communicate comparisons and composition.",
                            "whatToSearch": "Power BI bar column chart Axis Values",
                            "resources": [
                                {
                                    "title": "Bar Charts",
                                    "url": "https://www.geeksforgeeks.org/bar-chart-in-power-bi/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Creating Line Charts",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Plotting Time Series", "Adding Multiple Series", "Using Forecast"],
                            "description": "Line charts excel at showing trends over time. In Power BI, you put a date or continuous field on the Axis and one or more measures on Values. If you add a Legend field, you get multiple lines, which can compare trends across categories (e.g., sales for each product over time). The line chart also supports the Analytics pane, where you can add forecast lines, average lines, and trend lines. A common mistake is using a line chart for non‑ordered categories (e.g., product names) where the order is meaningless—a bar chart would be more appropriate. For time series, ensure your date column is recognized as a date type so Power BI can sort it correctly. After this subtopic, you'll be able to build line charts that reveal trends, seasonality, and outliers, and you can extend them with built‑in analytics.",
                            "whatToSearch": "Power BI line chart time series trend",
                            "resources": [
                                {
                                    "title": "Line Charts",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-line-charts",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Creating Pie and Donut Charts",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Displaying Proportions", "Using Donut for Central KPI", "Avoiding Over‑Segmentation"],
                            "description": "Pie and donut charts show how a whole is divided into parts. In Power BI, you put a categorical field in Legend (or Category) and a numeric measure in Values. The donut chart leaves a hole in the center, which you can use to place a card or an image for a central KPI. However, these charts are often misused. The human eye struggles to compare angles across slices, especially with more than five categories. A bar chart is almost always better for comparing relative sizes. Use pie charts only when you have a small number of categories (≤5) and the goal is to emphasize the share of one or two segments. Formatting options include data labels (show percentages), colors, and hole size for donuts. After this subtopic, you'll know when to use (and not use) pie charts and how to format them for clarity.",
                            "whatToSearch": "Power BI pie donut chart proportion",
                            "resources": [
                                {
                                    "title": "Pie Charts",
                                    "url": "https://www.geeksforgeeks.org/pie-chart-in-power-bi/",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Using Tables and Matrices",
                    "goals": ["data-analyst", "data-interviews"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Creating Detailed Tables", "Building Pivot‑Style Matrices", "Applying Conditional Formatting"],
                    "whatToSearch": "Power BI table matrix visual",
                    "preparationIntro": {
                        "intro": "Table and matrix visuals show detailed or summarized data in a grid. Tables list rows and columns; matrices support row and column groups (like a pivot table) and subtotals.",
                        "points": [
                            "Table: add fields to Values (and optionally to Rows). Good for detailed lists.",
                            "Matrix: add fields to Rows, Columns, and Values. Supports drill-down and subtotals.",
                            "Use conditional formatting to highlight values (e.g. background color by value)."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Build a table with multiple columns",
                            "description": "Open Power BI Desktop and load a dataset with several fields. Insert a 'Table' visual. Drag fields from the Fields pane into the Values well. You can reorder them by dragging within the well. Resize columns by clicking and dragging the column headers. Right‑click a column to sort. To group data, drag a field (e.g., Category) to the Rows well; the table will show one row per category with aggregated values for the measures. Format the table: use the Format pane to adjust column widths, enable grid lines, and set font sizes. Finally, add conditional formatting: right‑click a numeric column, select 'Conditional formatting', and set a background color scale. This exercise gives you a solid foundation for creating detailed data grids that can serve as the basis for exception reports or detailed analysis.",
                            "whatToSearch": "Power BI table visual fields",
                            "resources": [
                                {
                                    "title": "Tables",
                                    "url": "https://www.geeksforgeeks.org/table-visualization-in-power-bi/"
                                }
                            ]
                        },
                        {
                            "title": "Build a matrix with rows and columns",
                            "description": "Insert a 'Matrix' visual. Drag a categorical field (e.g., Product Category) to the Rows well and another categorical field (e.g., Year) to the Columns well. Drag a numeric measure (e.g., Sales Amount) to the Values well. The matrix now displays a pivot table with categories down the rows and years across the columns. Expand the rows to see sub‑categories if your data has a hierarchy. Turn on row and column subtotals in the Format pane. Experiment with the 'Row headers' and 'Column headers' options to customize the appearance. Use the drill‑down buttons to navigate hierarchies. This step teaches you how to create cross‑tabulated views that are essential for financial reporting and multi‑dimensional analysis.",
                            "whatToSearch": "Power BI matrix rows columns drill down",
                            "resources": [
                                {
                                    "title": "Matrix",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/visuals/desktop-matrix-visual"
                                }
                            ]
                        },
                        {
                            "title": "Add conditional formatting to a table or matrix",
                            "description": "Take the table or matrix you built. Select the visual, then right‑click a numeric column and choose 'Conditional formatting'. In the dialog, select 'Background color' and choose a color scale based on the measure values. For example, set red for low values, yellow for medium, green for high. You can also add data bars or icons. In a matrix, you can apply conditional formatting to specific values or to the total cells. This feature makes it easy to spot outliers and performance issues at a glance. After this step, you'll be able to enhance your tables and matrices with visual cues that highlight important data points.",
                            "whatToSearch": "Power BI table conditional formatting",
                            "resources": [
                                {
                                    "title": "Conditional Formatting",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-conditional-table-formatting"
                                }
                            ]
                        },
                        {
                            "title": "Create a matrix with drill‑down hierarchies",
                            "description": "Create a date hierarchy (Year, Quarter, Month) in your model or use an existing one. Insert a matrix, drag the date hierarchy to Rows, and a category (e.g., Product) to Columns. Place a measure in Values. Notice the drill‑down icon on the rows. Click it to expand from Year to Quarter, and again to Month. This gives users a powerful way to explore data at different levels without creating multiple visuals. Format the matrix to show the hierarchy labels clearly and to include subtotals at each level. This exercise prepares you to build reports that accommodate different user needs for granularity.",
                            "whatToSearch": "Power BI matrix drill down hierarchy",
                            "resources": [
                                {
                                    "title": "Matrix",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/visuals/desktop-matrix-visual",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Use the table visual to create a detailed list with pagination",
                            "description": "If your dataset is large, the table visual may show only a portion of rows by default. You can enable pagination: in the Format pane, turn on 'Page breaks' and set the number of rows per page. Alternatively, use the 'Drill through' feature to let users navigate to a detailed list for a selected category. For example, create a table that shows aggregated sales by region, then set a drill‑through page that shows all orders for that region. This approach keeps the main report fast while providing access to underlying details. After this step, you'll be able to manage large datasets in table visuals without sacrificing performance.",
                            "whatToSearch": "Power BI table pagination drill through",
                            "resources": [
                                {
                                    "title": "Tables",
                                    "url": "https://www.geeksforgeeks.org/table-visualization-in-power-bi/",
                                    "type": "article"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Tables",
                            "url": "https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-tables",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Creating Tables",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Displaying Detailed Data", "Sorting and Resizing", "Applying Conditional Formatting"],
                            "description": "Table visuals in Power BI present data in a simple grid format. They are ideal for displaying detailed records, exception lists, or any data that benefits from a spreadsheet‑like view. You add fields to the Values well; you can also add a field to Rows to group the data. Tables support sorting by clicking column headers, resizing columns, and applying conditional formatting (background color, font color, data bars, icons). A common mistake is using tables to show aggregated data that would be better visualized with a chart—tables are best when users need to see the actual numbers or when the data is too granular for a chart. After this subtopic, you'll be able to build and format tables to present detailed data clearly and highlight key rows with conditional formatting.",
                            "whatToSearch": "Power BI table visual detailed data",
                            "resources": [
                                {
                                    "title": "Tables",
                                    "url": "https://www.geeksforgeeks.org/table-visualization-in-power-bi/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Creating Matrices",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Building Pivot Tables", "Using Hierarchies", "Adding Subtotals"],
                            "description": "Matrix visuals in Power BI are the equivalent of pivot tables in Excel. They allow you to put fields on Rows and Columns, and measures in Values, creating a cross‑tabulated view. Matrices support hierarchies (e.g., Year > Quarter > Month) with drill‑down capabilities, and they automatically add subtotals for each level. You can format the matrix to show or hide row/column headers, adjust subtotal labels, and apply conditional formatting to specific cells or totals. Matrices are especially useful for financial reports, sales by product and region, or any analysis that requires two dimensions of grouping. A common pitfall is over‑complicating the matrix with too many fields, making it hard to read. After this subtopic, you'll be able to create matrices that summarize data across two dimensions and provide interactive drill‑down.",
                            "whatToSearch": "Power BI matrix pivot rows columns",
                            "resources": [
                                {
                                    "title": "Matrix",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/visuals/desktop-matrix-visual",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Using Cards and KPIs",
                    "goals": ["data-analyst", "data-interviews"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Displaying Single Metrics", "Creating KPI Indicators", "Adding Targets and Trends"],
                    "whatToSearch": "Power BI card KPI visual",
                    "preparationIntro": {
                        "intro": "Card visuals show a single number (e.g. total revenue); KPI visuals show a value plus a target and indicate status (e.g. on track, behind). Both are useful for summary metrics on dashboards.",
                        "points": [
                            "Card: add one measure to Fields. Optionally add a category for multi-row card.",
                            "KPI: add a measure as Value, a target measure or column as Target, and optionally Trend axis.",
                            "Format labels and colors to match your theme."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Add a card with a key measure",
                            "description": "Insert a 'Card' visual from the Visualizations pane. Drag a measure (e.g., Total Sales) into the Fields well. The card displays the aggregated value. Format it: change the label text, adjust the font size, and set a background color. To create a multi‑row card, drag multiple measures into the Fields well, or add a categorical field to the 'Rows' well. For example, you can show Sales, Profit, and Quantity in one card visual. Cards are often placed at the top of a report page to give users an immediate sense of the most important numbers. After this step, you'll be able to add and format card visuals to highlight key metrics.",
                            "whatToSearch": "Power BI card visual single value",
                            "resources": [
                                {
                                    "title": "Cards",
                                    "url": "https://www.geeksforgeeks.org/card-visualization-in-power-bi/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Add a KPI with target and trend",
                            "description": "Insert a 'KPI' visual. Set the Value field to a measure (e.g., Sales). For Target, you can either select another measure (e.g., Sales Target) or a column containing target values. Add a Trend axis: typically a date field (e.g., Date) to show progress over time. The KPI visual displays the value, the target, a status indicator (green/red based on whether the value meets the target), and a trend line. Format the visual to set the direction of the indicator (e.g., higher is better) and the colors. This step teaches you how to create performance indicators that immediately communicate whether goals are being met.",
                            "whatToSearch": "Power BI KPI target trend indicator",
                            "resources": [
                                {
                                    "title": "KPI",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-kpi"
                                }
                            ]
                        },
                        {
                            "title": "Create a multi‑row card with custom layout",
                            "description": "Instead of a single card, use the 'Multi‑row card' visual to display several metrics in a compact format. Insert the visual, drag multiple measures (e.g., Sales, Profit, Quantity) into the Fields well. Format the card to show labels and values side‑by‑side or stacked. You can also add a categorical field to the 'Rows' well to create a small table of KPIs per category (e.g., sales per region). This visual is useful for dashboards where space is limited. After this exercise, you'll be able to present multiple metrics elegantly.",
                            "whatToSearch": "Power BI multi row card",
                            "resources": [
                                {
                                    "title": "Cards",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-card"
                                }
                            ]
                        },
                        {
                            "title": "Use a card with a dynamic title based on slicer selection",
                            "description": "Create a card visual that shows a measure, then add a slicer for a field like Year. To make the card's title dynamic, you can use a measure that changes based on selection. For example, create a measure: `Selected Year = SELECTEDVALUE(Year[Year], \"All Years\")`. Then create a card that uses that measure as the title. You can also combine it with the card's value to show something like \"Sales in 2023\". This advanced technique makes reports more interactive and context‑aware.",
                            "whatToSearch": "Power BI dynamic card title selectedvalue",
                            "resources": [
                                {
                                    "title": "Dynamic titles",
                                    "url": "https://community.powerbi.com/t5/Desktop/Dynamic-title-for-card-visual/m-p/234540"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Cards",
                            "url": "https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-card",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Creating Card Visuals",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Displaying Single Measures", "Using Multi‑Row Cards", "Formatting for Impact"],
                            "description": "Card visuals are the simplest way to display a single numeric value, such as total revenue, count of orders, or average rating. They are typically used in dashboards to give a quick summary of key metrics. You add one or more measures to the Fields well; with multiple measures, you get a multi‑row card. You can format the label, value font size, background, and even use conditional formatting to change the color based on the value. Cards do not support drill‑down or interactivity beyond being filtered by other visuals. A common mistake is using a card to show a number that is already displayed in a chart—cards are best for the top‑level KPIs that users want to see first. After this subtopic, you'll be able to create and format card visuals to highlight the most important metrics in your reports.",
                            "whatToSearch": "Power BI card visual key metric",
                            "resources": [
                                {
                                    "title": "Cards",
                                    "url": "https://www.geeksforgeeks.org/card-visualization-in-power-bi/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Creating KPI Visuals",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Setting Targets", "Using Trend Axes", "Configuring Status Indicators"],
                            "description": "KPI visuals go beyond a simple card by adding a target and a status indicator. You provide a value measure (e.g., actual sales), a target measure or column (e.g., budget), and optionally a trend axis (e.g., date). The visual shows the actual value, the target, a percentage of target, and a colored status (green if good, red if bad). You can configure whether higher values are better and set the color thresholds. The trend axis displays a mini line chart showing the value over time. KPIs are essential for performance dashboards where users need to see at a glance whether they are on track. A common pitfall is forgetting to set the target correctly—it must be a measure or a column that makes sense in the current context. After this subtopic, you'll be able to build KPI visuals that effectively communicate performance against goals.",
                            "whatToSearch": "Power BI KPI visual target indicator",
                            "resources": [
                                {
                                    "title": "KPI",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-kpi",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Using Map Visuals",
                    "goals": ["data-analyst", "data-interviews"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Plotting Locations", "Creating Choropleth Maps", "Handling Geocoding Issues"],
                    "whatToSearch": "Power BI map filled map geographic",
                    "preparationIntro": {
                        "intro": "Map visuals in Power BI show data by location: Map (bubble or point), Filled Map (region shading), and Shape Map (custom regions). You need location data (address, city, lat/long, or geographic hierarchy) for mapping.",
                        "points": [
                            "Map: Add Location (e.g. Country, City or Lat/Long) and Size/Legend for bubbles.",
                            "Filled Map: Use a geographic field (Country, State) and a measure for color intensity.",
                            "Ensure location names match built-in geography (or use latitude/longitude) for correct plotting."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Build a Map visual with locations",
                            "description": "Insert a 'Map' visual. Drag a geographic column (e.g., City, Country) into the Location well. If the column contains standard place names, Power BI will automatically geocode them. Add a numeric measure (e.g., Sales) to the Size well to create bubble sizes, or to the Legend well to color‑code by category. If some locations appear as \"Unknown\", it's often due to ambiguous or misspelled names. To fix this, you can provide latitude and longitude columns instead. Use the Format pane to adjust the map style, zoom level, and bubble colors. This step gives you the skills to create bubble maps that reveal geographical patterns in your data.",
                            "whatToSearch": "Power BI map visual location bubble",
                            "resources": [
                                {
                                    "title": "Map visual",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-map-tips-and-tricks"
                                }
                            ]
                        },
                        {
                            "title": "Build a Filled Map",
                            "description": "Insert a 'Filled Map' visual (sometimes called choropleth map). Drag a geographic field (e.g., State, Country) to the Location well and a measure (e.g., Sales) to the Color saturation well. The map shades each region based on the measure value. You can set a color scale in the Format pane. Filled maps are excellent for showing regional performance, such as sales by state or population density by country. A common issue is that the geographic names must exactly match the built‑in geography—if not, use latitude/longitude or consider a custom shape map. After this step, you'll be able to create region‑shaded maps that make geographic comparisons intuitive.",
                            "whatToSearch": "Power BI filled map choropleth",
                            "resources": [
                                {
                                    "title": "Filled map",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-filled-maps"
                                }
                            ]
                        },
                        {
                            "title": "Use latitude and longitude for precise mapping",
                            "description": "If your data includes precise latitude and longitude coordinates, insert a 'Map' visual. Drag the latitude column to the Latitude well and the longitude column to the Longitude well. You can add a measure to the Size well to create bubble sizes and a category to the Legend well for colors. This method avoids geocoding errors entirely and is ideal for store locations, customer addresses, or any dataset where you have exact coordinates. After this exercise, you'll be able to build maps that accurately plot points at specific coordinates.",
                            "whatToSearch": "Power BI map latitude longitude",
                            "resources": [
                                {
                                    "title": "Map visual",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-map-tips-and-tricks",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Create a custom shape map with JSON",
                            "description": "Power BI also supports 'Shape Map' visuals that use custom geographic boundaries defined in TopoJSON format. Insert a 'Shape Map' visual. In the Format pane, under 'Map settings', you can load a custom JSON file that defines your regions (e.g., sales territories, postal codes). Then assign a region field and a measure. This is advanced but useful when the built‑in geography doesn't match your business units. After this step, you'll know how to incorporate custom regional boundaries into your maps.",
                            "whatToSearch": "Power BI shape map custom JSON",
                            "resources": [
                                {
                                    "title": "Shape Map",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/visuals/desktop-shape-map"
                                }
                            ]
                        },
                        {
                            "title": "Handle geocoding issues by standardizing location names",
                            "description": "If your map shows 'Unknown' for many locations, you can clean the data in Power Query. For example, standardize state names (e.g., \"CA\" to \"California\"), or use a lookup table to map ambiguous names to standard ones. You can also add a custom column that concatenates city and country to improve accuracy. After cleaning, refresh the data and rebuild the map. This step prepares you to troubleshoot common mapping problems.",
                            "whatToSearch": "Power BI map geocoding location data",
                            "resources": [
                                {
                                    "title": "Filled map",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-filled-maps",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Map visuals",
                            "url": "https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-map-tips-and-tricks",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Using Map and Filled Map",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Plotting Points and Bubbles", "Shading Regions", "Configuring Map Styles"],
                            "description": "Power BI offers two primary map visuals: the Map visual (for points/bubbles) and the Filled Map (for region shading). The Map visual is ideal when you have exact locations (e.g., store addresses) and want to show relative size or category with bubbles. The Filled Map (choropleth) is better for comparing metrics across regions (e.g., sales by state). Both rely on Bing geocoding to convert location names to coordinates. To ensure accuracy, use standard geographic names or provide latitude/longitude. Format options include map style (road, aerial), zoom level, and color scales. A common pitfall is overloading a map with too many points, making it cluttered—use filters or drill‑through to manage density. After this subtopic, you'll be able to choose the right map type for your data and configure it for clear geographic insights.",
                            "whatToSearch": "Power BI map filled map geographic",
                            "resources": [
                                {
                                    "title": "Map tips",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-map-tips-and-tricks",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Geocoding and Location Data",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Preparing Location Data", "Using Latitude/Longitude", "Resolving Unknown Locations"],
                            "description": "Geocoding is the process of converting location names (city, address) into geographic coordinates for mapping. Power BI uses Bing services to perform this automatically, but it can fail if names are ambiguous or misspelled. To avoid \"Unknown\" locations, you can: (1) use standard names (e.g., \"New York\" instead of \"NYC\"); (2) add a geographic hierarchy (Country, State, City); (3) provide latitude and longitude columns for exact placement. You can also clean location data in Power Query by standardizing names or using a lookup table. For custom territories, consider the Shape Map visual with a TopoJSON file. Good location data ensures maps are accurate and reliable. After this subtopic, you'll be able to prepare location data for mapping and troubleshoot geocoding issues.",
                            "whatToSearch": "Power BI map geocoding location data",
                            "resources": [
                                {
                                    "title": "Filled map",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-filled-maps",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Using Gauge and Treemap",
                    "goals": ["data-analyst", "data-interviews"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Building Gauges for Progress", "Creating Treemaps for Hierarchies", "Highlighting Composition"],
                    "whatToSearch": "Power BI gauge treemap visual",
                    "preparationIntro": {
                        "intro": "Gauge visuals show a single value against a scale (e.g. min to max or target); treemaps show hierarchical part-to-whole with nested rectangles. Both are useful for dashboards and at-a-glance metrics.",
                        "points": [
                            "Gauge: Value, minimum, maximum, and optionally target. Good for KPIs like utilization or progress.",
                            "Treemap: Category and value; size = value. Use for hierarchy (e.g. Category → Product) and composition."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Add a gauge visual",
                            "description": "Insert a 'Gauge' visual. Drag a measure (e.g., Current Sales) to the Value well. Set the Minimum and Maximum values, either as constants or by referencing measures (e.g., 0 and Target Sales). Optionally, add a Target value to show a marker. Format the gauge: choose radial or linear style, set color ranges (e.g., red for low, green for high), and adjust the label position. Gauges are excellent for displaying progress toward a goal, such as quota attainment or completion percentage. Avoid using gauges for exact values—they are best for quick status checks. After this step, you'll be able to create gauges that visually convey performance relative to a goal.",
                            "whatToSearch": "Power BI gauge visual target",
                            "resources": [
                                {
                                    "title": "Gauge",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-radial-gauge-charts"
                                }
                            ]
                        },
                        {
                            "title": "Add a treemap",
                            "description": "Insert a 'Treemap' visual. Drag a categorical field (e.g., Product Category) to the Group well and a numeric measure (e.g., Sales) to the Values well. The rectangles' sizes represent the measure values. To add hierarchy, drag a second field (e.g., Product Name) to the Group well; the treemap will nest the smaller rectangles inside the larger ones. Treemaps are great for showing the distribution of a whole across many categories, especially when you have a large number of items. However, they can become hard to read if there are too many small rectangles. Use the Format pane to adjust label visibility and colors. After this step, you'll be able to create treemaps that reveal composition and hierarchy at a glance.",
                            "whatToSearch": "Power BI treemap hierarchy",
                            "resources": [
                                {
                                    "title": "Treemap",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-treemaps"
                                }
                            ]
                        },
                        {
                            "title": "Combine gauge with card and trend for a KPI dashboard",
                            "description": "Place a gauge visual next to a card showing the same measure, and a line chart showing the measure over time. This combination gives a complete picture: the gauge shows progress to target, the card shows the exact number, and the line chart shows the trend. Sync slicers across all visuals to make them interactive. This exercise helps you design a dashboard‑style layout for monitoring key performance indicators.",
                            "whatToSearch": "Power BI gauge card line combo",
                            "resources": [
                                {
                                    "title": "Gauge",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-radial-gauge-charts",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Use treemap with drill‑down to explore hierarchy",
                            "description": "In a treemap, you can enable drill‑down if you have a hierarchy. For example, if you put Category and then Product in the Group well, you can click on a category rectangle to expand it and see its products. Enable the drill‑down icon in the visual header. This makes the treemap interactive and allows users to explore the hierarchy progressively. Format the treemap to show labels only when hovering to keep the view clean. After this step, you'll be able to use treemaps for exploratory analysis.",
                            "whatToSearch": "Power BI treemap drill down",
                            "resources": [
                                {
                                    "title": "Treemap",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-treemaps",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Customize gauge color ranges based on performance",
                            "description": "In a gauge, you can set custom color ranges. Go to the Format pane, expand 'Gauge axis', then 'Color ranges'. Add ranges like 0–50% red, 50–80% yellow, 80–100% green. These thresholds can be static or dynamic using measures. For example, you could color red if the value is below 80% of target, green if above. This customization makes the gauge's message clearer at a glance. After this step, you'll be able to create gauges that automatically change color based on performance thresholds.",
                            "whatToSearch": "Power BI gauge color ranges",
                            "resources": [
                                {
                                    "title": "Gauge",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-radial-gauge-charts",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Gauge and treemap",
                            "url": "https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-treemaps",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Using Gauge Visuals",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Measuring Progress", "Setting Targets", "Applying Color Ranges"],
                            "description": "Gauge visuals are used to show a single value against a scale, often to indicate progress toward a goal. You provide a Value measure, Minimum and Maximum (e.g., 0 and 100%, or 0 and Target), and optionally a Target marker. Gauges can be radial or linear. They are best suited for KPIs like utilization, completion percentage, or any metric where you want to quickly see how close you are to a target. Formatting includes color ranges that can automatically change from red to green as the value improves. A common pitfall is using a gauge for precise numbers—cards or tables are better for exact values. After this subtopic, you'll be able to create gauges that effectively communicate progress and performance against goals.",
                            "whatToSearch": "Power BI gauge visual KPI",
                            "resources": [
                                {
                                    "title": "Gauge",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-radial-gauge-charts",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Using Treemap Visuals",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Visualizing Hierarchies", "Showing Part‑to‑Whole", "Using Drill‑Down"],
                            "description": "Treemap visuals display hierarchical data as a set of nested rectangles. Each rectangle's size is proportional to a measure, and its color can also represent a value. You put one or more categorical fields in the Group well to define the hierarchy, and a measure in Values. Treemaps are excellent for comparing many categories at once and for showing the composition of a whole. They support drill‑down: if you have a hierarchy (e.g., Category > Product), you can click on a category to see its sub‑rectangles. However, treemaps can become cluttered with many tiny rectangles; use them when you have a moderate number of categories (e.g., top 20). After this subtopic, you'll be able to create treemaps that reveal patterns in hierarchical data and use drill‑down to explore deeper levels.",
                            "whatToSearch": "Power BI treemap part to whole",
                            "resources": [
                                {
                                    "title": "Treemap",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-treemaps",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                }
            ]
        },

        // =========================================================================
        // PHASE 2: INTERMEDIATE POWER BI (Weeks 5-7)
        // =========================================================================
        {
            "section": 5,
            "title": "Advanced DAX",
            "description": "Complex Calculations and Patterns",
            "topics": [
                {
                    "title": "Using Iterator Functions",
                    "goals": ["data-analyst", "data-interviews"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Applying SUMX for Row‑by‑Row Logic", "Using AVERAGEX for Weighted Averages", "Distinguishing Row Context from Filter Context"],
                    "whatToSearch": "DAX SUMX AVERAGEX COUNTX iterator",
                    "preparationIntro": {
                        "intro": "Iterator functions (SUMX, AVERAGEX, COUNTX, etc.) loop over a table row by row and evaluate an expression in row context. They combine row context with the outer filter context and are essential for weighted averages, ratios, and row-level logic in measures.",
                        "points": [
                            "SUMX(Table, Expression) computes Expression per row and sums the results.",
                            "Row context is created by the iterator; filter context comes from the visual.",
                            "Use iterators when you need row-by-row logic (e.g. Quantity * Price per row then sum)."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Write a SUMX measure to compute total revenue from quantity and price",
                            "description": "Load a Sales table with columns Quantity and UnitPrice. Create a new measure: `Total Revenue = SUMX(Sales, Sales[Quantity] * Sales[UnitPrice])`. Place this measure in a card visual. Compare it to a simple `SUM(Sales[Revenue])` if you have a pre‑computed Revenue column. Notice that SUMX calculates the product row by row and then sums, which is necessary when the total revenue is not stored directly. Test the measure with different filters (e.g., product category) to see it updates correctly. Now, try to achieve the same result with a calculated column `LineTotal = [Quantity] * [UnitPrice]` and then `SUM(LineTotal)`. Observe that the measure using SUMX is more efficient because it avoids storing the intermediate column. This step demonstrates that iterators allow you to perform row‑level calculations on the fly, saving model space and keeping logic centralized.",
                            "whatToSearch": "DAX SUMX row by row measure",
                            "resources": [
                                {
                                    "title": "Iterator Functions",
                                    "url": "https://www.geeksforgeeks.org/iterator-functions-in-dax/"
                                }
                            ]
                        },
                        {
                            "title": "Use AVERAGEX to compute a weighted average",
                            "description": "Using the same Sales table, create a measure for weighted average price: `Weighted Avg Price = AVERAGEX(Sales, Sales[Quantity] * Sales[UnitPrice]) / SUM(Sales[Quantity])`. Wait, that's not correct—AVERAGEX returns the average of the expression per row, not the sum. Actually, to get weighted average, you need to sum the weighted values and divide by the sum of weights. A better approach: `Weighted Avg Price = DIVIDE(SUMX(Sales, Sales[Quantity] * Sales[UnitPrice]), SUM(Sales[Quantity]))`. But to practice AVERAGEX, create a measure: `Avg LineTotal = AVERAGEX(Sales, Sales[Quantity] * Sales[UnitPrice])`. This gives the average line total per row, which might be useful if you want the typical transaction value. Compare it to the simple average of the UnitPrice column. Understand that AVERAGEX is valuable when you need an average of a calculated expression that must be computed per row. After this step, you'll be able to choose between SUMX and AVERAGEX based on whether you need a total or an average.",
                            "whatToSearch": "DAX AVERAGEX COUNTX",
                            "resources": [
                                {
                                    "title": "Contexts",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-row-context"
                                }
                            ]
                        },
                        {
                            "title": "Use COUNTX to count rows that meet a condition",
                            "description": "Create a measure: `High Value Sales Count = COUNTX(Sales, IF(Sales[Quantity] * Sales[UnitPrice] > 1000, 1, BLANK()))`. This counts the number of sales transactions where the line total exceeds 1000. Alternatively, you can use `COUNTX(Sales, IF(Sales[Quantity] * Sales[UnitPrice] > 1000, 1))` – COUNTX counts non‑blank results. Compare with `COUNTROWS(FILTER(Sales, Sales[Quantity] * Sales[UnitPrice] > 1000))`. Both achieve the same, but the iterator version is often more concise. Notice how COUNTX respects filter context: if you add a slicer on region, the measure updates to count only high‑value sales in that region. This step shows how iterators can perform conditional counting without needing a separate filter step.",
                            "whatToSearch": "DAX COUNTX example",
                            "resources": [
                                {
                                    "title": "Iterator Functions",
                                    "url": "https://www.geeksforgeeks.org/iterator-functions-in-dax/"
                                }
                            ]
                        },
                        {
                            "title": "Distinguish row context and filter context with a nested iterator",
                            "description": "Create a measure that uses an iterator inside a CALCULATE. For example, `Total Sales = SUMX(Sales, Sales[Quantity] * Sales[UnitPrice])` already uses row context. Now, create a measure: `Sales of High Margin Products = CALCULATE(SUMX(Sales, Sales[Quantity] * Sales[UnitPrice]), FILTER(Products, Products[Margin] > 0.3))`. Here, the outer CALCULATE applies a filter on the Products table, which flows through the relationship to Sales. Inside SUMX, row context is created over the Sales table. The combination allows you to compute the sum only for rows that belong to high‑margin products. Experiment by replacing the FILTER with a simple `Products[Margin] > 0.3` to see that it works too. Then, try to use a variable to store the filtered table and then iterate over it. This exercise solidifies your understanding of how row context and filter context interact in complex measures.",
                            "whatToSearch": "DAX row context filter context context transition",
                            "resources": [
                                {
                                    "title": "Contexts",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-row-context",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Optimize iterator performance by reducing the iterated table",
                            "description": "If your Sales table is large, iterating over all rows with SUMX may be slow. Learn to reduce the number of rows iterated. For example, if you need to compute the total for a specific subset, use CALCULATE with a filter before the iterator: `High Sales = CALCULATE(SUMX(Sales, Sales[Quantity] * Sales[UnitPrice]), Sales[Amount] > 1000)`. Alternatively, you can create a variable that holds the filtered table: `VAR HighValueSales = FILTER(Sales, Sales[Quantity] * Sales[UnitPrice] > 1000) RETURN SUMX(HighValueSales, Sales[Quantity] * Sales[UnitPrice])`. This pattern improves readability and can sometimes improve performance by reducing the number of rows processed. Practice by writing both versions and using Performance Analyzer to compare durations. This step teaches you to think about efficiency when using iterators.",
                            "whatToSearch": "DAX SUMX performance optimization",
                            "resources": [
                                {
                                    "title": "Iterator Functions",
                                    "url": "https://www.sqlbi.com/articles/understanding-iterator-functions-in-dax/"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Iterators",
                            "url": "https://learn.microsoft.com/en-us/dax/sumx-function-dax",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Using SUMX, AVERAGEX, COUNTX",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Applying SUMX for Row‑Wise Totals", "Computing Weighted Averages with AVERAGEX", "Conditional Counting with COUNTX"],
                            "description": "Iterator functions in DAX are powerful because they allow you to evaluate an expression for each row of a table and then aggregate the results. `SUMX(Table, Expression)` sums the expression per row—essential when you need to compute a total from columns that aren't already aggregated, like `Sales[Quantity] * Sales[UnitPrice]`. `AVERAGEX` returns the average of the expression across rows; it's useful for weighted averages when combined with SUMX, but note that `AVERAGEX` alone gives the arithmetic mean of the expression per row, not a weighted average. `COUNTX` counts rows where the expression evaluates to a non‑blank value. These functions introduce row context inside a measure that already has filter context from the visual, enabling dynamic, row‑level calculations. A common mistake is using `SUMX` on a large table without filtering first, which can hurt performance. Also, forgetting that `COUNTX` counts blanks as ignored can lead to miscounts. After this subtopic, you'll be able to choose the right iterator for row‑level logic and implement complex aggregations that simple `SUM` or `AVERAGE` cannot handle.",
                            "whatToSearch": "DAX SUMX AVERAGEX COUNTX iterator",
                            "resources": [
                                {
                                    "title": "Iterator Functions",
                                    "url": "https://www.geeksforgeeks.org/iterator-functions-in-dax/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Understanding Row Context vs Filter Context",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Distinguishing Row and Filter Context", "Identifying Context Transition", "Debugging Context Issues"],
                            "description": "Row context is the concept of evaluating an expression for each row of a table individually. It exists automatically in calculated columns and is created by iterator functions like `SUMX` inside a measure. Filter context is the set of filters applied by slicers, visuals, and report filters. Measures start with filter context; when you use an iterator, you add row context on top of that. Understanding the difference is crucial for writing correct DAX. A classic issue is using a measure inside an iterator: the measure is evaluated in the row context of the iterator, but because measures contain their own filter context, a context transition occurs—the row context is transformed into a filter context. This can lead to unexpected results if you're not aware. Another pitfall is trying to use `SUM` inside a calculated column expecting it to sum only the visible rows—it sums the entire column because there's no filter context. After this subtopic, you'll be able to diagnose and fix context‑related errors, and you'll write DAX that behaves predictably in all scenarios.",
                            "whatToSearch": "DAX row context filter context context transition",
                            "resources": [
                                {
                                    "title": "Contexts",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-row-context",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Using Filter Functions",
                    "goals": ["data-analyst", "data-interviews"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Manipulating Filter Context with CALCULATE", "Applying FILTER for Complex Conditions", "Using ALL and ALLEXCEPT for Totals"],
                    "whatToSearch": "DAX FILTER ALL ALLEXCEPT CALCULATE",
                    "preparationIntro": {
                        "intro": "Filter functions (FILTER, ALL, ALLEXCEPT, REMOVEFILTERS) let you manipulate filter context in CALCULATE. ALL removes filters; FILTER returns a subset of a table; ALLEXCEPT keeps filters on certain columns.",
                        "points": [
                            "ALL(Table) or ALL(Column) removes filters for use inside CALCULATE.",
                            "FILTER(Table, Condition) returns rows that meet the condition.",
                            "ALLEXCEPT(Table, Col1, Col2) removes all filters except on those columns."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Use ALL in a measure to calculate percentage of total",
                            "description": "Load a sales table with a SalesAmount measure. Create a measure: `Total Sales = SUM(Sales[SalesAmount])`. Now create: `% of Total = DIVIDE([Total Sales], CALCULATE([Total Sales], ALL(Sales)))`. Place both in a table visual with a category (e.g., Product). The % of Total column shows each product's share of the overall sales, ignoring any filters applied to the product column. To verify, add a slicer on another dimension, like Region. Notice that the denominator still respects the region slicer because ALL(Sales) only removes filters from the Sales table, not from related tables. Now try `ALL(Product)` instead, and see the difference. This step teaches you how to compute ratios that compare against a total that is unaffected by specific filters.",
                            "whatToSearch": "DAX ALL remove filter CALCULATE",
                            "resources": [
                                {
                                    "title": "Filter Functions",
                                    "url": "https://www.geeksforgeeks.org/filter-functions-in-dax/"
                                }
                            ]
                        },
                        {
                            "title": "Use FILTER for custom logical conditions",
                            "description": "Create a measure that sums sales only for transactions exceeding $1000: `High Value Sales = CALCULATE(SUM(Sales[SalesAmount]), FILTER(Sales, Sales[SalesAmount] > 1000))`. Understand that `FILTER(Sales, ...)` returns a table of rows that meet the condition, and this table is used as a filter argument in CALCULATE. Compare with a simpler version: `CALCULATE(SUM(Sales[SalesAmount]), Sales[SalesAmount] > 1000)`—the simpler version works too because CALCULATE can accept simple filter expressions. However, FILTER becomes necessary when the condition references columns from related tables or when you need more complex logic (e.g., `FILTER(Sales, RELATED(Product[Category]) = \"Electronics\")`). Practice with a condition that involves a related table to see when FILTER is required. This step equips you to build dynamic filters that go beyond simple column comparisons.",
                            "whatToSearch": "DAX FILTER table expression",
                            "resources": [
                                {
                                    "title": "RELATED",
                                    "url": "https://learn.microsoft.com/en-us/dax/related-function-dax"
                                }
                            ]
                        },
                        {
                            "title": "Use ALLEXCEPT to compute share within a group",
                            "description": "Suppose you have a matrix with Region and Product. You want to show each product's share of its region's total. Create a measure: `% of Region = DIVIDE([Total Sales], CALCULATE([Total Sales], ALLEXCEPT(Sales, Sales[Region])))`. Place this in a matrix with Region on rows and Product on columns. The denominator will remove all filters except those on the Region column, so each product's sales are divided by the region's total. Compare with using `ALL(Sales)`—that would give a percentage of the overall total, not regional. ALLEXCEPT is useful for in‑group comparisons. This step teaches you how to preserve specific filter context while removing others.",
                            "whatToSearch": "DAX ALLEXCEPT filter context",
                            "resources": [
                                {
                                    "title": "Filter Functions",
                                    "url": "https://www.geeksforgeeks.org/filter-functions-in-dax/"
                                }
                            ]
                        },
                        {
                            "title": "Use RELATED in a calculated column to bring values from a dimension",
                            "description": "If you have a Sales fact table and a Product dimension table, create a calculated column in Sales: `ProductCategory = RELATED(Product[Category])`. This pulls the category from the Product table into each sales row. Now you can use ProductCategory in slicers or in other calculations without needing a relationship to the Product table for that specific attribute. However, this duplicates data and increases model size; use it only when you need the value for row‑level operations. In a measure, you could use `SELECTEDVALUE(Product[Category])` instead, but if you need to filter by category in a complex measure, the calculated column might simplify things. This step helps you decide when to denormalize using RELATED.",
                            "whatToSearch": "DAX RELATED calculated column",
                            "resources": [
                                {
                                    "title": "RELATED",
                                    "url": "https://learn.microsoft.com/en-us/dax/related-function-dax",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Use RELATEDTABLE in a measure to aggregate related rows",
                            "description": "Create a measure in the Product table: `Total Sales = SUMX(RELATEDTABLE(Sales), Sales[Quantity] * Sales[UnitPrice])`. This iterates over all sales rows related to the current product and sums the line totals. It's equivalent to `SUMX(Sales, Sales[Quantity] * Sales[UnitPrice])` in the context of the Product table, but RELATEDTABLE makes the relationship explicit. You can also use `COUNTROWS(RELATEDTABLE(Sales))` to count the number of sales per product. This pattern is especially useful when you need to aggregate child rows in a dimension table. After this step, you'll be able to write measures that roll up details from a fact table into a dimension table, which is common in scorecards.",
                            "whatToSearch": "DAX RELATEDTABLE SUMX",
                            "resources": [
                                {
                                    "title": "RELATEDTABLE",
                                    "url": "https://learn.microsoft.com/en-us/dax/relatedtable-function-dax"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Filter Functions",
                            "url": "https://learn.microsoft.com/en-us/dax/filter-function-dax",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Using FILTER, ALL, ALLEXCEPT",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Applying FILTER for Conditional Filters", "Removing Filters with ALL", "Preserving Selected Filters with ALLEXCEPT"],
                            "description": "Filter functions allow you to modify filter context within CALCULATE. `FILTER(Table, Condition)` returns a table of rows meeting the condition and is used when you need complex conditions involving multiple columns or related tables. `ALL(Table)` or `ALL(Column)` returns all rows/values, effectively removing that filter. It's commonly used to compute totals regardless of current selections. `ALLEXCEPT(Table, Column1, Column2)` removes all filters from the table except those on the specified columns, useful for calculating percentages within groups (e.g., each product's share of its category). A modern alternative to `ALL` is `REMOVEFILTERS`, which is more explicit. A common pitfall is using `ALL` when you meant `ALLEXCEPT`, resulting in unintended removal of filters. After this subtopic, you'll be able to precisely control filter context to create sophisticated measures like dynamic rankings, period‑over‑period comparisons, and custom aggregates.",
                            "whatToSearch": "DAX FILTER ALL ALLEXCEPT filter context",
                            "resources": [
                                {
                                    "title": "Filter Functions",
                                    "url": "https://www.geeksforgeeks.org/filter-functions-in-dax/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using RELATED and RELATEDTABLE",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Fetching Values with RELATED", "Aggregating Related Rows with RELATEDTABLE", "Cross‑Table Calculations"],
                            "description": "`RELATED` and `RELATEDTABLE` are essential for navigating relationships in DAX. `RELATED(Column)` is used in row context (e.g., in a calculated column on the many side) to pull a value from the one side of a relationship. For example, `Product[Category]` from the Sales table. `RELATEDTABLE(Table)` returns the table of rows related to the current row on the one side, allowing you to aggregate details in a dimension table (e.g., `SUMX(RELATEDTABLE(Sales), [Amount])`). A common mistake is using `RELATED` in a measure without row context—it will return an error. Instead, you might use `SELECTEDVALUE` or `CALCULATE` with a filter. Understanding these functions helps you write DAX that seamlessly crosses tables. After this subtopic, you'll be able to perform calculations that involve multiple tables without creating redundant columns.",
                            "whatToSearch": "DAX RELATED RELATEDTABLE relationship",
                            "resources": [
                                {
                                    "title": "RELATED",
                                    "url": "https://learn.microsoft.com/en-us/dax/related-function-dax",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Creating Advanced Measures",
                    "goals": ["data-analyst", "data-interviews"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Using Variables in DAX", "Building Dynamic Measures", "Implementing Common DAX Patterns"],
                    "whatToSearch": "DAX variables VAR advanced patterns",
                    "preparationIntro": {
                        "intro": "Advanced measures use VAR to store intermediate results (cleaner and often faster), and follow common patterns for dynamic calculations, rankings, and comparisons. Reusable patterns (e.g. from daxpatterns.com) solve many real-world scenarios.",
                        "points": [
                            "VAR Name = Expression; then use Name in the return expression. Variables improve readability and performance.",
                            "Dynamic calculations adapt to the selected dimension (e.g. show YTD when date is selected).",
                            "Use established DAX patterns for ranking, moving average, and period comparisons."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Use VAR in a measure to improve readability and performance",
                            "description": "Start with a complex measure that calculates year‑over‑year growth: `YoY Growth = (SUM(Sales[Amount]) - CALCULATE(SUM(Sales[Amount]), SAMEPERIODLASTYEAR(Date[Date]))) / CALCULATE(SUM(Sales[Amount]), SAMEPERIODLASTYEAR(Date[Date]))`. This is hard to read and evaluates the prior period twice. Rewrite it using VAR: `VAR Current = SUM(Sales[Amount]) VAR Prior = CALCULATE(SUM(Sales[Amount]), SAMEPERIODLASTYEAR(Date[Date])) RETURN DIVIDE(Current - Prior, Prior)`. The VAR version is clearer and likely faster because Prior is calculated once. Test both in Performance Analyzer to confirm. Now, add more VARs for intermediate steps like total customers or average order value, and combine them into a final expression. This step teaches you to use variables to write maintainable, efficient DAX.",
                            "whatToSearch": "DAX VAR variable measure",
                            "resources": [
                                {
                                    "title": "Variables",
                                    "url": "https://www.geeksforgeeks.org/variables-in-dax/"
                                }
                            ]
                        },
                        {
                            "title": "Build a dynamic YTD measure that changes based on selection",
                            "description": "Create a measure that shows YTD when a single year is selected, and the total for the selected period when multiple years are selected. Use `HASONEVALUE` to detect if only one year is selected. `Dynamic YTD = IF(HASONEVALUE(Date[Year]), TOTALYTD([Total Sales], Date[Date]), [Total Sales])`. Place it in a table with Year and see the behavior: when you filter to one year, it shows YTD; when you remove the year filter, it shows the total. Extend this to switch between YTD, QTD, or a rolling 12 months based on the granularity of the date selection. This pattern makes reports more flexible and reduces the need for multiple measures.",
                            "whatToSearch": "DAX dynamic measure HASONEVALUE",
                            "resources": [
                                {
                                    "title": "Dynamic Measures",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-measures",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Implement a ranking pattern using RANKX",
                            "description": "Create a measure that ranks products by sales: `Product Rank = RANKX(ALL(Product[ProductName]), [Total Sales])`. Place it in a table with ProductName and Total Sales. The ranking updates when you filter by other dimensions (e.g., region). To rank only within the current filter context, use `ALLSELECTED(Product[ProductName])` instead of `ALL`. To break ties, add a second argument like `[Total Sales]` again with `DESC` and `Dense`. Implement both a standard rank and a dense rank, and observe the differences. This pattern is widely used in leaderboards and performance comparisons.",
                            "whatToSearch": "DAX RANKX ranking pattern",
                            "resources": [
                                {
                                    "title": "DAX Patterns",
                                    "url": "https://www.daxpatterns.com/ranking/"
                                }
                            ]
                        },
                        {
                            "title": "Create a moving average measure for time series smoothing",
                            "description": "Compute a 3‑month moving average of sales: `Moving Avg 3M = AVERAGEX(DATESINPERIOD(Date[Date], LASTDATE(Date[Date]), -3, MONTH), [Total Sales])`. Place it in a line chart with Date on the axis to see the smoothed line. Test with different window sizes and understand that this pattern requires a proper date table and a relationship. You can also make the window dynamic using a parameter. This pattern helps in identifying trends without seasonal noise.",
                            "whatToSearch": "DAX moving average pattern",
                            "resources": [
                                {
                                    "title": "DAX Patterns",
                                    "url": "https://www.daxpatterns.com/rolling-average/"
                                }
                            ]
                        },
                        {
                            "title": "Adopt a pattern from DAX Patterns for period‑over‑period comparison",
                            "description": "Go to daxpatterns.com and select the 'Year‑over‑Year' pattern. Implement it in your model: `Sales YoY % = VAR Current = [Total Sales] VAR Previous = CALCULATE([Total Sales], SAMEPERIODLASTYEAR(Date[Date])) RETURN DIVIDE(Current - Previous, Previous)`. Then extend it to quarter‑over‑quarter and month‑over‑month using `DATEADD`. Practice by placing these measures in a matrix with years and months. This exercise solidifies your ability to adapt standard patterns to your specific business logic.",
                            "whatToSearch": "DAX patterns year over year",
                            "resources": [
                                {
                                    "title": "DAX Patterns",
                                    "url": "https://www.daxpatterns.com/time-patterns/"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Advanced DAX",
                            "url": "https://www.sqlbi.com/articles/introducing-dax/",
                            "type": "article"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Using Variables in DAX",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Defining Variables with VAR", "Improving Readability and Performance", "Managing Variable Scope"],
                            "description": "Variables in DAX allow you to store intermediate results within a measure, making formulas easier to read, debug, and maintain. You define a variable with `VAR Name = Expression` and then use it in a `RETURN` expression. Variables are evaluated only once, which can improve performance when the same expression would otherwise be evaluated multiple times. They also capture the context at the point of definition, so you can use them later without worrying about context changes. A common pattern is to store the total of a measure, then use it in a ratio. Variables are scoped to the measure and do not leak into other parts of the model. A pitfall is using variables that depend on each other in a way that creates circular dependencies, which DAX will detect and prevent. After this subtopic, you'll be able to write clean, efficient DAX measures using variables, reducing duplication and errors.",
                            "whatToSearch": "DAX VAR variable performance",
                            "resources": [
                                {
                                    "title": "Variables",
                                    "url": "https://www.geeksforgeeks.org/variables-in-dax/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Creating Dynamic Calculations",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Branching with HASONEVALUE", "Using SELECTEDVALUE for Dynamic Logic", "Building Context‑Aware Measures"],
                            "description": "Dynamic calculations in DAX adapt to the current filter context, allowing a single measure to behave differently based on what the user has selected. Common functions for this are `HASONEVALUE`, `ISFILTERED`, and `SELECTEDVALUE`. For example, you can show a YTD total when a single year is selected, and a grand total otherwise. This reduces the number of measures needed in a report. Another use is dynamic titles: `Selected Year = SELECTEDVALUE(Year[Year], \"All Years\")`. Dynamic calculations are essential for creating flexible, self‑service reports that don't require the developer to anticipate every possible user choice. A pitfall is overusing complex branching logic that becomes hard to maintain; keep the branches simple and well‑commented. After this subtopic, you'll be able to write measures that change their calculation based on user selections, making your reports more interactive and user‑friendly.",
                            "whatToSearch": "Power BI DAX dynamic measure conditional",
                            "resources": [
                                {
                                    "title": "Dynamic Measures",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-measures",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Implementing DAX Patterns",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Applying Standard Patterns", "Adapting Patterns to Your Model", "Avoiding Common Mistakes"],
                            "description": "DAX patterns are proven, reusable solutions for common business intelligence problems like ranking, moving averages, period‑over‑period comparisons, and dynamic segmentation. Websites like daxpatterns.com and SQLBI provide documented patterns with explanations and code. Implementing a pattern involves adapting the table and column names to your model, and testing with your data. Using patterns saves time, reduces bugs, and ensures best practices. For example, the ranking pattern uses `RANKX` with `ALL` or `ALLSELECTED` to rank within the current context. The moving average pattern uses `DATESINPERIOD` to define a sliding window. A common mistake is misusing `ALL` instead of `ALLSELECTED`, causing rankings to ignore filters. After this subtopic, you'll be able to recognize when a pattern fits your need, adapt it correctly, and combine patterns to solve complex requirements.",
                            "whatToSearch": "DAX patterns examples ranking YOY",
                            "resources": [
                                {
                                    "title": "DAX Patterns",
                                    "url": "https://www.daxpatterns.com/",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            "section": 6,
            "title": "Advanced Visualizations",
            "description": "Custom Visuals and Interactivity",
            "topics": [
                {
                    "title": "Using Advanced Visuals",
                    "goals": ["data-analyst", "data-interviews"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Building Scatter and Bubble Charts", "Creating Waterfall Charts for Financial Analysis", "Designing Funnel Charts for Conversion Tracking"],
                    "whatToSearch": "Power BI scatter waterfall funnel chart",
                    "preparationIntro": {
                        "intro": "Advanced visuals include scatter and bubble charts (correlations, distributions), waterfall (cumulative change), and funnel (conversion stages). Choose the right chart for the analytical story.",
                        "points": [
                            "Scatter: X and Y axes plus optional Size and Legend for bubble view.",
                            "Waterfall: Category and Value; use for starting value + changes = end value.",
                            "Funnel: Category and Value for stage-by-stage conversion."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Build a scatter chart to explore correlation between two measures",
                            "description": "Load a dataset containing at least two numeric measures that might correlate—e.g., Advertising Spend and Sales. Insert a 'Scatter chart' visual. Drag the first measure (e.g., Advertising Spend) to the X Axis well and the second measure (e.g., Sales) to the Y Axis well. Power BI will plot each data point (by default, each row, unless you have a category). To see a bubble chart, add a third measure to the Size well (e.g., Profit) and a category to the Legend well (e.g., Region). This will create bubbles of varying sizes, color‑coded by region. Format the chart by adjusting the axes scales, adding a trend line from the Analytics pane, and enabling data labels. Test the chart by selecting different regions in the legend—this filters the points. After this step, you'll be able to use scatter and bubble charts to visually identify correlations, outliers, and clusters in your data.",
                            "whatToSearch": "Power BI scatter bubble chart",
                            "resources": [
                                {
                                    "title": "Scatter Charts",
                                    "url": "https://www.geeksforgeeks.org/scatter-chart-in-power-bi/"
                                }
                            ]
                        },
                        {
                            "title": "Build a waterfall chart to show cumulative changes",
                            "description": "Prepare a dataset with a category column representing contributors to a change (e.g., Revenue Drivers: 'Starting Revenue', 'Product A Sales', 'Product B Sales', 'Discounts', 'Returns', 'Final Revenue'). Create a measure for the value (e.g., Amount). Insert a 'Waterfall chart' visual. Drag the category field to the Category well and the measure to the Value well. Power BI will automatically treat the first category as the starting total and the last as the ending total, with intermediate categories as changes. You can manually designate which categories are totals by clicking the 'Show as total' option in the category menu. Format the chart to color positive changes in green and negative in red. Use the Analytics pane to add a total line. This step teaches you how to use waterfall charts to clearly communicate the composition of a financial or operational change, such as revenue drivers or cost breakdowns.",
                            "whatToSearch": "Power BI waterfall chart",
                            "resources": [
                                {
                                    "title": "Waterfall",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-waterfall-charts"
                                }
                            ]
                        },
                        {
                            "title": "Build a funnel chart to visualize conversion stages",
                            "description": "Create a dataset with stage names (e.g., 'Leads', 'Qualified', 'Proposal', 'Won') and a measure for the count at each stage (e.g., Number of Opportunities). Insert a 'Funnel chart' visual. Drag the stage field to the Category well and the count measure to the Values well. The chart will display each stage as a bar whose width is proportional to the value. The stages must be in order from top to bottom. Format the chart to show data labels, adjust colors, and optionally show percentages. To use the funnel chart for a conversion analysis, you can add a calculated column for the drop‑off rate between stages. After this step, you'll be able to create funnel charts that highlight where your pipeline loses the most opportunities, helping you focus on conversion improvements.",
                            "whatToSearch": "Power BI funnel chart conversion",
                            "resources": [
                                {
                                    "title": "Funnel",
                                    "url": "https://www.geeksforgeeks.org/funnel-chart-in-power-bi/"
                                }
                            ]
                        },
                        {
                            "title": "Create a bubble chart with play axis for time‑based animation",
                            "description": "Using a dataset with a time dimension (e.g., Year), create a bubble chart with X and Y measures, Size measure, and Legend category. Add the time field to the 'Play axis' well (available in the bubble chart). A timeline slider appears; click the play button to see bubbles move over time. This adds a dynamic dimension to your analysis, revealing how relationships evolve. Format the animation speed and loop settings. This step extends the basic bubble chart to animated time‑series analysis, a powerful way to present changes in market share, product performance, or regional trends over time.",
                            "whatToSearch": "Power BI bubble chart play axis",
                            "resources": [
                                {
                                    "title": "Scatter Charts",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-scatter"
                                }
                            ]
                        },
                        {
                            "title": "Add a reference line to a scatter chart for threshold analysis",
                            "description": "In a scatter chart, go to the Analytics pane (magnifying glass icon). Expand 'Constant line' and add a line to the X axis and/or Y axis. Set the value (e.g., X = 5000, Y = 100000). Format the line style and label. This creates a quadrant analysis: points above/below the lines represent combinations that exceed thresholds. Use this to highlight products with high advertising spend but low sales (top‑left quadrant) or high sales with low spend (bottom‑right). After this step, you'll be able to add analytical lines to scatter charts to make insights like ROI classification immediate.",
                            "whatToSearch": "Power BI scatter chart constant line",
                            "resources": [
                                {
                                    "title": "Analytics pane",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-analytics-pane"
                                }
                            ]
                        },
                        {
                            "title": "Use the waterfall chart to break down a variance between actual and budget",
                            "description": "Load data with actual and budget values for multiple categories. Create a calculated column or measure for the variance (Actual - Budget). Build a waterfall chart with categories as the drivers (e.g., Price, Volume, Mix) and the variance measure as the values. Set the starting total as Budget and the ending as Actual. The chart will show how each driver contributes to the overall variance. Format the colors: positive variances (favorable) in green, negative (unfavorable) in red. This step applies the waterfall chart to one of its most common business use cases—variance analysis in financial reporting.",
                            "whatToSearch": "Power BI waterfall variance analysis",
                            "resources": [
                                {
                                    "title": "Waterfall",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-waterfall-charts"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Advanced Visuals",
                            "url": "https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-types-for-reports-and-q-and-a",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Creating Scatter and Bubble Charts",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Plotting Correlations with Scatter Charts", "Using Bubble Size for a Third Dimension", "Adding Trend Lines and Constant Lines"],
                            "description": "Scatter charts in Power BI plot two numerical measures against each other, making them ideal for revealing correlations, clusters, and outliers. By adding a third measure to the Size well, you create a bubble chart that encodes another dimension in bubble area. Adding a Legend (e.g., region or product) further splits the data into color‑coded groups. You can enhance scatter charts with trend lines (from the Analytics pane) to show the general direction of the relationship, or constant lines to create quadrants (e.g., high‑high, low‑high). A common pitfall is using scatter charts with too many points, making the chart unreadable—consider filtering or aggregating. Also, ensure your X and Y axes are meaningful; avoid plotting unrelated measures. After this subtopic, you'll be able to build scatter and bubble charts that effectively reveal relationships and patterns in your data, and you'll know when to apply them for exploratory analysis.",
                            "whatToSearch": "Power BI scatter bubble chart correlation",
                            "resources": [
                                {
                                    "title": "Scatter Charts",
                                    "url": "https://www.geeksforgeeks.org/scatter-chart-in-power-bi/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Creating Waterfall Charts",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Visualizing Cumulative Changes", "Performing Variance Analysis", "Formatting Increases and Decreases"],
                            "description": "Waterfall charts are designed to show how an initial value is affected by a series of positive and negative changes to reach a final value. In Power BI, you assign a Category field (e.g., drivers, months) and a Value measure. The visual automatically calculates the running total, showing each category's contribution as a floating bar. You can mark specific categories as totals (e.g., 'Start' and 'End') to anchor the chart. Waterfall charts are widely used in finance for profit bridges, in operations for cost breakdowns, and in sales for understanding revenue changes. A common mistake is using a waterfall chart when the categories are not additive or when the order is not logical. Formatting colors to differentiate increases (green) and decreases (red) is essential for clarity. After this subtopic, you'll be able to build waterfall charts that clearly communicate the components of a change, making them a staple in executive dashboards.",
                            "whatToSearch": "Power BI waterfall chart breakdown",
                            "resources": [
                                {
                                    "title": "Waterfall",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-waterfall-charts",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Creating Funnel Charts",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Displaying Conversion Stages", "Highlighting Drop‑Off Rates", "Optimizing Pipeline Analysis"],
                            "description": "Funnel charts in Power BI are ideal for visualizing sequential stages in a process, such as a sales pipeline, marketing conversion, or recruitment funnel. You assign the stage names to the Category well and a measure (e.g., count, value) to the Values well. The chart displays each stage as a bar whose width is proportional to the measure, showing the natural narrowing of the funnel. Funnel charts work best when the stages are in order and the measure decreases at each stage. A common pitfall is using a funnel chart for non‑sequential categories or when the values increase—that defeats the purpose. You can enhance the funnel by adding a calculated measure for the drop‑off percentage between stages. After this subtopic, you'll be able to design funnel charts that reveal where your process loses the most opportunities, enabling you to focus improvement efforts.",
                            "whatToSearch": "Power BI funnel chart pipeline stages",
                            "resources": [
                                {
                                    "title": "Funnel",
                                    "url": "https://www.geeksforgeeks.org/funnel-chart-in-power-bi/",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Using Custom Visuals",
                    "goals": ["data-analyst", "data-interviews"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Importing Custom Visuals from AppSource", "Configuring Certified Visuals", "Using R and Python Script Visuals"],
                    "whatToSearch": "Power BI custom visual AppSource import",
                    "preparationIntro": {
                        "intro": "Beyond built-in visuals, Power BI supports custom visuals from AppSource (and from files). You can also use R or Python scripts to generate custom charts. Import only from trusted sources and test in development first.",
                        "points": [
                            "Get more visuals: Insert → Get more visuals (AppSource) or from a file.",
                            "R/Python visuals: Write a script that outputs a plot; Power BI runs it with the visual's dataset.",
                            "Custom visuals may have different licensing and performance characteristics."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Import a custom visual from AppSource and add it to your report",
                            "description": "In Power BI Desktop, go to the Visualizations pane and click the ellipsis (…), then select 'Get more visuals'. This opens the AppSource marketplace. Search for a popular custom visual, such as 'Chiclet Slicer' or 'Bullet Chart'. Click 'Add' to import it into your report. The visual will appear in the Visualizations pane. Drag it onto the canvas and assign fields like you would with a built‑in visual. Explore its formatting options—many custom visuals offer extensive customization. Ensure you understand any data requirements; for example, a bullet chart needs a measure, a target, and optionally a comparative measure. After adding the visual, test it with different data and slicers to verify performance. This step teaches you how to extend Power BI's native capabilities with community‑built visuals, enabling you to meet specific design or analytical needs.",
                            "whatToSearch": "Power BI AppSource custom visual import",
                            "resources": [
                                {
                                    "title": "AppSource Visuals",
                                    "url": "https://www.geeksforgeeks.org/custom-visuals-in-power-bi/"
                                }
                            ]
                        },
                        {
                            "title": "Try an R visual to create a ggplot2 chart",
                            "description": "Ensure R is installed on your machine and configured in Power BI Desktop (Options & Settings → Options → R scripting). Insert an 'R script visual'. Drag columns from your dataset into the Values well; these become variables in your R script. Write a script that loads the `ggplot2` library and produces a plot. For example, `library(ggplot2); ggplot(dataset, aes(x=Category, y=Value)) + geom_bar(stat='identity')`. Run the script; the visual will display the generated plot. Customize the script further (e.g., themes, labels). Be aware that R visuals execute every time the report is refreshed or interacted with, which can impact performance. After this step, you'll be able to incorporate advanced statistical charts and custom layouts using R, broadening your visualization possibilities.",
                            "whatToSearch": "Power BI R visual script plot",
                            "resources": [
                                {
                                    "title": "R Python Visuals",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-python-visuals"
                                }
                            ]
                        },
                        {
                            "title": "Try a Python visual to create a matplotlib chart",
                            "description": "Similar to R, install Python and configure it in Power BI (Options → Python scripting). Insert a 'Python visual' and assign columns. Write a Python script that uses libraries like `matplotlib` or `seaborn` to create a chart. For example: `import matplotlib.pyplot as plt; plt.bar(dataset['Category'], dataset['Value']); plt.show()`. Run the script and view the output. Python visuals are useful for advanced analytics like clustering, time series decomposition, or custom heatmaps. Note that Python visuals in Power BI are limited to generating static images—they do not support interactivity like tooltips or cross‑filtering. This step equips you to bring Python's rich visualization ecosystem into Power BI for specialized analyses.",
                            "whatToSearch": "Power BI Python visual matplotlib",
                            "resources": [
                                {
                                    "title": "Python Visuals",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-python-visuals"
                                }
                            ]
                        },
                        {
                            "title": "Import a custom visual from a file (.pbiviz) for internal use",
                            "description": "If you have a custom visual file (e.g., from a developer or a private repository), import it into Power BI Desktop by clicking 'Get more visuals' and then selecting 'From a file'. Navigate to the `.pbiviz` file and add it. This is useful for using custom visuals that are not available on AppSource, such as company‑specific visuals. After importing, configure the visual with your data. Be aware that visuals from unknown sources can pose security risks; only use trusted files. This step prepares you to work with custom visuals in enterprise environments where security and proprietary charts are common.",
                            "whatToSearch": "Power BI import custom visual from file",
                            "resources": [
                                {
                                    "title": "Custom Visuals",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/developer/visuals/power-bi-custom-visuals"
                                }
                            ]
                        },
                        {
                            "title": "Review performance and compatibility of custom visuals",
                            "description": "After importing a custom visual, test its performance by adding it to a report with a large dataset. Use Performance Analyzer (View → Performance Analyzer) to measure the render time. Some custom visuals may be slower than built‑in ones, especially if they are not certified. Also check if the visual supports cross‑filtering and tooltips; some custom visuals may not participate in report interactivity. Understand the licensing terms: some custom visuals are free, others require payment. This step ensures you can evaluate custom visuals before deploying them in production reports, avoiding performance bottlenecks or unexpected behavior.",
                            "whatToSearch": "Power BI custom visual performance",
                            "resources": [
                                {
                                    "title": "Custom Visuals",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/developer/visuals/power-bi-custom-visuals"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Custom Visuals",
                            "url": "https://learn.microsoft.com/en-us/power-bi/developer/visuals/power-bi-custom-visuals",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Importing Custom Visuals",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Discovering AppSource Visuals", "Adding and Configuring Custom Visuals", "Managing Certifications"],
                            "description": "Custom visuals allow you to extend Power BI's native visualization set with community‑developed or custom‑built charts. You import them via the 'Get more visuals' button in the Visualizations pane, which opens AppSource—Microsoft's marketplace for certified and non‑certified visuals. Certified visuals undergo additional testing for security and performance and support cross‑filtering and tooltips. After importing, the visual appears in your Visualizations pane and can be used like any built‑in visual, with its own set of field wells and formatting options. Some custom visuals require a license; you can check the details in AppSource. A common pitfall is using too many custom visuals, which can increase report load time and maintenance complexity. Also, custom visuals may not be available in the Power BI service if your organization restricts them. After this subtopic, you'll be able to find, import, and configure custom visuals to meet specialized reporting needs, while understanding the trade‑offs involved.",
                            "whatToSearch": "Power BI import custom visual AppSource",
                            "resources": [
                                {
                                    "title": "AppSource Visuals",
                                    "url": "https://www.geeksforgeeks.org/custom-visuals-in-power-bi/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using R and Python Visuals",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Creating Custom Plots with R", "Leveraging Python Libraries", "Handling Script Execution"],
                            "description": "R and Python visuals enable you to write code that generates a plot directly in Power BI, giving you access to the entire ecosystem of statistical and graphical libraries (e.g., `ggplot2`, `matplotlib`, `seaborn`). To use them, you need R or Python installed locally and configured in Power BI. The visual passes the selected columns as a data frame named `dataset`, and your script must output a plot object. These visuals are powerful for advanced analytics like regression diagnostics, custom visualizations, or specialized charts not available elsewhere. However, they have limitations: they do not support interactivity (tooltips, cross‑filtering), they are evaluated on each refresh, and they may not work in the Power BI service unless the gateway or service has the required runtime installed. A common mistake is writing scripts that are too slow or that rely on missing libraries. After this subtopic, you'll be able to embed R and Python‑generated plots into your Power BI reports, adding a new dimension of analytical capability.",
                            "whatToSearch": "Power BI R Python visual script plot",
                            "resources": [
                                {
                                    "title": "R Python Visuals",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-python-visuals",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Adding Interactivity",
                    "goals": ["data-analyst", "data-interviews"],
                    "difficulty": "intermediate",
                    "numberOfHours": 3,
                    "tags": ["Designing Slicers for Filtering", "Implementing Drill‑Through Pages", "Creating Storytelling with Bookmarks"],
                    "whatToSearch": "Power BI slicers drill-through bookmarks",
                    "preparationIntro": {
                        "intro": "Interactivity in Power BI comes from slicers (filter by selection), cross-filtering and cross-highlighting between visuals, drill-through (navigate to a detail page with context), and bookmarks (save and restore view state for storytelling).",
                        "points": [
                            "Slicers: Add a Slicer visual and bind to a column; users select values to filter the report.",
                            "Drill-through: Add a drill-through page and pass a field (e.g. Product) as context.",
                            "Bookmarks: Capture current filters, sort, and visibility; use with buttons for guided stories."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Add slicers and configure cross-filtering interactions",
                            "description": "Insert a 'Slicer' visual and bind it to a categorical field (e.g., Region). Add another slicer for a date field (e.g., Year). Place them at the top of your report page. By default, both slicers will filter all visuals on the page. To customize which visuals are affected, go to the Format menu and select 'Edit interactions'. Click on a slicer, then choose the filter icon (paint roller) for the visuals you want it to affect, or the 'none' icon for those you want to ignore. Test by selecting values in the slicer—only the chosen visuals update. You can also set cross‑highlighting or cross‑filtering behavior from the Format pane of each visual. This step gives you control over how filters propagate, enabling you to create focused, uncluttered interactions.",
                            "whatToSearch": "Power BI slicer cross filter interaction",
                            "resources": [
                                {
                                    "title": "Slicers",
                                    "url": "https://www.geeksforgeeks.org/slicers-in-power-bi/"
                                }
                            ]
                        },
                        {
                            "title": "Create a drill-through page for detailed analysis",
                            "description": "Add a new page and name it 'Product Detail'. In the Fields pane, find a field you want to drill through on (e.g., Product Name). Right‑click and select 'Add to drill-through' (or drag it into the Drill‑through well on the page). This adds a drill‑through filter that will be applied when users drill through from another page. On the original page, add a visual (e.g., a table showing sales by product). Right‑click a product name and select 'Drill through' → 'Product Detail'. The report navigates to the detail page with the selected product applied as a filter. Add a 'Back' button using a shape and assign a bookmark to return. This step empowers users to explore data at a granular level without cluttering the main report.",
                            "whatToSearch": "Power BI drill-through page",
                            "resources": [
                                {
                                    "title": "Drill-Through",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-drillthrough"
                                }
                            ]
                        },
                        {
                            "title": "Use bookmarks and buttons to create a guided narrative",
                            "description": "Create several bookmarks that capture different report states. For example, one bookmark with a filter on '2023', another with '2024', and a third showing a detailed view of a specific visual. In the Bookmarks pane, create a new bookmark, name it, and ensure 'Data' and 'Current page' are selected. Then add buttons from the Insert ribbon: assign each button to a bookmark via the Action property. Test by clicking the buttons—the report state changes accordingly. You can also combine bookmarks with the Selection pane to show/hide visuals for step‑by‑step storytelling. This step equips you to build interactive reports that guide users through insights, mimicking a slide deck but with live data.",
                            "whatToSearch": "Power BI bookmarks buttons narrative",
                            "resources": [
                                {
                                    "title": "Bookmarks",
                                    "url": "https://www.geeksforgeeks.org/bookmarks-in-power-bi/"
                                }
                            ]
                        },
                        {
                            "title": "Create a button that resets all slicers",
                            "description": "On a report page, insert a button (e.g., a rectangle with text 'Reset'). In the Format pane, under Action, set Type to 'Bookmark'. Create a new bookmark that captures the state of the page with all slicers cleared. To capture the cleared state, manually clear all slicers, then create a bookmark and name it 'Reset'. Assign the button to that bookmark. Now when users click the button, all slicers reset. This pattern is essential for user‑friendly dashboards, especially when multiple slicers are in use.",
                            "whatToSearch": "Power BI reset slicer button",
                            "resources": [
                                {
                                    "title": "Bookmarks",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-bookmarks"
                                }
                            ]
                        },
                        {
                            "title": "Sync slicers across multiple pages",
                            "description": "Create two pages in your report. On page 1, add a slicer for Region. Go to the View tab and open the 'Sync slicers' pane. In the pane, you'll see the slicer listed. For each page, toggle the 'Sync' checkbox to indicate that the slicer's selection should be applied to that page, and the 'Visible' checkbox to decide if the slicer itself appears on that page. Test by selecting a region on page 1, then navigating to page 2—the same region filter is applied, even if the slicer is not visible. This ensures a consistent filtering experience across multi‑page reports.",
                            "whatToSearch": "Power BI sync slicers across pages",
                            "resources": [
                                {
                                    "title": "Sync slicers",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-slicers-sync"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Interactivity",
                            "url": "https://learn.microsoft.com/en-us/power-bi/create-reports/service-reports-visual-interactions",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Using Slicers",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Adding Slicers for User Filters", "Styling Slicers as Dropdowns or Tiles", "Controlling Visual Interactions"],
                            "description": "Slicers are one of the most powerful interactivity features in Power BI, allowing report consumers to filter the entire page (or specific visuals) with a single click. You add a slicer visual and bind it to a column; the slicer displays all distinct values. Slicers can be styled as a list, dropdown, or tile (e.g., button‑like). For dates, you can use a 'Between' or 'Relative date' slicer. Using the Edit interactions tool, you can control which visuals each slicer filters, allowing complex filtering logic. Slicers can also be synced across multiple pages so that a selection on one page carries over to others. A common pitfall is adding too many slicers, which can clutter the report; consider using a collapsed or horizontal layout. After this subtopic, you'll be able to design intuitive filtering experiences that let users explore data freely.",
                            "whatToSearch": "Power BI slicer filter interaction",
                            "resources": [
                                {
                                    "title": "Slicers",
                                    "url": "https://www.geeksforgeeks.org/slicers-in-power-bi/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using Drill-Through",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Setting Up Drill‑Through Pages", "Passing Context with Fields", "Adding Back Navigation"],
                            "description": "Drill‑through in Power BI allows users to right‑click a data point (or use a button) and navigate to a dedicated page that shows details related to that selection. To set it up, create a new report page, then in the Fields pane, right‑click a field (e.g., Customer) and select 'Add to drill‑through'. This adds the field to the Drill‑through well on that page. You can also drag fields manually. The drill‑through page can contain visuals that are filtered by the selected value. When users right‑click on a visual in another page, they'll see a drill‑through option for that field. You can also create a drill‑through button using a custom visual action. A common mistake is forgetting to add a back button or bookmark to return to the original page, leaving users stranded. After this subtopic, you'll be able to build drill‑through experiences that give users access to granular detail without overcomplicating the main report.",
                            "whatToSearch": "Power BI drill-through detail page",
                            "resources": [
                                {
                                    "title": "Drill-Through",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-drillthrough",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Using Bookmarks",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "intermediate",
                            "numberOfHours": 3,
                            "tags": ["Capturing Report States", "Creating Navigation Buttons", "Building Storytelling Experiences"],
                            "description": "Bookmarks capture the current state of a report page, including filters, slicer selections, sort order, visual visibility, and the active page. You create a bookmark from the View tab, then use it to navigate between states. Bookmarks are especially useful for creating guided narratives: you can create a series of bookmarks that show different aspects of the data, and then add buttons that switch between them. You can also use the Selection pane to show/hide visuals, combining with bookmarks to create interactive slides. A common pitfall is forgetting to update bookmarks when the report design changes—bookmarks retain the state at creation time, so you need to re‑capture them after modifications. After this subtopic, you'll be able to transform static reports into interactive storytelling tools that guide users through insights.",
                            "whatToSearch": "Power BI bookmarks buttons storytelling",
                            "resources": [
                                {
                                    "title": "Bookmarks",
                                    "url": "https://www.geeksforgeeks.org/bookmarks-in-power-bi/",
                                    "type": "article"
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            "section": 7,
            "title": "Report Design & Formatting",
            "description": "Creating Professional Reports",
            "topics": [
                {
                    "title": "Designing Report Layouts",
                    "goals": ["data-analyst", "data-interviews"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Applying and Customizing Themes", "Structuring Layouts with Shapes and Images", "Designing Accessible Reports"],
                    "whatToSearch": "Power BI report design themes layout",
                    "preparationIntro": {
                        "intro": "Report design includes applying themes for consistent colors and fonts, creating custom themes for branding, using shapes and images to structure the canvas, and designing for accessibility so reports work for everyone.",
                        "points": [
                            "Themes: Apply a built-in or custom theme so all visuals share colors and fonts.",
                            "Shapes and images: Add rectangles, icons, or logos for structure and branding.",
                            "Accessibility: Add alt text to visuals, ensure contrast and keyboard navigation where possible."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Apply a built‑in theme and then customize it manually",
                            "description": "Open an existing Power BI report or create a new one with a few visuals. Go to the View tab and click the Themes dropdown. Select a built‑in theme, such as 'Executive' or 'Innovate'. Observe how all visuals automatically update their colors and fonts to match the theme. Now, to customize further, select a specific visual, open the Format pane, and override a color (e.g., change the title color to a brand color). Notice that the overridden color stays with that visual even if you switch themes later. Save the report. This exercise demonstrates how themes provide a quick way to achieve consistency, and how you can still fine‑tune individual visuals when needed. After this step, you'll be able to apply a cohesive look to your report in seconds and understand the balance between global themes and per‑visual overrides.",
                            "whatToSearch": "Power BI theme apply customize",
                            "resources": [
                                {
                                    "title": "Themes",
                                    "url": "https://www.geeksforgeeks.org/themes-in-power-bi/"
                                }
                            ]
                        },
                        {
                            "title": "Create a custom theme JSON file for brand consistency",
                            "description": "Start with a simple JSON file (you can download a template from Microsoft's documentation). Define your brand colors under 'dataColors', for example: `\"dataColors\": [\"#2C3E50\", \"#E67E22\", \"#1ABC9C\", \"#E74C3C\"]`. Also set background, foreground, and accent colors. Optionally define semantic colors like 'good', 'neutral', 'bad' for conditional formatting. Save the file as `MyBrandTheme.json`. In Power BI Desktop, go to View → Themes → Browse and select your JSON file. The report updates with your brand colors. Check that visuals, cards, and slicers reflect the new palette. If any visual still shows old colors, reset its formatting to use the theme. This step prepares you to enforce corporate branding across all reports, ensuring a professional and recognizable appearance.",
                            "whatToSearch": "Power BI custom theme JSON brand",
                            "resources": [
                                {
                                    "title": "Custom Themes",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-report-themes"
                                }
                            ]
                        },
                        {
                            "title": "Add shapes and images to structure a report canvas",
                            "description": "Open a report page with several visuals. From the Insert ribbon, add a rectangle shape. Stretch it behind your key visuals to serve as a background panel. Use the Format pane to set its fill color (e.g., light gray) and send it to the back. Add a line shape as a divider between sections. Then insert an image (e.g., your company logo) and place it in the top‑left corner. Use the Selection pane (View → Selection) to arrange objects in front/back order. Align multiple shapes by selecting them and using the 'Align' options under the Format ribbon. This step gives you the skills to use shapes and images to create a clean, branded, and visually structured report that guides the reader's eye.",
                            "whatToSearch": "Power BI shapes images insert layout",
                            "resources": [
                                {
                                    "title": "Shapes Images",
                                    "url": "https://www.geeksforgeeks.org/shapes-and-images-in-power-bi/"
                                }
                            ]
                        },
                        {
                            "title": "Add alt text to visuals for screen reader compatibility",
                            "description": "Select a visual in your report, go to the Format pane, expand the 'General' section, and find the 'Alt text' field. Enter a concise description that explains what the visual shows and why it matters. For example, for a bar chart showing sales by region: \"Bar chart of total sales for each region. Asia leads with $2.1M, followed by Europe with $1.8M.\" Repeat for every meaningful visual. To test, use a screen reader (like Narrator on Windows) or simply verify that the alt text appears in the tooltip when you hover over the visual's border. This practice makes your reports accessible to visually impaired users, which is often required for compliance and reflects good design ethics.",
                            "whatToSearch": "Power BI alt text accessibility",
                            "resources": [
                                {
                                    "title": "Accessibility",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-accessibility-overview"
                                }
                            ]
                        },
                        {
                            "title": "Check color contrast and use accessible color schemes",
                            "description": "Use an online contrast checker (e.g., WebAIM) to test the foreground and background colors in your report. For text on a background, aim for a contrast ratio of at least 4.5:1. If your theme includes light text on a light background, adjust the colors accordingly. Also, avoid conveying information solely through color; add patterns or labels to differentiate segments. For example, in a line chart, use different line styles (solid, dashed) in addition to colors. Power BI's 'High contrast' view (under View → High contrast) can help you test how your report appears to users with certain visual impairments. This step ensures your reports are usable by a broader audience and meet accessibility standards.",
                            "whatToSearch": "Power BI color contrast accessibility",
                            "resources": [
                                {
                                    "title": "Accessibility",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-accessibility-overview"
                                }
                            ]
                        },
                        {
                            "title": "Create a consistent layout with grids and alignments",
                            "description": "Turn on the gridlines and snap‑to‑grid feature (View → Gridlines, View → Snap to grid). Arrange your visuals so they align horizontally and vertically. Use the 'Distribute' and 'Align' tools under the Format ribbon to evenly space a set of visuals. Group related visuals together using a background rectangle shape (as practiced earlier). Ensure that the most important visuals (e.g., KPIs) are placed at the top or in prominent positions. This step helps you build reports that look professionally laid out, reducing clutter and making it easier for users to find insights.",
                            "whatToSearch": "Power BI layout grid alignment",
                            "resources": []
                        },
                        {
                            "title": "Use the selection pane to manage overlapping objects",
                            "description": "Insert several shapes and images overlapping each other. Open the Selection pane (View → Selection). Here you can see the list of all objects on the page. Rename them (double‑click) for clarity, e.g., 'Header Background', 'Logo'. Use the 'Bring forward' and 'Send backward' buttons to control which object is on top. Hide objects temporarily by clicking the eye icon. This gives you fine control over the visual hierarchy, allowing you to create layered designs without accidentally hiding important visuals.",
                            "whatToSearch": "Power BI selection pane manage objects",
                            "resources": []
                        }
                    ],
                    "resources": [
                        {
                            "title": "Report Design",
                            "url": "https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-report-view",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Using Themes",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Applying Built‑in Themes", "Modifying Theme Colors", "Understanding Theme Inheritance"],
                            "description": "Themes in Power BI are a set of predefined formatting rules—colors, fonts, and default visual styles—that you can apply to an entire report with a single click. Built‑in themes like 'Executive' or 'Innovate' give you a polished starting point. When you apply a theme, every visual adopts its color palette and font scheme, ensuring consistency across pages. You can also customize a theme by selecting 'Customize current theme' from the dropdown, where you can manually adjust colors, fonts, and even the default formatting for specific visual types. A theme does not override per‑visual formatting you've already applied; you can choose to reset a visual to the theme by clicking the 'Revert to theme' option in its Format pane. A common mistake is applying a theme after manually formatting many visuals, leading to a mix of old and new styles. After this subtopic, you'll be able to use themes to enforce visual consistency quickly and understand how to manage overrides.",
                            "whatToSearch": "Power BI themes apply custom colors",
                            "resources": [
                                {
                                    "title": "Themes",
                                    "url": "https://www.geeksforgeeks.org/themes-in-power-bi/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Creating Custom Themes",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Writing JSON Themes", "Defining Semantic Colors", "Distributing Brand Themes"],
                            "description": "Custom themes allow you to apply your organization's exact branding to all reports. You create a JSON file that specifies `dataColors` (the main palette), `background`, `foreground`, `textClass` for fonts, and optionally `semanticColors` like 'good', 'neutral', 'bad' for conditional formatting. For example, `\"dataColors\": [\"#FF5733\", \"#33FF57\", \"#3357FF\"]`. You can also set default formatting for specific visual types (e.g., always use a sans‑serif font for titles). After creating the JSON, you import it via View → Themes → Browse. The theme then appears in the dropdown for easy reuse. A best practice is to store the JSON in a shared location so all report authors can use it. A pitfall is forgetting to include a fallback color for custom visuals or not testing the theme in high‑contrast mode. After this subtopic, you'll be able to build and deploy custom themes that maintain brand identity across your entire Power BI environment.",
                            "whatToSearch": "Power BI custom theme JSON brand",
                            "resources": [
                                {
                                    "title": "Custom Themes",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-report-themes",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Using Shapes and Images",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Adding Background Panels", "Inserting Logos and Icons", "Layering and Aligning Objects"],
                            "description": "Shapes and images are non‑data elements that help structure your report visually. You can add rectangles, circles, lines, or custom images from the Insert ribbon. Use them to create background panels that group related visuals, add decorative dividers, or place a company logo for branding. Shapes can have fill colors, borders, and transparency, and you can arrange them in layers using the Selection pane (bring to front/send to back). Images can be embedded from local files or linked from the web. A well‑designed layout uses shapes to define content areas, making the report easier to scan. However, overusing shapes can clutter the canvas and increase file size. After this subtopic, you'll be able to use shapes and images to create a clear visual hierarchy, separating sections and guiding the reader's attention without distracting from the data.",
                            "whatToSearch": "Power BI shapes images insert layout",
                            "resources": [
                                {
                                    "title": "Shapes Images",
                                    "url": "https://www.geeksforgeeks.org/shapes-and-images-in-power-bi/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Designing for Accessibility",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Adding Alt Text", "Ensuring Sufficient Contrast", "Supporting Keyboard Navigation"],
                            "description": "Accessibility in Power BI means making your reports usable by people with disabilities, including those who use screen readers, have low vision, or cannot use a mouse. Key practices include: adding alt text to every visual (right‑click visual → Format → General → Alt Text) that describes the visual's purpose and key takeaways; ensuring text and background colors have a contrast ratio of at least 4.5:1; using clear and descriptive titles and labels; and testing keyboard navigation (Tab key) to ensure all interactive elements are reachable. You should also avoid relying solely on color to convey information; supplement with patterns, icons, or labels. Power BI's Accessibility Checker (File → Options → Accessibility) can help identify issues. Accessible reports are not only compliant but also often clearer for all users. After this subtopic, you'll be able to design reports that are inclusive and meet modern accessibility standards.",
                            "whatToSearch": "Power BI accessibility alt text screen reader",
                            "resources": [
                                {
                                    "title": "Accessibility",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-accessibility-overview",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Formatting Visuals",
                    "goals": ["data-analyst", "data-interviews"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Customizing Titles and Axes", "Applying Conditional Formatting", "Creating Report Page Tooltips"],
                    "whatToSearch": "Power BI format visual conditional formatting",
                    "preparationIntro": {
                        "intro": "Formatting visuals involves customizing titles, backgrounds, legends, colors, and fonts. Conditional formatting applies colors or styles based on data (e.g. background color by value, data bars) to highlight patterns and exceptions.",
                        "points": [
                            "Use the Format pane (paint roller) for each visual: title, background, legend, axis.",
                            "Conditional formatting: In tables/matrices, set background or font color by rules or by value.",
                            "Report page tooltips: Create a small tooltip page and assign it to a visual so hover shows extra detail."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Customize the title, background, and legend of a chart",
                            "description": "Select a column chart in your report. Open the Format pane (paint roller icon). Expand the 'Title' section and change the text to something descriptive, e.g., 'Sales by Product Category'. Set the font size to 14 and color to a brand color. In the 'Background' section, add a light gray fill and a subtle border. In the 'Legend' section, change its position to 'Top' and adjust the font. Now, observe how these changes improve the visual's clarity. Next, go to the 'X axis' and 'Y axis' sections to format the axis titles and scales (e.g., set Y‑axis to start at 0). This step teaches you to systematically use the Format pane to make each visual self‑explanatory and aligned with your report's style.",
                            "whatToSearch": "Power BI format visual title legend",
                            "resources": [
                                {
                                    "title": "Formatting",
                                    "url": "https://www.geeksforgeeks.org/formatting-visuals-in-power-bi/"
                                }
                            ]
                        },
                        {
                            "title": "Apply conditional formatting to a table using rules and color scales",
                            "description": "Create a table visual showing products and their sales. Right‑click the Sales column and select 'Conditional formatting' → 'Background color'. In the dialog, choose 'Rules'. Add a rule: if value is greater than 100000, set background to green; if between 50000 and 100000, set to yellow; else red. Click OK. Now the table highlights high‑performing products in green and low‑performing in red. Alternatively, try the 'Color scale' option to create a gradient from low (red) to high (green). Format another column with data bars: select 'Conditional formatting' → 'Data bars'. This adds a bar inside each cell proportional to the value. These techniques turn a plain table into a visual dashboard element. After this step, you'll be able to apply conditional formatting to draw attention to patterns and exceptions directly within tables and matrices.",
                            "whatToSearch": "Power BI conditional formatting table",
                            "resources": [
                                {
                                    "title": "Conditional Formatting",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-conditional-table-formatting"
                                }
                            ]
                        },
                        {
                            "title": "Create a report page tooltip that shows detailed data on hover",
                            "description": "Add a new page to your report and rename it 'Tooltip'. Resize it to a smaller size (e.g., 500x400 pixels). On this page, add visuals that you want to appear when a user hovers over a data point—for example, a line chart showing sales over the last 12 months for the selected product. Ensure the page's 'Tooltip' property is set to 'On' in the Page Information section of the Format pane. Now, go back to your main page, select a visual (e.g., a bar chart of products), and in the Format pane, find the 'Tooltip' section. Set the tooltip to the 'Tooltip' page. Save and test: hover over a bar to see the tooltip page appear, showing the detailed line chart. This step gives you the skill to add rich contextual information without cluttering the main report canvas.",
                            "whatToSearch": "Power BI report page tooltip",
                            "resources": [
                                {
                                    "title": "Tooltips",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-tooltips"
                                }
                            ]
                        },
                        {
                            "title": "Format axis scales and labels for clarity",
                            "description": "Select a line chart showing sales over time. In the Format pane, go to the 'X axis' section. If the axis labels are overlapping, change the 'Maximum size' or rotate them. For dates, you can set the 'Type' to 'Categorical' or 'Continuous' to control the spacing. In the 'Y axis' section, set the 'Start' and 'End' values to appropriate ranges (e.g., start at 0) to avoid misleading viewers. Also, add a title for the axis (e.g., 'Sales in USD'). Formatting axes correctly ensures that your audience can accurately interpret the data. This step helps you avoid common pitfalls like truncated axes or unreadable labels.",
                            "whatToSearch": "Power BI format axis scale",
                            "resources": [
                                {
                                    "title": "Formatting",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-customize-title-background-and-legend"
                                }
                            ]
                        },
                        {
                            "title": "Use conditional formatting with DAX measures for dynamic rules",
                            "description": "Instead of static rules, create a DAX measure that returns a color code based on dynamic thresholds. For example, `Color = IF([Total Sales] > [Target], \"Green\", IF([Total Sales] > [Target]*0.8, \"Yellow\", \"Red\"))`. Then, in a table or matrix, apply conditional formatting using the 'Field value' option, and select this measure. This allows the formatting to adjust automatically as the target changes (e.g., with slicers). This advanced technique makes your conditional formatting truly dynamic and responsive to user selections.",
                            "whatToSearch": "Power BI conditional formatting field value",
                            "resources": [
                                {
                                    "title": "Conditional Formatting",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-conditional-table-formatting"
                                }
                            ]
                        },
                        {
                            "title": "Create a tooltip page with a gauge and a KPI for quick status",
                            "description": "Design a small tooltip page (e.g., 400x300 pixels). Add a gauge visual showing the current value against a target, and a card showing the percentage achieved. Set the page as a tooltip for a card visual on your main page that displays the overall sales. Now when you hover over the card, you see a quick status summary. This is useful for executive dashboards where you want to provide additional context without navigating away.",
                            "whatToSearch": "Power BI tooltip gauge KPI",
                            "resources": []
                        }
                    ],
                    "resources": [
                        {
                            "title": "Formatting",
                            "url": "https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-customize-title-background-and-legend",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Customizing Colors and Fonts",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Using the Format Pane", "Applying Theme Overrides", "Maintaining Consistency"],
                            "description": "Customizing colors and fonts in Power BI is done on a per‑visual basis via the Format pane. You can change almost every element: title (text, font, color, alignment), background (fill, transparency, border), legend (position, font), axis labels (size, color), data labels, and more. While themes provide a global starting point, you often need to override a specific visual to highlight a key insight or match a branding element. A best practice is to use theme colors as much as possible and only override when necessary—this keeps the report maintainable. Over‑customizing can lead to a patchwork appearance that confuses users. After this subtopic, you'll be able to efficiently format visuals to be both aesthetically pleasing and functionally clear, using the Format pane's many options.",
                            "whatToSearch": "Power BI format colors fonts visual",
                            "resources": [
                                {
                                    "title": "Formatting",
                                    "url": "https://www.geeksforgeeks.org/formatting-visuals-in-power-bi/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using Conditional Formatting",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Applying Rules and Color Scales", "Using Data Bars", "Dynamic Formatting with Measures"],
                            "description": "Conditional formatting applies visual styles—like background colors, font colors, data bars, and icons—based on the values in your data. In tables and matrices, you can set rules (e.g., if sales > 1000, color green), color scales (gradient from low to high), or data bars that show relative magnitude. For more advanced scenarios, you can use a DAX measure that returns a color value (e.g., `#FF0000`) and apply it via 'Field value'. Conditional formatting helps users quickly spot outliers, trends, and performance against thresholds. A common mistake is applying too many rules that make the table look like a rainbow; limit to one or two key metrics. After this subtopic, you'll be able to use conditional formatting to turn ordinary tables into powerful data visualization tools.",
                            "whatToSearch": "Power BI conditional formatting data bars",
                            "resources": [
                                {
                                    "title": "Conditional Formatting",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-conditional-table-formatting",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Using Report Page Tooltips",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Creating Tooltip Pages", "Assigning Tooltips to Visuals", "Designing Context‑Rich Hovers"],
                            "description": "Report page tooltips allow you to display a full Power BI page when a user hovers over a data point. This is perfect for showing additional context—like a trend line for a specific category, a table of underlying details, or a gauge showing performance against a target—without taking up space on the main canvas. You create a dedicated tooltip page, set its page size to a small dimension (e.g., 500x400), and design the visuals you want to appear. Then, for any visual on another page, you set its Tooltip property to this page. The tooltip will automatically filter based on the hovered data point (if the relationship exists). A common pitfall is making the tooltip page too large, which can be intrusive. After this subtopic, you'll be able to add rich, contextual detail to your reports, enhancing user experience without clutter.",
                            "whatToSearch": "Power BI report page tooltip hover",
                            "resources": [
                                {
                                    "title": "Tooltips",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-tooltips",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                }
            ]
        },

        // =========================================================================
        // PHASE 3: ADVANCED POWER BI (Weeks 8-10)
        // =========================================================================
        {
            "section": 8,
            "title": "Power BI Service & Collaboration",
            "description": "Publishing and Sharing Reports",
            "topics": [
                {
                    "title": "Using Power BI Service",
                    "goals": ["data-analyst", "data-interviews"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Publishing Reports to the Service", "Managing Workspaces and Permissions", "Building Dashboards", "Configuring Alerts and Subscriptions"],
                    "whatToSearch": "Power BI service publish workspace dashboard",
                    "preparationIntro": {
                        "intro": "The Power BI service (app.powerbi.com) is where you publish reports from Desktop, organize them in workspaces, and create dashboards by pinning visuals. Workspaces are the container for reports, datasets, and dashboards that you share with colleagues.",
                        "points": [
                            "Publish: From Desktop, use Publish to push the .pbix to a workspace in the service.",
                            "Workspaces: Create or use a workspace; add members with Viewer, Contributor, or Admin roles.",
                            "Dashboards: Pin visuals from reports to a dashboard for a single-page view."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Publish a report from Power BI Desktop to the service and verify the dataset",
                            "description": "Open a completed Power BI Desktop report that uses either cloud data sources (like Excel Online) or a gateway‑supported on‑premises source. In Desktop, click the 'Publish' button. A dialog appears showing your available workspaces. Choose a workspace (e.g., 'My Workspace' or a team workspace). Click 'Select'. Power BI uploads the .pbix file, including the data model and visuals. Once complete, a link appears: 'Open 'Report Name' in Power BI'. Click it to go to the service. Confirm that the report loads correctly and that the dataset appears under the workspace's 'Datasets' tab. Now, go to the dataset settings (gear icon → Settings → Manage datasets) and verify that the data source credentials are set and, if needed, the gateway is configured. This step ensures you can move reports from development to a shared environment and that refresh will work later.",
                            "whatToSearch": "Power BI publish report to service",
                            "resources": [
                                {
                                    "title": "Publishing",
                                    "url": "https://www.geeksforgeeks.org/publish-reports-to-power-bi-service/"
                                }
                            ]
                        },
                        {
                            "title": "Create a workspace, add members, and assign roles",
                            "description": "In the Power BI service, click 'Workspaces' in the left navigation, then 'Create workspace'. Give it a descriptive name (e.g., 'Sales Analytics – Dev'), and optionally a description. Choose the workspace's license mode (Premium if available, else Pro). After creation, click the workspace to open it. In the top‑right, click 'Access'. Here you can add users or groups by entering their email addresses. For each, select a role: Admin (full control), Member (can edit content, but not manage membership), Contributor (can create and edit content but not publish apps), or Viewer (read‑only). Understand that Members can also republish reports, while Viewers cannot. Save. Now add yourself as Admin and a colleague as Viewer. Ask your colleague to log in and verify they see the workspace but cannot edit reports. This step teaches you how to organize teams and control access levels appropriately.",
                            "whatToSearch": "Power BI workspace create members",
                            "resources": [
                                {
                                    "title": "Workspaces",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-create-the-new-workspaces"
                                }
                            ]
                        },
                        {
                            "title": "Pin visuals from a report to a dashboard",
                            "description": "Open a report that you've published. Hover over a visual and click the 'Pin visual' icon (a pushpin). A dialog appears asking you to choose an existing dashboard or create a new one. Select 'New dashboard', name it 'Executive Overview', and click 'Pin'. Repeat for a few other visuals from the same report or even from different reports in the same workspace. After pinning, navigate to the dashboard (under Dashboards in the workspace). Arrange the tiles by dragging them to appropriate positions. Resize tiles using the drag handles. Notice that clicking any tile opens the underlying report with the same filter context. This step shows you how to build a curated, single‑page view that aggregates key visuals from multiple reports—ideal for executives.",
                            "whatToSearch": "Power BI dashboard pin visual",
                            "resources": [
                                {
                                    "title": "Dashboards",
                                    "url": "https://www.geeksforgeeks.org/dashboards-in-power-bi/"
                                }
                            ]
                        },
                        {
                            "title": "Set up a data‑driven alert on a dashboard tile",
                            "description": "Create a dashboard tile that displays a single value, such as a card showing Total Sales. Ensure that the underlying dataset is set to refresh on a schedule (or you can manually trigger a refresh). On the dashboard, hover over the tile, click the ellipsis (…), and select 'Manage alerts'. In the alert dialog, choose a condition: for example, 'Above' and enter a threshold value (e.g., 1000000). Set the frequency (e.g., every refresh) and add recipients (including yourself). Save. Now, when the next refresh occurs and the value exceeds the threshold, you'll receive an email. Test by temporarily increasing the threshold to a value below current sales, then refreshing to see the alert fire. This step is critical for monitoring KPIs without constantly checking the dashboard.",
                            "whatToSearch": "Power BI data-driven alert dashboard",
                            "resources": [
                                {
                                    "title": "Alerts",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-alerts"
                                }
                            ]
                        },
                        {
                            "title": "Subscribe to a report or dashboard for email delivery",
                            "description": "Open a report or dashboard in the service. Click the 'Subscribe' button (bell icon) in the top bar. In the subscription panel, set the frequency (e.g., daily at 9 AM) and specify the recipients (yourself or a group). You can also choose whether to attach a full snapshot or a link. For reports, you can also specify which page to subscribe to. Click 'Save'. You'll receive an email at the scheduled time with a snapshot of the report (or a link). This is perfect for stakeholders who need regular updates without logging in. Verify that the email arrives and that the snapshot shows the current data based on the last refresh. You can later manage subscriptions from the 'My subscriptions' page.",
                            "whatToSearch": "Power BI subscribe email report",
                            "resources": [
                                {
                                    "title": "Subscriptions",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/collaborate-share/end-user-subscribe"
                                }
                            ]
                        },
                        {
                            "title": "Upload a report with large data and monitor publishing progress",
                            "description": "Take a .pbix file that contains a large dataset (e.g., hundreds of MB). Publish it to a workspace using Desktop. In the service, navigate to the dataset and check the 'Settings' → 'Data source credentials' to ensure credentials are set. Then, in the dataset's details, look at the 'Refresh history'. If the initial upload took time, note that the dataset may not be immediately ready for refresh. This step teaches you to handle large reports and understand the relationship between upload, dataset creation, and scheduled refresh.",
                            "whatToSearch": "Power BI publish large dataset performance",
                            "resources": []
                        },
                        {
                            "title": "Create a workspace with a specific audience and set up permissions",
                            "description": "Create a workspace for a department (e.g., 'Finance Reports'). Add members as Contributors so they can update reports, and add another group as Viewers who only need to view. Then, within the workspace, create a report and publish it. Ask a Viewer to access the report and attempt to edit (they won't be able to). This exercise demonstrates the importance of role‑based access and helps you design governance structures for your organization.",
                            "whatToSearch": "Power BI workspace roles permissions",
                            "resources": []
                        },
                        {
                            "title": "Create a dashboard from multiple reports and test cross‑filtering",
                            "description": "Pin visuals from two different reports that share a common field (e.g., both have a 'Region' filter). On the dashboard, add a slicer tile (if available) or use the 'Q&A' feature to create a filter. Observe that clicking a tile will take you to the source report; however, dashboard tiles do not cross‑filter each other directly. This step clarifies the difference between reports (interactive) and dashboards (static tiles).",
                            "whatToSearch": "Power BI dashboard multiple reports",
                            "resources": []
                        },
                        {
                            "title": "Manage alerts for multiple tiles and test frequency",
                            "description": "On a dashboard, set up alerts for two different tiles. Configure one to fire daily and another to fire only on refresh. Then manually refresh the dataset and see which alerts trigger. This helps you understand alert behavior and avoid overlapping notifications.",
                            "whatToSearch": "Power BI alerts frequency",
                            "resources": []
                        },
                        {
                            "title": "Subscribe to a report with different page and filter selections",
                            "description": "When subscribing to a report, you can choose a specific page and also apply a filter (e.g., only the 'North' region). Create a subscription that sends a snapshot of a filtered view to a stakeholder. Verify that the email shows exactly that view. This advanced subscription feature is useful for sending personalized updates to different groups.",
                            "whatToSearch": "Power BI subscription filters page",
                            "resources": []
                        }
                    ],
                    "resources": [
                        {
                            "title": "Power BI Service",
                            "url": "https://learn.microsoft.com/en-us/power-bi/fundamentals/power-bi-service-overview",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Publishing Reports",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Uploading .pbix Files", "Understanding Dataset and Report Separation", "Configuring Refresh Settings"],
                            "description": "Publishing a report from Power BI Desktop to the Power BI service is the act of uploading the .pbix file, which contains both the data model (dataset) and the report layout. After publishing, the service stores the dataset separately from the report, allowing you to manage refresh settings and permissions independently. You can publish to 'My Workspace' for personal use or to a workspace where you have Contributor or Admin rights. Once published, the dataset appears under the workspace's 'Datasets' tab, and the report appears under 'Reports'. A common pitfall is forgetting to set up data source credentials after publishing, causing refresh to fail. Also, if your data sources are on‑premises, you need a gateway. After this subtopic, you'll be able to publish reports, verify that the dataset is ready, and configure refresh to keep data current.",
                            "whatToSearch": "Power BI publish report workspace",
                            "resources": [
                                {
                                    "title": "Publishing",
                                    "url": "https://www.geeksforgeeks.org/publish-reports-to-power-bi-service/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Creating Workspaces",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Setting Up Workspaces", "Assigning Roles", "Organizing Content"],
                            "description": "Workspaces in the Power BI service are collaborative containers for reports, dashboards, and datasets. They replace the older 'Groups' concept and provide a modern way to manage access. You create a workspace for each team, project, or content area. Workspaces can have different license modes: if you have a Premium capacity, you can set the workspace to Premium so that all users with a free license can view content. Roles within a workspace include Admin (full control), Member (can edit but not manage membership), Contributor (can create/edit content but not publish apps), and Viewer (read‑only). A best practice is to separate development and production workspaces and use deployment pipelines to promote content. A common mistake is adding users as Members when they only need view access, which can lead to accidental changes. After this subtopic, you'll be able to create workspaces, assign appropriate roles, and organize content effectively.",
                            "whatToSearch": "Power BI workspace create manage",
                            "resources": [
                                {
                                    "title": "Workspaces",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-create-the-new-workspaces",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Creating Dashboards",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Pinning Visuals", "Designing Single‑Page Views", "Managing Dashboard Tiles"],
                            "description": "Dashboards in the Power BI service are collections of tiles that you pin from reports, Q&A, or other data sources. Unlike reports, dashboards are read‑only and display a curated set of visuals that give a high‑level overview. You can pin visuals from multiple reports, even from different workspaces, to a single dashboard. Tiles can be resized, rearranged, and have click‑through to the source report. Dashboards also support data‑driven alerts and subscriptions. A common mistake is overpopulating a dashboard with too many tiles, making it hard to scan; aim for 6–12 key visuals. You can also create a mobile layout to optimize for phones. After this subtopic, you'll be able to create dashboards that serve as effective landing pages for your stakeholders, aggregating insights from across your reports.",
                            "whatToSearch": "Power BI dashboard pin tiles",
                            "resources": [
                                {
                                    "title": "Dashboards",
                                    "url": "https://www.geeksforgeeks.org/dashboards-in-power-bi/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using Data-Driven Alerts",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Setting Alert Conditions", "Configuring Recipients", "Monitoring KPI Changes"],
                            "description": "Data‑driven alerts in Power BI notify you when a tile on a dashboard meets a specified condition, such as exceeding a target. Alerts can be set on tiles that display a single numeric value (cards or gauges). You define the condition (e.g., above 1000), the frequency (only on data refresh), and the recipients. Alerts are triggered after a scheduled or manual refresh, and an email is sent. This is ideal for monitoring KPIs like inventory levels, sales targets, or service metrics without constant manual checking. A limitation is that alerts only work on dashboard tiles, not directly on report visuals, and only for single‑value visuals. Also, you need Pro or Premium license to set up alerts. After this subtopic, you'll be able to set up proactive notifications for critical metrics, enabling faster response to data changes.",
                            "whatToSearch": "Power BI data-driven alert threshold",
                            "resources": [
                                {
                                    "title": "Alerts",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-alerts",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Subscribing to Reports and Dashboards",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Setting Up Email Subscriptions", "Customizing Snapshots", "Managing Subscriptions"],
                            "description": "Subscriptions allow you to deliver Power BI reports and dashboards to email inboxes on a schedule (daily, weekly, or after a refresh). For reports, you can subscribe to a specific page and even apply a filter (e.g., only show data for a particular region) before sending. The email contains a snapshot image (for dashboards) or a link to the report (with option to include a snapshot). Subscriptions are useful for recurring business reviews, executive summaries, or distributing insights to users who don't log into the Power BI service regularly. A common pitfall is subscribing to a report that uses RLS without ensuring the recipient has appropriate permissions—they will see data based on their own access. After this subtopic, you'll be able to set up and manage subscriptions to automate the distribution of insights.",
                            "whatToSearch": "Power BI subscribe email report dashboard",
                            "resources": [
                                {
                                    "title": "Subscriptions",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/collaborate-share/end-user-subscribe",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Sharing and Collaboration",
                    "goals": ["data-analyst", "data-interviews"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Sharing Reports and Dashboards", "Implementing Row-Level Security", "Publishing Apps", "Embedding Content"],
                    "whatToSearch": "Power BI share RLS apps embed",
                    "preparationIntro": {
                        "intro": "Sharing in Power BI means giving stakeholders access to reports and dashboards (via links, workspace membership, or apps). Row-level security (RLS) restricts which data users see. Apps package content for broad distribution; Embedded integrates reports into your own applications.",
                        "points": [
                            "Share: Grant access to a report or dashboard via link or workspace; use apps to package many items.",
                            "RLS: Define roles and DAX rules so users only see rows they are allowed to see.",
                            "Embedded: Use Power BI Embedded (Azure) or Publish to web for embedding in apps or public sites."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Share a report or dashboard with individual users",
                            "description": "In the Power BI service, navigate to a report or dashboard that you own or have share permissions on. Click the 'Share' button. A dialog appears where you can enter email addresses of users or groups. Optionally, allow recipients to reshare by checking 'Allow recipients to share'. Click 'Send'. The recipients receive an email with a link to the content. They can view it if they have a Power BI Pro license (or if the content is in a Premium capacity). To verify, log in as a recipient and check that the content appears in their 'Shared with me' list. This step teaches you how to give ad‑hoc access to specific users without adding them to a workspace.",
                            "whatToSearch": "Power BI share report dashboard",
                            "resources": [
                                {
                                    "title": "Sharing",
                                    "url": "https://www.geeksforgeeks.org/sharing-in-power-bi/"
                                }
                            ]
                        },
                        {
                            "title": "Configure row‑level security (RLS) in a dataset",
                            "description": "Open a dataset in Power BI Desktop that contains a table with a column that can be used to filter users (e.g., Region). Go to the Modeling tab and select 'Manage roles'. Create a new role, name it 'Regional Manager', and add a DAX filter: `[Region] = USERPRINCIPALNAME()`. To make this work, you'll also need a mapping table that translates user emails to allowed regions. For example, create a table 'UserRegion' with columns 'UserEmail' and 'Region'. Then the role filter becomes `[Region] = LOOKUPVALUE(UserRegion[Region], UserRegion[UserEmail], USERPRINCIPALNAME())`. Save and publish the dataset. In the service, go to the dataset settings → Security → Row‑level security, and assign users to the role. Test by using 'View as' to see what a user in that role would see. This step prepares you to enforce data privacy and ensure users only see their own slice of data.",
                            "whatToSearch": "Power BI row-level security RLS",
                            "resources": [
                                {
                                    "title": "RLS",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/enterprise/service-admin-rls"
                                }
                            ]
                        },
                        {
                            "title": "Create and publish an app from a workspace",
                            "description": "In a workspace that contains several reports and dashboards, click 'Create app' (or 'Publish app'). In the app editor, select which content to include. You can set an audience (e.g., 'Sales Team') and optionally provide permissions for that audience. Under 'Navigation', arrange how the app's content will be organized. After configuring, click 'Publish app'. Now, users who have access to the workspace or who are given the app link can install the app from the Apps list. They will see a curated experience. To update the app, make changes in the workspace, then go to 'Manage app' and 'Update app'. This step teaches you how to package multiple reports into a seamless user experience, ideal for distributing to large groups.",
                            "whatToSearch": "Power BI app publish workspace",
                            "resources": [
                                {
                                    "title": "Apps",
                                    "url": "https://www.geeksforgeeks.org/apps-in-power-bi/"
                                }
                            ]
                        },
                        {
                            "title": "Embed a report using Power BI Embedded (conceptual setup)",
                            "description": "If you have an Azure subscription and a Power BI Embedded capacity, you can embed reports into a custom application. The process involves: creating an Azure resource for Power BI Embedded; assigning a workspace to that capacity; generating an embed token; and using the JavaScript SDK to load the report in an iframe. For practice, you can simulate by using the 'Publish to web' feature (public) or by creating a sample app with the Power BI developer playground. Understand the difference between 'Publish to web' (unsecured, public) and Power BI Embedded (secured, embed in your own app). This step introduces you to the possibilities of white‑label analytics and customer‑facing dashboards.",
                            "whatToSearch": "Power BI Embedded embed report app",
                            "resources": [
                                {
                                    "title": "Embedded",
                                    "url": "https://azure.microsoft.com/en-us/products/power-bi-embedded/",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Share a report via link with an expiry or restriction",
                            "description": "In the Share dialog, you can also create a direct link that is not tied to specific users. Click 'Manage permissions' to create a link with an expiration date and optionally require the user to sign in. This is useful for sharing with external partners or for temporary access. Test by creating such a link and opening it in an incognito window.",
                            "whatToSearch": "Power BI share link expiration",
                            "resources": []
                        },
                        {
                            "title": "Test RLS with different user roles using the 'View as' feature",
                            "description": "In the service, open a report that has RLS configured. In the top bar, click 'View as' (next to your profile). Enter an email address of a user assigned to a role, and optionally select that role. The report will refresh to show only the data that user would see. This is a critical validation step to ensure RLS works correctly before sharing with real users.",
                            "whatToSearch": "Power BI view as RLS test",
                            "resources": []
                        },
                        {
                            "title": "Create an app with multiple audiences for different user groups",
                            "description": "In the app editor, you can define multiple audiences (e.g., 'Executive' and 'Sales') and assign different reports to each. Users will see only the content intended for their audience based on their permissions. This allows you to distribute a single app to heterogeneous user groups with a tailored experience.",
                            "whatToSearch": "Power BI app audiences",
                            "resources": []
                        }
                    ],
                    "resources": [
                        {
                            "title": "Sharing",
                            "url": "https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-share-dashboards",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Sharing Reports and Dashboards",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Granting Access via Links", "Managing Permissions", "Using Shared with Me"],
                            "description": "Sharing in Power BI allows you to give specific individuals or groups access to a report or dashboard without adding them to a workspace. You use the Share button, enter email addresses, and optionally allow resharing. Shared content appears in the recipient's 'Shared with me' section. Sharing is ideal for ad‑hoc requests or when you need to give access to a limited set of users. However, sharing does not provide the same organizational control as workspace membership or apps. A common pitfall is sharing a report that uses RLS without ensuring the recipient's role is correctly assigned—they will see data based on their own permissions. Also, sharing a report does not automatically share the underlying dataset, but the dataset is implicitly accessible through the report. After this subtopic, you'll be able to share reports and dashboards securely, understanding the permissions implications.",
                            "whatToSearch": "Power BI share report dashboard link",
                            "resources": [
                                {
                                    "title": "Sharing",
                                    "url": "https://www.geeksforgeeks.org/sharing-in-power-bi/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using Row-Level Security",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Defining RLS Roles", "Writing DAX Filters", "Testing and Assigning Users"],
                            "description": "Row‑Level Security (RLS) restricts data access at the row level based on the user's identity. You define roles in the data model (Power BI Desktop) with DAX filters, such as `[SalesRegion] = USERPRINCIPALNAME()`, where `USERPRINCIPALNAME()` returns the logged‑in user's email. For more complex scenarios, you can create a mapping table that links users to allowed values. After publishing, you assign users to roles in the service. RLS is enforced in the service; in Desktop, you can test by using 'View as' roles. A common mistake is forgetting that RLS applies only to users accessing the report via the service; it does not restrict access in Desktop. Also, if you have multiple roles, a user may see the union of all filters unless you set dynamic rules. After this subtopic, you'll be able to implement RLS to ensure users see only the data they are authorized to see, a critical requirement for multi‑tenant or sensitive data environments.",
                            "whatToSearch": "Power BI RLS row level security DAX",
                            "resources": [
                                {
                                    "title": "RLS",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/enterprise/service-admin-rls",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Creating Apps",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Packaging Content", "Setting Audiences", "Updating Apps"],
                            "description": "Apps in Power BI allow you to bundle one or more reports and dashboards from a workspace into a single, curated experience for end users. When you publish an app, users see a streamlined navigation without the underlying workspace complexity. You can define audiences (groups of users) that see different sets of content, tailoring the app for different roles. Apps are the recommended way to distribute content to large numbers of users because they provide a clean interface and you control what users see. When you update content in the workspace, you need to update the app to reflect those changes; users get the latest version automatically. A common pitfall is forgetting to update the app after making changes, leaving users on an old version. After this subtopic, you'll be able to create and manage apps to distribute content professionally and efficiently.",
                            "whatToSearch": "Power BI app create publish",
                            "resources": [
                                {
                                    "title": "Apps",
                                    "url": "https://www.geeksforgeeks.org/apps-in-power-bi/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Power BI Embedded",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Embedding Reports in Custom Apps", "Using Embed Tokens", "Comparing Publish to Web"],
                            "description": "Power BI Embedded allows you to embed Power BI reports, dashboards, and tiles into your own applications, providing analytics as part of your software product. You need a Power BI Embedded capacity in Azure (or a Premium capacity) to host the content. The embedding process involves authenticating users, generating an embed token, and using the JavaScript SDK to load the report. This is different from 'Publish to web', which makes reports publicly accessible without authentication. Power BI Embedded is ideal for ISVs (Independent Software Vendors) who want to embed analytics into their SaaS products, or for enterprises that want to embed reports into internal portals. A key challenge is managing authentication and permissions, often using Azure Active Directory. After this subtopic, you'll understand the architecture of Power BI Embedded and be able to evaluate when it's appropriate to use for your organization or product.",
                            "whatToSearch": "Power BI Embedded embed report app",
                            "resources": [
                                {
                                    "title": "Embedded",
                                    "url": "https://azure.microsoft.com/en-us/products/power-bi-embedded/",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            "section": 9,
            "title": "Data Refresh & Performance",
            "description": "Optimizing and Automating",
            "topics": [
                {
                    "title": "Setting up Data Refresh",
                    "goals": ["data-analyst", "data-interviews"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Configuring Scheduled Refresh", "Deploying On‑Premises Gateways", "Building Dataflows", "Implementing Incremental Refresh", "Troubleshooting Refresh Failures"],
                    "whatToSearch": "Power BI data refresh gateway dataflow incremental",
                    "preparationIntro": {
                        "intro": "Data refresh in the Power BI service updates the dataset from the source. You configure scheduled refresh (daily, hourly), use a gateway for on‑premises sources, and can use dataflows and incremental refresh for large or complex scenarios.",
                        "points": [
                            "Scheduled refresh: Set in the dataset settings; choose frequency and time zone.",
                            "Gateway: Install and configure an on‑premises gateway when the data source is not in the cloud.",
                            "Incremental refresh: Load only new or changed data to speed refresh and reduce load.",
                            "Use refresh history and gateway logs to troubleshoot failed refreshes."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Configure scheduled refresh for a dataset with cloud data sources",
                            "description": "After publishing a report that uses cloud data sources (e.g., Azure SQL Database, SharePoint, Excel Online), navigate to the workspace containing the dataset. Click the dataset's 'Settings' (gear icon). Under 'Scheduled refresh', set the toggle to 'On'. Choose the frequency: you can select daily, weekly, or (with Premium) up to 48 times per day. Select the time zone and specific times. For example, set a daily refresh at 5:00 AM. Ensure the 'Data source credentials' section shows that credentials are valid. Then, click 'Apply'. To test, click 'Refresh now' in the dataset menu. Monitor the refresh progress in the dataset's 'Refresh history'. After the refresh completes, verify that the report visuals show updated data. This step ensures your reports stay current with minimal manual intervention, a critical skill for maintaining production reports.",
                            "whatToSearch": "Power BI scheduled refresh configure",
                            "resources": [
                                {
                                    "title": "Scheduled Refresh",
                                    "url": "https://www.geeksforgeeks.org/data-refresh-in-power-bi/"
                                }
                            ]
                        },
                        {
                            "title": "Install and configure an on‑premises gateway for SQL Server data",
                            "description": "If your data resides in an on‑premises SQL Server, you'll need a gateway. Download the Power BI Gateway installer from the Microsoft website (choose 'On‑premises data gateway' – standard mode for multiple users). Install it on a machine that has network access to your SQL Server and that remains running. During installation, sign in with your Power BI work or school account. After installation, open the gateway app and sign in. In the Power BI service, go to 'Manage gateways' (gear icon → Manage gateways). You should see your gateway listed. Add a new data source: select 'SQL Server', enter server and database name, choose authentication (Windows or SQL), and provide credentials. Test the connection. Now, in your dataset settings, under 'Data source credentials', you can select this gateway for the SQL Server source. Set up scheduled refresh, and it will use the gateway. This step is essential for any organization with on‑premises data sources.",
                            "whatToSearch": "Power BI gateway on-premises install",
                            "resources": [
                                {
                                    "title": "Gateways",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/connect-data/service-gateway-onprem"
                                }
                            ]
                        },
                        {
                            "title": "Try incremental refresh on a large fact table",
                            "description": "In Power BI Desktop, open a model containing a fact table with a date column (e.g., OrderDate). In Power Query, create two parameters: `RangeStart` (type Date) and `RangeEnd` (type Date). Filter the fact table using a custom condition: `if [OrderDate] >= RangeStart and [OrderDate] < RangeEnd`. Publish the dataset to a Premium or PPU workspace. In the service, go to dataset settings → 'Incremental refresh'. Configure the policy: set 'Refresh rows' to 7 days (so the last week of data is refreshed each time), and 'Keep rows' to 2 years (so older data stays but is not refreshed). Set 'Detect data changes' if your source supports it. Save and run a manual refresh. Verify that only the last 7 days of data are processed. This dramatically reduces refresh time for large tables. This step is critical for enterprise datasets where full refreshes are impractical.",
                            "whatToSearch": "Power BI incremental refresh parameters",
                            "resources": [
                                {
                                    "title": "Incremental Refresh",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/connect-data/incremental-refresh-overview"
                                }
                            ]
                        },
                        {
                            "title": "Check refresh history and troubleshoot a failed refresh",
                            "description": "Intentionally cause a refresh failure (e.g., by changing database credentials). After the scheduled refresh fails, go to the dataset's 'Refresh history'. You'll see a red 'Failed' entry. Click the error message to expand details. Common errors include 'The credentials provided are invalid' or 'Gateway not found'. To fix, update credentials in the dataset's data source settings. For gateway errors, check that the gateway service is running on the on‑premises machine. In the gateway management page, you can also view the gateway logs (in the gateway app on the server). After fixing, run a manual refresh and verify success. This skill ensures you can quickly recover from refresh issues, maintaining data availability.",
                            "whatToSearch": "Power BI refresh failure troubleshoot",
                            "resources": [
                                {
                                    "title": "Troubleshoot refresh",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-troubleshooting-refresh-scenarios"
                                }
                            ]
                        },
                        {
                            "title": "Create a dataflow to centralize ETL logic",
                            "description": "In the Power BI service, navigate to a workspace and click 'New' → 'Dataflow'. Define a dataflow using Power Query Online. Connect to a source (e.g., an Excel file in SharePoint). Perform common transformations: remove columns, filter rows, change data types. Load the transformed data into the dataflow. Once created, refresh the dataflow (it can be scheduled separately). Now, in Power BI Desktop, instead of connecting directly to the source, connect to the dataflow via 'Get data' → 'Power BI dataflows'. The dataset will use the already‑prepared data. This allows multiple reports to reuse the same logic and reduces load on the source system. After this step, you'll understand how dataflows help create reusable, maintainable data preparation layers.",
                            "whatToSearch": "Power BI dataflow ETL reuse",
                            "resources": [
                                {
                                    "title": "Dataflows",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/transform-model/dataflows/dataflows-introduction-self-service",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Set up a gateway cluster for high availability",
                            "description": "In a production environment, install a second gateway on a separate machine, then join it to the same cluster (using the gateway management interface). In the Power BI service, under 'Manage gateways', you'll see the cluster with multiple nodes. Distribute data sources across nodes or leave them as a single cluster. This ensures that if one gateway machine goes down, the other can handle refresh requests. Test by turning off one gateway machine and triggering a refresh; the other should pick up the workload. This step prepares you for enterprise‑grade deployments.",
                            "whatToSearch": "Power BI gateway cluster high availability",
                            "resources": []
                        },
                        {
                            "title": "Use dataflows to combine multiple sources and publish reusable entities",
                            "description": "Create a dataflow that ingests data from three different sources (e.g., SQL Server, SharePoint, and a web API). In the dataflow, use the 'Merge' or 'Append' operations to combine them into a single entity (like a 'Sales' entity). Publish the dataflow. Then, in multiple reports, connect to that same entity. This reduces duplication and ensures consistency across reports. Test by updating the dataflow with a new column; all reports automatically get it after the next dataflow refresh.",
                            "whatToSearch": "Power BI dataflow merge append",
                            "resources": []
                        },
                        {
                            "title": "Implement incremental refresh with a dataflow",
                            "description": "Dataflows also support incremental refresh. Create a dataflow from a large source table with a date column. In Power Query Online, add parameters `RangeStart` and `RangeEnd` and filter by date. In the dataflow settings, configure incremental refresh (e.g., refresh last 7 days, keep 2 years). This reduces load on the source and speeds up the dataflow refresh. Then point your datasets to this dataflow. Now both the dataflow and the dataset benefit from incremental patterns. This is especially powerful for complex data preparation pipelines.",
                            "whatToSearch": "Power BI dataflow incremental refresh",
                            "resources": []
                        },
                        {
                            "title": "Monitor refresh history with Power BI REST APIs (conceptual)",
                            "description": "For automated monitoring, you can use Power BI REST APIs to query refresh history and send alerts. Set up a simple script (in Python or PowerShell) that calls the API to list refresh events. Parse the output and send an email if a failure occurs. This gives you proactive alerts beyond the built‑in email notifications. While advanced, this step introduces you to API‑based monitoring, useful for large‑scale implementations.",
                            "whatToSearch": "Power BI REST API refresh history",
                            "resources": []
                        }
                    ],
                    "resources": [
                        {
                            "title": "Data Refresh",
                            "url": "https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-data",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Configuring Scheduled Refresh",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Scheduling Refreshes", "Setting Credentials", "Understanding Limits"],
                            "description": "Scheduled refresh automates the process of keeping Power BI datasets up‑to‑date. In the Power BI service, you configure it per dataset under dataset settings. You can set daily, weekly, or (with Premium) up to 48 refreshes per day. The refresh runs the Power Query queries and loads the data into the model. For cloud sources (Azure, SharePoint, etc.), the service can connect directly. For on‑premises sources, you need a gateway. Credentials must be stored and valid; otherwise, refresh fails. Refresh frequency is limited by license: Pro users get up to 8 daily refreshes, Premium up to 48. A common pitfall is configuring a schedule that conflicts with source maintenance windows or exceeds capacity. After this subtopic, you'll be able to set up reliable refresh schedules and understand the licensing implications.",
                            "whatToSearch": "Power BI scheduled refresh frequency",
                            "resources": [
                                {
                                    "title": "Scheduled Refresh",
                                    "url": "https://www.geeksforgeeks.org/data-refresh-in-power-bi/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using Gateways",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Installing Gateways", "Managing Data Sources", "Handling RLS with Gateways"],
                            "description": "Power BI gateways are bridges that allow the cloud service to access on‑premises data sources. The standard gateway is a single service that supports multiple users and data sources. You install it on a machine within your network, then in the service you add data sources to that gateway (e.g., SQL Server, file shares). Each data source includes credentials and may include RLS mapping. For DirectQuery, the gateway is used for every query; for scheduled refresh, it's used during refresh. A common mistake is installing the gateway on a machine that isn't always on, causing refresh failures. Also, gateways require the same user account used in the service to have access to the gateway. After this subtopic, you'll be able to deploy, configure, and maintain gateways for on‑premises data connectivity.",
                            "whatToSearch": "Power BI gateway on-premises data source",
                            "resources": [
                                {
                                    "title": "Gateways",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/connect-data/service-gateway-onprem",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Using Dataflows",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Creating Dataflows", "Scheduling Dataflow Refresh", "Reusing Entities"],
                            "description": "Dataflows provide a cloud‑based ETL layer that can be shared across multiple reports. You build Power Query transformations in the Power BI service (Power Query Online) and store the output as a dataflow entity. Entities are stored in Azure Data Lake Storage (if Premium) or in the service's storage. Dataflows can be refreshed on their own schedule, separate from datasets. Multiple datasets can then connect to the same dataflow, ensuring consistency and reducing the load on source systems. Dataflows also support incremental refresh. A common pitfall is not setting up proper permissions: users need at least Viewer access to the dataflow's workspace to use it in Desktop. After this subtopic, you'll be able to centralize and reuse data preparation logic, making your Power BI environment more maintainable.",
                            "whatToSearch": "Power BI dataflow ETL reuse",
                            "resources": [
                                {
                                    "title": "Dataflows",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/transform-model/dataflows/dataflows-introduction-self-service",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Implementing Incremental Refresh",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Using RangeStart/RangeEnd", "Configuring Policies", "Optimizing Large Tables"],
                            "description": "Incremental refresh is a feature that refreshes only a window of recent data (e.g., last 7 days) while keeping historical data (e.g., last 2 years) in the model. It requires a date column, parameters `RangeStart` and `RangeEnd` in Power Query, and a filtering step that uses those parameters. After publishing to a Premium or PPU workspace, you set the policy: 'Refresh rows' (the window to refresh each time) and 'Keep rows' (the total history to keep). Incremental refresh reduces refresh time, memory usage, and load on the source. A common mistake is not setting `RangeStart` and `RangeEnd` correctly, leading to missing data. Also, you cannot change the date column after implementing incremental refresh without recreating the dataset. After this subtopic, you'll be able to implement incremental refresh for large tables, drastically improving refresh performance.",
                            "whatToSearch": "Power BI incremental refresh RangeStart",
                            "resources": [
                                {
                                    "title": "Incremental Refresh",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/connect-data/incremental-refresh-overview",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Troubleshooting Refresh Failures",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Reading Refresh History", "Diagnosing Credential Errors", "Resolving Gateway Issues"],
                            "description": "Refresh failures can occur for many reasons: expired credentials, gateway offline, query timeouts, or source unavailability. The first step is to check the dataset's 'Refresh history' in the service. Each failure shows a detailed error message. Common fixes include: re‑entering credentials in the data source settings, ensuring the gateway service is running, checking network connectivity, and increasing timeout settings (e.g., in M code). For complex issues, gateway logs (on the gateway machine) provide deeper insight. A best practice is to set up email notifications for refresh failures to catch them early. After this subtopic, you'll be able to systematically diagnose and fix refresh issues, minimizing downtime for your reports.",
                            "whatToSearch": "Power BI refresh failure troubleshoot gateway",
                            "resources": [
                                {
                                    "title": "Troubleshoot refresh",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-troubleshooting-refresh-scenarios",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Optimizing Performance",
                    "goals": ["data-analyst", "data-interviews"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Reducing Model Size", "Enabling Query Folding", "Building Aggregations", "Using Composite Models"],
                    "whatToSearch": "Power BI performance optimization model",
                    "preparationIntro": {
                        "intro": "Performance optimization in Power BI involves reducing model size (fewer columns/rows, appropriate types), using query folding in Power Query so work runs at the source, and using aggregations or composite models when you have very large or mixed workloads.",
                        "points": [
                            "Model: Remove unused columns and rows; use appropriate data types (e.g. integer instead of text for IDs).",
                            "Query folding: Ensure Power Query steps fold to the source so filtering and aggregation happen in the database.",
                            "Aggregations: Pre‑build summary tables to speed up queries on large fact tables."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Reduce model size by removing unused columns and rows",
                            "description": "Open a Power BI Desktop model that contains many columns. In Power Query Editor, review each query. Remove columns that are not used in any visual, measure, or relationship. For example, if you have a Customer table with 50 columns but only use 10, remove the other 40 using 'Remove Columns'. Next, filter out rows that are not needed: e.g., filter out orders from previous years if you only need recent data. After loading, check the model size by going to File → Options → Diagnostics → 'Start diagnostics' then 'Run' and viewing the model size. Repeat the process until the size is reduced. After publishing, monitor the dataset size in the service. This step directly improves refresh time, memory usage, and report responsiveness.",
                            "whatToSearch": "Power BI reduce model size columns",
                            "resources": [
                                {
                                    "title": "Optimization",
                                    "url": "https://www.geeksforgeeks.org/performance-optimization-in-power-bi/"
                                }
                            ]
                        },
                        {
                            "title": "Check query folding and optimize Power Query steps",
                            "description": "In Power Query Editor, select a query that connects to a SQL Server database. Right‑click a step and choose 'View Native Query' (if available). If the step folds, you'll see the SQL generated. If not, the step may be breaking folding. Identify steps that break folding: typically custom columns, complex M functions, or data type changes that can't be pushed. Reorder steps to push filters and projections as early as possible. For example, if you have a filter after a custom column, move the filter before the custom column if possible. Test by checking native query again. For queries that cannot fold, consider moving the transformation logic to the source (e.g., create a view) or accepting the performance trade‑off. This skill ensures that heavy processing occurs in the source database, reducing load on Power BI.",
                            "whatToSearch": "Power Query folding push to source",
                            "resources": [
                                {
                                    "title": "Query Folding",
                                    "url": "https://learn.microsoft.com/en-us/power-query/power-query-folding"
                                }
                            ]
                        },
                        {
                            "title": "Review DAX and visuals using Performance Analyzer",
                            "description": "Open a report page with multiple visuals. Go to View → Performance Analyzer. Click 'Start recording', then 'Refresh visuals'. The analyzer shows the duration for each DAX query executed. Identify visuals that take > 500 ms. For those visuals, examine their DAX measures. Simplify measures: avoid unnecessary iterators like `FILTER` where a simple filter works. Replace `CALCULATE` with simpler expressions if possible. Also, reduce the number of visuals on a page; split into multiple pages or use drill‑through. After optimizing, re‑run Performance Analyzer to verify improvement. This step teaches you to pinpoint performance bottlenecks and apply targeted optimizations.",
                            "whatToSearch": "Power BI Performance Analyzer DAX",
                            "resources": [
                                {
                                    "title": "Performance",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/guidance/power-bi-optimization"
                                }
                            ]
                        },
                        {
                            "title": "Implement aggregations to speed up large fact tables",
                            "description": "In a model with a large fact table (e.g., billions of rows), create an aggregation table in Power Query. Summarize the fact table at a higher granularity, e.g., by Month, Region, Product Category. In the model, set the storage mode of the aggregation table to 'Import'. Then, in the model, define the aggregation mappings: select the fact table, click 'Manage aggregations', and map columns from the fact table to the aggregation table (e.g., `Sales[Date]` to `SalesAgg[Month]`). Ensure the relationships are defined. When a report query asks for a summary that matches the aggregation table's granularity, Power BI will use the aggregation table instead of the fact table, dramatically speeding up the query. Test by creating a visual that queries the aggregated level and observe the performance difference. This is an advanced technique for handling massive datasets.",
                            "whatToSearch": "Power BI aggregations summary table",
                            "resources": [
                                {
                                    "title": "Aggregations",
                                    "url": "https://www.geeksforgeeks.org/aggregations-in-power-bi/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Use composite models to mix Import and DirectQuery",
                            "description": "In a model, set one table (e.g., a large fact table) to DirectQuery mode, and other tables (dimensions) to Import mode. In the model, you can then create relationships between them. This composite model allows you to have real‑time data for the fact table while keeping dimension lookups fast. However, be aware of limitations: cross‑source relationships may have restrictions, and certain DAX functions may behave differently. Test by creating a report that uses the DirectQuery fact table alongside imported dimensions. Use Performance Analyzer to compare response times. This approach is useful when you need up‑to‑the‑second data but can't import the entire fact table.",
                            "whatToSearch": "Power BI composite model DirectQuery Import",
                            "resources": [
                                {
                                    "title": "Composite Models",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-composite-models",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Use data type optimization to reduce memory",
                            "description": "In Power Query, change data types to the smallest possible: use integers instead of decimal for IDs, use date type instead of datetime if time isn't needed, and use fixed‑length text where possible. In the model, check the 'Column profiling' view to see cardinality. High‑cardinality columns (e.g., unique IDs) consume more memory; consider if they are necessary for reporting. This step complements model size reduction and improves compression.",
                            "whatToSearch": "Power BI data type optimization memory",
                            "resources": []
                        },
                        {
                            "title": "Test performance with large datasets using DAX Studio (optional)",
                            "description": "Download DAX Studio (a free tool). Connect to your model and run DAX queries that represent common visual queries. Measure execution time and examine the query plan. Use DAX Studio to identify which parts of your measures are slow. This tool is essential for advanced optimization, especially for complex models.",
                            "whatToSearch": "DAX Studio Power BI performance",
                            "resources": []
                        }
                    ],
                    "resources": [
                        {
                            "title": "Performance",
                            "url": "https://learn.microsoft.com/en-us/power-bi/guidance/power-bi-optimization",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Reducing Data Model Size",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Removing Unused Columns", "Filtering Rows", "Optimizing Data Types"],
                            "description": "A lean data model leads to faster refresh, quicker report loading, and lower memory consumption. Reducing model size involves: removing columns you never use in visuals or DAX; filtering out unnecessary rows (e.g., old historical data); using appropriate data types (integers instead of decimals, dates instead of datetime, fixed‑width text); and preferring measures over calculated columns when possible. You can monitor model size in Power BI Desktop via File → Options → Diagnostics, or in the service under dataset settings. A common pitfall is leaving hidden columns that are still loaded into memory. Also, high‑cardinality columns (like unique IDs) can bloat the model; consider if they are truly needed. After this subtopic, you'll be able to systematically trim your model to essential elements, improving performance and reducing costs.",
                            "whatToSearch": "Power BI model size optimization",
                            "resources": [
                                {
                                    "title": "Optimization",
                                    "url": "https://www.geeksforgeeks.org/performance-optimization-in-power-bi/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using Query Folding",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Inspecting Native Queries", "Pushing Transformations to Source", "Preserving Folding"],
                            "description": "Query folding is the ability of Power Query to translate steps into a single query executed by the source database. This offloads work from Power BI to the source, reducing memory usage and refresh time. Folding occurs when the connector supports it and the transformations can be expressed in the source's query language. To check, right‑click a step and choose 'View Native Query'. If it's grayed out, folding is broken. Steps that often break folding include adding custom columns with M formulas, merging with unsupported sources, or certain data type changes. To preserve folding, try to filter, project, and aggregate early, and keep complex transformations later. After this subtopic, you'll be able to design Power Query queries that maximize folding, leading to faster refreshes and less strain on Power BI.",
                            "whatToSearch": "Power Query folding native query",
                            "resources": [
                                {
                                    "title": "Query Folding",
                                    "url": "https://learn.microsoft.com/en-us/power-query/power-query-folding",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Using Aggregations",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Building Summary Tables", "Configuring Aggregation Mappings", "Optimizing Large Fact Tables"],
                            "description": "Aggregations in Power BI allow you to pre‑summarize large fact tables at higher granularities (e.g., by month and product). When a report queries data at a level that matches the aggregation, the engine uses the aggregation table instead of scanning the detailed fact table, resulting in much faster queries. You create an aggregation table in Power Query (usually by grouping) and set its storage mode to Import. Then, in the model, you define mappings between the fact table and the aggregation table using the 'Manage aggregations' dialog. Aggregations are especially useful for large datasets where full detail is needed for some reports but summaries suffice for others. A common pitfall is defining aggregations at too fine a granularity, which reduces the benefit. After this subtopic, you'll be able to implement aggregations to dramatically improve query performance for large models.",
                            "whatToSearch": "Power BI aggregations summary table",
                            "resources": [
                                {
                                    "title": "Aggregations",
                                    "url": "https://www.geeksforgeeks.org/aggregations-in-power-bi/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Using Composite Models",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Mixing Import and DirectQuery", "Managing Performance Trade‑offs", "Understanding Limitations"],
                            "description": "Composite models let you combine tables with different storage modes in a single report. For example, you can keep a large fact table in DirectQuery (for real‑time data) and dimension tables in Import (for fast joins and slicers). This provides the best of both worlds: freshness and performance. However, composite models come with limitations: relationships between tables in different modes may have restrictions, certain DAX functions may not work across boundaries, and you need to manage query performance carefully (e.g., avoid many DirectQuery round‑trips). You configure storage mode per table in Power BI Desktop. A common mistake is creating composite models without understanding the performance implications; always test with representative queries. After this subtopic, you'll be able to design composite models that balance data freshness and performance according to business needs.",
                            "whatToSearch": "Power BI composite model DirectQuery Import",
                            "resources": [
                                {
                                    "title": "Composite Models",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-composite-models",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            "section": 10,
            "title": "Best Practices & Real Projects",
            "description": "Professional BI Development",
            "topics": [
                {
                    "title": "Following Power BI Best Practices",
                    "goals": ["data-analyst", "data-interviews"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Applying Star Schema Design", "Writing Efficient DAX with VAR", "Creating User‑Friendly Reports", "Documenting Models and Reports", "Using Deployment Pipelines"],
                    "whatToSearch": "Power BI best practices model DAX design",
                    "preparationIntro": {
                        "intro": "Best practices in Power BI cover data modeling (star schema, clear naming), DAX (efficient measures, variables, avoid bad patterns), and report design (clear layout, accessibility, performance). Following them keeps reports maintainable and fast.",
                        "points": [
                            "Model: Star schema, meaningful names, hide unused fields; use a Measures table.",
                            "DAX: Prefer measures over calculated columns for numeric logic; use VAR; avoid circular dependencies.",
                            "Reports: Consistent themes, clear titles, limit visuals per page; test with Performance Analyzer."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Refactor an existing model into a star schema with a dedicated measures table",
                            "description": "Open a Power BI model that contains a flat table or a snowflake design. Identify the fact table(s) and dimension tables. In Model view, rearrange the tables so the fact table sits in the center, with dimensions around it. Create relationships from the fact table to each dimension, ensuring they are one‑to‑many and the cross‑filter direction is single (from dimension to fact). Rename tables with clear, business‑friendly names (e.g., 'Sales' instead of 'Sales_2024'). Create a new table called 'Measures' (using 'Enter data' with a single dummy row) and move all measures into it by editing the measure's home table. Hide any foreign key columns in the fact table that are not needed for reporting. Finally, hide columns that are used only for relationships. After this refactoring, verify that all visuals still work and that filtering behaves predictably. This step ingrains the star schema principle, which is the foundation of high‑performing, maintainable Power BI models.",
                            "whatToSearch": "Power BI data model best practices",
                            "resources": [
                                {
                                    "title": "Data Modeling",
                                    "url": "https://www.geeksforgeeks.org/power-bi-best-practices/"
                                }
                            ]
                        },
                        {
                            "title": "Rewrite a complex measure using variables (VAR) and avoid repeated calculations",
                            "description": "Take an existing measure that calculates year‑over‑year growth with duplicated logic, like: `YoY = (SUM(Sales[Amount]) - CALCULATE(SUM(Sales[Amount]), SAMEPERIODLASTYEAR(Date[Date]))) / CALCULATE(SUM(Sales[Amount]), SAMEPERIODLASTYEAR(Date[Date]))`. Rewrite it using VAR: `VAR Current = SUM(Sales[Amount]) VAR Prior = CALCULATE(SUM(Sales[Amount]), SAMEPERIODLASTYEAR(Date[Date])) RETURN DIVIDE(Current - Prior, Prior)`. Notice how the formula becomes easier to read and debug. Then, identify another measure that uses `CALCULATE` with `FILTER` unnecessarily; replace it with a simple filter argument (e.g., `CALCULATE([Total], Sales[Amount] > 1000)` instead of `FILTER(Sales, Sales[Amount] > 1000)`). Run Performance Analyzer before and after to measure the improvement. This practice makes your DAX faster and far more maintainable.",
                            "whatToSearch": "DAX best practices VAR performance",
                            "resources": [
                                {
                                    "title": "DAX Best Practices",
                                    "url": "https://www.sqlbi.com/articles/best-practices-using-summarize-and-addcolumns/"
                                }
                            ]
                        },
                        {
                            "title": "Apply report design principles: theme, layout, and performance",
                            "description": "Open a report that currently has a default theme and many visuals crammed on one page. Apply a built‑in theme (e.g., 'Executive') to establish consistent colors and fonts. Then reorganize the page: place key KPIs (cards) at the top, main trend charts in the middle, and slicers on the side. Limit the number of visuals on the page to no more than six or seven to avoid overwhelming users. Use the Performance Analyzer to identify any visuals that take more than 500 ms; simplify their DAX or reduce the data granularity. Add a clear page title and ensure all axes and legends are labeled clearly. After these changes, ask a colleague to test the report for usability. This step builds the skills to craft reports that are both aesthetically pleasing and performant.",
                            "whatToSearch": "Power BI report design best practices",
                            "resources": [
                                {
                                    "title": "Report Design",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/guidance/report-design-tips-axes"
                                }
                            ]
                        },
                        {
                            "title": "Document the data model and report for future maintainers",
                            "description": "In your Power BI model, open Model view. Select the Sales table, go to Properties (right‑click → Properties) and add a description: 'Fact table containing transaction‑level sales data, updated daily from the ERP system.' Repeat for each dimension table. For the key measures (e.g., Total Sales), edit the measure and add a description explaining the business logic and any assumptions. In the report, insert a new page and rename it 'Documentation'. Add a text box that lists the data sources, refresh schedule, RLS roles (if any), and contact person. Optionally, hide this page from the report navigation (set page visibility to 'Hidden') so it doesn't distract end users. Finally, export the model documentation using the 'Documentation' feature in the external tools (if available) or take screenshots for a team wiki. This practice ensures that anyone who inherits the report can understand it and troubleshoot issues.",
                            "whatToSearch": "Power BI field description document model",
                            "resources": [
                                {
                                    "title": "Documentation",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/developer/desktop-model-properties",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Set up a deployment pipeline for controlled content promotion",
                            "description": "If you have a Premium or PPU workspace, navigate to the Power BI service and select 'Deployment pipelines' from the left menu. Create a new pipeline, name it 'Sales Pipeline'. Assign three stages: Development, Test, Production. Connect the Development stage to your development workspace. Publish a report from Desktop into that workspace. Now, from the pipeline, you can deploy the content from Development to Test. In Test, you might configure deployment rules to replace connection parameters (e.g., point to a test database). Validate that the report works. Finally, deploy from Test to Production. Schedule regular deployments whenever changes are ready. This step introduces enterprise‑grade release management, reducing risk and ensuring consistency.",
                            "whatToSearch": "Power BI deployment pipelines Dev Test Prod",
                            "resources": [
                                {
                                    "title": "Deployment pipelines",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/create-reports/deployment-pipelines-overview"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Best Practices",
                            "url": "https://learn.microsoft.com/en-us/power-bi/guidance/",
                            "type": "documentation"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Designing Effective Data Models",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Implementing Star Schema", "Organizing with Measures Table", "Hiding Unused Fields"],
                            "description": "An effective data model in Power BI is built on the star schema pattern: one or more fact tables containing quantitative measures and foreign keys, surrounded by dimension tables containing descriptive attributes. This structure simplifies DAX, improves performance, and makes relationships intuitive. You should use clear, business‑friendly naming (e.g., 'Sales' instead of 'Sales_Fact'), and create a dedicated 'Measures' table to hold all measures, keeping the model tidy. Hide columns that are used only for relationships or internal keys so they don't clutter the Fields pane. Avoid bi‑directional relationships unless absolutely necessary, as they can lead to ambiguous filter propagation. Document your model by adding descriptions to tables and columns. A common mistake is over‑normalizing dimensions (snowflaking) which adds unnecessary complexity. After this subtopic, you'll be able to design models that are both high‑performing and easy for others to understand.",
                            "whatToSearch": "Power BI data model star schema",
                            "resources": [
                                {
                                    "title": "Data Modeling",
                                    "url": "https://www.geeksforgeeks.org/power-bi-best-practices/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Writing Efficient DAX",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Using Variables (VAR)", "Preferring Measures over Calculated Columns", "Optimizing CALCULATE Filters"],
                            "description": "Efficient DAX is the difference between a snappy report and one that times out. Key practices include: using variables (`VAR`) to store intermediate results, which improves readability and often performance by evaluating expressions once; preferring measures over calculated columns for any logic that depends on aggregation or filter context; using simple filter arguments in `CALCULATE` instead of `FILTER` when possible (e.g., `CALCULATE([Total], Sales[Region] = \"North\")` instead of `CALCULATE([Total], FILTER(Sales, Sales[Region] = \"North\"))`). Avoid unnecessary iterators (`SUMX`) when a simple `SUM` suffices. Test your measures with small datasets first, then profile them using DAX Studio or Performance Analyzer. Document complex measures so future developers understand the intent. A common pitfall is overusing `ALL` without considering `ALLEXCEPT` or `ALLSELECTED`, leading to incorrect totals. After this subtopic, you'll be able to write DAX that is both correct and performant, reducing report latency.",
                            "whatToSearch": "DAX efficiency VAR best practices",
                            "resources": [
                                {
                                    "title": "DAX Best Practices",
                                    "url": "https://www.sqlbi.com/articles/best-practices-using-summarize-and-addcolumns/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Creating User-Friendly Reports",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Structuring Report Layouts", "Ensuring Accessibility", "Providing Interactive Features"],
                            "description": "User‑friendly reports are intuitive, accessible, and efficient. They follow a clear hierarchy: page titles, key KPIs at the top, supporting visuals below, and filters neatly grouped. Use consistent themes and formatting to reduce cognitive load. Label visuals clearly and avoid jargon. Limit the number of visuals per page to six or seven to keep the page responsive and focused. Incorporate interactive elements like slicers, drill‑through, and bookmarks to let users explore without overwhelming them. Ensure accessibility by adding alt text to visuals, maintaining sufficient color contrast, and supporting keyboard navigation. A common mistake is building reports that reflect the developer's mental model rather than the user's; test with real users and iterate. After this subtopic, you'll be able to create reports that not only convey insights but also delight your audience.",
                            "whatToSearch": "Power BI report design user friendly",
                            "resources": [
                                {
                                    "title": "Report Design",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/guidance/report-design-tips-axes",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Documenting Models and Reports",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Adding Descriptions", "Creating Documentation Pages", "Using External Tools"],
                            "description": "Documentation is often overlooked but is critical for maintainability. In the Power BI model, you can add descriptions to tables, columns, and measures via the Properties pane. Describe what the data represents, any business logic, and refresh details. In the report, add a hidden page (or a text box) with information about data sources, refresh schedules, RLS rules, and contact people. For complex models, use external tools like DAX Studio or Power BI Helper to export documentation. Good documentation reduces the time needed for onboarding and troubleshooting. A common mistake is documenting only after the report is finished; instead, update documentation as you build. After this subtopic, you'll be able to ensure that your Power BI assets are self‑explaining, saving countless hours for your team.",
                            "whatToSearch": "Power BI document model report description",
                            "resources": [
                                {
                                    "title": "Model properties",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/developer/desktop-model-properties",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Using Deployment Pipelines",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Creating Pipelines", "Promoting Content", "Automating Deployment Rules"],
                            "description": "Deployment pipelines (available in Premium capacity or PPU) enable you to manage content lifecycle from development to production. You create a pipeline with stages (e.g., Dev, Test, Prod). Each stage is linked to a workspace. You develop in the Dev workspace, then use the pipeline to promote content to Test and later to Prod. During promotion, you can apply deployment rules—for example, swap the connection string from a dev database to a production database, or update parameters. This eliminates manual copy‑paste and ensures consistency. Pipelines also support versioning and rollback. A common mistake is not using deployment rules, leading to broken connections after promotion. After this subtopic, you'll be able to implement a professional release process that reduces risk and increases collaboration among developers.",
                            "whatToSearch": "Power BI deployment pipelines stages",
                            "resources": [
                                {
                                    "title": "Deployment pipelines",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/create-reports/deployment-pipelines-overview",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ]
                },
                {
                    "title": "Building Real-World Projects",
                    "goals": ["data-analyst", "data-interviews"],
                    "difficulty": "advanced",
                    "numberOfHours": 4,
                    "tags": ["Creating Sales Dashboards", "Building Financial Reports", "Preparing for BI Analyst Roles"],
                    "whatToSearch": "Power BI project sales dashboard financial",
                    "preparationIntro": {
                        "intro": "Applying Power BI to real projects—sales dashboards, financial reports, operational KPIs—solidifies your skills and builds a portfolio. Use sample datasets or your own data, follow the full cycle (connect, model, report, publish), and document your work for interviews.",
                        "points": [
                            "Sales dashboard: Revenue by region/product/time; trends and comparisons; use sample data or your own.",
                            "Financial report: P&L-style layout, variance, YTD; ensure correct calendar and RLS if multi-entity.",
                            "Portfolio: Document 2–3 projects with problem, approach, and outcome for BI Analyst roles."
                        ]
                    },
                    "preparationSteps": [
                        {
                            "title": "Build a comprehensive sales dashboard from a sample dataset",
                            "description": "Download the 'Financial Sample' dataset from the Power BI service (under 'Get data' → 'Samples'). Load it into Power BI Desktop. Design a star schema: create a Date table (using `CALENDARAUTO()`), relate it to the 'Date' column in the fact table. Build measures: `Total Sales = SUM(Financials[Sales])`, `Total Profit = SUM(Financials[Profit])`, `Profit Margin = DIVIDE([Total Profit], [Total Sales])`. Create visuals: a card for total sales, a line chart showing sales over time, a bar chart of sales by product, a map of sales by country, and a matrix of sales by segment and product. Add slicers for year and country. Publish the report to your workspace and share it with a colleague for feedback. Document your measures and data sources on a hidden page. This project simulates a real‑world sales dashboard and demonstrates your ability to build an end‑to‑end solution.",
                            "whatToSearch": "Power BI sales dashboard project",
                            "resources": [
                                {
                                    "title": "Sales Dashboard",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/create-reports/sample-datasets"
                                }
                            ]
                        },
                        {
                            "title": "Build a financial P&L report with variance and time intelligence",
                            "description": "Use a dataset that contains actual and budget data, such as the 'Profit & Loss' sample from the Power BI service or a custom Excel file. Create a date table and relate it to the transaction table. Build measures: `Actual = SUM(GL[Amount])`, `Budget = SUM(GL[Budget])`, `Variance = [Actual] - [Budget]`, `Variance % = DIVIDE([Variance], [Budget])`. Build a matrix visual with account categories on rows, months on columns, and the actual, budget, and variance measures as values. Add a waterfall chart to show variance drivers. Implement YTD measures using `TOTALYTD`. If the data includes multiple entities, add RLS to restrict users to their entity. Format the report with a corporate theme, currency symbols, and conditional formatting to highlight positive variance in green. This project showcases your ability to handle financial reporting—a highly valued skill in the BI job market.",
                            "whatToSearch": "Power BI financial report P&L",
                            "resources": [
                                {
                                    "title": "Financial Reports",
                                    "url": "https://www.geeksforgeeks.org/financial-reporting-in-power-bi/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Prepare a portfolio and practice interview questions for BI Analyst roles",
                            "description": "Select three projects you've built (e.g., sales dashboard, financial report, operational KPIs). For each, write a one‑page summary: problem statement, data sources, modeling decisions, key DAX measures, visualizations, and business impact. Create a PDF or a PowerPoint presentation to showcase your work. Practice explaining technical concepts like star schema, context transition, and incremental refresh in plain language. Review common interview questions (e.g., 'How do you handle performance issues?', 'What's your approach to data modeling?'). Consider taking the Microsoft PL‑300 certification exam to validate your skills. This step prepares you to confidently discuss your Power BI expertise in interviews and land roles as a BI Analyst or Data Analyst.",
                            "whatToSearch": "Power BI BI Analyst career certification",
                            "resources": [
                                {
                                    "title": "BI Career",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/learning-catalog/learning-catalog-bdm",
                                    "type": "documentation"
                                }
                            ]
                        }
                    ],
                    "resources": [
                        {
                            "title": "Project Ideas",
                            "url": "https://www.geeksforgeeks.org/power-bi-projects/",
                            "type": "article"
                        }
                    ],
                    "subtopics": [
                        {
                            "title": "Creating Sales Dashboards",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Designing Sales KPIs", "Visualizing Revenue by Dimension", "Adding Interactivity with Slicers"],
                            "description": "A sales dashboard typically focuses on revenue, volume, and profitability across time, geography, product, and sales channels. You start by building a star schema: a fact table with transactional data (date, product key, customer key, sales amount, quantity) and dimensions (date, product, customer, region). Measures include total sales, growth (YoY, MoM), average order value, and profit margin. Visuals often include cards for top‑line KPIs, a line chart for trend, bar charts for category breakdowns, and a map for regional performance. Slicers allow users to filter by period, product family, or region. Drill‑through can provide detail at the order level. A common challenge is managing performance when the fact table is large; consider incremental refresh or aggregations. After this subtopic, you'll be able to build a sales dashboard that helps leadership identify trends and opportunities quickly.",
                            "whatToSearch": "Power BI sales dashboard revenue",
                            "resources": [
                                {
                                    "title": "Sales Dashboard",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/create-reports/sample-datasets",
                                    "type": "documentation"
                                }
                            ]
                        },
                        {
                            "title": "Creating Financial Reports",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Building P&L Statements", "Implementing Variance Analysis", "Applying Row‑Level Security"],
                            "description": "Financial reports in Power BI demand precision and a deep understanding of accounting structures. You typically work with a fact table containing general ledger entries, linked to dimensions like Account (chart of accounts), Period (date), and Entity. Measures include actuals, budget, variance (absolute and percentage), YTD, and ratios (e.g., gross margin). A matrix visual is often used to display accounts as rows and periods as columns, with conditional formatting to highlight unfavorable variances. Waterfall charts can break down profit bridges. RLS is common to restrict users to specific entities or departments. A key challenge is ensuring that the date table aligns with the fiscal calendar; you may need a custom calendar. After this subtopic, you'll be able to deliver financial reports that meet the rigorous standards of finance departments.",
                            "whatToSearch": "Power BI financial report P&L",
                            "resources": [
                                {
                                    "title": "Financial Reports",
                                    "url": "https://www.geeksforgeeks.org/financial-reporting-in-power-bi/",
                                    "type": "article"
                                }
                            ]
                        },
                        {
                            "title": "Becoming a BI Analyst",
                            "goals": ["data-analyst", "data-interviews"],
                            "difficulty": "advanced",
                            "numberOfHours": 4,
                            "tags": ["Building a Portfolio", "Mastering the Full Workflow", "Preparing for Certification"],
                            "description": "Becoming a proficient BI Analyst with Power BI means mastering the entire lifecycle: requirements gathering, data acquisition, modeling, DAX, report design, and sharing. You need to be able to translate business questions into technical solutions, optimize for performance, and present findings clearly. Build a portfolio of 2–3 real‑world projects (e.g., sales, finance, operations) that demonstrate these skills. For each project, document the problem, data sources, modeling choices, key measures, and the business impact. Practice explaining your work in interviews, focusing on how you solved specific challenges. Consider obtaining the Microsoft PL‑300 certification to validate your knowledge. A common pitfall is focusing only on technical skills; soft skills like stakeholder communication are equally important. After this subtopic, you'll be equipped to pursue roles as a BI Analyst, Data Analyst, or Power BI Developer with confidence.",
                            "whatToSearch": "BI Analyst Power BI career skills",
                            "resources": [
                                {
                                    "title": "BI Career",
                                    "url": "https://learn.microsoft.com/en-us/power-bi/learning-catalog/learning-catalog-bdm",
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
