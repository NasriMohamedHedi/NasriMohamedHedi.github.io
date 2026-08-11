const portfolioData = {
    name: "Mohamed Hedi Nasri",
    professionalPositioning: "Cloud & DevSecOps Engineer | Cybersecurity Engineer | DevOps / Infrastructure Engineer",
    location: "Tunisia",
    heroHeadline: "Cloud & DevSecOps Engineer",
    heroSupportingText: "Designing, automating, and securing modern cloud infrastructure, platforms, and cybersecurity environments.",
    about: {
        title: "About Me",
        description: "I am a Cloud & DevSecOps Engineer with a passion for building and securing scalable, resilient, and automated infrastructure. With a strong foundation in network engineering and cybersecurity, I specialize in cloud-native technologies, infrastructure as code, and security best practices. I am driven by the challenge of solving complex problems and continuously learning in the ever-evolving landscape of cloud and security."
    },
    contact: {
        email: "mnasrimohamedhedi@gmail.com",
        linkedin: "https://www.linkedin.com/in/nasrimohamedhedi/",
        github: "https://github.com/NasriMohamedHedi",
        location: "Tunisia"
    },
    experience: [
        {
            title: "Cloud Security & DevSecOps Engineer",
            company: "The SamurAI",
            location: "Remote — United States",
            date: "June 2025 – July 2026",
            project: "ApolloDojo",
            description: [
                "Designed and implemented ApolloDojo, an AWS-based Cloud Security Lab-as-a-Service platform.",
                "Automatically provisions isolated cybersecurity testing environments.",
                "Event-driven workflow using API Gateway, S3, Lambda, Jenkins and Terraform.",
                "Provisioning time reduced from approximately 45 minutes to under 5 minutes.",
                "20+ reusable Terraform modules.",
                "AWS infrastructure included EC2, EKS, VPC, Security Groups, IAM and monitoring.",
                "Infrastructure isolation using dedicated Terraform state, remote S3 state, IAM controls and resource-level separation.",
                "Automated cybersecurity attack scenarios across web, network, system and AI environments using AWS Systems Manager.",
                "Used CloudWatch for monitoring/logging.",
                "Used Docker, Kubernetes, Ansible and Packer."
            ]
        },
        {
            title: "DevOps & Infrastructure Engineering Intern",
            company: "University Laboratory — ISIMa",
            location: "Mahdia, Tunisia",
            date: "February 2023 – June 2023",
            description: [
                "Automated VM provisioning.",
                "Kubernetes cluster deployment.",
                "Terraform.",
                "Packer.",
                "Ansible.",
                "Proxmox.",
                "Kubernetes RBAC.",
                "Resource quotas.",
                "Network policies.",
                "Automated patching.",
                "Prometheus.",
                "Grafana.",
                "CI/CD."
            ]
        }
    ],
    projects: [
        {
            title: "ApolloDojo — Cloud Security Lab-as-a-Service",
            description: "An AWS-based platform that automatically provisions isolated cybersecurity testing environments. It features an event-driven workflow using API Gateway, S3, Lambda, Jenkins, and Terraform, reducing provisioning time from 45 minutes to under 5. The infrastructure is built with over 20 reusable Terraform modules, encompassing EC2, EKS, VPC, and IAM, with robust isolation and monitoring. It also automates attack scenarios using AWS Systems Manager.",
            technologies: ["AWS", "Terraform", "Jenkins", "Lambda", "API Gateway", "S3", "Docker", "Kubernetes", "Ansible", "Packer"],
            link: "#",
            image: "assets/images/projects/apolloguard.png"
        },
        {
            title: "Healthcare SOC & Threat Detection Platform",
            description: "A comprehensive Security Operations Center (SOC) for a healthcare environment, focusing on threat detection and incident response. The platform integrates Wazuh, ELK, and Suricata for SIEM and IDS/IPS capabilities, with Shuffle SOAR, TheHive, and Cortex for automated response. It adheres to HIPAA-related security principles and includes network segmentation and honeypots for enhanced security.",
            technologies: ["Wazuh", "ELK", "Suricata", "Shuffle SOAR", "TheHive", "Cortex", "MISP", "pfSense", "OPNsense", "Zabbix", "Grafana", "T-Pot"],
            link: "#",
            image: "assets/images/projects/soc.png"
        },
        {
            title: "IAM & Active Directory Security",
            description: "A project focused on hardening Active Directory and implementing a centralized Identity and Access Management (IAM) solution. It involved configuring Keycloak for Single Sign-On (SSO) and Multi-Factor Authentication (MFA), implementing granular Role-Based Access Control (RBAC), and using PingCastle for security assessments. The solution enforces the principle of least privilege and automates identity synchronization.",
            technologies: ["Active Directory", "Keycloak", "GPO", "PingCastle", "RBAC", "SSO", "MFA"],
            link: "#",
            image: "assets/images/projects/iam.png"
        },
        {
            title: "Kubernetes & Infrastructure Security",
            description: "An infrastructure project to automate the deployment and security of Kubernetes clusters. It uses Terraform and Ansible for provisioning and configuration, Packer for creating secure base images, and cloud-init for initial setup. The project enforces security through RBAC, network policies, and resource quotas, with comprehensive monitoring and a CI/CD pipeline for automated updates.",
            technologies: ["Kubernetes", "Terraform", "Ansible", "Packer", "Proxmox", "cloud-init", "Docker"],
            link: "#",
            image: "assets/images/projects/k8s.png"
        }
    ],
    skills: {
        title: "Technical Skills",
        categories: [
            {
                name: "Cloud & Virtualization",
                items: ["AWS", "Proxmox", "EC2", "EKS", "VPC", "S3", "Lambda", "IAM", "API Gateway", "Systems Manager"]
            },
            {
                name: "Infrastructure as Code & Automation",
                items: ["Terraform", "Ansible", "Packer", "Jenkins", "cloud-init"]
            },
            {
                name: "Containers & Orchestration",
                items: ["Docker", "Kubernetes"]
            },
            {
                name: "Security & SIEM",
                items: ["Wazuh", "ELK", "Suricata", "Active Directory", "Keycloak", "pfSense", "OPNsense", "PingCastle", "T-Pot"]
            },
            {
                name: "SOAR & Incident Response",
                items: ["Shuffle SOAR", "TheHive", "Cortex", "MISP"]
            },
            {
                name: "Monitoring & Logging",
                items: ["Prometheus", "Grafana", "Zabbix", "CloudWatch"]
            }
        ]
    },
    certifications: [
        {
            name: "NIST SP 800-61 Incident Response: Detection to Recovery",
            issuer: "Coursera",
            link: "#"
        },
        {
            name: "Metasploit from Scratch",
            issuer: "Udemy",
            link: "#"
        },
        {
            name: "Cyber Kill Chain",
            issuer: "Coursera",
            link: "#"
        },
        {
            name: "Kubernetes with Helm",
            issuer: "Udemy",
            link: "#"
        },
        {
            name: "Advanced Python Course",
            issuer: "Udemy",
            link: "#"
        },
        {
            name: "VMware vSphere Mastery",
            issuer: "Udemy",
            link: "#"
        }
    ],
    cv: {
        cybersecurity: "assets/cv/Mohamed_Hedi_Nasri_Cybersecurity.pdf",
        devops: "assets/cv/Mohamed_Hedi_Nasri_DevOps.pdf"
    }
};