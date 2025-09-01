let cart = [];
let products = [];

fetch('products.json')
  .then(response => response.json())
  .then(data => {
    products = data;
    displayProducts();
  });

function displayProducts() {
  const container = document.getElementById('products');
  products.forEach((p, index) => {
    const div = document.createElement('div');
    div.className = 'product';
    div.innerHTML = 
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>${p.description}</p>
      <p>Price: $${p.price}</p>
      <button onclick="addToCart(${index})">Add to Cart</button>
    ;
    container.appendChild(div);
  });
}

function addToCart(index) {
  cart.push(products[index]);
  displayCart();
}

function displayCart() {
  const cartDiv = document.getElementById('cart');
  cartDiv.innerHTML = '';
  let total = 0;
  cart.forEach((item, i) => {
    total += item.price;
    cartDiv.innerHTML += <p>${item.name} - $${item.price}</p>;
  });
  cartDiv.innerHTML += <p><strong>Total: $${total}</strong></p>;
}

document.getElementById('checkout').addEventListener('click', () => {
  Telegram.WebApp.sendData(JSON.stringify({ order: cart }));
  alert('Order sent!');
});