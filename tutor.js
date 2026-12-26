
const tutorButton = document.getElementById("tutorBtn");
const questionInput = document.getElementById("questionInput");
const languageSelect = document.getElementById("language");
const logicMode = document.getElementById("logicMode");
const tutorResult = document.getElementById("tutorResult");

tutorButton.addEventListener("click", async () => {

    const question = questionInput.value.trim();

    if (!question) {
        alert("Please enter a programming question.");
        return;
    }

    tutorResult.innerHTML = "<p>🤖 Your AI Tutor is thinking...</p>";
    tutorButton.disabled = true;

    try {
        const response = await fetch("http://127.0.0.1:5000/api/tutor", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                question: question,
                language: languageSelect.value,
                logicMode: logicMode.checked
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Unable to generate guidance.");
        }

        tutorResult.innerHTML = DOMPurify.sanitize(
            marked.parse(data.explanation)
        );

        tutorResult.classList.add("formatted-explanation");

        if (window.MathJax) {
            await MathJax.typesetPromise([tutorResult]);
        }

    } catch (error) {
        console.error("Tutor Error:", error);

        tutorResult.innerHTML =
            "<p>Unable to generate tutor guidance. Please try again.</p>";

    } finally {
        tutorButton.disabled = false;
    }

});
