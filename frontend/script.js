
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
const signupForm = document.getElementById("signup-form");

if (signupForm) {

    signupForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("full-name").value.trim();

        const email = document.getElementById("signup-email").value.trim();

        const password = document.getElementById("signup-password").value;

        const confirmPassword =
            document.getElementById("confirm-password").value;

        const message = document.getElementById("signup-message");

        if (name === "") {
            message.textContent = "Please enter your full name.";
            message.style.color = "red";
            return;
        }

        if (email === "") {
            message.textContent = "Please enter your email.";
            message.style.color = "red";
            return;
        }

        if (password.length < 8) {
            message.textContent =
                "Password must contain at least 8 characters.";

            message.style.color = "red";
            return;
        }

        if (password !== confirmPassword) {
            message.textContent = "Passwords do not match.";
            message.style.color = "red";
            return;
        }

        message.textContent =
            "Signup validation successful! Backend registration is not connected yet.";

        message.style.color = "green";

    });

}

// Day 21 - Login Form Validation

const loginForm = document.getElementById("login-form");

if (loginForm) {

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const email =
            document.getElementById("login-email").value.trim();

        const password =
            document.getElementById("login-password").value;

        const message =
            document.getElementById("login-message");

        if (email === "") {
            message.textContent = "Please enter your email.";
            message.style.color = "red";
            return;
        }

        if (password === "") {
            message.textContent = "Please enter your password.";
            message.style.color = "red";
            return;
        }

        message.textContent =
            "Login form validated. Real authentication is not connected yet.";

        message.style.color = "green";

    });

}
const placementSubjects = [
    "Java Programming",
    "Data Structures and Algorithms",
    "SQL and DBMS",
    "Aptitude",
    "Spoken English",
    "Interview Preparation"
];

// Get the HTML list element
const subjectList = document.getElementById("subject-list");

// Display subjects dynamically
if (subjectList) {
    for (let subject of placementSubjects) {
        const listItem = document.createElement("li");

        listItem.textContent = subject;

        subjectList.appendChild(listItem);
    }
}

// Display array information in console
console.log("Total Placement Subjects:", placementSubjects.length);

console.log("First Subject:", placementSubjects[0]);

console.log("Is Java included?",
    placementSubjects.includes("Java Programming"));
const placementStudent = {
    name: "Nandini",
    course: "B.Tech CSE",
    dailyHours: 5,
    goal: "Get placed in a product-based company",

    displayProfile: function() {
        console.log("Name:", this.name);
        console.log("Course:", this.course);
        console.log("Daily Study Hours:", this.dailyHours);
        console.log("Placement Goal:", this.goal);
    }
};

// Display details in browser console
placementStudent.displayProfile();

// Display details on PrepTrack homepage
const profileName = document.getElementById("profile-name");
const profileCourse = document.getElementById("profile-course");
const profileHours = document.getElementById("profile-hours");
const profileGoal = document.getElementById("profile-goal");

if (profileName) {
    profileName.textContent = placementStudent.name;
}

if (profileCourse) {
    profileCourse.textContent = placementStudent.course;
}

if (profileHours) {
    profileHours.textContent = placementStudent.dailyHours;
}

if (profileGoal) {
    profileGoal.textContent = placementStudent.goal;
}
// Day 24 - JavaScript Array Methods

const prepSubjectStatus = [
    {
        name: "Java",
        hours: 2,
        completed: true
    },
    {
        name: "DSA",
        hours: 2,
        completed: false
    },
    {
        name: "SQL",
        hours: 1,
        completed: true
    },
    {
        name: "Aptitude",
        hours: 1,
        completed: false
    },
    {
        name: "Spoken English",
        hours: 1,
        completed: false
    }
];

// Display all subjects
const statusContainer =
    document.getElementById("subject-status-container");

if (statusContainer) {
    prepSubjectStatus.forEach(subject => {
        const subjectCard = document.createElement("p");

        subjectCard.textContent =
            subject.name + " - " +
            subject.hours + " study hours - " +
            (subject.completed ? "Completed" : "Pending");

        statusContainer.appendChild(subjectCard);
    });
}

// Get completed subjects using filter()
const completedSubjects = prepSubjectStatus.filter(
    subject => subject.completed
);

// Get pending subjects using filter()
const pendingSubjects = prepSubjectStatus.filter(
    subject => !subject.completed
);

// Display completed subjects
const completedContainer =
    document.getElementById("completed-subjects");

if (completedContainer) {
    completedSubjects.forEach(subject => {
        const item = document.createElement("p");
        item.textContent = subject.name;
        completedContainer.appendChild(item);
    });
}

// Display pending subjects
const pendingContainer =
    document.getElementById("pending-subjects");

if (pendingContainer) {
    pendingSubjects.forEach(subject => {
        const item = document.createElement("p");
        item.textContent = subject.name;
        pendingContainer.appendChild(item);
    });
}

// Find a particular subject
const javaSubject = prepSubjectStatus.find(
    subject => subject.name === "Java"
);

console.log("Java Details:", javaSubject);

// Calculate total study hours using reduce()
const totalSubjectHours = prepSubjectStatus.reduce(
    (total, subject) => total + subject.hours,
    0
);

console.log("Total Subject Study Hours:", totalSubjectHours);

// Check whether any subject is pending
console.log(
    "Any Pending Subjects?",
    prepSubjectStatus.some(subject => !subject.completed)
);