
document.addEventListener('DOMContentLoaded', function() {
   
    animateElements();
    initEvents();
    initTooltips();
});
function animateElements() {
    const card = document.querySelector('.card');
    const elements = document.querySelectorAll('.skill, .experience, .contact-info');
    
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    
    setTimeout(() => {
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
    }, 100);
    
    elements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateX(-20px)';
        
        setTimeout(() => {
            element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            element.style.opacity = '1';
            element.style.transform = 'translateX(0)';
        }, 300 + (index * 100));
    });
}


function initEvents() {
    
    const downloadBtn = document.getElementById('downloadBtn');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', function(e) {
            e.preventDefault();
            downloadCV();
        });
    }
    
    
    const printBtn = document.getElementById('printBtn');
    if (printBtn) {
        printBtn.addEventListener('click', function() {
            printCV();
        });
    }
    
    
    const skills = document.querySelectorAll('.skill');
    skills.forEach(skill => {
        skill.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.05)';
        });
        
        skill.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    
    initScrollAnimations();
}


function downloadCV() {
   
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.5);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 1000;
    `;
    
    modal.innerHTML = `
        <div style="background: white; padding: 30px; border-radius: 10px; text-align: center; max-width: 400px;">
            <h3 style="color: #b78f6b; margin-bottom: 15px;">Téléchargement du CV</h3>
            <p style="margin-bottom: 20px;">Le téléchargement du CV PDF va commencer...</p>
            <div style="display: flex; gap: 10px; justify-content: center;">
                <button id="confirmDownload" class="btn" style="background: #27ae60;">Confirmer</button>
                <button id="cancelDownload" class="btn" style="background: #e74c3c;">Annuler</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    
    document.getElementById('confirmDownload').addEventListener('click', function() {
        
        simulateDownload();
        document.body.removeChild(modal);
    });
    
    document.getElementById('cancelDownload').addEventListener('click', function() {
        document.body.removeChild(modal);
    });
    
    
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    });
}

function simulateDownload() {
    
    showNotification('CV téléchargé avec succès!', 'success');
    
    
    
    console.log('Téléchargement du CV PDF...');
}

function printCV() {
    showNotification('Préparation de l\'impression...', 'info');
    setTimeout(() => {
        window.print();
    }, 1000);
}

function initTooltips() {
    const skills = document.querySelectorAll('.skill');
    
    skills.forEach(skill => {
        skill.addEventListener('mouseenter', function(e) {
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            tooltip.textContent = this.textContent;
            tooltip.style.cssText = `
                position: absolute;
                background: #333;
                color: white;
                padding: 5px 10px;
                border-radius: 4px;
                font-size: 12px;
                z-index: 100;
                transform: translateY(-100%);
                margin-top: -10px;
            `;
            
            this.appendChild(tooltip);
        });
        
        skill.addEventListener('mouseleave', function() {
            const tooltip = this.querySelector('.tooltip');
            if (tooltip) {
                this.removeChild(tooltip);
            }
        });
    });
}

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    const animateOnScroll = document.querySelectorAll('.experience, .education, .ocr-note');
    animateOnScroll.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    const bgColor = type === 'success' ? '#27ae60' : type === 'error' ? '#e74c3c' : '#3498db';
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${bgColor};
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 1000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
}

if (localStorage.getItem('darkMode') === 'true') {
    document.body.classList.add('dark-mode');
}

const darkModeCSS = `
    .dark-mode {
        --bg: #1a1a1a;
        --card: #2d2d2d;
        --text: #ffffff;
        --muted: #b0b0b0;
    }
    
    .dark-mode .skill {
        background: #3d3d3d;
        border-color: #4d4d4d;
    }
    
    .dark-mode .experience,
    .dark-mode .education {
        background: #3d3d3d;
    }
    
    .dark-mode .ocr-note {
        background: #4d3d2d;
    }
`;

const style = document.createElement('style');
style.textContent = darkModeCSS;
document.head.appendChild(style);

window.CVApp = {
    downloadCV,
    printCV,
    toggleDarkMode,
    showNotification
};

console.log('CV Interactif chargé avec succès!');