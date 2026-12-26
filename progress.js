
// GET SAVED PROGRESS

const progress = JSON.parse(
    localStorage.getItem("codeBuddyProgress") || "[]"
);

// GET DASHBOARD ELEMENTS

const totalQuestions = document.getElementById("totalQuestions");
const averageScore = document.getElementById("averageScore");
const bestScore = document.getElementById("bestScore");
const todayQuestions = document.getElementById("todayQuestions");

const activityHistory = document.getElementById("activityHistory");

// CALCULATE GENERAL STATISTICS

function updateProgress() {

    const total = progress.length;

    const scoredAttempts = progress.filter(
        item => typeof item.score === "number"
    );

    const scores = scoredAttempts.map(item => item.score);

    const average = scores.length
        ? scores.reduce((sum, score) => sum + score, 0) / scores.length
        : 0;

    const best = scores.length
        ? Math.max(...scores)
        : 0;

    const today = new Date().toLocaleDateString("en-CA");

    const completedToday = progress.filter(
        item => item.date === today
    ).length;

    totalQuestions.textContent = total;
    averageScore.textContent = average.toFixed(1) + "/10";
    bestScore.textContent = best + "/10";
    todayQuestions.textContent = completedToday;

    updateDifficulty("Easy", "easyProgress", "easyStats");
    updateDifficulty("Medium", "mediumProgress", "mediumStats");
    updateDifficulty("Hard", "hardProgress", "hardStats");

    updateActivity();
}

// CALCULATE DIFFICULTY PERFORMANCE

function updateDifficulty(difficulty, barId, statsId) {

    const attempts = progress.filter(
        item => item.difficulty === difficulty
    );

    const scored = attempts.filter(
        item => typeof item.score === "number"
    );

    const average = scored.length
        ? scored.reduce((sum, item) => sum + item.score, 0) / scored.length
        : 0;

    const percentage = average * 10;

    document.getElementById(barId).style.width =
        percentage + "%";

    document.getElementById(statsId).textContent =
        `${attempts.length} questions attempted | Average score: ${average.toFixed(1)}/10`;
}

// DISPLAY RECENT ACTIVITY

function updateActivity() {

    if (progress.length === 0) {

        activityHistory.innerHTML = `
            <p>No practice activity recorded yet.</p>
            <p>Start solving questions in Practice Arena to build your progress.</p>
        `;

        return;
    }

    const recentActivities = [...progress].reverse().slice(0, 10);

    activityHistory.innerHTML = recentActivities.map(item => `

        <div class="activity-item">

            <h3>${escapeHTML(item.question)}</h3>

            <p>
                Difficulty: ${escapeHTML(item.difficulty)}
                | Language: ${escapeHTML(item.language)}
            </p>

            <p>
                Score: ${item.score === null ? "Not available" : item.score + "/10"}
                | Date: ${escapeHTML(item.date)}
            </p>

        </div>

    `).join("");
}

// PREVENT HTML INJECTION IN ACTIVITY TEXT

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// LOAD DASHBOARD

updateProgress();
