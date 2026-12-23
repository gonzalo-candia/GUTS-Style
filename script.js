
const products = [
  {
    id: 1,
    name: "THE CLASSIC SUIT",
    price: 289000
  },
  {
    id: 2,
    name: "THE MEDITERRANEAN SHIRT",
    price: 79000
  },
  {
    id: 3,
    name: "THE KNIT POLO",
    price: 65000
  },
  {
    id: 4,
    name: "THE WOOL SWEATER",
    price: 89000
  },
  {
    id: 5,
    name: "THE CLASSIC LEATHER",
    price: 229000
  },
  {
    id: 6,
    name: "THE VINTAGE TRACKSUIT",
    price: 119000
  }
];

let cart = [];


// ELEMENTOS

const menuToggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");

const openCart = document.getElementById("open-cart");
const closeCart = document.getElementById("close-cart");

const cartOverlay = document.getElementById("cart-overlay");
const cartItems = document.getElementById("cart-items");

const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");

const checkoutButton = document.getElementById("checkout-button");


// FORMATO DE PESOS ARGENTINOS

function formatPrice(price) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0
  }).format(price);
}


// MENÚ MÓVIL

menuToggle.addEventListener("click", () => {

  const isOpen = nav.classList.toggle("active");

  menuToggle.setAttribute("aria-expanded", isOpen);

});


document.querySelectorAll(".nav a").forEach(link => {

  link.addEventListener("click", () => {
    nav.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  });

});


// ABRIR Y CERRAR CARRITO

function showCart() {
  document.body.classList.add("cart-open");
}

function hideCart() {
  document.body.classList.remove("cart-open");
}

openCart.addEventListener("click", showCart);

closeCart.addEventListener("click", hideCart);

cartOverlay.addEventListener("click", hideCart);


// AGREGAR PRODUCTOS

document.querySelectorAll(".add-button").forEach(button => {

  button.addEventListener("click", () => {

    const productId = Number(button.dataset.id);

    const product = products.find(item => item.id === productId);

    if (!product) return;

    const existingProduct = cart.find(item => item.id === productId);

    if (existingProduct) {
      existingProduct.quantity++;
    } else {
      cart.push({
        ...product,
        quantity: 1
      });
    }

    updateCart();

    button.textContent = "AGREGADO ✓";

    setTimeout(() => {
      button.textContent = "AGREGAR A MI BOLSA +";
    }, 1200);

  });

});


// ACTUALIZAR CARRITO

function updateCart() {

  cartItems.innerHTML = "";

  let total = 0;
  let quantityTotal = 0;

  if (cart.length === 0) {

    cartItems.innerHTML = `
      <p class="empty-cart">
        Todavía no agregaste productos.
      </p>
    `;

  }

  cart.forEach(product => {

    const subtotal = product.price * product.quantity;

    total += subtotal;
    quantityTotal += product.quantity;

    const item = document.createElement("article");

    item.classList.add("cart-item");

    const information = document.createElement("div");

    const name = document.createElement("h3");
    name.textContent = product.name;

    const quantity = document.createElement("p");
    quantity.textContent = `Cantidad: ${product.quantity}`;

    const removeButton = document.createElement("button");

    removeButton.classList.add("remove-item");
    removeButton.textContent = "ELIMINAR";

    removeButton.addEventListener("click", () => {
      removeProduct(product.id);
    });

    information.append(name, quantity, removeButton);

    const price = document.createElement("strong");
    price.textContent = formatPrice(subtotal);

    item.append(information, price);

    cartItems.appendChild(item);

  });

  cartCount.textContent = quantityTotal;

  cartTotal.textContent = formatPrice(total);

}


// ELIMINAR PRODUCTOS

function removeProduct(productId) {

  cart = cart.filter(product => product.id !== productId);

  updateCart();

}


// FINALIZAR COMPRA

checkoutButton.addEventListener("click", () => {

  if (cart.length === 0) {

    alert("Tu bolsa está vacía.");

    return;

  }

  const message = cart.map(product => {

    return `${product.name} x${product.quantity} - ${formatPrice(product.price * product.quantity)}`;

  }).join("\n");

  const total = cart.reduce((sum, product) => {

    return sum + product.price * product.quantity;

  }, 0);

  const whatsappMessage = `
Hola GUTS. Me interesa realizar este pedido:

${message}

TOTAL: ${formatPrice(total)}

Quisiera consultar disponibilidad de talles.
  `;

  // Reemplazar por el número de WhatsApp real de la marca.
  const whatsappNumber = "5491100000000";

  const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  window.open(url, "_blank");

});


// INICIALIZAR

updateCart();


