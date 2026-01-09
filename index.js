let isDOBOpen = false;
let dateOfBirth = null;
let timerId = null;

/* ===== ELEMENTS ===== */
const settingsCogEl = document.getElementById("settingIcon");
const settingContentEl = document.getElementById("settingContent");
const initialTextElement = document.getElementById("initialText");
const afterDOBButtonEl = document.getElementById("afterDOBButton");
const dobButton = document.getElementById("dobButton");
const dobInputEl = document.getElementById("dobInput");

const yearEl = document.getElementById("Year");
const monthEl = document.getElementById("Months");
const dayEl = document.getElementById("Days");
const hourEl = document.getElementById("Hours");
const minEl = document.getElementById("Minutes");
const secEl = document.getElementById("Second");

/* ===== HELPERS ===== */
const makeTwoDigitNumber = (number) => {
  return number < 10 ? `0${number}` : `${number}`;
};

/* ===== TOGGLE SETTINGS ===== */
const toggleDateOfBirthSelector = () => {
  settingContentEl.classList.toggle("hide");
  isDOBOpen = !isDOBOpen;
};

/* ===== AGE UPDATE (REAL CALENDAR LOGIC) ===== */
const updateAge = () => {
  if (!dateOfBirth) return;

  const now = new Date();

  let years = now.getFullYear() - dateOfBirth.getFullYear();
  let months = now.getMonth() - dateOfBirth.getMonth();
  let days = now.getDate() - dateOfBirth.getDate();

  if (days < 0) {
    months--;
    const prevMonthDays = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    days += prevMonthDays;
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  let hours = now.getHours() - dateOfBirth.getHours();
  let minutes = now.getMinutes() - dateOfBirth.getMinutes();
  let seconds = now.getSeconds() - dateOfBirth.getSeconds();

  if (seconds < 0) {
    seconds += 60;
    minutes--;
  }

  if (minutes < 0) {
    minutes += 60;
    hours--;
  }

  if (hours < 0) {
    hours += 24;
  }

  yearEl.innerHTML = makeTwoDigitNumber(years);
  monthEl.innerHTML = makeTwoDigitNumber(months);
  dayEl.innerHTML = makeTwoDigitNumber(days);
  hourEl.innerHTML = makeTwoDigitNumber(hours);
  minEl.innerHTML = makeTwoDigitNumber(minutes);
  secEl.innerHTML = makeTwoDigitNumber(seconds);
};

/* ===== SET DOB HANDLER ===== */
const setDOBHandler = () => {
  const dateString = dobInputEl.value;

  const y = localStorage.getItem("year");
  const m = localStorage.getItem("month");
  const d = localStorage.getItem("day");
  const h = localStorage.getItem("hour");
  const min = localStorage.getItem("minute");
  const s = localStorage.getItem("second");

  if (dateString) {
    // timezone safe parsing
    const [yy, mm, dd] = dateString.split("-");
    dateOfBirth = new Date(yy, mm - 1, dd, 0, 0, 0);
  } else if (y && m && d && h && min && s) {
    dateOfBirth = new Date(
      Number(y),
      Number(m),
      Number(d),
      Number(h),
      Number(min),
      Number(s)
    );
  } else {
    dateOfBirth = null;
  }

  if (dateOfBirth) {
    localStorage.setItem("year", dateOfBirth.getFullYear());
    localStorage.setItem("month", dateOfBirth.getMonth());
    localStorage.setItem("day", dateOfBirth.getDate());
    localStorage.setItem("hour", dateOfBirth.getHours());
    localStorage.setItem("minute", dateOfBirth.getMinutes());
    localStorage.setItem("second", dateOfBirth.getSeconds());

    initialTextElement.classList.add("hide");
    afterDOBButtonEl.classList.remove("hide");

    updateAge();

    if (timerId) clearInterval(timerId);
    timerId = setInterval(updateAge, 1000);
  } else {
    afterDOBButtonEl.classList.add("hide");
    initialTextElement.classList.remove("hide");
  }
};

/* ===== INIT ===== */
setDOBHandler();

/* ===== EVENTS ===== */
settingsCogEl.addEventListener("click", toggleDateOfBirthSelector);
dobButton.addEventListener("click", setDOBHandler);
