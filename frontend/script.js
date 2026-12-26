
/* PrepTrack - Day 16 JavaScript */

// Website information
const websiteName = "PrepTrack";
const tagline = "Your Journey to a Dream Company";

// Student information
let studentName = "Student";
let dailyStudyHours = 5;

// Subjects
const subjects = ["Java", "DSA", "SQL", "Aptitude"];

// Display information in browser console
console.log("Website:", websiteName);
console.log("Tagline:", tagline);
console.log("Student:", studentName);
console.log("Daily Study Hours:", dailyStudyHours);
console.log("Subjects:", subjects);

// Calculate total study time for 7 days
let weeklyStudyHours = dailyStudyHours * 7;

console.log("Weekly Study Hours:", weeklyStudyHours);
let javaCompleted = true;
let dsaCompleted = true;
let sqlCompleted = false;
let aptitudeCompleted = true;

let completedTasks = 0;
let totalTasks = 4;

if (javaCompleted) {
    completedTasks++;
}

if (dsaCompleted) {
    completedTasks++;
}

if (sqlCompleted) {
    completedTasks++;
}

if (aptitudeCompleted) {
    completedTasks++;
}

let progressPercentage = (completedTasks / totalTasks) * 100;

console.log("Today's Preparation Report");
console.log("--------------------------");
console.log("Completed Tasks:", completedTasks);
console.log("Total Tasks:", totalTasks);
console.log("Progress:", progressPercentage + "%");

if (progressPercentage === 100) {
    console.log("Excellent! All tasks completed.");
} else if (progressPercentage >= 75) {
    console.log("Great progress! Keep going.");
} else if (progressPercentage >= 50) {
    console.log("Good start. Complete the remaining tasks.");
} else {
    console.log("Focus on improving today's preparation.");
}
const dailyTasks = [
    "Complete Java lesson",
    "Practice 3 DSA problems",
    "Revise SQL concepts",
    "Solve aptitude questions",
    "Practice spoken English"
];

const checklistContainer = document.getElementById("dynamic-checklist");

if (checklistContainer) {
    for (let task of dailyTasks) {
        const taskItem = document.createElement("p");

        taskItem.innerHTML = `
            <label>
                <input type="checkbox">
                ${task}
            </label>
        `;

        checklistContainer.appendChild(taskItem);
    }
}
function getMotivationMessage(progress) {
    if (progress >= 100) {
        return "Excellent! You completed all your tasks today.";
    } else if (progress >= 75) {
        return "Amazing progress! You are getting closer to your dream job.";
    } else if (progress >= 50) {
        return "Good effort! Keep practicing every day.";
    } else {
        return "Small steps every day lead to big achievements.";
    }
}

const motivationElement = document.getElementById("motivation-message");

if (motivationElement) {
    motivationElement.textContent = getMotivationMessage(75);
}