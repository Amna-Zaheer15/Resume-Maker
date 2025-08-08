document.addEventListener('DOMContentLoaded', () => {
    const cvForm = document.getElementById('cvForm');
    const cvOutput = document.getElementById('cvOutput');

    cvForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Retrieve form values
        const fullName = document.getElementById('fullName').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const summary = document.getElementById('summary').value;
        const education = document.getElementById('education').value;
        const institution = document.getElementById('institution').value;
        const graduationYear = document.getElementById('graduationYear').value;
        const jobTitle = document.getElementById('jobTitle').value;
        const company = document.getElementById('company').value;
        const jobDescription = document.getElementById('jobDescription').value;

        // Generate CV content
        const cvContent = `
            Name: ${fullName}
            Email: ${email}
            Phone: ${phone}

            Professional Summary:
            ${summary}

            Education:
            ${education} - ${institution} (${graduationYear})

            Work Experience:
            ${jobTitle} at ${company}
            ${jobDescription}
        `;

        // Display CV in preview
        cvOutput.textContent = cvContent;
    });
});
