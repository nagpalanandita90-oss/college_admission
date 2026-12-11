
// Get the registration form
const form = document.getElementById("interestForm");

// Get the status message element
const formStatus = document.getElementById("formStatus");

// Add submit event listener
form.addEventListener("submit", function(event) {

    // Prevent default form submission
    event.preventDefault();

    // Check form validation
    if (!form.checkValidity()) {

        form.reportValidity();

        return;
    }

    // Get user input values
    const fullName = document.getElementById("fullName").value.trim();

    const email = document.getElementById("email").value.trim();

    const interest = document.getElementById("interest").value;

    // Display success message
    formStatus.textContent =
        "Thank you, " + fullName +
        "! Your interest in " + interest +
        " has been registered successfully.";

    formStatus.className = "mt-3 mb-0 text-success fw-bold";

    // Reset the form
    form.reset();

});


// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(function(link) {

    link.addEventListener("click", function(event) {

        const targetId = this.getAttribute("href");

        const target = document.querySelector(targetId);

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});
