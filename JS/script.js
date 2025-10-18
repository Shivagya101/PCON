// Step 1: Select the elements we need to work with.
const toggleButton = document.querySelector('#toggle-button');
const body = document.querySelector('body');
const title = document.querySelector('h1');

// Step 2: Create a function to be our "light switch".
function toggleDarkMode() {
    // This one line is the magic! It adds or removes the 'dark-mode' class from the body.
    body.classList.toggle('dark-mode');

    // Bonus: Let's also change the title text.
    if (body.classList.contains('dark-mode')) {
        title.textContent = "Dark Mode";
    } else {
        title.textContent = "Light Mode";
    }
}

// Step 3: Tell the button to LISTEN for a 'click' and run our function when it happens.
toggleButton.addEventListener('click', toggleDarkMode);