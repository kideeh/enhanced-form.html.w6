/* ================================
   Part 1: JavaScript Basics
   ================================ */

// Ask visitor for name and age
const visitorName = prompt("Welcome to PLP Academy’s Cultural Day! What’s your name?");
let visitorAge = Number(prompt("How old are you?")); // Convert input to number

// Conditional logic based on age
if (visitorAge >= 18) {
  console.log(`${visitorName}, you are old enough to attend without supervision.`);
} else {
  console.log(`${visitorName}, you may need a guardian to attend.`);
}

// Update greeting on page
const headerTitle = document.querySelector("header h2");
if (visitorName) {
  headerTitle.textContent = `Annual Cultural Day - Welcome, ${visitorName}! 👋`;
}


/* ================================
   Part 2: Functions
   ================================ */

/**
 * Function: calculateTotalTickets
 * Purpose: Calculate ticket total cost including tax
 * @param {number} pricePerTicket - Cost of one ticket
 * @param {number} quantity - Number of tickets
 * @param {number} taxRate - Tax rate (default = 5%)
 * @returns {string} - Total cost (2 decimal places)
 */
function calculateTotalTickets(pricePerTicket, quantity, taxRate = 0.05) {
  const subtotal = pricePerTicket * quantity;
  const total = subtotal + subtotal * taxRate;
  return total.toFixed(2);
}

/**
 * Function: toggleHighlight
 * Purpose: Highlight or unhighlight a table row when clicked
 * @param {HTMLElement} row - The clicked table row
 */
function toggleHighlight(row) {
  row.classList.toggle("highlighted");
}


/* ================================
   Part 3: Loops
   ================================ */

// Loop 1: Simple countdown in console
console.log("Countdown to event:");
for (let i = 5; i >= 1; i--) {
  console.log(i);
}
console.log("🎉 Event Day is here!");

// Loop 2: Log program activities
const activities = [
  "Opening Ceremony",
  "Traditional Dance",
  "Drama Skits",
  "Poetry Recital",
  "Guest Speech",
  "Closing Remarks"
];

activities.forEach((activity, index) => {
  console.log(`Activity ${index + 1}: ${activity}`);
});


/* ================================
   Part 4: DOM Manipulation
   ================================ */

// Form: Show feedback on submission
const form = document.getElementById("registrationForm");
form.addEventListener("submit", function (event) {
  event.preventDefault(); // Prevent reload

  const name = document.getElementById("fullname").value;
  const role = document.getElementById("role").value;

  alert(`Thank you for registering, ${name}! We’re excited to see you as a ${role}. 🎉`);
  this.reset(); // Clear form
});

// Add note below schedule table
const note = document.createElement("p");
note.textContent = "✨ Note: Times are subject to change. Please check back for updates.";
note.style.fontStyle = "italic";
document.querySelector("#schedule").appendChild(note);

// Make table rows clickable (toggle highlight)
const rows = document.querySelectorAll("tbody tr");
rows.forEach(row => {
  row.addEventListener("click", () => toggleHighlight(row));
});


/* ================================
   Part 5: Ticket Estimator
   ================================ */

// Calculate ticket cost dynamically
const ticketInput = document.getElementById("tickets");
const calcBtn = document.getElementById("calcBtn");
const totalCostDisplay = document.getElementById("totalCost");

calcBtn.addEventListener("click", () => {
  const quantity = Number(ticketInput.value);
  const pricePerTicket = 200; // Example price in KES
  const total = calculateTotalTickets(pricePerTicket, quantity);
  totalCostDisplay.textContent = `Total: KES ${total}`;
});
