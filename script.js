// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking on a link
        document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }));
    }

    // Contact to Order functionality
    document.querySelectorAll('.contact-btn').forEach(button => {
        button.addEventListener('click', function() {
            // Get the product name from the parent card
            const productCard = this.closest('.product-card');
            const productName = productCard.querySelector('h3').textContent;
            
            // Create WhatsApp message
            const message = `Hi! I'm interested in ordering: ${productName}. Please provide pricing and availability details.`;
            const whatsappUrl = `https://wa.me/233537364999?text=${encodeURIComponent(message)}`;
            
            // Open WhatsApp
            window.open(whatsappUrl, '_blank');
        });
    });

    // Catalog Modal functionality
    const catalogModal = document.getElementById('catalogModal');
    const shopButton = document.querySelector('a[href="#shop"]');
    const closeCatalogBtns = document.querySelectorAll('.close-catalog, .close-catalog-btn');

    // Open catalog modal when "Shop Baby Products" is clicked
    if (shopButton) {
        shopButton.addEventListener('click', function(e) {
            e.preventDefault();
            if (catalogModal) {
                catalogModal.style.display = 'block';
                document.body.style.overflow = 'hidden'; // Prevent background scrolling
            }
        });
    }

    // Close catalog modal
    closeCatalogBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            if (catalogModal) {
                catalogModal.style.display = 'none';
                document.body.style.overflow = 'auto'; // Restore scrolling
            }
        });
    });

    // Close modal when clicking outside
    if (catalogModal) {
        catalogModal.addEventListener('click', function(event) {
            if (event.target === catalogModal) {
                catalogModal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    }

    // Blog category filtering
    const tabBtns = document.querySelectorAll('.tab-btn');
    const articleCards = document.querySelectorAll('.article-card');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            
            // Update active tab
            tabBtns.forEach(tab => tab.classList.remove('active'));
            this.classList.add('active');
            
            // Filter articles
            articleCards.forEach(card => {
                if (category === 'all' || card.getAttribute('data-category') === category) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // Shop category filtering
    const categoryCards = document.querySelectorAll('.category-card');
    const productCards = document.querySelectorAll('.product-card');

    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            
            // Filter products
            productCards.forEach(product => {
                if (product.getAttribute('data-category') === category) {
                    product.style.display = 'block';
                } else {
                    product.style.display = 'none';
                }
            });
            
            // Scroll to products section
            document.querySelector('.products').scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Form submissions
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form type
            const isEnrollment = form.classList.contains('enrollment-form');
            const isContact = form.classList.contains('contact-form');
            const isNewsletter = form.classList.contains('newsletter-form');
            
            if (isEnrollment) {
                // Get enrollment form data
                const childName = form.querySelector('#childName')?.value || '';
                const childAge = form.querySelector('#childAge')?.value || '';
                const parentName = form.querySelector('#parentName')?.value || '';
                const phone = form.querySelector('#phone')?.value || '';
                const email = form.querySelector('#email')?.value || '';
                const startDate = form.querySelector('#startDate')?.value || '';
                const message = form.querySelector('#message')?.value || '';
                
                // Create WhatsApp message for enrollment
                const whatsappMessage = `🍼 NEW ENROLLMENT APPLICATION 🍼\n\n` +
                    `Child's Name: ${childName}\n` +
                    `Child's Age: ${childAge}\n` +
                    `Parent/Guardian: ${parentName}\n` +
                    `Phone: ${phone}\n` +
                    `Email: ${email}\n` +
                    `Preferred Start Date: ${startDate}\n` +
                    `Additional Info: ${message}\n\n` +
                    `Please contact this parent for enrollment details.`;
                
                const whatsappUrl = `https://wa.me/233537364999?text=${encodeURIComponent(whatsappMessage)}`;
                console.log('Opening WhatsApp for enrollment:', whatsappUrl);
                window.open(whatsappUrl, '_blank');
                
                alert('Thank you for your enrollment application! We will contact you within 24 hours to discuss the next steps.');
                
            } else if (isContact) {
                // Get contact form data
                const firstName = form.querySelector('#firstName')?.value || '';
                const lastName = form.querySelector('#lastName')?.value || '';
                const email = form.querySelector('#email')?.value || '';
                const phone = form.querySelector('#phone')?.value || '';
                const subject = form.querySelector('#subject')?.value || '';
                const message = form.querySelector('#message')?.value || '';
                
                // Create WhatsApp message for contact
                const whatsappMessage = `📞 NEW CONTACT MESSAGE 📞\n\n` +
                    `Name: ${firstName} ${lastName}\n` +
                    `Email: ${email}\n` +
                    `Phone: ${phone}\n` +
                    `Subject: ${subject}\n` +
                    `Message: ${message}\n\n` +
                    `Please respond to this inquiry.`;
                
                const whatsappUrl = `https://wa.me/233537364999?text=${encodeURIComponent(whatsappMessage)}`;
                console.log('Opening WhatsApp for contact:', whatsappUrl);
                window.open(whatsappUrl, '_blank');
                
                alert('Thank you for your message! We will get back to you as soon as possible.');
                
            } else if (isNewsletter) {
                // Get newsletter email
                const email = form.querySelector('input[type="email"]')?.value || '';
                
                // Create WhatsApp message for newsletter
                const whatsappMessage = `📧 NEW NEWSLETTER SUBSCRIPTION 📧\n\n` +
                    `Email: ${email}\n\n` +
                    `Please add this email to the newsletter list.`;
                
                const whatsappUrl = `https://wa.me/233537364999?text=${encodeURIComponent(whatsappMessage)}`;
                console.log('Opening WhatsApp for newsletter:', whatsappUrl);
                window.open(whatsappUrl, '_blank');
                
                alert('Thank you for subscribing to our newsletter!');
            }
            
            form.reset();
        });
    });

    // Test WhatsApp button
    const testWhatsAppBtn = document.querySelector('.test-whatsapp');
    if (testWhatsAppBtn) {
        testWhatsAppBtn.addEventListener('click', function() {
            const testMessage = `🧪 TEST MESSAGE 🧪\n\nThis is a test message from Little Angels website to verify WhatsApp integration is working correctly.\n\nTime: ${new Date().toLocaleString()}`;
            const whatsappUrl = `https://wa.me/233537364999?text=${encodeURIComponent(testMessage)}`;
            console.log('Test WhatsApp URL:', whatsappUrl);
            window.open(whatsappUrl, '_blank');
        });
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});