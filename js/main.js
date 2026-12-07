
async function loadJSON(path) {
  const response = await fetch(path);

  if (!response.ok) {
    throw new Error(`Could not load ${path}`);
  }

  return response.json();
}

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function renderSkills(data) {
  const container = document.getElementById("skills-container");

  container.innerHTML = data.categories.map(category => `
    <div class="skill-category">
      <h3>${escapeHTML(category.name)}</h3>
      <div class="card-grid">
        ${category.skills.map(skill => `
          <article class="card">
            <h4>${escapeHTML(skill.name)}</h4>
            <p class="meta">${escapeHTML(skill.level)}</p>
            <p>${escapeHTML(skill.description)}</p>
          </article>
        `).join("")}
      </div>
    </div>
  `).join("");
}

function renderExperience(data) {
  const container = document.getElementById("experience-container");

  const experiences = [
    ...(data.professional_experience || []),
    ...(data.research_experience || [])
  ];

  container.innerHTML = experiences.map(item => `
    <article class="card experience-card">
      <p class="meta">${escapeHTML(item.role)}</p>
      <h3>${escapeHTML(item.organization || item.type || "")}</h3>
      ${item.affiliation
        ? `<p>${escapeHTML(item.affiliation)}</p>`
        : ""}
      <p>${escapeHTML(item.description)}</p>
    </article>
  `).join("");
}

function renderEducation(data) {
  const container = document.getElementById("education-container");

  const education = [
    ...(data.formal_education || []),
    ...(data.academic_preparation || [])
  ];

  container.innerHTML = education.map(item => `
    <article class="card education-card">
      <h3>${escapeHTML(item.degree || item.field)}</h3>
      <p class="meta">${escapeHTML(item.status || "")}</p>
      <p>${escapeHTML(item.institution || item.program || "")}</p>
    </article>
  `).join("");
}

function renderResearch(data) {
  const container = document.getElementById("research-container");

  container.innerHTML = data.interests.map(interest => `
    <article class="card">
      <h3>${escapeHTML(interest)}</h3>
    </article>
  `).join("");
}

async function initPortfolio() {
  try {
    const [profile, skills, experience, education] =
      await Promise.all([
        loadJSON("data/profile.json"),
        loadJSON("data/skills.json"),
        loadJSON("data/experience.json"),
        loadJSON("data/education.json")
      ]);

    document.getElementById("profile-summary").textContent =
      profile.summary;

    renderSkills(skills);
    renderExperience(experience);
    renderEducation(education);
    renderResearch(profile);

  } catch (error) {
    console.error("Portfolio loading error:", error);

    document.querySelectorAll(".loading-message").forEach(element => {
      element.textContent =
        "Unable to load content. Please try again later.";
    });
  }

  document.getElementById("current-year").textContent =
    new Date().getFullYear();
}

document.addEventListener("DOMContentLoaded", initPortfolio);

