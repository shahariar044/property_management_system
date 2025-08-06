// Form validation for login
function validateLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const userType = document.getElementById('userType').value;

    // Simple email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address');
        return false;
    }

    // Password validation (minimum 6 characters)
    if (password.length < 6) {
        alert('Password must be at least 6 characters long');
        return false;
    }

    // User type validation
    if (!userType) {
        alert('Please select a user type');
        return false;
    }

    // If validation passes, simulate login
    simulateLogin(email, password, userType);
    return false;
}

// Simulate login process
function simulateLogin(email, userType) {
    // In a real application, this would make an API call to your backend
    console.log('Logging in with:', { email, userType });
    
    // Simulate API call delay
    setTimeout(() => {
        // Store user info in localStorage
        const userInfo = {
            email: email,
            userType: userType,
            isLoggedIn: true
        };
        localStorage.setItem('userInfo', JSON.stringify(userInfo));

        // Redirect based on user type
        if (userType === 'tenant') {
            window.location.href = 'tenant-dashboard.html';
        } else {
            window.location.href = 'landlord-dashboard.html';
        }
    }, 1000);
}

// Check if user is logged in
function checkLoginStatus() {
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
        const user = JSON.parse(userInfo);
        if (user.isLoggedIn) {
            // Redirect to appropriate dashboard if already logged in
            if (window.location.pathname.endsWith('login.html')) {
                window.location.href = user.userType === 'tenant' ? 'tenant-dashboard.html' : 'landlord-dashboard.html';
            }
        }
    }
}

// Logout function
function logout() {
    localStorage.removeItem('userInfo');
    window.location.href = 'index.html';
}

// Property listing functions
function listProperty(property) {
    const propertiesContainer = document.getElementById('properties-list');
    if (!propertiesContainer) return;

    const propertyCard = document.createElement('div');
    propertyCard.className = 'col-md-4 mb-4';
    propertyCard.innerHTML = `
        <div class="property-card card">
            <img src="${property.image}" class="card-img-top" alt="${property.title}">
            <div class="card-body">
                <h5 class="card-title">${property.title}</h5>
                <p class="card-text">${property.description}</p>
                <div class="d-flex justify-content-between align-items-center mb-3">
                    <h6 class="mb-0">$${property.price.toLocaleString()}/month</h6>
                    <span class="badge bg-success">${property.type}</span>
                </div>
                <div class="property-features mb-3">
                    <span><i class="fas fa-bed"></i> ${property.bedrooms} Beds</span>
                    <span class="mx-3"><i class="fas fa-bath"></i> ${property.bathrooms} Baths</span>
                    <span><i class="fas fa-ruler-combined"></i> ${property.size} sqft</span>
                </div>
                <button class="btn btn-primary w-100" onclick="viewProperty(${property.id})">View Details</button>
            </div>
        </div>
    `;
    propertiesContainer.appendChild(propertyCard);
}

function loadProperties() {
    const propertiesList = document.getElementById('properties-list');
    if (!propertiesList) return;

    // Sample property data - in a real app, this would come from an API
    const properties = [
        {
            id: 1,
            title: 'Modern Luxury Apartment',
            description: 'Beautiful modern apartment with city views',
            price: 2500,
            type: 'Apartment',
            bedrooms: 2,
            bathrooms: 2,
            size: 1200,
            image: 'images/property1.jpg'
        },
        {
            id: 2,
            title: 'Cozy Downtown Condo',
            description: 'Centrally located condo with modern amenities',
            price: 1800,
            type: 'Condo',
            bedrooms: 1,
            bathrooms: 1,
            size: 800,
            image: 'images/property2.jpg'
        },
        {
            id: 3,
            title: 'Spacious Family Home',
            description: 'Perfect for families, close to schools',
            price: 3500,
            type: 'House',
            bedrooms: 4,
            bathrooms: 3,
            size: 2400,
            image: 'images/property3.jpg'
        }
    ];

    // Clear existing properties
    propertiesList.innerHTML = '';
    
    // Add new properties
    properties.forEach(property => listProperty(property));
}

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    checkLoginStatus();

    // Add event listeners for forms if they exist
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', validateLogin);
    }

    // Initialize any other page-specific functionality
    initializePageSpecific();
});

// Page-specific initializations
function initializePageSpecific() {
    const path = window.location.pathname;
    
    if (path.endsWith('properties.html')) {
        // Load property listings
        loadProperties();
    } else if (path.endsWith('tenant-dashboard.html')) {
        // Load tenant-specific data
        loadTenantDashboard();
    } else if (path.endsWith('landlord-dashboard.html')) {
        // Load landlord-specific data
        loadLandlordDashboard();
    }
}

// Landlord Dashboard Functions
function loadLandlordDashboard() {
    // Load dashboard statistics
    updateDashboardStats();
    
    // Load properties list
    loadProperties();
    
    // Load recent activities
    loadRecentActivities();
}

function updateDashboardStats() {
    // In a real application, these would be fetched from an API
    document.getElementById('total-properties').textContent = '5';
    document.getElementById('total-tenants').textContent = '8';
    document.getElementById('occupancy-rate').textContent = '80%';
    document.getElementById('pending-requests').textContent = '3';
}

function loadRecentActivities() {
    const activitiesList = document.getElementById('recent-activities');
    if (!activitiesList) return;

    // Sample activities - in a real app, this would come from an API
    const activities = [
        {
            type: 'payment',
            description: 'Rent payment received from John Doe',
            time: '2 hours ago'
        },
        {
            type: 'maintenance',
            description: 'New maintenance request for Sunset Apartments',
            time: '5 hours ago'
        },
        {
            type: 'tenant',
            description: 'New tenant application received',
            time: '1 day ago'
        }
    ];

    activitiesList.innerHTML = activities.map(activity => `
        <div class="list-group-item">
            <div class="d-flex w-100 justify-content-between">
                <h6 class="mb-1">${activity.description}</h6>
                <small>${activity.time}</small>
            </div>
        </div>
    `).join('');
}

// Property Management Functions
function addProperty(event) {
    event.preventDefault();
    const form = document.getElementById('add-property-form');
    // In a real app, this would send the form data to an API
    console.log('Adding property...');
    // Close modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('addPropertyModal'));
    modal.hide();
    // Refresh properties list
    loadProperties();
}

function viewProperty(propertyName) {
    // In a real app, this would navigate to a detailed view of the property
    console.log('Viewing property:', propertyName);
}

function editProperty(propertyName) {
    // In a real app, this would open an edit form
    console.log('Editing property:', propertyName);
}

function deleteProperty(propertyName) {
    if (confirm(`Are you sure you want to delete ${propertyName}?`)) {
        // In a real app, this would send a delete request to an API
        console.log('Deleting property:', propertyName);
        loadProperties(); // Refresh the list
    }
}

// Initialize page-specific functionality
document.addEventListener('DOMContentLoaded', function() {
    // Existing initialization code...
    
    // Add property form submission
    const addPropertyForm = document.getElementById('add-property-form');
    if (addPropertyForm) {
        addPropertyForm.addEventListener('submit', addProperty);
    }
    
    // Initialize tooltips
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
});

// Registration form validation
function validateRegistration(event) {
    event.preventDefault();
    
    // Get form values
    const firstName = document.getElementById('firstName').value.trim();
    const lastName = document.getElementById('lastName').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const userType = document.querySelector('input[name="userType"]:checked')?.value;
    
    // Basic validation
    if (!firstName || !lastName) {
        alert('Please enter your full name');
        return false;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address');
        return false;
    }

    // Phone validation
    const phoneRegex = /^\d{10}$/;
    if (!phoneRegex.test(phone.replace(/\D/g, ''))) {
        alert('Please enter a valid 10-digit phone number');
        return false;
    }

    // Password validation
    if (password.length < 8) {
        alert('Password must be at least 8 characters long');
        return false;
    }

    if (password !== confirmPassword) {
        alert('Passwords do not match');
        return false;
    }

    // User type validation
    if (!userType) {
        alert('Please select a user type');
        return false;
    }

    // If all validation passes, simulate registration
    simulateRegistration({
        firstName,
        lastName,
        email,
        phone,
        userType,
        address: document.getElementById('address').value,
        city: document.getElementById('city').value,
        state: document.getElementById('state').value,
        zipCode: document.getElementById('zipCode').value
    });

    return false;
}

// Simulate registration process
function simulateRegistration(userData) {
    // In a real application, this would make an API call to your backend
    console.log('Registering user:', userData);
    
    // Simulate API call delay
    setTimeout(() => {
        // Store user info in localStorage
        const userInfo = {
            ...userData,
            isLoggedIn: true
        };
        localStorage.setItem('userInfo', JSON.stringify(userInfo));

        // Redirect based on user type
        if (userData.userType === 'tenant') {
            window.location.href = 'tenant-dashboard.html';
        } else {
            window.location.href = 'landlord-dashboard.html';
        }
    }, 1000);
}

// Preloader
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    preloader.style.display = 'none';
});

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.padding = '0.5rem 0';
        navbar.style.backgroundColor = 'rgba(33, 37, 41, 0.98)';
    } else {
        navbar.style.padding = '1rem 0';
        navbar.style.backgroundColor = 'rgba(33, 37, 41, 0.8)';
    }
});

// Initialize Owl Carousel for Property Portfolio
$(document).ready(function() {
    $('.property-carousel').owlCarousel({
        loop: true,
        margin: 20,
        nav: true,
        dots: true,
        autoplay: true,
        autoplayTimeout: 5000,
        autoplayHoverPause: true,
        navText: [
            "<i class='fas fa-chevron-left'></i>",
            "<i class='fas fa-chevron-right'></i>"
        ],
        responsive: {
            0: {
                items: 1
            },
            768: {
                items: 2
            },
            992: {
                items: 3
            }
        }
    });
});

// Sample Property Data
const properties = [
    {
        id: 1,
        title: "Sunshine Apartments #304",
        image: "assets/images/property-1.jpg",
        location: "123 Sunshine Blvd, Austin, TX",
        propertyId: "APT2023-001",
        status: "occupied",
        type: "apartment",
        details: {
            bedrooms: 3,
            bathrooms: 2,
            area: "1200 sq ft",
            tenant: "John Smith",
            leaseEnd: "12/31/2023"
        },
        rent: {
            amount: 1250,
            status: "paid",
            lastPayment: "05/01/2023",
            nextDue: "06/01/2023"
        },
        utilities: {
            electricity: 85.75,
            water: 62.30,
            gas: 67.45
        }
    },
    // Add more properties as needed
];

// Function to load property cards
function loadPropertyCards() {
    const carousel = $('.property-carousel');
    
    properties.forEach(property => {
        const propertyCard = createPropertyCard(property);
        carousel.trigger('add.owl.carousel', [propertyCard]);
    });
    
    carousel.trigger('refresh.owl.carousel');
}

// Function to create property card HTML
function createPropertyCard(property) {
    const statusClass = property.status === 'occupied' ? 'status-occupied' : 
                       property.status === 'vacant' ? 'status-vacant' : 'status-maintenance';
    
    const cardHtml = `
        <div class="property-card">
            <div class="property-image">
                <img src="${property.image}" alt="${property.title}">
                <div class="property-badge">
                    <span class="badge ${statusClass}">${property.status}</span>
                    <span class="badge badge-type">${property.type}</span>
                </div>
            </div>
            <div class="property-details">
                <h4 class="property-title">${property.title}</h4>
                <div class="property-info">
                    <span><i class="fas fa-map-marker-alt"></i> ${property.location}</span>
                    <span><i class="fas fa-tag"></i> ${property.propertyId}</span>
                </div>
                <div class="property-meta">
                    <div class="meta-item">
                        <i class="fas fa-bed"></i> ${property.details.bedrooms} Bedrooms
                    </div>
                    <div class="meta-item">
                        <i class="fas fa-bath"></i> ${property.details.bathrooms} Bathrooms
                    </div>
                    <div class="meta-item">
                        <i class="fas fa-ruler-combined"></i> ${property.details.area}
                    </div>
                </div>
                <div class="rent-info">
                    <span class="price">$${property.rent.amount}/month</span>
                    <span class="status ${property.rent.status}">${property.rent.status}</span>
                </div>
            </div>
        </div>
    `;
    
    return cardHtml;
}

// Initialize property cards on document ready
$(document).ready(function() {
    loadPropertyCards();
});

// Form Validation
document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    // Fetch all forms that need validation
    const forms = document.querySelectorAll('.needs-validation');

    // Loop over them and prevent submission
    Array.from(forms).forEach(form => {
        form.addEventListener('submit', event => {
            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            }
            form.classList.add('was-validated');
        }, false);
    });

    // Password visibility toggle
    const togglePassword = document.getElementById('togglePassword');
    if (togglePassword) {
        const password = document.getElementById('password');
        togglePassword.addEventListener('click', function() {
            const type = password.getAttribute('type') === 'password' ? 'text' : 'password';
            password.setAttribute('type', type);
            this.querySelector('i').classList.toggle('fa-eye');
            this.querySelector('i').classList.toggle('fa-eye-slash');
        });
    }
});

// Login Form Handler
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const userType = document.getElementById('userType').value;
        const rememberMe = document.getElementById('rememberMe').checked;

        // Here you would typically make an API call to your backend
        // For demo purposes, we'll use localStorage
        const userData = {
            email,
            userType,
            rememberMe,
            lastLogin: new Date().toISOString()
        };

        localStorage.setItem('user', JSON.stringify(userData));

        // Redirect based on user type
        if (userType === 'tenant') {
            window.location.href = 'tenant-dashboard.html';
        } else {
            window.location.href = 'landlord-dashboard.html';
        }
    });
}

// Registration Form Handler
const registerForm = document.getElementById('registerForm');
if (registerForm) {
    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const formData = {
            firstName: document.getElementById('firstName').value,
            lastName: document.getElementById('lastName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            password: document.getElementById('password').value,
            userType: document.getElementById('userType').value,
            address: document.getElementById('address').value,
            city: document.getElementById('city').value,
            state: document.getElementById('state').value,
            zipCode: document.getElementById('zipCode').value
        };

        // Here you would typically make an API call to your backend
        // For demo purposes, we'll use localStorage
        localStorage.setItem('registeredUser', JSON.stringify(formData));

        // Show success message and redirect
        alert('Registration successful! Please login to continue.');
        window.location.href = 'login.html';
    });

    // Password confirmation validation
    const password = document.getElementById('password');
    const confirmPassword = document.getElementById('confirmPassword');
    if (password && confirmPassword) {
        confirmPassword.addEventListener('input', function() {
            if (this.value !== password.value) {
                this.setCustomValidity('Passwords do not match');
            } else {
                this.setCustomValidity('');
            }
        });
    }
}

// Tenant Dashboard Functionality
function initTenantDashboard() {
    // Load user data
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user || user.userType !== 'tenant') {
        window.location.href = 'login.html';
        return;
    }

    // Update welcome message
    const welcomeMessage = document.querySelector('.welcome-card h2');
    if (welcomeMessage) {
        welcomeMessage.textContent = `Welcome back, ${user.firstName || 'Tenant'}!`;
    }

    // Initialize maintenance request form
    const maintenanceForm = document.getElementById('maintenanceRequestForm');
    if (maintenanceForm) {
        maintenanceForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // Here you would typically make an API call to submit the maintenance request
            alert('Maintenance request submitted successfully!');
            const modal = bootstrap.Modal.getInstance(document.getElementById('maintenanceRequestModal'));
            modal.hide();
        });
    }

    // Initialize utility charts (if needed)
    initializeUtilityCharts();
}

// Utility Charts Initialization
function initializeUtilityCharts() {
    // Here you would typically initialize charts for utility usage
    // This is a placeholder for future implementation
}

// Logout Handler
function logout() {
    localStorage.removeItem('user');
    window.location.href = 'login.html';
}

// Initialize tooltips and popovers
var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
    return new bootstrap.Tooltip(tooltipTriggerEl);
});

var popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
var popoverList = popoverTriggerList.map(function (popoverTriggerEl) {
    return new bootstrap.Popover(popoverTriggerEl);
});

// Check if we're on the tenant dashboard and initialize it
if (document.querySelector('.tenant-dashboard')) {
    initTenantDashboard();
}

// Preloader
window.addEventListener('load', function() {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        preloader.style.display = 'none';
    }
});

// Property Filter Functionality
document.getElementById('property-filter-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const filters = Object.fromEntries(formData.entries());
    
    // Filter properties based on selected criteria
    const filteredProperties = properties.filter(property => {
        return (!filters['property-type'] || property.type === filters['property-type']) &&
               (!filters['status'] || property.status === filters['status']) &&
               (!filters['payment-status'] || property.rent.status === filters['payment-status']);
    });
    
    // Clear and reload carousel with filtered properties
    const carousel = $('.property-carousel');
    carousel.trigger('destroy.owl.carousel');
    carousel.html('');
    
    filteredProperties.forEach(property => {
        const propertyCard = createPropertyCard(property);
        carousel.append(propertyCard);
    });
    
    // Reinitialize carousel
    carousel.owlCarousel({
        loop: filteredProperties.length > 3,
        margin: 20,
        nav: true,
        dots: true,
        autoplay: true,
        autoplayTimeout: 5000,
        autoplayHoverPause: true,
        navText: [
            "<i class='fas fa-chevron-left'></i>",
            "<i class='fas fa-chevron-right'></i>"
        ],
        responsive: {
            0: {
                items: 1
            },
            768: {
                items: 2
            },
            992: {
                items: 3
            }
        }
    });
});

// Add Property Modal Functionality
const addPropertyModal = document.getElementById('addPropertyModal');
if (addPropertyModal) {
    addPropertyModal.addEventListener('show.bs.modal', function (event) {
        // Reset form when modal is opened
        const form = this.querySelector('form');
        if (form) {
            form.reset();
            form.classList.remove('was-validated');
        }
    });
}

// Tooltips Initialization
var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
    return new bootstrap.Tooltip(tooltipTriggerEl);
});

$(document).ready(function() {
    // Preloader
    $(window).on('load', function() {
        $('.preloader').fadeOut('slow');
    });

    // Initialize Owl Carousel for property listings
    $('.property-carousel').owlCarousel({
        loop: true,
        margin: 20,
        nav: true,
        dots: false,
        responsive: {
            0: {
                items: 1
            },
            768: {
                items: 2
            },
            992: {
                items: 3
            }
        }
    });

    // Initialize AOS (Animate On Scroll)
    AOS.init({
        duration: 1000,
        once: true
    });

    // Smooth scroll for anchor links
    $('a[href*="#"]').on('click', function(e) {
        e.preventDefault();
        $('html, body').animate({
            scrollTop: $($(this).attr('href')).offset().top - 75
        }, 500, 'linear');
    });

    // Property filter functionality
    $('.property-filter').on('click', 'button', function() {
        var filterValue = $(this).attr('data-filter');
        $('.property-grid').isotope({
            filter: filterValue
        });
        $('.property-filter button').removeClass('active');
        $(this).addClass('active');
    });

    // Search form handling
    $('#propertySearchForm').on('submit', function(e) {
        e.preventDefault();
        // Add your search logic here
        console.log('Search form submitted');
    });

    // Property card hover effects
    $('.property-card').hover(
        function() {
            $(this).find('.property-actions').slideDown();
        },
        function() {
            $(this).find('.property-actions').slideUp();
        }
    );

    // Initialize tooltips
    $('[data-toggle="tooltip"]').tooltip();

    // Initialize popovers
    $('[data-toggle="popover"]').popover();

    // Mobile menu toggle
    $('.navbar-toggler').on('click', function() {
        $('.navbar-collapse').toggleClass('show');
    });

    // Form validation
    $('.needs-validation').on('submit', function(e) {
        if (!this.checkValidity()) {
            e.preventDefault();
            e.stopPropagation();
        }
        $(this).addClass('was-validated');
    });

    // Dynamic counter animation
    $('.counter').each(function() {
        $(this).prop('Counter', 0).animate({
            Counter: $(this).text()
        }, {
            duration: 2000,
            easing: 'swing',
            step: function(now) {
                $(this).text(Math.ceil(now));
            }
        });
    });

    // Feature tabs
    $('.feature-tabs').on('click', '.nav-link', function() {
        $('.feature-tabs .nav-link').removeClass('active');
        $(this).addClass('active');
    });

    // Property image gallery
    $('.property-gallery').magnificPopup({
        delegate: 'a',
        type: 'image',
        gallery: {
            enabled: true
        }
    });

    // Maintenance request form handling
    $('#maintenanceRequestForm').on('submit', function(e) {
        e.preventDefault();
        // Add your maintenance request logic here
        console.log('Maintenance request submitted');
    });

    // Rent payment form handling
    $('#rentPaymentForm').on('submit', function(e) {
        e.preventDefault();
        // Add your payment processing logic here
        console.log('Rent payment submitted');
    });

    // Utility tracking chart (example using Chart.js)
    if($('#utilityChart').length) {
        var ctx = document.getElementById('utilityChart').getContext('2d');
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    label: 'Electricity',
                    data: [65, 59, 80, 81, 56, 55],
                    borderColor: '#007bff'
                }, {
                    label: 'Water',
                    data: [28, 48, 40, 19, 86, 27],
                    borderColor: '#17a2b8'
                }]
            },
            options: {
                responsive: true,
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }
}); 