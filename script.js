document.addEventListener('DOMContentLoaded', function () {
    const projectForm = document.getElementById('project-form');
    const projectsList = document.getElementById('projects-list');
    const submitBtn = document.querySelector('#project-form button[type="submit"]');
    let projects = JSON.parse(localStorage.getItem('projects')) || [];
    let currentEditingId = null;

    function renderProjects() {
        projectsList.innerHTML = projects.map(project => {
            return `
                <div class="project-card" data-id="${project.id}">
                    <h3>${project.name}</h3>
                    <p>${project.description}</p>
                    <p><strong>Début :</strong> ${formatDate(project.startDate)}</p>
                    <p><strong>Fin :</strong> ${formatDate(project.endDate)}</p>
                    <p><strong>Statut :</strong> ${project.status}</p>
                    <div class="card-buttons">
                        <button class="edit-btn">✏️ Modifier</button>
                        <button class="delete-btn">🗑️ Supprimer</button>
                    </div>
                </div>
            `;
        }).join('');

        document.querySelectorAll('.edit-btn').forEach(btn => {
            btn.addEventListener('click', function () {
                const projectId = parseInt(this.closest('.project-card').dataset.id);
                editProject(projectId);
            });
        });

        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', function () {
                const projectId = parseInt(this.closest('.project-card').dataset.id);
                deleteProject(projectId);
            });
        });
    }

    function formatDate(dateString) {
        if (!dateString) return 'Non définie';
        return new Date(dateString).toLocaleDateString('fr-FR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }

    function saveProjects() {
        localStorage.setItem('projects', JSON.stringify(projects));
    }

    projectForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const projectData = {
            name: document.getElementById('project-name').value,
            description: document.getElementById('project-desc').value,
            startDate: document.getElementById('start-date').value,
            endDate: document.getElementById('end-date').value,
            status: document.getElementById('project-status').value
        };

        if (currentEditingId) {
            const index = projects.findIndex(p => p.id === currentEditingId);
            if (index !== -1) {
                projectData.id = currentEditingId;
                projects[index] = projectData;
            }
            currentEditingId = null;
            submitBtn.textContent = 'Ajouter le Projet 🚀';
        } else {
            projectData.id = Date.now();
            projects.push(projectData);
        }

        saveProjects();
        renderProjects();
        projectForm.reset();
    });

    function editProject(id) {
        const project = projects.find(p => p.id === id);
        if (!project) return;

        currentEditingId = id;
        document.getElementById('project-name').value = project.name;
        document.getElementById('project-desc').value = project.description;
        document.getElementById('start-date').value = project.startDate;
        document.getElementById('end-date').value = project.endDate;
        document.getElementById('project-status').value = project.status;

        submitBtn.textContent = 'Mettre à jour 🔄';
        projectForm.scrollIntoView({ behavior: 'smooth' });
    }

    function deleteProject(id) {
        if (confirm('Êtes-vous sûr de vouloir supprimer ce projet ? Cette action est irréversible.')) {
            projects = projects.filter(p => p.id !== id);
            saveProjects();
            renderProjects();
        }
    }

    renderProjects();
});

