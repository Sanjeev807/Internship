<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Green Grand Restaurant - Restaurant Website</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap" rel="stylesheet">
    <style>
        /* Custom CSS */
        :root {
            --green-700: #166534;
            --green-600: #16a34a;
            --green-500: #22c55e;
            --green-800: #0c4a16;
            --light-mint-green: #f0fdf4;
            --light-green-border: #d1fae5;
            --yellow-accent: #facc15;
            --gray-700: #4b5563;
            --gray-600: #6b7280;
        }
        body {
            font-family: 'Inter', sans-serif;
            background-color: var(--light-mint-green);
            color: #333;
        }
        .container-custom {
            max-width: 1280px;
            margin-left: auto;
            margin-right: auto;
        }
        .section-heading {
            font-size: 3.5rem;
            font-weight: 800;
            color: var(--green-700);
            margin-bottom: 3rem;
            text-align: center;
        }
        .card-item {
            background-color: #ffffff;
            border-radius: 1.5rem;
            box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
            transition: transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out;
            border: 1px solid var(--light-green-border);
        }
        .btn-primary-custom {
            background-color: var(--green-500);
            color: white;
            padding: 0.75rem 2rem;
            border-radius: 9999px;
            font-weight: 600;
            transition: background-color 0.3s ease-in-out, transform 0.3s ease-in-out;
            border: none;
        }
        .btn-primary-custom:hover {
            background-color: var(--green-600);
            transform: scale(1.05);
        }
        /* Additional styles for the carousel */
        .carousel-item img {
            height: 400px;
            object-fit: cover;
        }
    </style>
</head>
<body>

    <!-- Header Section -->
    <header class="bg-gradient-to-r from-green-700 to-green-600 text-white p-4 shadow-lg sticky-top">
        <div class="container-custom d-flex flex-column flex-md-row justify-content-between align-items-center">
            <h1 class="h2 fw-bolder mb-3 mb-md-0">Green Grand Restaurant</h1>
            <nav class="navbar navbar-expand-md navbar-dark">
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                    <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="navbarNav">
                    <ul class="navbar-nav flex-wrap justify-content-center justify-content-md-end">
                        <li class="nav-item"><a href="#home" class="nav-link nav-link-custom">Home</a></li>
                        <li class="nav-item"><a href="#menu" class="nav-link nav-link-custom">Menu</a></li>
                        <li class="nav-item"><a href="#reservations" class="nav-link nav-link-custom">Reservations</a></li>
                        <li class="nav-item"><a href="#events" class="nav-link nav-link-custom">Events</a></li>
                        <li class="nav-item"><a href="#contact" class="nav-link nav-link-custom">Contact</a></li>
                    </ul>
                </div>
            </nav>
        </div>
    </header>

    <!-- Hero Section -->
    <section id="home" class="hero-section">
        <div class="text-center p-5 bg-white bg-opacity-80 rounded-4">
            <h2 class="hero-title">Welcome to Green Grand Restaurant</h2>
            <p class="hero-subtitle">Where every dish tells a story.</p>
            <button class="btn btn-primary btn-primary-custom fs-4 py-4 px-5 btn-pulse" onclick="document.getElementById('reservations').scrollIntoView({ behavior: 'smooth' });">Book Your Table Now</button>
        </div>
    </section>

    <!-- Menu Section with Carousel -->
    <section id="menu" class="py-5" style="background-color: var(--light-mint-green);">
        <div class="container-custom px-4">
            <h2 class="section-heading">Our Exquisite Menu</h2>
            <div id="menuCarousel" class="carousel slide" data-bs-ride="carousel">
                <div class="carousel-inner">
                    <div class="carousel-item active">
                        <img src="https://placehold.co/800x400/d1fae5/166534?text=Butter+Chicken" class="d-block w-100" alt="Butter Chicken">
                    </div>
                    <div class="carousel-item">
                        <img src="https://placehold.co/800x400/d1fae5/166534?text=Paneer+Tikka" class="d-block w-100" alt="Paneer Tikka">
                    </div>
                    <div class="carousel-item">
                        <img src="https://placehold.co/800x400/d1fae5/166534?text=Chicken+Tikka" class="d-block w-100" alt="Chicken Tikka">
                    </div>
                </div>
                <button class="carousel-control-prev" type="button" data-bs-target="#menuCarousel" data-bs-slide="prev">
                    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span class="visually-hidden">Previous</span>
                </button>
                <button class="carousel-control-next" type="button" data-bs-target="#menuCarousel" data-bs-slide="next">
                    <span class="carousel-control-next-icon" aria-hidden="true"></span>
                    <span class="visually-hidden">Next</span>
                </button>
            </div>
        </div>
    </section>

    <!-- Testimonials Section -->
    <section id="testimonials" class="py-5 bg-white">
        <div class="container-custom px-4">
            <h2 class="section-heading">What Our Guests Say</h2>
            <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4" id="testimonialList">
                <!-- Testimonials will be dynamically added here -->
            </div>
            <div class="text-center mt-4">
                <button class="btn btn-primary-custom" onclick="addTestimonial()">Add Your Testimonial</button>
            </div>
        </div>
    </section>

    <!-- Contact Section -->
    <section id="contact" class="py-5" style="background-color: var(--light-mint-green);">
        <div class="container-custom px-4">
            <h2 class="section-heading">Get in Touch</h2>
            <div class="col-lg-7 mx-auto bg-white p-5 rounded-4 shadow-lg border border-1 text-center" style="border-color: var(--light-green-border) !important;">
                <p class="fs-5 mb-3 text-secondary">We'd love to hear from you! Contact us for inquiries, private events, or feedback.</p>
                <p class="fs-3 fw-bolder" style="color: var(--green-700);">Phone: +1 (123) 456-7890</p>
                <p class="fs-3 fw-bolder mb-4" style="color: var(--green-700);">Email: info@greengrandrestaurant.com</p>
            </div>
        </div>
    </section>

    <!-- Footer Section -->
    <footer class="text-white p-4 text-center" style="background-color: var(--green-800);">
        <div class="container-custom mx-auto">
            <p class="fs-6">&copy; 2025 Green Grand Restaurant. All rights reserved.</p>
            <p class="small mt-2">Crafted with passion for exceptional dining experiences.</p>
        </div>
    </footer>

    <!-- Bootstrap JS Bundle with Popper -->
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
    <script>
        // JavaScript for dynamic testimonials
        const testimonials = [
            { text: "An absolute delight! The food was incredible, and the service was impeccable. Highly recommend the Butter Chicken!", author: "Sarah L.", title: "Food Critic" },
            { text: "The best dining experience I've had in years. The ambiance is perfect for a special occasion, and the Vegetable Biryani was divine.", author: "Mark T.", title: "Regular Guest" },
            { text: "The Chef's Table was an unforgettable experience. Learning from the chef while enjoying such exquisite dishes was truly unique.", author: "Emily R.", title: "Culinary Enthusiast" }
        ];

        function displayTestimonials() {
            const testimonialList = document.getElementById('testimonialList');
            testimonialList.innerHTML = ''; // Clear existing testimonials
            testimonials.forEach(testimonial => {
                const col = document.createElement('div');
                col.className = 'col';
                col.innerHTML = `
                    <div class="card-item p-4 text-center">
                        <p class="fs-4 fst-italic text-secondary mb-4">"${testimonial.text}"</p>
                        <p class="fs-5 fw-bold" style="color: var(--green-700);">- ${testimonial.author}</p>
                        <p class="text-muted">${testimonial.title}</p>
                    </div>
                `;
                testimonialList.appendChild(col);
            });
        }

        function addTestimonial() {
            const newTestimonial = prompt("Please enter your testimonial:");
            const author = prompt("Please enter your name:");
            const title = prompt("Please enter your title (e.g., Guest, Food Critic):");
            if (newTestimonial && author && title) {
                testimonials.push({ text: newTestimonial, author: author, title: title });
                displayTestimonials();
            }
        }

        // Initial display of testimonials
        displayTestimonials();
    </script>
</body>
</html>