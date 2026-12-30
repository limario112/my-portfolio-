/*
  ADD A PROJECT:
  1. Copy one project object below and paste it inside the projects array.
  2. Put your screenshot file(s) in the assets folder.
  3. Set the image path, title, description and technologies.
  4. Save script.js and refresh the portfolio.
*/
const projects = [
  {
    title: "TUTOR237",
    category: "EDTECH · WEB APPLICATION",
    description: "A tutoring marketplace concept connecting parents and guardians with tutors for primary and secondary students in Cameroon. The platform is designed around tutor discovery, account registration and tutor administration.",
    technologies: ["Web development", "JavaScript", "MongoDB", "Node.js"],
    screenshots: [
      { src: "assets/tutor237-home.png", alt: "TUTOR237 marketplace homepage" },
      { src: "assets/tutor237-admin.png", alt: "TUTOR237 tutor administration screen" },
      { src: "assets/tutor237-register.png", alt: "TUTOR237 account registration screen" }
    ],
    link: ""
  },
  {
    title: "ZENO",
    category: "ARTIFICIAL INTELLIGENCE · PERSONAL ASSISTANT",
    description: "A personal desktop AI assistant concept with an interface for AI conversations, voice interaction, memory management and PC command workflows. The project uses Gemini as its AI engine and MongoDB for memory.",
    technologies: ["Python", "Flask", "Gemini API", "MongoDB", "HTML/CSS/JS"],
    screenshots: [
      { src: "assets/zeno-dashboard.png", alt: "ZENO assistant dashboard" },
      { src: "assets/zeno-chat.png", alt: "ZENO AI conversation workspace" }
    ],
    link: ""
  },
  {
    title: "MERRY & BRIGHT",
    category: "E-COMMERCE · CREATIVE WEB PROJECT",
    description: "A festive gift-shopping website concept featuring curated gift collections, product browsing and an order-request experience.",
    technologies: ["HTML", "CSS", "JavaScript", "Responsive design"],
    screenshots: [
      { src: "assets/merry-bright-home.png", alt: "Merry and Bright homepage" },
      { src: "assets/merry-bright-catalog.png", alt: "Merry and Bright gift catalog" },
      { src: "assets/merry-bright-order.png", alt: "Merry and Bright order request form" }
    ],
    link: ""
  }
];

const projectList = document.getElementById("projectList");
let activeImages = [];
let activeIndex = 0;

function renderProjects() {
  projectList.innerHTML = projects.map((project, projectIndex) => {
    const shots = project.screenshots.map((shot, shotIndex) => `
      <button class="shot" type="button" data-project="${projectIndex}" data-shot="${shotIndex}" aria-label="View ${project.title} screenshot ${shotIndex + 1}">
        <img src="${shot.src}" alt="${shot.alt}" loading="lazy">
      </button>`).join("");
    const tech = project.technologies.map(item => `<span>${item}</span>`).join("");
    const link = project.link
      ? `<a class="project-link" href="${project.link}" target="_blank" rel="noopener noreferrer">Visit project <span>↗</span></a>`
      : `<span class="project-link">Project preview <span>↗</span></span>`;
    return `<article class="project-card">
      <div class="project-visual">${shots}</div>
      <div class="project-info">
        <span class="project-tag">${project.category}</span>
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <div class="tech-list">${tech}</div>
        ${link}
      </div>
    </article>`;
  }).join("");
}

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");

function showImage(index) {
  activeIndex = (index + activeImages.length) % activeImages.length;
  const shot = activeImages[activeIndex];
  lightboxImage.src = shot.src;
  lightboxImage.alt = shot.alt;
  lightboxCaption.textContent = `${activeIndex + 1} of ${activeImages.length} · ${shot.alt}`;
}
projectList.addEventListener("click", event => {
  const button = event.target.closest(".shot");
  if (!button) return;
  const project = projects[Number(button.dataset.project)];
  activeImages = project.screenshots;
  showImage(Number(button.dataset.shot));
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
});
function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
}
document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
document.getElementById("lightboxPrev").addEventListener("click", () => showImage(activeIndex - 1));
document.getElementById("lightboxNext").addEventListener("click", () => showImage(activeIndex + 1));
lightbox.addEventListener("click", event => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", event => {
  if (!lightbox.classList.contains("open")) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowLeft") showImage(activeIndex - 1);
  if (event.key === "ArrowRight") showImage(activeIndex + 1);
});

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();
renderProjects();
