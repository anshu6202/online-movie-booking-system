const moviesData = [
    {
        id: 1,
        title: "The Dark Universe",
        genre: "Action, Sci-Fi",
        duration: "148 min",
        language: "English",
        rating: 8.5,
        price: 12.99,
        poster: "https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=400",
        description: "In a distant future where darkness threatens to consume the universe, a lone hero must unite scattered civilizations to fight against an ancient evil.",
        showtimes: ["10:00 AM", "1:30 PM", "5:00 PM", "8:30 PM"]
    },
    {
        id: 2,
        title: "Digital Dreamscape",
        genre: "Thriller, Mystery",
        duration: "132 min",
        language: "English",
        rating: 7.8,
        price: 11.99,
        poster: "https://images.pexels.com/photos/7991259/pexels-photo-7991259.jpeg?auto=compress&cs=tinysrgb&w=400",
        description: "A brilliant hacker discovers a virtual reality world that's bleeding into real life, threatening the fabric of reality itself.",
        showtimes: ["11:00 AM", "2:30 PM", "6:00 PM", "9:30 PM"]
    },
    {
        id: 3,
        title: "Neon Nights",
        genre: "Drama, Romance",
        duration: "126 min",
        language: "English",
        rating: 8.2,
        price: 10.99,
        poster: "https://images.pexels.com/photos/7991186/pexels-photo-7991186.jpeg?auto=compress&cs=tinysrgb&w=400",
        description: "Two strangers meet in a cyberpunk metropolis and discover love in the most unexpected places amidst neon lights and urban chaos.",
        showtimes: ["12:00 PM", "3:30 PM", "7:00 PM", "10:00 PM"]
    },
    {
        id: 4,
        title: "Shadow Protocol",
        genre: "Action, Thriller",
        duration: "140 min",
        language: "English",
        rating: 8.7,
        price: 13.99,
        poster: "https://images.pexels.com/photos/7991440/pexels-photo-7991440.jpeg?auto=compress&cs=tinysrgb&w=400",
        description: "An elite spy must stop a global conspiracy while racing against time and questioning everything he thought he knew about his mission.",
        showtimes: ["10:30 AM", "2:00 PM", "5:30 PM", "9:00 PM"]
    },
    {
        id: 5,
        title: "Cosmic Journey",
        genre: "Adventure, Sci-Fi",
        duration: "155 min",
        language: "English",
        rating: 9.0,
        price: 14.99,
        poster: "https://images.pexels.com/photos/7991226/pexels-photo-7991226.jpeg?auto=compress&cs=tinysrgb&w=400",
        description: "A team of astronauts embarks on humanity's most ambitious mission to explore the far reaches of space and discover new worlds.",
        showtimes: ["11:30 AM", "3:00 PM", "6:30 PM", "10:00 PM"]
    },
    {
        id: 6,
        title: "Urban Legends",
        genre: "Horror, Mystery",
        duration: "118 min",
        language: "English",
        rating: 7.5,
        price: 11.99,
        poster: "https://images.pexels.com/photos/7991169/pexels-photo-7991169.jpeg?auto=compress&cs=tinysrgb&w=400",
        description: "A group of friends investigating urban myths realize that some legends are terrifyingly real and deadly.",
        showtimes: ["1:00 PM", "4:30 PM", "8:00 PM", "11:00 PM"]
    }
];

let currentUser = null;
let selectedMovie = null;
let selectedShowtime = null;
let selectedSeats = [];
let bookings = [];

function init() {
    loadUserData();
    setupNavigation();
    setupMobileMenu();
    renderPage('home');
}

function loadUserData() {
    const userData = localStorage.getItem('currentUser');
    if (userData) {
        currentUser = JSON.parse(userData);
        updateAuthUI();
    }

    const bookingsData = localStorage.getItem('bookings');
    if (bookingsData) {
        bookings = JSON.parse(bookingsData);
    }
}

function updateAuthUI() {
    const authLink = document.getElementById('authLink');
    if (currentUser) {
        authLink.innerHTML = `<a href="#" data-page="logout">Logout (${currentUser.name})</a>`;
    } else {
        authLink.innerHTML = `<a href="#" data-page="login">Login</a>`;
    }
}

function setupNavigation() {
    document.addEventListener('click', (e) => {
        if (e.target.matches('[data-page]')) {
            e.preventDefault();
            const page = e.target.dataset.page;

            if (page === 'logout') {
                handleLogout();
            } else {
                renderPage(page);
            }

            document.querySelectorAll('.nav-links a').forEach(link => {
                link.classList.remove('active');
            });

            if (e.target.classList.contains('nav-links')) {
                e.target.classList.add('active');
            }
        }

        if (e.target.matches('[data-movie-id]')) {
            const movieId = parseInt(e.target.dataset.movieId);
            showMovieDetails(movieId);
        }
    });
}

function setupMobileMenu() {
    const toggle = document.getElementById('mobileMenuToggle');
    const navLinks = document.getElementById('navLinks');

    toggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

function renderPage(page) {
    const mainContent = document.getElementById('mainContent');

    switch(page) {
        case 'home':
            renderHomePage();
            break;
        case 'movies':
            renderMoviesPage();
            break;
        case 'login':
            renderLoginPage();
            break;
        case 'register':
            renderRegisterPage();
            break;
        case 'bookings':
            renderBookingsPage();
            break;
        default:
            renderHomePage();
    }

    window.scrollTo(0, 0);
}

function renderHomePage() {
    const mainContent = document.getElementById('mainContent');
    mainContent.innerHTML = `
        <section class="hero-section">
            <div class="container hero-content">
                <h1>Book Your Movie Tickets Online</h1>
                <p>Experience the magic of cinema from the comfort of your home</p>
                <div class="search-bar">
                    <input type="text" id="searchInput" placeholder="Search for movies...">
                    <button class="btn" onclick="searchMovies()">
                        <i class="fas fa-search"></i> Search
                    </button>
                </div>
            </div>
        </section>

        <div class="container">
            <h2 class="section-title">Featured Movies</h2>
            <div class="movies-grid" id="moviesGrid">
                ${renderMovieCards(moviesData)}
            </div>
        </div>
    `;

    setupSearchFunction();
}

function setupSearchFunction() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            const filtered = moviesData.filter(movie =>
                movie.title.toLowerCase().includes(query) ||
                movie.genre.toLowerCase().includes(query)
            );
            document.getElementById('moviesGrid').innerHTML = renderMovieCards(filtered);
        });
    }
}

function searchMovies() {
    const searchInput = document.getElementById('searchInput');
    const query = searchInput.value.toLowerCase();
    const filtered = moviesData.filter(movie =>
        movie.title.toLowerCase().includes(query) ||
        movie.genre.toLowerCase().includes(query)
    );
    document.getElementById('moviesGrid').innerHTML = renderMovieCards(filtered);
}

function renderMoviesPage() {
    const mainContent = document.getElementById('mainContent');
    mainContent.innerHTML = `
        <div class="container">
            <h2 class="section-title">All Movies</h2>
            <div class="movies-grid">
                ${renderMovieCards(moviesData)}
            </div>
        </div>
    `;
}

function renderMovieCards(movies) {
    if (movies.length === 0) {
        return `
            <div class="empty-state" style="grid-column: 1/-1;">
                <i class="fas fa-film"></i>
                <p>No movies found</p>
            </div>
        `;
    }

    return movies.map(movie => `
        <div class="movie-card">
            <img src="${movie.poster}" alt="${movie.title}" class="movie-poster">
            <div class="movie-info">
                <h3 class="movie-title">${movie.title}</h3>
                <div class="movie-meta">
                    <span class="rating">
                        <i class="fas fa-star"></i> ${movie.rating}
                    </span>
                    <span>${movie.duration}</span>
                </div>
                <p style="color: var(--text-secondary); font-size: 0.9rem; margin-bottom: 1rem;">${movie.genre}</p>
                <button class="btn" data-movie-id="${movie.id}">Book Now</button>
            </div>
        </div>
    `).join('');
}

function showMovieDetails(movieId) {
    selectedMovie = moviesData.find(m => m.id === movieId);
    if (!selectedMovie) return;

    const mainContent = document.getElementById('mainContent');
    mainContent.innerHTML = `
        <div class="movie-detail-container">
            <div class="movie-detail-header">
                <img src="${selectedMovie.poster}" alt="${selectedMovie.title}" class="movie-detail-poster">
                <div class="movie-detail-info">
                    <h1>${selectedMovie.title}</h1>
                    <div class="movie-badges">
                        <span class="badge"><i class="fas fa-star"></i> ${selectedMovie.rating}/10</span>
                        <span class="badge"><i class="fas fa-clock"></i> ${selectedMovie.duration}</span>
                        <span class="badge"><i class="fas fa-language"></i> ${selectedMovie.language}</span>
                        <span class="badge"><i class="fas fa-tag"></i> $${selectedMovie.price}</span>
                    </div>
                    <p><strong>Genre:</strong> ${selectedMovie.genre}</p>
                    <p>${selectedMovie.description}</p>
                </div>
            </div>

            <div class="showtimes-section">
                <h2>Select Showtime</h2>
                <div class="showtimes-grid">
                    ${selectedMovie.showtimes.map(time => `
                        <button class="showtime-btn" onclick="selectShowtime('${time}')">${time}</button>
                    `).join('')}
                </div>
            </div>

            <div style="text-align: center; margin-top: 2rem;">
                <button class="btn" onclick="proceedToSeatSelection()" id="proceedBtn" disabled>
                    Proceed to Seat Selection
                </button>
            </div>
        </div>
    `;
}

function selectShowtime(time) {
    selectedShowtime = time;
    document.querySelectorAll('.showtime-btn').forEach(btn => {
        btn.classList.remove('selected');
        if (btn.textContent === time) {
            btn.classList.add('selected');
        }
    });
    document.getElementById('proceedBtn').disabled = false;
}

function proceedToSeatSelection() {
    if (!currentUser) {
        alert('Please login to book tickets');
        renderPage('login');
        return;
    }

    if (!selectedShowtime) {
        alert('Please select a showtime');
        return;
    }

    renderSeatSelection();
}

function renderSeatSelection() {
    selectedSeats = [];
    const mainContent = document.getElementById('mainContent');

    const bookedSeats = getBookedSeatsForShow();

    mainContent.innerHTML = `
        <div class="seat-selection-container">
            <h2 class="section-title">${selectedMovie.title} - ${selectedShowtime}</h2>

            <div class="screen">SCREEN</div>

            <div class="seat-legend">
                <div class="legend-item">
                    <div class="legend-box" style="background: var(--seat-available);"></div>
                    <span>Available</span>
                </div>
                <div class="legend-item">
                    <div class="legend-box" style="background: var(--seat-selected);"></div>
                    <span>Selected</span>
                </div>
                <div class="legend-item">
                    <div class="legend-box" style="background: var(--seat-booked);"></div>
                    <span>Booked</span>
                </div>
            </div>

            <div class="seats-grid">
                ${generateSeats(80, bookedSeats)}
            </div>

            <div class="booking-summary">
                <div class="summary-row">
                    <span>Selected Seats:</span>
                    <span id="selectedSeatsDisplay">None</span>
                </div>
                <div class="summary-row">
                    <span>Number of Tickets:</span>
                    <span id="ticketCount">0</span>
                </div>
                <div class="summary-row">
                    <span>Price per Ticket:</span>
                    <span>$${selectedMovie.price}</span>
                </div>
                <div class="summary-row">
                    <span>Total Amount:</span>
                    <span id="totalAmount">$0.00</span>
                </div>
                <button class="btn" onclick="confirmBooking()" style="width: 100%; margin-top: 1rem;">
                    Confirm Booking
                </button>
            </div>
        </div>
    `;

    setupSeatSelection();
}

function getBookedSeatsForShow() {
    const bookedSeats = [];
    bookings.forEach(booking => {
        if (booking.movieId === selectedMovie.id && booking.showtime === selectedShowtime) {
            bookedSeats.push(...booking.seats);
        }
    });
    return bookedSeats;
}

function generateSeats(total, bookedSeats) {
    let html = '';
    for (let i = 1; i <= total; i++) {
        const row = String.fromCharCode(65 + Math.floor((i - 1) / 10));
        const seat = ((i - 1) % 10) + 1;
        const seatNumber = `${row}${seat}`;
        const isBooked = bookedSeats.includes(seatNumber);
        html += `<div class="seat ${isBooked ? 'booked' : ''}" data-seat="${seatNumber}">${seatNumber}</div>`;
    }
    return html;
}

function setupSeatSelection() {
    document.querySelectorAll('.seat:not(.booked)').forEach(seat => {
        seat.addEventListener('click', () => {
            const seatNumber = seat.dataset.seat;

            if (seat.classList.contains('selected')) {
                seat.classList.remove('selected');
                selectedSeats = selectedSeats.filter(s => s !== seatNumber);
            } else {
                seat.classList.add('selected');
                selectedSeats.push(seatNumber);
            }

            updateBookingSummary();
        });
    });
}

function updateBookingSummary() {
    document.getElementById('selectedSeatsDisplay').textContent =
        selectedSeats.length > 0 ? selectedSeats.join(', ') : 'None';
    document.getElementById('ticketCount').textContent = selectedSeats.length;
    const total = selectedSeats.length * selectedMovie.price;
    document.getElementById('totalAmount').textContent = `$${total.toFixed(2)}`;
}

function confirmBooking() {
    if (selectedSeats.length === 0) {
        alert('Please select at least one seat');
        return;
    }

    const booking = {
        id: Date.now(),
        userId: currentUser.email,
        movieId: selectedMovie.id,
        movieTitle: selectedMovie.title,
        moviePoster: selectedMovie.poster,
        showtime: selectedShowtime,
        date: new Date().toLocaleDateString(),
        seats: [...selectedSeats],
        totalAmount: selectedSeats.length * selectedMovie.price,
        theater: "CinemaBook Theater 1"
    };

    bookings.push(booking);
    localStorage.setItem('bookings', JSON.stringify(bookings));

    renderTicket(booking);
}

function renderTicket(booking) {
    const mainContent = document.getElementById('mainContent');
    mainContent.innerHTML = `
        <div class="ticket-container">
            <div class="ticket">
                <div class="ticket-header">
                    <h2><i class="fas fa-ticket-alt"></i> Booking Confirmed!</h2>
                    <p style="color: var(--success-color);">Your ticket has been booked successfully</p>
                </div>

                <div class="ticket-details">
                    <div class="ticket-row">
                        <span class="ticket-label">Movie:</span>
                        <span class="ticket-value">${booking.movieTitle}</span>
                    </div>
                    <div class="ticket-row">
                        <span class="ticket-label">Theater:</span>
                        <span class="ticket-value">${booking.theater}</span>
                    </div>
                    <div class="ticket-row">
                        <span class="ticket-label">Date:</span>
                        <span class="ticket-value">${booking.date}</span>
                    </div>
                    <div class="ticket-row">
                        <span class="ticket-label">Show Time:</span>
                        <span class="ticket-value">${booking.showtime}</span>
                    </div>
                    <div class="ticket-row">
                        <span class="ticket-label">Seats:</span>
                        <span class="ticket-value">${booking.seats.join(', ')}</span>
                    </div>
                    <div class="ticket-row">
                        <span class="ticket-label">Total Amount:</span>
                        <span class="ticket-value">$${booking.totalAmount.toFixed(2)}</span>
                    </div>
                    <div class="ticket-row">
                        <span class="ticket-label">Booking ID:</span>
                        <span class="ticket-value">#${booking.id}</span>
                    </div>
                </div>

                <div class="qr-code">
                    <div class="qr-placeholder">
                        <i class="fas fa-qrcode"></i>
                    </div>
                    <p style="color: var(--text-secondary); margin-top: 1rem;">Scan at theater entrance</p>
                </div>

                <div class="ticket-actions">
                    <button class="btn" onclick="downloadTicket()">
                        <i class="fas fa-download"></i> Download Ticket
                    </button>
                    <button class="btn btn-secondary" onclick="renderPage('home')">
                        <i class="fas fa-home"></i> Back to Home
                    </button>
                </div>
            </div>
        </div>
    `;
}

function downloadTicket() {
    alert('Ticket download feature will be available soon!');
}

function renderLoginPage() {
    const mainContent = document.getElementById('mainContent');
    mainContent.innerHTML = `
        <div class="auth-container">
            <div class="auth-box">
                <h2><i class="fas fa-sign-in-alt"></i> Login</h2>
                <div id="loginMessage"></div>
                <form onsubmit="handleLogin(event)">
                    <div class="form-group">
                        <label>Email / Username</label>
                        <input type="text" id="loginEmail" required>
                    </div>
                    <div class="form-group">
                        <label>Password</label>
                        <input type="password" id="loginPassword" required>
                    </div>
                    <button type="submit" class="btn" style="width: 100%;">Login</button>
                    <div class="form-links">
                        <a href="#" data-page="register">Register Now</a>
                        <a href="#">Forgot Password?</a>
                    </div>
                </form>
            </div>
        </div>
    `;
}

function handleLogin(event) {
    event.preventDefault();

    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => (u.email === email || u.name === email) && u.password === password);

    const messageDiv = document.getElementById('loginMessage');

    if (user) {
        currentUser = { name: user.name, email: user.email };
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        updateAuthUI();

        messageDiv.innerHTML = '<div class="success-message">Login successful! Redirecting...</div>';
        setTimeout(() => renderPage('home'), 1000);
    } else {
        messageDiv.innerHTML = '<div class="error-message">Invalid email or password</div>';
    }
}

function renderRegisterPage() {
    const mainContent = document.getElementById('mainContent');
    mainContent.innerHTML = `
        <div class="auth-container">
            <div class="auth-box">
                <h2><i class="fas fa-user-plus"></i> Register</h2>
                <div id="registerMessage"></div>
                <form onsubmit="handleRegister(event)">
                    <div class="form-group">
                        <label>Full Name</label>
                        <input type="text" id="registerName" required>
                    </div>
                    <div class="form-group">
                        <label>Email</label>
                        <input type="email" id="registerEmail" required>
                    </div>
                    <div class="form-group">
                        <label>Password</label>
                        <input type="password" id="registerPassword" required minlength="6">
                    </div>
                    <div class="form-group">
                        <label>Confirm Password</label>
                        <input type="password" id="registerConfirmPassword" required>
                    </div>
                    <button type="submit" class="btn" style="width: 100%;">Register</button>
                    <div class="form-links">
                        <a href="#" data-page="login">Already have an account? Login</a>
                    </div>
                </form>
            </div>
        </div>
    `;
}

function handleRegister(event) {
    event.preventDefault();

    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('registerConfirmPassword').value;

    const messageDiv = document.getElementById('registerMessage');

    if (password !== confirmPassword) {
        messageDiv.innerHTML = '<div class="error-message">Passwords do not match</div>';
        return;
    }

    const users = JSON.parse(localStorage.getItem('users') || '[]');

    if (users.find(u => u.email === email)) {
        messageDiv.innerHTML = '<div class="error-message">Email already registered</div>';
        return;
    }

    users.push({ name, email, password });
    localStorage.setItem('users', JSON.stringify(users));

    messageDiv.innerHTML = '<div class="success-message">Registration successful! Redirecting to login...</div>';
    setTimeout(() => renderPage('login'), 1500);
}

function renderBookingsPage() {
    if (!currentUser) {
        renderPage('login');
        return;
    }

    const userBookings = bookings.filter(b => b.userId === currentUser.email);

    const mainContent = document.getElementById('mainContent');
    mainContent.innerHTML = `
        <div class="bookings-container">
            <h2 class="section-title">My Bookings</h2>
            ${userBookings.length === 0 ? `
                <div class="empty-state">
                    <i class="fas fa-ticket-alt"></i>
                    <p>You haven't booked any tickets yet</p>
                    <button class="btn" onclick="renderPage('movies')">Browse Movies</button>
                </div>
            ` : userBookings.map(booking => `
                <div class="booking-card">
                    <img src="${booking.moviePoster}" alt="${booking.movieTitle}" class="booking-poster">
                    <div class="booking-details">
                        <h3>${booking.movieTitle}</h3>
                        <p class="booking-meta">
                            <i class="fas fa-calendar"></i> ${booking.date} |
                            <i class="fas fa-clock"></i> ${booking.showtime}
                        </p>
                        <p class="booking-meta">
                            <i class="fas fa-couch"></i> Seats: ${booking.seats.join(', ')}
                        </p>
                        <p class="booking-meta">
                            <i class="fas fa-building"></i> ${booking.theater}
                        </p>
                    </div>
                    <div>
                        <p style="font-size: 1.5rem; font-weight: bold; color: var(--primary-color);">
                            $${booking.totalAmount.toFixed(2)}
                        </p>
                        <button class="btn" onclick="viewTicket(${booking.id})" style="margin-top: 1rem;">
                            View Ticket
                        </button>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function viewTicket(bookingId) {
    const booking = bookings.find(b => b.id === bookingId);
    if (booking) {
        renderTicket(booking);
    }
}

function handleLogout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateAuthUI();
    renderPage('home');
}

document.addEventListener('DOMContentLoaded', init);
