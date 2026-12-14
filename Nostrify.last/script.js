// ===== PART 1: the two roadmap buttons =====
var btnFull = document.getElementById("btn-full");
var btnDocs = document.getElementById("btn-docs");
var viewFull = document.getElementById("view-full");
var viewDocs = document.getElementById("view-docs");

btnFull.addEventListener("click", function () {
  viewFull.classList.remove("hidden");   // show full roadmap
  viewDocs.classList.add("hidden");      // hide documents
  btnFull.classList.add("active");
  btnDocs.classList.remove("active");
});

btnDocs.addEventListener("click", function () {
  viewDocs.classList.remove("hidden");   // show documents
  viewFull.classList.add("hidden");      // hide full roadmap
  btnDocs.classList.add("active");
  btnFull.classList.remove("active");
});

// ===== PART 2: the waitlist form =====
var form = document.getElementById("form");
var thanks = document.getElementById("thanks");

form.addEventListener("submit", function (event) {
  event.preventDefault();                // stop page reload
  thanks.textContent = "Thanks! You are on the list.";
  form.reset();                          // clear the form
});