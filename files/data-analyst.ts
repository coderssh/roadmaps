import { Roadmap } from '@/types/roadmap';

export const dataAnalystRoadmap: Roadmap = {
  slug: 'data-analyst',
  title: 'Data Analyst Roadmap',
  description: 'A comprehensive path to becoming a Data Analyst, focusing on insights and storytelling.',
  type: 'career',
  introduction: {
    whatIs: "Data Analysis is the systematic process of cleaning, transforming, and modeling data to discover useful information, inform conclusions, and support decision-making.",
    whyNeeded: "In the modern era, data is the new oil. Analysts turn raw, messy data into actionable insights that help businesses grow, optimize operations, and predict future trends.",
    technologies: ["Excel/Spreadsheets", "SQL", "Python (Pandas/NumPy)", "Tableau", "Power BI", "Statistics"],
    introStatement: "Master the art of data storytelling. This path guides you from basic spreadsheets to advanced statistical modeling and interactive BI dashboarding.",
    questionTitle: "Data Analysis"
  },
  seo: {
    title: 'Data Analyst Roadmap That Actually Gets You Hired | Coders.sh',
    description: 'Follow this data analyst roadmap to master SQL, Excel, Python, Power BI, and real projects companies actually hire for.',
    timeRequired: 'P12W',
    dateModified: '2026-02-17',
    educationalLevel: 'Beginner to Intermediate',
    keywords: [
      'data analyst roadmap',
      'learn data analysis',
      'data analyst career path',
      'data analytics course',
      'SQL for analysts',
      'Python data analysis',
      'Tableau Power BI',
      'data analyst skills',
      'how to become a data analyst',
    ],
    faqs: [
      {
        question: 'What is a Data Analyst?',
        answer: 'A Data Analyst collects, cleans, transforms, and analyzes data to uncover patterns, trends, and insights that help businesses make informed decisions. They work closely with stakeholders to answer questions like “What happened?”, “Why did it happen?”, and “What should we do next?”. Data Analysts use tools such as Excel or Google Sheets for quick analysis, SQL for querying databases, Python for deeper analysis and automation, and BI tools like Tableau or Power BI to create dashboards and reports. Their role is less about building complex models and more about turning raw data into clear, actionable insights.'
      },
      {
        question: 'How long does the Data Analyst roadmap take?',
        answer: 'This Data Analyst roadmap is structured as a 12-step learning path, starting from fundamentals like spreadsheets and statistics and moving toward SQL, Python, visualization, BI tools, and real-world projects. Most learners complete the core skills in about 3–6 months with consistent study and practice. However, the roadmap is flexible—you can move faster if you already know some topics or take longer while building a strong portfolio. The real goal is not speed, but confidence in analyzing data and communicating insights.'
      },
      {
        question: 'What will I learn in the Data Analyst roadmap?',
        answer: 'You will learn the complete data analysis lifecycle, from understanding business problems to presenting insights. Topics include spreadsheets (Excel or Google Sheets), statistics and probability, SQL for data analysis, Python with libraries like Pandas and NumPy, data cleaning and ETL concepts, exploratory data analysis (EDA), data visualization principles, Power BI or Tableau, A/B testing, and business metrics. The roadmap also emphasizes practical projects so you can apply these skills to real datasets.'
      },
      {
        question: 'Do I need to know programming to become a Data Analyst?',
        answer: 'You do not need strong programming skills to get started as a Data Analyst. Many entry-level roles rely heavily on Excel and SQL, which are approachable and widely used. However, Python is increasingly expected as you progress, especially for automation, larger datasets, and more complex analysis. This roadmap introduces Python after SQL so you can build skills gradually without feeling overwhelmed.'
      },
      {
        question: 'What is the best way to learn data analysis?',
        answer: 'The best way to learn data analysis is through a balance of structured learning and hands-on practice. Follow the roadmap in order: start with spreadsheets and basic statistics, then move to SQL, Python, and visualization. Practice on real-world datasets, recreate dashboards, and analyze open data. Focus on understanding the “why” behind the numbers and practice explaining insights clearly, since communication is a core part of the role.'
      },
      {
        question: 'What tools does a Data Analyst use daily?',
        answer: 'Data Analysts commonly use Excel or Google Sheets for quick analysis, SQL for querying databases, and Python for data cleaning and analysis. Visualization and BI tools like Power BI or Tableau are used to create dashboards and reports. Depending on the company, analysts may also work with cloud data warehouses, notebooks, and version control tools.'
      },
      {
        question: 'What projects should a Data Analyst build?',
        answer: 'Good Data Analyst projects focus on real business questions rather than complex algorithms. Examples include sales or marketing dashboards, customer churn analysis, cohort analysis, A/B test analysis, and financial or operational reports. The key is to show clean data, clear logic, and well-communicated insights, not just charts.'
      },
      {
        question: 'Is Data Analyst a good career in the long term?',
        answer: 'Yes. Data analysis remains a strong career path as companies increasingly rely on data-driven decision-making. Many professionals start as Data Analysts and later grow into roles like Senior Analyst, Analytics Engineer, Data Scientist, or Product Analyst. The skills you learn are transferable across industries and roles.'
      },
      {
        question: 'Can I move from Data Analyst to Data Scientist or Analytics Engineer?',
        answer: 'Absolutely. Data Analyst is often the entry point into the data field. With stronger statistics, machine learning, or engineering skills, you can transition into Data Scientist or Analytics Engineer roles. This roadmap builds a solid foundation that makes those transitions easier over time.'
      },
    ]
  },
  sections: [
    // =========================================================================
    // PHASE 1: FOUNDATIONS & STATISTICS (Weeks 1-5)
    // =========================================================================
    {
      "section": 1,
      "title": "Introduction to Data Analysis",
      "description": "Data analysis is the systematic process of turning raw data into actionable insights. This section introduces you to the core concepts: what data analysis is, why it matters, and the end‑to‑end lifecycle of a data project (Ask, Prepare, Process, Analyze, Share, Act). You will also learn how data analysts fit into the broader data ecosystem alongside data scientists and data engineers, and what tools make up the modern data stack. By the end, you will have a clear mental model of the analyst's role and the steps to execute any data project professionally.",
      "topics": [
        {
          "title": "What is Data Analysis?",
          "description": "Data analysis is the practice of inspecting, cleaning, transforming, and modeling data to discover useful information and support decision‑making. As a data analyst, you turn raw numbers from databases, spreadsheets, or APIs into clear summaries, charts, and recommendations that help businesses grow, cut costs, or improve products. This topic covers the core definition of the role, the workflow from question to insight, and why data‑driven decisions matter in every industry. By the end, you will understand the value analysts bring and the mindset required to succeed.",
          "whatToSearch": "what is data analysis and what does a data analyst do",
          "preparationIntro": {
            "intro": "Data analysis is the systematic process of inspecting, cleansing, transforming, and modeling data to discover useful information and support decision-making. A data analyst turns raw numbers into clear stories and recommendations that businesses use to grow, cut costs, and improve products.",
            "points": [
              "Data analysts work with spreadsheets, databases, and programming tools to find patterns and trends.",
              "The goal is actionable insight: answering business questions with evidence, not gut feeling.",
              "Strong communication and visualization skills are as important as technical skills."
            ]
          },
          "preparationSteps": [
            {
              "title": "Read an introduction to data analytics and identify the four types of analysis",
              "description": "Open the Coursera article 'What is Data Analytics?' (or a similar resource). Read the sections on descriptive, diagnostic, predictive, and prescriptive analytics. For each type, write a one‑sentence example from a business you know (e.g., 'Descriptive: Last month's sales by region'). Then, compare data analytics to data science: note that data science often includes machine learning and longer‑term projects, while analytics focuses on business questions and shorter‑term insights. This exercise builds a clear conceptual foundation before you touch any tool.",
              "whatToSearch": "what is data analytics types descriptive diagnostic predictive prescriptive",
              "resources": [
                {
                  "title": "Intro to Data Analytics",
                  "url": "https://www.coursera.org/articles/what-is-data-analytics",
                  "type": "article"
                }
              ]
            },
            {
              "title": "Reflect on real‑world business questions that data can answer",
              "description": "Think of a company or product you know well (e.g., an online store, a streaming service, or a mobile game). Write down 3–5 specific questions that data could help answer. For example: 'Why did sales drop last month?', 'Which customer segment has the highest churn rate?', 'What is the average order value by region?', 'Which marketing channel brings the most new users?', 'How does feature X affect retention?'. For each question, note what data you would need (e.g., sales transactions, user logs, campaign spend). This builds the habit of framing business problems as answerable questions—the first step of any analysis.",
              "whatToSearch": "business questions data analysis can answer examples",
              "resources": []
            }
          ],
          "resources": [
            {
              "title": "Intro to Data Analytics",
              "url": "https://www.coursera.org/articles/what-is-data-analytics",
              "type": "article"
            }
          ],
          "subtopics": [
            {
              "title": "The Core Concept",
              "description": "Data analysis is the process of inspecting, cleansing, transforming, and modeling data to discover useful information, inform conclusions, and support decision‑making. Analysts take messy raw data from databases, spreadsheets, or APIs and turn it into clear summaries, charts, and recommendations. The core workflow involves defining the question, gathering and cleaning data, analyzing it with statistics or code, and communicating findings to stakeholders. Understanding this end‑to‑end flow is the foundation of the role—you are not just running queries, you are solving business problems with evidence. Without a structured process, analysis can become unfocused or lead to incorrect conclusions. By mastering the core concept, you will approach every project with clarity and purpose.",
              "whatToSearch": "data analysis process inspect cleanse transform model data",
              "resources": []
            },
            {
              "title": "Why it Matters",
              "description": "Data‑driven decisions give organizations a competitive edge: they reduce guesswork, optimize operations, and help identify growth opportunities or risks early. Companies in every industry—retail, healthcare, finance, tech—rely on analysts to interpret metrics, run A/B tests, and build dashboards that guide strategy. Learning how to turn data into actionable insights makes you valuable across roles, from dedicated analyst to product or marketing. The demand for people who can work with data continues to grow, and the skills you build here apply to many career paths. By understanding why data analysis matters, you will stay motivated and see how your work directly impacts business outcomes.",
              "whatToSearch": "why data driven decisions matter business value of data analysis",
              "resources": []
            }
          ]
        },
        {
          "title": "The Data Analysis Lifecycle",
          "description": "The data analysis lifecycle is a standard framework for running data projects from start to finish. It keeps you focused on the right question, ensures data quality, and ties your work back to business action. Most teams use a variant of: Ask, Prepare, Process, Analyze, Share, Act. This topic breaks down each phase, from defining the business problem to communicating results and recommending actions. By the end, you will be able to plan any data project using a proven, repeatable process that reduces errors and increases impact.",
          "whatToSearch": "data analysis lifecycle steps ask prepare process analyze share act",
          "preparationIntro": {
            "intro": "The data analysis lifecycle is a standard framework for running data projects from start to finish. It keeps you focused on the right question, ensures data quality, and ties your work back to business action. Most teams use a variant of: Ask, Prepare, Process, Analyze, Share, Act.",
            "points": [
              "Ask: Define the business problem and the questions data must answer.",
              "Prepare: Identify and gather the right data sources; plan for quality and access.",
              "Process: Clean and transform data so it is ready for analysis.",
              "Analyze: Run calculations, build models, and find patterns and insights.",
              "Share: Present findings with clear visuals and narratives.",
              "Act: Recommend or take decisions based on the evidence."
            ]
          },
          "preparationSteps": [
            {
              "title": "Learn the six phases of the data lifecycle by mapping a real scenario",
              "description": "Read a detailed explanation of the Ask–Prepare–Process–Analyze–Share–Act framework (e.g., from Google's Data Analytics Certificate or a similar source). For each phase, write a short description in your own words. Then, think of a real business scenario, such as 'A marketing team wants to know why email open rates dropped last month.' Walk through the six phases: Ask (what specific questions?), Prepare (which email logs and customer data?), Process (how will you clean and join?), Analyze (calculate open rates by segment, time, subject line), Share (create a chart and summary), Act (recommend changes to subject lines or send times). This exercise makes the abstract framework concrete and prepares you to apply it to any project.",
              "whatToSearch": "data analysis lifecycle six steps example",
              "resources": []
            },
            {
              "title": "Map a small personal project to the lifecycle",
              "description": "Pick a simple question you can answer with a small dataset you already have access to (e.g., your personal expenses, a list of books you have read, or a sample dataset from Kaggle). Write down the six phases explicitly: Ask (what is your question?), Prepare (where will you get the data, is it complete?), Process (what cleaning steps will you do?), Analyze (what calculations or visualizations?), Share (what chart or table will you produce?), Act (what will you do with the answer?). Even if you do not fully execute the project, the act of planning using the lifecycle builds a professional habit. After this, you will never start an analysis without a clear roadmap.",
              "whatToSearch": "data analysis lifecycle mapping personal project",
              "resources": []
            },
            {
              "title": "Practice sharing an insight and recommending an action",
              "description": "Take a simple finding from a dataset you have explored (e.g., 'Average order value is 20% higher on weekends than weekdays'). Write a short one‑paragraph report that includes: the finding, a visual (describe the chart), one possible reason for the pattern, and an actionable recommendation (e.g., 'Run a weekend‑only promotion to test whether we can increase weekday sales by replicating weekend behavior'). Share this report with a friend or colleague (or just read it aloud to yourself). This step focuses on the often‑overlooked Share and Act phases, which are what separate useful analysis from academic exercises. Practicing storytelling and recommendation framing will make you a more effective analyst.",
              "whatToSearch": "data storytelling share insights act on data recommendations",
              "resources": []
            }
          ],
          "resources": [],
          "subtopics": [
            {
              "title": "Ask & Prepare",
              "description": "The Ask phase is about defining the problem clearly: what decision needs to be made, and what questions must data answer? Without a clear ask, analysis can become unfocused. Prepare is about finding and securing the right data: which tables, files, or APIs? Do you have access? Is the data complete and reliable? Planning for data quality and availability early prevents wasted effort later. Many failed projects stem from vague questions or poor data sourcing—getting Ask and Prepare right sets the whole project up for success. In this phase, you also define metrics, assumptions, and success criteria. By investing time here, you ensure every subsequent step is aligned with business needs.",
              "whatToSearch": "data analysis ask phase prepare phase define problem gather data",
              "resources": []
            },
            {
              "title": "Process & Analyze",
              "description": "Process is where you clean and transform raw data: handle missing values, fix formats, remove duplicates, and join or filter to the subset you need. Clean data is the foundation of trustworthy analysis. Analyze is where you run calculations, build summaries, create visualizations, and test hypotheses. You might use spreadsheets, SQL, or Python—the goal is to find patterns, trends, and answers to the questions you defined in Ask. Skipping thorough processing leads to 'garbage in, garbage out'; investing time here pays off in clearer, more reliable insights. In the Analyze phase, you should also document any assumptions, outliers, or limitations so that stakeholders understand the context.",
              "whatToSearch": "data process clean transform analyze patterns statistics",
              "resources": []
            },
            {
              "title": "Share & Act",
              "description": "Share means communicating your findings so others can understand and use them. This includes clear charts, a short narrative, and actionable recommendations. Good analysts tailor the message to the audience—executives may want high‑level takeaways; technical teams may want methodology and caveats. Act is the final step: decisions are made or processes changed based on your analysis. Sometimes you will present once; other times you will build dashboards or reports that stakeholders use ongoing. The lifecycle repeats as new questions arise or new data becomes available. By mastering Share & Act, you ensure your work leads to real change, not just interesting charts.",
              "whatToSearch": "data storytelling share insights act on data recommendations",
              "resources": []
            }
          ]
        },
        {
          "title": "The Data Landscape",
          "description": "The data world includes several roles: data analysts focus on insights and reporting; data scientists build predictive models; data engineers build pipelines and warehouses. As an analyst, you will often work with the outputs of engineers and sometimes hand off to scientists for advanced modeling. Knowing where you fit helps you specialize and collaborate effectively. This topic also introduces the modern data stack—the set of tools used to collect, store, transform, and analyze data—so you understand how data flows from source systems to your reports. By the end, you will have a clear picture of your role in the broader data ecosystem.",
          "whatToSearch": "data analyst vs data scientist vs data engineer difference",
          "preparationIntro": {
            "intro": "The data world has several roles: analysts focus on insights and reporting; data scientists build predictive models; data engineers build pipelines and warehouses. Analysts often work with the outputs of engineers and sometimes hand off to scientists for advanced modeling. Knowing where you fit helps you specialize and collaborate effectively.",
            "points": [
              "Data Analysts: reporting, dashboards, descriptive/diagnostic analysis, SQL, spreadsheets, BI tools.",
              "Data Scientists: predictive modeling, ML, experimentation; often use Python/R and advanced stats.",
              "Data Engineers: pipelines, warehouses, ETL; ensure data is available and reliable for analysts and scientists."
            ]
          },
          "preparationSteps": [
            {
              "title": "Compare analyst, scientist, and engineer roles using job descriptions",
              "description": "Search for three real job postings: one for a data analyst, one for a data scientist, and one for a data engineer. For each, list the required skills, tools, and typical responsibilities. Note the overlaps (e.g., all may require SQL) and the differences (e.g., data scientists often need machine learning, data engineers need pipeline tools like Airflow or dbt). Write a short paragraph explaining how the three roles collaborate on a project. For example, a data engineer builds a pipeline to collect user events, the analyst creates dashboards to monitor metrics, and the data scientist builds a churn prediction model using the same data. This exercise clarifies where you stand and what you might learn next.",
              "whatToSearch": "data analyst vs data scientist vs data engineer roles",
              "resources": []
            },
            {
              "title": "Skim the modern data stack and identify one tool from each layer",
              "description": "Read an article or watch a video about the modern data stack (e.g., sources → ELT → warehouse → BI). Write down the four layers: (1) source systems (e.g., apps, databases), (2) ETL/ELT tools (e.g., Fivetran, dbt, Airflow), (3) data warehouses (e.g., Snowflake, BigQuery, Redshift), and (4) BI and analytics tools (e.g., Tableau, Power BI, Looker, Streamlit). For each layer, name one specific tool and what it does. As an analyst, you will interact most with the warehouse (via SQL) and BI tools. Knowing the full stack helps you ask for the right data, troubleshoot delays, and collaborate with engineers. This high‑level understanding will make the rest of the roadmap more concrete.",
              "whatToSearch": "modern data stack tools data warehouse bi",
              "resources": []
            }
          ],
          "resources": [],
          "subtopics": [
            {
              "title": "Analyst vs Scientist",
              "description": "Data analysts typically focus on descriptive and diagnostic analysis: what happened, and why? They build reports and dashboards, run ad‑hoc queries, and support day‑to‑day decisions with clear, interpretable insights. Data scientists go further into predictive and prescriptive modeling: forecasting, classification, A/B test design, and machine learning. Both use statistics and data; scientists add more coding (Python/R), advanced math, and model deployment. Many analysts grow into scientist roles; starting as an analyst gives you a solid foundation in data manipulation, visualization, and business context before diving into ML. Understanding the distinction helps you choose your career path and communicate effectively with data science colleagues.",
              "whatToSearch": "data analyst vs data scientist descriptive vs predictive",
              "resources": []
            },
            {
              "title": "The Modern Data Stack",
              "description": "The modern data stack refers to the set of tools organizations use to collect, store, transform, and analyze data. Typical components include: source systems (apps, databases); ETL/ELT tools (Fivetran, dbt, Airflow); data warehouses (Snowflake, BigQuery, Redshift); and BI and analytics tools (Tableau, Power BI, Looker). As an analyst, you will mostly query the warehouse with SQL and build reports in a BI tool; sometimes you will use Python for deeper analysis or automation. Understanding how data flows from sources to your reports helps you ask for the right data and troubleshoot issues. Knowing the modern data stack also prepares you for conversations with data engineers and platform teams.",
              "whatToSearch": "modern data stack sql python bi tools data warehouse",
              "resources": []
            }
          ]
        }
      ]
    },
    {
      "section": 2,
      "title": "Spreadsheets (Excel/Google Sheets)",
      "description": "Spreadsheets are the universal tool for data analysis. Almost every analyst uses Excel or Google Sheets daily to explore data, clean messy files, and build reports. This section covers core functions: lookup functions (XLOOKUP, VLOOKUP) to combine tables, pivot tables to summarize data, aggregate functions (SUM, COUNT, AVERAGE), and conditional formatting to highlight patterns. You will also learn data cleaning techniques using logical formulas (IF, AND, OR), text manipulation (TRIM, TEXTJOIN), and Power Query for repeatable transformations. By the end, you will be able to handle most spreadsheet tasks without writing code.",
      "topics": [
        {
          "title": "Core Spreadsheet Functions",
          "description": "Spreadsheets are the universal tool for data analysis. This topic covers the essential functions you need to manipulate data without writing code. You will learn lookup functions (XLOOKUP and VLOOKUP) to merge data from different tables, pivot tables to summarize and slice data by categories, aggregate functions (SUM, COUNT, AVERAGE) for quick summaries, and conditional formatting to highlight key numbers. By mastering these, you will answer many business questions quickly and build a foundation for SQL and Python.",
          "whatToSearch": "excel spreadsheet functions xlookup vlookup pivot tables for data analysis",
          "preparationIntro": {
            "intro": "Spreadsheets are the universal tool for data analysis: almost every analyst uses Excel or Google Sheets daily. Core skills include lookup functions (XLOOKUP, VLOOKUP) to combine data from different tables, and pivot tables to summarize and slice data by categories. Mastering these lets you answer many business questions quickly without writing code.",
            "points": [
              "Lookup functions pull values from one table into another based on a key (e.g. ID, name).",
              "Pivot tables aggregate data (sum, average, count) and let you break results down by rows and columns.",
              "Practice on real datasets: sales, surveys, or any CSV you can find."
            ]
          },
          "preparationSteps": [
            {
              "title": "Practice XLOOKUP or VLOOKUP with two small tables",
              "description": "Create two tables in Excel or Google Sheets: one with order IDs and customer IDs, and another with customer IDs and names. Use XLOOKUP (or VLOOKUP if XLOOKUP is not available) to add the customer name to each order. Write the formula step by step: specify the lookup value (customer ID), the lookup range (the customer table), and the column to return (name). Test with both matching and non‑matching IDs to understand how errors appear. Then, try a two‑column lookup by concatenating keys or using XLOOKUP with multiple criteria. This exercise builds muscle memory for the most common data‑merging task in spreadsheets, which is the same concept as JOINs in SQL.",
              "whatToSearch": "xlookup vlookup excel google sheets how to use",
              "resources": [
                {
                  "title": "Excel Guide",
                  "url": "https://support.microsoft.com/en-us/excel",
                  "type": "documentation"
                },
                {
                  "title": "XLOOKUP",
                  "url": "https://support.microsoft.com/en-us/office/xlookup-function-b7fd680e-6d10-43e6-84f9-88eae8bf5929",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Create a pivot table to summarize sales by category and month",
              "description": "Download a sample sales dataset (e.g., from Kaggle or use Excel's built‑in example). Insert a pivot table. Drag the 'Category' field to Rows, the 'Order Date' to Columns (group by month), and the 'Sales' field to Values (set aggregation to Sum). Format the numbers and add a filter for region. Then, experiment with different aggregations (Count, Average) and layout options (tabular vs compact). Also try adding a calculated field, e.g., profit margin if you have cost data. This step gives you hands‑on experience with the most powerful summarization tool in spreadsheets, which is also the conceptual precursor to GROUP BY in SQL.",
              "whatToSearch": "how to create pivot table excel google sheets summarize data",
              "resources": [
                {
                  "title": "Pivot Tables",
                  "url": "https://support.microsoft.com/en-us/office/create-a-pivot-table-to-analyze-worksheet-data-a9a84538-bfe9-40a9-a8e9-f99134456576",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Use SUMIF and COUNTIF to conditionally aggregate data",
              "description": "Take a dataset with a numeric column (e.g., sales) and a category column (e.g., region). Write a formula that sums sales only for a specific region using `SUMIF`. Write another that counts the number of orders above a certain amount using `COUNTIF`. Then, extend to multiple conditions using `SUMIFS` and `COUNTIFS`. For example, sum sales for region 'West' and product 'Widget'. Compare the results with a pivot table to verify. These functions are essential for quick conditional summaries without building a full pivot table, and they directly map to the `WHERE` clause in SQL.",
              "whatToSearch": "excel sumif countif sumifs countifs aggregate",
              "resources": []
            },
            {
              "title": "Apply conditional formatting to highlight outliers and top performers",
              "description": "Select a range of numeric data (e.g., monthly sales figures). Use conditional formatting to highlight values above the average (e.g., green fill) and below the average (red fill). Then, use a formula‑based rule to highlight the top 10% of values. Also try adding data bars or color scales to show relative magnitude. Finally, apply a rule that flags any cell that is an outlier (e.g., more than 2 standard deviations from the mean). This step teaches you to make key numbers stand out in large tables, a skill that improves readability and helps stakeholders spot issues immediately.",
              "whatToSearch": "excel conditional formatting highlight rules data bars",
              "resources": []
            }
          ],
          "resources": [
            {
              "title": "Excel Guide",
              "url": "https://support.microsoft.com/en-us/excel",
              "type": "documentation"
            }
          ],
          "subtopics": [
            {
              "title": "Lookup Functions",
              "description": "Lookup functions let you pull a value from one table into another based on a matching key. XLOOKUP (Excel) and VLOOKUP are the most common: you specify a lookup value, the range to search, and the column to return. They are essential for merging data from different sources—e.g., adding customer names to a list of order IDs, or pulling in prices from a product table. XLOOKUP is more flexible and avoids some of VLOOKUP's limitations (e.g., searching left to right). Practice with two small tables and common keys so you can confidently join data in spreadsheets before moving to SQL.",
              "whatToSearch": "xlookup vlookup merge tables excel lookup by key",
              "resources": [
                {
                  "title": "XLOOKUP",
                  "url": "https://support.microsoft.com/en-us/office/xlookup-function-b7fd680e-6d10-43e6-84f9-88eae8bf5929",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Pivot Tables",
              "description": "Pivot tables summarize large datasets without writing formulas: you drag fields into rows, columns, and values, and the sheet aggregates (sum, average, count, etc.) automatically. They are ideal for answering questions like 'sales by region,' 'average order value by product category,' or 'count of orders by month.' You can add filters and drill down into subsets. Learning to design a good pivot—choosing the right row/column/value fields—is one of the highest‑impact spreadsheet skills for analysts. Use them whenever you need to quickly explore or report on grouped data.",
              "whatToSearch": "pivot table excel google sheets summarize aggregate by category",
              "resources": [
                {
                  "title": "Pivot Tables",
                  "url": "https://support.microsoft.com/en-us/office/create-a-pivot-table-to-analyze-worksheet-data-a9a84538-bfe9-40a9-a8e9-f99134456576",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Aggregate Functions (SUM, COUNT, AVERAGE)",
              "description": "Aggregate functions summarize ranges of cells: SUM adds values, COUNT counts numbers, COUNTA counts non‑blanks, AVERAGE returns the mean, and MIN/MAX return the smallest and largest. Use them with ranges (e.g., SUM(A2:A100)) or with SUBTOTAL for filtered lists. Combined with IF (e.g., SUMIF, COUNTIF) you can conditionally aggregate—e.g., total sales where region is 'West.' These are the building blocks of summary reports and dashboards before you move to pivot tables or SQL.",
              "whatToSearch": "excel sum count average sumif countif aggregate",
              "resources": []
            },
            {
              "title": "Conditional Formatting",
              "description": "Conditional formatting applies visual rules to cells based on their values: highlight above/below average, color scales (gradient by value), data bars, or icon sets. Use it to spot outliers, show progress toward a goal, or flag rows that meet a condition (e.g., revenue below target). Rules can be formula‑based for maximum flexibility. Avoid over‑formatting—too many colors can distract. Used well, conditional formatting makes key numbers stand out in large tables and reports.",
              "whatToSearch": "excel conditional formatting highlight rules data bars",
              "resources": []
            }
          ]
        },
        {
          "title": "Excel Data Cleaning",
          "description": "Real‑world data is messy: extra spaces, inconsistent formats, missing values, duplicates. Cleaning data in Excel involves logical formulas (IF, AND, OR) to flag or categorize rows, text functions (TRIM, TEXTJOIN) to standardize strings, and Power Query for repeatable, automated transformation. This topic teaches you to turn messy spreadsheets into analysis‑ready datasets, saving hours and preventing errors. By the end, you will be able to clean and prepare data efficiently, which is the most time‑consuming part of any analysis.",
          "whatToSearch": "excel data cleaning if and or trim power query",
          "preparationIntro": {
            "intro": "Real-world data is messy: extra spaces, inconsistent formats, missing values, duplicates. Cleaning data in Excel involves logical formulas (IF, AND, OR) to flag or categorize rows, text functions (TRIM, TEXTJOIN) to standardize strings, and Power Query for repeatable, automated transformation. These skills save hours and prevent errors in analysis.",
            "points": [
              "Use IF, AND, OR to create flags (e.g. \"High value\" if revenue > 1000 and region = \"US\").",
              "TRIM removes leading/trailing spaces; TEXTJOIN and CONCATENATE combine or split text.",
              "Power Query (Get & Transform) lets you build reusable cleaning steps that run with one click."
            ]
          },
          "preparationSteps": [
            {
              "title": "Practice logical formulas on a small dataset",
              "description": "Take a table with a few columns (e.g., revenue, region, product). Add a new column that uses IF to classify each row as 'High', 'Medium', or 'Low' based on revenue thresholds. Then, add another column that uses AND and OR to flag rows that meet multiple conditions, e.g., 'High value AND region = West' or 'Product = Widget OR revenue > 1000'. Experiment with nested IFs (IF(condition, value_if_true, IF(another, ...))). This step teaches you to encode business rules directly in the spreadsheet, which is essential for flagging outliers, creating segments, and validating data.",
              "whatToSearch": "excel if and or conditional formula examples",
              "resources": []
            },
            {
              "title": "Clean text with TRIM and TEXTJOIN",
              "description": "Find a column with inconsistent spacing (e.g., 'New York ', ' Los Angeles', ' Chicago  '). Use TRIM to remove extra spaces. Then, combine first name and last name from two columns into a full name using TEXTJOIN or the ampersand (&). Next, extract the first word from a product description using LEFT and FIND. Finally, convert a column of mixed‑case text to proper case using PROPER. These text‑cleaning techniques are used daily to standardize names, addresses, and IDs so that lookups and groupings work correctly.",
              "whatToSearch": "excel trim textjoin concatenate clean text",
              "resources": []
            },
            {
              "title": "Try Power Query for one transformation",
              "description": "Load a CSV or Excel table into Power Query (Data > Get & Transform). Remove duplicate rows using the 'Remove Duplicates' button. Filter out rows where a key column is blank. Change the data type of a date column to Date. Then, merge two tables using a common key (like a left join). Load the cleaned result back to a new worksheet. Observe that the steps are recorded and you can refresh the query when the source data changes. This step introduces you to repeatable ETL within Excel, which is the same concept used in professional data pipelines.",
              "whatToSearch": "power query excel get transform data remove duplicates",
              "resources": [
                {
                  "title": "Power Query",
                  "url": "https://support.microsoft.com/en-us/office/about-power-query-in-excel-7104f288-d4e0-4392-8e78-9a519574d536",
                  "type": "documentation"
                },
                {
                  "title": "Cleaning",
                  "url": "https://trumpexcel.com/clean-data-in-excel/",
                  "type": "article"
                }
              ]
            }
          ],
          "resources": [
            {
              "title": "Power Query",
              "url": "https://support.microsoft.com/en-us/office/about-power-query-in-excel-7104f288-d4e0-4392-8e78-9a519574d536",
              "type": "documentation"
            }
          ],
          "subtopics": [
            {
              "title": "Logical Formulas",
              "description": "Logical formulas let you apply conditional logic in spreadsheets: IF returns one value when a condition is true and another when false; AND and OR combine multiple conditions. You use them to flag rows (e.g., 'Churn risk' if usage dropped and support tickets increased), create categories (e.g., 'A/B/C' tiers by revenue), or validate data (e.g., 'Invalid' if date is in the future). Nested IFs can get complex—consider IFS or SWITCH in Excel for multiple outcomes. These skills transfer directly to SQL (CASE WHEN) and Python (boolean indexing).",
              "whatToSearch": "excel if and or conditional logic flag data categorize",
              "resources": []
            },
            {
              "title": "Text Manipulation",
              "description": "Text functions help you standardize and reshape string data. TRIM removes leading and trailing spaces that cause mismatches in lookups or grouping. CONCATENATE or & (ampersand) and TEXTJOIN combine multiple cells into one (e.g., full name from first and last). LEFT, RIGHT, MID extract substrings when you need to split or parse (e.g., area code from phone). UPPER, LOWER, PROPER normalize case for consistent reporting. In real datasets, names, addresses, and IDs often need these treatments before you can reliably join or aggregate.",
              "whatToSearch": "excel trim concatenate textjoin text functions clean data",
              "resources": []
            },
            {
              "title": "Intro to Power Query",
              "description": "Power Query (Get & Transform Data in Excel) is the engine for importing and transforming data without writing code. You connect to files, databases, or web sources, then apply steps: filter rows, remove columns, change types, merge tables, unpivot, and more. Each step is recorded and can be refreshed when source data updates—so one‑time cleaning becomes a repeatable pipeline. It is the same technology that powers data loading in Power BI. Learning Power Query prepares you for ETL concepts and tools you will see in analytics roles.",
              "whatToSearch": "power query excel etl transform data merge refresh",
              "resources": [
                {
                  "title": "Cleaning",
                  "url": "https://trumpexcel.com/clean-data-in-excel/",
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
      "title": "Statistics & Probability",
      "description": "Statistics and probability form the mathematical backbone of data analysis, giving you the tools to summarize data, quantify uncertainty, and draw reliable conclusions from samples. You will start with descriptive statistics—mean, median, mode, variance, standard deviation, quartiles, and shape—so you can describe any dataset accurately. Then you will explore probability fundamentals: odds, independent and dependent events, conditional probability, and Bayes' theorem, which are essential for risk assessment and A/B testing. From there, inferential statistics introduces hypothesis testing, p‑values, confidence intervals, and the Central Limit Theorem, helping you decide whether observed effects are real or due to chance. You will also learn about sampling methods, common biases (selection, survivorship, confirmation), sample size considerations, the difference between correlation and causation, and the surprising phenomenon of Simpson's paradox. By the end, you will be able to describe data, quantify uncertainty, and avoid statistical pitfalls in your analyses.",
      "topics": [
        {
          "title": "Descriptive Statistics",
          "description": "Descriptive statistics summarize a dataset with a few key numbers: measures of central tendency (mean, median, mode) and measures of spread (range, variance, standard deviation, quartiles). They answer 'what does this variable look like?' and are the first step in any analysis. Choosing the right measure depends on the distribution and whether you have outliers. This topic also covers shape (skewness, kurtosis) and how to use histograms and box plots. By the end, you will be able to describe any numeric variable accurately and interpret summary statistics in reports.",
          "whatToSearch": "descriptive statistics mean median mode variance standard deviation",
          "preparationIntro": {
            "intro": "Descriptive statistics summarize a dataset with a few key numbers: center (mean, median, mode) and spread (range, variance, standard deviation). They answer \"what does this variable look like?\" and are the first step in any analysis. Choosing the right measure depends on the distribution and whether you have outliers.",
            "points": [
              "Central tendency: mean (average), median (middle), mode (most frequent). Use median when data is skewed or has outliers.",
              "Dispersion: range, variance, and standard deviation describe how spread out the data is.",
              "Always look at both center and spread to describe a variable."
            ]
          },
          "preparationSteps": [
            {
              "title": "Compute mean, median, and mode for a small dataset and identify skew",
              "description": "Take a small numeric dataset (e.g., incomes: $30k, $40k, $50k, $60k, $1M). Calculate the mean, median, and mode by hand (or using Excel). Notice how the mean is pulled by the outlier ($1M) while the median remains at $50k. Then, generate a second dataset with left skew (e.g., exam scores with most high and a few low) and compute again. Write a sentence explaining which measure of central tendency you would report for each dataset and why. This exercise builds intuition for when to use mean vs median, a critical skill for accurate reporting.",
              "whatToSearch": "mean median mode when to use skewed data",
              "resources": [
                {
                  "title": "Stats",
                  "url": "https://www.khanacademy.org/math/statistics-probability",
                  "type": "course"
                }
              ]
            },
            {
              "title": "Calculate range, variance, and standard deviation for a sample",
              "description": "Use a small dataset (e.g., 5, 7, 8, 10, 12). Compute the range (max‑min). Then calculate the variance by hand: subtract the mean, square each difference, sum them, divide by (n-1) for sample variance. Finally, take the square root to get the standard deviation. Verify your results using Excel or Google Sheets with the VAR.S and STDEV.S functions. Write a short paragraph interpreting the standard deviation: on average, how far are values from the mean? This step ensures you understand what these measures represent, not just how to compute them.",
              "whatToSearch": "variance standard deviation range spread of data",
              "resources": [
                {
                  "title": "Dispersion",
                  "url": "https://statisticsbyjim.com/basics/measures-variability-range-interquartile-variance-standard-deviation/",
                  "type": "article"
                }
              ]
            },
            {
              "title": "Create a histogram and box plot to visualize shape and skewness",
              "description": "Take a real dataset (e.g., from Kaggle or a column in a spreadsheet). Create a histogram to see the distribution shape (symmetric, left‑skewed, right‑skewed). Then create a box plot to identify the median, quartiles, and outliers. Describe the shape in words: is the mean greater than the median (right‑skewed) or less (left‑skewed)? What do the box plot whiskers tell you about spread? This step connects summary statistics to visualizations, helping you spot skew and outliers quickly in exploratory data analysis.",
              "whatToSearch": "distribution shape skewness kurtosis histogram",
              "resources": []
            },
            {
              "title": "Find quartiles, percentiles, and the interquartile range (IQR)",
              "description": "Using the same dataset, compute Q1 (25th percentile), Q2 (median), and Q3 (75th percentile) using Excel's QUARTILE function or Google Sheets' PERCENTILE. Calculate IQR = Q3 - Q1. Then, identify potential outliers as any value below Q1 - 1.5*IQR or above Q3 + 1.5*IQR. Mark those outliers in a new column. Finally, calculate the 90th percentile and interpret it: '90% of values are below X.' This step gives you tools to summarize spread and detect extreme values robustly.",
              "whatToSearch": "quartiles percentiles iqr box plot",
              "resources": []
            }
          ],
          "resources": [
            {
              "title": "Stats",
              "url": "https://www.khanacademy.org/math/statistics-probability",
              "type": "course"
            }
          ],
          "subtopics": [
            {
              "title": "Central Tendency",
              "description": "Central tendency describes the 'center' of a distribution. The mean (average) is the sum of values divided by count—sensitive to outliers. The median is the middle value when sorted—robust to outliers and preferred for skewed data (e.g., income). The mode is the most frequently occurring value—useful for categorical or discrete data. In practice, report median alongside mean when you have skew or extreme values, and use the median for comparisons when distributions differ in shape. This choice affects how stakeholders interpret your summaries.",
              "whatToSearch": "mean median mode when to use outliers skewed distribution",
              "resources": [
                {
                  "title": "Central Tendency",
                  "url": "https://statisticsbyjim.com/basics/measures-central-tendency-mean-median-mode/",
                  "type": "article"
                }
              ]
            },
            {
              "title": "Variability / Dispersion",
              "description": "Dispersion measures how spread out the data is. Range is the difference between max and min—simple but sensitive to outliers. Variance is the average squared deviation from the mean; standard deviation is its square root, so it is in the same units as the data. A low standard deviation means values cluster near the mean; a high one means more spread. Interquartile range (IQR) is the spread of the middle 50% and is robust to outliers. For reporting, pair a measure of center (e.g., mean) with standard deviation or IQR so readers understand both typical value and variability.",
              "whatToSearch": "range variance standard deviation iqr spread of data",
              "resources": [
                {
                  "title": "Dispersion",
                  "url": "https://statisticsbyjim.com/basics/measures-variability-range-interquartile-variance-standard-deviation/",
                  "type": "article"
                }
              ]
            },
            {
              "title": "Shape & Skewness",
              "description": "The shape of a distribution describes how values are spread: symmetric (e.g., normal), left‑skewed (long tail on the left; mean < median), or right‑skewed (long tail on the right; mean > median). Skewness affects which summary statistics to report and how to interpret them. Kurtosis describes how heavy the tails are compared to a normal distribution. Histograms and box plots reveal shape; use them in EDA before choosing transforms or reporting only the mean.",
              "whatToSearch": "distribution shape skewness kurtosis histogram",
              "resources": []
            },
            {
              "title": "Quartiles & Percentiles",
              "description": "Quartiles divide sorted data into four parts: Q1 (25th percentile), Q2 (median, 50th), Q3 (75th). Percentiles generalize this—e.g., 90th percentile is the value below which 90% of data fall. They summarize spread and support robust comparisons (e.g., 'top quartile by revenue'). IQR = Q3 - Q1 is used for outlier detection (e.g., flag points below Q1 - 1.5*IQR or above Q3 + 1.5*IQR). Excel and most tools have QUARTILE and PERCENTILE functions.",
              "whatToSearch": "quartiles percentiles iqr box plot",
              "resources": []
            }
          ]
        },
        {
          "title": "Probability Fundamentals",
          "description": "Probability quantifies uncertainty: the chance that an event occurs. Key ideas include the difference between probability and odds, independent vs dependent events, conditional probability, and Bayes' theorem. These concepts underpin A/B testing, risk assessment, and many ML models. This topic gives you the mathematical tools to reason about randomness and update beliefs with new evidence. By the end, you will be able to compute basic probabilities, understand conditional statements, and apply Bayes' theorem to real‑world problems like diagnostic tests.",
          "whatToSearch": "probability fundamentals odds independent events bayes theorem",
          "preparationIntro": {
            "intro": "Probability quantifies uncertainty: the chance that an event occurs. Key ideas include the difference between probability and odds, independent vs dependent events, and conditional probability (including Bayes' theorem). These concepts underpin A/B testing, risk assessment, and many ML models.",
            "points": [
              "Probability is a number between 0 and 1; odds are the ratio of success to failure.",
              "Independent events: one outcome does not affect the other. Dependent: it does.",
              "Bayes' theorem updates probability given new evidence—central to inference and diagnostics."
            ]
          },
          "preparationSteps": [
            {
              "title": "Calculate probabilities and odds for simple events",
              "description": "Take a standard deck of 52 cards. What is the probability of drawing a heart? What are the odds (success: failure)? Then, draw two cards without replacement: what is the probability the second card is a heart given the first was a heart? Use the formula P(A and B) = P(A)*P(B|A). Write out the calculation. This step builds muscle memory for basic probability and odds, which appear in risk assessment and A/B testing.",
              "whatToSearch": "probability vs odds independent dependent events examples",
              "resources": [
                {
                  "title": "Probability Intro",
                  "url": "https://www.khanacademy.org/math/statistics-probability/probability-library",
                  "type": "course"
                }
              ]
            },
            {
              "title": "Work through independent vs dependent events",
              "description": "Create two scenarios: (1) rolling a die twice – are the outcomes independent? (2) drawing two cards without replacement – are they dependent? Compute P(rolling a 6 then a 6) for independent; compute P(drawing two hearts) for dependent using conditional probability. Write a short explanation of why one is independent and the other dependent. Understanding this distinction is crucial for designing experiments and interpreting correlations.",
              "whatToSearch": "independent vs dependent events probability examples",
              "resources": []
            },
            {
              "title": "Apply conditional probability to a real scenario",
              "description": "Consider a screening test for a disease with 95% sensitivity (P(positive | disease) = 0.95) and 90% specificity (P(negative | no disease) = 0.90). If the disease prevalence is 1%, what is P(disease | positive)? Use the formula P(A|B) = P(B|A)*P(A)/P(B). Compute the total probability of a positive test P(B) = P(B|A)*P(A) + P(B|not A)*P(not A). Then apply Bayes' theorem. This step is the classic medical test example that reveals the importance of base rates.",
              "whatToSearch": "conditional probability bayes theorem example",
              "resources": [
                {
                  "title": "Bayes Explained",
                  "url": "https://betterexplained.com/articles/an-intuitive-and-short-explanation-of-bayes-theorem/",
                  "type": "article"
                }
              ]
            },
            {
              "title": "Use Bayes' theorem to update beliefs iteratively",
              "description": "Start with a prior belief: P(Spam) = 0.5. After seeing a word (e.g., 'free') that appears in 80% of spam emails and 10% of non‑spam emails, update to posterior P(Spam | 'free') using Bayes' theorem. Then, treat that posterior as the new prior and incorporate a second word. This iterative process is how spam filters work. Write a short script in Python or a spreadsheet to perform the calculations. This step demonstrates the power of Bayesian updating in real‑world machine learning applications.",
              "whatToSearch": "bayes theorem iterative update posterior",
              "resources": []
            }
          ],
          "resources": [
            {
              "title": "Probability Intro",
              "url": "https://www.khanacademy.org/math/statistics-probability/probability-library",
              "type": "course"
            }
          ],
          "subtopics": [
            {
              "title": "Probability vs Odds",
              "description": "Probability is the chance of an event occurring, expressed as a number between 0 and 1 (or 0% and 100%). Odds are the ratio of the probability of success to the probability of failure: odds = P/(1-P). For example, a 0.25 probability is 1:3 odds. Odds are common in betting and in logistic regression (which models log‑odds). Converting between probability and odds is straightforward; the key is to use probability when you want 'chance' and odds when you are comparing success to failure or working with certain models.",
              "whatToSearch": "probability vs odds convert formula difference",
              "resources": []
            },
            {
              "title": "Independent vs Dependent",
              "description": "Two events are independent if the occurrence of one does not change the probability of the other (e.g., two coin flips). For independent events, P(A and B) = P(A)*P(B). Events are dependent when one outcome affects the other (e.g., drawing two cards without replacement). In analysis, we often assume independence for simplicity (e.g., in A/B tests); when that assumption is wrong, estimates can be biased. Understanding dependence is important for sampling, experiments, and interpreting correlations.",
              "whatToSearch": "independent vs dependent events probability examples",
              "resources": []
            },
            {
              "title": "Conditional Probability",
              "description": "Conditional probability P(A|B) is the probability of A given that B has occurred. It is defined as P(A and B) / P(B). For example, P(rain | cloudy) is the chance of rain when it is cloudy. The multiplication rule P(A and B) = P(A|B)*P(B) underlies many calculations. Conditional probability is central to Bayes' theorem, diagnostic tests (sensitivity, specificity), and understanding confounding. Always be clear whether you mean joint, marginal, or conditional probability when interpreting results.",
              "whatToSearch": "conditional probability p(a|b) multiplication rule",
              "resources": []
            },
            {
              "title": "Bayes' Theorem",
              "description": "Bayes' theorem gives the probability of a hypothesis given observed evidence: P(H|E) = P(E|H)*P(H) / P(E). It combines a prior belief (P(H)) with the likelihood of the evidence given the hypothesis (P(E|H)) and normalizes by the total probability of the evidence. It is foundational in diagnostic reasoning (e.g., disease given a test result), spam filters, and many ML algorithms. Even a qualitative grasp—'update belief with new data'—helps you think clearly about inference and avoiding base‑rate neglect.",
              "whatToSearch": "bayes theorem conditional probability prior posterior",
              "resources": [
                {
                  "title": "Bayes Explained",
                  "url": "https://betterexplained.com/articles/an-intuitive-and-short-explanation-of-bayes-theorem/",
                  "type": "article"
                }
              ]
            }
          ]
        },
        {
          "title": "Inferential Statistics",
          "description": "Inferential statistics let you draw conclusions about a population from a sample. Key tools are hypothesis testing (null vs alternative, p‑values, significance levels) and confidence intervals (a range that likely contains the true value). You will also learn about the normal distribution, the Central Limit Theorem, and how sample size affects precision. By the end, you will be able to run basic hypothesis tests and interpret confidence intervals, enabling data‑driven decision making with quantified uncertainty.",
          "whatToSearch": "inferential statistics hypothesis testing p-value confidence interval",
          "preparationIntro": {
            "intro": "Inferential statistics let you draw conclusions about a population from a sample. Key tools are hypothesis testing (is this effect real or due to chance?) and confidence intervals (a range that likely contains the true value). P-values and significance levels help you decide when to act on results.",
            "points": [
              "Hypothesis testing: null vs alternative; p-value is the probability of seeing the data if the null were true.",
              "Confidence intervals: e.g. 95% CI means we are 95% confident the true value lies in that range.",
              "Normal distribution underlies many tests and intervals; understand its shape and the 68–95–99.7 rule."
            ]
          },
          "preparationSteps": [
            {
              "title": "Run a one‑sample t‑test on a small dataset",
              "description": "Take a small sample (e.g., 10 numbers) and hypothesize that the population mean is a certain value (e.g., 0). Use a t‑test in Excel (T.TEST) or Python (scipy.stats.ttest_1samp). Interpret the p‑value: if p < 0.05, reject the null. Also compute the 95% confidence interval for the mean. Write a short conclusion: 'We have evidence that the true mean differs from X' or 'We cannot reject the null.' This step gives hands‑on experience with the most common inferential test.",
              "whatToSearch": "one sample t test p value confidence interval",
              "resources": [
                {
                  "title": "Inference",
                  "url": "https://www.coursera.org/learn/inferential-statistics-intro",
                  "type": "course"
                }
              ]
            },
            {
              "title": "Calculate a confidence interval for a proportion from survey data",
              "description": "Suppose you survey 100 customers and 60 say they are satisfied. Compute the sample proportion p̂ = 0.6. Then calculate the 95% confidence interval: p̂ ± 1.96 * sqrt(p̂*(1-p̂)/n). Interpret the interval: 'We are 95% confident that the true satisfaction rate is between X and Y.' Then, increase the sample size to 400 while keeping the proportion the same; recompute and note how the interval narrows. This step shows how larger samples increase precision.",
              "whatToSearch": "confidence interval proportion sample size",
              "resources": []
            },
            {
              "title": "Demonstrate the Central Limit Theorem with repeated sampling",
              "description": "Generate a non‑normal population (e.g., exponential distribution) in Python or Excel. Take 1000 samples of size n=30, compute the mean of each sample, and plot the histogram of sample means. Observe that it approximates a normal distribution regardless of the population shape. Then repeat with n=5 and see how the approximation is poorer. This simulation solidifies the Central Limit Theorem, which justifies normal‑based inference even when the original data is not normal.",
              "whatToSearch": "central limit theorem simulation python",
              "resources": []
            },
            {
              "title": "Interpret a published hypothesis test and identify potential pitfalls",
              "description": "Find a news article or research paper that reports a statistically significant result (p < 0.05). Read the methodology. Answer: What was the null hypothesis? What was the sample size? Was the effect size reported? Could the result be due to multiple testing (p‑hacking)? Write a critique of the interpretation. This step trains you to be a critical consumer of statistics, a key skill for an analyst.",
              "whatToSearch": "hypothesis testing interpretation pitfalls p hacking",
              "resources": [
                {
                  "title": "Hypothesis Testing",
                  "url": "https://statisticsbyjim.com/hypothesis-testing/hypothesis-tests-explained/",
                  "type": "article"
                }
              ]
            }
          ],
          "resources": [
            {
              "title": "Inference",
              "url": "https://www.coursera.org/learn/inferential-statistics-intro",
              "type": "course"
            }
          ],
          "subtopics": [
            {
              "title": "Hypothesis Testing",
              "description": "Hypothesis testing formalizes the question 'could this result be due to chance?' You state a null hypothesis (e.g., no difference between groups) and an alternative (e.g., there is a difference). The p‑value is the probability of observing data as extreme as yours (or more) if the null were true. A small p‑value (e.g., < 0.05) suggests the data is inconsistent with the null, so you may reject it—but p‑value is not the probability the null is true. Confidence intervals give a range of plausible values for the effect and are often more informative than a single p‑value. Use both in practice and avoid over‑interpreting borderline p‑values.",
              "whatToSearch": "hypothesis testing p value confidence interval statistical significance",
              "resources": [
                {
                  "title": "Hypothesis Testing",
                  "url": "https://statisticsbyjim.com/hypothesis-testing/hypothesis-tests-explained/",
                  "type": "article"
                }
              ]
            },
            {
              "title": "Probability Distributions",
              "description": "Probability distributions describe how values of a variable are spread. The normal (Gaussian) distribution is bell‑shaped, symmetric, and fully described by mean and standard deviation. Many statistics (e.g., sample means) are approximately normal due to the Central Limit Theorem. The 68–95–99.7 rule: about 68% of values fall within 1 SD of the mean, 95% within 2 SD, 99.7% within 3 SD. This underlies z‑scores, confidence intervals, and many hypothesis tests. Other distributions (e.g., binomial, Poisson) model counts and events; understanding normal is the first step.",
              "whatToSearch": "normal distribution gaussian standard deviation 68 95 99.7",
              "resources": [
                {
                  "title": "Distributions",
                  "url": "https://www.mathsisfun.com/data/standard-normal-distribution.html",
                  "type": "article"
                }
              ]
            },
            {
              "title": "Confidence Intervals",
              "description": "A confidence interval (CI) is a range of values that likely contains the true parameter (e.g., population mean or proportion). A 95% CI means that if you repeated the sampling many times, about 95% of such intervals would contain the true value. It is not '95% probability the true value is in this interval' in the Bayesian sense—the interval is fixed once computed. CIs convey both the estimate and uncertainty; they are often more useful than a single p‑value. Width depends on sample size and variability: larger samples and lower variance yield narrower intervals.",
              "whatToSearch": "confidence interval 95% interpretation margin of error",
              "resources": []
            },
            {
              "title": "Central Limit Theorem",
              "description": "The Central Limit Theorem (CLT) states that the sampling distribution of the sample mean (or sum) approaches a normal distribution as sample size increases, regardless of the shape of the population distribution. This justifies using normal‑based confidence intervals and z‑tests for means when n is large (often n ≥ 30 is a rule of thumb). The CLT is why many statistical procedures assume normality and why sample means are so widely used in inference. Understanding the CLT helps you know when normal approximations are reasonable.",
              "whatToSearch": "central limit theorem sampling distribution mean",
              "resources": []
            }
          ]
        },
        {
          "title": "Sampling & Bias",
          "description": "How you sample data affects what you can conclude. Random sampling supports generalization to a population; stratified sampling ensures key groups are represented. Bias—selection, survivorship, confirmation—can distort results even when the math is correct. This topic also covers sample size, margin of error, and non‑response bias. By the end, you will be able to design better surveys, critique data sources, and avoid common statistical traps.",
          "whatToSearch": "sampling methods bias selection survivorship confirmation data",
          "preparationIntro": {
            "intro": "How you sample data affects what you can conclude. Random sampling supports generalization to a population; stratified sampling ensures key groups are represented. Bias—selection, survivorship, confirmation—can distort results even when the math is correct. Learning to spot and avoid these pitfalls is critical for trustworthy analysis.",
            "points": [
              "Random sampling: every unit has an equal chance of being selected; supports unbiased estimates.",
              "Stratified sampling: divide population into strata, sample within each; ensures representation.",
              "Selection, survivorship, and confirmation bias can invalidate conclusions; always ask \"who is missing from my data?\""
            ]
          },
          "preparationSteps": [
            {
              "title": "Design a sampling plan for a population",
              "description": "Imagine you want to estimate the average height of students at a large university with 20,000 students. Describe how you would use simple random sampling (randomly select 500 students). Then describe stratified sampling: divide by year (freshman, sophomore, junior, senior) and sample proportionally. Finally, describe cluster sampling: randomly select 10 classrooms and survey all students in them. Write a short paragraph comparing the trade‑offs (cost, precision, feasibility). This step helps you choose appropriate sampling methods for real projects.",
              "whatToSearch": "stratified random systematic sampling methods examples",
              "resources": [
                {
                  "title": "Sampling Techniques",
                  "url": "https://www.scribbr.com/methodology/sampling-methods/",
                  "type": "article"
                }
              ]
            },
            {
              "title": "Identify biases in a real‑world dataset",
              "description": "Find a dataset or survey (e.g., a political poll, customer satisfaction survey). List at least three potential biases: selection bias (who was included?), survivorship bias (are only successful cases present?), confirmation bias (how might the analyst's beliefs affect interpretation?). Write a one‑page memo documenting the biases and how they might affect conclusions. This exercise trains you to be a critical consumer of data, a key skill for any analyst.",
              "whatToSearch": "selection bias survivorship bias confirmation bias avoid",
              "resources": [
                {
                  "title": "Bias in Stats",
                  "url": "https://catalogofbias.org/biases/",
                  "type": "article"
                }
              ]
            },
            {
              "title": "Calculate required sample size for a given margin of error",
              "description": "Use an online sample size calculator (e.g., Optimizely's). For a proportion, set confidence level = 95%, margin of error = 3%, and population size = large. Compute the required sample size. Then, increase the margin of error to 5% and see how sample size decreases. For a continuous metric, you need an estimate of standard deviation. Write a short explanation of why larger samples reduce margin of error and when you might accept a larger margin to save cost.",
              "whatToSearch": "sample size margin of error non response bias",
              "resources": []
            }
          ],
          "resources": [],
          "subtopics": [
            {
              "title": "Sampling Methods",
              "description": "Sampling methods determine how you select a subset of the population for analysis. Simple random sampling gives every unit an equal chance—ideal for inference when the frame is complete. Stratified sampling divides the population into strata (e.g., regions, age groups) and samples within each, ensuring representation of key groups. Systematic sampling (e.g., every 10th row) is easy but can introduce bias if there is a pattern in the list. Cluster sampling selects groups (e.g., schools) then samples within them—useful when listing individuals is costly. Choose the method that matches your population and goals; poor sampling undermines even the best analysis.",
              "whatToSearch": "stratified random systematic sampling methods examples",
              "resources": [
                {
                  "title": "Sampling Techniques",
                  "url": "https://www.scribbr.com/methodology/sampling-methods/",
                  "type": "article"
                }
              ]
            },
            {
              "title": "Statistical Biases",
              "description": "Bias systematically distorts results. Selection bias occurs when who is in your sample (or who responds) is not representative—e.g., surveying only website visitors misses non‑users. Survivorship bias is focusing on units that 'survived' (e.g., successful companies) and ignoring those that failed, leading to overly optimistic conclusions. Confirmation bias is seeking or interpreting data to confirm what you already believe. As an analyst, question data sources, inclusion criteria, and your own assumptions. Document limitations and consider robustness checks.",
              "whatToSearch": "selection bias survivorship bias confirmation bias avoid",
              "resources": [
                {
                  "title": "Bias in Stats",
                  "url": "https://catalogofbias.org/biases/",
                  "type": "article"
                }
              ]
            },
            {
              "title": "Sample Size & Margin of Error",
              "description": "Larger samples generally give more precise estimates (narrower confidence intervals) and more power to detect effects. Sample size depends on desired margin of error, confidence level, and (for hypothesis tests) effect size and power. Non‑response bias occurs when people who do not respond differ from those who do—e.g., satisfied customers may respond less. Weigh the cost of larger samples against the benefit of precision and plan how to minimize non‑response (follow‑ups, incentives) when surveying.",
              "whatToSearch": "sample size margin of error non response bias",
              "resources": []
            }
          ]
        },
        {
          "title": "Correlation & Causation",
          "description": "Correlation measures how two variables move together; it does not tell you that one causes the other. Pearson correlation captures linear relationships; Spearman captures monotonic (rank) relationships. Lurking variables, reverse causality, and selection bias can produce misleading correlations. This topic also covers interpreting correlation coefficients, the difference between correlation and causation, and Simpson's paradox. By the end, you will be able to describe relationships accurately and avoid common causal fallacies.",
          "whatToSearch": "correlation vs causation pearson spearman lurking variable",
          "preparationIntro": {
            "intro": "Correlation measures how two variables move together; it does not tell you that one causes the other. Pearson correlation captures linear relationships; Spearman captures monotonic (rank) relationships. Lurking variables and reverse causality can produce misleading correlations—always think critically before claiming cause and effect.",
            "points": [
              "Pearson: linear relationship; use when data is roughly normal and linear. Spearman: monotonic; use for ranks or non-linear but increasing/decreasing.",
              "\"Correlation does not imply causation\": ice cream and drownings both rise in summer; a third variable (heat) may explain both.",
              "Consider confounders and direction of causality before recommending action."
            ]
          },
          "preparationSteps": [
            {
              "title": "Compute Pearson and Spearman correlation on a dataset",
              "description": "Take a dataset with two numeric variables (e.g., height and weight). Compute Pearson correlation in Excel using CORREL or in Python using scipy.stats.pearsonr. Then compute Spearman rank correlation (Excel: CORREL on ranks, or use spearmanr in Python). Add an outlier to the data (e.g., an extreme weight) and see how Pearson changes more than Spearman. Write a sentence explaining when you would prefer each measure. This step builds intuition for robust correlation measurement.",
              "whatToSearch": "pearson spearman correlation when to use linear monotonic",
              "resources": [
                {
                  "title": "Correlation Coefficients",
                  "url": "https://statisticsbyjim.com/basics/correlation-coefficients-measures-association/",
                  "type": "article"
                }
              ]
            },
            {
              "title": "Interpret a correlation coefficient and its confidence interval",
              "description": "Suppose a study reports Pearson r = 0.45 (95% CI: 0.30 to 0.58). Write a plain‑English interpretation: 'There is a moderate positive correlation between X and Y; the true correlation is likely between 0.30 and 0.58.' Then calculate r² = 0.2025, meaning about 20% of the variance in Y is explained by X. Discuss why you cannot conclude that X causes Y. This step practices the cautious language required for data communication.",
              "whatToSearch": "correlation coefficient interpretation r squared",
              "resources": []
            },
            {
              "title": "Find a real‑world example of a spurious correlation",
              "description": "Visit the Spurious Correlations website or find an example (e.g., ice cream sales and drownings, or the famous 'divorce rate correlates with margarine consumption'). Write a short paragraph explaining the lurking variable (e.g., temperature). Then propose an experiment that could test causality (e.g., randomly assign different temperatures to groups). This exercise reinforces the mantra that correlation does not equal causation and shows how to think about experimental design.",
              "whatToSearch": "correlation does not imply causation examples lurking variable",
              "resources": []
            },
            {
              "title": "Demonstrate Simpson's paradox with simulated data",
              "description": "Create a small dataset with a confounding variable. For example, two hospitals: Hospital A treats 1000 patients with 90% survival; Hospital B treats 100 patients with 80% survival. But when you split by severity (low risk vs high risk), Hospital A may have worse outcomes within each group. Use Excel or Python to create the data and calculate both aggregated and stratified proportions. Show how the direction of the relationship flips. Write an explanation of why aggregation can be misleading and why you should always stratify when possible.",
              "whatToSearch": "simpson paradox aggregation confounding subgroup",
              "resources": []
            }
          ],
          "resources": [],
          "subtopics": [
            {
              "title": "Pearson vs Spearman",
              "description": "Pearson correlation measures the strength of a linear relationship between two continuous variables; it ranges from -1 to 1 and assumes roughly normal distributions. Use it when the relationship is straight‑line. Spearman correlation is based on ranks—it measures monotonic association (as one goes up, the other tends to go up or down) and is robust to outliers and non‑linear (but monotonic) relationships. Use Spearman when data is ordinal, skewed, or the relationship curves. Both are useful for exploration; neither implies causation. Report the coefficient and a scatter plot so readers can judge the relationship.",
              "whatToSearch": "pearson vs spearman correlation linear monotonic when to use",
              "resources": [
                {
                  "title": "Correlation Coefficients",
                  "url": "https://statisticsbyjim.com/basics/correlation-coefficients-measures-association/",
                  "type": "article"
                }
              ]
            },
            {
              "title": "Interpreting Correlation Coefficients",
              "description": "Correlation coefficients range from -1 (perfect negative) to +1 (perfect positive). Zero means no linear association. Rules of thumb: |r| < 0.3 is often considered weak, 0.3–0.7 moderate, > 0.7 strong—but context matters. R‑squared (r²) is the proportion of variance in one variable explained by the other. Always plot the data; a single number can hide non‑linear patterns or outliers. Report the coefficient with a scatter plot and avoid over‑interpreting small or borderline values.",
              "whatToSearch": "correlation coefficient interpretation r squared",
              "resources": []
            },
            {
              "title": "Causality Pitfalls",
              "description": "Correlation shows association, not cause. A lurking (confounding) variable can drive both X and Y—e.g., temperature drives both ice cream sales and drownings. Reverse causality is when Y causes X but you only observe correlation (e.g., health and income). Selection bias can create spurious correlations in non‑representative samples. To support causal claims you need design: experiments (random assignment), natural experiments, or careful quasi‑experimental methods. As an analyst, describe associations clearly, suggest possible mechanisms, and avoid 'X causes Y' unless you have evidence from design or domain knowledge.",
              "whatToSearch": "correlation causation confounding lurking variable spurious",
              "resources": []
            },
            {
              "title": "Simpson's Paradox",
              "description": "Simpson's paradox occurs when a trend appears in different groups but disappears or reverses when groups are combined (or the opposite). For example, a treatment may look better in both men and women separately but worse overall if one group is larger or has a different baseline. This happens when a lurking variable (e.g., group membership) confounds the relationship. Always check whether results hold within subgroups; aggregating can hide or invert real effects. As an analyst, stratify by key variables and report segment‑level results when they differ from the whole.",
              "whatToSearch": "simpson paradox aggregation confounding subgroup",
              "resources": []
            }
          ]
        }
      ]
    },
    {
      "section": 4,
      "title": "SQL for Analysis",
      "description": "SQL (Structured Query Language) is the universal language for working with relational databases. As a data analyst, you will use SQL daily to retrieve data, filter rows, join tables, and aggregate metrics. This section covers the fundamentals (SELECT, FROM, WHERE, GROUP BY, JOINs, subqueries), advanced techniques (window functions, CTEs), time‑series analysis with date functions, and query optimization using indexes and execution plans. By the end, you will be able to write efficient, readable SQL queries to answer complex business questions directly from a database.",
      "topics": [
        {
          "title": "SQL Fundamentals",
          "description": "SQL is the standard language for querying relational databases. Analysts use it daily to pull data, filter rows, aggregate with GROUP BY, and join tables. Mastering SELECT, FROM, WHERE, GROUP BY, and JOINs lets you answer most business questions directly from the database. This topic also covers ORDER BY, LIMIT, HAVING, and subqueries. By the end, you will be able to write queries that retrieve exactly the data you need, combine information from multiple tables, and perform basic aggregations—skills you will use in almost every analyst role.",
          "whatToSearch": "sql fundamentals select where group by join for data analysis",
          "prerequisites": [
            {
              "title": "SQL",
              "roadmapSlug": "sql"
            }
          ],
          "preparationIntro": {
            "intro": "SQL is the standard language for querying relational databases. Analysts use it daily to pull data, filter rows, aggregate with GROUP BY, and join tables. Mastering SELECT, FROM, WHERE, GROUP BY, and JOINs lets you answer most business questions directly from the database.",
            "points": [
              "SELECT columns, FROM table, WHERE conditions; add GROUP BY and aggregates (SUM, COUNT, AVG) for summaries.",
              "JOINs combine tables on a common key: INNER keeps matches only; LEFT keeps all from the left table.",
              "Practice on real datasets; start with one table, then add joins and filters."
            ]
          },
          "preparationSteps": [
            {
              "title": "Complete the Mode SQL tutorial for SELECT, WHERE, GROUP BY",
              "description": "Go to the Mode SQL Tutorial (or any interactive platform like SQLZoo or W3Schools). Work through the sections on SELECT, FROM, WHERE, GROUP BY, and aggregate functions (COUNT, SUM, AVG, MIN, MAX). Write a query that filters rows where a column meets a condition, then groups by a category and calculates a summary (e.g., total sales by region). Run the query in a sandbox database (you can use Mode's own environment). Save your queries in a notebook or document. This step builds the foundation for 80% of ad‑hoc analyst queries.",
              "whatToSearch": "sql tutorial select where group by beginner",
              "resources": [
                {
                  "title": "SQL Guide",
                  "url": "https://mode.com/sql-tutorial/",
                  "type": "course"
                }
              ]
            },
            {
              "title": "Practice INNER and LEFT JOINs with two tables",
              "description": "Using the same tutorial or a sample database (e.g., a sales database with 'orders' and 'customers' tables), write queries that use INNER JOIN to combine rows that match on a key (e.g., customer_id). Then write a LEFT JOIN to include all customers even if they have no orders. Observe the NULLs in the right table. Also try a query that joins three tables (e.g., orders → customers → products). Use the 'Joins Visualized' tool to see how rows are matched. Write a short explanation of when to use INNER vs LEFT JOIN. This step teaches you to merge data from multiple tables, a critical skill for real‑world analysis.",
              "whatToSearch": "sql inner left join multiple tables",
              "resources": [
                {
                  "title": "Joins Visualized",
                  "url": "https://joins.spathon.com/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Use ORDER BY, LIMIT, and HAVING to filter and sort results",
              "description": "Take a query that aggregates sales by region (GROUP BY region). Add ORDER BY total_sales DESC to see the highest‑selling region first. Add LIMIT 3 to show only the top 3. Then add a HAVING clause to filter only regions with total sales above a threshold (e.g., HAVING SUM(sales) > 10000). Compare HAVING with WHERE: WHERE filters rows before aggregation, HAVING filters after. Practice writing a query that returns the top 5 products by revenue where revenue > $5000. This step gives you fine‑grained control over result sets.",
              "whatToSearch": "sql order by limit having filter groups",
              "resources": []
            },
            {
              "title": "Write subqueries in WHERE and FROM clauses",
              "description": "Using a dataset, write a query that finds customers who placed orders above the average order value. Use a subquery in WHERE: WHERE amount > (SELECT AVG(amount) FROM orders). Then write a query that uses a subquery in FROM: SELECT * FROM (SELECT customer_id, SUM(amount) as total FROM orders GROUP BY customer_id) AS customer_totals WHERE total > 5000. Finally, try a correlated subquery (e.g., find employees who earn more than the average salary in their department). This step introduces a powerful pattern for complex filtering and intermediate results.",
              "whatToSearch": "sql subquery where in derived table",
              "resources": []
            }
          ],
          "resources": [
            {
              "title": "SQL Guide",
              "url": "https://mode.com/sql-tutorial/",
              "type": "course"
            }
          ],
          "subtopics": [
            {
              "title": "Basic Queries",
              "description": "Basic SQL queries use SELECT to choose columns, FROM to specify the table, and WHERE to filter rows. You can add GROUP BY together with aggregate functions like COUNT, SUM, AVG, MIN, and MAX to summarize data by category—for example, total sales by region or count of orders by customer. ORDER BY sorts the results, and LIMIT caps the number of rows returned for quick previews. These patterns cover most ad‑hoc analysis tasks: “show me X where Y, grouped by Z.” Practice writing clear, readable queries and use aliases for columns and tables. This foundation transfers to every SQL dialect, whether you are using PostgreSQL, BigQuery, or SQLite.",
              "whatToSearch": "sql select from where group by aggregate count sum",
              "resources": []
            },
            {
              "title": "Advanced Joins",
              "description": "Joins combine data from multiple tables using a common key. An INNER JOIN returns only rows that match in both tables, while a LEFT JOIN returns all rows from the left table and the matching rows from the right table (filling with NULLs where no match exists). A FULL OUTER JOIN returns all rows from both tables. Choosing the right join type depends on whether you need to keep unmatched rows—for instance, all customers even those without orders. Be cautious with many‑to‑many relationships, which can multiply rows; use DISTINCT or aggregate functions as needed. Joins are indispensable for building the wide, denormalized tables that analysts rely on for reporting and dashboarding.",
              "whatToSearch": "sql inner left full outer join multiple tables",
              "resources": [
                {
                  "title": "Joins Visualized",
                  "url": "https://joins.spathon.com/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "ORDER BY, LIMIT & HAVING",
              "description": "ORDER BY sorts results by one or more columns in ascending (ASC) or descending (DESC) order, which is useful for getting top rows or chronological sequences. LIMIT (or TOP or FETCH FIRST) restricts the number of rows returned, making it ideal for previews and “top 10” queries. HAVING filters groups after aggregation, unlike WHERE which filters rows before grouping. For example, to find regions with total sales above 10,000, you would write GROUP BY region and then HAVING SUM(sales) > 10000. Combining ORDER BY and LIMIT is also a handy way to get the top N records per category, especially when you later add window functions.",
              "whatToSearch": "sql order by limit having filter groups",
              "resources": []
            },
            {
              "title": "Subqueries",
              "description": "Subqueries are SELECT statements nested inside another query. You can place them in a WHERE clause to filter by a computed list, for instance `WHERE id IN (SELECT id FROM ...)`. They can also appear in the FROM clause as a derived table, or in the SELECT clause as a scalar subquery. Use subqueries to filter based on aggregated results, to join to a summary, or to compare a row against a single value. Correlated subqueries reference the outer query and execute once per row; they are often better rewritten as JOINs for clarity and performance. Subqueries are a natural stepping stone to common table expressions (CTEs) and are useful for one‑off intermediate results.",
              "whatToSearch": "sql subquery where in derived table",
              "resources": []
            }
          ]
        },
        {
          "title": "Advanced SQL for Analysis",
          "description": "Window functions and CTEs take your SQL to the next level. Window functions (RANK, SUM OVER, etc.) compute values across rows without collapsing them—e.g., running totals, row numbers, or 'top N per group.' CTEs (WITH clauses) break complex queries into named steps for readability and reuse. This topic also covers how to combine both for advanced reporting. By the end, you will be able to write efficient, readable queries for ranking, cumulative sums, and multi‑step transformations directly in SQL.",
          "whatToSearch": "sql window functions cte common table expressions analytics",
          "preparationIntro": {
            "intro": "Window functions and CTEs take your SQL to the next level. Window functions (RANK, SUM OVER, etc.) compute values across rows without collapsing them—e.g. running totals, row numbers, or \"top N per group.\" CTEs (WITH clauses) break complex queries into named steps for readability and reuse.",
            "points": [
              "Window functions: use OVER (PARTITION BY ... ORDER BY ...) for rankings, running totals, and row numbers.",
              "CTEs: WITH name AS (SELECT ...) lets you build multi-step queries that are easier to read and debug.",
              "Combine both for advanced reporting (e.g. rank within category, then filter top 10)."
            ]
          },
          "preparationSteps": [
            {
              "title": "Practice window functions for ranking and running totals",
              "description": "Using a dataset with a category column (e.g., sales by product and month), write a query that uses ROW_NUMBER() OVER (PARTITION BY product ORDER BY sales DESC) to rank products by sales within each month. Then use SUM(sales) OVER (ORDER BY month) to compute a running total of sales across months. Try LAG to get the previous month's sales. Finally, filter the result to show only the top 2 products per month using a subquery or CTE. This step gives you hands‑on experience with the most powerful analytical functions in SQL.",
              "whatToSearch": "sql window functions rank partition by over",
              "resources": [
                {
                  "title": "Window Functions",
                  "url": "https://sqlzoo.net/wiki/Window_functions",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Refactor a complex query using CTEs",
              "description": "Take a query that has several nested subqueries (e.g., one to filter, one to aggregate, one to join). Rewrite it using CTEs with WITH clause: WITH filtered AS (...), aggregated AS (...), final AS (...). Compare the readability and maintainability. Then run both versions and verify they produce the same results. This step trains you to write self‑documenting SQL that is easier to debug and share with colleagues.",
              "whatToSearch": "sql cte with common table expression multi step query",
              "resources": [
                {
                  "title": "CTEs",
                  "url": "https://learnsql.com/blog/what-is-common-table-expression/",
                  "type": "article"
                }
              ]
            }
          ],
          "resources": [],
          "subtopics": [
            {
              "title": "Window Functions",
              "description": "Window functions compute a value for each row based on a set of related rows, known as the window, without collapsing those rows into a single output. You define the window using the OVER clause, optionally with PARTITION BY to divide rows into groups and ORDER BY to specify ordering within each group. ROW_NUMBER, RANK, and DENSE_RANK assign rankings within partitions, which is perfect for ranking products by sales within each region. SUM() OVER (ORDER BY date) creates a running total, and LAG or LEAD give access to previous or next rows, enabling period‑over‑period comparisons. Window functions are essential for “top N per group,” cumulative sums, and time‑series analysis, and they often eliminate the need for slow self‑joins or complex subqueries.",
              "whatToSearch": "sql window functions rank dense rank running total partition by",
              "resources": [
                {
                  "title": "Window Functions",
                  "url": "https://sqlzoo.net/wiki/Window_functions",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "CTEs (Common Table Expressions)",
              "description": "Common Table Expressions (CTEs) are named subqueries defined at the beginning of a query using the WITH keyword. They allow you to break a complex query into a series of logical steps: a CTE to filter raw data, another to aggregate, and a third to join with another table. You can reference a CTE multiple times in the same query and chain several CTEs together, which is much cleaner than deeply nested subqueries. CTEs are supported in all major SQL dialects and make your code easier to read, debug, and maintain. They are also a stepping stone to recursive queries, though that is a more advanced topic. Use CTEs whenever you find yourself writing nested subqueries more than one level deep.",
              "whatToSearch": "sql cte with clause common table expression",
              "resources": [
                {
                  "title": "CTEs",
                  "url": "https://learnsql.com/blog/what-is-common-table-expression/",
                  "type": "article"
                }
              ]
            }
          ]
        },
        {
          "title": "Time-Series SQL",
          "description": "Time‑series analysis in SQL requires date manipulation: truncating to day/week/month, computing differences, and comparing periods (e.g., this month vs last month, YoY growth). Each dialect has date functions (DATE_TRUNC, DATE_DIFF, etc.); the concepts transfer across engines. This topic also covers period‑over‑period calculations using LAG or self‑joins. By the end, you will be able to analyze trends, compute month‑over‑month changes, and aggregate data by any time unit directly in SQL.",
          "whatToSearch": "sql date time series date_trunc period over period yoy",
          "preparationIntro": {
            "intro": "Time-series analysis in SQL requires date manipulation: truncating to day/week/month, computing differences, and comparing periods (e.g. this month vs last month, YoY growth). Each dialect has date functions (DATE_TRUNC, DATE_DIFF, etc.); the concepts transfer across engines.",
            "points": [
              "Use DATE_TRUNC (or equivalent) to group by day, week, month, or quarter.",
              "Date difference and interval math support \"days since,\" \"months between,\" and similar metrics.",
              "Period-over-period: join or use LAG to compare current period to prior period for growth rates."
            ]
          },
          "preparationSteps": [
            {
              "title": "Group and aggregate by day, week, and month using date truncation",
              "description": "Take a table with a timestamp column (e.g., order_date). Write a query that uses DATE_TRUNC (or your dialect's equivalent) to group by day: GROUP BY DATE_TRUNC('day', order_date). Compute total sales per day. Then modify the query to group by week (DATE_TRUNC('week', order_date)) and month (DATE_TRUNC('month', order_date)). Order the results by the truncated date. This step gives you the ability to create time‑series summaries at any granularity, which is essential for trend analysis and reporting.",
              "whatToSearch": "sql group by date week month date_trunc",
              "resources": []
            },
            {
              "title": "Compute month‑over‑month and year‑over‑year growth using LAG",
              "description": "Using the monthly aggregated sales query from the previous step, add a column for previous month's sales using LAG(sales, 1) OVER (ORDER BY month). Then compute percent change: (sales - previous_sales) / previous_sales * 100. For YoY, use LAG(sales, 12). If your data has multiple categories (e.g., region), add PARTITION BY region. This step teaches you to compute standard business metrics (MoM, YoY) directly in SQL, eliminating the need for post‑processing in spreadsheets.",
              "whatToSearch": "sql period over period growth yoy mom lag",
              "resources": []
            }
          ],
          "resources": [],
          "subtopics": [
            {
              "title": "Date Manipulation",
              "description": "Date manipulation in SQL allows you to group and filter time‑stamped data with precision. The DATE_TRUNC function (or its dialect‑specific equivalent) rounds a timestamp to a specified unit such as day, week, month, quarter, or year, making it easy to create time‑series aggregations at the desired granularity. Date difference functions like DATEDIFF or DATE_DIFF compute the days or months between two dates, which is helpful for calculating customer tenure or time since last purchase. You can also add or subtract intervals directly (e.g., `order_date - INTERVAL '30 days'`) to create rolling windows. Always be mindful of time zones: store timestamps in UTC and convert them for reporting. Practice these functions on real timestamp columns until you feel comfortable with your database’s syntax.",
              "whatToSearch": "sql date_trunc date difference interval group by month",
              "resources": []
            },
            {
              "title": "Time Intelligence",
              "description": "Time intelligence refers to the set of calculations that compare different time periods, such as month‑over‑month (MoM), year‑over‑year (YoY), running totals, and same‑period‑last‑year. In SQL, you can implement these using window functions like LAG and LEAD, or with self‑joins that align the current period with the prior period. For example, `LAG(revenue, 12) OVER (PARTITION BY region ORDER BY month)` gives you the revenue from the same month one year earlier, enabling a YoY growth calculation. Running totals are achieved with `SUM(revenue) OVER (ORDER BY month)`. Mastering these patterns lets you build sophisticated business dashboards and reports entirely within the database, without needing to export data to spreadsheets.",
              "whatToSearch": "sql time intelligence yoy mom lag period comparison",
              "resources": []
            }
          ]
        },
        {
          "title": "Query Optimization",
          "description": "As data grows, query performance matters. Indexes speed up lookups and filters but add cost to writes. Execution plans (EXPLAIN) show how the database runs your query—full table scans, join order, and index usage. Use them to find and fix slow queries. This topic also covers when to create indexes and how to read execution plans. By the end, you will be able to diagnose and improve slow‑running queries, making your analysis faster and more efficient.",
          "whatToSearch": "sql query optimization indexes explain execution plan",
          "preparationIntro": {
            "intro": "As data grows, query performance matters. Indexes speed up lookups and filters but add cost to writes. Execution plans (EXPLAIN) show how the database runs your query—full table scans, join order, and index usage. Use them to find and fix slow queries.",
            "points": [
              "Indexes: B-tree indexes speed WHERE and JOIN on indexed columns; avoid indexing every column.",
              "EXPLAIN (or equivalent) shows the execution plan; look for full scans and missing indexes.",
              "Reduce data early (filter, aggregate) and avoid SELECT * on huge tables when possible."
            ]
          },
          "preparationSteps": [
            {
              "title": "Read about B‑tree indexes and when to create them",
              "description": "Research how B‑tree indexes work and when they help (equality and range filters, joins, ORDER BY). Write down three situations where an index would improve performance and one where it would hurt (e.g., a small table or heavy writes). Then, using a test database with a large table, create an index on a column you frequently filter on (e.g., order_date). Compare the query time before and after using EXPLAIN. This step gives you practical knowledge of one of the most effective performance tools.",
              "whatToSearch": "database index b tree when to use sql",
              "resources": []
            },
            {
              "title": "Run EXPLAIN on a slow query and identify a full table scan",
              "description": "Write a query that filters on an unindexed column in a large table. Prefix it with EXPLAIN (or EXPLAIN ANALYZE in PostgreSQL). Look for 'Seq Scan' (full table scan) or similar. Then add an index on that column and re‑run EXPLAIN to see 'Index Scan'. Also, look for expensive operations like sorts or nested loops. Write a short note on what you changed and how performance improved. This step teaches you to use the most important tool for query tuning.",
              "whatToSearch": "explain execution plan full table scan optimize",
              "resources": [
                {
                  "title": "Explain",
                  "url": "https://modern-sql.com/feature/explain",
                  "type": "article"
                }
              ]
            }
          ],
          "resources": [],
          "subtopics": [
            {
              "title": "Indexes",
              "description": "Indexes are data structures, typically B‑trees, that allow the database to locate rows quickly without scanning an entire table. They speed up WHERE filters, JOIN conditions, and ORDER BY clauses on the indexed columns. You can create single‑column or composite indexes that cover multiple columns in order. However, indexes consume additional disk space and slow down INSERT, UPDATE, and DELETE operations because the index must be updated alongside the table. In analytics environments, which are often read‑heavy, judicious use of indexes on date columns, foreign keys, and frequently filtered dimensions can dramatically improve query performance. Avoid over‑indexing, especially on small tables or columns that are rarely used in filters.",
              "whatToSearch": "sql database index b tree when to create",
              "resources": []
            },
            {
              "title": "Execution Plans",
              "description": "An execution plan shows you exactly how the database intends to execute your query—which tables are scanned, in what order joins are performed, and which indexes are used. You can obtain it with the EXPLAIN command (or EXPLAIN ANALYZE for actual runtime statistics). Look for full table scans (Seq Scan), which indicate that no index is being used; these are the most common bottleneck on large tables. Also pay attention to expensive sorts, nested loops, and large estimated row counts. Understanding the execution plan helps you decide where to add indexes, how to rewrite a query to use indexes, or when to break a query into smaller parts. Each database dialect has its own EXPLAIN output format, but the core principles are universal.",
              "whatToSearch": "explain execution plan full table scan optimize",
              "resources": [
                {
                  "title": "Explain",
                  "url": "https://modern-sql.com/feature/explain",
                  "type": "article"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "section": 5,
      "title": "Python for Analytics",
      "description": "Python is the language of choice for modern data analysis. This section introduces you to the core libraries that every analyst uses daily. You will start with Pandas, the industry standard for handling tabular data—loading CSV and Excel files, filtering rows, grouping data, and merging tables. Then you will explore advanced Pandas operations like reshaping data between long and wide formats and working with time series using resampling and rolling windows. Next, you will learn to build interactive dashboards with Streamlit and automate recurring reports using scheduled scripts. Finally, you will understand NumPy, the foundation of fast numerical computing, including vectorized operations, broadcasting, and boolean masking. By the end, you will be able to write Python code that cleans, transforms, visualizes, and reports on data efficiently and reproducibly.",
      "topics": [
        {
          "title": "Pandas Library",
          "description": "Pandas is the essential Python library for data manipulation and analysis. It provides two core structures: DataFrames (tables of rows and columns) and Series (single columns). With Pandas, you can read data from CSV, Excel, or SQL databases, inspect it, filter rows, compute aggregates, and merge datasets. This topic covers the fundamentals: loading data, selecting columns and rows, handling missing values, grouping and aggregating, and using `loc` and `iloc` for precise indexing. By the end, you will be able to clean and prepare most real‑world datasets without leaving Python.",
          "whatToSearch": "pandas python dataframe series load csv excel data analysis",
          "prerequisites": [
            {
              "title": "Python",
              "roadmapSlug": "python"
            }
          ],
          "preparationIntro": {
            "intro": "Pandas is the standard Python library for tabular data. DataFrames (tables) and Series (columns) let you load, filter, aggregate, and transform data with concise code. Most analysts use it for CSV/Excel ingestion, cleaning, and prep before visualization or reporting.",
            "points": [
              "DataFrame: rows and columns like a spreadsheet. Series: a single column. Both support indexing and methods.",
              "Read data with read_csv, read_excel, read_sql; inspect with head, shape, dtypes, describe.",
              "Filter with boolean indexing, group with groupby, merge with merge/join—same ideas as SQL."
            ]
          },
          "preparationSteps": [
            {
              "title": "Work through the Pandas 10‑minute tutorial and practice basic operations",
              "description": "Open the official Pandas 10‑minute tutorial. Follow along by creating a DataFrame from a dictionary, then load a small CSV file (you can download any sample CSV, such as a sales dataset). Practice selecting columns with bracket notation, filtering rows with conditions (e.g., `df[df['sales'] > 1000]`), and computing summary statistics using `describe()`. Then try grouping by a categorical column with `groupby()` and aggregating with `sum()` or `mean()`. Write each command in a Jupyter notebook and observe the output. This step gives you hands‑on experience with the most common Pandas operations, which you will use in every analysis project.",
              "whatToSearch": "pandas 10 minute tutorial dataframe basics",
              "resources": [
                {
                  "title": "Pandas",
                  "url": "https://pandas.pydata.org/docs/user_guide/10min.html",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Load a CSV and an Excel file, then inspect the data",
              "description": "Find a CSV dataset (e.g., from Kaggle or a public source) and an Excel file (you can create a simple one with a few sheets). Use `pd.read_csv()` and `pd.read_excel()` to load them into DataFrames. After loading, inspect the data by printing `.head()`, `.shape`, `.dtypes`, and `.describe()`. Check for missing values with `.isnull().sum()`. Then try loading only specific columns using the `usecols` parameter, and for the Excel file, load a specific sheet with `sheet_name`. Write a short summary of what you learned about the data. This step mirrors the first thing you will do when receiving a new dataset: load it and quickly understand its structure.",
              "whatToSearch": "pandas read_csv read_excel load data",
              "resources": [
                {
                  "title": "IO",
                  "url": "https://pandas.pydata.org/docs/user_guide/io.html",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Perform data manipulation: filter, add a column, group, and merge",
              "description": "Take the CSV file you loaded earlier. Write code to filter rows where a numeric column exceeds a threshold (e.g., `df[df['quantity'] > 10]`). Add a new column that is a calculation of two existing columns (e.g., `df['total'] = df['price'] * df['quantity']`). Then group by a category and compute the sum of the new column. Finally, create a second DataFrame (for example, a mapping of category to region) and merge it with your main DataFrame using `pd.merge()`. After each step, print the result to verify. This exercise covers the bread‑and‑butter tasks of data preparation: filtering, feature creation, aggregation, and joining.",
              "whatToSearch": "pandas filter groupby merge boolean indexing",
              "resources": [
                {
                  "title": "Cheat Sheet",
                  "url": "https://pandas.pydata.org/Pandas_Cheat_Sheet.pdf",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Practice indexing with loc and iloc to select rows and columns",
              "description": "Using the same dataset, select rows 5 to 10 and columns 0 to 2 using `iloc`. Then select rows where a condition is true (e.g., `df['sales'] > 500`) and only a subset of columns using `loc`. Try setting values: create a new column and assign values based on a condition using `df.loc[condition, 'new_column'] = value`. For example, set a 'status' column to 'high' where sales > 1000, else 'low'. Also practice slicing with labels if you have a named index. Understanding `loc` and `iloc` prevents common mistakes like chained indexing and makes your code both faster and more readable.",
              "whatToSearch": "pandas loc iloc indexing select rows columns",
              "resources": []
            }
          ],
          "resources": [
            {
              "title": "Pandas",
              "url": "https://pandas.pydata.org/docs/user_guide/10min.html",
              "type": "documentation"
            }
          ],
          "subtopics": [
            {
              "title": "What is Pandas & Why We Use It",
              "description": "Pandas is an open‑source Python library that provides high‑performance, easy‑to‑use data structures for working with tabular data. The two main structures are the DataFrame, which is like a spreadsheet or SQL table, and the Series, which is a single column. Pandas integrates seamlessly with CSV, Excel, SQL databases, and many other formats. It offers vectorized operations that are much faster than Python loops, and its functions mirror concepts from SQL (like `groupby`, `merge`, `pivot`) and spreadsheets (like sorting and filtering). Almost every data analysis project in Python starts with Pandas, making it the essential tool for data cleaning, exploration, and preparation.",
              "whatToSearch": "what is pandas python why use for data analysis",
              "resources": []
            },
            {
              "title": "DataFrames & Series",
              "description": "A DataFrame is a two‑dimensional table with labeled rows and columns, similar to a spreadsheet. A Series is a one‑dimensional array that represents a single column or row. You can create them from dictionaries, lists, or by reading external files with `pd.read_csv()`, `pd.read_excel()`, or `pd.read_sql()`. Once you have a DataFrame, use `.head()` to peek at the first rows, `.shape` to see dimensions, `.dtypes` to check column data types, and `.describe()` for summary statistics of numeric columns. Understanding these structures is the first step—almost every analysis begins by loading data into a DataFrame and inspecting it.",
              "whatToSearch": "pandas dataframe series load csv excel read_sql",
              "resources": [
                {
                  "title": "IO",
                  "url": "https://pandas.pydata.org/docs/user_guide/io.html",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Data Manipulation",
              "description": "Data manipulation in Pandas lets you clean, transform, and aggregate data just like you would with SQL or spreadsheets. Filter rows using boolean indexing: `df[df['column'] > value]`. Select specific columns by passing a list: `df[['col1', 'col2']]`. Add new columns with simple arithmetic: `df['new'] = df['a'] + df['b']`. Group by a category and compute aggregates with `df.groupby('category').agg({'sales': 'sum', 'quantity': 'mean'})`. Merge two tables with `pd.merge(df1, df2, on='key')`. Practice these operations on a real dataset until they become second nature. They are the core of every data analyst's workflow in Python.",
              "whatToSearch": "pandas filter groupby merge boolean indexing",
              "resources": [
                {
                  "title": "Cheat Sheet",
                  "url": "https://pandas.pydata.org/Pandas_Cheat_Sheet.pdf",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Indexing with loc & iloc",
              "description": "Pandas provides two primary ways to select subsets of data: `loc` for label‑based indexing and `iloc` for integer position‑based indexing. Use `df.loc[row_labels, column_labels]` when you know the names or conditions. Use `df.iloc[row_indices, column_indices]` when you want the first five rows or every other column. Boolean indexing, such as `df[df['age'] > 30]`, is another common method that returns rows where the condition is true. When assigning values to a subset, always use `loc` to avoid the `SettingWithCopyWarning`. For example, `df.loc[df['sales'] > 100, 'bonus'] = 50`. Mastering these indexing techniques makes your data manipulation code both safe and readable.",
              "whatToSearch": "pandas loc iloc indexing select rows columns",
              "resources": []
            }
          ]
        },
        {
          "title": "Advanced Pandas Operations",
          "description": "Once you are comfortable with basic Pandas, you will need to reshape data and handle time series. Reshaping changes the layout of your data between long format (many rows per entity) and wide format (one row per entity with many columns). Time series operations allow you to aggregate data by week or month, compute moving averages, and shift values for period‑over‑period comparisons. This topic covers `pivot_table` and `melt` for reshaping, and `resample`, `rolling`, and `shift` for time series. By the end, you will be able to prepare data for visualization and time‑based analysis.",
          "whatToSearch": "pandas pivot_table melt reshape time series resample",
          "prerequisites": [
            {
              "title": "Python",
              "roadmapSlug": "python"
            }
          ],
          "preparationIntro": {
            "intro": "Advanced Pandas covers reshaping (long vs wide with pivot_table, melt, stack) and time-series (resample, rolling windows). Reshaping is needed when your data structure does not match what a chart or model expects; time-series tools support trend and period-over-period analysis.",
            "points": [
              "pivot_table: long to wide (rows become columns); melt: wide to long.",
              "Resample: aggregate time series to a coarser frequency (e.g. daily to monthly).",
              "Rolling: rolling mean or sum for smoothing and moving metrics."
            ]
          },
          "preparationSteps": [
            {
              "title": "Reshape a table with pivot_table and melt",
              "description": "Take a dataset in long format (e.g., sales records with columns: date, product, sales). Use `pivot_table` to convert it to wide format where each product becomes a column and dates become rows. Then take a wide table (like a matrix of sales by product and month) and use `melt` to turn it back into long format. Compare the two structures and understand when you would use each: wide format is good for reports and some models, long format is better for plotting with Seaborn and for storing sparse data. Practice by writing both transformations and verifying the shape of the resulting DataFrames.",
              "whatToSearch": "pandas pivot_table melt long wide format",
              "resources": []
            },
            {
              "title": "Resample and rolling on a date column",
              "description": "Load a time series dataset (e.g., daily sales). Convert the date column to a DatetimeIndex with `pd.to_datetime()` and set it as the index. Use `resample('M')` to aggregate to monthly totals, then `resample('W')` for weekly averages. Then compute a 7‑day moving average using `rolling(7).mean()`. Plot both the original daily values and the moving average to see the smoothing effect. Also try `shift(1)` to create a lagged column for period‑over‑period change. This step gives you the tools to analyze trends, seasonality, and rolling metrics directly in Pandas.",
              "whatToSearch": "pandas resample rolling time series datetime",
              "resources": []
            }
          ],
          "resources": [],
          "subtopics": [
            {
              "title": "Reshaping Data",
              "description": "Reshaping data changes its layout to suit different analysis tasks. `pivot_table` takes long data (many rows per entity) and spreads values into columns, creating a wide table where each combination of row and column becomes a cell. This is useful for summary reports or for feeding data into certain machine learning models. `melt` does the opposite: it collapses wide tables into long format, which is often required for plotting with libraries like Seaborn. You may also use `stack` and `unstack` to move between hierarchical index levels. Mastering reshaping means you can convert any dataset into the format your next tool expects without manual copying.",
              "whatToSearch": "pandas pivot_table melt stack reshape long wide",
              "resources": []
            },
            {
              "title": "Time Series Analysis",
              "description": "Pandas has strong support for time series data. Once you set a DatetimeIndex, you can use `resample()` to change the frequency of your data (e.g., from daily to monthly or quarterly). This is essential for creating consistent time periods for reporting. The `rolling()` method creates a rolling window for moving averages or sums, which smooths out noise and reveals underlying trends. The `shift()` method moves values forward or backward in time, making it easy to compute period‑over‑period changes like month‑over‑month growth. Together, these functions allow you to perform sophisticated time‑based analysis entirely within Pandas.",
              "whatToSearch": "pandas resample rolling time series trend",
              "resources": []
            }
          ]
        },
        {
          "title": "Automation & Streamlit",
          "description": "Analysts often need to share their work as interactive dashboards or scheduled reports. Streamlit turns Python scripts into web apps where users can filter data, change parameters, and see charts update in real time. Automated reporting means writing scripts that run on a schedule (e.g., daily) and deliver results via email or Slack. This topic covers building a basic Streamlit dashboard with widgets and caching, creating an automated report script, and using version control to keep your analysis reproducible. By the end, you will be able to transform a notebook into a tool that stakeholders can use themselves.",
          "whatToSearch": "streamlit python dashboard automated reporting data app",
          "prerequisites": [
            {
              "title": "Python",
              "roadmapSlug": "python"
            }
          ],
          "preparationIntro": {
            "intro": "Beyond notebooks, analysts build dashboards (e.g. Streamlit) and automated reports (scripts that run on a schedule and email or post results). Streamlit lets you turn a Python script into a web app with filters and charts in minutes; automation ensures stakeholders get fresh numbers without manual runs.",
            "points": [
              "Streamlit: add widgets (sliders, dropdowns) and rerun the script on interaction; great for exploratory dashboards.",
              "Automation: schedule scripts (cron, Airflow, or cloud) to pull data, compute metrics, and send email or Slack.",
              "Start with a simple Streamlit app (one chart + one filter) and one report script."
            ]
          },
          "preparationSteps": [
            {
              "title": "Build a minimal Streamlit app with a chart and a filter",
              "description": "Install Streamlit (`pip install streamlit`). Create a Python script that loads a small dataset (e.g., a CSV) into a Pandas DataFrame. Add a selectbox widget for a categorical column, then filter the DataFrame based on the selected value. Display a line chart or bar chart of a numeric column using `st.line_chart()` or `st.bar_chart()`. Run the script with `streamlit run app.py`. Experiment with adding a slider for numeric filtering and a checkbox to show raw data. This step gives you a working interactive dashboard in under 20 lines of code.",
              "whatToSearch": "streamlit tutorial first app chart filter",
              "resources": [
                {
                  "title": "Streamlit",
                  "url": "https://docs.streamlit.io/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Write a script that generates an automated report",
              "description": "Create a Python script that connects to a data source (e.g., a CSV file that is updated daily, or a SQL query). Compute key metrics: total revenue, average order value, top products. Generate an HTML report with tables and charts using libraries like `pandas` and `matplotlib`. Save the report to a file. Then use Python's `smtplib` to email the report as an attachment (or send a message to Slack using a webhook). Run the script manually to verify it works. Later you can schedule it with cron or Task Scheduler. This step prepares you to automate recurring reports, saving hours of manual work.",
              "whatToSearch": "python automated report email schedule",
              "resources": []
            },
            {
              "title": "Add caching to a Streamlit app to speed up data loading",
              "description": "In your Streamlit app, you may have a slow data loading step (e.g., reading a large CSV or running a database query). Add the `@st.cache_data` decorator to the function that loads the data. Observe that the data loads only once, even when you change widgets, dramatically improving performance. Also try `@st.cache_resource` for connections like database engines. This step teaches you to make Streamlit apps responsive, which is essential for real‑world dashboards.",
              "whatToSearch": "streamlit cache_data deployment streamlit cloud",
              "resources": []
            },
            {
              "title": "Use session_state to preserve widget state across interactions",
              "description": "Streamlit reruns the entire script every time a widget changes, which resets all variables. To preserve values (e.g., a filter that should persist when another filter changes), use `st.session_state`. Create a slider and store its value in `st.session_state.slider_value`. Then create a button that increments it. Notice that the value stays across reruns. Also implement a simple multi‑step workflow where one widget’s value determines the options of another. This step gives you finer control over app behavior, allowing more complex interactivity.",
              "whatToSearch": "streamlit session_state example",
              "resources": []
            },
            {
              "title": "Set up version control for an analysis project with Git",
              "description": "Initialize a Git repository in your project folder. Create a `.gitignore` file that excludes data files and any secrets (e.g., `.env`). Commit your Python scripts, requirements file, and README. Write a README that explains the purpose of the analysis, how to install dependencies (`pip install -r requirements.txt`), and how to run the script or dashboard. Push the repository to GitHub. This step shows you how to make your work reproducible and shareable, a key professional practice.",
              "whatToSearch": "git version control reproducible analysis readme",
              "resources": []
            }
          ],
          "resources": [
            {
              "title": "Streamlit",
              "url": "https://docs.streamlit.io/",
              "type": "documentation"
            }
          ],
          "subtopics": [
            {
              "title": "Building Dashboards",
              "description": "Streamlit lets you turn Python scripts into web dashboards without needing to know HTML, CSS, or JavaScript. You write normal Pandas and plotting code, then add widgets like `st.slider`, `st.selectbox`, and `st.date_input`. When the user changes a widget, Streamlit reruns the entire script with the new value, and the charts update automatically. You can build filters, multi‑page apps, and embed any Matplotlib or Plotly figure. Streamlit is ideal for internal dashboards, prototypes, and tools for non‑technical stakeholders. Start with a simple layout, then add caching for performance and session state for persistence.",
              "whatToSearch": "streamlit dashboard python interactive filters",
              "resources": []
            },
            {
              "title": "Widgets & Interactivity",
              "description": "Streamlit widgets are the building blocks of interactive apps. `st.selectbox` and `st.multiselect` let users choose from a list. `st.slider` and `st.number_input` capture numeric ranges. `st.date_input` and `st.time_input` handle dates and times. `st.text_input` is for free text. When a widget’s value changes, the script reruns; you use the new value to filter data, recompute metrics, or change plots. Use `st.sidebar` to keep widgets out of the main area. `st.session_state` lets you persist values across reruns, which is useful for multi‑step workflows or to avoid resetting filters. Widgets make your analysis accessible to users who do not write code.",
              "whatToSearch": "streamlit widgets selectbox slider session_state",
              "resources": []
            },
            {
              "title": "Automated Reporting",
              "description": "Automated reporting means running a script on a schedule to produce and deliver insights. The script connects to a data source (database, API, or file), runs calculations, generates a report (HTML, PDF, Excel, or email body), and sends it to stakeholders via email or Slack. On Linux or Mac, you can schedule it with cron; on Windows, use Task Scheduler. For more complex pipelines, use workflow tools like Airflow or Prefect. This practice ensures that decision‑makers always have fresh numbers without manual intervention. Start with a simple daily report, then add error handling and logging to make it reliable.",
              "whatToSearch": "python automated report cron email slack schedule",
              "resources": []
            },
            {
              "title": "Caching & Deployment",
              "description": "Streamlit reruns the script on every widget interaction, which can cause slow data loads to happen repeatedly. To fix this, use `@st.cache_data` on functions that load data or run expensive computations. The first run caches the result, and subsequent runs reuse the cache unless the inputs change. Use `@st.cache_resource` for global resources like database connections. For deployment, Streamlit Cloud (free for public apps) lets you deploy directly from a GitHub repository; you need a `requirements.txt` file and can store secrets in the Streamlit secrets manager. Also, platforms like Hugging Face Spaces and Heroku support Streamlit. Caching and deployment turn your local script into a production‑grade tool.",
              "whatToSearch": "streamlit cache_data deployment streamlit cloud",
              "resources": []
            },
            {
              "title": "Version Control for Analysis",
              "description": "Version control (Git) is essential for any analysis project. It lets you track changes, collaborate, and revert to previous versions. Store your code, configuration, and documentation in a Git repository. Use a `.gitignore` file to exclude large data files, secrets, and temporary files. Write a clear README that explains the purpose of the analysis, how to set up the environment (e.g., `pip install -r requirements.txt`), and how to run the scripts. Commit changes frequently with descriptive messages. Push your repository to a remote host like GitHub or GitLab. This practice ensures that your analysis is reproducible and that others (or future you) can understand and rerun it.",
              "whatToSearch": "git version control reproducible analysis readme",
              "resources": []
            }
          ]
        },
        {
          "title": "Numerical Computing with NumPy",
          "description": "NumPy is the foundational library for numerical computing in Python. It provides fixed‑type arrays that are much faster than Python lists for mathematical operations. You will learn to create arrays, perform element‑wise operations (vectorization), use broadcasting to combine arrays of different shapes, and apply boolean masks for filtering. While Pandas handles most everyday data tasks, NumPy is essential when you need maximum speed or are working directly with numerical data. By the end, you will understand why NumPy powers almost every data and ML library.",
          "whatToSearch": "numpy array vectorized broadcasting masking python",
          "prerequisites": [
            {
              "title": "Python",
              "roadmapSlug": "python"
            }
          ],
          "preparationIntro": {
            "intro": "NumPy provides fast, fixed-type arrays and vectorized operations—the foundation for Pandas, SciPy, and ML libraries. Vectorized math avoids slow Python loops; broadcasting lets you combine arrays of different shapes; masking selects elements by condition. Analysts use NumPy when they need speed or when working with raw arrays.",
            "points": [
              "NumPy arrays are homogeneous and fixed-type; operations are implemented in C and are much faster than Python loops.",
              "Vectorization: apply operations to whole arrays (e.g. arr * 2, np.mean(arr)) instead of looping.",
              "Broadcasting: NumPy expands dimensions automatically so arrays of different shapes can be combined."
            ]
          },
          "preparationSteps": [
            {
              "title": "Complete the NumPy absolute beginners guide and compare vectorized speed",
              "description": "Work through the NumPy beginner tutorial: create arrays with `np.array()`, `np.zeros()`, `np.arange()`. Practice element‑wise operations like `arr * 2` and `arr + arr`. Then generate two large arrays (e.g., 10 million elements) and time a Python loop that adds them element by element. Next, time the vectorized operation `arr1 + arr2`. Observe that the vectorized version is hundreds of times faster. Also compute aggregate functions like `np.mean()`, `np.sum()`, and `np.std()`. This step shows why NumPy is essential for any performance‑sensitive numerical work.",
              "whatToSearch": "numpy beginner array creation vectorized",
              "resources": [
                {
                  "title": "NumPy",
                  "url": "https://numpy.org/doc/stable/user/absolute_beginners.html",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Practice broadcasting and boolean masking",
              "description": "Create a 2D array of shape (3,4) and a 1D array of shape (4). Add them together using broadcasting: the 1D array is stretched to match the 2D array’s rows. Then create a 1D array of shape (3,1) and add it to the same 2D array. Observe the results. Next, create a boolean mask: `mask = arr > 0`. Use it to select elements: `arr[mask]`. Also use masking to replace values: `arr[arr < 0] = 0`. This exercise gives you the tools to write concise, fast code for data cleaning and transformation without explicit loops.",
              "whatToSearch": "numpy broadcasting boolean masking index",
              "resources": [
                {
                  "title": "Arrays",
                  "url": "https://numpy.org/doc/stable/user/basics.creation.html",
                  "type": "documentation"
                }
              ]
            }
          ],
          "resources": [
            {
              "title": "NumPy",
              "url": "https://numpy.org/doc/stable/user/absolute_beginners.html",
              "type": "documentation"
            }
          ],
          "subtopics": [
            {
              "title": "Efficient Arrays",
              "description": "NumPy arrays store elements of a single type in contiguous memory, allowing operations to be executed in fast C code. This makes NumPy much faster than Python lists for numerical tasks. You create arrays with `np.array()`, `np.zeros()`, `np.ones()`, `np.arange()`, and `np.linspace()`. Use `.shape` and `.dtype` to inspect them. Vectorized operations (e.g., `arr * 2`, `np.sqrt(arr)`) apply to every element without explicit loops. This speed is why Pandas and machine learning libraries are built on NumPy. For analysts, the key takeaway is to prefer array operations and Pandas methods over row‑by‑row Python loops.",
              "whatToSearch": "numpy array vectorized fast why faster than list",
              "resources": [
                {
                  "title": "Arrays",
                  "url": "https://numpy.org/doc/stable/user/basics.creation.html",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Broadcasting & Masking",
              "description": "Broadcasting is NumPy’s powerful rule for combining arrays of different shapes. It aligns dimensions from the right and stretches any dimension of size 1 to match the other array. For example, adding a (3,1) array to a (3,4) array results in a (3,4) array because the column vector is repeated across columns. This avoids unnecessary copying and explicit loops. Boolean masking uses a boolean array of the same shape to select elements: `arr[arr > 0]` returns only the positive values. You can also assign values conditionally: `arr[arr < 0] = 0`. Mastering broadcasting and masking lets you write clean, fast code for filtering and transforming numerical data.",
              "whatToSearch": "numpy broadcasting masking boolean index",
              "resources": []
            }
          ]
        }
      ]
    },
    // =========================================================================
    // PHASE 2: VISUALIZATION & BI (Weeks 6-9)
    // =========================================================================
    {
      "section": 6,
      "title": "Data Visualization",
      "description": "Data visualization is the art and science of turning numbers into clear, meaningful pictures. A well‑designed chart can reveal patterns, highlight outliers, and tell a story that numbers alone cannot. This section teaches you how to choose the right chart for your data, apply design principles to reduce clutter, and use color effectively. You will then learn to create visualizations in Python using Matplotlib, Seaborn, and Plotly. You will also explore geospatial analysis with Folium to put data on maps, and finally, you will build interactive dashboards that allow users to filter and explore data on their own. By the end, you will be able to communicate insights visually and build tools that stakeholders can use directly.",
      "topics": [
        {
          "title": "Visualization Principles",
          "description": "Good visualizations make patterns obvious and support a clear story. Choosing the right chart type depends on what you are comparing. Design choices like color, hierarchy, and labels guide attention and reduce mental effort. This topic covers how to match chart types to data relationships, use pre‑attentive attributes to highlight key points, choose accessible color palettes, remove clutter, and structure reports for stakeholders. By the end, you will be able to create charts that are both accurate and easy to understand.",
          "whatToSearch": "data visualization principles choose right chart storytelling",
          "preparationIntro": {
            "intro": "Good visualizations make patterns obvious and support a clear story. Choosing the right chart type (bar, line, scatter, etc.) depends on what you are comparing; design choices (color, hierarchy, labels) guide attention and reduce cognitive load. Resources like Storytelling with Data and the Data Viz Catalogue teach these principles.",
            "points": [
              "Match chart type to the relationship: categories vs values → bar; time series → line; correlation → scatter; part of whole → bar or treemap (avoid pie when possible).",
              "Use pre-attentive attributes (color, size, position) to highlight what matters; avoid clutter.",
              "Lead the viewer with a clear title, legend, and one main takeaway."
            ]
          },
          "preparationSteps": [
            {
              "title": "Explore the Data Viz Catalogue and pick the right chart for three scenarios",
              "description": "Visit the Data Viz Catalogue website. Browse the chart types and read when to use each. Then write down three business scenarios: (1) compare sales across five product categories, (2) show monthly revenue trend over a year, (3) examine the relationship between advertising spend and website visits. For each scenario, identify the best chart type (bar, line, scatter) and explain why. Also note when you would avoid a pie chart. This exercise builds the habit of matching the chart to the question, which is the first step in effective visualization.",
              "whatToSearch": "when to use bar chart line chart scatter chart",
              "resources": [
                {
                  "title": "Chart Guide",
                  "url": "https://datavizcatalogue.com/",
                  "type": "article"
                }
              ]
            },
            {
              "title": "Read about data storytelling and practice highlighting a single insight",
              "description": "Read the first few chapters of 'Storytelling with Data' (or a summary) and the Datawrapper color guide. Then take a simple dataset (e.g., monthly sales). Create a bar chart with a neutral color for all bars except one—highlight the bar for the best month in a bright color. Add a clear title and a brief annotation explaining the highlight. Share the chart with a colleague or friend and ask what they notice first. This step teaches you to use pre‑attentive attributes to direct attention, a key skill for impactful presentations.",
              "whatToSearch": "data storytelling color pre-attentive attributes",
              "resources": [
                {
                  "title": "Storytelling with Data",
                  "url": "https://www.storytellingwithdata.com/",
                  "type": "course"
                },
                {
                  "title": "Color Theory",
                  "url": "https://blog.datawrapper.de/colorguide/",
                  "type": "article"
                }
              ]
            },
            {
              "title": "Choose accessible color palettes and test for colorblindness",
              "description": "Using a tool like ColorBrewer or the Datawrapper color guide, select a sequential palette for a numeric measure (e.g., population density) and a categorical palette for a dimension (e.g., product category). Then use a colorblindness simulator (e.g., Coblis) to check if your colors are distinguishable. Modify the palette if needed. Finally, create a small chart in Excel or Python and label it clearly so that even if colors are not distinguishable, the information is still conveyed (e.g., using patterns or direct labels). This step ensures your visualizations are accessible to all viewers.",
              "whatToSearch": "data viz color accessibility colorblind palette",
              "resources": []
            },
            {
              "title": "Remove clutter from a default chart and redesign it",
              "description": "Create a default chart in Excel or Python (e.g., a bar chart with default gridlines, axis labels, and legend). Identify at least three elements that do not add value: unnecessary gridlines, redundant data labels, a legend that can be replaced by direct labeling, or a distracting 3D effect. Remove or tone down those elements. Then, add a clear title, label the axes, and use a consistent color scheme. Compare the before and after versions. This exercise trains you to apply the 'less is more' principle, making your charts cleaner and easier to read.",
              "whatToSearch": "chart junk reduce clutter data visualization",
              "resources": []
            },
            {
              "title": "Write a one‑page data report with executive summary and recommendations",
              "description": "Take a dataset and analysis you have already done. Write a one‑page report with four sections: (1) Executive Summary – two or three key takeaways in plain English, (2) Methodology – briefly describe what data you used and how you cleaned it, (3) Findings – include one or two simple charts with captions, (4) Recommendations – what actions the business should take. Use headings, short paragraphs, and bullet points for clarity. This step practices the often‑overlooked skill of communicating results in a way that non‑technical stakeholders can act upon.",
              "whatToSearch": "data report structure presenting to stakeholders executive summary",
              "resources": []
            }
          ],
          "resources": [
            {
              "title": "Storytelling with Data",
              "url": "https://www.storytellingwithdata.com/",
              "type": "course"
            }
          ],
          "subtopics": [
            {
              "title": "Choosing the Right Chart",
              "description": "The chart type you choose should match the relationship you want to show. Bar charts are best for comparing categories or discrete values; horizontal bars work well when category names are long. Line charts show trends over a continuous axis, most often time. Scatter plots reveal the relationship between two numeric variables and can show correlation or clusters. For parts of a whole, use a bar chart or treemap; avoid pie charts with more than two or three slices because people struggle to compare angles. Heatmaps show values across two dimensions, like time and category. The Data Viz Catalogue is an excellent reference. Start with bar, line, and scatter, and add others as you gain experience.",
              "whatToSearch": "when to use bar line scatter pie chart data viz",
              "resources": [
                {
                  "title": "Chart Guide",
                  "url": "https://datavizcatalogue.com/",
                  "type": "article"
                }
              ]
            },
            {
              "title": "Data Storytelling",
              "description": "Data storytelling means designing visuals so that the viewer immediately understands the main message without extra explanation. You can use pre‑attentive attributes—color, size, position, orientation—to highlight the most important element, such as making one bar stand out with a bright color. Reduce clutter by removing redundant gridlines, legends, or labels. Build a narrative around your data: start with the question or business problem, show the evidence with clear charts, and end with an actionable recommendation. Resources like Cole Nussbaumer Knaflic's 'Storytelling with Data' and the Datawrapper blog teach these principles in depth. Mastering storytelling turns your analysis from a collection of numbers into a persuasive argument.",
              "whatToSearch": "data storytelling pre-attentive color design",
              "resources": [
                {
                  "title": "Color Theory",
                  "url": "https://blog.datawrapper.de/colorguide/",
                  "type": "article"
                }
              ]
            },
            {
              "title": "Color & Accessibility",
              "description": "Color should convey meaning and be accessible to all viewers, including those with color vision deficiencies. Use a limited palette; avoid relying on color alone—add labels, patterns, or position to convey information. Check contrast for text and key elements using tools like WebAIM. Choose sequential palettes (light to dark) for ordered data, diverging palettes (two contrasting colors) for values above and below a midpoint, and categorical palettes for distinct groups. Tools like ColorBrewer and Datawrapper’s color guide offer colorblind‑friendly options. Always document color meaning in legends or captions. Accessible visualizations are more effective and reach a wider audience.",
              "whatToSearch": "data viz color accessibility colorblind palette",
              "resources": []
            },
            {
              "title": "Reducing Clutter & Chart Junk",
              "description": "Chart junk refers to any element in a chart that does not add information. Examples include excessive gridlines, 3D effects, decorative fonts, redundant data labels, and unnecessary background colors. These elements distract the viewer and make the data harder to read. To reduce clutter, remove or tone down non‑essential elements. Use thin, light gridlines if you need them at all. Label axes directly instead of using a legend when possible. Keep the title concise and informative. Use white space to separate groups. The principle 'less is more' applies strongly to data visualization. A clean, simple chart is almost always more effective than a busy one.",
              "whatToSearch": "chart junk reduce clutter data visualization",
              "resources": []
            },
            {
              "title": "Presenting to Stakeholders & Report Writing",
              "description": "Presenting insights is as important as the analysis itself. A good data report has a clear structure: an executive summary with two or three key takeaways, a brief methodology (what data you used and how you cleaned it), findings (charts and numbers with captions), and actionable recommendations. Tailor your language to the audience: executives want high‑level trends and 'so what?'; technical audiences may want methodology details and caveats. Use clear headings, one main point per slide or section, and end with a call to action. Practice presenting your charts out loud. Good communication turns your analysis into decisions.",
              "whatToSearch": "data report structure presenting to stakeholders executive summary",
              "resources": []
            }
          ]
        },
        {
          "title": "Python for Visualization",
          "description": "Python offers several libraries for creating visualizations. Matplotlib gives you low‑level control over every element. Seaborn, built on Matplotlib, provides high‑level functions for statistical plots with less code. Plotly creates interactive charts that users can zoom, hover, and pan. This topic covers the basics of each library: creating a simple plot, customizing labels and legends, and using themes. You will learn to make bar charts, line charts, scatter plots, and heatmaps. By the end, you will be able to produce both static publication‑ready figures and interactive web charts directly from your data.",
          "whatToSearch": "python matplotlib seaborn plotly data visualization",
          "prerequisites": [
            {
              "title": "Python",
              "roadmapSlug": "python"
            }
          ],
          "preparationIntro": {
            "intro": "Python offers Matplotlib for low-level control, Seaborn for statistical plots with less code, and Plotly for interactive web charts. Analysts use Seaborn for quick exploration and reports; Plotly for dashboards and drill-down. Matplotlib underlies both and is useful when you need custom layouts.",
            "points": [
              "Matplotlib: base library; use for custom figures and when Seaborn/Plotly do not have a built-in.",
              "Seaborn: built on Matplotlib; great for distributions, correlations, and categorical comparisons.",
              "Plotly: interactive (zoom, hover); good for dashboards and sharing."
            ]
          },
          "preparationSteps": [
            {
              "title": "Create a bar plot and a line plot with Seaborn",
              "description": "Load a sample dataset like 'tips' or 'flights' using `sns.load_dataset()`. Use `sns.barplot()` to show average tip by day. Customize the title, x‑label, and y‑label. Then create a line plot with `sns.lineplot()` showing monthly passenger counts over time. Adjust the figure size with `plt.figure(figsize=(10,6))`. Add a legend and save the figure with `plt.savefig('my_plot.png')`. This step introduces you to Seaborn’s high‑level API, which is ideal for quick exploratory visualizations.",
              "whatToSearch": "seaborn barplot lineplot heatmap python",
              "resources": [
                {
                  "title": "Seaborn",
                  "url": "https://seaborn.pydata.org/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Build an interactive Plotly chart and embed it in a Jupyter notebook",
              "description": "Use `plotly.express` to load a dataset (e.g., `px.data.gapminder()`). Create a scatter plot with `px.scatter()` showing life expectancy vs GDP per capita, with color representing continent and size representing population. Run the cell in Jupyter; notice that you can hover for details and zoom. Then create a line chart with `px.line()` showing GDP over time for a few countries. Export one chart to an HTML file using `fig.write_html('chart.html')`. This step teaches you to create interactive charts that you can share with stakeholders who do not have Python.",
              "whatToSearch": "plotly express python interactive chart",
              "resources": [
                {
                  "title": "Plotly",
                  "url": "https://plotly.com/python/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Customize a Matplotlib plot with labels, legend, and annotation",
              "description": "Create a simple line plot with `plt.plot(x, y)`. Add a title with `plt.title()`, x‑label and y‑label with `plt.xlabel()` and `plt.ylabel()`. Add a legend using `plt.legend()`. Then annotate a specific point with `plt.annotate()`, for example, label the peak of the line. Change the line style to dashed and the color to red. Save the figure at 300 dpi using `plt.savefig('custom_plot.png', dpi=300)`. This step gives you the fine‑grained control needed for publication‑ready figures.",
              "whatToSearch": "matplotlib python pyplot figure axes basics",
              "resources": []
            },
            {
              "title": "Create a correlation heatmap using Seaborn",
              "description": "Load a dataset with several numeric columns (e.g., the Iris dataset). Compute the correlation matrix with `df.corr()`. Use `sns.heatmap(corr, annot=True, cmap='coolwarm')` to create a heatmap. Add a title and adjust the figure size. Observe which variables are strongly correlated. This type of plot is very common in exploratory data analysis to spot relationships quickly.",
              "whatToSearch": "seaborn heatmap correlation python",
              "resources": []
            }
          ],
          "resources": [
            {
              "title": "Matplotlib",
              "url": "https://matplotlib.org/",
              "type": "documentation"
            }
          ],
          "subtopics": [
            {
              "title": "Matplotlib Basics",
              "description": "Matplotlib is the foundation of Python plotting. You typically use `pyplot` (imported as `plt`). The simplest way is the stateful interface: `plt.plot(x, y)`, `plt.bar(categories, values)`, then `plt.show()`. For more control, create figures and axes explicitly with `fig, ax = plt.subplots()`. You can then use `ax.plot()` etc. This is useful for multi‑panel plots. Customize with `ax.set_title()`, `ax.set_xlabel()`, and `ax.legend()`. Matplotlib is verbose but gives you total control. Seaborn and Plotly build on it; use Matplotlib directly when you need custom layouts, annotations, or publication‑quality tweaks.",
              "whatToSearch": "matplotlib python pyplot figure axes basics",
              "resources": []
            },
            {
              "title": "Seaborn",
              "description": "Seaborn is a Python library built on Matplotlib that provides high‑level functions for statistical graphics. It reduces the amount of code needed for common plots. For example, `sns.barplot(data=df, x='day', y='tip')` automatically computes means and confidence intervals. `sns.histplot()` and `sns.kdeplot()` show distributions. `sns.heatmap()` displays correlation matrices. Seaborn also handles grouping with the `hue` parameter, making it easy to color by a categorical variable. It integrates seamlessly with Pandas DataFrames. Use Seaborn for exploratory analysis and for creating publication‑ready figures when you do not need heavy customization.",
              "whatToSearch": "seaborn python statistical visualization tutorial",
              "resources": [
                {
                  "title": "Seaborn",
                  "url": "https://seaborn.pydata.org/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Plotly",
              "description": "Plotly (specifically Plotly Express) creates interactive charts that allow users to zoom, pan, hover for values, and toggle traces. This is ideal for dashboards and for sharing with stakeholders who want to explore data on their own. You create a chart with `px.line()`, `px.bar()`, `px.scatter()`, etc., passing a DataFrame and column names. The resulting figure can be displayed in Jupyter, saved as an HTML file, or embedded in a web app. Plotly also has a lower‑level `graph_objects` API for more control. For analysts, Plotly fills the gap between static reports and full BI tools, giving you interactivity with minimal code.",
              "whatToSearch": "plotly python interactive chart dashboard",
              "resources": [
                {
                  "title": "Plotly",
                  "url": "https://plotly.com/python/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Customizing Plots (Labels, Legends, Themes)",
              "description": "A professional chart needs clear titles, axis labels, and legends. In Matplotlib and Seaborn, you set these with `set_title()`, `set_xlabel()`, `set_ylabel()`, and `legend()`. Use `plt.rcParams` or `sns.set_theme()` to change default styles (e.g., 'whitegrid', 'dark'). Adjust figure size with `plt.figure(figsize=(10,6))` or the `figsize` parameter. For annotations, use `plt.annotate()` to point out interesting features. Save figures with `plt.savefig('name.png', dpi=300, bbox_inches='tight')` to ensure they are not cut off. Small customizations make your charts look professional and help your audience focus on the data, not on distracting formatting.",
              "whatToSearch": "matplotlib seaborn customize labels legend theme",
              "resources": []
            }
          ]
        },
        {
          "title": "Geospatial Analysis",
          "description": "Geospatial analysis visualizes data on maps, revealing patterns tied to location. You can create choropleth maps that color regions (countries, states) by a metric, or point maps that show markers at specific latitude and longitude coordinates. This topic introduces Folium, a Python library that builds interactive maps based on Leaflet. You will learn to add markers, create choropleth maps with GeoJSON boundaries, and embed these maps in reports or dashboards. By the end, you will be able to present geographic insights like regional sales or store locations interactively.",
          "whatToSearch": "geospatial map python folium choropleth interactive",
          "prerequisites": [
            {
              "title": "Python",
              "roadmapSlug": "python"
            }
          ],
          "preparationIntro": {
            "intro": "Geospatial analysis uses location (lat/lon or region IDs) to visualize and analyze data. Choropleth maps color regions (countries, states) by a metric; point maps show markers at coordinates. Folium (Leaflet-based) and similar libraries let you build interactive maps in Python for reports and dashboards.",
            "points": [
              "Choropleth: you need a geo boundary file (e.g. GeoJSON) and a value per region; color by value.",
              "Point maps: plot markers or circles at lat/lon; use for stores, events, or sampled locations.",
              "Folium: creates interactive HTML maps; good for embedding in reports or Streamlit."
            ]
          },
          "preparationSteps": [
            {
              "title": "Build a simple Folium map with markers for store locations",
              "description": "Install Folium (`pip install folium`). Create a map centered on a city of your choice using `folium.Map(location=[latitude, longitude], zoom_start=10)`. Add several markers using `folium.Marker()` with popup text. For example, plot store locations or sample points. Save the map to an HTML file with `map.save('my_map.html')` and open it in your browser. Experiment with different tile styles (e.g., 'Stamen Toner', 'CartoDB positron') by passing the `tiles` parameter. This step gives you a working interactive map in minutes, which you can embed in reports or dashboards.",
              "whatToSearch": "folium python map markers example",
              "resources": [
                {
                  "title": "Folium",
                  "url": "https://python-visualization.github.io/folium/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Create a choropleth map with GeoJSON data",
              "description": "Find a GeoJSON file for a region (e.g., US states, European countries). Prepare a CSV with region identifiers (e.g., state codes) and a numeric value (e.g., population). Use Folium's `Choropleth` class: pass the GeoJSON path, the CSV data, the column linking the two, and a color scale. Customize the colormap (e.g., `LinearColormap`). Save the map and verify that regions are colored according to the values. This step allows you to show geographic distributions such as sales by state or unemployment by county, making regional patterns immediately visible.",
              "whatToSearch": "choropleth map geojson python folium",
              "resources": []
            }
          ],
          "resources": [
            {
              "title": "Folium",
              "url": "https://python-visualization.github.io/folium/",
              "type": "documentation"
            }
          ],
          "subtopics": [
            {
              "title": "Choropleth Maps",
              "description": "Choropleth maps color geographic regions (countries, states, counties) according to a data value, such as population density or sales. To create one, you need two things: a boundary file (GeoJSON or shapefile) that defines the shapes of the regions, and a table that maps each region to a numeric value. The library (Folium, Plotly, or a BI tool) joins these and applies a color scale. Use a sequential palette for metrics that go from low to high, and a diverging palette when you want to highlight above/below a midpoint (e.g., growth rate). Choropleths are great for regional comparisons, but be careful with raw counts: normalizing by area or population avoids misleading impressions.",
              "whatToSearch": "choropleth map geojson color by value",
              "resources": []
            },
            {
              "title": "Interactive Maps",
              "description": "Interactive maps let users zoom, pan, and click on markers or regions to see more details. In Python, Folium (built on the Leaflet JavaScript library) makes it easy to create such maps. You can add markers with popups, circle markers with sizes proportional to a value, and choropleth layers. Interactive maps are ideal for dashboards and reports where the audience may want to explore specific locations. However, performance can degrade with thousands of markers; in that case, consider clustering or aggregation. Folium maps export to HTML and can be embedded in Streamlit or served as standalone files. They are a powerful way to present location‑based insights without requiring users to have GIS software.",
              "whatToSearch": "folium leaflet interactive map python zoom",
              "resources": []
            }
          ]
        },
        {
          "title": "Advanced Dashboards",
          "description": "Dashboards combine multiple charts and controls into a single view. Good dashboards are interactive, allowing users to filter data, drill down into details, and see consistent views across all charts. This topic covers cross‑filtering (where one filter updates all visuals), drill‑through (clicking a chart opens a detailed view), and layout principles (placing the most important KPIs where the eye lands first). You will learn to design dashboards that are both useful and easy to navigate. By the end, you will be able to build dashboards in Streamlit, Tableau, or Power BI that answer business questions at a glance.",
          "whatToSearch": "dashboard design interactive filters layout ux",
          "preparationIntro": {
            "intro": "Effective dashboards combine the right metrics, clear layout, and useful interactivity. Filters (date, segment, region) should apply across charts; drill-throughs let users go from summary to detail. Layout should put the most important KPIs first and avoid clutter.",
            "points": [
              "Cross-filtering: one filter (e.g. region) updates all charts so the dashboard stays consistent.",
              "Drill-through: click a bar or row to see underlying detail or a related view.",
              "Layout: put primary KPIs at top/left; group related charts; use white space."
            ]
          },
          "preparationSteps": [
            {
              "title": "Design a one‑page dashboard layout on paper",
              "description": "Sketch a dashboard for a business scenario (e.g., sales performance). Decide on 2–4 key performance indicators (KPIs) to show at the top, such as total revenue, number of orders, and average order value. Below, plan 2–3 charts: a line chart for revenue over time, a bar chart for sales by product category, and a map for sales by region (if applicable). Add filters for date range and region. Draw where each element will go, and label each chart with what it shows. This planning step forces you to think about the story you want to tell before you start building.",
              "whatToSearch": "dashboard layout design kpi placement",
              "resources": []
            },
            {
              "title": "Build a dashboard with at least one interactive filter in Streamlit",
              "description": "Using Streamlit (or Tableau if you prefer), load a dataset. Add a selectbox for a categorical dimension (e.g., region) and a date input for a date range. Use these selections to filter the data for all charts. Create at least two charts: a bar chart for sales by product and a line chart for sales over time. Ensure that when the filter changes, both charts update. Also add a checkbox to show the raw data table. Test that the dashboard remains readable and that the charts are properly labeled. This step gives you a working interactive dashboard that you can share with stakeholders.",
              "whatToSearch": "dashboard cross-filter streamlit tableau",
              "resources": []
            }
          ],
          "resources": [],
          "subtopics": [
            {
              "title": "Interactive Filters",
              "description": "Interactive filters allow dashboard users to slice the data by dimensions (region, product, customer segment) or time (date range). Cross‑filtering means that a selection in one filter updates every chart on the dashboard, so the user sees a consistent subset of data across all visuals. Drill‑through goes a step further: clicking on a bar or a row opens a detailed view or a separate page filtered to that segment. In Streamlit, you implement filters with `st.selectbox`, `st.multiselect`, and `st.date_input`, and then use the selected values to filter your DataFrame. In Tableau or Power BI, you add filters at the sheet or dashboard level. Good filters reduce the need for many separate reports and empower users to explore data on their own.",
              "whatToSearch": "dashboard cross-filter drill-through interactive",
              "resources": []
            },
            {
              "title": "Dashboard Layout",
              "description": "Dashboard layout follows visual hierarchy: the most important information should be where the eye naturally lands first, typically the top left. Place key performance indicators (KPIs) as large numbers or simple cards at the top. Group related charts together (e.g., all acquisition metrics in one row, all retention metrics in another). Use consistent spacing and alignment; avoid cramming too many charts into one view. Choose chart types that match the data: time series for trends, bar charts for comparisons, and big numbers for KPIs. Consider mobile or small screens if the dashboard will be viewed there. Iterate with user feedback: what do people look at first? What confuses them? Good layout makes a dashboard self‑explanatory.",
              "whatToSearch": "dashboard layout hierarchy kpi design",
              "resources": []
            }
          ]
        }
      ]
    },
    {
      "section": 7,
      "title": "Business Intelligence Tools",
      "description": "Business Intelligence (BI) tools help you turn raw data into interactive dashboards and reports that business users can explore on their own. This section covers two of the most popular platforms: Microsoft Power BI and Tableau. You will learn how to connect to data sources, model relationships (star schemas), write calculations (DAX for Power BI, LOD expressions for Tableau), and build reports with filters and drill‑downs. By the end of this section, you will be able to choose a BI tool, build a professional dashboard, and share it with stakeholders. Pick the tool that matches your organization's stack or your career goals.",
      "choiceTitle": "Pick any one BI tool",
      "topics": [
        {
          "title": "Power BI",
          "description": "Power BI is Microsoft's business intelligence platform that integrates seamlessly with Excel, Azure, and the Microsoft ecosystem. You can connect to dozens of data sources, model relationships using a star schema, write measures with the DAX formula language, and build interactive reports and dashboards. Power BI also supports scheduled refresh, row‑level security, and publishing to the Power BI service for sharing. This topic covers DAX basics, star schema modeling, report design with slicers and drill‑throughs, and managing data sources and refresh schedules. By the end, you will be able to create a complete Power BI report from scratch.",
          "whatToSearch": "power bi dax measures star schema relationship",
          "prerequisites": [
            {
              "title": "Power BI",
              "roadmapSlug": "powerbi"
            }
          ],
          "preparationIntro": {
            "intro": "Power BI is Microsoft's BI platform: connect to data, model it with relationships and DAX measures, and build reports and dashboards. DAX (Data Analysis Expressions) is the formula language for measures and calculated columns; star schema design keeps models fast and clear.",
            "points": [
              "DAX: measures (aggregations that respect filters) and calculated columns; learn SUM, CALCULATE, FILTER.",
              "Star schema: fact table(s) with metrics, dimension tables (date, product, customer); one-to-many relationships.",
              "Use the Power BI learning path and DAX.guide for reference."
            ]
          },
          "preparationSteps": [
            {
              "title": "Complete the Power BI learning path and build your first report",
              "description": "Go to the official Power BI learning path. Start with 'Get Data' to connect to a sample dataset (e.g., Excel or a SQL database). Use Power Query Editor to clean and transform the data if needed. Then, in the model view, create relationships between tables (e.g., orders and customers). Next, add a few visuals: a bar chart for sales by product, a line chart for sales over time, and a card for total revenue. Add slicers for date range and product category. Finally, publish the report to the Power BI service and share it with a colleague. This step gives you a complete end‑to‑end workflow: from data to dashboard to sharing.",
              "whatToSearch": "power bi learning path get data model report",
              "resources": [
                {
                  "title": "Power BI",
                  "url": "https://powerbi.microsoft.com/en-us/learning/",
                  "type": "course"
                }
              ]
            },
            {
              "title": "Write DAX measures using SUM and CALCULATE",
              "description": "In a Power BI model, create a measure for total sales: `Total Sales = SUM(Sales[Amount])`. Then create a measure for sales in the current year using CALCULATE: `Sales Current Year = CALCULATE([Total Sales], YEAR(Sales[Date]) = YEAR(TODAY()))`. Test both measures in a table visual. Then create a measure that filters by region: `Sales West = CALCULATE([Total Sales], Sales[Region] = 'West')`. Observe how CALCULATE changes the filter context. Also try creating a calculated column, such as `Discount Amount = Sales[Amount] * 0.1`. This step teaches you the most important DAX functions, which are essential for dynamic metrics.",
              "whatToSearch": "dax calculate measure star schema",
              "resources": [
                {
                  "title": "DAX Guide",
                  "url": "https://dax.guide/",
                  "type": "documentation"
                },
                {
                  "title": "Star Schema",
                  "url": "https://learn.microsoft.com/en-us/power-bi/guidance/star-schema",
                  "type": "article"
                }
              ]
            },
            {
              "title": "Design a report with slicers and drill‑through pages",
              "description": "Using the report you built earlier, add slicers for region and date range. Ensure that all visuals on the page respond to these slicers (cross‑filtering). Then create a drill‑through page: add a table visual with product names. Right‑click on a product and select 'Drill through'. Create a separate page that shows detailed sales data for that product when clicked. Also add page‑level filters to restrict the drill‑through page to the selected product. Test the drill‑through by clicking on a product in the table. This step adds interactivity and makes your report useful for exploring data at different levels of detail.",
              "whatToSearch": "power bi report dashboard slicers drill-through",
              "resources": []
            },
            {
              "title": "Set up scheduled refresh and manage data sources",
              "description": "Publish your report to the Power BI service. In the service, go to the dataset settings. Set up a scheduled refresh (e.g., daily at 8 AM). If your data source is on‑premises, install and configure a gateway. Also, use parameters to switch between development and production databases. Finally, create a dashboard by pinning key visuals from your report. Share the dashboard with a test user and verify that the refresh runs and that the user sees the latest data. This step prepares you for production reporting, where data must stay current automatically.",
              "whatToSearch": "power bi data source refresh directquery gateway",
              "resources": []
            }
          ],
          "resources": [
            {
              "title": "Power BI",
              "url": "https://powerbi.microsoft.com/en-us/learning/",
              "type": "course"
            }
          ],
          "subtopics": [
            {
              "title": "DAX (Data Analysis Expressions)",
              "description": "DAX is the formula language used in Power BI, Analysis Services, and Power Pivot. It is designed for creating measures (aggregations that automatically respect report filters) and calculated columns. A simple measure is `Total Sales = SUM(Sales[Amount])`. The real power comes from `CALCULATE`, which changes the filter context. For example, `Sales LY = CALCULATE([Total Sales], SAMEPERIODLASTYEAR(Date[Date]))` gives last year's sales. DAX also includes time intelligence functions like `TOTALYTD` and `DATESBETWEEN`. DAX has a steeper learning curve than Excel formulas, but mastering it allows you to build dynamic, responsive metrics that adjust to user selections. Start with `SUM`, `AVERAGE`, `CALCULATE`, and `FILTER`; then learn time intelligence.",
              "whatToSearch": "dax power bi calculate measure context",
              "resources": [
                {
                  "title": "DAX Guide",
                  "url": "https://dax.guide/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Relationship Modeling",
              "description": "A well‑structured Power BI model is typically a star schema. This consists of a central fact table that contains numeric measures (e.g., sales amount, quantity) and foreign keys to dimension tables. Dimension tables (Date, Product, Customer, Region) contain descriptive attributes and are linked to the fact table via one‑to‑many relationships. The filter direction flows from dimension to fact, meaning that when you filter by product category, the sales fact table is automatically filtered. Avoid many‑to‑many relationships and circular dependencies. Use a separate date dimension for time intelligence. A clean star schema makes DAX simpler, improves query performance, and ensures that filters work as expected.",
              "whatToSearch": "power bi star schema fact dimension relationship",
              "resources": [
                {
                  "title": "Star Schema",
                  "url": "https://learn.microsoft.com/en-us/power-bi/guidance/star-schema",
                  "type": "article"
                }
              ]
            },
            {
              "title": "Reports & Dashboards",
              "description": "Power BI reports are collections of visuals on one or more pages. You can add slicers, filters (visual, page, or report level), and drill‑through actions. Reports are interactive: users can click on bars to cross‑filter other visuals. Dashboards (in the Power BI service) are single‑page canvases that display pinned tiles from reports. They are designed for at‑a‑glance monitoring. For effective design, put key metrics as card visuals at the top, use consistent themes, and limit the number of visuals per page to avoid clutter. Publish reports to the service for sharing and set up subscriptions to email reports on a schedule.",
              "whatToSearch": "power bi report dashboard slicers drill-through",
              "resources": []
            },
            {
              "title": "Data Sources & Refresh",
              "description": "Power BI can connect to hundreds of data sources: Excel, SQL Server, SharePoint, Azure SQL, Salesforce, and many more. You can use Import mode, which loads data into Power BI's in‑memory engine for fast performance; this requires scheduled refresh. Or you can use DirectQuery, which queries the source live (always current, but slower). For on‑premises data, you need a gateway to allow Power BI service to access it. You can also use parameters to switch between different databases (e.g., dev vs prod). Set up scheduled refresh in the Power BI service to keep your reports up to date. Understanding these options is essential for production deployments.",
              "whatToSearch": "power bi data source refresh directquery gateway",
              "resources": []
            }
          ]
        },
        {
          "title": "Tableau",
          "description": "Tableau is a leading business intelligence tool known for its powerful visual analytics and drag‑and‑drop interface. You can connect to various data sources, create calculated fields, and build interactive dashboards without writing code. Tableau's unique feature is Level of Detail (LOD) expressions, which allow you to compute values at a different granularity than the view. This topic covers LOD expressions (FIXED, INCLUDE, EXCLUDE), calculated fields, report design with filters and actions, and data connection options (live vs extract). By the end, you will be able to build a professional Tableau dashboard and share it with stakeholders.",
          "whatToSearch": "tableau lod calculated field dashboard",
          "preparationIntro": {
            "intro": "Tableau is a leading BI tool for visual analytics: drag-and-drop to build charts, dashboards, and stories. LOD (Level of Detail) expressions let you compute at a different grain than the view (e.g. overall average per customer while showing monthly bars). Calculated fields add custom logic and segments.",
            "points": [
              "LOD: FIXED, INCLUDE, EXCLUDE control the level at which a calculation is done.",
              "Calculated fields: formulas (similar to Excel) for new columns and measures; use for segments and logic.",
              "Complete Tableau training and build a dashboard with filters and at least one LOD or calculated field."
            ]
          },
          "preparationSteps": [
            {
              "title": "Complete Tableau training and build your first dashboard",
              "description": "Follow the official Tableau training for beginners (available on Tableau's website). Download the Superstore sample dataset. Connect to it, then create a worksheet with a bar chart showing sales by category. Add a second worksheet with a line chart showing sales by month. Create a third worksheet with a map showing sales by state. Then assemble these three worksheets into a dashboard. Add a filter (e.g., region) that applies to all three charts. Publish the dashboard to Tableau Public or Tableau Server. This step gives you a working dashboard and familiarizes you with the Tableau interface.",
              "whatToSearch": "tableau training connect data build dashboard",
              "resources": [
                {
                  "title": "Tableau",
                  "url": "https://www.tableau.com/learn/training/20224",
                  "type": "course"
                }
              ]
            },
            {
              "title": "Write a calculated field and use a LOD expression",
              "description": "In Tableau, create a calculated field to segment customers: `IF [Sales] > 1000 THEN 'High' ELSE 'Low' END`. Add it to a view. Then create an LOD expression: `{FIXED [Customer Name] : SUM([Sales])}` gives total sales per customer. Use this LOD in a view that is at the month level to see each customer's total sales across all months. Also try `{EXCLUDE [Month] : SUM([Sales])}` to remove the month from the level of detail. Compare the results with a regular SUM. This step teaches you the unique power of LODs, which are often needed for ratios, averages per group, and comparisons.",
              "whatToSearch": "tableau lod fixed include exclude",
              "resources": [
                {
                  "title": "Calculations",
                  "url": "https://help.tableau.com/current/pro/desktop/en-us/calculations_calculatedfields_create.htm",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Design a dashboard with filter actions and drill‑down",
              "description": "Using the Superstore dashboard you built, add a filter action: when a user clicks on a bar in the category chart, the line chart and map should filter to that category. Also add a drill‑down: create a hierarchy of Region -> State -> City. Allow users to click on a region to see state‑level data. Also add a parameter to switch between sales and profit metrics. Test the interactivity. This step shows how Tableau's actions make dashboards truly interactive, allowing users to explore data at their own pace.",
              "whatToSearch": "tableau dashboard report filters publish",
              "resources": []
            },
            {
              "title": "Compare live connection vs extract and schedule refresh",
              "description": "Connect Tableau to a database (or a large CSV). Keep the connection as 'Live' and observe performance when applying filters. Then create an extract (Data → Extract Data). Save the extract as a `.hyper` file. Compare the speed. Schedule the extract to refresh daily in Tableau Server or Tableau Cloud. Also experiment with hiding unused columns to reduce extract size. This step helps you decide when to use live connections (for real‑time data) vs extracts (for performance).",
              "whatToSearch": "tableau live connection extract performance",
              "resources": []
            }
          ],
          "resources": [
            {
              "title": "Tableau",
              "url": "https://www.tableau.com/learn/training/20224",
              "type": "course"
            }
          ],
          "subtopics": [
            {
              "title": "Level of Detail (LOD) Expressions",
              "description": "LOD expressions in Tableau allow you to compute values at a different level of detail than the view. The `FIXED` LOD computes using only the specified dimensions, ignoring the view's dimensions. For example, `{FIXED [Customer Name] : SUM([Sales])}` gives total sales per customer, regardless of what is on the view (e.g., month or product). `INCLUDE` adds dimensions to the view's level, and `EXCLUDE` removes dimensions. LODs are essential for calculating ratios (e.g., sales per customer average in a monthly view), comparing a segment to the whole, and creating custom aggregations. They can be tricky to learn, so test on small datasets and inspect the results carefully.",
              "whatToSearch": "tableau lod fixed include exclude level of detail",
              "resources": []
            },
            {
              "title": "Calculated Fields",
              "description": "Calculated fields in Tableau are formulas that create new dimensions or measures. The syntax is similar to Excel: you can use arithmetic (`+`, `-`, `*`, `/`), logical functions (`IF`, `ELSEIF`, `ELSE`, `CASE`), and many built‑in functions (e.g., `SUM`, `AVG`, `DATEDIFF`). Calculated fields are evaluated either row‑by‑row or aggregated, depending on the context. For example, `[Profit] / [Sales]` is a row‑level calculation, while `SUM([Profit]) / SUM([Sales])` is an aggregate. Use calculated fields to create segments, normalize values, or compute custom metrics not available in the raw data. Table calculations (like percent of total, running sum) are a related concept that compute within the visual layout.",
              "whatToSearch": "tableau calculated field formula dimension measure",
              "resources": [
                {
                  "title": "Calculations",
                  "url": "https://help.tableau.com/current/pro/desktop/en-us/calculations_calculatedfields_create.htm",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Reports & Dashboards in Tableau",
              "description": "Tableau reports are called worksheets. You assemble them into dashboards by dragging sheets onto a canvas. You can add filters (quick filters, filter actions), parameters, and legends. Dashboards can have interactive actions: highlight, filter, or URL. You can also create story points to guide the viewer through a narrative. For dashboard design, use a clear layout, place key metrics at the top, and use consistent colors. Publish dashboards to Tableau Server or Tableau Cloud for sharing. You can also embed them in web pages. A well‑designed dashboard should answer the main business questions at a glance and allow users to explore deeper with clicks.",
              "whatToSearch": "tableau dashboard report filters publish",
              "resources": []
            },
            {
              "title": "Data Connection & Extracts",
              "description": "Tableau can connect to databases, spreadsheets, cloud services, and big data sources. You have two primary connection modes: Live and Extract. Live mode sends queries directly to the source on every interaction; it always shows the latest data but can be slower, especially for large datasets. Extract mode creates a local snapshot (`.hyper` file) that is stored in memory for fast performance; you can schedule refreshes (e.g., daily) to keep the extract up to date. Extracts also support aggregation and filtering to reduce size. Choose extracts for dashboards where speed is critical and data does not change minute‑by‑minute; choose live when real‑time freshness is required.",
              "whatToSearch": "tableau live connection extract performance",
              "resources": []
            }
          ]
        }
      ]
    },
    {
      "section": 8,
      "title": "ETL & Data Cleaning",
      "description": "ETL (Extract, Transform, Load) is the process of moving data from source systems into a form that is ready for analysis. This section covers the full ETL workflow: extracting data from databases, APIs, or files; transforming it by cleaning, joining, and aggregating; and loading it into a data warehouse or BI tool. You will also learn about modern ELT (extract, load, then transform), data quality profiling, handling missing values and outliers, regular expressions for text cleaning, and data validation with schemas and constraints. By the end, you will be able to build reliable data pipelines and ensure that the data you analyze is accurate and trustworthy.",
      "topics": [
        {
          "title": "The ETL Workflow",
          "description": "ETL stands for Extract, Transform, Load. It is the process of pulling data from source systems (databases, APIs, flat files), cleaning and reshaping it, and then loading it into a data warehouse or analytical database. Modern data stacks often use ELT, where raw data is loaded first and transformations happen inside the warehouse. Understanding both approaches helps you design pipelines that are reliable, scalable, and maintainable. This topic covers the three phases in detail, including incremental extraction, idempotent transformations, and load strategies like upsert. By the end, you will be able to sketch an ETL pipeline for a real‑world scenario.",
          "whatToSearch": "etl extract transform load pipeline data warehouse",
          "preparationIntro": {
            "intro": "ETL (Extract, Transform, Load) is the process of moving data from source systems into a form suitable for analysis. Extract pulls from databases, APIs, or files; Transform cleans, joins, and aggregates; Load writes to a warehouse or BI layer. Modern ELT inverts the order (load raw, then transform in the warehouse) for flexibility and scale.",
            "points": [
              "Extract: connect to sources (SQL, APIs, S3, etc.); handle incremental vs full refresh.",
              "Transform: clean, join, aggregate; ensure consistency and business logic.",
              "Load: write to warehouse or mart; consider upserts and idempotency.",
              "ETL vs ELT: understand the trade‑offs and when to use each."
            ]
          },
          "preparationSteps": [
            {
              "title": "Read about ETL and ELT and compare their use cases",
              "description": "Open the IBM article 'What is ETL?' and the Snowflake guide 'ETL vs ELT'. Read both carefully. Write a short summary (one paragraph) explaining the difference: in ETL, transformation happens before loading; in ELT, raw data is loaded first and transformed in the warehouse. List two scenarios where ETL might be preferred (e.g., sensitive data that must be anonymized before storage, or limited warehouse compute power) and two where ELT is better (e.g., cloud data warehouses with scalable compute, need to retain raw data for future transformations). This conceptual understanding will guide your pipeline design choices.",
              "whatToSearch": "etl vs elt data pipeline extract load transform",
              "resources": [
                {
                  "title": "What is ETL?",
                  "url": "https://www.ibm.com/topics/etl",
                  "type": "article"
                },
                {
                  "title": "ETL vs ELT",
                  "url": "https://www.snowflake.com/guides/etl-vs-elt/",
                  "type": "article"
                }
              ]
            },
            {
              "title": "Design an incremental extraction strategy for a source table",
              "description": "Assume you have a source table 'orders' with columns: order_id, order_date, customer_id, amount, and last_modified timestamp. You need to extract new and changed orders daily. Write a plan: how would you use the last_modified column to perform an incremental pull? What would you store as a bookmark (e.g., the maximum last_modified value from the previous run)? Also describe how you would handle deletes if the source does not soft‑delete. This step prepares you to build efficient pipelines that do not re‑extract the whole table every time, saving time and compute resources.",
              "whatToSearch": "etl extract data incremental full refresh watermark",
              "resources": []
            },
            {
              "title": "Write a transformation script that is idempotent and tested",
              "description": "Using Python or SQL, write a transformation that takes raw orders data, filters out rows where amount is negative, converts order_date to a standard date format, and adds a column for year‑month. Then ensure the transformation is idempotent: running it twice on the same input produces the same output (no duplicate rows). Write a small test using pytest or a simple assert to check that the number of output rows matches the expected count. This step teaches you to build reliable transformations that can be rerun safely.",
              "whatToSearch": "etl transform idempotent clean join aggregate",
              "resources": []
            },
            {
              "title": "Implement an upsert (merge) load strategy in SQL",
              "description": "Create a staging table and a final table in a database (or use a temporary in‑memory SQLite). Write a MERGE (or INSERT ON CONFLICT) statement that updates existing rows when the primary key matches and inserts new rows when it does not. Test by loading the same data twice; the second run should not create duplicates. Also simulate a change to an existing row and verify that it updates. This step gives you hands‑on experience with the most common load pattern for data warehouses.",
              "whatToSearch": "data load warehouse upsert append idempotent",
              "resources": []
            }
          ],
          "resources": [
            {
              "title": "What is ETL?",
              "url": "https://www.ibm.com/topics/etl",
              "type": "article"
            }
          ],
          "subtopics": [
            {
              "title": "Extract",
              "description": "Extract is the first phase of ETL, where you pull raw data from source systems. Sources can include relational databases (via SQL or change data capture), REST APIs (with pagination and rate limiting), flat files (CSV, JSON, Parquet stored on cloud storage like S3 or GCS), or SaaS applications (Salesforce, HubSpot) using connectors. Key considerations are authentication, handling incremental vs full refreshes (using a watermark column like last_modified), and dealing with schema changes (e.g., new columns added). In ELT, you may extract raw data and load it with minimal transformation, deferring cleaning to the warehouse. As an analyst, you may not build extract pipelines daily, but understanding extract options helps you request the right data and troubleshoot why a report is missing recent information.",
              "whatToSearch": "etl extract data api database incremental",
              "resources": []
            },
            {
              "title": "Transform",
              "description": "Transform is the phase where you clean, reshape, and enrich the extracted data. Common transformations include standardizing date formats, handling null values (by dropping or imputing), removing duplicates, joining multiple tables, filtering rows, and aggregating to the correct grain (e.g., daily totals instead of every transaction). You also apply business logic, such as calculating customer lifetime value or flagging high‑risk transactions. Transformations can be written in SQL (using dbt or stored procedures), Python (with Pandas), or dedicated ETL tools. Good transformations are documented, tested (e.g., row count checks, key uniqueness), and idempotent—meaning that running them twice produces the same result. Consistency and clarity in this phase prevent downstream reporting errors and make pipelines easier to debug.",
              "whatToSearch": "etl transform clean join aggregate dbt",
              "resources": []
            },
            {
              "title": "Load",
              "description": "Load is the final phase, where you write the transformed data to its destination: a data warehouse (Snowflake, BigQuery, Redshift), a data mart, or a BI‑ready layer. You must decide on a load strategy. Full replace drops and recreates the table; append adds new rows; upsert (merge) updates existing rows and inserts new ones based on a key. Upserts require an idempotent key and logic to handle changes. For append‑only tables (e.g., event logs), simple inserts work. Loading should be idempotent so that re‑running the pipeline does not create duplicates. Scheduling (using cron, Airflow, or cloud schedulers) and monitoring (alerts on failure, data freshness checks) complete the picture. As an analyst, you care about where data lands and how often it refreshes so your reports stay current.",
              "whatToSearch": "data load warehouse upsert append idempotent",
              "resources": []
            },
            {
              "title": "ETL vs ELT",
              "description": "Traditional ETL transforms data before loading it into the warehouse. This requires a separate transformation engine (e.g., Python, Spark, or an ETL tool) and often means you only keep the final transformed data, discarding raw sources. ELT (Extract, Load, Transform) loads raw data first, then transforms it inside the warehouse using SQL. ELT has become popular with cloud data warehouses (Snowflake, BigQuery, Redshift) that can scale compute and storage independently. You keep raw data, which allows you to re‑transform later if business logic changes. Choose ETL when you need to reduce data volume before loading, when source systems are complex, or when you lack warehouse compute power. Choose ELT when you have a scalable warehouse and want flexibility. Understanding both helps you design pipelines that fit your organization's stack.",
              "whatToSearch": "etl vs elt difference when to use",
              "resources": [
                {
                  "title": "ETL vs ELT",
                  "url": "https://www.snowflake.com/guides/etl-vs-elt/",
                  "type": "article"
                }
              ]
            }
          ]
        },
        {
          "title": "Data Quality & Profiling",
          "description": "Data quality and profiling help you understand the state of your data before you start analysis. Profiling means summarizing each column: counting nulls, distinct values, min, max, distribution, and duplicates. You then decide how to handle issues like missing values (drop, impute, or flag) and outliers (remove, cap, or investigate). This topic also covers data ethics and privacy: protecting personally identifiable information (PII), anonymizing data, and respecting regulations like GDPR. By the end, you will be able to assess a dataset's quality and take corrective actions.",
          "whatToSearch": "data quality profiling missing values outlier imputation",
          "preparationIntro": {
            "intro": "Data quality and profiling catch issues before they poison analysis. Profiling means summarizing columns (nulls, distinct count, min/max, distribution) to spot anomalies. Missing data and outliers require explicit strategies: drop, impute, or flag—depending on the context and impact.",
            "points": [
              "Profile: null counts, value distributions, duplicates; do this before building reports.",
              "Missing: decide drop vs impute (mean, median, mode, or model-based); document the choice.",
              "Outliers: use domain knowledge, IQR, or Z-scores; remove, cap, or analyze separately.",
              "Ethics: protect PII, anonymize data, respect consent and regulations."
            ]
          },
          "preparationSteps": [
            {
              "title": "Profile a dataset using Pandas and a profiling library",
              "description": "Load a CSV dataset (e.g., from Kaggle). Use `df.info()` to see column types and non‑null counts. Use `df.describe()` for numeric columns. Use `df['column'].value_counts()` for categorical columns. Check for duplicates with `df.duplicated().sum()`. Then install `pandas-profiling` (or `ydata-profiling`) and generate a full profile report. The report will highlight missing values, correlations, and alerts. Review the report and write down three quality issues you need to address. This step gives you a systematic way to inspect any new dataset you receive.",
              "whatToSearch": "data profiling python pandas null distribution",
              "resources": [
                {
                  "title": "Bad Data",
                  "url": "https://www.ibm.com/topics/data-quality",
                  "type": "article"
                }
              ]
            },
            {
              "title": "Handle missing values and outliers on a sample dataset",
              "description": "Take a dataset that has missing values and outliers. First, list columns with nulls and decide a strategy per column: drop rows if the missing fraction is small and the column is critical; impute numeric columns with median (or mean); impute categorical with mode. Implement this in Pandas. Then detect outliers using the IQR method: compute Q1, Q3, IQR, and flag values outside Q1‑1.5*IQR and Q3+1.5*IQR. Decide whether to cap (clip) them or exclude them. Document your decisions in comments. After handling, re‑run describe() to see the changes. This exercise teaches you the most common data cleaning tasks.",
              "whatToSearch": "missing data imputation outlier iqr z-score",
              "resources": [
                {
                  "title": "Imputation",
                  "url": "https://scikit-learn.org/stable/modules/impute.html",
                  "type": "documentation"
                },
                {
                  "title": "Outliers",
                  "url": "https://www.analyticsvidhya.com/blog/2021/05/detecting-and-treating-outliers-treating-the-odd-one-out/",
                  "type": "article"
                }
              ]
            },
            {
              "title": "Identify and mitigate a data privacy risk",
              "description": "Take a dataset that contains PII (e.g., names, emails, phone numbers). Write a script that scans the columns and flags likely PII using simple heuristics (e.g., column names like 'email', 'phone', 'address'). Then implement two privacy protections: (1) anonymization – replace names with random IDs, (2) aggregation – group data to a level where individuals cannot be identified (e.g., counts by region). Also add a note in your documentation about how the data was collected and what consent was obtained. This step prepares you to handle data ethically, which is critical for real‑world projects.",
              "whatToSearch": "data ethics privacy pii anonymization gdpr consent",
              "resources": []
            }
          ],
          "resources": [
            {
              "title": "Bad Data",
              "url": "https://www.ibm.com/topics/data-quality",
              "type": "article"
            }
          ],
          "subtopics": [
            {
              "title": "Missing Data Strategies",
              "description": "Missing data can be missing completely at random (MCAR), at random (MAR), or not at random (MNAR). The mechanism affects whether simple imputation is biased. Common strategies include: (1) dropping rows or columns when the missing fraction is small and the missing is ignorable; (2) imputing numeric columns with mean, median, or mode (median is robust to outliers); (3) using model‑based imputation (e.g., iterative imputer or KNN) when you have many variables and want to preserve relationships. Always document your imputation choices and consider sensitivity analysis: do results change if you impute differently? Avoid using mean imputation on skewed data. For categorical data, you might impute with the mode or create a 'missing' category.",
              "whatToSearch": "missing data imputation mean median when to drop",
              "resources": [
                {
                  "title": "Imputation",
                  "url": "https://scikit-learn.org/stable/modules/impute.html",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Outlier Detection",
              "description": "Outliers are extreme values that can skew summaries and models. Detection methods include: Z‑scores (flag points beyond ±2 or ±3 standard deviations), the IQR method (flag below Q1‑1.5*IQR or above Q3+1.5*IQR), and domain rules (e.g., negative age). Handling options: remove if clearly data entry errors, cap (winsorize) at a percentile if they are real but extreme, or analyze separately (e.g., treat as a separate segment). Always check whether outliers are genuine events or errors; automatic removal can discard valid signal. Report how many outliers you flagged and how you handled them. In some contexts (e.g., fraud detection), outliers are the signal you care about.",
              "whatToSearch": "outlier detection z-score iqr handle",
              "resources": [
                {
                  "title": "Outliers",
                  "url": "https://www.analyticsvidhya.com/blog/2021/05/detecting-and-treating-outliers-treating-the-odd-one-out/",
                  "type": "article"
                }
              ]
            },
            {
              "title": "Data Ethics & Privacy",
              "description": "Responsible analysis requires handling data ethically. Personally identifiable information (PII)—names, email addresses, phone numbers, IP addresses—must be protected. You can aggregate or anonymize data (e.g., replace names with random IDs) before sharing reports. Be aware of consent: data should be collected with permission and used only for stated purposes. Regulations like GDPR (in Europe) and CCPA (in California) give users rights to access, correct, and delete their data. As an analyst, document how data was collected and processed so others can assess fairness and compliance. When in doubt, aggregate to a level that preserves insight without exposing individuals, and consult legal or privacy leads. Ethical handling builds trust and prevents harm.",
              "whatToSearch": "data ethics privacy pii anonymization gdpr consent",
              "resources": []
            }
          ]
        },
        {
          "title": "Regex for Data Cleaning",
          "description": "Regular expressions (regex) are powerful patterns for finding, extracting, and replacing text. They are essential for cleaning messy string data: extracting phone numbers, emails, IDs, or standardizing inconsistent formats. This topic covers basic regex syntax (character classes, quantifiers, groups), using regex in Python (`re` module), and common cleaning tasks like trimming spaces, normalizing phone numbers, and splitting columns. By the end, you will be able to write regex patterns to clean text data efficiently.",
          "whatToSearch": "regex regular expression data cleaning python extract pattern",
          "preparationIntro": {
            "intro": "Regular expressions (regex) match and extract text patterns: emails, phone numbers, dates, or custom IDs. They are invaluable for cleaning messy string columns and parsing semi-structured data. Use a tester (e.g. Regex101) to build and debug patterns.",
            "points": [
              "Patterns: character classes (\\d, \\w), quantifiers (*, +, ?), groups (), and anchors (^, $).",
              "In Python: re.search, re.findall, re.sub; in SQL and Excel there are regex functions too.",
              "Start with simple patterns (digits, optional space) then build up."
            ]
          },
          "preparationSteps": [
            {
              "title": "Practice with Regex101 to match emails and phone numbers",
              "description": "Go to Regex101.com. Write a pattern to match an email address: `[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}`. Test it on several sample strings. Then write a pattern for a US phone number that allows formats like 123-456-7890, (123) 456-7890, and 1234567890. Use capturing groups to extract the area code, central office code, and line number. Finally, write a pattern to extract a custom ID like 'ID-12345' where the digits can be 3–8 digits. This step builds your ability to write patterns for common data cleaning tasks.",
              "whatToSearch": "regex email phone number pattern",
              "resources": [
                {
                  "title": "Regex101",
                  "url": "https://regex101.com/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Clean a text column in Python using re.sub and re.findall",
              "description": "Load a dataset with a messy text column (e.g., product codes with extra spaces and inconsistent case). Use `re.sub(r'\\s+', ' ', text)` to normalize whitespace. Use `re.sub(r'[^a-zA-Z0-9]', '', text)` to remove punctuation. Then extract all digits from a string using `re.findall(r'\\d+', text)`. Finally, standardize a date column that has mixed formats (e.g., '2023-01-15', '01/15/2023') using regex and a function. This step gives you practical experience in using regex for data cleaning, a skill that saves hours of manual work.",
              "whatToSearch": "python re.sub re.findall clean text column",
              "resources": []
            }
          ],
          "resources": [
            {
              "title": "Regex101",
              "url": "https://regex101.com/",
              "type": "documentation"
            }
          ],
          "subtopics": [
            {
              "title": "Pattern Matching",
              "description": "Pattern matching with regex allows you to find substrings that follow a specific structure. Character classes: `\\d` matches any digit, `\\w` matches any word character (letter, digit, underscore), `\\s` matches whitespace. Quantifiers: `*` means zero or more, `+` means one or more, `?` means zero or one, and `{n,m}` means between n and m times. Groups `( )` capture parts of the match for extraction. For example, the pattern `(\\d{3})-(\\d{3})-(\\d{4})` captures area code, central office code, and line number from a phone number. Anchors `^` and `$` match the start and end of a string. Use online testers like Regex101 to build and debug patterns incrementally. Start with simple patterns, then add complexity as needed.",
              "whatToSearch": "regex pattern match email phone extract",
              "resources": []
            },
            {
              "title": "Text Standardization",
              "description": "Text standardization uses regex (and sometimes simple string methods) to make inconsistent data uniform. Common tasks: trimming leading/trailing spaces with `re.sub(r'^\\s+|\\s+$', '', text)`; normalizing multiple spaces to a single space; converting to lower case; standardizing phone numbers to a common format (e.g., digits only); splitting 'Last, First' into two columns using a pattern. The workhorse is `re.sub(pattern, replacement, string)`. You can use capturing groups to rearrange text: for example, `re.sub(r'(\\d{3})(\\d{3})(\\d{4})', r'\\1-\\2-\\3', text)` adds hyphens to a 10‑digit number. After cleaning, you can group by the standardized values reliably. Document your regex rules so others can maintain the pipeline.",
              "whatToSearch": "regex clean standardize text replace format",
              "resources": []
            }
          ]
        },
        {
          "title": "Data Validation & Schema",
          "description": "Data validation ensures that incoming data meets expected constraints before it reaches reports or models. Constraints include not null, unique keys, value ranges, and referential integrity. Schema checks verify that column names, data types, and order match what your code expects. This topic covers how to implement validation in pipelines using tools like Great Expectations or Pandera, and how to handle failures (reject, fix, flag). By the end, you will be able to build robust pipelines that catch data issues early.",
          "whatToSearch": "data validation schema constraints types ranges",
          "preparationIntro": {
            "intro": "Validation ensures data meets expectations before it reaches reports or models. Constraints include non-null, unique keys, value ranges (e.g. age 0–120), and referential integrity. Schema checks ensure column names and types match what your code expects. Catch issues early with automated checks.",
            "points": [
              "Constraints: not null, unique, check (e.g. age >= 0), foreign key.",
              "Schema: column names, types (int, date, string), and optional vs required.",
              "Run validation in pipelines or as a pre-report check; log and alert on failures."
            ]
          },
          "preparationSteps": [
            {
              "title": "Define constraints for a sample table and implement them in SQL",
              "description": "Create a table 'customers' with columns: customer_id (primary key), name (not null), email (unique), age (between 0 and 120), and country (must be in a list of allowed values). Write the CREATE TABLE statement with constraints. Then insert test rows that violate each constraint (e.g., duplicate customer_id, null name, age = 200) and observe the errors. Also create a foreign key constraint from an orders table to customers.customer_id. This step gives you hands‑on experience with database constraints, which are the most reliable way to enforce data quality at write time.",
              "whatToSearch": "data validation constraints unique not null check",
              "resources": []
            },
            {
              "title": "Check schema of an incoming CSV file using Pandas",
              "description": "Load a CSV file into a Pandas DataFrame. Define a schema as a dictionary: column names and expected dtypes (e.g., 'order_id': 'int64', 'order_date': 'datetime64', 'amount': 'float64'). Write a function that checks that all expected columns are present, that no extra columns exist (optional), and that dtypes match (using `df.dtypes`). If any mismatch, print an error and optionally raise an exception. Also check that required columns have no nulls. This validation should run before any analysis or loading. This step protects you from silent failures when a source changes its schema.",
              "whatToSearch": "schema validation python pandas column types",
              "resources": []
            }
          ],
          "resources": [],
          "subtopics": [
            {
              "title": "Constraint Validation",
              "description": "Constraint validation enforces rules on values. Common constraints: NOT NULL (a field must have a value), UNIQUE (no duplicate values in a column), CHECK (a condition like age BETWEEN 0 AND 120), and FOREIGN KEY (a value must exist in a parent table). You can implement these in the database itself (via DDL), which guarantees they are enforced for all writes. You can also implement them in code (e.g., in Python or in an ETL pipeline) using validation libraries. When a validation fails, decide how to handle it: reject the entire batch, fix the row automatically (if possible), or flag the row for manual review. Document the rules so that analysts and engineers know what 'valid' means. Early validation prevents bad data from propagating to downstream reports.",
              "whatToSearch": "data constraint validation unique not null range",
              "resources": []
            },
            {
              "title": "Schema Verification",
              "description": "Schema verification checks that the structure of incoming data matches what your pipeline expects. This includes column names, their order (if relevant), and data types (int, float, string, date, etc.). Schema drift occurs when the source adds, renames, or changes the type of a column, which can break downstream transformations and reports. You should validate at the ingestion stage: read the first row or the schema metadata, compare against a stored schema, and fail or alert on mismatch. Tools range from simple (Pandas `df.dtypes`) to formal (JSON Schema, Great Expectations, Pandera). Catching schema issues early saves hours of debugging and prevents bad data from contaminating your warehouse.",
              "whatToSearch": "schema verification column types validation",
              "resources": []
            }
          ]
        }
      ]
    },
    {
      "section": 9,
      "title": "Exploratory Data Analysis (EDA)",
      "description": "Exploratory Data Analysis (EDA) is the process of investigating a dataset to understand its main characteristics, uncover patterns, spot anomalies, and generate hypotheses before formal modeling or reporting. This section covers the full EDA workflow: univariate analysis (distributions of single variables), bivariate and multivariate analysis (relationships between variables), summary statistics, and missing data checks. You will also learn how to generate testable business questions, turn vague goals into specific hypotheses, and prioritize them. Finally, you will explore feature engineering: creating derived metrics, binning continuous variables, extracting date/time features, and building aggregation features. By the end, you will be able to systematically explore any new dataset and prepare it for deeper analysis.",
      "topics": [
        {
          "title": "Exploratory Process",
          "description": "The exploratory process is a systematic way to investigate a new dataset. You start with univariate analysis: examining each variable individually using histograms, box plots, and summary statistics to understand distributions, missing values, and outliers. Then you move to bivariate and multivariate analysis: exploring relationships between variables with scatter plots, correlation heatmaps, and grouped charts. Throughout, you check for data quality issues like duplicates and inconsistent categories. The goal is to generate insights, identify data problems, and decide on next steps such as cleaning, transformation, or further analysis. By the end, you will have a clear picture of what the data contains and what it might tell you.",
          "whatToSearch": "exploratory data analysis eda univariate bivariate",
          "preparationIntro": {
            "intro": "Exploratory Data Analysis (EDA) is the process of summarizing and visualizing a dataset before formal modeling or reporting. You look at distributions (univariate), relationships between variables (bivariate and multivariate), and missing or odd values. EDA guides feature choice, cleaning, and the questions you ask next.",
            "points": [
              "Univariate: distribution of each variable—histograms, box plots, value_counts for categories.",
              "Bivariate: relationship between two variables—scatter, cross-tabs, grouped bars.",
              "Multivariate: heatmaps, faceted plots, or multiple variables in one view."
            ]
          },
          "preparationSteps": [
            {
              "title": "Perform univariate analysis on a dataset using histograms and box plots",
              "description": "Load a dataset (e.g., from Kaggle or a CSV you have). For each numeric column, create a histogram and a box plot using Matplotlib or Seaborn. Write down observations: Is the distribution symmetric or skewed? Are there outliers? What is the approximate range? For each categorical column, create a bar chart of value counts. Identify the most frequent categories and any rare ones. This step gives you a solid understanding of each variable in isolation, which is the foundation of EDA.",
              "whatToSearch": "univariate analysis histogram box plot distribution",
              "resources": [
                {
                  "title": "Univariate",
                  "url": "https://www.geeksforgeeks.org/univariate-bivariate-and-multivariate-analysis-in-statistics/",
                  "type": "article"
                }
              ]
            },
            {
              "title": "Conduct bivariate and multivariate analysis with scatter plots and heatmaps",
              "description": "Using the same dataset, create scatter plots for pairs of numeric variables that you suspect might be related (e.g., sales and advertising spend). Add a trend line using Seaborn's `regplot`. Compute the correlation matrix and display it as a heatmap using `sns.heatmap()`. For categorical vs numeric, use grouped bar charts or box plots (e.g., revenue by region). For multivariate, try faceted plots (`sns.FacetGrid`) or pair plots (`sns.pairplot`) with hue. Write down which variables show strong correlations and which relationships are surprising. This step reveals how variables interact and suggests potential drivers of your target metric.",
              "whatToSearch": "bivariate multivariate correlation scatter heatmap",
              "resources": [
                {
                  "title": "Correlation",
                  "url": "https://statisticsbyjim.com/basics/correlations/",
                  "type": "article"
                }
              ]
            },
            {
              "title": "Generate summary statistics and interpret them",
              "description": "Run `df.describe()` on your numeric columns. Look at the mean, standard deviation, min, max, and quartiles. Identify any impossible values (e.g., negative age) or extreme outliers. For categorical columns, run `df['column'].value_counts()` and note the distribution. Also check for missing values with `df.isnull().sum()`. Write a short paragraph interpreting the statistics: what does the mean tell you about central tendency? Is the standard deviation large relative to the mean? What do the quartiles suggest about spread? This step transforms raw numbers into actionable insights.",
              "whatToSearch": "eda summary statistics describe pandas",
              "resources": []
            },
            {
              "title": "Identify missing data and quality issues, and propose fixes",
              "description": "Use `df.isnull().sum()` to list columns with missing values. For each, calculate the percentage missing. Then decide on a strategy: drop the column if over 50% missing, drop rows if missing is random and small, or impute (median for numeric, mode for categorical). Also check for duplicate rows with `df.duplicated().sum()`. Look for inconsistent categories (e.g., 'USA', 'US', 'United States') and propose a standardization. Write a short action plan: what cleaning steps you will perform before proceeding. This step ensures you don't waste time analyzing bad data.",
              "whatToSearch": "eda missing data quality check duplicates",
              "resources": []
            }
          ],
          "resources": [
            {
              "title": "EDA",
              "url": "https://towardsdatascience.com/exploratory-data-analysis-8fc1cb20fd15",
              "type": "article"
            }
          ],
          "subtopics": [
            {
              "title": "Univariate Analysis",
              "description": "Univariate analysis focuses on one variable at a time. For numeric variables, you examine the distribution using histograms (to see shape), box plots (to spot outliers and quartiles), and summary statistics (mean, median, standard deviation). For categorical variables, you use frequency tables and bar charts. This analysis tells you about skewness, the presence of outliers, missing values, and the spread of each column. It is the first step in any EDA because you must understand each variable individually before exploring relationships. Univariate analysis helps you decide on transformations (e.g., log scaling for skewed data), binning, or which variables to drop due to too many missing values. Always pair numeric summaries with visualizations; a single statistic like the mean can hide a bimodal distribution.",
              "whatToSearch": "univariate analysis histogram box plot distribution",
              "resources": [
                {
                  "title": "Univariate",
                  "url": "https://www.geeksforgeeks.org/univariate-bivariate-and-multivariate-analysis-in-statistics/",
                  "type": "article"
                }
              ]
            },
            {
              "title": "Bivariate & Multivariate",
              "description": "Bivariate analysis explores the relationship between two variables. For two numeric variables, scatter plots and correlation coefficients (Pearson or Spearman) show linear or monotonic associations. For a numeric and a categorical variable, use grouped box plots or bar charts of means. For two categorical variables, use cross‑tabs and stacked bar charts. Multivariate analysis extends to three or more variables, using correlation heatmaps (to see all pairwise correlations at once), faceted plots (e.g., scatter plots split by a third variable), or pair plots with color coding. These techniques reveal which variables move together, potential predictors, and confounding effects. Always pair correlation coefficients with scatter plots because a single number can hide non‑linear patterns or outliers.",
              "whatToSearch": "bivariate multivariate correlation scatter heatmap",
              "resources": [
                {
                  "title": "Correlation",
                  "url": "https://statisticsbyjim.com/basics/correlations/",
                  "type": "article"
                }
              ]
            },
            {
              "title": "Summary Statistics & describe()",
              "description": "Summary statistics condense a variable or dataset into a few numbers. In Pandas, `df.describe()` provides count, mean, standard deviation, min, quartiles (25%, 50%, 75%), and max for numeric columns. For categorical columns, you use `value_counts()`. These statistics help you spot impossible values (e.g., negative age), missing counts, and spread. However, summary statistics alone can hide skewness or multimodality, so always pair them with visualizations like histograms or box plots. When writing reports, choose the right measure: use median for skewed data, mean for symmetric, and standard deviation or IQR to describe spread. Document which statistics you use so readers know how to interpret the summary.",
              "whatToSearch": "eda summary statistics describe pandas",
              "resources": []
            },
            {
              "title": "Missing Data & Data Quality in EDA",
              "description": "During EDA, you must check missing patterns: which columns have nulls, and is missing random or systematic (e.g., always missing for a certain segment)? Use `df.isnull().sum()` and calculate the percentage. For a more visual approach, use the `missingno` library to create a matrix or heatmap of missingness. Also assess data quality: check for duplicate rows with `df.duplicated().sum()`, look for impossible ranges (e.g., age > 150), and identify inconsistent categories (e.g., 'NY', 'New York', 'new york'). Document your findings and decide on cleaning steps: drop rows/columns with high missingness, impute with median or mode, or flag missing values as a separate category. EDA is the right time to catch these issues; failing to do so can invalidate later analysis.",
              "whatToSearch": "eda missing data quality check duplicates",
              "resources": []
            }
          ]
        },
        {
          "title": "Hypothesis Generation",
          "description": "Hypothesis generation turns vague business goals into specific, testable questions. A good hypothesis is clear, measurable, and actionable. You then use EDA and further analysis to support or refute the hypothesis, and to generate new ones. This topic covers how to ask the right questions, formulate testable statements, apply SMART criteria, and prioritize hypotheses based on impact and feasibility. By the end, you will be able to guide your analysis with purpose and avoid aimless exploration.",
          "whatToSearch": "hypothesis generation business questions data-driven",
          "preparationIntro": {
            "intro": "Hypothesis generation turns vague goals into specific, testable questions. Good questions are clear, measurable, and actionable. You then use EDA and further analysis to support or refute hypotheses—and to generate new ones. This keeps analysis focused and aligned with business decisions.",
            "points": [
              "Turn \"improve retention\" into \"Does feature X usage in week 1 predict 90-day retention?\"",
              "State hypotheses in a way you can test: compare groups, check correlation, or run a test.",
              "Use EDA to suggest hypotheses; then design checks (e.g. A/B test, cohort analysis)."
            ]
          },
          "preparationSteps": [
            {
              "title": "List 3 business questions for a dataset",
              "description": "Pick a dataset (e.g., e‑commerce, subscriptions, or a public dataset). Write three questions that are specific and testable. For each question, specify the metric, the segment or comparison, and the time frame. For example: 'Which product category had the highest average order value in Q3?' or 'Is there a difference in retention between users who use feature X and those who do not?' Avoid vague questions like 'How are sales?' This step trains you to turn curiosity into answerable queries, which is the first step of any analysis.",
              "whatToSearch": "data-driven business questions examples",
              "resources": []
            },
            {
              "title": "Turn one finding from EDA into a hypothesis",
              "description": "From the EDA you performed earlier, note one pattern or correlation that caught your attention (e.g., 'high‑value users have more sessions'). Formulate it as a testable hypothesis. For example: 'Users with more than 10 sessions per month have a 20% higher retention rate than those with fewer than 5 sessions.' Then suggest how you would test it: compare the two groups using a t‑test or chi‑square, or run a regression controlling for other factors. This step bridges the gap between exploration and formal analysis.",
              "whatToSearch": "testable hypothesis data analysis",
              "resources": []
            },
            {
              "title": "Apply SMART criteria to refine a vague question",
              "description": "Start with a vague business goal, such as 'improve customer engagement.' Rewrite it as a SMART analytical question: Specific (e.g., 'increase the number of daily active users'), Measurable (e.g., 'from 10,000 to 12,000'), Achievable (do you have data?), Relevant (ties to business objective), and Time‑bound (e.g., 'within the next quarter'). Write down both the original and the refined version. Then repeat with another vague goal, like 'reduce churn.' This exercise helps you avoid ambiguous analysis that fails to produce actionable answers.",
              "whatToSearch": "smart questions data-driven analysis",
              "resources": []
            },
            {
              "title": "Prioritize a list of hypotheses using impact and feasibility",
              "description": "Imagine you have five hypotheses about why customer churn is increasing. For each, rate impact (1‑5, where 5 = high business impact) and feasibility (1‑5, where 5 = easy to test with available data). Multiply the scores to get a priority score. Sort the hypotheses by this score. Write a short rationale for the top two. This step teaches you to focus your time on the most valuable questions, a skill that separates effective analysts from those who get lost in endless exploration.",
              "whatToSearch": "prioritize hypotheses impact feasibility",
              "resources": []
            }
          ],
          "resources": [],
          "subtopics": [
            {
              "title": "Asking Questions",
              "description": "Asking the right questions is the first step in data‑driven work. Vague goals like 'improve sales' need to be turned into precise, answerable questions: 'Which product segment has the highest conversion rate?' or 'Is the drop in sales in Q2 correlated with a change in marketing spend?' Good questions specify the metric, the segment or comparison, and the time frame. They should be answerable with the data you have (or you note what data you would need). Practice rewording stakeholder requests into clear questions; this reduces scope creep and focuses EDA and reporting. A well‑asked question often reveals the analysis path.",
              "whatToSearch": "data analysis asking right questions business",
              "resources": []
            },
            {
              "title": "Testable Hypotheses",
              "description": "A testable hypothesis is a clear statement that can be supported or refuted with data. For example: 'Users who complete onboarding in under 5 minutes have higher 30‑day retention than those who take longer.' You can then define the groups, the metric (retention), and the test (e.g., compare means, run a regression). Hypotheses often come from EDA (you see a pattern and formalize it) or from product/business theory. Writing them down helps you avoid confirmation bias and design the right analysis or experiment. Without a testable hypothesis, analysis can drift into aimless exploration.",
              "whatToSearch": "testable hypothesis validation data",
              "resources": []
            },
            {
              "title": "SMART & Data-Driven Questions",
              "description": "SMART (Specific, Measurable, Achievable, Relevant, Time‑bound) applies to analytical questions as well. Specific: define the metric and segment. Measurable: you can compute it from data. Achievable: you have or can get the data. Relevant: it ties to a decision. Time‑bound: specify the period (e.g., last 90 days). Data‑driven questions often take the form 'How does X vary by Y?' or 'Is there a difference in Z between group A and B?' Framing questions this way makes the analysis plan clear and ensures that the answer will be actionable. For example, instead of 'Are we doing well?', ask 'What was our month‑over‑month revenue growth for the top 10 products in Q3?'",
              "whatToSearch": "smart questions data-driven analysis",
              "resources": []
            },
            {
              "title": "Prioritizing Hypotheses",
              "description": "Not all hypotheses can be tested first. Prioritize by impact (how much would the answer change decisions?), feasibility (do we have data and method?), and urgency (deadline or stakeholder need). Use a simple matrix or scoring (e.g., 1‑5 for impact, 1‑5 for feasibility, multiply to get priority). Communicate the order and rationale so stakeholders understand the sequence of analysis. Revisit priorities as results come in—one finding may make another hypothesis more or less important. This practice ensures you deliver value quickly and avoid spending time on low‑impact questions.",
              "whatToSearch": "prioritize hypotheses impact feasibility",
              "resources": []
            }
          ]
        },
        {
          "title": "Feature Engineering for Insight",
          "description": "Feature engineering creates new variables from raw data to expose deeper patterns and insights. Derived metrics combine existing columns (e.g., revenue per user). Binning groups continuous values into categories (e.g., age groups). Date and time features extract year, month, weekday, or tenure. Aggregation features summarize transaction‑level data into customer‑level metrics. This topic covers each technique with practical examples. By the end, you will be able to create features that make your analysis more powerful and your reports more insightful.",
          "whatToSearch": "feature engineering derived metrics binning analysis",
          "preparationIntro": {
            "intro": "Feature engineering creates new variables from raw data to improve analysis and reporting. Derived metrics (e.g. revenue per user, tenure in months) and binning (e.g. age groups, spend tiers) make patterns clearer and support segmentation and modeling. Good features are interpretable and aligned with business logic.",
            "points": [
              "Derived metrics: combine columns (e.g. revenue / users), or compute from dates (tenure, age).",
              "Binning: turn continuous variables into categories (Low/Medium/High) for comparison and segments.",
              "Date & time features: extract year, month, day of week, etc.",
              "Aggregation features: total, average, max, min per entity."
            ]
          },
          "preparationSteps": [
            {
              "title": "Create 2–3 derived metrics from existing columns",
              "description": "Take a dataset with numeric columns (e.g., sales, quantity) and date columns (e.g., order date, birthdate). Add a column for revenue per unit: `df['revenue_per_unit'] = df['revenue'] / df['quantity']`. Add a column for tenure in days: `df['tenure'] = (today - df['signup_date']).dt.days`. Add a column for conversion rate: `df['conversion'] = df['orders'] / df['visits']`. Then create a simple chart comparing the derived metric across segments. Document the formulas. This step shows how derived metrics often reveal patterns that raw columns alone do not.",
              "whatToSearch": "derived metric feature engineering date ratio",
              "resources": []
            },
            {
              "title": "Bin a continuous variable into categories using pd.cut or pd.qcut",
              "description": "Take a continuous variable like revenue or age. Use `pd.cut()` to create equal‑width bins (e.g., 0‑100, 100‑200) and label them. Use `pd.qcut()` to create bins with equal counts (quantile bins). Then compute the average of another variable (e.g., purchase amount) within each bin and plot a bar chart. Compare the results. Choose one binning method and justify your choice. This step is useful for creating segments like 'Low/Medium/High spenders' that are easy to interpret.",
              "whatToSearch": "binning continuous variable categories cut qcut",
              "resources": []
            },
            {
              "title": "Extract date and time features from a timestamp column",
              "description": "Load a dataset with a datetime column (e.g., order_date). Convert it to datetime if needed. Extract year, month, quarter, day of week (Monday=0…), hour, and whether it is a weekend. Compute tenure in days (today - date). Then create a bar chart of order counts by month or by day of week to see seasonality. Also compute the average sales by hour to see intra‑day patterns. This step demonstrates how date features unlock time‑based insights like seasonality, weekday effects, and recency.",
              "whatToSearch": "date time features extraction pandas sql",
              "resources": []
            },
            {
              "title": "Build aggregation features for customer‑level analysis",
              "description": "Start with a transaction‑level table (e.g., each row is an order). Group by customer ID and compute: total revenue, average order value, number of orders, max order amount, and days since last purchase. Merge these aggregation features back to the customer table. Then create a scatter plot of total revenue vs. average order value and color by a segment. This step turns event‑level data into entity‑level features, which are essential for customer segmentation and retention analysis.",
              "whatToSearch": "aggregation features groupby rollup summary",
              "resources": []
            }
          ],
          "resources": [],
          "subtopics": [
            {
              "title": "Derived Metrics",
              "description": "Derived metrics are new variables computed from existing columns. Examples include customer age (today minus birthdate), session duration (end timestamp minus start), revenue per user (total revenue divided by active users), and conversion rate (conversions divided by visits). Derived metrics often match how the business thinks about performance and make it easier to segment and compare. Create them in SQL (in the warehouse or in dbt) or in Pandas. Always document the formula and any assumptions (e.g., 'active = at least one session in last 30 days'). Consistent definitions across reports prevent confusion. Derived metrics can reveal insights that raw columns hide, such as efficiency (revenue per user) or intensity (sessions per day).",
              "whatToSearch": "derived metric formula kpis from raw data",
              "resources": []
            },
            {
              "title": "Categorical Binning",
              "description": "Binning converts a continuous variable into categories. You can use equal‑width bins (e.g., 0–100, 100–200), quantile bins (each bin has approximately the same number of observations), or business‑defined thresholds (e.g., Low < $50, Medium $50–200, High > $200). Binning simplifies reporting ('High spenders vs Low') and can improve model interpretability. In Pandas, use `pd.cut()` for equal‑width and `pd.qcut()` for quantile bins; in SQL, use `CASE WHEN`. Choose bins that are meaningful to stakeholders and stable over time. Document the cutoffs so others can replicate. Avoid creating too many bins, which can over‑complicate analysis.",
              "whatToSearch": "binning continuous variable categories cut qcut",
              "resources": []
            },
            {
              "title": "Date & Time Features",
              "description": "Date and time columns are a rich source of features. Extract year, month, quarter, day of week, hour, and whether it is a weekend. Compute tenure (days since signup), time since last purchase, or recency. These features support seasonality analysis, cohort definitions, and time‑based segments. For example, you might find that sales peak on weekends or that churn is higher for users who signed up in summer. Handle time zones consistently: store timestamps in UTC and convert for reporting. In Pandas, use the `dt` accessor (e.g., `df['date'].dt.month`); in SQL, use `DATE_PART`, `EXTRACT`, or dialect‑specific functions. Date features are often the most predictive in time‑series models.",
              "whatToSearch": "date time features extraction pandas sql",
              "resources": []
            },
            {
              "title": "Aggregation Features",
              "description": "Aggregation features summarize behavior at a higher level, turning transaction‑level or event‑level data into one row per entity. Common aggregations include total purchases per customer, average order value, maximum session duration, count of events in a window, and days since last activity. These features are essential for customer segmentation, churn prediction, and cohort analysis. Use SQL `GROUP BY` or Pandas `groupby().agg()`; for rolling windows, use window functions or `rolling()`. Always document the aggregation window (e.g., 'last 30 days') and whether you include or exclude the current period. Aggregation features condense detailed history into actionable summaries.",
              "whatToSearch": "aggregation features groupby rollup summary",
              "resources": []
            }
          ]
        }
      ]
    },
    // =========================================================================
    // PHASE 3: ADVANCED ANALYTICS (Weeks 10-11)
    // =========================================================================
    {
      "section": 10,
      "title": "A/B Testing",
      "description": "A/B testing is a scientific method for comparing two versions of a product or feature to determine which performs better. This section covers the design of experiments: formulating hypotheses, random assignment, calculating sample size, and interpreting statistical significance. You will also learn about statistical errors—Type I (false positive) and Type II (false negative)—and how power analysis balances them. Finally, you will explore common pitfalls such as novelty and primacy effects, as well as internal and external validity. By the end, you will be able to design, run, and interpret A/B tests that drive data‑informed decisions.",
      "topics": [
        {
          "title": "Design of Experiments",
          "description": "Designing an A/B test requires a clear hypothesis, random assignment of users to control and treatment groups, and a pre‑determined sample size to detect a meaningful effect. You must choose a primary metric (e.g., conversion rate, revenue per user) and decide on a significance level (usually 0.05). After the test, you analyze the results using a statistical test (e.g., two‑proportion z‑test) and report the p‑value and confidence interval. This topic covers sample size calculation and statistical significance in depth, so you can run tests that are both practical and rigorous.",
          "whatToSearch": "a/b test design sample size statistical significance",
          "preparationIntro": {
            "intro": "A/B testing (and multivariate tests) compare two or more variants to see which performs better on a metric. Good design requires a clear hypothesis, random assignment, enough sample size (power), and a pre-defined analysis plan. Statistical significance (e.g. p-value) helps you decide whether the observed difference is likely real.",
            "points": [
              "Random assignment: users (or sessions) are assigned to control vs treatment to avoid bias.",
              "Sample size: use a calculator or power analysis so you can detect a minimum effect you care about.",
              "Significance: run a test (e.g. proportion z-test) and interpret p-value and confidence interval."
            ]
          },
          "preparationSteps": [
            {
              "title": "Read the HBR A/B testing refresher and summarize key concepts",
              "description": "Open the Harvard Business Review article 'A Refresher on A/B Testing'. Read it carefully, focusing on the sections about hypothesis formation, random assignment, sample size, and the difference between statistical and practical significance. Write a one‑page summary that answers the following questions: What is a null hypothesis? Why is random assignment critical? How do you decide how many users to include? What does a p‑value tell you? Also note the warning about peeking at results early. This exercise builds a strong conceptual foundation before you dive into calculations and tools.",
              "whatToSearch": "a/b testing basics design hbr",
              "resources": [
                {
                  "title": "A/B Testing",
                  "url": "https://hbr.org/2017/06/a-refresher-on-ab-testing",
                  "type": "article"
                }
              ]
            },
            {
              "title": "Use a sample size calculator to plan an experiment",
              "description": "Go to an online sample size calculator (e.g., Optimizely's). Assume your current conversion rate is 10% (baseline). You want to detect a 1% absolute lift (to 11%). Set significance level to 0.05 and power to 80%. Compute the required sample size per variant. Then change the minimum detectable effect to 2% and see how the sample size changes. Also try a higher baseline conversion (e.g., 50%) and note the difference. Finally, imagine you only have 10,000 users per variant; what effect size could you reliably detect? Write down your observations. This step teaches you to plan experiments with sufficient power, avoiding underpowered tests that waste resources.",
              "whatToSearch": "a/b test sample size calculator power",
              "resources": [
                {
                  "title": "Sample Size Calculator",
                  "url": "https://www.optimizely.com/sample-size-calculator/",
                  "type": "documentation"
                }
              ]
            }
          ],
          "resources": [
            {
              "title": "A/B Testing",
              "url": "https://hbr.org/2017/06/a-refresher-on-ab-testing",
              "type": "article"
            }
          ],
          "subtopics": [
            {
              "title": "Sample Size Calculation",
              "description": "Sample size calculation, also known as power analysis, ensures your experiment has enough participants to detect a meaningful effect. You need to specify four inputs: the baseline metric (e.g., a 5% conversion rate), the minimum detectable effect (the smallest lift that would be practically important, e.g., 0.5% absolute increase), the significance level (alpha, typically 0.05, which is the risk of a false positive), and the desired power (typically 80%, meaning an 80% chance of detecting a real effect). The output is the required sample size per variant. Running a test with too few users may lead to inconclusive results or false negatives (missing a real effect); using too many wastes time and user exposure. Use online calculators or statistical libraries to plan before launching your test.",
              "whatToSearch": "a/b test sample size power analysis calculator",
              "resources": [
                {
                  "title": "Sample Size Calculator",
                  "url": "https://www.optimizely.com/sample-size-calculator/",
                  "type": "documentation"
                }
              ]
            },
            {
              "title": "Statistical Significance",
              "description": "Statistical significance answers the question: 'Could the observed difference between control and treatment be due to random chance?' You run a statistical test appropriate for your metric—for binary outcomes like conversion, use a two‑proportion z‑test; for continuous metrics like revenue per user, use a t‑test. The test produces a p‑value, which is the probability of observing a difference as extreme as yours (or more) if the null hypothesis (no effect) were true. A small p‑value (typically < 0.05) suggests that the data is inconsistent with the null, so you may reject it. However, p‑value is not the probability that the null is true. Always report a confidence interval for the effect size, which gives a range of plausible values. Statistical significance does not imply practical importance; a tiny, meaningless lift can become significant with a large sample. Use the confidence interval and business context to decide whether to ship the change.",
              "whatToSearch": "statistical significance p-value a/b test confidence interval",
              "resources": [
                {
                  "title": "Significance",
                  "url": "https://www.optimizely.com/optimization-glossary/statistical-significance/",
                  "type": "article"
                }
              ]
            }
          ]
        },
        {
          "title": "Statistical Errors",
          "description": "In hypothesis testing, two types of errors are possible. A Type I error (false positive) occurs when you reject the null hypothesis even though it is true—claiming a treatment effect exists when it does not. A Type II error (false negative) occurs when you fail to reject a false null hypothesis—missing a real effect. The significance level (alpha) controls the Type I error rate; power (1 – beta) controls the Type II error rate. Understanding these errors helps you design tests that balance risk and make informed decisions. This topic explains both types and the trade‑offs between them.",
          "whatToSearch": "type i type ii error false positive false negative power",
          "preparationIntro": {
            "intro": "In hypothesis testing, two types of errors matter: Type I (false positive)—rejecting the null when it is true (claiming an effect that is not there); Type II (false negative)—failing to reject when the null is false (missing a real effect). Significance level (alpha) controls Type I; power (1 - beta) is the probability of detecting a real effect. Balancing these drives sample size and decision rules.",
            "points": [
              "Type I (alpha): say there is an effect when there is not; controlled by significance level (e.g. 0.05).",
              "Type II (beta): miss a real effect; reduced by larger sample size (power analysis).",
              "Trade-off: stricter alpha reduces false positives but can increase false negatives unless you increase n."
            ]
          },
          "preparationSteps": [
            {
              "title": "Explain Type I and Type II errors in your own words with examples",
              "description": "Write a short essay (two paragraphs) explaining Type I and Type II errors. In the first paragraph, describe a Type I error (false positive) using a concrete A/B testing scenario: for example, you conclude that a new button color increases conversions when it actually has no effect. Include the concept of alpha (significance level) and why we set it to 0.05. In the second paragraph, describe a Type II error (false negative) with another example: you conclude there is no difference when the treatment actually works, and explain how low power (small sample size) increases this risk. This exercise forces you to internalize these abstract concepts by applying them to real‑world experiments.",
              "whatToSearch": "type i type ii error a/b test example",
              "resources": []
            },
            {
              "title": "Relate power to sample size using a simulation",
              "description": "Open a power calculator (or use a simple simulation in Python). Fix the baseline conversion at 10% and the true effect at 1% absolute lift. Set alpha = 0.05. Run the calculator for sample sizes of 500, 1,000, 2,000, 5,000, and 10,000 per variant. Note how power (the probability of detecting the effect) increases as sample size grows. Write a short conclusion: what sample size is needed to achieve 80% power? Then discuss why running an underpowered test (e.g., 500 per variant) is risky: you might miss a real, valuable improvement. This step shows why sample size planning is not just about statistics but about business risk.",
              "whatToSearch": "power analysis sample size relationship",
              "resources": []
            }
          ],
          "resources": [],
          "subtopics": [
            {
              "title": "Type I Error (False Positive)",
              "description": "A Type I error occurs when you reject the null hypothesis even though it is true. In an A/B test, this means you declare the treatment a winner when the observed difference was actually due to random chance. The probability of making a Type I error is the significance level, alpha, which you set before the test (commonly 0.05). An alpha of 0.05 means that if the null hypothesis is true, you will incorrectly reject it 5% of the time. Reducing alpha (e.g., to 0.01) makes you more conservative, lowering the chance of a false positive. However, a stricter alpha also increases the risk of a Type II error (missing a real effect) unless you increase the sample size. Understanding Type I errors helps you interpret p‑values and avoid shipping changes that don't actually work.",
              "whatToSearch": "type i error false positive significance alpha",
              "resources": []
            },
            {
              "title": "Type II Error (False Negative)",
              "description": "A Type II error occurs when you fail to reject the null hypothesis when it is false—meaning you miss a real effect. In an A/B test, you conclude that there is no difference between control and treatment when, in fact, the treatment works. The probability of a Type II error is called beta, and the probability of correctly detecting a real effect is power (1 – beta). Low power (e.g., 50%) means you have a 50% chance of missing a true effect, which is unacceptably high. Power is influenced by sample size, effect size, and variability. Larger samples and larger effects increase power. Running underpowered tests wastes user traffic and can cause you to abandon potentially valuable improvements. Always perform a power analysis before launching to ensure your test has adequate power.",
              "whatToSearch": "type ii error false negative power beta",
              "resources": []
            }
          ]
        },
        {
          "title": "Experimental Pitfalls",
          "description": "Even well‑designed A/B tests can suffer from biases that distort results. The novelty effect occurs when users react positively (or negatively) simply because a change is new, not because it is better. The primacy effect happens when the first experience disproportionately shapes behavior. Internal validity asks whether the experiment correctly measures the causal effect; external validity asks whether the results generalize to other contexts. This topic explains these pitfalls and how to mitigate them, so you can design tests that yield trustworthy insights.",
          "whatToSearch": "a/b test pitfalls novelty effect validity",
          "preparationIntro": {
            "intro": "Experiments can be biased by novelty (users react to \"new\" rather than better), primacy (first impression dominates), or technical issues (leaky buckets, selection bias). Internal validity asks whether the test correctly measures the causal effect; external validity asks whether results generalize. Good analysts design and interpret tests with these in mind.",
            "points": [
              "Novelty effect: short-term lift because the change is new; consider running longer or waiting for stabilization.",
              "Primacy effect: first experience skews behavior; may need to exclude early period or segment.",
              "Internal validity: was the experiment correctly run? External: do results apply to other users or contexts?"
            ]
          },
          "preparationSteps": [
            {
              "title": "Read about novelty and primacy effects in A/B testing and suggest mitigations",
              "description": "Search for articles or case studies discussing novelty and primacy effects. Write a short note explaining each effect. Then, for a hypothetical test of a redesigned homepage, propose at least two mitigations: for novelty, run the test for two weeks and compare the first week vs the second week; for primacy, exclude the first session or first day of data. Also consider segmenting by new vs returning users. This step helps you recognize and counteract biases that could lead to false conclusions.",
              "whatToSearch": "novelty effect primacy effect a/b test",
              "resources": []
            },
            {
              "title": "Check internal and external validity for a real or hypothetical test",
              "description": "Take an A/B test you have read about or design a simple test of your own. Write a short assessment of its internal validity: Was assignment truly random? Were there any leaks (e.g., users seeing both versions)? Were there technical bugs? Then assess external validity: Were the test users representative of the whole user base? Could the results generalize to different regions, devices, or time periods? If not, what caveats would you add to your conclusion? This exercise trains you to critically evaluate experiments and communicate their limitations.",
              "whatToSearch": "internal external validity experiment generalize",
              "resources": []
            }
          ],
          "resources": [],
          "subtopics": [
            {
              "title": "Novelty & Primacy Effects",
              "description": "The novelty effect occurs when users respond to a change simply because it is new, not because it is better. A short‑term lift might fade as users become accustomed to the new design. Conversely, a negative reaction might also be temporary. The primacy effect happens when the first experience disproportionately shapes user behavior—for example, a user's first visit after a redesign might determine their long‑term engagement, even if later visits would have been better with the old design. Both effects can bias short‑term A/B test results. Mitigations include running tests long enough for novelty to wear off (e.g., two weeks), excluding the first few days of data, and segmenting by new vs returning users. Always document these considerations when interpreting test results.",
              "whatToSearch": "novelty primacy effect a/b test duration",
              "resources": []
            },
            {
              "title": "Internal vs External Validity",
              "description": "Internal validity refers to whether the experiment correctly measures the causal effect of the treatment, free from confounding factors. For an A/B test to have high internal validity, you need random assignment, no leakage (users should not see both versions), and no technical bugs (e.g., tracking errors). External validity asks whether the results generalize to other populations, settings, or times. A test run only on mobile users in one country might not apply to desktop users in another region. Even if internal validity is high, external validity may be limited. As an analyst, you should assess both and communicate caveats: 'This result holds for mobile users in the US during the test period.' This helps stakeholders avoid over‑generalizing.",
              "whatToSearch": "internal external validity experiment generalize",
              "resources": []
            }
          ]
        }
      ]
    },
    {
      "section": 11,
      "title": "Business Acumen",
      "description": "Business acumen is the ability to translate data into business value. As a data analyst, you need to understand which metrics matter for your organization, how to define and track them, and how to present insights that drive decisions. This section covers key performance indicators (KPIs), including North Star metrics and supporting KPIs for different industries. You will learn cohort analysis to measure retention over time, unit economics (LTV, CAC, payback period) to evaluate customer profitability, funnel metrics to identify drop‑off points, and reporting best practices to ensure your analysis is accurate, timely, and actionable. By the end, you will be able to connect your technical skills directly to business outcomes and communicate with stakeholders effectively.",
      "topics": [
        {
          "title": "Defining KPIs",
          "description": "Key Performance Indicators (KPIs) are the metrics that matter most for a business or team. A North Star metric is the single best measure of long‑term success—for example, weekly active users for a social app, monthly recurring revenue (MRR) for a SaaS company, or customer retention for a subscription service. Supporting KPIs are leading indicators that predict or explain the North Star, such as sign‑up conversion rate, activation rate, or feature adoption. Good KPIs are measurable (you can collect data on them), actionable (they guide decisions), and aligned with strategic goals. Different industries focus on different KPIs: SaaS cares about churn, lifetime value (LTV), and customer acquisition cost (CAC); e‑commerce focuses on conversion rate, average order value (AOV), and repeat purchase rate; marketplaces track supply‑demand balance and take rate. As an analyst, you define, document, and report KPIs so the organization can track progress and make informed decisions.",
          "whatToSearch": "kpi north star metric churn ltv cac definition",
          "preparationIntro": {
            "intro": "Analysts need to connect data to business outcomes. KPIs (Key Performance Indicators) vary by industry and stage: SaaS cares about MRR, churn, LTV, CAC; e-commerce about conversion, AOV, retention. Cohort analysis groups users by signup (or other) date and tracks their behavior over time—essential for retention and product impact.",
            "points": [
              "North Star and supporting KPIs: one primary metric (e.g. revenue, retention) plus leading indicators.",
              "LTV (lifetime value), CAC (customer acquisition cost), churn: standard for subscription and growth.",
              "Cohort analysis: retention and revenue by cohort over time; reveals true retention and seasonality."
            ]
          },
          "preparationSteps": [
            {
              "title": "Read about startup and SaaS metrics and list industry‑specific KPIs",
              "description": "Read the a16z article '16 Startup Metrics' (or a similar resource). Focus on understanding MRR (monthly recurring revenue), churn (customer or revenue churn), LTV (lifetime value), and CAC (customer acquisition cost). For each term, write a one‑sentence definition and an example. Then, pick an industry of your choice (e.g., e‑commerce, marketplace, or B2B SaaS). List five KPIs you would track for a company in that industry, and for each KPI, explain what it measures and why it matters. For example, for e‑commerce: conversion rate (percentage of visitors who purchase), average order value, cart abandonment rate, repeat purchase rate, and customer lifetime value. This exercise helps you connect abstract metrics to real business scenarios.",
              "whatToSearch": "saas metrics ltv cac churn mrr",
              "resources": [
                {
                  "title": "Metrics",
                  "url": "https://a16z.com/2015/08/21/16-metrics/",
                  "type": "article"
                }
              ]
            },
            {
              "title": "Build or interpret a cohort retention table",
              "description": "Take a dataset with user signup dates and activity dates (e.g., order dates, login dates). Write a query (in SQL or Pandas) to create a cohort retention table. Rows represent the signup month (cohort), columns represent the number of months since signup (e.g., Month 0, Month 1, Month 2). The values are the percentage of users in that cohort who were active in that period. Interpret the table: which cohort has the highest retention in Month 3? Is retention improving over time? What might explain a dip in Month 2 for newer cohorts? This step teaches you to measure user retention properly, avoiding the pitfalls of overall averages.",
              "whatToSearch": "cohort analysis retention table how to build",
              "resources": [
                {
                  "title": "Cohorts",
                  "url": "https://www.clevertap.com/blog/cohort-analysis",
                  "type": "article"
                }
              ]
            }
          ],
          "resources": [
            {
              "title": "KPI examples",
              "url": "https://www.klipfolio.com/resources/kpi-examples",
              "type": "article"
            }
          ]
        },
        {
          "title": "Cohort Analysis",
          "description": "Cohort analysis groups users (or customers) by a shared start date—for example, signup month, first purchase date, or campaign attribution—and then tracks their behavior over time. A retention cohort table has cohorts as rows and time periods (e.g., month 0, 1, 2) as columns, with values showing retention rates or revenue per user. This method reveals whether retention is improving for newer cohorts, how quickly users drop off, and the impact of product changes or marketing campaigns. Unlike overall retention, which can be skewed by changes in user mix, cohort analysis separates cohort effects from calendar effects. You can build cohort tables in SQL (using GROUP BY and window functions) or in Pandas (using pivot tables). Visualize results with heatmaps or line charts by cohort. Cohort analysis is essential for subscription businesses, mobile apps, and any product where user behavior changes over time.",
          "whatToSearch": "cohort analysis retention table build interpret",
          "resources": [
            {
              "title": "Cohorts",
              "url": "https://www.clevertap.com/blog/cohort-analysis",
              "type": "article"
            }
          ]
        },
        {
          "title": "Unit Economics (LTV, CAC, Payback)",
          "description": "Unit economics measure the value and cost of a single customer. Lifetime value (LTV) is the total revenue (or profit) you expect from a customer over their entire relationship with your business. Customer acquisition cost (CAC) is the total marketing and sales cost required to acquire one paying customer. The LTV/CAC ratio indicates sustainability: a ratio above 3 is often considered healthy, meaning you earn three times what you spent to acquire the customer. Payback period is how long it takes for the cumulative revenue from a customer to cover the CAC—shorter is better for cash flow. These metrics guide decisions on marketing spend, pricing, and product investment. Compute LTV with clear definitions: over what time horizon (e.g., 12 months, 36 months), and whether you use revenue or gross profit. Segment LTV and CAC by channel, product, or customer segment to identify which groups are most profitable. Unit economics are standard in SaaS, subscription, and direct‑to‑consumer businesses.",
          "whatToSearch": "ltv cac unit economics payback period",
          "resources": []
        },
        {
          "title": "Funnel Metrics & Conversion",
          "description": "Funnel metrics track the progression of users through a series of defined stages, such as awareness → signup → activation → purchase → retention. At each stage, you compute the conversion rate: the percentage of users who move from one stage to the next. Funnel analysis reveals where drop‑off is highest, helping you identify bottlenecks and prioritize improvements. For example, a low signup‑to‑activation rate might indicate a confusing onboarding flow. Define stages clearly and consistently; use same‑period cohorts to compare funnel performance over time. Conversion can be macro (e.g., visit to purchase) or micro (e.g., click to signup). Pair funnel metrics with cohort and segment breakdowns for actionable insight—for instance, compare conversion rates by device or traffic source. Funnel analysis is widely used in e‑commerce, SaaS, and marketing analytics to optimize user journeys.",
          "whatToSearch": "funnel metrics conversion rate drop-off",
          "resources": []
        },
        {
          "title": "Reporting Best Practices",
          "description": "Good reporting is accurate, timely, and actionable. Start with a single source of truth—one data model or pipeline that all reports query—so numbers match across different dashboards and teams. Document metric definitions, refresh schedules, and any assumptions or caveats. Design reports for the audience: executives need high‑level trends, key takeaways, and exceptions; operators need detailed data, filters, and drill‑down capabilities. Include context, such as comparisons to prior periods, targets, or benchmarks. Highlight what changed and why it matters. Automate where possible (scheduled refreshes, email reports) and add alerts for thresholds (e.g., conversion drops below 5%). Regularly review reports to retire unused ones and improve the ones that drive decisions. A well‑designed report saves time and reduces confusion, helping stakeholders act confidently.",
          "whatToSearch": "reporting best practices single source of truth",
          "resources": []
        }
      ]
    },
    {
      "section": 12,
      "title": "Build Real-World Projects",
      "description": "The best way to solidify your skills and demonstrate them to employers is to build end‑to‑end projects. This section provides seven project ideas that cover the most common data analyst tasks: sales dashboards, customer churn analysis, e‑commerce conversion funnels, HR analytics, marketing ROI, civic data analysis, and financial reporting. Each project requires you to define a business question, source and clean data, perform exploratory analysis, build visualizations or dashboards, and present actionable recommendations. Choose one or two projects that align with your interests and career goals. Complete them fully, document your work with a README, and add them to your portfolio on GitHub. By the end, you will have real‑world artifacts that prove you can apply the entire data analysis lifecycle.",
      "topics": [
        {
          "title": "Sales Performance Dashboard",
          "description": "Build a dashboard that tracks sales by region, product category, and time period. You can use the Superstore dataset (widely available) or a custom CRM‑style dataset. Include key performance indicators (KPIs) such as total revenue, number of units sold, and month‑over‑month growth. Add trend charts (e.g., line chart of sales over time), a breakdown of top and bottom performing products, and a map showing sales by region. Practice using SQL or Pandas for data aggregation, and then create the dashboard in Power BI, Tableau, or Streamlit. Include interactive filters for date range, region, and product category. This project mirrors what many analyst roles do daily and is a strong portfolio piece that shows you can turn raw sales data into actionable business intelligence.",
          "whatToSearch": "sales dashboard project power bi tableau python dataset",
          "resources": []
        },
        {
          "title": "Customer Churn Analysis",
          "description": "Analyze why customers leave your business. Start by defining churn (e.g., no purchase in 90 days, subscription cancellation). Use subscription or usage data (real from a company or public datasets from Kaggle). Segment users by behavior (e.g., frequency of logins, features used) and demographics (e.g., region, plan type). Identify leading indicators of churn, such as a drop in usage, increased support tickets, or failure to use a key feature. Deliver a cohort retention view (retention table or chart), a correlation analysis of features with churn, and 3–5 actionable recommendations (e.g., 'send a re‑engagement email after 7 days of inactivity'). This project demonstrates your ability to work with retention metrics, perform segmentation, and communicate business insights that can reduce churn.",
          "whatToSearch": "customer churn analysis cohort retention python",
          "resources": []
        },
        {
          "title": "E-Commerce & Conversion Funnel",
          "description": "Map the customer journey from initial visit to final purchase. Define the stages of your funnel: sessions, product views, add‑to‑cart, checkout start, and purchase completion. Use e‑commerce or web analytics data (e.g., Google Analytics exports or sample datasets from Kaggle). Compute conversion rates between each stage, and visualize the funnel as a bar chart or a Sankey diagram. Identify the stages with the highest drop‑off and propose improvements (e.g., simplify checkout, add free shipping threshold). Also segment by traffic channel (organic, paid, social) or device type to see where different user groups struggle. This project showcases your ability to analyze user behavior, identify bottlenecks, and suggest data‑driven optimizations—skills highly valued in product and marketing analytics.",
          "whatToSearch": "e-commerce conversion funnel analysis project",
          "resources": []
        },
        {
          "title": "HR / Employee Analytics",
          "description": "Analyze employee attrition, hiring trends, or diversity metrics using public HR datasets (e.g., IBM HR Analytics on Kaggle) or anonymized synthetic data. Create visualizations for turnover rates by department, job role, tenure, or performance rating. Compute headcount trends over time, and analyze the distribution of employee demographics (age, gender, ethnicity) to assess diversity. Build a dashboard that shows key metrics such as average tenure, attrition rate, and promotion rate. Add a narrative summarizing your findings and caveats (e.g., 'Sales department has the highest attrition, primarily among employees with less than 2 years of tenure'). This project is excellent for roles in people analytics or operations and demonstrates your ability to handle sensitive data professionally.",
          "whatToSearch": "hr analytics employee attrition project dataset",
          "resources": []
        },
        {
          "title": "Marketing Campaign ROI",
          "description": "Evaluate the return on investment (ROI) of marketing campaigns. Use campaign‑level data (e.g., spend per channel, impressions, clicks, conversions) or marketing mix data. Compute simple ROI: (revenue attributed to campaign – spend) / spend. Calculate customer acquisition cost (CAC) per channel and, if you have customer lifetime value (LTV), compute the LTV/CAC ratio. Compare performance across channels (e.g., Facebook, Google Ads, email) and time periods. Create a dashboard that shows spend, conversions, and ROI by channel, and recommend budget reallocation (e.g., 'Increase spend on email marketing as it has the highest ROI'). This project shows you can link marketing data to business outcomes and make recommendations that directly affect profit.",
          "whatToSearch": "marketing campaign roi analysis project",
          "resources": []
        },
        {
          "title": "Public Data / Civic Analysis",
          "description": "Pick a public dataset from government or open data portals (e.g., census, health statistics, transportation, or environmental data). Define a clear, answerable question: 'How does life expectancy vary by region and income?' or 'What is the trend in bicycle accidents over the last decade?' Clean and explore the data, handle missing values, and create visualizations (maps, time series, bar charts). Write a one‑page summary that includes your findings, limitations, and any policy recommendations. This project highlights your ability to work with real‑world messy data, think critically about data quality, and communicate insights to non‑technical audiences—skills that are transferable to any industry.",
          "whatToSearch": "civic data analysis open government dataset project",
          "resources": []
        },
        {
          "title": "Financial / Revenue Analysis",
          "description": "Build a project around revenue or financial metrics. Use public financial datasets (e.g., SEC filings, stock price data), synthetic data, or (with permission) simplified internal data. Examples: revenue by product, segment, or region; margin analysis (gross margin, contribution margin); budget vs actual variance analysis. Create a dashboard that shows key trends, year‑over‑year growth, and top/bottom performers. Include clear definitions of how you recognize revenue and any adjustments. Deliver a report with charts and a brief commentary explaining the drivers of revenue changes and actionable recommendations (e.g., 'Focus on product line X as it has the highest margin'). This project demonstrates that you can work with money metrics and present to finance or leadership—a common requirement in many analyst roles.",
          "whatToSearch": "financial revenue analysis margin budget vs actual project",
          "resources": []
        }
      ]
    }
  ]
};
