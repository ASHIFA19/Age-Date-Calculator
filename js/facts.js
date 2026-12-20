
// ZODIAC SIGN

function getZodiac(month, day) {

    const zodiacSigns = [
        { name: "Capricorn", start: [1, 1], end: [1, 19] },
        { name: "Aquarius", start: [1, 20], end: [2, 18] },
        { name: "Pisces", start: [2, 19], end: [3, 20] },
        { name: "Aries", start: [3, 21], end: [4, 19] },
        { name: "Taurus", start: [4, 20], end: [5, 20] },
        { name: "Gemini", start: [5, 21], end: [6, 20] },
        { name: "Cancer", start: [6, 21], end: [7, 22] },
        { name: "Leo", start: [7, 23], end: [8, 22] },
        { name: "Virgo", start: [8, 23], end: [9, 22] },
        { name: "Libra", start: [9, 23], end: [10, 22] },
        { name: "Scorpio", start: [10, 23], end: [11, 21] },
        { name: "Sagittarius", start: [11, 22], end: [12, 21] },
        { name: "Capricorn", start: [12, 22], end: [12, 31] }
    ];

    const sign = zodiacSigns.find(item => {
        const [startMonth, startDay] = item.start;
        const [endMonth, endDay] = item.end;

        const afterStart =
            month > startMonth ||
            (month === startMonth && day >= startDay);

        const beforeEnd =
            month < endMonth ||
            (month === endMonth && day <= endDay);

        return afterStart && beforeEnd;
    });

    return sign ? sign.name : "Unknown";
}


// BIRTH WEEKDAY

function getBirthWeekday(date) {

    const weekdays = [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
    ];

    return weekdays[date.getDay()];
}


// BIRTHSTONE

function getBirthstone(month) {

    const birthstones = [
        "Garnet",
        "Amethyst",
        "Aquamarine",
        "Diamond",
        "Emerald",
        "Pearl",
        "Ruby",
        "Peridot",
        "Sapphire",
        "Opal",
        "Topaz",
        "Turquoise"
    ];

    return birthstones[month - 1] || "Unknown";
}


// GENERATION

function getGeneration(year) {

    if (year >= 2013 && year <= 2026) {
        return "Generation Alpha";
    }

    if (year >= 1997 && year <= 2012) {
        return "Generation Z";
    }

    if (year >= 1981 && year <= 1996) {
        return "Millennials";
    }

    if (year >= 1965 && year <= 1980) {
        return "Generation X";
    }

    if (year >= 1946 && year <= 1964) {
        return "Baby Boomers";
    }

    if (year >= 1928 && year <= 1945) {
        return "Silent Generation";
    }

    return "Other Generation";
}
