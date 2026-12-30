
const GST_RATE = 0.05;
const DISCOUNT_RATE = 0.10;

const foods = [
  { name: "Noodles", price: 80 },
  { name: "Chicken Biryani", price: 150 },
  { name: "Masala Dosa", price: 60 },
  { name: "Rambo Biryani", price: 150 },
  { name: "Bread omelette", price: 40 },
  { name: "Chicken Fried Rice", price: 120 }
];

let cart = {};

function showMenu(searchText = "") {
  const foodList = document.getElementById("foodList");
  foodList.innerHTML = "";

  const filteredFoods = foods.filter(food =>
    food.name.toLowerCase().includes(searchText.toLowerCase())
  );

  if (filteredFoods.length === 0) {
    foodList.innerHTML = "<p>No food found.</p>";
    return;
  }

  filteredFoods.forEach(food => {
    const index = foods.indexOf(food);
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <h3>${food.name}</h3>
      <p>₹${food.price}</p>
      <button class="add-btn">Add to Cart</button>
    `;

    card.querySelector(".add-btn").onclick = () =>
      addToCart(index);

    foodList.appendChild(card);

    if (window.VanillaTilt) {
      VanillaTilt.init(card, {
        max: 15,
        speed: 400,
        glare: true,
        "max-glare": 0.3
      });
    }
  });
}

document.getElementById("search").addEventListener("input", function () {
  showMenu(this.value);
});

function addToCart(index) {
  cart[index] = (cart[index] || 0) + 1;
  showCart();
  notify(foods[index].name + " added to cart!");
}

function setQuantity(index, quantity) {
  if (quantity > 0) {
    cart[index] = Math.floor(quantity);
  } else {
    delete cart[index];
  }

  showCart();
}

function showCart() {
  const cartItems = document.getElementById("cartItems");
  const bill = document.getElementById("bill");

  cartItems.innerHTML = "";

  let total = 0;
  let count = 0;

  Object.keys(cart).forEach(key => {
    const index = Number(key);
    const food = foods[index];
    const quantity = cart[index];
    const subtotal = food.price * quantity;

    total += subtotal;
    count += quantity;

    const row = document.createElement("div");
    row.className = "row";

    row.innerHTML = `
      <span>${food.name} (₹${food.price})</span>
      <span>
        <button class="minus">−</button>
        ${quantity}
        <button class="plus">+</button>
      </span>
      <b>₹${subtotal}</b>
      <button class="remove">Remove</button>
    `;

    row.querySelector(".minus").onclick = () =>
      setQuantity(index, quantity - 1);

    row.querySelector(".plus").onclick = () =>
      setQuantity(index, quantity + 1);

    row.querySelector(".remove").onclick = () =>
      setQuantity(index, 0);

    cartItems.appendChild(row);
  });

  if (count === 0) {
    cartItems.textContent = "Your cart is empty.";
  }

  const cartCount = document.getElementById("cartCount");

  if (cartCount) {
    cartCount.textContent = count;
  }

  const discount = total * DISCOUNT_RATE;
  const gst = (total - discount) * GST_RATE;
  const finalBill = total - discount + gst;

  bill.innerHTML = `
    <p>Total: ₹${total.toFixed(2)}</p>
    <p>Discount (10%): -₹${discount.toFixed(2)}</p>
    <p>GST (5%): ₹${gst.toFixed(2)}</p>
    <h3>Final Bill: ₹${finalBill.toFixed(2)}</h3>
  `;
}

document.getElementById("orderBtn").addEventListener("click", function () {
  if (Object.keys(cart).length === 0) {
    document.getElementById("orderMsg").textContent =
      "Your cart is empty. Add food first.";
    return;
  }

  const confirmOrder = confirm("Do you want to place your order?");

  if (confirmOrder) {
    document.getElementById("orderMsg").textContent =
      "Your order has been placed successfully!";

    alert("Thank you! Your order is confirmed.");

    cart = {};
    showCart();
  } else {
    document.getElementById("orderMsg").textContent =
      "Order cancelled.";
  }
});

function notify(message) {
  const toast = document.getElementById("toast");

  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2000);
}

if (window.Typed && document.getElementById("typing")) {
  new Typed("#typing", {
    strings: [
      "Mess vaddhu,Canteen Muddhu",
      "Welcome to Canteen",
     // "Pick your dishes, check your bill and place your order."
    ],
    typeSpeed: 70,
    backSpeed: 40,
    backDelay: 1500,
    startDelay: 500,
    loop: true,
    showCursor: true,
    cursorChar: "|"
  });
}

if (window.particlesJS && document.getElementById("particles-js")) {
  particlesJS("particles-js", {
    particles: {
      number: {
        value: 40
      },
      color: {
        value: "#ffffff"
      },
      size: {
        value: 3
      },
      line_linked: {
        enable: true
      },
      move: {
        enable: true,
        speed: 2
      }
    }
  });
}

showMenu();
showCart();
