const products = {
  headphones: {
    name: "Premium Headphones",
    price: "$49.99",
    oldPrice: "$79.99",
    discount: "-38% OFF",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
    description: "High quality premium headphones with noise cancellation technology.",
    category: "Electronics",
    types: [ "Wired","Wireless","Bluetooth"],
    reviews: [
      { name: "Ahmed Ali", stars: "⭐⭐⭐⭐⭐", text: "Amazing sound quality! Best headphones ever!" },
      { name: "Sara Khan", stars: "⭐⭐⭐⭐", text: "Very comfortable and great battery life!" },
      { name: "Ali Hassan", stars: "⭐⭐⭐⭐⭐", text: "Perfect for office use. Highly recommended!" }
    ]
  },
  watch: {
    name: "Smart Watch",
    price: "$29.99",
    oldPrice: "$49.99",
    discount: "-40% OFF",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
    description: "Latest smart watch with health tracking and long battery life.",
    category: "Electronics",
    types:["Wired","Wireless","Bluetooth"],
    reviews: [
      { name: "Usman Ali", stars: "⭐⭐⭐⭐⭐", text: "Best smart watch! Very accurate health tracking!" },
      { name: "Ayesha Khan", stars: "⭐⭐⭐⭐", text: "Great battery life and stylish design!" },
      { name: "Bilal Ahmed", stars: "⭐⭐⭐⭐⭐", text: "Amazing features at this price!" }
    ]
  },
  phone: {
    name: "Smartphone",
    price: "$299.99",
    oldPrice: "$399.99",
    discount: "-25% OFF",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400",
    description: "Latest smartphone with powerful processor and amazing camera.",
    category: "Electronics",
    types:["Wired","Wireless","Bluetooth"],
    reviews: [
      { name: "Zara Ahmed", stars: "⭐⭐⭐⭐⭐", text: "Amazing camera quality! Love this phone!" },
      { name: "Hassan Ali", stars: "⭐⭐⭐⭐", text: "Fast processor and great display!" },
      { name: "Fatima Khan", stars: "⭐⭐⭐⭐⭐", text: "Best smartphone in this price range!" }
    ]
  },
  laptop: {
    name: "Laptop",
    price: "$599.99",
    oldPrice: "$799.99",
    discount: "-25% OFF",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400",
    description: "Powerful laptop for work and gaming.",
    category: "Electronics",
    types:["Wired","Wireless","Bluetooth"],
    reviews: [
      { name: "Omar Sheikh", stars: "⭐⭐⭐⭐⭐", text: "Super fast and great for work!" },
      { name: "Maryam Ali", stars: "⭐⭐⭐⭐", text: "Good battery life and display!" },
      { name: "Tariq Hassan", stars: "⭐⭐⭐⭐⭐", text: "Best laptop I ever bought!" }
    ]
  },
  camera: {
    name: "Camera",
    price: "$199.99",
    oldPrice: "$299.99",
    discount: "-33% OFF",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400",
    description: "Professional DSLR camera with high resolution.",
    category: "Electronics",
    types:["Wired","Wireless","Bluetooth"],
    reviews: [
      { name: "Adil Khan", stars: "⭐⭐⭐⭐⭐", text: "Amazing picture quality!" },
      { name: "Nadia Ali", stars: "⭐⭐⭐⭐", text: "Great camera for photography!" },
      { name: "Kamran Ahmed", stars: "⭐⭐⭐⭐⭐", text: "Professional quality photos!" }
    ]
  },
  tablet: {
    name: "Tablet",
    price: "$349.99",
    oldPrice: "$449.99",
    discount: "-22% OFF",
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400",
    description: "Latest tablet with large display and fast processor.",
    category: "Electronics",
    types:["Wired","Wireless","Bluetooth"],
       reviews: [
      { name: "Sana Malik", stars: "⭐⭐⭐⭐⭐", text: "Great display and fast performance!" },
      { name: "Imran Ali", stars: "⭐⭐⭐⭐", text: "Perfect for work and entertainment!" },
      { name: "Hina Khan", stars: "⭐⭐⭐⭐⭐", text: "Amazing tablet at great price!" }
    ]
  },
  keyboard: {
    name: "Keyboard",
    price: "$39.99",
    oldPrice: "$59.99",
    discount: "-33% OFF",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400",
    description: "Mechanical keyboard with RGB lighting.",
    category: "Electronics",
    types:["Wired","Wireless","Bluetooth"],
    reviews: [
      { name: "Faisal Ahmed", stars: "⭐⭐⭐⭐⭐", text: "Great typing experience!" },
      { name: "Amna Khan", stars: "⭐⭐⭐⭐", text: "Beautiful RGB lighting!" },
      { name: "Saad Ali", stars: "⭐⭐⭐⭐⭐", text: "Best keyboard ever!" }
    ]
  },
  tv: {
    name: "Smart TV",
    price: "$499.99",
    oldPrice: "$699.99",
    discount: "-29% OFF",
    image: "https://images.unsplash.com/photo-1461151304267-38535e780c79?w=400",
    description: "4K Smart TV with amazing picture quality.",
    category: "Electronics",
    types:["Wired","Wireless","Bluetooth"],
    reviews: [
      { name: "Rashid Khan", stars: "⭐⭐⭐⭐⭐", text: "Amazing 4K picture quality!" },
      { name: "Zainab Ali", stars: "⭐⭐⭐⭐", text: "Great smart features!" },
      { name: "Asad Ahmed", stars: "⭐⭐⭐⭐⭐", text: "Best TV in this range!" }
    ]
  },
  gaming: {
    name: "Gaming Console",
    price: "$399.99",
    oldPrice: "$499.99",
    discount: "-20% OFF",
    image: "https://images.unsplash.com/photo-1486401899868-0e435ed85128?w=400",
    description: "Latest gaming console with amazing graphics.",
    category: "Electronics",
    types:["Wired","Wireless","Bluetooth"],
         reviews: [
      { name: "Danish Ali", stars: "⭐⭐⭐⭐⭐", text: "Amazing gaming experience!" },
      { name: "Rida Khan", stars: "⭐⭐⭐⭐", text: "Great graphics and performance!" },
      { name: "Hamza Ahmed", stars: "⭐⭐⭐⭐⭐", text: "Best console ever!" }
    ]
  },
  monitor: {
    name: "Monitor",
    price: "$249.99",
    oldPrice: "$349.99",
    discount: "-29% OFF",
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400",
    description: "4K monitor with wide color gamut.",
    category: "Electronics",
    types:["Wired","Wireless","Bluetooth"],
    reviews: [
      { name: "Waqas Ali", stars: "⭐⭐⭐⭐⭐", text: "Crystal clear display!" },
      { name: "Maira Khan", stars: "⭐⭐⭐⭐", text: "Great colors and brightness!" },
      { name: "Junaid Ahmed", stars: "⭐⭐⭐⭐⭐", text: "Perfect for work!" }
    ]
  },
  juicer: {
    name: "Juicer",
    price: "$79.99",
    oldPrice: "$99.99",
    discount: "-20% OFF",
    image: "https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=400",
    description: "Powerful juicer with multiple speed settings.",
    category: "Home Appliance",
    types:["110V","220V"],
    reviews: [
      { name: "Sobia Khan", stars: "⭐⭐⭐⭐⭐", text: "Makes amazing fresh juice!" },
      { name: "Rizwan Ali", stars: "⭐⭐⭐⭐", text: "Easy to clean and use!" },
      { name: "Nadia Ahmed", stars: "⭐⭐⭐⭐⭐", text: "Best juicer ever bought!" }
    ]
  },
  coffee: {
    name: "Coffee Maker",
    price: "$89.99",
    oldPrice: "$119.99",
    discount: "-25% OFF",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400",
    description: "Premium coffee maker with multiple brewing options.",
    category: "Home Appliance",
    types:["110V","220V"],
    reviews: [
      { name: "Lubna Khan", stars: "⭐⭐⭐⭐⭐", text: "Makes perfect coffee every time!" },
      { name: "Shahid Ali", stars: "⭐⭐⭐⭐", text: "Great brewing options!" },
      { name: "Samina Ahmed", stars: "⭐⭐⭐⭐⭐", text: "Love my morning coffee now!" }
    ]
  },
  sneakers: {
    name: "Sneakers",
    price: "$89.99",
    oldPrice: "$119.99",
    discount: "-25% OFF",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
    description: "Comfortable and stylish sneakers.",
    category: "Fashion",
    types:["Small","Medium","Large","XL"],
        reviews: [
      { name: "Amir Khan", stars: "⭐⭐⭐⭐⭐", text: "Super comfortable to wear!" },
      { name: "Hira Ali", stars: "⭐⭐⭐⭐", text: "Stylish and durable!" },
      { name: "Umar Ahmed", stars: "⭐⭐⭐⭐⭐", text: "Best sneakers ever!" }
    ]
  },
  handbag: {
    name: "Handbag",
    price: "$69.99",
    oldPrice: "$99.99",
    discount: "-30% OFF",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400",
    description: "Elegant handbag with multiple compartments.",
    category: "Fashion",
    types:["Small","Medium","Large","XL"],
    reviews: [
      { name: "Farah Khan", stars: "⭐⭐⭐⭐⭐", text: "Beautiful and spacious bag!" },
      { name: "Rabia Ali", stars: "⭐⭐⭐⭐", text: "Great quality leather!" },
      { name: "Asma Ahmed", stars: "⭐⭐⭐⭐⭐", text: "Love this handbag!" }
    ]
  },
  tshirt: {
    name: "T-Shirt",
    price: "$19.99",
    oldPrice: "$29.99",
    discount: "-33% OFF",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400",
    description: "Comfortable cotton t-shirt.",
    category: "Fashion",
    types:["Small","Medium","Large","XL"],
    reviews: [
      { name: "Noman Khan", stars: "⭐⭐⭐⭐⭐", text: "Very comfortable fabric!" },
      { name: "Sadia Ali", stars: "⭐⭐⭐⭐", text: "Good quality at great price!" },
      { name: "Tahir Ahmed", stars: "⭐⭐⭐⭐⭐", text: "Perfect fit!" }
    ]
  },
  jacket: {
    name: "Jacket",
    price: "$79.99",
    oldPrice: "$119.99",
    discount: "-33% OFF",
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400",
    description: "Warm and stylish jacket.",
    category: "Fashion",
    types:["Small","Medium","Large","XL"],
    reviews: [
      { name: "Babar Khan", stars: "⭐⭐⭐⭐⭐", text: "Very warm and stylish!" },
      { name: "Sana Ali", stars: "⭐⭐⭐⭐", text: "Great quality jacket!" },
      { name: "Yasir Ahmed", stars: "⭐⭐⭐⭐⭐", text: "Perfect for winters!" }
    ]
  },
  sofa: {
    name: "Sofa",
    price: "$499.99",
    oldPrice: "$699.99",
    discount: "-29% OFF",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400",
    description: "Comfortable 3-seater sofa.",
    category: "Furniture",
    types:["Wood","Metal","Plastic"],
    reviews: [
      { name: "Khalid Khan", stars: "⭐⭐⭐⭐⭐", text: "Super comfortable sofa!" },
      { name: "Mehwish Ali", stars: "⭐⭐⭐⭐", text: "Great quality fabric!" },
      { name: "Naveed Ahmed", stars: "⭐⭐⭐⭐⭐", text: "Perfect for living room!" }
    ]
  },
  chair: {
    name: "Chair",
    price: "$199.99",
    oldPrice: "$299.99",
    discount: "-33% OFF",
    image: "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=400",
    description: "Ergonomic office chair.",
    category: "Furniture",
    types:["Wood","Metal","Plastic"],
    reviews: [
      { name: "Arshad Khan", stars: "⭐⭐⭐⭐⭐", text: "Very comfortable for long hours!" },
      { name: "Uzma Ali", stars: "⭐⭐⭐⭐", text: "Great lumbar support!" },
      { name: "Pervez Ahmed", stars: "⭐⭐⭐⭐⭐", text: "Best office chair!" }
    ]
  },
  bed: {
    name: "Bed",
    price: "$799.99",
    oldPrice: "$999.99",
    discount: "-20% OFF",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400",
    description: "King size bed with premium mattress.",
    category: "Furniture",
    types:["Wood","Metal","Plastic"],
    reviews: [
      { name: "Salman Khan", stars: "⭐⭐⭐⭐⭐", text: "Amazing sleep quality!" },
      { name: "Rukhsana Ali", stars: "⭐⭐⭐⭐", text: "Very comfortable mattress!" },
      { name: "Javed Ahmed", stars: "⭐⭐⭐⭐⭐", text: "Best bed ever!" }
    ]
  },
  lamp: {
    name: "Floor Lamp",
    price: "$89.99",
    oldPrice: "$129.99",
    discount: "-31% OFF",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400",
    description: "Modern floor lamp with adjustable brightness.",
    category: "Furniture",
    types:["Wood","Metal","Plastic"],
    reviews: [
      { name: "Kamran Khan", stars: "⭐⭐⭐⭐⭐", text: "Beautiful lamp!" },
      { name: "Shazia Ali", stars: "⭐⭐⭐⭐", text: "Great brightness control!" },
      { name: "Tariq Ahmed", stars: "⭐⭐⭐⭐⭐", text: "Perfect for living room!" }
    ]
  },
  desk: {
    name: "Study Desk",
    price: "$249.99",
    oldPrice: "$349.99",
    discount: "-29% OFF",
    image: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=400",
    description: "Spacious study desk with storage.",
    category: "Furniture",
    types:["Wood","Metal","Plastic"],
        reviews: [
      { name: "Imtiaz Khan", stars: "⭐⭐⭐⭐⭐", text: "Perfect for studying!" },
      { name: "Robina Ali", stars: "⭐⭐⭐⭐", text: "Great storage space!" },
      { name: "Zubair Ahmed", stars: "⭐⭐⭐⭐⭐", text: "Best study desk!" }
    ]
  }
};

// Get product from URL
const urlParams = new URLSearchParams(window.location.search);
const productKey = urlParams.get('product') || 'headphones';
const product = products[productKey] || products['headphones'];

// Update page
document.querySelector('.product-detail__info h1').innerText = product.name;
document.querySelector('.current-price').innerText = product.price;
document.querySelector('.old-price').innerText = product.oldPrice;
document.querySelector('.discount').innerText = product.discount;
document.querySelector('.description').innerText = product.description;
document.querySelector('.main-image img').src = product.image;
document.querySelector('.breadcrumb .active').innerText = product.name;

// Update Thumbnails
const thumbs = document.querySelectorAll('.thumb img');
thumbs.forEach(thumb => {
  thumb.src = product.image;
});

// Update Reviews
const reviewsSection = document.querySelector('.reviews-section');
if(reviewsSection && product.reviews) {
  reviewsSection.innerHTML = '<h2>Customer Reviews</h2>';
  product.reviews.forEach(review => {
    reviewsSection.innerHTML += `
      <div class="review-card">
        <div class="reviewer">👤 ${review.name}</div>
        <div class="review-stars">${review.stars}</div>
        <p>${review.text}</p>
      </div>
    `;
  });
}

// Update Related Products - Same Category
setTimeout(function() {
  const relatedSection = document.querySelector('.related-section');
  if(relatedSection) {
    const allKeys = Object.keys(products);
    const related = allKeys.filter(k => 
      k !== productKey && 
      products[k].category === product.category
    ).slice(0, 3);

    let html = '<h2>Related Products</h2><div class="products__grid">';
    related.forEach(key => {
      const p = products[key];
      html += `
        <div class="product-card">
          <img class="product-img" src="${p.image}" alt="${p.name}">
          <h4>${p.name}</h4>
          <p class="price">${p.price}</p>
          <a href="product-detail.html?product=${key}">
            <button class="buy-btn">Buy Now</button>
          </a>
        </div>
      `;
    });
    html += '</div>';
    relatedSection.innerHTML = html;
  }
}, 100);

// Quantity Change
function changeQty(change) {
  const qty = document.getElementById('qty');
  let current = parseInt(qty.innerText);
  current += change;
  if(current < 1) current = 1;
  qty.innerText = current;
}

// Add to Cart
const addCartBtn = document.querySelector('.add-cart-btn');
if(addCartBtn) {
  addCartBtn.addEventListener('click', function() {
    const qty = document.getElementById('qty').innerText;
    alert('Added to Cart!\nProduct: ' + product.name + '\nQuantity: ' + qty);
  });
}
// Update Select Type
const typeSelect = document.getElementById('typeSelect');
if(typeSelect && product.types) {
  typeSelect.innerHTML = '';
  product.types.forEach(type => {
    typeSelect.innerHTML += `<option>${type}</option>`;
  });
}
// Buy Now Button
const buyNowBtn = document.querySelector('.buy-now-btn');
if(buyNowBtn) {
  buyNowBtn.addEventListener('click', function() {
    const qty = document.getElementById('qty').innerText;
    const type = document.getElementById('typeSelect').value;
    alert('Order Placed! 🎉\nProduct: ' + product.name + '\nType: ' + type + '\nQuantity: ' + qty + '\nPrice: ' + product.price);
  });
}
const today = new Date().toISOString().split('T')[0];
document.getElementById('deliveryDate').min = today;
