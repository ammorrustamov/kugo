// Mahsulot
const product = {
  id: 1,
  name: "Kugoo Kirin M4",
  price: 29900,
  image: "./Mask Group (1).png"
};

// Arraylar
const cart = [];
const likes = [];

// Cartga qo‘shish
function addToCart(product) {
  cart.push(product);
  updateCartUI();
}

// Like ga qo‘shish (takror bo‘lmasin)
function addToLikes(product) {
  const exists = likes.find(item => item.id === product.id);
  if (!exists) {
    likes.push(product);
    updateLikeUI();
  }
}

// Cart modal toggle
function toggleCartModal() {
  const modal = document.getElementById('cartModal');
  modal.style.display = modal.style.display === 'block' ? 'none' : 'block';
}

// Like modal toggle
function toggleLikeModal() {
  const modal = document.getElementById('likeModal');
  modal.style.display = modal.style.display === 'block' ? 'none' : 'block';
}

// Cart UI
function updateCartUI() {
  const cartItems = document.getElementById('cartItems');
  const cartCount = document.getElementById('cartCount');
  const cartTotal = document.getElementById('cartTotal');

  cartItems.innerHTML = '';
  let total = 0;

  cart.forEach(item => {
    const div = document.createElement('div');
    div.textContent = `${item.name} - ${item.price} ₽`;
    cartItems.appendChild(div);
    total += item.price;
  });

  cartCount.textContent = cart.length;
  cartTotal.textContent = `Jami: ${total} ₽`;
}

// Like UI
function updateLikeUI() {
  const likeItems = document.getElementById('likeItems');
  const likeCount = document.getElementById('likeCount');

  likeItems.innerHTML = '';

  likes.forEach(item => {
    const div = document.createElement('div');
    div.textContent = item.name;
    likeItems.appendChild(div);
  });

  likeCount.textContent = likes.length;
}

// DOM yuklanganda har bir tugmaga forEach bilan hodisa qo‘shamiz
document.addEventListener('DOMContentLoaded', () => {
  // Like tugmalari
  const likeBtns = document.querySelectorAll('.fa-heart');
  likeBtns.forEach(() => {
    // Har birida product bitta bo‘lgani uchun bitta mahsulotni qo‘shamiz
    // Agar product har bir cardda alohida bo‘lsa — index bo‘yicha moslamoq kerak
    likeBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        addToLikes(product);
      });
    });
  });

  // Cart tugmalari
  const cartBtns = document.querySelectorAll('.buy-button');
  cartBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      addToCart(product);
    });
  });
});
// DOM yuklanganda har bir tugmaga forEach bilan hodisa qo‘shamiz
document.addEventListener('DOMContentLoaded', () => {
  // Like tugmalari
  const likeBtns = document.querySelectorAll('.fa-heart');
  likeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      addToLikes(product);
    });
  });

  // Cart tugmalari
  const cartBtns = document.querySelectorAll('.buy-button');
  cartBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      addToCart(product);
    });
  });
});
