const initialProducts = [
  { id: 1, name: 'Laptop', category: 'Electronics', price: 1200, img: 'https://www.thiings.co/_next/image?url=https%3A%2F%2Flftz25oez4aqbxpq.public.blob.vercel-storage.com%2Fimage-18CRi69lDzJKMJWgH1Mxw41v78Cq20.png&w=320&q=75' },
  { id: 2, name: 'T-Shirt', category: 'Clothing', price: 25, img: 'https://www.thiings.co/_next/image?url=https%3A%2F%2Flftz25oez4aqbxpq.public.blob.vercel-storage.com%2Fimage-TyCXC2E7A9NTewf9im9kE67V4Mv7Rl.png&w=320&q=75' },
  { id: 3, name: 'The Great Gatsby', category: 'Books', price: 15, img: 'https://www.thiings.co/_next/image?url=https%3A%2F%2Flftz25oez4aqbxpq.public.blob.vercel-storage.com%2Fimage-Vno8Bha490Lrd0KDQnKl2GFlkReEUy.png&w=320&q=75' },
  { id: 4, name: 'Smartphone', category: 'Electronics', price: 800, img: 'https://www.thiings.co/_next/image?url=https%3A%2F%2Flftz25oez4aqbxpq.public.blob.vercel-storage.com%2Fimage-qNElfewlJc84n6XbgaRwZjxzCD4drC.png&w=1000&q=75' },
  { id: 5, name: 'Jeans', category: 'Clothing', price: 50, img: 'https://www.thiings.co/_next/image?url=https%3A%2F%2Flftz25oez4aqbxpq.public.blob.vercel-storage.com%2Fimage-TSRj2iSQbrPbFhWNj4aszMFB92D5NH.png&w=1000&q=75' },
  { id: 6, name: 'Sapiens', category: 'Books', price: 20, img: 'https://www.thiings.co/_next/image?url=https%3A%2F%2Flftz25oez4aqbxpq.public.blob.vercel-storage.com%2Fimage-EeMvrVqQK8bXaUrsIUK5yR2uSrA7ai.png&w=1000&q=75' },
];

let cart = [];

const productList = document.getElementById('product-list');
const cartItems = document.getElementById('cart-items');
const totalPrice = document.getElementById('total-price');
const filterButtons = document.querySelectorAll('.filter-btn');

function displayProducts(items) {
  productList.innerHTML = items.map(product => `
    <div class="product">
      <img src="${product.img}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>$${product.price}</p>
      <button class="add-btn" onclick="addToCart(${product.id})">Add to Cart</button>
    </div>
  `).join('');
}

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelector('.filter-btn.active').classList.remove('active');
    btn.classList.add('active');
    const category = btn.dataset.category;
    const filtered = category === 'All' ? initialProducts : initialProducts.filter(p => p.category === category);
    displayProducts(filtered);
  });
});

function addToCart(id) {
  const product = initialProducts.find(p => p.id === id);
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  updateCart();
}

function decreaseQuantity(id) {
  const item = cart.find(i => i.id === id);
  if (item) {
    item.quantity--;
    if (item.quantity === 0) {
      cart = cart.filter(i => i.id !== id);
    }
  }
  updateCart();
}

function removeItem(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
}

function clearCart() {
  if (cart.length === 0) return alert("Cart is already empty!");
  if (confirm("Are you sure you want to remove all items from your cart?")) {
    cart = [];
    updateCart();
  }
}

function updateCart() {
  if (cart.length === 0) {
    cartItems.innerHTML = "<p style='text-align:center; color:#666;'>Your cart is empty 🛒</p>";
    totalPrice.textContent = `Total: $0`;
    return;
  }

  cartItems.innerHTML = cart.map(item => `
    <li>
      <div>
        ${item.name} (x${item.quantity}) - $${item.price * item.quantity}
      </div>
      <div class="cart-controls">
        <button class="add-btn" onclick="addToCart(${item.id})">+</button>
        <button class="remove-btn" onclick="decreaseQuantity(${item.id})">-</button>
        <button class="delete-btn" onclick="removeItem(${item.id})">Remove</button>
      </div>
    </li>
  `).join('');

  cartItems.innerHTML += `
    <li style="justify-content:center; margin-top:10px;">
      <button class="clear-btn" onclick="clearCart()">🗑️ Remove All</button>
    </li>
  `;

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  totalPrice.textContent = `Total: $${total}`;
}
displayProducts(initialProducts);