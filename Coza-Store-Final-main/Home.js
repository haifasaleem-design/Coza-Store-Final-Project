// Hamburger Menu
var hamburger = document.getElementById('hamburger');
var navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', function() {
    navLinks.classList.toggle('active');
    this.classList.toggle('active');
});

// Slider
var slides = document.getElementById('slides');
var slideItems = document.querySelectorAll('.slide');
var dotsContainer = document.getElementById('dots');
var prevBtn = document.getElementById('prevBtn');
var nextBtn = document.getElementById('nextBtn');

var currentSlide = 0;
var autoSlide;

// Create dots
slideItems.forEach(function(slide, index) {
    var dot = document.createElement('div');
    dot.classList.add('dot');
    if (index === 0) dot.classList.add('active');
    dot.addEventListener('click', function() {
        goToSlide(index);
    });
    dotsContainer.appendChild(dot);
});

function goToSlide(index) {
    currentSlide = index;
    slides.style.transform = 'translateX(-' + (currentSlide * 100) + '%)';
    updateDots();
}

function updateDots() {
    var dots = document.querySelectorAll('.dot');
    dots.forEach(function(dot, index) {
        if (index === currentSlide) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slideItems.length;
    goToSlide(currentSlide);
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + slideItems.length) % slideItems.length;
    goToSlide(currentSlide);
}

nextBtn.addEventListener('click', function() {
    nextSlide();
    resetAutoSlide();
});

prevBtn.addEventListener('click', function() {
    prevSlide();
    resetAutoSlide();
});

function startAutoSlide() {
    autoSlide = setInterval(nextSlide, 4000);
}

function resetAutoSlide() {
    clearInterval(autoSlide);
    startAutoSlide();
}

startAutoSlide();

// ============ PRODUCTS FROM API ============
var allProducts = [];
var productGrid = document.getElementById('productGrid');

// Fetch products from API
function fetchProducts() {
    fetch('https://fakestoreapi.com/products')
        .then(function(response) {
            return response.json();
        })
        .then(function(products) {
            allProducts = products;
            displayProducts(products);
        })
        .catch(function(error) {
            productGrid.innerHTML = '<p class="error-message">Failed to load products. Please try again later.</p>';
            console.error('Error fetching products:', error);
        });
}

// Display products in grid
function displayProducts(products) {
    productGrid.innerHTML = '';

    if (products.length === 0) {
        productGrid.innerHTML = '<p class="no-products">No products found in this category.</p>';
        return;
    }

    products.forEach(function(product) {
        var card = document.createElement('div');
        card.classList.add('product-card');
        card.setAttribute('data-category', product.category);
        card.setAttribute('data-id', product.id);

        card.innerHTML =
            '<div class="product-img">' +
                '<img src="' + product.image + '" alt="' + product.title + '">' +
                '<div class="product-overlay">' +
                    '<a href="product.html?id=' + product.id + '" class="overlay-btn"><i class="fa-solid fa-eye"></i></a>' +
                    '<a href="#" class="overlay-btn"><i class="fa-solid fa-heart"></i></a>' +
                    '<a href="#" class="overlay-btn"><i class="fa-solid fa-cart-shopping"></i></a>' +
                '</div>' +
            '</div>' +
            '<div class="product-info">' +
                '<h4>' + product.title.substring(0, 30) + '...</h4>' +
                '<p class="price">$' + product.price.toFixed(2) + '</p>' +
            '</div>';

        // Click on card to go to detail page
        card.addEventListener('click', function(e) {
            if (!e.target.closest('.overlay-btn')) {
                window.location.href = 'product.html?id=' + product.id;
            }
        });

        productGrid.appendChild(card);
    });
}

// Filter Products
var filterBtns = document.querySelectorAll('.filter-btn');

filterBtns.forEach(function(btn) {
    btn.addEventListener('click', function() {
        filterBtns.forEach(function(b) {
            b.classList.remove('active');
        });
        this.classList.add('active');

        var filter = this.getAttribute('data-filter');

        if (filter === 'all') {
            displayProducts(allProducts);
        } else {
            var filtered = allProducts.filter(function(product) {
                return product.category === filter;
            });
            displayProducts(filtered);
        }
    });
});

// Back to Top
var backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', function() {
    if (window.scrollY > 300) {
        backToTop.style.display = 'block';
    } else {
        backToTop.style.display = 'none';
    }
});

backToTop.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Initialize
fetchProducts();
