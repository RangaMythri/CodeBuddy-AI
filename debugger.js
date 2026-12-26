
const debugButton = document.getElementById("debugBtn");
const codeInput = document.getElementById("codeInput");
const errorInput = document.getElementById("errorInput");
const languageSelect = document.getElementById("language");
const debugResult = document.getElementById("debugResult");

debugButton.addEventListener("click", async function () {

    const code = codeInput.value.trim();
    const errorMessage = errorInput.value.trim();
    const language = languageSelect.value;

    if (!code) {
        alert("Please paste your code first!");
        return;
    }

    debugButton.disabled = true;
    debugButton.textContent = "Finding errors...";
    debugResult.textContent = "Gemini AI is analysing your code. Please wait...";

    try {
        const response = await fetch("http://127.0.0.1:5000/api/debug", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                code: code,
                language: language,
                errorMessage: errorMessage
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Something went wrong.");
        }

        const formattedHTML = marked.parse(data.explanation);
        debugResult.innerHTML = DOMPurify.sanitize(formattedHTML);
        debugResult.classList.add("formatted-explanation");
        if (window.MathJax) {
            await MathJax.typesetPromise([debugResult]);
        }

    } catch (error) {
        debugResult.textContent =
            "Unable to debug your code.\n\n" + error.message;
        console.error("Error:", error);

    } finally {
        debugButton.disabled = false;
        debugButton.textContent = "Find the Bug →";
    }
});
