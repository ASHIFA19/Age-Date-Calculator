
// STORAGE KEY

const STORAGE_KEY = "age:recent";


// SAVE RECENT AGE DETAILS

function saveRecentAge(dob, summary) {

    const entry = {
        dob: dob,
        computedAt: new Date().toISOString(),
        summary: summary
    };

    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(entry)
        );

        return true;

    } catch (error) {
        console.error("Unable to save age details:", error);
        return false;
    }
}


// GET RECENT AGE DETAILS

function getRecentAge() {

    try {
        const storedData = localStorage.getItem(STORAGE_KEY);

        if (!storedData) {
            return null;
        }

        return JSON.parse(storedData);

    } catch (error) {
        console.error("Unable to read saved age details:", error);
        return null;
    }
}


// CLEAR RECENT AGE DETAILS

function clearRecentAge() {

    try {
        localStorage.removeItem(STORAGE_KEY);
        return true;

    } catch (error) {
        console.error("Unable to clear saved details:", error);
        return false;
    }
}
