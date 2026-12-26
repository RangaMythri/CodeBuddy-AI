
const explainButton = document.getElementById("explainBtn");
const codeInput = document.getElementById("codeInput");
const languageSelect = document.getElementById("language");
const explanationDiv = document.getElementById("explanation");
const logicMode = document.getElementById("logicMode");

explainButton.addEventListener("click", async function () {

    const code = codeInput.value.trim();
    const language = languageSelect.value;

    if (!code) {
        alert("Please paste your code first!");
        return;
    }

    explainButton.disabled = true;
    explainButton.textContent = "Analysing your code...";

    explanationDiv.textContent =
        "Gemini AI is analysing your code. Please wait...";

    try {

        const response = await fetch(
            "http://127.0.0.1:5000/api/explain",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                code: code,
                language: language,
                logicMode: logicMode.checked
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Something went wrong.");
        }

        // Convert Markdown into HTML and sanitise it
        const formattedHTML = marked.parse(data.explanation);

        explanationDiv.innerHTML = DOMPurify.sanitize(formattedHTML);

        explanationDiv.classList.add("formatted-explanation");
        if (window.MathJax) {
           await MathJax.typesetPromise([explanationDiv]);
        }

    } catch (error) {

        explanationDiv.textContent =
            "Unable to explain your code.\n\n" + error.message;

        console.error("Error:", error);

    } finally {

        explainButton.disabled = false;
        explainButton.textContent = "Explain My Code →";

    }

});
