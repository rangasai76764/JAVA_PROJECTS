const jobs = [
    { title: "Java Developer", skills: "Java, SQL, Spring" },
    { title: "Frontend Developer", skills: "HTML, CSS, JavaScript" },
    { title: "Data Analyst", skills: "Python, SQL, Excel" },
    { title: "AI Engineer", skills: "Python, ML, AI" }
];

const container = document.getElementById("jobContainer");

jobs.forEach(job => {
    container.innerHTML += `
        <div class="job-card">
            <h3>${job.title}</h3>
            <p><b>Skills:</b> ${job.skills}</p>
        </div>
    `;
});
