// JavaScript for SkillBridge Training Website

// Store selected skills globally
let selectedSkillsData = [];

// Initialize EmailJS
(function() {
    // Initialize EmailJS with your public key
    // You need to replace 'YOUR_PUBLIC_KEY' with your actual EmailJS public key
    emailjs.init('YOUR_PUBLIC_KEY'); // Replace this with your EmailJS public key
})();

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('SkillBridge application initialized');
    
    // Smooth scrolling for navigation links
    setupSmoothScrolling();
    
    // Animate sections on scroll
    setupScrollAnimations();
    
    // Handle CTA button clicks
    setupCTAHandlers();
    
    // Setup course modal
    setupCourseModal();
    
    // Setup job support modal
    setupJobSupportModal();
    
    // Setup practical learning modal
    setupPracticalLearningModal();
    
    // Setup view all services modal
    setupViewAllServicesModal();
    
    // Setup contact form modal
    setupContactFormModal();
});

/**
 * Setup course modal for Industry-Aligned Training
 */
function setupCourseModal() {
    const trainingCard = document.getElementById('industry-training-card');
    const modal = document.getElementById('courseModal');
    const closeBtn = modal?.querySelector('.close-modal');
    
    if (!trainingCard || !modal) {
        console.error('Course modal elements not found');
        return;
    }
    
    // Open modal when training card is clicked
    trainingCard.addEventListener('click', function() {
        modal.classList.add('show');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
        
        // Animate percentage bars
        setTimeout(() => {
            animatePercentageBars();
        }, 300);
    });
    
    // Close modal when X is clicked
    closeBtn.addEventListener('click', function() {
        closeModal(modal);
    });
    
    // Close modal when clicking outside the modal content
    modal.addEventListener('click', function(event) {
        if (event.target === modal) {
            closeModal(modal);
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && modal.classList.contains('show')) {
            closeModal(modal);
        }
    });
}

/**
 * Setup job support modal for Job Support & Career Guidance
 */
function setupJobSupportModal() {
    const jobSupportCard = document.getElementById('job-support-card');
    const modal = document.getElementById('jobSupportModal');
    const closeBtn = modal?.querySelector('.close-modal');
    
    if (!jobSupportCard || !modal) {
        console.error('Job support modal elements not found');
        return;
    }
    
    // Open modal when job support card is clicked
    jobSupportCard.addEventListener('click', function() {
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
        
        // Animate job support items
        setTimeout(() => {
            animateJobSupportItems();
        }, 300);
    });
    
    // Close modal when X is clicked
    closeBtn.addEventListener('click', function() {
        closeModal(modal);
    });
    
    // Close modal when clicking outside
    modal.addEventListener('click', function(event) {
        if (event.target === modal) {
            closeModal(modal);
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && modal.classList.contains('show')) {
            closeModal(modal);
        }
    });
}

/**
 * Close modal helper function
 */
function closeModal(modal) {
    modal.classList.remove('show');
    document.body.style.overflow = ''; // Restore scrolling
}

/**
 * Animate job support items
 */
function animateJobSupportItems() {
    const items = document.querySelectorAll('.job-support-item');
    
    items.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-20px)';
        
        setTimeout(() => {
            item.style.transition = 'all 0.5s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
        }, index * 100);
    });
}

/**
 * Setup practical learning modal
 */
function setupPracticalLearningModal() {
    const practicalCard = document.getElementById('practical-learning-card');
    const modal = document.getElementById('practicalLearningModal');
    const closeBtn = modal?.querySelector('.close-modal');
    
    if (!practicalCard || !modal) {
        console.error('Practical learning modal elements not found');
        return;
    }
    
    // Open modal when practical learning card is clicked
    practicalCard.addEventListener('click', function() {
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
        
        // Animate skill cards
        setTimeout(() => {
            animateSkillCards();
        }, 300);
    });
    
    // Close modal when X is clicked
    closeBtn.addEventListener('click', function() {
        closeModal(modal);
    });
    
    // Close modal when clicking outside
    modal.addEventListener('click', function(event) {
        if (event.target === modal) {
            closeModal(modal);
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && modal.classList.contains('show')) {
            closeModal(modal);
        }
    });
}

/**
 * Animate skill cards in practical learning modal
 */
function animateSkillCards() {
    const cards = document.querySelectorAll('.skill-card');
    
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'scale(0.8)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
        }, index * 80);
    });
}

/**
 * Setup view all services modal
 */
function setupViewAllServicesModal() {
    const viewAllBtn = document.getElementById('view-all-services-btn');
    const modal = document.getElementById('allServicesModal');
    const closeBtn = modal?.querySelector('.close-modal');
    const form = document.getElementById('skillsSelectionForm');
    const checkboxes = modal?.querySelectorAll('input[type="checkbox"]');
    const selectedCount = document.getElementById('selectedCount');
    
    if (!viewAllBtn || !modal || !form) {
        console.error('View all services modal elements not found');
        return;
    }
    
    // Open modal when view all services button is clicked
    viewAllBtn.addEventListener('click', function(e) {
        e.preventDefault();
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
        updateSelectedCount();
    });
    
    // Close modal when X is clicked
    closeBtn?.addEventListener('click', function() {
        closeModal(modal);
    });
    
    // Close modal when clicking outside
    modal.addEventListener('click', function(event) {
        if (event.target === modal) {
            closeModal(modal);
        }
    });
    
    // Update count when checkboxes change
    checkboxes?.forEach(checkbox => {
        checkbox.addEventListener('change', updateSelectedCount);
    });
    
    // Handle form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        handleSkillsSubmission();
    });
    
    function updateSelectedCount() {
        const checked = modal.querySelectorAll('input[type="checkbox"]:checked');
        if (selectedCount) {
            selectedCount.textContent = checked.length;
        }
    }
}

/**
 * Handle skills submission
 */
function handleSkillsSubmission() {
    const modal = document.getElementById('allServicesModal');
    const checkboxes = modal.querySelectorAll('input[type="checkbox"]:checked');
    selectedSkillsData = Array.from(checkboxes).map(cb => cb.value);
    
    if (selectedSkillsData.length === 0) {
        alert('Please select at least one skill or service you\'re interested in.');
        return;
    }
    
    // Close skills modal and open contact form modal
    closeModal(modal);
    
    setTimeout(() => {
        showContactFormModal();
    }, 300);
}

/**
 * Show contact form modal with selected skills
 */
function showContactFormModal() {
    const contactModal = document.getElementById('contactFormModal');
    const skillsList = document.getElementById('selectedSkillsList');
    
    // Display selected skills
    skillsList.innerHTML = selectedSkillsData.map(skill => 
        `<span class="skill-tag"><i class="fa fa-check"></i> ${skill}</span>`
    ).join('');
    
    contactModal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

/**
 * Setup contact form modal
 */
function setupContactFormModal() {
    const modal = document.getElementById('contactFormModal');
    const closeBtn = modal?.querySelector('.close-modal');
    const form = document.getElementById('contactDetailsForm');
    
    if (!modal || !form) {
        console.error('Contact form modal elements not found');
        return;
    }
    
    // Close modal when X is clicked
    closeBtn?.addEventListener('click', function() {
        closeModal(modal);
    });
    
    // Close modal when clicking outside
    modal.addEventListener('click', function(event) {
        if (event.target === modal) {
            closeModal(modal);
        }
    });
    
    // Handle form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        handleContactFormSubmission();
    });
}

/**
 * Handle contact form submission and send email
 */
async function handleContactFormSubmission() {
    const form = document.getElementById('contactDetailsForm');
    const submitBtn = document.getElementById('submitContactBtn');
    const formData = new FormData(form);
    
    // Get form values
    const contactData = {
        name: formData.get('userName'),
        email: formData.get('userEmail'),
        phone: formData.get('userPhone'),
        whatsapp: formData.get('userWhatsApp'),
        selectedSkills: selectedSkillsData
    };
    
    // Validate form
    if (!contactData.name || !contactData.email || !contactData.phone || !contactData.whatsapp) {
        alert('Please fill in all required fields.');
        return;
    }
    
    // Disable button and show loading
    submitBtn.disabled = true;
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span class="loading-spinner"></span> Sending...';
    
    try {
        // Send emails using EmailJS
        await sendEmailNotifications(contactData);
        
        // Success message
        alert(`Thank you, ${contactData.name}!\n\nYour details have been submitted successfully.\n\nSelected Skills: ${contactData.selectedSkills.length}\n\nOur team will contact you shortly at:\n📧 ${contactData.email}\n📞 ${contactData.phone}\n\nWe're excited to help you start your learning journey!`);
        
        // Reset and close
        form.reset();
        const modal = document.getElementById('contactFormModal');
        closeModal(modal);
        
        // Also reset the skills selection form
        document.getElementById('skillsSelectionForm').reset();
        selectedSkillsData = [];
        
    } catch (error) {
        console.error('Error sending email:', error);
        alert('There was an error submitting your details. Please try again or contact us directly at:\n\n📧 joshiullas90@gmail.com\n📧 namrathamanju5@gmail.com');
    } finally {
        // Re-enable button
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
    }
}

/**
 * Send email notifications using EmailJS
 */
async function sendEmailNotifications(contactData) {
    // Prepare email template parameters
    const templateParams = {
        to_email_1: 'joshiullas90@gmail.com',
        to_email_2: 'namrathamanju5@gmail.com',
        user_name: contactData.name,
        user_email: contactData.email,
        user_phone: contactData.phone,
        user_whatsapp: contactData.whatsapp,
        selected_skills: contactData.selectedSkills.join(', '),
        skills_count: contactData.selectedSkills.length,
        skills_list: contactData.selectedSkills.map((skill, index) => `${index + 1}. ${skill}`).join('\\n')
    };
    
    // Send email using EmailJS
    // You need to replace 'YOUR_SERVICE_ID' and 'YOUR_TEMPLATE_ID' with actual values from EmailJS
    return emailjs.send(
        'YOUR_SERVICE_ID',      // Replace with your EmailJS service ID
        'YOUR_TEMPLATE_ID',     // Replace with your EmailJS template ID
        templateParams
    );
}

/**
 * Animate percentage bars in modal
 */
function animatePercentageBars() {
    const fills = document.querySelectorAll('.percentage-fill');
    
    fills.forEach((fill, index) => {
        const targetWidth = fill.style.width;
        fill.style.width = '0%';
        
        setTimeout(() => {
            fill.style.width = targetWidth;
        }, index * 100);
    });
}

/**
 * Setup smooth scrolling for anchor links
 */
function setupSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Handle special anchor links
            if (href === '#signup') {
                e.preventDefault();
                showSignupModal();
                return;
            }
            
            if (href === '#contact') {
                e.preventDefault();
                showContactModal();
                return;
            }
            
            // Handle smooth scroll for section anchors
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

/**
 * Setup scroll animations for sections
 */
function setupScrollAnimations() {
    const sections = document.querySelectorAll('section');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    });
    
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
}

/**
 * Setup CTA button handlers
 */
function setupCTAHandlers() {
    // Add smooth hover effects to service cards
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

/**
 * Show signup modal (placeholder)
 */
function showSignupModal() {
    alert('Sign Up Feature\\n\\nWelcome to SkillBridge!\\n\\nThe registration system will allow you to:\\n• Create your account\\n• Choose your courses\\n• Access learning materials\\n• Track your progress\\n\\nThis feature will be implemented soon!');
}

/**
 * Show contact modal (placeholder)
 */
function showContactModal() {
    const contactInfo = `Contact Us\\n\\nWe'd love to hear from you!\\n\\nEmail: info@skillbridge.com\\nPhone: +1 (234) 567-890\\nAddress: 123 Education St, Tech City\\n\\nOr connect with us on:\\n• LinkedIn\\n• Twitter\\n• Facebook\\n\\nOur team typically responds within 24 hours.`;
    
    alert(contactInfo);
}

/**
 * Parallax effect for hero section (optional enhancement)
 */
window.addEventListener('scroll', function() {
    const hero = document.querySelector('.hero');
    if (hero) {
        const scrolled = window.pageYOffset;
        const parallax = scrolled * 0.5;
        hero.style.transform = `translateY(${parallax}px)`;
    }
});

/**
 * Add active state to navigation on scroll
 */
function updateActiveSection() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            // Section is in view
            console.log('Active section:', sectionId);
        }
    });
}

window.addEventListener('scroll', updateActiveSection);
