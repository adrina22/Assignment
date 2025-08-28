// Wait for the DOM to load
document.addEventListener("DOMContentLoaded", () => {
    const ageSlider = document.getElementById("age");
    const ageValue = document.getElementById("ageValue");
    const form = document.getElementById("bookingForm");
  
    // Update age span live
    ageSlider.addEventListener("input", () => {
      ageValue.textContent = ageSlider.value;
    });
  
    // Form submit event
    form.addEventListener("submit", (e) => {
      e.preventDefault(); // Prevent default form submission
  
      // Check if a course is selected
      const courseSelected = document.querySelector('input[name="course"]:checked');
      if (!courseSelected) {
        alert("Please select a course!");
        return;
      }
  
      // Check if checkbox is ticked
      const termsChecked = document.getElementById("tick").checked;
      if (!termsChecked) {
        alert("You must agree to the terms and conditions!");
        return;
      }
  
      // If all validations pass
      alert(
        `Form submitted successfully!\n\nName: ${form.name.value}\nEmail: ${form.email.value}\nAge: ${form.age.value}\nCourse: ${courseSelected.value}\nMessage: ${form.guest.value}`
      );
  
      // Optional: reset the form
      form.reset();
      ageValue.textContent = "18"; // reset age display
    });
  });
  