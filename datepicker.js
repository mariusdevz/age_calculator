const { DateTime } = luxon;

flatpickr("#birthDate", {
    dateFormat: "d/m/Y",
    maxDate: "today"
});

const button = document.getElementById("calculateBtn");
const result = document.getElementById("result");

button.addEventListener("click", () => {
    const input = document.getElementById("birthDate").value;

    if (!input) {
        result.textContent = "Please select a birth date.";
        return;
    }

    const birthDate = DateTime.fromFormat(input, "d/M/yyyy");
    const today = DateTime.now();

    if (!birthDate.isValid || birthDate > today) {
        result.textContent = "Please enter a valid birth date.";
        return;
    }

    const age = today.diff(birthDate, ["years", "months", "days"]).toObject();

    result.textContent =
        `You are ${Math.floor(age.years)} years ` +
        `${Math.floor(age.months)} months ` +
        `${Math.floor(age.days)} days old`;
});