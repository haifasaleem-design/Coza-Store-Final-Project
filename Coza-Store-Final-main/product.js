// Hamburger Menu
var hamburger = document.getElementById('hamburger');
var navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', function() {
    navLinks.classList.toggle('active');
    this.classList.toggle('active');
});

// Get product ID from URL
var urlParams = new URLSearchParams(window.location.search);
var productId = urlParams.get('id');

var productDetail = document.getElementById('productDetail');
var breadcrumbCategory = document.getElementById('breadcrumbCategory');

// Fetch product detail
function fetchProduct() {
    if (!productId) {
        productDetail.innerHTML =
            '<div class="product-not-found">' +
                '<h2>No Product Selected</h2>' +
                '<p>Please select a product from the home page.</p>' +
                '<a href="Home.html" class="btn-back">Back to Products</a>' +
            '</div>';
        return;
    }

    fetch('https://fakestoreapi.com/products/' + productId)
        .then(function(response) {
            if (!response.ok) {
                throw new Error('Product not found');
            }
            return response.json();
        })
        .then(function(product) {
            document.title = 'CozaStore - ' + product.title;
            breadcrumbCategory.textContent = product.category;
            displayProduct(product);
        })
        .catch(function(error) {
            productDetail.innerHTML =
                '<div class="product-not-found">' +
                    '<h2>Product Not Found</h2>' +
                    '<p>The product you are looking for does not exist or has been removed.</p>' +
                    '<a href="Home.html" class="btn-back">Back to Products</a>' +
                '</div>';
            console.error('Error fetching product:', error);
        });
}

// Display product detail
function displayProduct(product) {
    var rating = product.rating;
    var starsHtml = '';
    var fullStars = Math.floor(rating.rate);
    var hasHalfStar = rating.rate % 1 >= 0.5;

    for (var i = 0; i < fullStars; i++) {
        starsHtml += '<i class="fa-solid fa-star"></i>';
    }
    if (hasHalfStar) {
        starsHtml += '<i class="fa-solid fa-star-half-stroke"></i>';
    }
    var emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    for (var j = 0; j < emptyStars; j++) {
        starsHtml += '<i class="fa-regular fa-star"></i>';
    }

    productDetail.innerHTML =
        '<div class="product-detail-image">' +
            '<img src="' + product.image + '" alt="' + product.title + '">' +
        '</div>' +
        '<div class="product-detail-info">' +
            '<span class="product-category">' + product.category + '</span>' +
            '<h1>' + product.title + '</h1>' +
            '<div class="product-rating">' +
                '<div class="stars">' + starsHtml + '</div>' +
                '<span class="rating-count">(' + rating.count + ' reviews)</span>' +
            '</div>' +
            '<div class="product-price">$' + product.price.toFixed(2) + '</div>' +
            '<p class="product-description">' + product.description + '</p>' +
            '<div class="product-actions">' +
                '<button class="btn-add-cart" onclick="addToCart()"><i class="fa-solid fa-cart-shopping"></i> Add to Cart</button>' +
                '<button class="btn-wishlist" onclick="toggleWishlist(this)"><i class="fa-regular fa-heart"></i></button>' +
            '</div>' +
            '<a href="Home.html" class="btn-back"><i class="fa-solid fa-arrow-left"></i> Back to Products</a>' +
        '</div>';
}

function addToCart() {
    alert('Product added to cart!');
}

function toggleWishlist(btn) {
    var icon = btn.querySelector('i');
    if (icon.classList.contains('fa-regular')) {
        icon.classList.remove('fa-regular');
        icon.classList.add('fa-solid');
        btn.style.borderColor = '#6c7ae0';
        btn.style.color = '#6c7ae0';
    } else {
        icon.classList.remove('fa-solid');
        icon.classList.add('fa-regular');
        btn.style.borderColor = '#e6e6e6';
        btn.style.color = '#888';
    }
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
fetchProduct();
