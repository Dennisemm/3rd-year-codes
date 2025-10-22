function showSection(sectionId) {
    const sections = document.querySelectorAll('section');
    sections.forEach(el => el.classList.remove('active'));

    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => button.classList.remove('active'));

    const selectedEl = document.getElementById(sectionId);
    if (selectedEl) {
        selectedEl.classList.add('active');
    }

    const selectedButton = document.getElementById('btn-' + sectionId);
    if (selectedButton) {
        selectedButton.classList.add('active');
    }

    const header = document.getElementById('dynamic-header');
    const h1 = header.querySelector('h1');
    const p = header.querySelector('p');
    switch (sectionId) {
        case 'about':
            h1.textContent = 'Hello, I am Dennise!';
            p.textContent = 'Welcome to my personal page! This is a simple website about me.';
            break;
        case 'personal-interest':
            h1.textContent = 'Personal Interests';
            p.textContent = 'Explore my hobbies and what I enjoy in my free time.';
            break;
        case 'skills':
            h1.textContent = 'My Skills';
            p.textContent = 'This page showcases my personal and technical skills.';
            break;
        case 'whyit':
            h1.textContent = 'Why IT?';
            p.textContent = 'Discover my passion for Information Technology and Business Analytics.';
            break;
        case 'contact':
            h1.textContent = 'Contact Me';
            p.textContent = 'This is where you can reach me for better communication.';
            break;
        default:
            h1.textContent = 'About Myself';
            p.textContent = 'Welcome to my personal page!';
    }

    document.querySelector('main').scrollIntoView({ behavior: 'smooth' });
    console.log('Switched to: ' + sectionId);
}

function setupImagePreviews() {
    const images = document.querySelectorAll('.image-gallery img, .interest-item img');
    images.forEach(img => {
        img.addEventListener('click', function() {
            alert('Preview: ' + this.alt);
        });
    });
}

document.addEventListener('DOMContentLoaded', function() {
    setupImagePreviews(); 
    showSection('about'); 


    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });
});