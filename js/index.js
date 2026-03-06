// ============================================================
// Panier d'Achat — JavaScript adapté au HTML
// ============================================================

// ---------- helpers ----------

// convertir "100 $" → 100
function parsePrice(text) {
  return parseFloat(text.replace("$", "").trim());
}

// ---------- calcul du total ----------

function calculateTotal() {
  let total = 0;

  const products = document.querySelectorAll(".list-products .card");

  products.forEach(function (product) {
    const price = parsePrice(product.querySelector(".unit-price").textContent);
    const qty = parseInt(product.querySelector(".quantity").textContent);

    total += price * qty;
  });

  document.querySelector(".total").textContent = total + " $";
}

// ---------- gestion des clics ----------

document.getElementById("cart").addEventListener("click", function (event) {

  const target = event.target;

  // trouver le produit concerné
  const product = target.closest(".card");

  if (!product) return;

  const qtySpan = product.querySelector(".quantity");
  let qty = parseInt(qtySpan.textContent);

  // -------- bouton PLUS --------
  if (target.classList.contains("fa-plus-circle")) {
    qty++;
    qtySpan.textContent = qty;
    calculateTotal();
  }

  // -------- bouton MOINS --------
  if (target.classList.contains("fa-minus-circle")) {
    if (qty > 0) {
      qty--;
      qtySpan.textContent = qty;
      calculateTotal();
    }
  }

  // -------- supprimer produit --------
  if (target.classList.contains("fa-trash-alt")) {
    const cardBody = target.closest(".container-card-body");
    cardBody.remove();
    calculateTotal();
  }

  // -------- bouton like --------
  if (target.classList.contains("fa-heart")) {
    target.classList.toggle("text-danger");
  }

});