const steps = document.querySelectorAll(".step"); // NodeList of all step elements
const nextBtn = document.getElementById("nextBtn"); // Next button element
const prevBtn = document.getElementById("prevBtn"); // Previous button element
const progress = document.getElementById("progress"); // Progress bar element
let currentStep = 0; // Index of the current step

updateForm(); // Initialize the form display

// Event listeners for navigation buttons

nextBtn.addEventListener("click", () => {
  if (!validateStep()) return;

  currentStep++;

  if (currentStep >= steps.length) {
    alert("Form submitted successfully ✅");
    currentStep = steps.length - 1;
  }

  updateForm();
});

prevBtn.addEventListener("click", () => {
  currentStep--;
  updateForm();
});

// Function to update the form display based on the current step

function updateForm() {
  steps.forEach((step, index) => {
    step.classList.toggle("active", index === currentStep);
  });

  prevBtn.style.display = currentStep === 0 ? "none" : "inline-block";

  nextBtn.innerText = currentStep === steps.length - 1 ? "Submit" : "Next";

  progress.style.width = ((currentStep + 1) / steps.length) * 100 + "%";
}

function validateStep() {
  const input = steps[currentStep].querySelector("input");

  if (input.value.trim() === "") {
    alert("Please fill the field before continuing ❌");
    return false;
  }
  return true;
}
