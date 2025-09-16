// console.log("JS Loaded");

let cart = [];

// دریافت داده‌ها از فایل JSON
fetch("index.json")
  .then((res) => res.json())
  .then((data) => {
    renderMenu(data);
  })
  .catch((err) => console.error("خطا در دریافت داده‌ها:", err));

// ساخت کارت‌ها برای منو
function renderMenu(items) {
  const menu = document.getElementById("menu");
  menu.innerHTML = "";

  items.forEach((item) => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <h3>${item.name}</h3>
      <p>${item.ingredients}</p>
      <p><strong>${item.price} تومان</strong></p>
      <button onclick="addToCart(${item.id}, '${item.name}', ${item.price})">افزودن به سبد</button>
    `;

    menu.appendChild(card);
  });
}

// اضافه کردن به سبد
function addToCart(id, name, price) {
  cart.push({ id, name, price });
  renderCart();
}

// نمایش سبد خرید
function renderCart() {
  const cartItems = document.getElementById("cartItems");
  const totalPrice = document.getElementById("totalPrice");

  cartItems.innerHTML = "";

  let total = 0;
  cart.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = `${item.name} - ${item.price} تومان`; // ✅ درست شد
    cartItems.appendChild(li);
    total += item.price;
  });

  totalPrice.textContent = total;
}

// دکمه ثبت سفارش
document.getElementById("submit").addEventListener("click", () => {
  if (cart.length > 0) {
    document.getElementById("message").innerText =
      "سفارش شما ثبت شد ✅ تا نیم ساعت دیگر آماده می‌شود.";
  } else {
    document.getElementById("message").innerText =
      "لطفاً ابتدا غذایی به سبد اضافه کنید!";
  }
});

// دکمه سفارش جدید
document.getElementById("resetOrder").addEventListener("click", () => {
  cart = []; // خالی کردن سبد
  renderCart(); // آپدیت نمایش سبد
  document.getElementById("message").innerText = ""; // پاک کردن پیام سفارش
});
