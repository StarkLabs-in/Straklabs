export const contact = {
    email: 'sakthikgm2211@gmail.com',
    linkedin: 'https://www.linkedin.com/in/sakthivel-palanisamy-382a64176/',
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
        title: 'TLS certificates for IoT devices',
        summary: 'The platform I work on has issued an estimated 300,000 certificates since launch to help IoT devices connect securely to servers.',
        detail: 'I have spent five years working on public key infrastructure (PKI). Clients choose certificate settings and request a certificate for each device. I maintain issuance, registration, renewal and revocation through a Node.js service running on Azure Kubernetes Service (AKS) that calls AWS certificate services.',
        stack: 'Azure AKS, AWS Certificate Manager, AWS Private CA, TypeScript, Node.js',
    },
    {
        title: 'Authorization across 10 microservices',
        summary: 'I built a shared service that checks who can access each API and which resources belong to their tenant.',
        detail: 'Istio routes authorization checks from Envoy sidecars to Authservice, the TypeScript service I built. It validates tokens from Okta and uses the Rego policies I wrote for Open Policy Agent (OPA) to check roles and resource ownership. I also secured service traffic with mutual TLS (mTLS) and automated rotation of 24-hour workload certificates.',
        stack: 'Istio, Envoy, Okta OIDC, JWT, OPA, Rego',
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
            'I manage workloads across three AKS clusters and eight environments. I provision application resources and coordinate shared infrastructure changes with the platform team.',
            'I configure autoscaling, resource quotas and health probes. I use Cilium to restrict network traffic and OPA Gatekeeper to block insecure deployments.',
            'On call, I investigate failed access checks, certificate trust errors and Envoy routing failures, identify root causes and deploy hotfixes.',
            'I added static analysis, dependency checks and container scans to every push. I integrated OWASP ZAP and RESTler into CI/CD and implemented image signing and verification with Sigstore Cosign.',
            'I automated vulnerability triage using NVD and FIRST data, built MCP integrations for developers and created a React dashboard.',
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
    ['Cloud infrastructure', 'Azure AKS, ACR, Key Vault, Defender for Cloud, Private Link, AWS IAM, KMS, Secrets Manager, EC2, S3, CloudFormation'],
    ['Identity & PKI', 'AWS Certificate Manager, AWS Private CA, cert-manager, mTLS, Okta, OAuth 2.0, OIDC, JWT, OPA, Rego'],
    ['Kubernetes & delivery', 'Kubernetes, Linux, Docker, Helm, Kustomize, Istio, Envoy, Cilium, Gatekeeper, GitOps, FluxCD, GitHub Actions'],
    ['Engineering & testing', 'TypeScript, Node.js, Python, Go, Shell, React, SQL, MySQL, MongoDB, Apache JMeter, Playwright, Selenium, pytest'],
    ['Observability & response', 'Datadog, Azure Data Explorer, KQL, CloudWatch, CloudTrail, ELK Stack, security orchestration, automation and response (SOAR)'],
    ['Security automation & AI', 'SAST, DAST, OWASP ZAP, RESTler, Syft, Grype, Trivy, OSV-Scanner, Sigstore Cosign, MCP, FastMCP, LangGraph, Agent2Agent'],
];

export const awards = [
    ['2025', 'Best Performer of the Year and Best Team of the Year', 'Best Performer of the Quarter (Q2) and Best Team of the Quarter (Q3)'],
    ['2024', 'Best Performer of the Quarter and Best Team Award'],
    ['2022', 'Best Performer of the Quarter (Q1)', 'Team captain, runner-up at the Annual Business Meet'],
];
