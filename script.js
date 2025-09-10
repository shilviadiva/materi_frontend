document.getElementById("review").addEventListener("submit", function(event) {
    event.preventDefault();
    alert("Terima kasih! Review kamu berhasil dikirim");
});

this.reset();

function filterCategory(event) {
  let buttons = document.querySelectorAll(".category-bar button");
  buttons.forEach(btn => btn.classList.remove("active"));

  event.target.classList.add("active");

  let container = document.querySelectorAll(".card");
  container.forEach(card => {
    if (card === "all" || product.dataset.category === category) {
      product.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}
