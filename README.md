# CodeBuddy – AI-Powered Programming Learning Platform

CodeBuddy is an AI-powered programming learning platform designed to help students understand programming concepts, debug errors, improve coding skills and track their learning progress.

Built using Python, Flask, JavaScript and Google's Gemini API, CodeBuddy provides an interactive environment for learning programming in a smarter way.

## Features

### 1. AI Code Explainer
- Explains code line by line.
- Provides program overviews, concepts and output explanations.
- Includes Logic First Mode to encourage logical thinking.

### 2. Smart Debugger
- Identifies potential programming errors.
- Explains why errors occur.
- Suggests corrected code and prevention tips.

### 3. AI Coding Tutor
- Provides programming guidance and explanations.
- Supports Python, Java and C.
- Offers hints through Logic First Mode.

### 4. AI Practice Arena
- Generates programming questions based on difficulty.
- Evaluates submitted coding solutions using AI.
- Provides scores, feedback and corrected code.

### 5. Progress Tracker
- Tracks practice attempts and performance.
- Displays average and best scores.
- Shows performance across difficulty levels.

## Technologies Used

| Category | Technologies |
|---|---|
| Frontend | HTML, CSS, JavaScript |
| Backend | Python, Flask |
| AI Integration | Google Gemini API |
| Libraries | Flask-CORS, Python-dotenv, Google GenAI |
| Development Tools | VS Code, Git, GitHub |

## Supported Programming Languages

- Python
- Java
- C

## Running the Project Locally

1. Clone the repository:

   `git clone https://github.com/RangaMythri/CodeBuddy-AI.git`

2. Open the project folder in VS Code.

3. Navigate to the backend folder:

   `cd backend`

4. Create and activate a virtual environment:

   `py -m venv .venv`

   `.\.venv\Scripts\Activate.ps1`

5. Install dependencies:

   `pip install -r requirements.txt`

6. Create a `.env` file inside the backend folder and add your Gemini API key:

   `GEMINI_API_KEY=your_api_key_here`

7. Start the Flask backend:

   `py app.py`

8. Open `index.html` using VS Code Live Server.

## Screenshots

### CodeBuddy Homepage

![CodeBuddy Homepage](screenshots/CodeBuddy_homepage.png)

### AI Code Explainer

![Code Explainer](screenshots/code-explainer.png)

### Smart Debugger

![Smart Debugger](screenshots/smart-debugger.png)

### AI Coding Tutor

![AI Coding Tutor](screenshots/coding-tutor.png)

### AI Practice Arena

![Practice Arena](screenshots/practice-arena.png)

## Project Status

All five core features have been developed and tested locally. Online deployment is planned.

## Future Enhancements

- Online deployment.
- User authentication and personalised accounts.
- Cloud-based progress tracking.
- Additional programming languages and learning features.

---

**Developed as a student project to make programming more interactive and accessible.**
