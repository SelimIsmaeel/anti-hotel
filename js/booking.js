document.addEventListener("DOMContentLoaded", () => {
  const checkinInput = document.getElementById("booking-checkin");
  const checkoutInput = document.getElementById("booking-checkout");
  const roomSelect = document.getElementById("room-select");
  const reservationForm = document.getElementById("reservationForm");

  const summaryRoom = document.getElementById("summary-room");
  const summaryNights = document.getElementById("summary-nights");
  const summaryRate = document.getElementById("summary-rate");
  const summaryTaxes = document.getElementById("summary-taxes");
  const summaryTotal = document.getElementById("summary-total");

  // Set default dates (Today & Tomorrow)
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  checkinInput.value = today.toISOString().split("T")[0];
  checkoutInput.value = tomorrow.toISOString().split("T")[0];
  checkinInput.min = today.toISOString().split("T")[0];

  function updateSummary() {
    const checkinDate = new Date(checkinInput.value);
    const checkoutDate = new Date(checkoutInput.value);
    const rate = parseFloat(roomSelect.value);
    const selectedText = roomSelect.options[roomSelect.selectedIndex].text
      .split("—")[0]
      .trim();

    // Ensure checkout is after checkin
    if (checkoutDate <= checkinDate) {
      summaryNights.textContent = "0 Nights";
      summaryTaxes.textContent = "$0";
      summaryTotal.textContent = "$0";
      return;
    }

    const timeDiff = checkoutDate - checkinDate;
    const nights = Math.ceil(timeDiff / (1000 * 3600 * 24));

    const subtotal = rate * nights;
    const taxes = subtotal * 0.1; // 10% tax rate
    const grandTotal = subtotal + taxes;

    summaryRoom.textContent = selectedText;
    summaryRate.textContent = `$${rate}`;
    summaryNights.textContent = `${nights} Night${nights > 1 ? "s" : ""}`;
    summaryTaxes.textContent = `$${taxes.toFixed(2)}`;
    summaryTotal.textContent = `$${grandTotal.toFixed(2)}`;
  }

  // Event Listeners for Live Price Updates
  checkinInput.addEventListener("change", () => {
    checkoutInput.min = checkinInput.value;
    updateSummary();
  });
  checkoutInput.addEventListener("change", updateSummary);
  roomSelect.addEventListener("change", updateSummary);

  // Initial Calculation
  updateSummary();

  // Submit Handler
  reservationForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Thank you! Your room reservation has been submitted successfully.");
  });
});
