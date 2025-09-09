// First, we grab the elements we need from the page
const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn'); // This gets ALL buttons

// We'll add a single click listener to each button
buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.value;

        // Now we decide what to do based on which button was clicked
        if (value === 'C') {
            // If it's 'C', we just clear the display
            display.value = '';
        } else if (value === '=') {
            // If it's '=', we try to calculate the result
            try {
                // The eval() function is a simple way to compute a string expression.
                // Be careful! In a real-world, public website, eval() can be a security risk.
                // For a personal project like this, it's perfectly fine.
                display.value = eval(display.value);
            } catch (error) {
                // If the expression is invalid (e.g., "5**"), show an error
                display.value = 'Error';
            }
        } else {
            // For any other button (numbers, operators), just add its value to the display
            display.value += value;
        }
    });
});
