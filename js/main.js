// Search bar
const searchBtn = document.querySelector('.search-btn');
const searchInput = document.querySelector('.header__search input');

searchBtn.addEventListener('click', function() {
  const query = searchInput.value;
  if(query) {
    alert('Searching for: ' + query);
  }
});

// Filter buttons
const filterBtns = document.querySelectorAll('.filter-btn');

filterBtns.forEach(btn => {
  btn.addEventListener('click', function() {
    filterBtns.forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    const filter = this.textContent;
    const allCards = document.querySelectorAll('.product-card');
    allCards.forEach(card => {
      if(filter === 'All') {
        card.style.display = 'block';
      } else if(card.getAttribute('data-category') === filter) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// Live Search
searchInput.addEventListener('keyup', function() {
  const allCards = document.querySelectorAll('.product-card');
  const query = this.value.toLowerCase();
  allCards.forEach(card => {
    const productName = card.querySelector('h4').innerText.toLowerCase();
    if(productName.includes(query)) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
});

// Scroll to top
window.onscroll = function() {
  const btn = document.getElementById('scrollBtn');
  if(btn) {
    if(window.scrollY > 300) {
      btn.style.display = 'block';
    } else {
      btn.style.display = 'none';
    }
  }
};

function scrollToTop() {
  window.scrollTo({top: 0, behavior: 'smooth'});
}

// Toast Notification
function showToast(message) {
  const toast = document.createElement('div');
  toast.innerText = message;
  toast.style.cssText = `
    position: fixed;
    bottom: 100px;
    right: 30px;
    background: #333;
    color: white;
    padding: 12px 24px;
    border-radius: 8px;
    font-size: 14px;
    z-index: 9999;
  `;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

// Cart Counter
let cartCount = 0;
const buyBtns = document.querySelectorAll('.buy-btn');
buyBtns.forEach(btn => {
  btn.addEventListener('click', function() {
    cartCount++;
    const cartIcon = document.querySelector('.icon-item:last-child');
    if(cartIcon) {
      cartIcon.innerText = `🛒 Cart (${cartCount})`;
    }
    showToast('✅ Added to Cart!');
  });
});

// Wishlist
const productCards2 = document.querySelectorAll('.product-card');
productCards2.forEach(card => {
  const wishBtn = document.createElement('button');
  wishBtn.innerText = '🤍';
  wishBtn.style.cssText = `
    position: absolute;
    top: 10px;
    right: 10px;
    background: white;
    border: none;
    border-radius: 50%;
    width: 32px;
    height: 32px;
    cursor: pointer;
    font-size: 16px;
    box-shadow: 0 2px 6px rgba(0,0,0,0.2);
  `;
  wishBtn.addEventListener('click', function() {
    if(wishBtn.innerText === '🤍') {
      wishBtn.innerText = '❤️';
      showToast('❤️ Added to Wishlist!');
    } else {
      wishBtn.innerText = '🤍';
      showToast('Removed from Wishlist!');
    }
  });
  card.style.position = 'relative';
  card.appendChild(wishBtn);
});

// Dark Mode
function toggleDark() {
  document.body.classList.toggle('dark-mode');
  const btn = document.getElementById('darkModeBtn');
  if(btn) {
    if(document.body.classList.contains('dark-mode')) {
      btn.innerText = '☀️ Light Mode';
    } else {
      btn.innerText = '🌙 Dark Mode';
    }
  }
}
// Chat Bubble
function toggleChat() {
  document.getElementById('chatBox').classList.toggle('active');
}

// Quick View Modal
function openQuickView(name, price, image) {
  document.getElementById('qvName').innerText = name;
  document.getElementById('qvPrice').innerText = price;
  document.getElementById('qvImage').src = image;
  document.getElementById('quickViewModal').classList.add('active');
}

function closeQuickView() {
  document.getElementById('quickViewModal').classList.remove('active');
}

// Sale Badges - add to first 5 products
const allProductCards = document.querySelectorAll('.product-card');
allProductCards.forEach((card, index) => {
  const badge = document.createElement('span');
  if(index % 3 === 0) {
    badge.className = 'badge badge-sale';
    badge.innerText = 'SALE';
    card.appendChild(badge);
  } else if(index % 3 === 1) {
    badge.className = 'badge badge-new';
    badge.innerText = 'NEW';
    card.appendChild(badge);
  }
});

// Stock Counter
allProductCards.forEach(card => {
  const priceEl = card.querySelector('.price');
  if(priceEl) {
    const stockMsg = document.createElement('p');
    stockMsg.className = 'stock-msg';
    const stock = Math.floor(Math.random() * 8) + 2;
    stockMsg.innerText = `⚡ Only ${stock} left in stock!`;
    priceEl.insertAdjacentElement('afterend', stockMsg);
  }
});
// Newsletter Popup
setTimeout(function() {
  const popup = document.getElementById('newsletterPopup');
  if(popup && !sessionStorage.getItem('newsletterShown')) {
    popup.style.display = 'flex';
  }
}, 3000);

function closeNewsletter() {
  document.getElementById('newsletterPopup').style.display = 'none';
  sessionStorage.setItem('newsletterShown', 'true');
}

function subscribeNewsletter() {
  const email = document.getElementById('newsletterEmail').value;
  if(email) {
    alert('🎉 Subscribed! Check your email for 10% OFF code.');
    closeNewsletter();
  } else {
    alert('Please enter your email!');
  }
}