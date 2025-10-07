// Story Page JavaScript
console.log('Story Page script.js loaded successfully!');

// Burger Menu Functionality
document.addEventListener('DOMContentLoaded', function() {
    const burgerMenu = document.getElementById('burger_menu');
    const mobileNavMenu = document.getElementById('mobile_nav_menu');
    const mobileNavOverlay = document.getElementById('mobile_nav_overlay');
    const mobileNavClose = document.getElementById('mobile_nav_close');
    const dropdownToggles = document.querySelectorAll('.mobile_dropdown_toggle');
    
    // Toggle mobile menu
    function toggleMobileMenu() {
        burgerMenu.classList.toggle('active');
        mobileNavMenu.classList.toggle('active');
        mobileNavOverlay.classList.toggle('active');
        
        // Prevent body scroll when menu is open
        if (mobileNavMenu.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    }
    
    // Close mobile menu
    function closeMobileMenu() {
        burgerMenu.classList.remove('active');
        mobileNavMenu.classList.remove('active');
        mobileNavOverlay.classList.remove('active');
        document.body.style.overflow = '';
        
        // Close all dropdowns
        dropdownToggles.forEach(toggle => {
            toggle.classList.remove('active');
            toggle.nextElementSibling.classList.remove('active');
        });
    }
    
    // Event listeners
    if (burgerMenu) {
        burgerMenu.addEventListener('click', toggleMobileMenu);
    }
    
    if (mobileNavClose) {
        mobileNavClose.addEventListener('click', closeMobileMenu);
    }
    
    if (mobileNavOverlay) {
        mobileNavOverlay.addEventListener('click', closeMobileMenu);
    }
    
    // Handle dropdown toggles
    dropdownToggles.forEach(toggle => {
        toggle.addEventListener('click', function(e) {
            e.preventDefault();
            const dropdown = this.nextElementSibling;
            
            // Close other dropdowns
            dropdownToggles.forEach(otherToggle => {
                if (otherToggle !== this) {
                    otherToggle.classList.remove('active');
                    otherToggle.nextElementSibling.classList.remove('active');
                }
            });
            
            // Toggle current dropdown
            this.classList.toggle('active');
            dropdown.classList.toggle('active');
        });
    });
    
    // Ensure SHOP link navigation works
    const shopLink = document.querySelector('.shop_link');
    if (shopLink) {
        shopLink.addEventListener('click', function(e) {
            // Ensure navigation happens
            window.location.href = this.href;
        });
    }
    
    // Close menu when window is resized above 900px
    window.addEventListener('resize', function() {
        if (window.innerWidth > 900) {
            closeMobileMenu();
        }
    });
    
    console.log('Story Page burger menu functionality initialized');
});

// ===== CART FUNCTIONALITY =====
document.addEventListener('DOMContentLoaded', function() {
    const cartButton = document.querySelector('.nav_icon.cart');
    const cartOverlay = document.getElementById('cart_overlay');
    const cartSidebar = document.getElementById('cart_sidebar');
    const cartClose = document.getElementById('cart_close');
    const continueShopping = document.querySelector('.continue_shopping_btn');
    const howHearSelect = document.getElementById('how_hear');
    const placeOrderBtn = document.querySelector('.place_order_btn');
    
    // Cart state
    let cartItems = [];
    let isCartOpen = false;
    
    // Open cart
    function openCart() {
        cartOverlay.classList.add('active');
        cartSidebar.classList.add('active');
        document.body.style.overflow = 'hidden';
        isCartOpen = true;
        console.log('Cart opened');
    }
    
    // Close cart
    function closeCart() {
        cartOverlay.classList.remove('active');
        cartSidebar.classList.remove('active');
        document.body.style.overflow = '';
        isCartOpen = false;
        console.log('Cart closed');
    }
    
    // Update cart count
    function updateCartCount() {
        const cartCount = document.querySelector('.cart_count');
        if (cartCount) {
            const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
            cartCount.textContent = totalItems;
            cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
        }
    }
    
    // Check if place order button should be enabled
    function updatePlaceOrderButton() {
        const hasItems = cartItems.length > 0;
        const hasSelection = howHearSelect.value !== '';
        placeOrderBtn.disabled = !hasItems || !hasSelection;
    }
    
    // Add item to cart
    function addToCart(item) {
        const existingItem = cartItems.find(cartItem => cartItem.id === item.id);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cartItems.push({
                id: item.id,
                name: item.name,
                price: item.price,
                image: item.image,
                quantity: 1
            });
        }
        
        updateCartCount();
        updateCartDisplay();
        updatePlaceOrderButton();
        console.log('Item added to cart:', item);
    }
    
    // Update cart display
    function updateCartDisplay() {
        const emptyCart = document.getElementById('empty_cart');
        const cartItemsContainer = document.getElementById('cart_items');
        
        if (cartItems.length === 0) {
            emptyCart.style.display = 'flex';
            cartItemsContainer.style.display = 'none';
        } else {
            emptyCart.style.display = 'none';
            cartItemsContainer.style.display = 'block';
            // Here you would populate the cart items
            // For now, we'll just show the empty state
        }
    }
    
    // Event listeners
    if (cartButton) {
        cartButton.addEventListener('click', openCart);
    }
    
    if (cartClose) {
        cartClose.addEventListener('click', closeCart);
    }
    
    if (cartOverlay) {
        cartOverlay.addEventListener('click', closeCart);
    }
    
    if (continueShopping) {
        continueShopping.addEventListener('click', closeCart);
    }
    
    if (howHearSelect) {
        howHearSelect.addEventListener('change', updatePlaceOrderButton);
    }
    
    // Add to cart buttons
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('add_to_cart_btn')) {
            e.preventDefault();
            
            // Get product information from the product card
            const productCard = e.target.closest('.product_card');
            if (productCard) {
                const productTitle = productCard.querySelector('.product_title')?.textContent || 'Product';
                const productPrice = productCard.querySelector('.product_price')?.textContent || '$0.00';
                const productImage = productCard.querySelector('.product_image img')?.src || '';
                
                const item = {
                    id: productTitle.toLowerCase().replace(/\s+/g, '-'),
                    name: productTitle,
                    price: productPrice,
                    image: productImage
                };
                
                addToCart(item);
                openCart();
            }
        }
    });
    
    // Close cart with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && isCartOpen) {
            closeCart();
        }
    });
    
    // Initialize
    updateCartCount();
    updateCartDisplay();
    updatePlaceOrderButton();
    
    console.log('Cart functionality initialized');
});

// ===== LOGIN FUNCTIONALITY =====
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.querySelector('.login_form');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const signInBtn = document.querySelector('.sign_in_btn');
    const createAccountBtn = document.querySelector('.create_account_btn');
    const resetPasswordLink = document.querySelector('.reset_password_link');
    
    // Form validation
    function validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    function validateForm() {
        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();
        
        if (!email || !password) {
            return false;
        }
        
        if (!validateEmail(email)) {
            return false;
        }
        
        return true;
    }
    
    // Real-time validation styling
    function updateInputStyle(input, isValid) {
        if (isValid) {
            input.style.borderColor = '#a8d8a8';
        } else {
            input.style.borderColor = '#ff6b6b';
        }
    }
    
    // Input event listeners for real-time validation
    if (emailInput) {
        emailInput.addEventListener('input', function() {
            const isValid = validateEmail(this.value.trim()) || this.value.trim() === '';
            updateInputStyle(this, isValid);
        });
        
        emailInput.addEventListener('blur', function() {
            const isValid = validateEmail(this.value.trim()) || this.value.trim() === '';
            updateInputStyle(this, isValid);
        });
    }
    
    if (passwordInput) {
        passwordInput.addEventListener('input', function() {
            const isValid = this.value.trim().length >= 6 || this.value.trim() === '';
            updateInputStyle(this, isValid);
        });
    }
    
    // Sign in form submission
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (!validateForm()) {
                alert('Please enter a valid email and password (minimum 6 characters).');
                return;
            }
            
            // Simulate login process
            signInBtn.textContent = 'SIGNING IN...';
            signInBtn.disabled = true;
            
            setTimeout(() => {
                alert('Login functionality would be integrated with your authentication system.');
                signInBtn.textContent = 'SIGN IN';
                signInBtn.disabled = false;
                
                // Reset form
                emailInput.value = '';
                passwordInput.value = '';
                emailInput.style.borderColor = '#e5e5e5';
                passwordInput.style.borderColor = '#e5e5e5';
            }, 1500);
        });
    }
    
    // Create account button
    if (createAccountBtn) {
        createAccountBtn.addEventListener('click', function(e) {
            e.preventDefault();
            alert('Create account functionality would redirect to registration page.');
        });
    }
    
    // Reset password link
    if (resetPasswordLink) {
        resetPasswordLink.addEventListener('click', function(e) {
            e.preventDefault();
            const email = emailInput.value.trim();
            
            if (email && validateEmail(email)) {
                alert(`Password reset instructions would be sent to: ${email}`);
            } else {
                alert('Please enter a valid email address first.');
                emailInput.focus();
            }
        });
    }
    
    console.log('Login functionality initialized');
});
