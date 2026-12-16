export const contact = {
    email: 'sakthikgm2211@gmail.com',
    linkedin: 'https://in.linkedin.com/in/sakthivel-palanisamy-382a64176',
    github: 'https://github.com/StarkLabs-in/Straklabs',
    resume: '/resume.pdf',
};

export const navigation = [
    { id: 'about', label: 'Overview' },
    { id: 'work', label: 'Work' },
    { id: 'experience', label: 'Experience' },
    { id: 'skills', label: 'Skills' },
    { id: 'background', label: 'Education & awards' },
    { id: 'contact', label: 'Contact' },
];

export const projects = [
    {
        title: 'Authorization across 10 microservices',
        summary: 'I built the authorization layer and configured how services communicate on Kubernetes.',
        detail: 'I configured Istio sidecars to manage traffic between services and used Authservice and Open Policy Agent (OPA) for authorization. I also enforced admission policies with Gatekeeper to prevent insecure workloads from being deployed.',
        stack: 'Kubernetes, Istio, Authservice, OPA, Gatekeeper',
    },
    {
        title: 'Weekly security updates and release checks',
        summary: 'An automated workflow finds vulnerable packages, installs fixes and deploys rebuilt images. More than 4,000 API tests check each deployment.',
        detail: 'Every Sunday, a GitHub Actions workflow inventories packages with Syft and scans them with Grype. When a fix is available, the workflow updates the package, rebuilds the image and deploys it for testing. I built both a web interface for testing all our backend APIs and the Apache JMeter suite that verifies deployments. Production releases require human approval.',
        stack: 'GitHub Actions, Syft, Grype, Docker, Apache JMeter',
    },
    {
        title: 'Audit evidence in one week',
        summary: 'One person can now collect and verify logs in a week. The work used to take two people months.',
        detail: 'I used Selenium to automate log downloads from Azure Data Explorer. That left one person to verify the evidence and saved nearly $1,000.',
        stack: 'Azure Data Explorer, Selenium',
    },
    {
        title: 'One integration for GitHub and Atlassian',
        summary: 'I combined two Model Context Protocol (MCP) servers so clients can reach both toolsets through a single endpoint.',
        detail: 'I built a FastMCP gateway to coordinate requests and manage API keys centrally. I also developed a TypeScript MCP client that lets language models search CVE records and run vulnerability scans.',
        stack: 'TypeScript, FastMCP, GitHub, Atlassian',
    },
];

export const jobs = [
    {
        role: 'Senior Software Engineer',
        employer: 'Sony India Software Centre',
        city: 'Bengaluru',
        dates: 'Jun 2023 – Present',
        points: [
            'I manage traffic and access control across 10 Kubernetes microservices using Istio, Authservice and OPA.',
            'My GitHub Actions workflows check every push for vulnerabilities. They run static analysis, scan dependencies and containers, and test running applications with OWASP ZAP. I also implemented image signing and verification with Sigstore Cosign.',
            'I automated vulnerability triage using data from NVD and FIRST, built MCP integrations for developer tools and developed a dashboard in React.',
        ],
    },
    {
        role: 'Software Engineer',
        employer: 'Sony India Software Centre',
        city: 'Bengaluru',
        dates: 'Oct 2020 – Jun 2023',
        points: [
            'I built REST APIs in Node.js and Express, centralized authentication and authorization with OAuth 2.0 and JWT, and automated Kubernetes deployments with FluxCD.',
            'I automated browser and API tests with Selenium, Playwright, pytest and Apache JMeter. The post-deployment suite now runs more than 4,000 test cases.',
            'My first projects used OpenCV and Darknet to detect unusual activity in video and reduce storage of empty footage.',
        ],
    },
    {
        role: 'Intern',
        employer: 'Altran',
        city: 'Chennai',
        dates: 'Jan 2020 – May 2020',
        points: ['I learned to automate browser tests with Selenium and later applied that experience to audit log collection at Sony.'],
    },
];

export const skills = [
    ['Platform engineering', 'Kubernetes, Docker, Istio, Cilium, GitOps, FluxCD, GitHub Actions, AWS, Azure, Linux, ELK Stack'],
    ['Security', 'Authservice, OPA, Rego, Gatekeeper, SAST, DAST, OWASP ZAP, Syft, Grype, Trivy, OSV-Scanner, Sigstore Cosign'],
    ['Languages & build tools', 'TypeScript, Python, Go, C++, SQL, Shell, Git, Make, CMake, Bazel'],
    ['Full stack development', 'React, Angular, Node.js, Express, FastAPI, MySQL, MongoDB'],
    ['Testing & automation', 'Apache JMeter, Playwright, Selenium, pytest, RESTler'],
    ['AI & machine learning', 'MCP, FastMCP, LangGraph, Agent2Agent, PyTorch, TensorFlow, OpenCV, Darknet'],
];

export const awards = [
    ['2025', 'Best Performer of the Year and Best Team of the Year', 'Best Performer of the Quarter (Q2) and Best Team of the Quarter (Q3)'],
    ['2024', 'Best Performer of the Quarter and Best Team Award'],
    ['2022', 'Best Performer of the Quarter (Q1)', 'Team captain, runner-up at the Annual Business Meet'],
];
