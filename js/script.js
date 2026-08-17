document.addEventListener("DOMContentLoaded", () => {
  // 1. Handle Booking Form Submission
  const bookingForm = document.getElementById("bookingForm");
  
  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const checkin = document.getElementById("checkin").value;
      const checkout = document.getElementById("checkout").value;
      const guests = document.getElementById("guests").value;

      if (!checkin || !checkout) {
        alert("Please select both check-in and check-out dates.");
        return;
      }

      alert(`Searching availability for ${guests} from ${checkin} to ${checkout}...`);
    });
  }

  // 2. Smooth Scroll for Navigation Links
  const links = document.querySelectorAll('.nav-links a[href^="#"]');
  
  links.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
});
