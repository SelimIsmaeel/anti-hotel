document.addEventListener("DOMContentLoaded", () => {
  const filterBtns = document.querySelectorAll(".filter-btn");
  const priceSort = document.getElementById("price-sort");
  const roomsGrid = document.getElementById("rooms-grid");

  // Category Filtering
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filterValue = btn.getAttribute("data-filter");
      const rooms = roomsGrid.querySelectorAll(".room-card");

      rooms.forEach((room) => {
        if (
          filterValue === "all" ||
          room.getAttribute("data-category") === filterValue
        ) {
          room.style.display = "block";
        } else {
          room.style.display = "none";
        }
      });
    });
  });

  // Price Sorting
  priceSort.addEventListener("change", (e) => {
    const sortValue = e.target.value;
    const rooms = Array.from(roomsGrid.querySelectorAll(".room-card"));

    if (sortValue === "low") {
      rooms.sort(
        (a, b) =>
          parseFloat(a.getAttribute("data-price")) -
          parseFloat(b.getAttribute("data-price")),
      );
    } else if (sortValue === "high") {
      rooms.sort(
        (a, b) =>
          parseFloat(b.getAttribute("data-price")) -
          parseFloat(a.getAttribute("data-price")),
      );
    }

    rooms.forEach((room) => roomsGrid.appendChild(room));
  });
});
