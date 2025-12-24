function analyzeResume() {
    let resume = document.getElementById("resumeText").value.toLowerCase();

    let skills = ["java", "html", "css", "javascript", "sql", "python", "ai", "ml"];
    let matchedSkills = [];
    let score = 0;

    skills.forEach(skill => {
        if (resume.includes(skill)) {
            matchedSkills.push(skill);
            score += 12;
        }
    });

    document.getElementById("result").innerText =
        "AI Resume Match Score: " + score + "%";

    document.getElementById("skillsFound").innerText =
        "Matched Skills: " + matchedSkills.join(", ");
}
