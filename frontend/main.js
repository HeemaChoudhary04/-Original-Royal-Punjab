document.addEventListener('DOMContentLoaded', () => {
    // 0. Theme Toggle Logic
    const themeToggleBtn = document.getElementById('theme-toggle');
    
    // Check local storage for theme preference
    let currentTheme = localStorage.getItem('theme') || 'dark-heritage';
    document.documentElement.setAttribute('data-theme', currentTheme);
    
    if (themeToggleBtn) {
        updateToggleButton(currentTheme);
        
        themeToggleBtn.addEventListener('click', () => {
            currentTheme = currentTheme === 'vibrant-light' ? 'dark-heritage' : 'vibrant-light';
            document.documentElement.setAttribute('data-theme', currentTheme);
            localStorage.setItem('theme', currentTheme);
            updateToggleButton(currentTheme);
        });
        
        function updateToggleButton(theme) {
            if (theme === 'dark-heritage') {
                themeToggleBtn.innerHTML = '☀️ Vibrant Light';
            } else {
                themeToggleBtn.innerHTML = '🌙 Dark Heritage';
            }
        }
    }

    // 0.5 Music Toggle Logic
    const musicToggleBtn = document.getElementById('music-toggle');
    const bgAudio = document.getElementById('bg-audio');
    
    if (musicToggleBtn && bgAudio) {
        musicToggleBtn.addEventListener('click', () => {
            if (bgAudio.paused) {
                bgAudio.play();
                musicToggleBtn.innerText = '⏸️ Pause Music';
            } else {
                bgAudio.pause();
                musicToggleBtn.innerText = '🎵 Play Music';
            }
        });
    }

    // 1. Sticky Navbar Effect
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Scroll Reveal Animation
    const revealElements = document.querySelectorAll('.reveal');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const revealPoint = 150; // Distance before the element is revealed

        revealElements.forEach((el) => {
            const elementTop = el.getBoundingClientRect().top;
            if (elementTop < windowHeight - revealPoint) {
                el.classList.add('active');
            }
        });
    };

    // Trigger once on load
    revealOnScroll();

    // Trigger on scroll
    window.addEventListener('scroll', revealOnScroll);

    // 3. Carousel Logic
    function startCarousel(carouselId) {
        const carousel = document.getElementById(carouselId);
        if (!carousel) return;

        const images = carousel.querySelectorAll('.carousel-img');
        if (images.length === 0) return;

        let currentImageIndex = 0;
        setInterval(() => {
            images[currentImageIndex].classList.remove('active');
            currentImageIndex = (currentImageIndex + 1) % images.length;
            images[currentImageIndex].classList.add('active');
        }, 2000); // Change image every 2 seconds
    }

    startCarousel('food-carousel');
    startCarousel('history-carousel');

    // 4. Contact Form Submission
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;

            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerText;
            submitBtn.innerText = 'Sending...';
            submitBtn.disabled = true;
            formMessage.innerText = '';
            formMessage.className = 'form-message';

            try {
                const response = await fetch('/api/contact', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ name, email, message })
                });

                const result = await response.json();

                if (response.ok) {
                    formMessage.innerText = result.message;
                    formMessage.classList.add('success');
                    contactForm.reset();
                } else {
                    formMessage.innerText = result.message || 'Something went wrong.';
                    formMessage.classList.add('error');
                }
            } catch (error) {
                console.error('Error submitting form:', error);
                formMessage.innerText = 'Unable to connect to the server. Is the backend running?';
                formMessage.classList.add('error');
            } finally {
                submitBtn.innerText = originalBtnText;
                submitBtn.disabled = false;
            }
        });
    }

    // 5. Live Weather API Fetch (Amritsar, Punjab)
    async function fetchWeather() {
        const tempEl = document.getElementById('temp');
        const conditionEl = document.getElementById('condition');

        try {
            // Using wttr.in (Free API, no key needed)
            const response = await fetch('https://wttr.in/Amritsar?format=j1');
            const data = await response.json();
            
            const temp = data.current_condition[0].temp_C;
            const desc = data.current_condition[0].weatherDesc[0].value;

            tempEl.innerText = `${temp}°C`;
            conditionEl.innerText = desc;
        } catch (error) {
            console.error('Weather Fetch Error:', error);
            tempEl.innerText = 'N/A';
            conditionEl.innerText = 'Punjab';
        }
    }

    fetchWeather();

    // 6. Premium Travel Gallery Lightbox Controller
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightboxModal = document.getElementById('lightbox-modal');
    
    if (galleryItems.length > 0 && lightboxModal) {
        const lightboxImg = document.getElementById('lightbox-img');
        const lightboxCaption = document.getElementById('lightbox-caption');
        const closeBtn = document.getElementById('lightbox-close');
        const prevBtn = document.getElementById('lightbox-prev');
        const nextBtn = document.getElementById('lightbox-next');
        
        let currentIndex = 0;
        
        // Open Lightbox
        const openLightbox = (index) => {
            currentIndex = index;
            const item = galleryItems[currentIndex];
            const src = item.getAttribute('data-src');
            const caption = item.getAttribute('data-caption');
            
            lightboxImg.src = src;
            lightboxCaption.innerText = caption;
            
            lightboxModal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Disable background page scrolling
        };
        
        // Close Lightbox
        const closeLightbox = () => {
            lightboxModal.classList.remove('active');
            document.body.style.overflow = ''; // Re-enable background page scrolling
            setTimeout(() => {
                lightboxImg.src = '';
                lightboxCaption.innerText = '';
            }, 300);
        };
        
        // Show Next Image with smooth fade
        const showNext = () => {
            let nextIndex = (currentIndex + 1) % galleryItems.length;
            lightboxImg.style.opacity = '0';
            lightboxCaption.style.opacity = '0';
            setTimeout(() => {
                openLightbox(nextIndex);
                lightboxImg.style.opacity = '1';
                lightboxCaption.style.opacity = '1';
            }, 200);
        };
        
        // Show Prev Image with smooth fade
        const showPrev = () => {
            let prevIndex = (currentIndex - 1 + galleryItems.length) % galleryItems.length;
            lightboxImg.style.opacity = '0';
            lightboxCaption.style.opacity = '0';
            setTimeout(() => {
                openLightbox(prevIndex);
                lightboxImg.style.opacity = '1';
                lightboxCaption.style.opacity = '1';
            }, 200);
        };
        
        // Click Event Bindings
        galleryItems.forEach((item, index) => {
            item.addEventListener('click', () => {
                openLightbox(index);
            });
        });
        
        closeBtn.addEventListener('click', closeLightbox);
        nextBtn.addEventListener('click', showNext);
        prevBtn.addEventListener('click', showPrev);
        
        // Close when clicking the frosted backdrop overlay
        lightboxModal.addEventListener('click', (e) => {
            if (e.target === lightboxModal) {
                closeLightbox();
            }
        });
        
        // Keyboard Accessibility Controls
        document.addEventListener('keydown', (e) => {
            if (!lightboxModal.classList.contains('active')) return;
            
            if (e.key === 'Escape') {
                closeLightbox();
            } else if (e.key === 'ArrowRight') {
                showNext();
            } else if (e.key === 'ArrowLeft') {
                showPrev();
            }
        });
    }

    // -------------------------------------------------------------
    // Drone Cinema Playlist Swapper
    // -------------------------------------------------------------
    const playlistItems = document.querySelectorAll('.playlist-item');
    const mainPlayer = document.getElementById('main-cinema-player');
    const tagText = document.getElementById('video-tag-text');
    
    if (playlistItems.length && mainPlayer && tagText) {
        playlistItems.forEach(item => {
            item.addEventListener('click', () => {
                // Deactivate current active item
                playlistItems.forEach(i => i.classList.remove('active'));
                
                // Activate clicked item
                item.classList.add('active');
                
                const videoId = item.getAttribute('data-video-id');
                const tag = item.getAttribute('data-tag');
                
                // Swap video source with fade animation
                mainPlayer.style.opacity = '0';
                mainPlayer.style.transition = 'opacity 0.4s ease';
                
                setTimeout(() => {
                    mainPlayer.src = videoId;
                    mainPlayer.load();
                    tagText.textContent = tag;
                    
                    mainPlayer.onloadeddata = () => {
                        mainPlayer.play();
                        mainPlayer.style.opacity = '1';
                    };
                }, 400);
            });
        });
    }

    // -------------------------------------------------------------
    // Punjab Map Pins & Destination Explorer Mapping
    // -------------------------------------------------------------
    const mapPins = document.querySelectorAll('.map-pin');
    const explorerCard = document.getElementById('explorer-detail-card');
    
    // Map Location Database
    const locationData = {
        amritsar: {
            title: "Amritsar",
            badge: "Spiritual Heartland",
            desc: "The holy city of Amritsar is the cultural capital of Punjab, housing the majestic Harmandir Sahib (Golden Temple) and the historical Jallianwala Bagh memorial. It offers a combination of divine peace, patriotic pride (Wagah Border), and world-famous street delicacies.",
            thumb: "assets/Tourism_Page_Images/Golden Temple.jpg",
            highlights: [
                "Harmandir Sahib (Golden Temple)",
                "Jallianwala Bagh Memorial",
                "Wagah Border Retreat Ceremony",
                "Heritage Street & Amritsari Food"
            ],
            time: "October to March",
            link: "#golden-temple"
        },
        anandpur: {
            title: "Anandpur Sahib",
            badge: "City of Bliss",
            desc: "Sri Anandpur Sahib is one of the most sacred and historically significant places in Sikhism. Nestled against the picturesque Shivalik Hills, its white marble shrines gleam beautifully, offering a profound sense of peace. It is the birthplace of the Khalsa Panth.",
            thumb: "assets/Tourism_Page_Images/Anandpur_sahib.webp",
            highlights: [
                "Takht Sri Keshgarh Sahib",
                "Virasat-e-Khalsa Museum",
                "Hola Mohalla Martial Festival",
                "Shivalik Foothills Panoramas"
            ],
            time: "November to February",
            link: "#anandpur-sahib"
        },
        ludhiana: {
            title: "Ludhiana",
            badge: "Industrial & Agricultural Hub",
            desc: "Ludhiana is Punjab's largest city and a major hub for textiles, industries, and agricultural research. It represents the modern growth of Punjab alongside a deep-rooted history, housing historical forts, war museums, and the famous Punjab Agricultural University.",
            thumb: "assets/Tourism_Page_Images/Travel_Gallery_Section_Images/1.jfif",
            highlights: [
                "Punjab Agricultural University Museum",
                "Lodhi Fort (Historical Ruins)",
                "Maharaja Ranjit Singh War Museum",
                "Traditional Rural Markets"
            ],
            time: "October to March",
            link: "#travel-gallery"
        },
        chandigarh: {
            title: "Chandigarh",
            badge: "Architectural Marvel",
            desc: "Designed by the Swiss-French architect Le Corbusier, Chandigarh is the modern, beautifully-planned capital of Punjab. It is renowned for its urban architecture, high green coverage index, and creative landmarks like the open-air Rock Garden.",
            thumb: "assets/Tourism_Page_Images/Rock garden.jfif",
            highlights: [
                "Nek Chand's Rock Garden",
                "Sukhna Lake (Boating & Sunset)",
                "Capitol Complex (UNESCO site)",
                "Beautiful Sector Shopping Plazas"
            ],
            time: "September to April",
            link: "#rock-garden"
        },
        patiala: {
            title: "Patiala",
            badge: "Royal Splendor",
            desc: "Patiala is a beautiful heritage city famous for its rich royal history, royal palaces (Qila Mubarak), traditional Patiala peg, and standard Phulkari handicrafts. It offers travelers an authentic look into the grand lifestyles of the Maharajas.",
            thumb: "assets/Tourism_Page_Images/Travel_Gallery_Section_Images/8.jfif",
            highlights: [
                "Qila Mubarak Complex",
                "Sheesh Mahal (Palace of Mirrors)",
                "Baradari Royal Gardens",
                "Phulkari & Jutti Craft Markets"
            ],
            time: "October to March",
            link: "#travel-packages"
        }
    };
    
    if (mapPins.length && explorerCard) {
        mapPins.forEach(pin => {
            pin.addEventListener('click', () => {
                // Deactivate current active pin
                mapPins.forEach(p => p.classList.remove('active'));
                
                // Activate clicked pin
                pin.classList.add('active');
                
                const locKey = pin.getAttribute('data-location');
                const data = locationData[locKey];
                
                if (data) {
                    // Update card with fade out/in effect
                    explorerCard.style.opacity = '0';
                    explorerCard.style.transform = 'translateX(20px)';
                    explorerCard.style.transition = 'all 0.3s ease';
                    
                    setTimeout(() => {
                        explorerCard.innerHTML = `
                            <div class="explorer-header">
                                <span class="explorer-badge">${data.badge}</span>
                                <h3 class="explorer-title">${data.title}</h3>
                            </div>
                            <div class="explorer-body">
                                <div class="explorer-thumb-wrapper">
                                    <img src="${data.thumb}" alt="${data.title}" class="explorer-thumb">
                                </div>
                                <p class="explorer-desc">${data.desc}</p>
                                <div class="explorer-highlights">
                                    <h4>Key Attractions:</h4>
                                    <ul>
                                        ${data.highlights.map(h => `<li>🌟 ${h}</li>`).join('')}
                                    </ul>
                                </div>
                            </div>
                            <div class="explorer-footer">
                                <span class="explorer-time">✈ Best Time: ${data.time}</span>
                                <a href="${data.link}" class="btn btn-gold btn-explore-link">View Details</a>
                            </div>
                        `;
                        
                        explorerCard.style.opacity = '1';
                        explorerCard.style.transform = 'translateX(0)';
                    }, 300);
                }
            });
        });
    }

    // -------------------------------------------------------------
    // Booking Modal Controller & Server API Poster
    // -------------------------------------------------------------
    const bookButtons = document.querySelectorAll('.btn-book');
    const bookingModal = document.getElementById('booking-modal');
    const closeBookingBtn = document.getElementById('close-booking-modal');
    const bookingPackageSelect = document.getElementById('booking-package');
    const bookingForm = document.getElementById('travel-booking-form');
    const successOverlay = document.getElementById('booking-success-overlay');
    const closeSuccessBtn = document.getElementById('close-success-btn');
    
    // Open Booking Modal
    if (bookButtons.length && bookingModal && bookingPackageSelect) {
        bookButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const packageName = btn.getAttribute('data-package');
                if (packageName) {
                    bookingPackageSelect.value = packageName;
                }
                bookingModal.classList.add('active');
                document.body.style.overflow = 'hidden'; // Block background scroll
            });
        });
    }
    
    // Close Booking Modal
    const closeModalFunc = () => {
        if (bookingModal) {
            bookingModal.classList.remove('active');
            if (successOverlay) successOverlay.classList.remove('active');
            document.body.style.overflow = ''; // Restore background scroll
            if (bookingForm) bookingForm.reset();
        }
    };
    
    if (closeBookingBtn) {
        closeBookingBtn.addEventListener('click', closeModalFunc);
    }
    
    if (closeSuccessBtn) {
        closeSuccessBtn.addEventListener('click', closeModalFunc);
    }
    
    if (bookingModal) {
        bookingModal.addEventListener('click', (e) => {
            if (e.target === bookingModal) {
                closeModalFunc();
            }
        });
    }
    
    // Submit Booking Form via AJAX
    if (bookingForm && successOverlay) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('booking-name').value;
            const email = document.getElementById('booking-email').value;
            const selectedPackage = bookingPackageSelect.value;
            const date = document.getElementById('booking-date').value;
            const message = document.getElementById('booking-message').value;
            
            const submitBtn = bookingForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = 'Processing Reservation...';
            submitBtn.disabled = true;
            
            // Post to bookings API
            fetch('/api/bookings', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    name,
                    email,
                    package: selectedPackage,
                    date,
                    message
                })
            })
            .then(response => response.json())
            .then(data => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                
                if (data.success) {
                    // Activate success overlay
                    const successText = document.getElementById('booking-success-text');
                    if (successText) {
                        successText.textContent = `Thank you, ${name}! Your travel reservation for the "${selectedPackage}" on ${date} has been registered successfully. Our royal travel concierge will email you shortly!`;
                    }
                    successOverlay.classList.add('active');
                } else {
                    alert(data.error || 'Something went wrong. Please try again.');
                }
            })
            .catch(err => {
                console.error('Booking submission error:', err);
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                alert('Connection error. Please ensure the server is running on port 3000.');
            });
        });
    }

    // 7. Newsletter Footer Form Submission
    const newsletterForm = document.getElementById('newsletterForm');
    const newsletterMessage = document.getElementById('newsletterMessage');

    if (newsletterForm && newsletterMessage) {
        newsletterForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const emailInput = document.getElementById('newsletter-email');
            const email = emailInput.value;
            const submitBtn = newsletterForm.querySelector('button[type="submit"]');

            submitBtn.textContent = 'Subscribing...';
            submitBtn.disabled = true;
            newsletterMessage.textContent = '';
            newsletterMessage.style.color = '#fff';

            try {
                const response = await fetch('/api/newsletter', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email })
                });

                const data = await response.json();
                if (response.ok && data.success) {
                    newsletterMessage.textContent = data.message;
                    newsletterMessage.style.color = '#28a745'; // green success
                    newsletterForm.reset();
                } else {
                    newsletterMessage.textContent = data.message || 'Subscription failed.';
                    newsletterMessage.style.color = '#dc3545'; // red error
                }
            } catch (err) {
                console.error('Newsletter error:', err);
                newsletterMessage.textContent = 'Server connection error. Please try again.';
                newsletterMessage.style.color = '#dc3545';
            } finally {
                submitBtn.textContent = 'Subscribe';
                submitBtn.disabled = false;
            }
        });
    }
});
