// Hamburger Menu
var hamburger = document.getElementById('hamburger');
var navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', function() {
    navLinks.classList.toggle('active');
    this.classList.toggle('active');
});

// ============ PRODUCTS FROM API ============
var allProducts = [];
var productGrid = document.getElementById('productGrid');
var loadingSpinner = document.getElementById('loadingSpinner');
var productCount = document.getElementById('productCount');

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
        productCount.textContent = '';
        return;
    }

    productCount.textContent = 'Showing ' + products.length + ' product' + (products.length !== 1 ? 's' : '');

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
                '<h4>' + product.title.substring(0, 35) + '</h4>' +
                '<p class="price">$' + product.price.toFixed(2) + '</p>' +
                '<span class="product-category-tag">' + product.category + '</span>' +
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
var currentFilter = 'all';

filterBtns.forEach(function(btn) {
    btn.addEventListener('click', function() {
        filterBtns.forEach(function(b) {
            b.classList.remove('active');
        });
        this.classList.add('active');

        currentFilter = this.getAttribute('data-filter');
        applyFilters();
    });
});

// Search Panel Toggle
var searchToggleBtn = document.getElementById('searchToggleBtn');
var searchPanel = document.getElementById('searchPanel');
var searchInput = document.getElementById('searchInput');
var searchCloseBtn = document.getElementById('searchCloseBtn');

searchToggleBtn.addEventListener('click', function() {
    searchPanel.classList.toggle('active');
    this.classList.toggle('active');
    if (searchPanel.classList.contains('active')) {
        searchInput.focus();
    }
});

searchCloseBtn.addEventListener('click', function() {
    searchPanel.classList.remove('active');
    searchToggleBtn.classList.remove('active');
    searchInput.value = '';
    applyFilters();
});

// Search Input
searchInput.addEventListener('input', function() {
    applyFilters();
});

// Filter Toggle Button (scroll to filter section)
var filterToggleBtn = document.getElementById('filterToggleBtn');
filterToggleBtn.addEventListener('click', function() {
    this.classList.toggle('active');
});

// Combined filter + search
function applyFilters() {
    var searchTerm = searchInput.value.toLowerCase().trim();
    var filtered = allProducts;

    // Apply category filter
    if (currentFilter !== 'all') {
        filtered = filtered.filter(function(product) {
            return product.category === currentFilter;
        });
    }

    // Apply search filter
    if (searchTerm !== '') {
        filtered = filtered.filter(function(product) {
            return product.title.toLowerCase().includes(searchTerm) ||
                   product.category.toLowerCase().includes(searchTerm) ||
                   product.description.toLowerCase().includes(searchTerm);
        });
    }

    displayProducts(filtered);
}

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
