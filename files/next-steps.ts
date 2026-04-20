import { RoadmapGoalId } from '@/types/roadmap';

interface NextRoadmapLink {
    /** Slug from `roadmaps` map (used to build `/roadmaps/:slug` links). */
    slug: string;
    /** Human‑readable label to show in UI. */
    label: string;
}

/**
 * Goal-based suggestions for "What to learn next?".
 * Keyed by global goal IDs (e.g. frontend-dev, backend-dev).
 */
export const NEXT_STEPS_BY_GOAL: Record<RoadmapGoalId, NextRoadmapLink[]> = {
    // Become Frontend Developer
    'frontend-dev': [
        { slug: 'html', label: 'HTML Roadmap' },
        { slug: 'css', label: 'CSS Roadmap' },
        { slug: 'javascript', label: 'JavaScript Roadmap' },
        { slug: 'react', label: 'React Roadmap' },
        { slug: 'frontend', label: 'Frontend Roadmap' },
        { slug: 'typescript', label: 'TypeScript Roadmap' },
    ],

    // Become Backend Developer
    'backend-dev': [
        { slug: 'javascript', label: 'JavaScript Roadmap' },
        { slug: 'nodejs', label: 'Node.js Roadmap' },
        { slug: 'java', label: 'Java Roadmap' },
        { slug: 'spring-boot', label: 'Spring Boot Roadmap' },
        { slug: 'sql', label: 'SQL Roadmap' },
        { slug: 'backend', label: 'Backend Roadmap' },
        { slug: 'system-design', label: 'System Design Roadmap' },
    ],

    // Become Full‑Stack Developer
    'fullstack-dev': [
        { slug: 'html', label: 'HTML Roadmap' },
        { slug: 'css', label: 'CSS Roadmap' },
        { slug: 'javascript', label: 'JavaScript Roadmap' },
        { slug: 'react', label: 'React Roadmap' },
        { slug: 'nodejs', label: 'Node.js Roadmap' },
        { slug: 'sql', label: 'SQL Roadmap' },
        { slug: 'frontend', label: 'Frontend Roadmap' },
        { slug: 'backend', label: 'Backend Roadmap' },
        { slug: 'system-design', label: 'System Design Roadmap' },
    ],

    // Become Mobile App Developer (iOS / Android native)
    'mobile-dev': [
        { slug: 'kotlin', label: 'Kotlin Roadmap' },
        { slug: 'android', label: 'Android Roadmap' },
        { slug: 'swift-ui', label: 'SwiftUI Roadmap' },
        { slug: 'ios', label: 'iOS Roadmap' },
    ],

    // Become Data Analyst
    'data-analyst': [
        { slug: 'sql', label: 'SQL Roadmap' },
        { slug: 'python', label: 'Python Roadmap' },
        { slug: 'powerbi', label: 'Power BI Roadmap' },
        { slug: 'data-analyst', label: 'Data Analyst Roadmap' },
    ],

    // Become Data Engineer
    'data-engineer': [
        { slug: 'sql', label: 'SQL Roadmap' },
        { slug: 'python', label: 'Python Roadmap' },
        { slug: 'golang', label: 'Golang Roadmap' },
        { slug: 'backend', label: 'Backend Roadmap' },
        { slug: 'system-design', label: 'System Design Roadmap' },
    ],

    // Become Machine Learning Engineer
    'ml-engineer': [
        { slug: 'python', label: 'Python Roadmap' },
        { slug: 'sql', label: 'SQL Roadmap' },
        { slug: 'ai-engineer', label: 'AI Engineer Roadmap' },
        { slug: 'mlops', label: 'MLOps Roadmap' },
    ],

    // Crack Frontend Interviews
    'frontend-interviews': [
        { slug: 'frontend', label: 'Frontend Roadmap' },
        { slug: 'javascript', label: 'JavaScript Roadmap' },
        { slug: 'react', label: 'React Roadmap' },
        { slug: 'system-design', label: 'System Design Roadmap' },
    ],

    // Crack Backend Interviews
    'backend-interviews': [
        { slug: 'backend', label: 'Backend Roadmap' },
        { slug: 'java', label: 'Java Roadmap' },
        { slug: 'nodejs', label: 'Node.js Roadmap' },
        { slug: 'python', label: 'Python Roadmap' },
        { slug: 'sql', label: 'SQL Roadmap' },
        { slug: 'system-design', label: 'System Design Roadmap' },
    ],

    // Crack Data / Analytics Interviews
    'data-interviews': [
        { slug: 'data-analyst', label: 'Data Analyst Roadmap' },
        { slug: 'sql', label: 'SQL Roadmap' },
        { slug: 'python', label: 'Python Roadmap' },
        { slug: 'powerbi', label: 'Power BI Roadmap' },
    ],
};

/**
 * Generic "what to learn next" suggestions for each roadmap,
 * used when no goal has been set.
 */
export const NEXT_STEPS_BY_ROADMAP: Record<string, NextRoadmapLink[]> = {
    html: [
        { slug: 'css', label: 'CSS Roadmap' },
        { slug: 'javascript', label: 'JavaScript Roadmap' },
        { slug: 'frontend', label: 'Frontend Roadmap' },
    ],
    css: [
        { slug: 'javascript', label: 'JavaScript Roadmap' },
        { slug: 'react', label: 'React Roadmap' },
        { slug: 'frontend', label: 'Frontend Roadmap' },
    ],
    javascript: [
        { slug: 'react', label: 'React Roadmap' },
        { slug: 'frontend', label: 'Frontend Roadmap' },
        { slug: 'nodejs', label: 'Node.js Roadmap' },
    ],
    react: [
        { slug: 'frontend', label: 'Frontend Roadmap' },
        { slug: 'nextjs', label: 'Next.js Roadmap' },
        { slug: 'typescript', label: 'TypeScript Roadmap' },
    ],
    frontend: [
        { slug: 'backend', label: 'Backend Roadmap' },
        { slug: 'system-design', label: 'System Design Roadmap' },
        { slug: 'typescript', label: 'TypeScript Roadmap' },
    ],
    backend: [
        { slug: 'system-design', label: 'System Design Roadmap' },
        { slug: 'sql', label: 'SQL Roadmap' },
        { slug: 'nodejs', label: 'Node.js Roadmap' },
        { slug: 'java', label: 'Java Roadmap' },
    ],
    nodejs: [
        { slug: 'backend', label: 'Backend Roadmap' },
        { slug: 'system-design', label: 'System Design Roadmap' },
        { slug: 'sql', label: 'SQL Roadmap' },
    ],
    python: [
        { slug: 'backend', label: 'Backend Roadmap' },
        { slug: 'data-analyst', label: 'Data Analyst Roadmap' },
        { slug: 'mlops', label: 'MLOps Roadmap' },
        { slug: 'ai-engineer', label: 'AI Engineer Roadmap' },
    ],
    sql: [
        { slug: 'backend', label: 'Backend Roadmap' },
        { slug: 'data-analyst', label: 'Data Analyst Roadmap' },
        { slug: 'powerbi', label: 'Power BI Roadmap' },
    ],
    java: [
        { slug: 'spring-boot', label: 'Spring Boot Roadmap' },
        { slug: 'backend', label: 'Backend Roadmap' },
        { slug: 'system-design', label: 'System Design Roadmap' },
    ],
    'spring-boot': [
        { slug: 'backend', label: 'Backend Roadmap' },
        { slug: 'system-design', label: 'System Design Roadmap' },
    ],
    'system-design': [
        { slug: 'backend', label: 'Backend Roadmap' },
        { slug: 'frontend', label: 'Frontend Roadmap' },
    ],
    kotlin: [
        { slug: 'android', label: 'Android Roadmap' },
        { slug: 'backend', label: 'Backend Roadmap' },
    ],
    android: [
        { slug: 'kotlin', label: 'Kotlin Roadmap' },
        { slug: 'backend', label: 'Backend Roadmap' },
        { slug: 'system-design', label: 'System Design Roadmap' },
    ],
    ios: [
        { slug: 'swift-ui', label: 'SwiftUI Roadmap' },
        { slug: 'backend', label: 'Backend Roadmap' },
    ],
    'swift-ui': [
        { slug: 'ios', label: 'iOS Roadmap' },
        { slug: 'backend', label: 'Backend Roadmap' },
    ],
    angular: [
        { slug: 'frontend', label: 'Frontend Roadmap' },
        { slug: 'typescript', label: 'TypeScript Roadmap' },
    ],
    powerbi: [
        { slug: 'data-analyst', label: 'Data Analyst Roadmap' },
        { slug: 'sql', label: 'SQL Roadmap' },
    ],
    golang: [
        { slug: 'backend', label: 'Backend Roadmap' },
        { slug: 'system-design', label: 'System Design Roadmap' },
    ],
    nextjs: [
        { slug: 'react', label: 'React Roadmap' },
        { slug: 'frontend', label: 'Frontend Roadmap' },
        { slug: 'typescript', label: 'TypeScript Roadmap' },
    ],
    ruby: [
        { slug: 'backend', label: 'Backend Roadmap' },
        { slug: 'system-design', label: 'System Design Roadmap' },
    ],
    'ai-engineer': [
        { slug: 'python', label: 'Python Roadmap' },
        { slug: 'mlops', label: 'MLOps Roadmap' },
    ],
    mlops: [
        { slug: 'python', label: 'Python Roadmap' },
        { slug: 'ai-engineer', label: 'AI Engineer Roadmap' },
    ],
    'data-analyst': [
        { slug: 'sql', label: 'SQL Roadmap' },
        { slug: 'python', label: 'Python Roadmap' },
        { slug: 'powerbi', label: 'Power BI Roadmap' },
    ],
    typescript: [
        { slug: 'react', label: 'React Roadmap' },
        { slug: 'frontend', label: 'Frontend Roadmap' },
        { slug: 'backend', label: 'Backend Roadmap' },
    ],
};

