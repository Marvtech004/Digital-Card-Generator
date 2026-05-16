// Map the Input fields to the Display elements
const inputs = {
    nameInput: document.getElementById('displayName'),
    jobInput: document.getElementById('displayJob'),
    emailInput: document.getElementById('displayEmail'),
    phoneInput: document.getElementById('displayPhone')
};

// Add event listeners to all inputs
Object.keys(inputs).forEach(id => {
    document.getElementById(id).addEventListener('keyup', function() {
        // If the input is empty, show a placeholder, otherwise show input value
        inputs[id].innerText = this.value.length > 0 ? this.value : "---";
    });
});