function renderEducationInputs() {
    const container = document.getElementById('education-container');
    container.innerHTML = '';
    resumeData.education.forEach((edu, index) => {
        container.innerHTML += `
            <div class="dynamic-item">
                <button type="button" class="btn btn-danger remove-btn" onclick="removeEdu(${index})"><i class="fa-solid fa-trash"></i></button>
                <div class="row">
                    <div class="form-group"><label>College / University</label><input type="text" class="form-control edu-college" data-index="${index}" value="${edu.college}"></div>
                    <div class="form-group"><label>Degree</label><input type="text" class="form-control edu-degree" data-index="${index}" value="${edu.degree}"></div>
                </div>
                <div class="row">
                    <div class="form-group"><label>Specialization</label><input type="text" class="form-control edu-spec" data-index="${index}" value="${edu.specialization}"></div>
                    <div class="form-group"><label>Year of Passing</label><input type="text" class="form-control edu-year" data-index="${index}" value="${edu.year}"></div>
                </div>
                <div class="form-group"><label>CGPA / Percentage</label><input type="text" class="form-control edu-score" data-index="${index}" value="${edu.score}"></div>
            </div>
        `;
    });
}

function renderExperienceInputs() {
    const container = document.getElementById('experience-container');
    container.innerHTML = '';
    resumeData.experience.forEach((exp, index) => {
        container.innerHTML += `
            <div class="dynamic-item">
                <button type="button" class="btn btn-danger remove-btn" onclick="removeExp(${index})"><i class="fa-solid fa-trash"></i></button>
                <div class="row">
                    <div class="form-group"><label>Company Name</label><input type="text" class="form-control exp-company" data-index="${index}" value="${exp.company}"></div>
                    <div class="form-group"><label>Job Role</label><input type="text" class="form-control exp-role" data-index="${index}" value="${exp.role}"></div>
                </div>
                <div class="row">
                    <div class="form-group"><label>Start Date</label><input type="text" class="form-control exp-start" data-index="${index}" value="${exp.startDate}"></div>
                    <div class="form-group"><label>End Date</label><input type="text" class="form-control exp-end" data-index="${index}" value="${exp.endDate}"></div>
                </div>
                <div class="form-group"><label>Job Description & Responsibilities</label><textarea class="form-control exp-desc" rows="3" data-index="${index}">${exp.description}</textarea></div>
            </div>
        `;
    });
}

function renderProjectInputs() {
    const container = document.getElementById('projects-container');
    container.innerHTML = '';
    resumeData.projects.forEach((proj, index) => {
        container.innerHTML += `
            <div class="dynamic-item">
                <button type="button" class="btn btn-danger remove-btn" onclick="removeProj(${index})"><i class="fa-solid fa-trash"></i></button>
                <div class="row">
                    <div class="form-group"><label>Project Title</label><input type="text" class="form-control proj-title" data-index="${index}" value="${proj.title}"></div>
                    <div class="form-group"><label>Technologies Used</label><input type="text" class="form-control proj-tech" data-index="${index}" value="${proj.tech}"></div>
                </div>
                <div class="form-group"><label>Project Link</label><input type="text" class="form-control proj-link" data-index="${index}" value="${proj.link}"></div>
                <div class="form-group"><label>Project Description</label><textarea class="form-control proj-desc" rows="2" data-index="${index}">${proj.description}</textarea></div>
            </div>
        `;
    });
}

function renderCertificationInputs() {
    const container = document.getElementById('certifications-container');
    container.innerHTML = '';
    resumeData.certifications.forEach((cert, index) => {
        container.innerHTML += `
            <div class="dynamic-item">
                <button type="button" class="btn btn-danger remove-btn" onclick="removeCert(${index})"><i class="fa-solid fa-trash"></i></button>
                <div class="row">
                    <div class="form-group"><label>Certification Name</label><input type="text" class="form-control cert-name" data-index="${index}" value="${cert.name}"></div>
                    <div class="form-group"><label>Issuing Organization</label><input type="text" class="form-control cert-org" data-index="${index}" value="${cert.org}"></div>
                </div>
                <div class="row">
                    <div class="form-group"><label>Year</label><input type="text" class="form-control cert-year" data-index="${index}" value="${cert.year}"></div>
                    <div class="form-group"><label>Details / Badge ID</label><input type="text" class="form-control cert-details" data-index="${index}" value="${cert.details}"></div>
                </div>
            </div>
        `;
    });
}

// Global Remove Functions
window.removeEdu = function(index) {
    resumeData.education.splice(index, 1);
    renderEducationInputs();
    saveAndRender();
};

window.removeExp = function(index) {
    resumeData.experience.splice(index, 1);
    renderExperienceInputs();
    saveAndRender();
};

window.removeProj = function(index) {
    resumeData.projects.splice(index, 1);
    renderProjectInputs();
    saveAndRender();
};

window.removeCert = function(index) {
    resumeData.certifications.splice(index, 1);
    renderCertificationInputs();
    saveAndRender();
};