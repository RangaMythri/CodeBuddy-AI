
const difficultySelect = document.getElementById("difficulty");
const languageSelect = document.getElementById("practiceLanguage");
const challengeTitle = document.getElementById("challengeTitle");
const challengeDescription = document.getElementById("challengeDescription");
const exampleInput = document.getElementById("exampleInput");
const exampleOutput = document.getElementById("exampleOutput");

const practiceCode = document.getElementById("practiceCode");
const submitButton = document.getElementById("submitBtn");
const feedbackResult = document.getElementById("feedbackResult");

const questionNavigation = document.getElementById("questionNavigation");
const previousButton = document.getElementById("previousBtn");
const nextButton = document.getElementById("nextBtn");

// QUESTION BANK

const questionBank = {

    Easy: [
        {
            title: "Find the Largest Number",
            description: "Write a program to find the largest among three given numbers.",
            input: "10, 25, 15",
            output: "25"
        },
        {
            title: "Check Even or Odd",
            description: "Write a program to determine whether a given integer is even or odd.",
            input: "8",
            output: "Even"
        },
        {
            title: "Calculate Factorial",
            description: "Write a program to calculate the factorial of a given positive integer.",
            input: "5",
            output: "120"
        },
        {
            title: "Reverse a Number",
            description: "Write a program to reverse the digits of a given integer.",
            input: "1234",
            output: "4321"
        },
        {
            title: "Check Palindrome",
            description: "Write a program to check whether a given word is a palindrome.",
            input: "madam",
            output: "Palindrome"
        }
    ],

    Medium: [
        {
            title: "Find the Second Largest Number",
            description: "Find the second largest distinct number in a given list of integers.",
            input: "[10, 40, 20, 30]",
            output: "30"
        },
        {
            title: "Count Vowels in a String",
            description: "Write a program to count the number of vowels in a given string.",
            input: "Programming",
            output: "3"
        },
        {
            title: "Check Prime Number",
            description: "Write a program to determine whether a given number is prime.",
            input: "17",
            output: "Prime"
        },
        {
            title: "Remove Duplicates",
            description: "Remove duplicate elements from a list while preserving their original order.",
            input: "[1, 2, 2, 3, 4, 4]",
            output: "[1, 2, 3, 4]"
        },
        {
            title: "Find Missing Number",
            description: "An array contains distinct numbers from 1 to n with one number missing. Find the missing number.",
            input: "[1, 2, 4, 5]",
            output: "3"
        }
    ],

    Hard: [
        {
            title: "Maximum Subarray Sum",
            description: "Find the maximum possible sum of a contiguous subarray in a given integer array.",
            input: "[-2, 1, -3, 4, -1, 2, 1, -5, 4]",
            output: "6"
        },
        {
            title: "Longest Substring Without Repeating Characters",
            description: "Find the length of the longest substring that contains no repeated characters.",
            input: "abcabcbb",
            output: "3"
        },
        {
            title: "Balanced Parentheses",
            description: "Check whether an expression contains correctly balanced opening and closing parentheses.",
            input: "{[()]}",
            output: "Balanced"
        },
        {
            title: "Two Sum",
            description: "Find the indices of two distinct elements whose values add up to a given target.",
            input: "Array: [2, 7, 11, 15], Target: 9",
            output: "[0, 1]"
        },
        {
            title: "Merge Sorted Arrays",
            description: "Merge two sorted arrays into one sorted array without changing the order of elements.",
            input: "[1, 3, 5] and [2, 4, 6]",
            output: "[1, 2, 3, 4, 5, 6]"
        }
    ]
};

// QUESTION TRACKING

let currentQuestion = null;
let questionHistory = [];
let usedQuestions = {
    Easy: [],
    Medium: [],
    Hard: []
};

// DISPLAY QUESTION

function displayQuestion(question) {

    currentQuestion = question;

    challengeTitle.textContent = question.title;
    challengeDescription.textContent = question.description;
    exampleInput.textContent = question.input;
    exampleOutput.textContent = question.output;

    practiceCode.value = "";

    feedbackResult.innerHTML = `
        <div class="empty-state">
            <div class="feature-icon">🏆</div>
            <h3>Your feedback will appear here</h3>
            <p>Solve the challenge and submit your code for AI evaluation.</p>
        </div>
    `;

    questionNavigation.style.display = "none";
    submitButton.disabled = false;
}

// GET A NEW QUESTION


async function getNewQuestion() {

    const difficulty = difficultySelect.value;
    const language = languageSelect.value;

    const questions = questionBank[difficulty];

    // Use existing questions first
    let availableQuestions = questions.filter(
        question => !usedQuestions[difficulty].includes(question.title)
    );

    if (availableQuestions.length > 0) {

        const randomIndex = Math.floor(
            Math.random() * availableQuestions.length
        );

        const selectedQuestion = availableQuestions[randomIndex];

        usedQuestions[difficulty].push(selectedQuestion.title);

        return {
            ...selectedQuestion,
            difficulty: difficulty
        };
    }

    // Generate a fresh AI question when the bank is exhausted
    feedbackResult.innerHTML = "<p>🤖 Generating a new challenge...</p>";

    try {

        const response = await fetch(
            "http://127.0.0.1:5000/api/generate-question",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    difficulty: difficulty,
                    language: language,
                    previousQuestions: usedQuestions[difficulty]
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Question generation failed.");
        }

        if (!data.title || !data.description ||
            !data.input || !data.output) {
            throw new Error("The generated question is incomplete.");
        }

        usedQuestions[difficulty].push(data.title);

        return {
            ...data,
            difficulty: difficulty
        };

    } catch (error) {

        console.error("Question Generation Error:", error);

        alert("Unable to generate a new question. Please try again.");

        return null;
    }
}


// LOAD FIRST QUESTION



async function loadFirstQuestion() {

    questionHistory = [];

    previousButton.disabled = true;
    nextButton.disabled = false;

    const question = await getNewQuestion();

    if (!question) return;

    questionHistory.push(question);

    displayQuestion(question);
}


loadFirstQuestion();

// CHANGE DIFFICULTY


difficultySelect.addEventListener("change", async () => {
    loadFirstQuestion();
});


// SUBMIT SOLUTION



submitButton.addEventListener("click", async () => {

    const code = practiceCode.value.trim();

    if (!code) {
        alert("Please write your solution before submitting.");
        return;
    }

    submitButton.disabled = true;

    feedbackResult.innerHTML = `
        <div class="empty-state">
            <div class="feature-icon">🤖</div>
            <h3>Evaluating your solution...</h3>
            <p>CodeBuddy AI is analysing your code. Please wait.</p>
        </div>
    `;

    try {

        const response = await fetch(
            "http://127.0.0.1:5000/api/evaluate",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    question: currentQuestion.title,
                    description: currentQuestion.description,
                    language: languageSelect.value,
                    code: code
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Evaluation failed.");
        }

        feedbackResult.innerHTML = DOMPurify.sanitize(
            marked.parse(data.evaluation)
        );

        feedbackResult.classList.add("formatted-explanation");
        if (window.MathJax) {
        await MathJax.typesetPromise([feedbackResult]);
        }

        // EXTRACT AI SCORE

        const scoreMatch = data.evaluation.match(
            /(\d+(?:\.\d+)?)\s*\/\s*10/i
        );

        const score = scoreMatch
            ? Math.min(10, Math.max(0, Number(scoreMatch[1])))
            : null;

        // SAVE PROGRESS

        const progress = JSON.parse(
            localStorage.getItem("codeBuddyProgress") || "[]"
        );

        const today = new Date();

        progress.push({
            question: currentQuestion.title,
            difficulty: difficultySelect.value,
            language: languageSelect.value,
            score: score,
            date: today.toLocaleDateString("en-CA")
        });

        localStorage.setItem(
            "codeBuddyProgress",
            JSON.stringify(progress)
        );

        questionNavigation.style.display = "flex";

    } catch (error) {

        console.error("Evaluation Error:", error);

        feedbackResult.innerHTML = `
            <div class="empty-state">
                <h3>Evaluation Failed</h3>
                <p>Unable to evaluate your solution. Please try again.</p>
            </div>
        `;

    } finally {

        submitButton.disabled = false;

    }

});


// PREVIOUS QUESTION

previousButton.addEventListener("click", () => {

    if (questionHistory.length > 1) {

        questionHistory.pop();

        const previousQuestion =
            questionHistory[questionHistory.length - 1];

        displayQuestion(previousQuestion);
    }

    previousButton.disabled = questionHistory.length <= 1;

});

// NEXT QUESTION


nextButton.addEventListener("click", async () => {

    nextButton.disabled = true;

    const newQuestion = await getNewQuestion();

    if (newQuestion) {
        questionHistory.push(newQuestion);
        displayQuestion(newQuestion);
    }

    nextButton.disabled = false;
    previousButton.disabled = questionHistory.length <= 1;

});


// INITIAL BUTTON STATE

previousButton.disabled = true;
