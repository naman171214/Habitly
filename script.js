let Habits =[
  { 
    id: 1,
    name: "Drink Water",
    emoji:💦,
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
    name: "Bike Ride",, 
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
  return `
    <div class="habit-card">
      <span>${habit.emoji}</span>
      <h3>${habit.name}</h3>
      <button>Complete</button>
    </div>
  `;
}

function renderHabits() {
  const container = document.getElementById("habit-list");

  if (!container) return;

  container.innerHTML = habits
    .map(createHabitCard)
    .join("");
}

renderHabits();














