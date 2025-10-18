/*
    PART 1: THE INTERACTIVE COUNTER
*/

// Step 1: Select the HTML elements we need.
const counterDisplay = document.querySelector('#counter-display');
const incrementBtn = document.querySelector('#increment-button');
const decrementBtn = document.querySelector('#decrement-button');

// Step 2: Create a variable to store our count. We use 'let' because it will change.
let count = 0;

// Step 3: Create functions to handle the logic.
function incrementCounter() {
    count++; // Add 1 to the count
    counterDisplay.textContent = count; // Update the display on the page
}

function decrementCounter() {
    count--; // Subtract 1 from the count
    counterDisplay.textContent = count; // Update the display on the page
}

// Step 4: Tell our buttons to LISTEN for clicks and run our functions.
incrementBtn.addEventListener('click', incrementCounter);
decrementBtn.addEventListener('click', decrementCounter);

