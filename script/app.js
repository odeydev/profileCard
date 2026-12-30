const viewBtn = document.querySelector("#button");
const overlay = document.querySelector(".overlay");

viewBtn.addEventListener("click", () => {
  overlay.classList.toggle("inactive");
  if (overlay.classList.contains("inactive")) {
    viewBtn.textContent = "Close Image";
    viewBtn.classList.toggle("active");
  } else {
    viewBtn.textContent = "View Image";
    viewBtn.classList.remove("active");
  }
});
