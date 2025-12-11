document.addEventListener('DOMContentLoaded', () => {
    
    // --- Mobile Menu Toggle ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('toggle');
    });

    document.querySelectorAll('.nav-links li a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.classList.remove('toggle');
        });
    });

    // --- Scroll Animations ---
    const observerOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const hiddenElements = document.querySelectorAll('.hidden');
    hiddenElements.forEach((el) => observer.observe(el));

    // --- Contact Form (Send to WhatsApp AND Email) ---
    const form = document.getElementById('contact-form');
    
    if(form){
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // 1. Get Values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;

            // 2. Format the message
            const subject = `Portfolio Contact from ${name}`;
            const body = `Name: ${name}%0AEmail: ${email}%0AMessage: ${message}`;
            
            // 3. Construct WhatsApp URL
            // IMPORTANT: Replace '+8801713676853' with your actual phone number.
            // The short link (TZF57...) works for buttons, but for dynamic text we need the number.
            // Example: const whatsappNumber = "8801700000000"; 
            const whatsappNumber = "+8801713676853"; // <--- PUT YOUR NUMBER HERE
            const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${body}`;
            
            // 4. Construct Email URL (mailto)
            const myEmail = "mdeliasali2005@gmail.com";
            const mailtoUrl = `mailto:${myEmail}?subject=${encodeURIComponent(subject)}&body=${body}`;

            // 5. Trigger Both
            // Open WhatsApp in a new tab first
            window.open(whatsappUrl, '_blank');
            
            // Then trigger email (this keeps the current window or opens app)
            window.location.href = mailtoUrl;

            // 6. Visual Feedback
            const btn = form.querySelector('button');
            const originalText = btn.innerText;
            btn.innerText = 'Opening Apps...';
            btn.style.backgroundColor = '#22c55e';
            
            setTimeout(() => {
                form.reset();
                btn.innerText = originalText;
                btn.style.backgroundColor = ''; 
            }, 3000);
        });
    }

});
