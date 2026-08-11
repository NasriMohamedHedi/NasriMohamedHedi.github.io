
const navSlide = () => {
    const hamburger = document.querySelector('.hamburger');
    const nav = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links li');

    hamburger.addEventListener('click', () => {
        //Toggle Nav
        nav.classList.toggle('nav-active');

        //Animate Links
        navLinks.forEach((link, index) => {
            if (link.style.animation) {
                link.style.animation = ''
            } else {
                link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.5}s`;
            }
        });
        //Hamburger Animation
        hamburger.classList.toggle('toggle');
    });

}

navSlide();

const experienceContent = document.querySelector('.experience-content');

portfolioData.experience.forEach(exp => {
    const experienceItem = document.createElement('div');
    experienceItem.className = 'experience-item';

    let descriptionList = '';
    exp.description.forEach(desc => {
        descriptionList += `<li>${desc}</li>`;
    });

    experienceItem.innerHTML = `
        <h3>${exp.title}</h3>
        <h4>${exp.company} | ${exp.location}</h4>
        <p class="date">${exp.date}</p>
        <ul>
            ${descriptionList}
        </ul>
    `;
    experienceContent.appendChild(experienceItem);
});

const projectsGrid = document.querySelector('.projects-grid');

portfolioData.projects.forEach(project => {
    const projectCard = document.createElement('div');
    projectCard.className = 'project-card';

    let technologiesList = '';
    project.technologies.forEach(tech => {
        technologiesList += `<span class="tech-tag">${tech}</span>`;
    });

    projectCard.innerHTML = `
        <div class="project-image">
            <img src="${project.image}" alt="${project.title}">
        </div>
        <div class="project-content">
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <div class="project-tech">
                ${technologiesList}
            </div>
            <a href="${project.link}" class="btn" target="_blank">View Project</a>
        </div>
    `;
    projectsGrid.appendChild(projectCard);
});

const diagramNodes = document.querySelectorAll('.diagram-node');
const infoBox = document.querySelector('.diagram-info-box p');

const diagramInfo = {
    "User": "The user initiates the process by making a request through the web interface.",
    "Web Interface": "The frontend of the application, where the user interacts with the platform.",
    "API Gateway": "Receives the request from the web interface and triggers the appropriate backend service.",
    "S3": "Stores static assets and configuration files for the labs.",
    "Lambda": "Triggers the infrastructure automation workflow in response to API Gateway events.",
    "Jenkins": "Orchestrates the infrastructure deployment pipeline, running Terraform commands.",
    "Terraform": "Provisions isolated infrastructure using reusable Infrastructure-as-Code modules.",
    "AWS Infrastructure": "The underlying cloud resources, including VPCs, subnets, and security groups.",
    "EC2 / EKS": "The compute resources where the cybersecurity labs are deployed.",
    "Cybersecurity Lab": "The isolated, provisioned environment for cybersecurity testing and training."
};

diagramNodes.forEach(node => {
    node.addEventListener('mouseover', () => {
        const infoKey = node.getAttribute('data-info');
        infoBox.textContent = diagramInfo[infoKey];
    });
});

const skillsContainer = document.querySelector('.skills-container');
const skillsData = portfolioData.skills;

skillsData.categories.forEach(category => {
    const categoryElement = document.createElement('div');
    categoryElement.className = 'skill-category';

    let itemsList = '';
    category.items.forEach(item => {
        itemsList += `<div class="skill-item">${item}</div>`;
    });

    categoryElement.innerHTML = `
        <h3>${category.name}</h3>
        <div class="skills-grid">
            ${itemsList}
        </div>
    `;
    skillsContainer.appendChild(categoryElement);
});

const certificationsGrid = document.querySelector('.certifications-grid');
const certificationsData = portfolioData.certifications;

certificationsData.forEach(cert => {
    const certElement = document.createElement('div');
    certElement.className = 'certification-item';

    certElement.innerHTML = `
        <h3>${cert.name}</h3>
        <p>${cert.issuer}</p>
        <a href="${cert.link}" class="btn" target="_blank">Verify</a>
    `;
    certificationsGrid.appendChild(certElement);
});

const cvButtons = document.querySelector('.cv-buttons');
const cvData = portfolioData.cv;

cvButtons.innerHTML = `
    <a href="${cvData.cybersecurity}" class="btn" target="_blank">Cybersecurity CV</a>
    <a href="${cvData.devops}" class="btn" target="_blank">DevOps CV</a>
`;

const contactContent = document.querySelector('.contact-content');
const contactData = portfolioData.contact;

contactContent.innerHTML = `
    <p>Email: <a href="mailto:${contactData.email}">${contactData.email}</a></p>
    <p>LinkedIn: <a href="${contactData.linkedin}" target="_blank">${contactData.linkedin}</a></p>
    <p>GitHub: <a href="${contactData.github}" target="_blank">${contactData.github}</a></p>
    <p>Location: ${contactData.location}</p>
    <p class="cta">Open to international opportunities and relocation.</p>
`;

const themeToggle = document.getElementById('theme-toggle');
const htmlEl = document.documentElement;

const savedTheme = localStorage.getItem('theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

if (savedTheme) {
    htmlEl.setAttribute('data-theme', savedTheme);
    themeToggle.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
} else if (prefersDark) {
    htmlEl.setAttribute('data-theme', 'dark');
    themeToggle.textContent = '☀️';
} else {
    htmlEl.setAttribute('data-theme', 'light');
    themeToggle.textContent = '🌙';
}

themeToggle.addEventListener('click', () => {
    const currentTheme = htmlEl.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    htmlEl.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    themeToggle.textContent = newTheme === 'dark' ? '☀️' : '🌙';
});

function reveal() {
    var reveals = document.querySelectorAll(".reveal");

    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = reveals[i].getBoundingClientRect().top;
        var elementVisible = 150;

        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("active");
        } else {
            reveals[i].classList.remove("active");
        }
    }
}

window.addEventListener("scroll", reveal);

// To reveal elements on load
reveal();