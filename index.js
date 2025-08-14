const cardForm = document.querySelector(".card-form");
const cut = document.getElementById("cross");
const touch = document.getElementById("touch");
let originalDisplay = "block";
let isAnimatingHide = false;

// remember original display
if (cardForm) {
  const computed = getComputedStyle(cardForm).display;
  if (computed && computed !== "none") originalDisplay = computed;
} else {
  console.warn("No .card-form element found.");
}

function showForm(e) {
  if (e && typeof e.preventDefault === "function") e.preventDefault();
  if (!cardForm || isAnimatingHide) return;

  // already shown?
  if (
    cardForm.style.display !== "none" &&
    !cardForm.classList.contains("hidden")
  ) {
    document.body.classList.add("blur-active");
    return;
  }

  cardForm.style.display = originalDisplay;
  // force reflow so transition reliably kicks in
  void cardForm.offsetWidth;
  cardForm.classList.remove("hidden");
  document.body.classList.add("blur-active");
}

function hideForm(e) {
  if (e && typeof e.preventDefault === "function") e.preventDefault();
  if (!cardForm || isAnimatingHide) return;

  isAnimatingHide = true;
  cardForm.classList.add("hidden");
  document.body.classList.remove("blur-active");

  const onTransitionEnd = (evt) => {
    if (evt.propertyName === "opacity") {
      cardForm.style.display = "none";
      isAnimatingHide = false;
      cardForm.removeEventListener("transitionend", onTransitionEnd);
    }
  };
  cardForm.addEventListener("transitionend", onTransitionEnd);
}

// Bind events
cut?.addEventListener("click", hideForm);
touch?.addEventListener("click", showForm);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (cardForm && !cardForm.classList.contains("hidden")) {
      hideForm();
    }
  }
});
