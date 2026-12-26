const habitForm = document.getElementById("habit-form");
const habitInput = document.getElementById("habit-input");
const habitsList = document.getElementById("habits-list");

const doneTodayElement = document.getElementById("done-today");
const totalHabitsElement = document.getElementById("total-habits");

const emptyState = document.getElementById("empty-state");
const formMessage = document.getElementById("form-message");

const quoteText = document.getElementById("quote-text");
const quoteAuthor = document.getElementById("quote-author");

const currentDateElement = document.getElementById("current-date");


const STORAGE_KEY = "habitly-habits";




function getTodayDate() {
    return new Date().toLocaleDateString("en-CA");
}


function loadHabits() {
    try {
        const savedHabits = localStorage.getItem(STORAGE_KEY);

        if (!savedHabits) {
            return [];
        }

        const parsedHabits = JSON.parse(savedHabits);

        if (!Array.isArray(parsedHabits)) {
            return [];
        }

        return parsedHabits.filter(habit =>
            habit &&
            typeof habit.name === "string" &&
            Array.isArray(habit.completedDates)
        );

    } catch (error) {
        console.error("Error loading habits:", error);
        return [];
    }
}




let habits = loadHabits();



function saveHabits() {
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(habits)
        );

        return true;

    } catch (error) {
        console.error("Error saving habits:", error);
        showMessage("Unable to save your habits.", "error");
        return false;
    }
}




function showMessage(message, type = "success") {
    formMessage.textContent = message;

    formMessage.style.color =
        type === "error" ? "red" : "green";

    setTimeout(() => {
        formMessage.textContent = "";
    }, 3000);
}




function createHabitCard(habit) {

    const card = document.createElement("div");
    card.className = "habit-card";

    const title = document.createElement("h3");
    title.textContent = `${habit.emoji || "🌱"} ${habit.name}`;

    const status = document.createElement("p");

    const isCompleted = habit.completedDates.includes(
        getTodayDate()
    );

    status.textContent = isCompleted
        ? "Completed today! 🎉"
        : "Keep going! 💪";

    const completeButton = document.createElement("button");

    completeButton.type = "button";
    completeButton.className = "complete-btn";

    completeButton.textContent = isCompleted
        ? "Undo"
        : "Complete";

    if (isCompleted) {
        completeButton.classList.add("completed");
    }

    completeButton.addEventListener("click", () => {
        toggleHabit(habit.id);
    });

    const deleteButton = document.createElement("button");

    deleteButton.type = "button";
    deleteButton.className = "delete-btn";
    deleteButton.textContent = "🗑️ Delete";

    deleteButton.addEventListener("click", () => {
        deleteHabit(habit.id);
    });

    card.appendChild(title);
    card.appendChild(status);
    card.appendChild(completeButton);
    card.appendChild(deleteButton);

    return card;
}

function renderHabits() {

    habitsList.innerHTML = "";

    if (habits.length === 0) {
        emptyState.style.display = "block";
    } else {
        emptyState.style.display = "none";
    }

    habits.forEach(habit => {
        const habitCard = createHabitCard(habit);
        habitsList.appendChild(habitCard);
    });

    updateStats();
}




function updateStats() {

    const today = getTodayDate();

    const completedCount = habits.filter(habit =>
        habit.completedDates.includes(today)
    ).length;

    doneTodayElement.textContent =
        `${completedCount}/${habits.length}`;

    totalHabitsElement.textContent = habits.length;
}




function addHabit(event) {

    event.preventDefault();

    const habitName = habitInput.value.trim();

    if (habitName === "") {
        showMessage("Please enter a habit name!", "error");
        habitInput.focus();
        return;
    }

    const duplicateHabit = habits.some(habit =>
        habit.name.toLowerCase() === habitName.toLowerCase()
    );

    if (duplicateHabit) {
        showMessage("This habit already exists!", "error");
        habitInput.focus();
        return;
    }

    const selectedEmoji = document.querySelector(
        'input[name="emoji"]:checked'
    );

    const newHabit = {
        id: Date.now().toString() +
            Math.random().toString(36).slice(2),

        name: habitName,

        emoji: selectedEmoji
            ? selectedEmoji.value
            : "🌱",

        completedDates: []
    };

    habits.push(newHabit);

    saveHabits();

    renderHabits();

    habitForm.reset();

    showMessage("Habit added successfully! 🎉");

    habitInput.focus();
}


function toggleHabit(id) {

    const habit = habits.find(item => item.id === id);

    if (!habit) return;

    const today = getTodayDate();

    const completedIndex =
        habit.completedDates.indexOf(today);

    if (completedIndex === -1) {

        habit.completedDates.push(today);

    } else {

        habit.completedDates.splice(completedIndex, 1);

    }

    saveHabits();

    renderHabits();
}




function deleteHabit(id) {

    const habit = habits.find(item => item.id === id);

    if (!habit) return;

    const confirmed = confirm(
        `Are you sure want to delete "${habit.name}"?`
    );

    if (!confirmed) return;

    habits = habits.filter(item => item.id !== id);

    saveHabits();

    renderHabits();

    showMessage("Habit deleted successfully!");
}




function displayDate() {

    const today = new Date();

    currentDateElement.textContent =
        today.toLocaleDateString("en-IN", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });
}



async function loadDailyQuote() {

    const fallbackQuotes = [
        {
            quote: "Great things are done by a series of small things brought together.",
            author: "Vincent van Gogh"
        },
        {
            quote: "Success is the sum of small efforts repeated day in and day out.",
            author: "Robert Collier"
        },
        {
            quote: "The secret of getting ahead is getting started.",
            author: "Mark Twain"
        }
    ];

    quoteText.textContent = "Loading...";
    quoteAuthor.textContent = "";

    try {

        const response = await fetch(
            "https://dummyjson.com/quotes/random"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch quote");
        }

        const data = await response.json();

        quoteText.textContent = `"${data.quote}"`;
        quoteAuthor.textContent = `— ${data.author}`;

    } catch (error) {

        console.error("Quote error:", error);

        const randomIndex = Math.floor(
            Math.random() * fallbackQuotes.length
        );

        const fallbackQuote = fallbackQuotes[randomIndex];

        quoteText.textContent =
            `"${fallbackQuote.quote}"`;

        quoteAuthor.textContent =
            `— ${fallbackQuote.author}`;
    }
}


habitForm.addEventListener("submit", addHabit);




function initializeHabitly() {

    displayDate();

    renderHabits();

    loadDailyQuote();

}


initializeHabitly();
