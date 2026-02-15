const projectForm = document.getElementById("projectForm");
const container = document.getElementById("projectsContainer");

// تحميل المشاريع عند فتح الصفحة
document.addEventListener("DOMContentLoaded", displayProjects);

projectForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const project = {
    id: Date.now(),
    name: document.getElementById("pName").value,
    desc: document.getElementById("pDesc").value,
    fund: document.getElementById("pFund").value,
    phone: document.getElementById("pPhone").value,
  };

  let projects = localStorage.getItem("projects")
    ? JSON.parse(localStorage.getItem("projects"))
    : [];
  projects.push(project);
  localStorage.setItem("projects", JSON.stringify(projects));

  projectForm.reset();
  displayProjects();
});

function displayProjects() {
  container.innerHTML = "";
  const projects = JSON.parse(localStorage.getItem("projects")) || [];

  projects.forEach((p) => {
    container.innerHTML += `
            <div class="project-card">
                <h3>💡 ${p.name}</h3>
                <p>${p.desc}</p>
                <p><strong>التمويل:</strong> ${p.fund}$</p>
                <a href="https://wa.me/${p.phone}" class="btn-whatsapp">
                    <i class="fab fa-whatsapp"></i> تواصل مع المالك
                </a>
                <button onclick="deleteProject(${p.id})" style="background:none; border:none; color:red; cursor:pointer; margin-top:10px;">حذف 🗑️</button>
            </div>
        `;
  });
}

function deleteProject(id) {
  let projects = JSON.parse(localStorage.getItem("projects"));
  projects = projects.filter((p) => p.id !== id);
  localStorage.setItem("projects", JSON.stringify(projects));
  displayProjects();
}
