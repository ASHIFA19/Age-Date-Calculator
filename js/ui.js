
// ========================================
// AGE & DATE CALCULATOR - UI.JS
// ========================================


// ========================================
// GET HTML ELEMENTS
// ========================================

const ageTab = document.getElementById("ageTab");
const differenceTab = document.getElementById("differenceTab");

const ageSection = document.getElementById("ageSection");
const differenceSection = document.getElementById("differenceSection");


// ========================================
// TAB SWITCHING
// ========================================

function showAgeTab() {

    ageSection.hidden = false;
    differenceSection.hidden = true;

    ageTab.classList.add("active");
    differenceTab.classList.remove("active");
}


function showDifferenceTab() {

    ageSection.hidden = true;
    differenceSection.hidden = false;

    ageTab.classList.remove("active");
    differenceTab.classList.add("active");
}


// ========================================
// TAB BUTTON EVENTS
// ========================================

ageTab.addEventListener("click", showAgeTab);

differenceTab.addEventListener("click", showDifferenceTab);


// ========================================
// DISPLAY AGE RESULT
// ========================================

function displayAgeResult(result) {

    document.getElementById("years").textContent =
        result.age.years;

    document.getElementById("months").textContent =
        result.age.months;

    document.getElementById("days").textContent =
        result.age.days;


    document.getElementById("totalDays").textContent =
        result.totalDays.toLocaleString();

    document.getElementById("totalWeeks").textContent =
        result.totalWeeks.toLocaleString();

    document.getElementById("totalHours").textContent =
        result.totalHours.toLocaleString();

    document.getElementById("totalMinutes").textContent =
        result.totalMinutes.toLocaleString();


    document.getElementById("birthdayCountdown").textContent =
        result.birthday.daysRemaining === 0
            ? "Happy Birthday!"
            : result.birthday.daysRemaining + " days remaining";


    document.getElementById("birthdayWeekday").textContent =
        "Birthday Weekday: " + result.birthday.weekday;


    document.getElementById("turningAge").textContent =
        "You will turn " + result.birthday.turningAge;


    document.getElementById("zodiac").textContent =
        "Zodiac Sign: " + result.facts.zodiac;


    document.getElementById("birthWeekday").textContent =
        "Born On: " + result.facts.weekday;


    document.getElementById("birthstone").textContent =
        "Birthstone: " + result.facts.birthstone;


    document.getElementById("generation").textContent =
        "Generation: " + result.facts.generation;


    document.getElementById("ageResult").hidden = false;

}


// ========================================
// DISPLAY DATE DIFFERENCE RESULT
// ========================================

function displayDifferenceResult(result) {

    document.getElementById("differenceDays").textContent =
        result.days.toLocaleString();

    document.getElementById("differenceWeeks").textContent =
        result.weeks.toLocaleString();

    document.getElementById("differenceMonths").textContent =
        result.months.toLocaleString();

    document.getElementById("differenceYears").textContent =
        result.years.toLocaleString();

    document.getElementById("differenceHours").textContent =
        result.hours.toLocaleString();

    document.getElementById("differenceMinutes").textContent =
        result.minutes.toLocaleString();

    document.getElementById("businessDays").textContent =
        result.businessDays.toLocaleString();


    document.getElementById("differenceResult").hidden = false;

}


// ========================================
// DISPLAY ERROR
// ========================================

function showError(elementId, message) {

    document.getElementById(elementId).textContent = message;

}


// ========================================
// CLEAR ERROR
// ========================================

function clearError(elementId) {

    document.getElementById(elementId).textContent = "";

}


// ========================================
// HIDE AGE RESULT
// ========================================

function hideAgeResult() {

    document.getElementById("ageResult").hidden = true;

}


// ========================================
// HIDE DIFFERENCE RESULT
// ========================================

function hideDifferenceResult() {

    document.getElementById("differenceResult").hidden = true;

}


// ========================================
// COPY RESULT
// ========================================

async function copyAgeResult(text) {

    try {

        await navigator.clipboard.writeText(text);

        alert("Age result copied successfully!");

    } catch (error) {

        console.error("Copy failed:", error);

        alert("Unable to copy result. Please try again.");

    }

}


// ========================================
// END OF UI.JS
// ========================================
