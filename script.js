
// CODEBUDDY - JAVASCRIPT

// 1. Explore Features Button
function exploreFeatures() {
    document.getElementById("features").scrollIntoView({
        behavior: "smooth"
    });
}

// 2. Get Started Button
const loginButton = document.querySelector(".login-btn");

if (loginButton) {
    loginButton.addEventListener("click", function() {
        document.getElementById("features").scrollIntoView({
            behavior: "smooth"
        });
    });
}

// 3. Feature Card Interaction
const featureCards = document.querySelectorAll(".feature-card");

featureCards.forEach(function(card) {

    card.addEventListener("click", function() {

        const featureName = card.querySelector("h3").textContent.trim();

        
        if (featureName === "AI Code Explainer" ||
        featureName === "Code Explainer") {

        window.location.href = "code-explainer.html";

        } else if (featureName === "Smart Debugger" ||
           featureName === "AI Smart Debugger") {

        window.location.href = "smart-debugger.html";

        } else if (featureName === "AI Coding Tutor" ||
           featureName === "Coding Tutor") {

         window.location.href = "coding-tutor.html";

        
        
        } else if (featureName === "Practice Arena" ||
           featureName === "AI Practice Arena") {
        window.location.href = "practice-arena.html";

        } else if (featureName === "Progress Tracker") {
        window.location.href = "progress-tracker.html";
        }else {

         alert(featureName + " - Coming Soon!");

        }


       });

});
