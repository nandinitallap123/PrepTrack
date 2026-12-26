
/* =====================================================
   PREPTRACK - PLACEMENT PREPARATION TRACKER
   COMPLETE JAVASCRIPT
   DAY 16 TO DAY 26
===================================================== */


/* =====================================================
   DAY 16 - JAVASCRIPT VARIABLES AND BASICS
===================================================== */

const websiteName = "PrepTrack";
const tagline = "Your Journey to a Dream Company";

let studentName = "Nandini";
let dailyStudyHours = 5;

const basicSubjects = ["Java", "DSA", "SQL", "Aptitude"];

console.log("Website Name:", websiteName);
console.log("Tagline:", tagline);
console.log("Student Name:", studentName);
console.log("Daily Study Hours:", dailyStudyHours);
console.log("Subjects:", basicSubjects);

let weeklyStudyHours = dailyStudyHours * 7;

console.log("Weekly Study Hours:", weeklyStudyHours);


/* =====================================================
   DAY 17 - CONDITIONS AND SWITCH
===================================================== */

let preparationProgress = 60;

if (preparationProgress >= 80) {
    console.log("Excellent preparation!");
} else if (preparationProgress >= 50) {
    console.log("Good preparation. Keep improving!");
} else if (preparationProgress >= 30) {
    console.log("You are making progress.");
} else {
    console.log("Start your preparation seriously.");
}

let preparationLevel = "Intermediate";

switch (preparationLevel) {

    case "Beginner":
        console.log("Focus on Java basics and coding logic.");
        break;

    case "Intermediate":
        console.log("Practice DSA and technical subjects.");
        break;

    case "Advanced":
        console.log("Focus on mock interviews and projects.");
        break;

    default:
        console.log("Select a valid preparation level.");
}


/* =====================================================
   DAY 18 - LOOPS
===================================================== */

console.log("Placement Preparation Subjects:");

for (let i = 0; i < basicSubjects.length; i++) {
    console.log(basicSubjects[i]);
}

let loopStudyHours = 0;

for (let day = 1; day <= 7; day++) {
    loopStudyHours += dailyStudyHours;
}

console.log("Weekly Study Hours:", loopStudyHours);


/* =====================================================
   DAY 19 - FUNCTIONS
===================================================== */

function displayWelcome() {
    console.log("Welcome to PrepTrack!");
    console.log("Stay consistent with your placement preparation.");
}

function calculateWeeklyStudyHours(dailyHours, days) {
    return dailyHours * days;
}

function calculateProgress(completedTasks, totalTasks) {

    if (totalTasks <= 0) {
        return 0;
    }

    return (completedTasks / totalTasks) * 100;
}

function getPreparationStatus(progress) {

    if (progress >= 100) {
        return "All tasks completed!";
    } else if (progress >= 75) {
        return "Great progress! Keep going.";
    } else if (progress >= 50) {
        return "Good start. Complete more tasks.";
    } else {
        return "Keep practicing consistently.";
    }
}

displayWelcome();

console.log(
    "Weekly Hours:",
    calculateWeeklyStudyHours(5, 7)
);

console.log(
    "Preparation Progress:",
    calculateProgress(3, 5),
    "%"
);

console.log(
    "Preparation Status:",
    getPreparationStatus(60)
);


/* =====================================================
   DAY 20 - DOM MANIPULATION AND EVENTS
===================================================== */

// Motivation button

const motivationButton = document.getElementById("motivation-button");

const motivationMessage = document.getElementById("motivation-message");

const motivationQuotes = [
    "Believe in yourself and keep learning!",
    "Consistency is the key to placement success!",
    "Every coding problem makes you stronger!",
    "Small daily progress creates big results!",
    "Your dream company is worth the effort!"
];

if (motivationButton && motivationMessage) {

    motivationButton.addEventListener("click", function () {

        const randomIndex = Math.floor(
            Math.random() * motivationQuotes.length
        );

        motivationMessage.textContent =
            motivationQuotes[randomIndex];
    });
}


/* =====================================================
   DAY 21 - SIGNUP FORM VALIDATION
===================================================== */

const signupForm = document.getElementById("signup-form");

const signupMessage = document.getElementById("signup-message");

if (signupForm) {

    signupForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const fullName = document.getElementById("full-name");

        const signupEmail = document.getElementById("signup-email");

        const signupPassword = document.getElementById("signup-password");

        const confirmPassword = document.getElementById("confirm-password");

        if (
            !fullName ||
            !signupEmail ||
            !signupPassword ||
            !confirmPassword ||
            !signupMessage
        ) {
            return;
        }

        const nameValue = fullName.value.trim();

        const emailValue = signupEmail.value.trim();

        const passwordValue = signupPassword.value;

        const confirmPasswordValue = confirmPassword.value;

        if (nameValue === "") {

            signupMessage.textContent =
                "Please enter your full name.";

        } else if (emailValue === "") {

            signupMessage.textContent =
                "Please enter your email.";

        } else if (passwordValue.length < 8) {

            signupMessage.textContent =
                "Password must contain at least 8 characters.";

        } else if (passwordValue !== confirmPasswordValue) {

            signupMessage.textContent =
                "Passwords do not match.";

        } else {

            signupMessage.textContent =
                "Signup form validated successfully!";

            console.log("Signup validation completed.");

            // This is only a frontend validation demo.
            // No account is created or password saved.
        }
    });
}


/* =====================================================
   DAY 21 - LOGIN FORM VALIDATION
===================================================== */

const loginForm = document.getElementById("login-form");

const loginMessage = document.getElementById("login-message");

if (loginForm) {

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const loginEmail = document.getElementById("login-email");

        const loginPassword = document.getElementById("login-password");

        if (!loginEmail || !loginPassword || !loginMessage) {
            return;
        }

        const emailValue = loginEmail.value.trim();

        const passwordValue = loginPassword.value;

        if (emailValue === "") {

            loginMessage.textContent =
                "Please enter your email.";

        } else if (passwordValue === "") {

            loginMessage.textContent =
                "Please enter your password.";

        } else {

            loginMessage.textContent =
                "Form validated! Real authentication requires a backend.";

            console.log("Login form validation completed.");
        }
    });
}


/* =====================================================
   DAY 22 - ARRAYS AND ARRAY METHODS
===================================================== */

const placementSubjects = [
    "Java",
    "Data Structures and Algorithms",
    "SQL and DBMS",
    "Aptitude",
    "Spoken English",
    "Web Development",
    "Interview Preparation"
];

const subjectList = document.getElementById("subject-list");

if (subjectList) {

    subjectList.innerHTML = "";

    placementSubjects.forEach(function (subject) {

        const listItem = document.createElement("li");

        listItem.textContent = subject;

        subjectList.appendChild(listItem);
    });
}

// Array method examples

const practiceSubjects = ["Java", "DSA", "SQL"];

practiceSubjects.push("Aptitude");

console.log("After push:", practiceSubjects);

practiceSubjects.pop();

console.log("After pop:", practiceSubjects);

console.log(
    "Contains Java:",
    practiceSubjects.includes("Java")
);


/* =====================================================
   DAY 23 - JAVASCRIPT OBJECTS
===================================================== */

const placementStudent = {

    name: "Nandini",

    course: "B.Tech CSE",

    dailyHours: 5,

    goal: "Get placed in a product-based company",

    displayProfile: function () {

        console.log("Student Name:", this.name);

        console.log("Course:", this.course);

        console.log("Daily Study Hours:", this.dailyHours);

        console.log("Career Goal:", this.goal);
    }
};

placementStudent.displayProfile();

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


/* =====================================================
   DAY 24 - ADVANCED ARRAY METHODS
===================================================== */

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

// forEach()

prepSubjectStatus.forEach(function (subject) {

    console.log(
        subject.name,
        "Study Hours:",
        subject.hours
    );
});

// map()

const subjectNames = prepSubjectStatus.map(function (subject) {

    return subject.name;
});

console.log("Subject Names:", subjectNames);

// filter()

const completedSubjects = prepSubjectStatus.filter(function (subject) {

    return subject.completed === true;
});

console.log("Completed Subjects:", completedSubjects);

// filter()

const pendingSubjects = prepSubjectStatus.filter(function (subject) {

    return subject.completed === false;
});

console.log("Pending Subjects:", pendingSubjects);

// find()

const javaSubject = prepSubjectStatus.find(function (subject) {

    return subject.name === "Java";
});

console.log("Java Subject:", javaSubject);

// some()

const hasPendingSubjects = prepSubjectStatus.some(function (subject) {

    return subject.completed === false;
});

console.log("Has Pending Subjects:", hasPendingSubjects);

// every()

const allSubjectsCompleted = prepSubjectStatus.every(function (subject) {

    return subject.completed === true;
});

console.log("All Subjects Completed:", allSubjectsCompleted);

// reduce()

const totalSubjectHours = prepSubjectStatus.reduce(function (total, subject) {

    return total + subject.hours;

}, 0);

console.log("Total Subject Hours:", totalSubjectHours);

// Display completed and pending subjects

const subjectStatusContainer =
    document.getElementById("subject-status-container");

const completedSubjectsElement =
    document.getElementById("completed-subjects");

const pendingSubjectsElement =
    document.getElementById("pending-subjects");

if (completedSubjectsElement) {

    completedSubjectsElement.innerHTML = "";

    completedSubjects.forEach(function (subject) {

        const listItem = document.createElement("li");

        listItem.textContent = subject.name;

        completedSubjectsElement.appendChild(listItem);
    });
}

if (pendingSubjectsElement) {

    pendingSubjectsElement.innerHTML = "";

    pendingSubjects.forEach(function (subject) {

        const listItem = document.createElement("li");

        listItem.textContent = subject.name;

        pendingSubjectsElement.appendChild(listItem);
    });
}

if (subjectStatusContainer) {

    subjectStatusContainer.textContent =
        "Total weekly planned study hours: " + totalSubjectHours;
}


/* =====================================================
   DAY 25 + DAY 26 - LOCAL STORAGE
   DATE-BASED DAILY CHECKLIST
===================================================== */

// Daily preparation tasks

const savedDailyTasks = [

    "Complete Java lesson",

    "Practice 3 DSA problems",

    "Revise SQL concepts",

    "Solve aptitude questions",

    "Practice spoken English"
];

// Get today's date

const today = new Date();

const year = today.getFullYear();

const month = String(today.getMonth() + 1)
    .padStart(2, "0");

const day = String(today.getDate())
    .padStart(2, "0");

// Format date

const formattedDate = `${year}-${month}-${day}`;

// Unique Local Storage key for today's tasks

const dailyStorageKey = `prepTrackTasks-${formattedDate}`;

// Read today's saved checklist

let savedTaskStatus;

try {

    const storedTasks = localStorage.getItem(dailyStorageKey);

    if (storedTasks !== null) {

        savedTaskStatus = JSON.parse(storedTasks);

    } else {

        savedTaskStatus = savedDailyTasks.map(function () {

            return false;
        });
    }

    // Validate saved data

    if (
        !Array.isArray(savedTaskStatus) ||
        savedTaskStatus.length !== savedDailyTasks.length ||
        !savedTaskStatus.every(function (task) {

            return typeof task === "boolean";
        })
    ) {

        savedTaskStatus = savedDailyTasks.map(function () {

            return false;
        });
    }

} catch (error) {

    console.log("Unable to load saved tasks:", error);

    savedTaskStatus = savedDailyTasks.map(function () {

        return false;
    });
}

// Checklist HTML element

const checklistContainer =
    document.getElementById("dynamic-checklist");

// Display checklist only on pages containing it

if (checklistContainer) {

    // Display today's date

    const checklistDate =
        document.getElementById("checklist-date");

    if (checklistDate) {

        checklistDate.textContent = formattedDate;
    }

    // Generate checklist

    checklistContainer.innerHTML = "";

    savedDailyTasks.forEach(function (task, index) {

        const label = document.createElement("label");

        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";

        checkbox.checked = savedTaskStatus[index];

        checkbox.addEventListener("change", function () {

            savedTaskStatus[index] = checkbox.checked;

            try {

                localStorage.setItem(
                    dailyStorageKey,
                    JSON.stringify(savedTaskStatus)
                );

            } catch (error) {

                console.log("Unable to save tasks:", error);
            }

            updateChecklistProgress();
        });

        label.appendChild(checkbox);

        label.appendChild(
            document.createTextNode(" " + task)
        );

        checklistContainer.appendChild(label);

        checklistContainer.appendChild(
            document.createElement("br")
        );
    });

    // Update checklist progress

    function updateChecklistProgress() {

        const completedTaskCount = savedTaskStatus.filter(
            function (task) {

                return task === true;
            }
        ).length;

        const totalTaskCount = savedDailyTasks.length;

        const progressPercentage =
            calculateProgress(
                completedTaskCount,
                totalTaskCount
            );

        const completedCountElement =
            document.getElementById("completed-count");

        const totalCountElement =
            document.getElementById("total-count");

        const progressMessageElement =
            document.getElementById("progress-message");

        const checklistProgressElement =
            document.getElementById("checklist-progress");

        if (completedCountElement) {

            completedCountElement.textContent =
                completedTaskCount;
        }

        if (totalCountElement) {

            totalCountElement.textContent =
                totalTaskCount;
        }

        if (checklistProgressElement) {

            checklistProgressElement.textContent =
                `Today's progress: ${completedTaskCount}/${totalTaskCount} tasks completed`;
        }

        if (progressMessageElement) {

            if (progressPercentage === 100) {

                progressMessageElement.textContent =
                    "Excellent! You completed all today's tasks!";

            } else if (progressPercentage >= 60) {

                progressMessageElement.textContent =
                    "Great progress! Keep going!";

            } else if (progressPercentage >= 30) {

                progressMessageElement.textContent =
                    "Good start! Complete more tasks.";

            } else {

                progressMessageElement.textContent =
                    "Start completing your tasks today!";
            }
        }
    }

    // Display initial progress

    updateChecklistProgress();
}
// Get today's date

const dashboardToday = new Date();

// Find Monday of the current week

const dashboardMonday = new Date(dashboardToday);

const dashboardDayOfWeek = dashboardToday.getDay();

const dashboardDaysSinceMonday =
    (dashboardDayOfWeek + 6) % 7;

dashboardMonday.setDate(
    dashboardToday.getDate() - dashboardDaysSinceMonday
);

// Prepare weekly data

const weeklyProgressData = [];

const weeklyDayNames = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday"
];

// Read checklist data for each day of this week

for (let i = 0; i < 7; i++) {

    const currentDate = new Date(dashboardMonday);

    currentDate.setDate(dashboardMonday.getDate() + i);

    const currentYear = currentDate.getFullYear();

    const currentMonth = String(
        currentDate.getMonth() + 1
    ).padStart(2, "0");

    const currentDay = String(
        currentDate.getDate()
    ).padStart(2, "0");

    const currentFormattedDate =
        `${currentYear}-${currentMonth}-${currentDay}`;

    const currentStorageKey =
        `prepTrackTasks-${currentFormattedDate}`;

    let currentTaskStatus = [];

    try {

        const storedData =
            localStorage.getItem(currentStorageKey);

        if (storedData !== null) {

            currentTaskStatus = JSON.parse(storedData);

            if (
                !Array.isArray(currentTaskStatus) ||
                currentTaskStatus.length !== savedDailyTasks.length ||
                !currentTaskStatus.every(function (task) {
                    return typeof task === "boolean";
                })
            ) {
                currentTaskStatus =
                    savedDailyTasks.map(function () {
                        return false;
                    });
            }

        } else {

            currentTaskStatus =
                savedDailyTasks.map(function () {
                    return false;
                });
        }

    } catch (error) {

        console.log(
            "Unable to read weekly task data:",
            error
        );

        currentTaskStatus =
            savedDailyTasks.map(function () {
                return false;
            });
    }

    // Calculate completed tasks for the day

    const dailyCompletedCount =
        currentTaskStatus.filter(function (task) {
            return task === true;
        }).length;

    const dailyTotalCount = savedDailyTasks.length;

    const dailyPercentage =
        calculateProgress(
            dailyCompletedCount,
            dailyTotalCount
        );

    // Save daily information in an object

    weeklyProgressData.push({

        dayName: weeklyDayNames[i],

        date: currentFormattedDate,

        completed: dailyCompletedCount,

        total: dailyTotalCount,

        percentage: dailyPercentage

    });
}


// Calculate weekly completed tasks

const weeklyCompletedTasks =
    weeklyProgressData.reduce(function (total, day) {

        return total + day.completed;

    }, 0);


// Calculate weekly total tasks

const weeklyTotalTasks =
    weeklyProgressData.reduce(function (total, day) {

        return total + day.total;

    }, 0);


// Calculate weekly progress percentage

const weeklyPercentage =
    calculateProgress(
        weeklyCompletedTasks,
        weeklyTotalTasks
    );


// Display weekly summary

const weeklyCompletedElement =
    document.getElementById("weekly-completed");

const weeklyTotalElement =
    document.getElementById("weekly-total");

const weeklyPercentageElement =
    document.getElementById("weekly-percentage");

if (weeklyCompletedElement) {

    weeklyCompletedElement.textContent =
        weeklyCompletedTasks;
}

if (weeklyTotalElement) {

    weeklyTotalElement.textContent =
        weeklyTotalTasks;
}

if (weeklyPercentageElement) {

    weeklyPercentageElement.textContent =
        weeklyPercentage.toFixed(1) + "%";
}


// Display weekly progress bar

const weeklyProgressBar =
    document.getElementById("weekly-progress-bar");

if (weeklyProgressBar) {

    weeklyProgressBar.style.width =
        weeklyPercentage + "%";
}


// Display daily progress

const dailyProgressList =
    document.getElementById("daily-progress-list");

if (dailyProgressList) {

    dailyProgressList.innerHTML = "";

    weeklyProgressData.forEach(function (day) {

        const dailyCard =
            document.createElement("div");

        dailyCard.className = "daily-progress-item";

        const dailyHeading =
            document.createElement("h4");

        dailyHeading.textContent =
            `${day.dayName} (${day.date})`;

        const dailyDetails =
            document.createElement("p");

        dailyDetails.textContent =
            `${day.completed}/${day.total} tasks completed`;

        const dailyProgress =
            document.createElement("progress");

        dailyProgress.max = 100;

        dailyProgress.value = day.percentage;

        const dailyPercentage =
            document.createElement("p");

        dailyPercentage.textContent =
            day.percentage.toFixed(1) + "% completed";

        dailyCard.appendChild(dailyHeading);

        dailyCard.appendChild(dailyDetails);

        dailyCard.appendChild(dailyProgress);

        dailyCard.appendChild(dailyPercentage);

        dailyProgressList.appendChild(dailyCard);
    });
}


// Find best preparation day

const bestPreparationDay =
    weeklyProgressData.reduce(function (bestDay, currentDay) {

        if (currentDay.completed > bestDay.completed) {

            return currentDay;
        }

        return bestDay;

    }, weeklyProgressData[0]);


const bestPreparationDayElement =
    document.getElementById("best-preparation-day");

if (bestPreparationDayElement) {

    if (bestPreparationDay.completed === 0) {

        bestPreparationDayElement.textContent =
            "No tasks completed yet. Start your preparation today!";

    } else {

        bestPreparationDayElement.textContent =
            `${bestPreparationDay.dayName} was your best day with ${bestPreparationDay.completed} completed tasks!`;
    }
}


// Weekly motivation

const weeklyMotivationElement =
    document.getElementById("weekly-motivation");

if (weeklyMotivationElement) {

    if (weeklyPercentage >= 80) {

        weeklyMotivationElement.textContent =
            "Outstanding! You are building strong placement preparation habits!";

    } else if (weeklyPercentage >= 60) {

        weeklyMotivationElement.textContent =
            "Great progress! Keep your preparation consistent.";

    } else if (weeklyPercentage >= 30) {

        weeklyMotivationElement.textContent =
            "Good start! Try to complete more tasks every day.";

    } else {

        weeklyMotivationElement.textContent =
            "Every successful placement journey starts with consistent practice. Begin today!";
    }
}
