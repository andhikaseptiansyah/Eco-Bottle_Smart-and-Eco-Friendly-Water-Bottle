// ===================================
// A. Initialization & Global Event Listeners
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    console.log("DOM fully loaded and parsed. Starting script execution.");
    setupNavigation();
    setupForms();
    setupSalesCounter();
    setupInteractiveDemo();
    setupAccordion();
    setupChatbot();
    startCountdown();
    setupPopups();

    // Event listener untuk animasi saat scroll
    window.addEventListener('scroll', handleScrollAnimation);

    // Tampilkan notifikasi dan popup setelah halaman dimuat
    setTimeout(() => {
        showNotification('🎉 Dapatkan diskon 20% untuk pembelian hari ini!');
    }, 2000);

    setTimeout(() => {
        const popup = document.getElementById('offer-popup');
        if (popup) {
            popup.classList.remove('hidden');
        }
    }, 3000);
});

// ===================================
// B. Navigation & General UI Logic
// ===================================
function setupNavigation() {
    const hamburgerBtn = document.getElementById('hamburger-menu');
    const closeNavBtn = document.getElementById('close-mobile-nav');
    const mobileNav = document.getElementById('mobile-nav');
    const navLinks = document.querySelectorAll('#mobile-nav a');

    if (hamburgerBtn && mobileNav) {
        hamburgerBtn.addEventListener('click', () => {
            mobileNav.classList.remove('translate-x-full');
        });
    }

    if (closeNavBtn && mobileNav) {
        closeNavBtn.addEventListener('click', () => {
            mobileNav.classList.add('translate-x-full');
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileNav) {
                mobileNav.classList.add('translate-x-full');
            }
        });
    });
}

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

function handleScrollAnimation() {
    const elements = document.querySelectorAll('.fade-in');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('visible');
        }
    });
}

function showNotification(text, duration = 5000) {
    const notification = document.getElementById('notification');
    const notificationText = document.getElementById('notificationText');
    const hideBtn = document.getElementById('hide-notification-btn');

    if (notification && notificationText && hideBtn) {
        notificationText.textContent = text;
        notification.classList.remove('opacity-0', 'invisible');
        notification.classList.add('opacity-100', 'visible');
        
        const timeoutId = setTimeout(() => {
            hideNotification();
        }, duration);

        hideBtn.addEventListener('click', () => {
            clearTimeout(timeoutId);
            hideNotification();
        });
    }
}

function hideNotification() {
    const notification = document.getElementById('notification');
    if (notification) {
        notification.classList.add('opacity-0', 'invisible');
        notification.classList.remove('opacity-100', 'visible');
    }
}

function setupPopups() {
    const popup = document.getElementById('offer-popup');
    const closeBtn = document.querySelector('#offer-popup .close-btn');

    if (popup && closeBtn) {
        closeBtn.addEventListener('click', () => {
            popup.classList.add('hidden');
        });
    }
}

// ===================================
// C. Form Validation & Submission
// ===================================
function setupForms() {
    const form = document.getElementById('newsletterForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');

    if (form && nameInput && emailInput) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            if (validateForm(nameInput, emailInput)) {
                showSuccessMessage();
                form.reset();
            }
        });

        nameInput.addEventListener('input', () => validateForm(nameInput, emailInput, true));
        emailInput.addEventListener('input', () => validateForm(nameInput, emailInput, true));
    }
}

function validateForm(nameInput, emailInput, isRealtime = false) {
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    let isValid = true;
    
    // Validate Name
    if (nameError) {
        if (name === '') {
            nameError.textContent = 'Nama tidak boleh kosong.';
            nameError.classList.add('show');
            isValid = false;
        } else if (name.length < 2) {
            nameError.textContent = 'Nama minimal 2 karakter.';
            nameError.classList.add('show');
            isValid = false;
        } else {
            nameError.textContent = '';
            nameError.classList.remove('show');
        }
    }

    // Validate Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailError) {
        if (email === '') {
            emailError.textContent = 'Email tidak boleh kosong.';
            emailError.classList.add('show');
            isValid = false;
        } else if (!emailRegex.test(email)) {
            emailError.textContent = 'Format email tidak valid.';
            emailError.classList.add('show');
            isValid = false;
        } else {
            emailError.textContent = '';
            emailError.classList.remove('show');
        }
    }

    return isValid;
}

function showSuccessMessage() {
    const successMessage = document.getElementById('successMessage');
    if (successMessage) {
        successMessage.classList.add('show');
        setTimeout(() => {
            successMessage.classList.remove('show');
        }, 5000);
    }
}

// ===================================
// D. Sales Counter Logic
// ===================================
function setupSalesCounter() {
    let salesCount = Math.floor(Math.random() * 50) + 150;
    const salesCounterElement = document.getElementById('salesCounter');
    const incrementBtn = document.getElementById('increment-btn');
    const decrementBtn = document.getElementById('decrement-btn');
    const resetBtn = document.getElementById('reset-btn');

    function updateCounterDisplay() {
        if (salesCounterElement) {
            salesCounterElement.textContent = salesCount;
            salesCounterElement.classList.add('sales-counter-animate');
            setTimeout(() => {
                salesCounterElement.classList.remove('sales-counter-animate');
            }, 500);
        }
    }
    
    // Inisialisasi tampilan awal
    updateCounterDisplay();

    // Auto-increment every 5 seconds
    setInterval(() => {
        salesCount += Math.floor(Math.random() * 3) + 1;
        updateCounterDisplay();
    }, 5000);

    if (incrementBtn) {
        incrementBtn.addEventListener('click', () => {
            salesCount++;
            updateCounterDisplay();
        });
    }

    if (decrementBtn) {
        decrementBtn.addEventListener('click', () => {
            if (salesCount > 0) {
                salesCount--;
                updateCounterDisplay();
            }
        });
    }

    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            salesCount = 0;
            updateCounterDisplay();
        });
    }
}

// ===================================
// E. Interactive Demo & Other Features
// ===================================
function setupInteractiveDemo() {
    const tempDisplay = document.getElementById('demoTemp');
    const waterColor1 = document.getElementById('waterColor1');
    const waterColor2 = document.getElementById('waterColor2');
    const coldBtn = document.getElementById('cold-btn');
    const warmBtn = document.getElementById('warm-btn');
    const hydrationBar = document.getElementById('hydrationBar');
    const hydrationText = document.getElementById('hydrationText');
    const drinkBtn = document.getElementById('drink-btn');
    const bottlesSavedEl = document.getElementById('bottlesSaved');

    let currentHydration = 65;
    let bottlesSavedCount = 247;
    
    const setTemperature = (type) => {
        if (!tempDisplay || !waterColor1 || !waterColor2) return;
        if (type === 'cold') {
            tempDisplay.textContent = '8°C';
            tempDisplay.setAttribute('fill', '#3b82f6');
            waterColor1.setAttribute('style', 'stop-color:#3b82f6');
            waterColor2.setAttribute('style', 'stop-color:#1d4ed8');
        } else if (type === 'warm') {
            tempDisplay.textContent = '45°C';
            tempDisplay.setAttribute('fill', '#f59e0b');
            waterColor1.setAttribute('style', 'stop-color:#f59e0b');
            waterColor2.setAttribute('style', 'stop-color:#d97706');
        }
    };
    
    const updateHydration = () => {
        if (!hydrationBar || !hydrationText || !bottlesSavedEl) return;
        if (currentHydration < 100) {
            currentHydration += Math.floor(Math.random() * 15) + 10;
            if (currentHydration > 100) currentHydration = 100;
            
            hydrationBar.style.width = currentHydration + '%';
            hydrationText.textContent = currentHydration + '%';
            
            bottlesSavedCount += Math.floor(Math.random() * 3) + 1;
            bottlesSavedEl.textContent = bottlesSavedCount;
            
            if (currentHydration === 100) {
                setTimeout(() => {
                    currentHydration = Math.floor(Math.random() * 30) + 20;
                    hydrationBar.style.width = currentHydration + '%';
                    hydrationText.textContent = currentHydration + '%';
                }, 2000);
            }
        }
    };

    if (coldBtn) coldBtn.addEventListener('click', () => setTemperature('cold'));
    if (warmBtn) warmBtn.addEventListener('click', () => setTemperature('warm'));
    if (drinkBtn) drinkBtn.addEventListener('click', updateHydration);
}

// ===================================
// F. FAQ Accordion Logic
// ===================================
function setupAccordion() {
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const content = header.nextElementSibling;
            const icon = header.querySelector('.accordion-icon');
            
            if (content && icon) {
                // Toggle active class on the clicked header
                header.classList.toggle('active');

                // Toggle active class on the content
                content.classList.toggle('active');
                
                // Toggle icon
                if (content.classList.contains('active')) {
                    content.style.maxHeight = content.scrollHeight + 'px';
                    icon.textContent = '−';
                } else {
                    content.style.maxHeight = '0';
                    icon.textContent = '+';
                }
            }
        });
    });
}

// ===================================
// G. Chatbot Logic
// ===================================
function setupChatbot() {
    const chatToggle = document.getElementById('chatToggle');
    const chatWindow = document.getElementById('chatWindow');
    const chatInput = document.getElementById('chatInput');
    const chatMessages = document.getElementById('chatMessages');
    const sendBtn = document.getElementById('send-chat-btn');
    const closeBtn = document.getElementById('close-chat-btn');
    const quickMessageBtns = document.querySelectorAll('.quick-message-btn');
    
    const chatResponses = {
        'price': 'Harga EcoBottle mulai dari Rp 299.000 untuk model Classic dan Rp 499.000 untuk model Pro! 💰',
        'buy': 'Anda bisa membeli EcoBottle melalui website resmi kami atau toko online partner. Gratis ongkir untuk pembelian hari ini! 🚚',
        'warranty': 'EcoBottle dilengkapi dengan garansi 2 tahun untuk semua komponen elektronik dan 1 tahun untuk bahan botol. 🛡️',
        'default': 'Terima kasih atas pertanyaan Anda! Tim layanan pelanggan kami siap membantu Anda melalui WhatsApp +62 812-3456-7890 📞'
    };

    let chatOpen = false;

    const toggleChat = () => {
        chatOpen = !chatOpen;
        if (chatWindow && chatToggle) {
            if (chatOpen) {
                chatWindow.classList.remove('opacity-0', 'invisible', 'scale-95');
                chatWindow.classList.add('opacity-100', 'visible', 'scale-100');
                chatToggle.classList.remove('animate-pulse');
            } else {
                chatWindow.classList.add('opacity-0', 'invisible', 'scale-95');
                chatWindow.classList.remove('opacity-100', 'visible', 'scale-100');
                chatToggle.classList.add('animate-pulse');
            }
        }
    };

    const addChatMessage = (message, sender) => {
        if (!chatMessages) return;
        const messageDiv = document.createElement('div');
        if (sender === 'user') {
            messageDiv.className = 'flex justify-end';
            messageDiv.innerHTML = `
                <div class="bg-gradient-to-r from-blue-500 to-purple-500 text-white p-4 rounded-2xl rounded-br-md shadow-sm max-w-xs">
                    <p class="text-sm">${message}</p>
                    <div class="text-xs opacity-75 mt-2">Baru saja</div>
                </div>
            `;
        } else {
            messageDiv.className = 'flex items-start space-x-3';
            messageDiv.innerHTML = `
                <div class="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <span class="text-white text-sm">🤖</span>
                </div>
                <div class="bg-white p-4 rounded-2xl rounded-tl-md shadow-sm border border-gray-100 max-w-xs">
                    <p class="text-sm text-gray-800">${message}</p>
                    <div class="text-xs text-gray-500 mt-2">Baru saja</div>
                </div>
            `;
        }
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    };

    const getChatResponse = (message) => {
        const lowerMessage = message.toLowerCase();
        for (const [key, response] of Object.entries(chatResponses)) {
            if (lowerMessage.includes(key)) {
                return response;
            }
        }
        return chatResponses.default;
    };

    const sendMessage = () => {
        if (!chatInput) return;
        const message = chatInput.value.trim();
        if (message) {
            addChatMessage(message, 'user');
            chatInput.value = '';
            setTimeout(() => {
                const response = getChatResponse(message);
                addChatMessage(response, 'bot');
            }, 1000);
        }
    };

    if (chatToggle) chatToggle.addEventListener('click', toggleChat);
    if (closeBtn) closeBtn.addEventListener('click', toggleChat);
    if (sendBtn) sendBtn.addEventListener('click', sendMessage);
    if (chatInput) {
        chatInput.addEventListener('keypress', (event) => {
            if (event.key === 'Enter') {
                sendMessage();
            }
        });
    }

    quickMessageBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            if (chatInput) {
                chatInput.value = e.target.dataset.message;
                sendMessage();
            }
        });
    });
}

// ===================================
// H. Flash Sale Countdown Logic
// ===================================
function startCountdown() {
    const endDate = new Date().getTime() + 72 * 60 * 60 * 1000;
    const countdownHoursEl = document.getElementById('countdown-hours');
    const countdownMinutesEl = document.getElementById('countdown-minutes');
    const countdownSecondsEl = document.getElementById('countdown-seconds');

    if (!countdownHoursEl || !countdownMinutesEl || !countdownSecondsEl) {
        return;
    }

    const countdownInterval = setInterval(() => {
        const now = new Date().getTime();
        const timeLeft = endDate - now;

        const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

        const formatTime = (time) => String(time).padStart(2, '0');

        countdownHoursEl.textContent = formatTime(hours);
        countdownMinutesEl.textContent = formatTime(minutes);
        countdownSecondsEl.textContent = formatTime(seconds);

        if (timeLeft < 0) {
            clearInterval(countdownInterval);
            countdownHoursEl.textContent = '00';
            countdownMinutesEl.textContent = '00';
            countdownSecondsEl.textContent = '00';
            const flashSaleTitle = document.querySelector('#flash-sale h2');
            if (flashSaleTitle) {
                flashSaleTitle.textContent = 'Waktunya Habis!';
            }
        }
    }, 1000);
}

// Menjadikan fungsi ini global agar bisa dipanggil dari HTML
window.scrollToSection = scrollToSection;