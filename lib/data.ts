export interface Experience {
    title: string;
    company: string;
    description: string;
    date: string;
    link: string;
}

export interface Education {
    school: string;
    schoolLink: string;
    startDate: string;
    endDate: string;
    degreeType: string;
    major: string;
    minor: string;
}

export interface Certification {
    name: string;
    link: string;
}

export interface AboutMe {
    paragraph1: string;
}

export interface Socials {
    ig: string;
    github: string;
    linkedin: string;
    email: string;
}

export const experiencesData: readonly Experience[] = [
    {
        title: "Technology Asset Systems Manager",
        company: "Smartsheet",
        description: ``,
        date: "August 2026 - Present",
        link: "www.smartsheet.com"
    },
    {
        title: "Sr. Technology Asset Specialist",
        company: "Smartsheet",
        description: `Lead global technology asset management operations across multiple regions, overseeing
        the complete lifecycle of hardware and software assets for enterprise-scale deployments while driving
        strategic initiatives in license optimization and compliance. Architect and implement automated asset
        tracking systems and tooling solutions that enhance visibility, accuracy, and operational efficiency,
        leveraging data analysis and reporting frameworks to provide actionable insights for stakeholder
        decision-making. Collaborate cross-functionally with IT, Finance, Procurement, and business units to
        streamline asset management processes, improve vendor relationships, and implement scalable solutions
        using industry-leading platforms, with a focus on continuous process improvement through automation to
        reduce manual overhead and increase data accuracy across global operations.
        `,
        date: "February 2026 - August 2026",
        link: "www.smartsheet.com"
    },
    {
        title: "IT Asset Manager",
        company: "Smartsheet",
        description: `I oversee the complete lifecycle of technology assets from procurement through disposal,
            ensuring accurate inventory tracking and optimal resource utilization across the organization.
            My responsibilities include maintaining detailed asset databases, managing software licensing
            compliance, coordinating hardware deployments and refreshes, and developing policies that align
            IT investments with business objectives. I analyze asset performance data to inform budgeting
            decisions, identify cost-saving opportunities, and ensure regulatory compliance while minimizing
            risk exposure through proper documentation and audit-ready reporting.`,
        date: "October 2025 - February 2026",
        link: "www.smartsheet.com"
    },
    {
        title: "Freelance Software Engineer",
        company: "Self-Employed",
        description: `Designed, developed, and maintained custom web applications for small-mid size companies.`,
        date: "November 2023 - Present",
        link: "www.nassuel.com/freelancing"
    },
    {
        title: "Software Engineer",
        company: "T-Mobile",
        description: `Full-stack developer, occasionally stepped into data engineering and data science.
             Owned multiple applications end-to-end concurrently. Created and maintained applications
             which behaved as SaaS, PaaS, and IaaS. Pipelines and workflows handling over a million rows
             daily.`,
        date: "July 2019 - June 2023",
        link: "www.t-mobile.com"
    },
    {
        title: "Software Engineer Intern",
        company: "T-Mobile",
        description: `Designed and developed custom web applications and databases to drive business success
             and meet corporate objectives. Implemented new system functionality and streamlining internal
             processes in an agile development model.`,
        date: "February 2019 - June 2019",
        link: "www.t-mobile.com"
    },
    {
        title: "Business Intelligence Intern",
        company: "T-Mobile",
        description: `Operated as a Business Intelligence Manager to design, develop, improve, and support BI
             information and processes, supply chain procedures, and contract negotiations.`,
        date: "June 2018 - February 2019",
        link: "www.t-mobile.com"
    },
    {
        title: "Hardware Engineer, Student",
        company: "Chelan County PUD",
        description: `Delivered proof of concept of a hydroelectric unit data acquisition and transmission system.
             The system was comprised of a temperature, strain, conductivity, and accelerometer sensors connected
             to an embedded system for installation on the rotor of a hydroelectric turbine-generator, and transmit
             collected data wirelessly.`,
        date: "October 2018 - June 2019",
        link: "www.chelanpud.org/"
    }
];

export const educationData: readonly Education[] = [
    {
        school: "Seattle University",
        schoolLink: "seattleu.edu",
        startDate: "2025",
        endDate: "2027",
        degreeType: "Master of Science",
        major: "Computer Science, Software Engineering specialization",
        minor: ""
    },
    {
        school: "Seattle University",
        schoolLink: "seattleu.edu",
        startDate: "2017",
        endDate: "2019",
        degreeType: "Bachelor of Science",
        major: "Electrical Engineering, Computer Engineering specialization",
        minor: "Computer Science"
    },
    {
        school: "Everett Community College",
        schoolLink: "everettcc.edu",
        startDate: "2015",
        endDate: "2017",
        degreeType: "Associate of Science",
        major: "Electrical/Electronic Engineering",
        minor: ""
    }
];

export const certificationData: readonly Certification[] = [
    {
        name: "Software Engineer",
        link: "www.hackerrank.com/certificates/009db8cf9566"
    },
    {
        name: "Frontend Developer (React)",
        link: "www.hackerrank.com/certificates/a1c66db849c0"
    },
    {
        name: "Intermediate SQL: Data Reporting and Analysis",
        link: "www.linkedin.com/learning/certificates/7d3603e4a8ea664a526486b260bff6bb91a05fff222160620283ad01a3cbea5f"
    },
    {
        name: "(2nd Edition) Dante Level 1 - English",
        link: "www.getdante.com/resources/training/dante-certification-program"
    }
];

export const aboutMe: AboutMe = {
    paragraph1: `With a deep passion for programming, I thrive on the challenge of building complex web applications.
    My experience as a full-stack developer encompasses both front-end and back-end development, allowing me to craft
    seamless user experiences from the ground up. I particularly relish the intricate details of the back-end,
    meticulously constructing the underlying architecture that powers a web application.`
};

export const socials: Socials = {
    ig: "www.instagram.com/godspeed.pictura",
    github: "github.com/nassuel",
    linkedin: "www.linkedin.com/in/nassuelvc",
    email: "valeranassuel@gmail.com"
};
