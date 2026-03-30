let foods = JSON.parse(localStorage.getItem("foods")) || [];

// DOM Elements
const form = document.getElementById("food-form");
const foodList = document.getElementById("food-list");
const totalDisplay = document.getElementById("total");
const resetBtn = document.getElementById("reset");

// Save to localStorage
function saveData() {
  localStorage.setItem("foods", JSON.stringify(foods));
}

// Render UI
function renderFoods() {
  foodList.innerHTML = "";

  foods.forEach((food, index) => {
    const li = document.createElement("li");
    li.className = "flex justify-between items-center bg-gray-200 p-2 mb-2 rounded";

    li.innerHTML = `
      ${food.name} - ${food.calories} kcal
      <button onclick="removeFood(${index})" class="text-red-500">X</button>
    `;

    foodList.appendChild(li);
  });

  updateTotal();
}

// Update total calories
function updateTotal() {
  const total = foods.reduce((sum, food) => sum + food.calories, 0);
  totalDisplay.textContent = total;
}

// Add food
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("food-name").value;
  const calories = parseInt(document.getElementById("calories").value);

  foods.push({ name, calories });

  saveData();
  renderFoods();

  form.reset();
});

// Remove food
function removeFood(index) {
  foods.splice(index, 1);
  saveData();
  renderFoods();
}

// Reset day
resetBtn.addEventListener("click", () => {
  foods = [];
  saveData();
  renderFoods();
});

// Load on start
renderFoods();
async function fetchCalories(foodName) {
  try {
    // Simulated API
    const response = await fetch("https://jsonplaceholder.typicode.com/posts/1");
    await response.json();

    // Fake calorie data
    return Math.floor(Math.random() * 500) + 50;
  } catch (error) {
    alert("Error fetching calorie data");
    return 0;
  }
}