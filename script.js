let Habits =[
  { 
    id: 1,
    name: "Drink Water",
    emoji:"💦",
    completeDates: []
},
 { 
    id: 2,
    name: "Playing Football", 
    emoji: "⚽",
    completeDates: []
}, 
{ 
    id: 3,
    name: "Gym Workout", 
    emoji: "💪",
    completeDates: []
},
{ 
    id: 4,
    name: "Bike Ride", 
    emoji: "🚲",
    completeDates: []
},
{ 
    id: 5,
    name: "Learn Coding", 
    emoji: "💻",
    completeDates: []
}
]  
   function createHabitCard(habit) {
  const today = new Date().toLocaleDateString('en-CA');

  const isCompleted = habit.completedDates.includes(today);

  return `
    <div class="habit-card">
      <span>${habit.emoji}</span>
      <h3>${habit.name}</h3>

      <button onclick="toggleComplete(${habit.id})">
        ${isCompleted ? "Completed ✓" : "Complete"}
      </button>

      <button onclick="deleteHabit(${habit.id})">
        Delete
      </button>
    </div>
  `;
}
function toggleComplete(id) {
  const today = new Date().toLocaleDateString('en-CA');

  const habit = habits.find(h => h.id === id);

  if (!habit) return;

  if (habit.completedDates.includes(today)) {
    habit.completedDates = habit.completedDates.filter(
      date => date !== today
    );
  } else {
    habit.completedDates.push(today);
  }

  renderHabits();
}
 function deleteHabit(id) {
  const confirmDelete = confirm(
    "Are you sure want to delete this habit?"
  );

  if (!confirmDelete) return;

  habits = habits.filter(habit => habit.id !== id);

  renderHabits();
}







function renderHabits() {
  const container = document.getElementById("habit-list");

  if (!container) return;

  container.innerHTML = habits
    .map(createHabitCard)
    .join("");
}

renderHabits();

let selectedEmoji = "💦";

function selectEmoji(emoji) {
  selectedEmoji = emoji;
}

function addHabit() {
  const input = document.getElementById("habit-input");
  const message = document.getElementById("habit-message");

  const name = input.value.trim();

  if (name === "") {
    message.textContent = "Please enter a habit name!";
    return;
  }

  const duplicate = habits.some(
    habit => habit.name.toLowerCase() === name.toLowerCase()
  );

  if (duplicate) {
    message.textContent = "This habit already exists!";
    return;
  }

  habits.push({
    id: Date.now(),
    name: name,
    emoji: selectedEmoji,
    completedDates: []
  });

  input.value = "";
  message.textContent = "Habit added successfully!";

  renderHabits();
}

document.getElementById("habit-input")
  .addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
      addHabit();
    }
  });













