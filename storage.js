const STORAGE_KEY = 'pro_resume_data';

const defaultResumeData = {
    personal: {
        fullName: "Alex Morgan",
        jobTitle: "Senior Software Engineer",
        email: "alex.morgan@example.com",
        phone: "+1 (555) 234-5678",
        address: "San Francisco, CA",
        linkedin: "linkedin.com/in/alexmorgan",
        github: "github.com/alexmorgan",
        photo: "",
        objective: "Passionate software engineer with over 5 years of experience building scalable web applications, optimizing backend architectures, and leading high-performing cross-functional teams."
    },
    education: [
        {
            college: "University of California, Berkeley",
            degree: "Bachelor of Science",
            specialization: "Computer Science",
            year: "2016 - 2020",
            score: "3.8 GPA"
        }
    ],
    skills: {
        techSkills: "JavaScript, React, Node.js, TypeScript, GraphQL, REST APIs",
        progLanguages: "JavaScript, Python, C++, HTML5/CSS3",
        softSkills: "Team Leadership, Agile/Scrum, Communication, Time Management",
        tools: "Git, Docker, AWS, Webpack, Jest"
    },
    experience: [
        {
            company: "TechCorp Solutions",
            role: "Frontend Developer",
            startDate: "Jan 2021",
            endDate: "Present",
            description: "• Developed responsive UI components using React and Tailwind CSS.\n• Improved website load speed by 35% through image optimization and lazy loading.\n• Collaborated with UX/UI designers to ensure seamless user experiences."
        }
    ],
    projects: [
        {
            title: "E-Commerce Analytics Dashboard",
            tech: "React, Node.js, Chart.js",
            link: "github.com/alexmorgan/ecommerce-dash",
            description: "Built a full-stack real-time analytics dashboard to track customer purchases, conversion rates, and revenue metrics with custom report generation."
        }
    ],
    certifications: [
        {
            name: "AWS Certified Solutions Architect",
            org: "Amazon Web Services",
            year: "2023",
            details: "Credential ID: AWS-983211 - Validated technical expertise in designing distributed systems on AWS."
        }
    ],
    activeTemplate: "template-modern"
};

// Global state object
let resumeData = loadDataFromStorage();

function loadDataFromStorage() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
        try {
            return JSON.parse(saved);
        } catch (error) {
            console.error("Failed to parse saved resume data:", error);
        }
    }
    return JSON.parse(JSON.stringify(defaultResumeData));
}

function saveToStorage() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(resumeData));
}

function resetStorage() {
    localStorage.removeItem(STORAGE_KEY);
    location.reload();
}