const section = document.getElementById('services')
const obsever = new IntersectionObserver((entries)=>{
if(entries[0].isIntersecting){
    entries[0].target.classList.add('show');
}else{
     entries[0].target.classList.remove('show');
}
}, 
{
threshold: 0.3
})
obsever.observe(section);
















function openNoteDialog(){
    const dialog = document.getElementById('requestDialog');
    const titleInput = document.getElementById('name');
    const contentInput = document.getElementById('notecontent');

    dialog.showModal()
    titleInput.focus()
}

function closeNoteDialog(){
    document.getElementById('requestDialog').close()
}

document.addEventListener('DOMContentLoaded', function() {


    document.getElementById('requestDialog').addEventListener('click', function(){
        if(event.target === this) {
            closeNoteDialog()
        }
    })
});

const leftBtn = document.querySelector('.portfolio-box .navigation .prev');
const rightBtn = document.querySelector('.portfolio-box .navigation .next');

let index = 0;
const activePorportfolio = () => {
    const imgSlide = document.querySelector('.portfolio-carousel .img-slide');
const portfolioDetails = document.querySelectorAll('.portfolio-detail');
portfolioDetails.forEach(detail => {
    detail.classList.remove('active');
});
portfolioDetails[index].classList.add('active');

    imgSlide.style.transform = `translateX(calc(${index * -100}% - ${index * 2}rem))`;

}
 rightBtn.addEventListener('click', () => {
    if (index < 4){
        index++;
        leftBtn.classList.remove('disabled')

    }
    else{
        index = 5;
        rightBtn.classList.add('disabled')
    }
    activePorportfolio();
 });

    leftBtn.addEventListener('click', () => {   
        if (index > 1){
            index--;
            rightBtn.classList.remove('disabled');
        }
        else{
            index = 0;
            leftBtn.classList.add('disabled');
        }
        activePorportfolio();
    }
    ); 






        let currentSlide = 0;
    const carousel = document.getElementById('carousel');
    const slides = document.querySelectorAll('.testimonial-slide');
    const dotsContainer = document.getElementById('dots');
    const totalSlides = slides.length;

    // Create dots
    for (let i = 0; i < totalSlides; i++) {
      const dot = document.createElement('span');
      dot.classList.add('dot');
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', () => goToSlide(i));
      dotsContainer.appendChild(dot);
    }

    const dots = document.querySelectorAll('.dot');

    function showSlide(index) {
      carousel.style.transform = `translateX(-${index * 100}%)`;
      dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
      });
    }

    function changeSlide(direction) {
      currentSlide = (currentSlide + direction + totalSlides) % totalSlides;
      showSlide(currentSlide);
    }

    function goToSlide(index) {
      currentSlide = index;
      showSlide(currentSlide);
    }

    setInterval(() => {
      changeSlide(1);
    }, 5000);

    /* --------- Accordion: accessible, single-open behavior --------- */
    function initAccordion() {
        const accordions = Array.from(document.querySelectorAll('.accordion-container .accordion'));
        if (!accordions.length) return;

        accordions.forEach((acc, idx) => {
            const header = acc.querySelector('.accordion-header');
            const body = acc.querySelector('.accordion-body');
            const icon = header ? header.querySelector('span') : null;

            // Ensure elements exist
            if (!header || !body) return;

            // Accessibility attributes
            header.setAttribute('role', 'button');
            header.setAttribute('tabindex', '0');
            header.setAttribute('aria-expanded', 'false');
            body.setAttribute('aria-hidden', 'true');

            // Prepare body for animated height
            body.style.overflow = 'hidden';
            body.style.maxHeight = '0px';
            body.style.transition = 'max-height 0.35s ease';

            const toggle = () => {
                const isOpen = header.getAttribute('aria-expanded') === 'true';

                if (isOpen) {
                    header.setAttribute('aria-expanded', 'false');
                    body.setAttribute('aria-hidden', 'true');
                    body.style.maxHeight = '0px';
                    if (icon) icon.textContent = '+';
                } else {
                    header.setAttribute('aria-expanded', 'true');
                    body.setAttribute('aria-hidden', 'false');
                    // expand to scrollHeight for smooth animation
                    body.style.maxHeight = body.scrollHeight + 'px';
                    if (icon) icon.textContent = '−';
                }
            };

            header.addEventListener('click', toggle);

            header.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggle();
                } else if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    const next = accordions[(idx + 1) % accordions.length];
                    next.querySelector('.accordion-header').focus();
                } else if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    const prev = accordions[(idx - 1 + accordions.length) % accordions.length];
                    prev.querySelector('.accordion-header').focus();
                }
            });
        });
    }

    document.addEventListener('DOMContentLoaded', initAccordion);

       document.addEventListener('DOMContentLoaded', () => {
        // Select the form and input fields
        const form = document.getElementById('contact-form');
        const fullname = document.getElementById('fullname');
        const email = document.querySelector('.email');
        const phone = document.querySelector('.phone');
        const subject = document.getElementById('subject');
        const message = document.getElementById('message');

        form.addEventListener('submit', (event) => {
            event.preventDefault();
            resetErrors();
            const isValid = validateForm();

            if (isValid) {
                console.log('Form is valid. Submitting...');
                alert('Message sent successfully!');
                // To actually submit the form, you can uncomment the next line:
                form.submit(); 
                form.reset();
            } else {
                console.log('Form has validation errors.');
            }
        });

        function validateForm() {
            let isValid = true;

            // 1. Fullname Validation
            if (fullname.value.trim() === '') {
                setError(fullname, 'Full name is required.');
                isValid = false;
            }

            // 2. Email Validation
            if (email.value.trim() === '') {
                setError(email, 'Email is required.');
                isValid = false;
            } else if (!isValidEmail(email.value)) {
                setError(email, 'Please enter a valid email address.');
                isValid = false;
            }

            // 3. Phone Number Validation
            if (phone.value.trim() === '') {
                setError(phone, 'Phone number is required.');
                isValid = false;
            } else if (!isValidPhone(phone.value)) {
                setError(phone, 'Please enter a valid phone number (digits, spaces, dashes).');
                isValid = false;
            }

           
            if (subject.value.trim() === '') {
                setError(subject, 'Subject is required.');
                isValid = false;
            }

            if (message.value.trim() === '') {
                setError(message, 'Message cannot be empty.');
                isValid = false;
            }

            return isValid;
        }
        
        function setError(inputElement, errorMessage) {
            const inputBox = inputElement.parentElement;
            const errorSpan = inputBox.querySelector('.error-msg');
            
            if (errorSpan) {
                errorSpan.textContent = errorMessage;
                inputElement.classList.add('error-input');
            } else {
                console.error("Could not find an .error-msg span for the input:", inputElement);
            }
        }

        function resetErrors() {
            const errorMessages = document.querySelectorAll('.error-msg');
            errorMessages.forEach(span => span.textContent = '');

            const inputs = form.querySelectorAll('input, textarea');
            inputs.forEach(input => input.classList.remove('error-input'));
        }

        function isValidEmail(email) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return emailRegex.test(email);
        }
        
        function isValidPhone(phone) {
            
            const phoneRegex = /^[\d\s-()+]+$/;
            return phoneRegex.test(phone);
        }
    });


    
const navLinks = document.querySelectorAll('a');

const activePage = () => {


    navLinks.forEach(link => {
        link.classList.remove('active');

    }); 
}

navLinks.forEach((link, idx) => {
    link.addEventListener('click', () => {
        if (!link.classList.contains('active')) {
            activePage();

            link.classList.add('active');
            
            setTimeout(() => {
                sections[idx].classList.add('active');
            }, 1100);

            }
    });
});

    function scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }

    // Show/hide scroll-to-top button based on scroll position
    window.addEventListener('scroll', function() {
        const topButton = document.getElementById('top');
        if (window.scrollY > 300) {
            topButton.style.display = 'block';
        } else {
            topButton.style.display = 'none';
        }
    });

    //pop up
    document.addEventListener('DOMContentLoaded', function() {
    // Get all the necessary elements from the DOM
    const newsletterForm = document.getElementById('newsletterForm');
    const emailInput = document.getElementById('emailInput');
    const errorMessage = document.getElementById('errorMessage');
    const successPopup = document.getElementById('successPopup');
    const closePopupBtn = document.getElementById('closePopupBtn');

    // Regular expression for basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Listen for the form submission event
    newsletterForm.addEventListener('submit', function(event) {
        // Prevent the form from actually submitting and reloading the page
        event.preventDefault(); 

        const email = emailInput.value.trim(); // Get the email and remove whitespace

        // Validate the email
        if (email === '') {
            errorMessage.textContent = 'Email address is required.';
        } else if (!emailRegex.test(email)) {
            errorMessage.textContent = 'Please enter a valid email address.';
        } else {
            // If validation is successful
            errorMessage.textContent = ''; // Clear any previous error messages
            
            // Show the success pop-up
            successPopup.style.display = 'flex';

            // Clear the input field
            newsletterForm.reset();
        }
    });

    // Function to close the pop-up
    function closePopup() {
        successPopup.style.display = 'none';
    }

    // Close the pop-up when the close button is clicked
    closePopupBtn.addEventListener('click', closePopup);

    // Close the pop-up when clicking on the overlay (outside the content)
    successPopup.addEventListener('click', function(event) {
        if (event.target === successPopup) {
            closePopup();
        }
    });
});