// ================================================
// AGE & DATE CALCULATOR
// MAIN APPLICATION FILE
// ================================================


// ================================================
// GET HTML ELEMENTS
// ================================================

const dobInput = document.getElementById("dob");

const startInput = document.getElementById("startDate");

const endInput = document.getElementById("endDate");

const calculateAgeBtn = document.getElementById("calculateAgeBtn");

const calculateDifferenceBtn = document.getElementById("calculateDifferenceBtn");

const resetAgeBtn = document.getElementById("resetAge");

const resetDifferenceBtn = document.getElementById("resetDifference");

const copyResultBtn = document.getElementById("copyResultBtn");

const inclusiveToggle = document.getElementById("inclusiveToggle");

const businessDaysToggle = document.getElementById("businessDaysToggle");


// ================================================
// DATE HELPER FUNCTIONS
// ================================================

function getToday() {

    const today = new Date();

    return new Date(
        today.getFullYear(),
        today.getMonth(),
        today.getDate()
    );
}


function parseDate(value) {

    if (!value) return null;

    const [year, month, day] = value.split("-").map(Number);

    const date = new Date(year, month - 1, day);

    if (
        date.getFullYear() !== year ||
        date.getMonth() !== month - 1 ||
        date.getDate() !== day
    ) {
        return null;
    }

    return date;
}


function toUTC(date) {

    return Date.UTC(
        date.getFullYear(),
        date.getMonth(),
        date.getDate()
    );
}


function daysInMonth(year, month) {

    return new Date(year, month + 1, 0).getDate();
}


function addDays(date, days) {

    const result = new Date(date);

    result.setDate(result.getDate() + days);

    return result;
}


function formatDate(date) {

    return date.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "long",
        year: "numeric"
    });
}


// ================================================
// EXACT AGE CALCULATION
// ================================================

function calculateAge(dob) {

    const today = getToday();

    let years = today.getFullYear() - dob.getFullYear();

    let months = today.getMonth() - dob.getMonth();

    let days = today.getDate() - dob.getDate();


    // Adjust days

    if (days < 0) {

        months--;

        const previousMonthDays = daysInMonth(
            today.getFullYear(),
            today.getMonth() - 1
        );

        days += previousMonthDays;
    }


    // Adjust months

    if (months < 0) {

        years--;

        months += 12;
    }


    return {
        years,
        months,
        days
    };
}


// ================================================
// NEXT BIRTHDAY CALCULATION
// ================================================

function getNextBirthday(dob) {

    const today = getToday();

    let year = today.getFullYear();

    let birthdayDay = Math.min(
        dob.getDate(),
        daysInMonth(year, dob.getMonth())
    );

    let nextBirthday = new Date(
        year,
        dob.getMonth(),
        birthdayDay
    );


    // If birthday has passed, use next year

    if (nextBirthday < today) {

        year++;

        birthdayDay = Math.min(
            dob.getDate(),
            daysInMonth(year, dob.getMonth())
        );

        nextBirthday = new Date(
            year,
            dob.getMonth(),
            birthdayDay
        );
    }


    const daysRemaining = Math.round(
        (toUTC(nextBirthday) - toUTC(today)) /
        (1000 * 60 * 60 * 24)
    );


    return {
        daysRemaining,
        weekday: nextBirthday.toLocaleDateString("en-IN", {
            weekday: "long"
        }),
        turningAge: year - dob.getFullYear()
    };
}


// ================================================
// TOTAL AGE STATISTICS
// ================================================

function getAgeStatistics(dob) {

    const today = getToday();

    const totalDays = Math.floor(
        (toUTC(today) - toUTC(dob)) /
        (1000 * 60 * 60 * 24)
    );


    return {

        totalDays,

        totalWeeks: Math.floor(totalDays / 7),

        totalHours: totalDays * 24,

        totalMinutes: totalDays * 24 * 60

    };
}


// ================================================
// GET BIRTH FACTS
// ================================================

function getBirthFacts(dob) {

    return {

        zodiac: getZodiac(
            dob.getMonth() + 1,
            dob.getDate()
        ),

        weekday: getBirthWeekday(dob),

        birthstone: getBirthstone(
            dob.getMonth() + 1
        ),

        generation: getGeneration(
            dob.getFullYear()
        )

    };
}


// ================================================
// HANDLE AGE CALCULATION
// ================================================

function handleAgeCalculation() {

    clearError("ageError");

    hideAgeResult();


    const dob = parseDate(dobInput.value);

    const today = getToday();


    if (!dob) {

        showError("ageError", "Please select a valid date of birth.");

        return;
    }


    if (dob > today) {

        showError("ageError", "Date of birth cannot be in the future.");

        return;
    }


    // Calculate age

    const age = calculateAge(dob);

    const birthday = getNextBirthday(dob);

    const statistics = getAgeStatistics(dob);

    const facts = getBirthFacts(dob);


    // Prepare complete result

    const result = {

        age,

        birthday,

        facts,

        ...statistics

    };


    // Display result using ui.js

    displayAgeResult(result);


    // Save recent age details

    saveRecentAge(
        dobInput.value,
        result
    );

}


// ================================================
// CALENDAR DATE DIFFERENCE
// ================================================

function calculateDateDifference(startDate, endDate) {

    let years = endDate.getFullYear() - startDate.getFullYear();

    let months = endDate.getMonth() - startDate.getMonth();

    let days = endDate.getDate() - startDate.getDate();


    // Adjust days

    if (days < 0) {

        months--;

        const previousMonthDays = daysInMonth(
            endDate.getFullYear(),
            endDate.getMonth() - 1
        );

        days += previousMonthDays;
    }


    // Adjust months

    if (months < 0) {

        years--;

        months += 12;
    }


    const totalDays = Math.floor(
        (toUTC(endDate) - toUTC(startDate)) /
        (1000 * 60 * 60 * 24)
    );


    return {
        years,
        months,
        days,
        totalDays
    };

}


// ================================================
// CALCULATE BUSINESS DAYS
// ================================================

function calculateBusinessDays(startDate, endDate) {

    let count = 0;

    let currentDate = new Date(startDate);


    while (currentDate <= endDate) {

        const day = currentDate.getDay();

        // Monday to Friday

        if (day !== 0 && day !== 6) {

            count++;

        }

        currentDate = addDays(currentDate, 1);

    }


    return count;

}


// ================================================
// HANDLE DATE DIFFERENCE
// ================================================

function handleDifferenceCalculation() {

    clearError("differenceError");

    hideDifferenceResult();


    const startDate = parseDate(startInput.value);

    const endDate = parseDate(endInput.value);


    if (!startDate || !endDate) {

        showError(
            "differenceError",
            "Please select both valid dates."
        );

        return;
    }


    if (startDate > endDate) {

        showError(
            "differenceError",
            "End date must be after the start date."
        );

        return;
    }


    // Inclusive date calculation

    const calculationEndDate = inclusiveToggle.checked
        ? addDays(endDate, 1)
        : endDate;


    const difference = calculateDateDifference(
        startDate,
        calculationEndDate
    );


    // Calculate total days

    const totalDays = difference.totalDays;


    // Calculate business days

    const businessDays = calculateBusinessDays(
        startDate,
        inclusiveToggle.checked
            ? endDate
            : addDays(endDate, -1)
    );


    // Prepare result

    const result = {

        years: difference.years,

        months: difference.months,

        days: difference.days,

        weeks: Math.floor(totalDays / 7),

        hours: totalDays * 24,

        minutes: totalDays * 24 * 60,

        businessDays: businessDays

    };


    // Display result using ui.js

    displayDifferenceResult(result);


    // Hide business day result when unchecked

    const businessDaysElement = document.getElementById("businessDays");

    if (businessDaysElement) {

        businessDaysElement.closest("div").hidden =
            !businessDaysToggle.checked;

    }

}


// ================================================
// RESET AGE CALCULATOR
// ================================================

function resetAgeCalculator() {

    dobInput.value = "";

    clearError("ageError");

    hideAgeResult();

    clearRecentAge();

}


// ================================================
// RESET DATE DIFFERENCE
// ================================================

function resetDifferenceCalculator() {

    startInput.value = "";

    endInput.value = "";

    inclusiveToggle.checked = false;

    businessDaysToggle.checked = false;

    clearError("differenceError");

    hideDifferenceResult();

    const businessDaysElement = document.getElementById("businessDays");

    if (businessDaysElement) {

        businessDaysElement.closest("div").hidden = false;

    }

}


// ================================================
// COPY AGE RESULT
// ================================================

function handleCopyResult() {

    const dob = dobInput.value;

    if (!dob) return;


    const result = getAgeStatistics(parseDate(dob));

    const age = calculateAge(parseDate(dob));

    const birthday = getNextBirthday(parseDate(dob));

    const facts = getBirthFacts(parseDate(dob));


    const text = `
AGE & DATE CALCULATOR

Date of Birth: ${formatDate(parseDate(dob))}

Age: ${age.years} Years, ${age.months} Months, ${age.days} Days

Total Days: ${result.totalDays}

Total Weeks: ${result.totalWeeks}

Total Hours: ${result.totalHours}

Total Minutes: ${result.totalMinutes}

Next Birthday: ${birthday.daysRemaining} Days Remaining

Birthday Weekday: ${birthday.weekday}

Zodiac: ${facts.zodiac}

Birthstone: ${facts.birthstone}

Born On: ${facts.weekday}

Generation: ${facts.generation}
    `;


    copyAgeResult(text);

}


// ================================================
// BUTTON EVENT LISTENERS
// ================================================


// AGE CALCULATOR

calculateAgeBtn.addEventListener(
    "click",
    handleAgeCalculation
);


if (resetAgeBtn) {

    resetAgeBtn.addEventListener(
        "click",
        resetAgeCalculator
    );

}


copyResultBtn.addEventListener(
    "click",
    handleCopyResult
);


// DATE DIFFERENCE

calculateDifferenceBtn.addEventListener(
    "click",
    handleDifferenceCalculation
);


if (resetDifferenceBtn) {

    resetDifferenceBtn.addEventListener(
        "click",
        resetDifferenceCalculator
    );

}


// ================================================
// END OF APPLICATION
// ================================================