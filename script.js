// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');

mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    mobileMenuBtn.innerHTML = navLinks.classList.contains('active')
        ? '<i class="fas fa-times"></i>'
        : '<i class="fas fa-bars"></i>';
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    });
});

// Donation amount selection
const donationOptions = document.getElementById('donationOptions');
const customAmountInput = document.getElementById('customAmount');

donationOptions.querySelectorAll('.donation-amount').forEach(option => {
    option.addEventListener('click', function() {
        // Remove active class from all options
        donationOptions.querySelectorAll('.donation-amount').forEach(opt => {
            opt.classList.remove('active');
        });
        
        // Add active class to clicked option
        this.classList.add('active');
        
        // Set custom amount input to selected value
        customAmountInput.value = this.getAttribute('data-amount');
    });
});

// Custom amount input clears active selection
customAmountInput.addEventListener('input', function() {
    donationOptions.querySelectorAll('.donation-amount').forEach(opt => {
        opt.classList.remove('active');
    });
});

// Form submission
const donationForm = document.getElementById('donationForm');
const toast = document.getElementById('toast');

const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3500);
};

document.querySelectorAll('.social-icons a').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const platform = link.getAttribute('data-social') || 'Social media';
        showToast(`${platform} page is not available. This is a demo site.`);
    });
});

donationForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get donation amount
    let amount = customAmountInput.value;
    if (!amount) {
        const activeOption = donationOptions.querySelector('.donation-amount.active');
        if (activeOption) {
            amount = activeOption.getAttribute('data-amount');
        }
    }
    
    const name = document.getElementById('fullName').value;
    const email = document.getElementById('email').value;
    
    if (amount && name && email) {
        // In a real scenario, this would connect to a payment processor
        showToast('This is a demo site. Donations are not processed here.');
        donationForm.reset();
        
        // Reset active donation option
        donationOptions.querySelectorAll('.donation-amount').forEach(opt => {
            opt.classList.remove('active');
        });
        donationOptions.querySelector('[data-amount="100"]').classList.add('active');
    } else {
        alert('Please fill in all required fields.');
    }
});

// Volunteer Form Submission
const volunteerForm = document.getElementById('volunteerForm');

if (volunteerForm) {
    volunteerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('volunteerName').value;
        const email = document.getElementById('volunteerEmail').value;
        const phone = document.getElementById('volunteerPhone').value;
        const city = document.getElementById('volunteerCity').value;
        const skills = document.getElementById('volunteerSkills').value;
        const interest = document.getElementById('volunteerInterest').value;
        const availability = document.getElementById('volunteerAvailability').value;
        const agree = document.getElementById('volunteerAgree').checked;
        
        if (name && email && phone && city && skills && interest && availability && agree) {
            // In a real scenario, this would send data to a server
            showToast('This is a demo site. Volunteer applications are not submitted here.');
            volunteerForm.reset();
        } else {
            alert('Please fill in all required fields and agree to the terms.');
        }
    });
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Header background on scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.style.backgroundColor = 'rgba(38, 70, 83, 0.95)';
    } else {
        header.style.backgroundColor = 'var(--secondary)';
    }
});

// Blog inline expansion (Read More)
document.querySelectorAll('.blog-toggle').forEach(toggle => {
    toggle.addEventListener('click', (e) => {
        e.preventDefault();
        const blogCard = e.currentTarget.closest('.blog-card');
        const isExpanded = blogCard.classList.contains('expanded');
        
        // Close all other expanded cards
        document.querySelectorAll('.blog-card.expanded').forEach(card => {
            if (card !== blogCard) {
                card.classList.remove('expanded');
                const otherToggle = card.querySelector('.blog-toggle');
                if (otherToggle) {
                    otherToggle.innerHTML = 'Read More <i class=\"fas fa-arrow-right\"></i>';
                }
            }
        });
        
        // Toggle current card
        blogCard.classList.toggle('expanded');
        
        if (isExpanded) {
            e.currentTarget.innerHTML = 'Read More <i class=\"fas fa-arrow-right\"></i>';
        } else {
            e.currentTarget.innerHTML = 'Show Less <i class=\"fas fa-arrow-up\"></i>';
            // Smooth scroll to the card
            setTimeout(() => {
                blogCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }, 100);
        }
    });
});

// Testimonials orbit on scroll
const testimonialsOrbit = document.querySelector('.testimonials-orbit');
const testimonialsSection = document.getElementById('testimonials');
const orbitCards = testimonialsOrbit
    ? Array.from(testimonialsOrbit.querySelectorAll('.testimonial-card'))
    : [];
const orbitMedia = window.matchMedia('(max-width: 768px)');

const positionOrbitCards = (rotationDeg) => {
    if (!testimonialsOrbit || orbitCards.length === 0) return;
    const radius = Math.max(
        160,
        Math.min(testimonialsOrbit.clientWidth, testimonialsOrbit.clientHeight) / 2 - 100
    );
    const step = 360 / orbitCards.length;

    orbitCards.forEach((card, index) => {
        const angle = (step * index + rotationDeg) * (Math.PI / 180);
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        card.style.setProperty('--orbit-x', `${x}px`);
        card.style.setProperty('--orbit-y', `${y}px`);
    });
};

const updateOrbitOnScroll = () => {
    if (!testimonialsOrbit || !testimonialsSection) return;
    if (orbitMedia.matches) {
        orbitCards.forEach(card => {
            card.style.removeProperty('--orbit-x');
            card.style.removeProperty('--orbit-y');
        });
        return;
    }

    const sectionTop = testimonialsSection.offsetTop;
    const sectionHeight = testimonialsSection.offsetHeight;
    const scrollPosition = window.scrollY + window.innerHeight * 0.5;
    const progress = Math.min(Math.max((scrollPosition - sectionTop) / sectionHeight, 0), 1);
    const rotation = progress * 360;

    positionOrbitCards(rotation);
};

if (testimonialsOrbit && orbitCards.length) {
    let orbitTicking = false;

    window.addEventListener('scroll', () => {
        if (!orbitTicking) {
            window.requestAnimationFrame(() => {
                updateOrbitOnScroll();
                orbitTicking = false;
            });
            orbitTicking = true;
        }
    });

    window.addEventListener('resize', () => {
        updateOrbitOnScroll();
    });

    updateOrbitOnScroll();
}

// Chatbot widget
const chatbotToggle = document.getElementById('chatbotToggle');
const chatbotPanel = document.getElementById('chatbotPanel');
const chatbotClose = document.getElementById('chatbotClose');
const chatbotMessages = document.getElementById('chatbotMessages');
const chatbotForm = document.getElementById('chatbotForm');
const chatbotInput = document.getElementById('chatbotInput');

const chatbotResponses = [
    {
        keywords: ['volunteer', 'join', 'help'],
        response: 'You can volunteer by filling the form in the Volunteer section. Choose an area of interest and availability, then submit the application.'
    },
    {
        keywords: ['donate', 'donation', 'support'],
        response: 'Donations can be made in the Donate section. Select a preset amount or enter a custom amount, then submit the form.'
    },
    {
        keywords: ['programs', 'program', 'what do you do'],
        response: 'We run education, healthcare, clean water, and livelihood programs across underserved communities.'
    },
    {
        keywords: ['blog', 'read more', 'stories'],
        response: 'Our Blog section shares updates and stories. Click Read More on any post to expand the full story inline.'
    },
    {
        keywords: ['partnership', 'partner'],
        response: 'We love partnerships! Visit the Partnerships section or email partnerships@communityhope.org to start a collaboration.'
    },
    {
        keywords: ['testimonials', 'reviews', 'voices'],
        response: 'The Testimonials section highlights community voices. Scroll to see them orbit around the center message.'
    },
    {
        keywords: ['carousel', 'partners', 'logos'],
        response: 'Our Partners section includes a continuous logo carousel with all partners displayed in one line.'
    },
    {
        keywords: ['contact', 'email', 'phone'],
        response: 'You can reach us at info@communityhope.org or call (123) 456-7890 during business hours.'
    },
    {
        keywords: ['hours', 'open', 'time'],
        response: 'We are available Mon-Fri: 9AM-5PM.'
    },
    {
        keywords: ['location', 'address', 'where'],
        response: 'Our address is 123 Community Street, City, State 12345.'
    },
    {
        keywords: ['donation amount', 'amounts'],
        response: 'Suggested donation amounts include $25, $50, $100, $250, and $500. You can also enter a custom amount.'
    },
    {
        keywords: ['volunteer form', 'application'],
        response: 'The volunteer form asks for your name, email, phone, city, skills, interest area, and availability.'
    }
];

const addChatMessage = (text, type) => {
    if (!chatbotMessages) return;
    const message = document.createElement('div');
    message.className = `chatbot-message ${type}`;
    message.textContent = text;
    chatbotMessages.appendChild(message);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
};

const getChatbotReply = (input) => {
    const lowerInput = input.toLowerCase();
    const match = chatbotResponses.find(item =>
        item.keywords.some(keyword => lowerInput.includes(keyword))
    );
    return match
        ? match.response
        : 'I can help with programs, volunteering, donations, partnerships, testimonials, or contact details. Try asking: "How do I volunteer?" or "What programs do you run?"';
};

if (chatbotToggle && chatbotPanel) {
    const openChatbot = () => {
        chatbotPanel.classList.add('open');
        chatbotToggle.setAttribute('aria-expanded', 'true');
        if (chatbotMessages && chatbotMessages.children.length === 0) {
            addChatMessage('This is a demo NGO website powered by SkillLink Nexus.', 'bot');
            addChatMessage('Ask me about programs, volunteering, donations, partnerships, or the blog.', 'bot');
        }
    };

    const closeChatbot = () => {
        chatbotPanel.classList.remove('open');
        chatbotToggle.setAttribute('aria-expanded', 'false');
        if (chatbotMessages) {
            chatbotMessages.innerHTML = '';
        }
    };

    chatbotToggle.addEventListener('click', () => {
        if (chatbotPanel.classList.contains('open')) {
            closeChatbot();
        } else {
            openChatbot();
        }
    });

    if (chatbotClose) {
        chatbotClose.addEventListener('click', closeChatbot);
    }

    if (chatbotForm) {
        chatbotForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const message = chatbotInput.value.trim();
            if (!message) return;
            addChatMessage(message, 'user');
            chatbotInput.value = '';
            setTimeout(() => {
                addChatMessage(getChatbotReply(message), 'bot');
            }, 300);
        });
    }
}
