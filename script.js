const navMenu = document.getElementById('navigationMenu');

// open navigation menu
const openAsideMenu = (event) => {
    event.preventDefault();
    if (navMenu) {
        navMenu.classList.add('active');
        navMenu.style.display = 'flex';
    }
} 

// close navigation menu
const closeAsideMenu = (event) => {
    event.preventDefault();
    if (navMenu) {
        navMenu.classList.remove('active');
    }
};

const menuButton = document.getElementById('openMenuButton');
const closeMenuButton = document.getElementById('closeMenuButton');

menuButton?.addEventListener('click', openAsideMenu);
closeMenuButton?.addEventListener('click', closeAsideMenu);

let currentOpenMenuSection = null;
// toggle submenu
const toggleMenuSection = (button) => {
    const targetID = button.getAttribute('data-toggle-section');
    const targetSection = document.getElementById(targetID);
    const arrow = button.querySelector('i');

    if (currentOpenMenuSection && currentOpenMenuSection !== targetSection) {
        currentOpenMenuSection.classList.add('hidden');
        const prevArrow = navMenu.querySelector(
            `[data-toggle-section="${currentOpenMenuSection.id}"] i`
        );
        if (prevArrow) {
            prevArrow.classList.replace('la-angle-up', 'la-angle-down');
        }
    }
    
    targetSection.classList.toggle('hidden');
    
    if (targetSection.classList.contains('hidden')) {
        arrow.classList.replace('la-angle-up', 'la-angle-down');
        currentOpenMenuSection = null;
    } else {
        arrow.classList.replace('la-angle-down', 'la-angle-up');
        currentOpenMenuSection = targetSection;
    }
}

// close on mouseleave
navMenu?.addEventListener('mouseleave', () => {
    if (currentOpenMenuSection) {
        currentOpenMenuSection.classList.add('hidden');
        const arrow = navMenu.querySelector(
            `[data-toggle-section="${currentOpenMenuSection.id}"] i`
        );
        arrow ? arrow.classList.replace('la-angle-up', 'la-angle-down') : 
        arrow.classList.replace('la-angle-up', 'la-angle-down');
    }
});

document.addEventListener('DOMContentLoaded', () => {
    const currentPath = window.location.pathname;

    const outerLinks = document.querySelectorAll('#navigationMenu nav a.sidebar-nav-item');

    outerLinks.forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('active-menu-item');
        } else {
            link.classList.remove('active-menu-item');
        }
    });

    const toggleSections = document.querySelectorAll('#navigationMenu nav .sidebar-nav-item[data-toggle-section]');

    toggleSections.forEach(toggleDiv => {
        const sectionId = toggleDiv.getAttribute('data-toggle-section');
        const section = document.getElementById(sectionId);

        if (!section) return;

        const innerLinks = section.querySelectorAll('a');

        let foundActive = false;

        innerLinks.forEach(a => {
            if (a.getAttribute('href') === currentPath) {
                a.classList.add('active-menu-item-inner');
                foundActive = true;
            } else {
                a.classList.remove('active-menu-item-inner');
            }
        });

        if (foundActive) {
            toggleDiv.classList.add('active-menu-item');
        } else {
            toggleDiv.classList.remove('active-menu-item');
        }

        updateSidebarIcons();
    });
});

function updateSidebarIcons() {
    const sidebarItems = document.querySelectorAll('#navigationMenu .sidebar-nav-item');

    sidebarItems.forEach(item => {
        const img = item.querySelector('img');
        if (!img) return;

        const src = img.getAttribute('src');

        if (item.classList.contains('active-menu-item')) {

            if (!src.includes('/active/')) {
                const parts = src.split('/');
                const fileName = parts.pop();
                const fileNameParts = fileName.split('.');
                const name = fileNameParts.slice(0, -1).join('.');
                const ext = fileNameParts[fileNameParts.length - 1];

                const activeName = `${name}-active.${ext}`;
                parts.push('active', activeName);
                const newSrc = parts.join('/');

                img.setAttribute('src', newSrc);
            }
        } else {

            if (src.includes('/active/')) {
                const parts = src.split('/');
                parts.splice(-2, 1);

                let fileName = parts.pop();
                fileName = fileName.replace('-active', '');
                parts.push(fileName);

                const newSrc = parts.join('/');
                img.setAttribute('src', newSrc);
            }
        }
    });
}



const switchContent = (element) => {
    const descriptions = {
        money: 'Quick and convenient replenishment of the wallet',
        dashboard: 'Manage all your funds from from one simple dashboard',
        'two-people': 'Connect your e commerce store to global markets'
    };

    const buttonID = element.dataset.id;
    const description = document.getElementById('registration_description');

    const image = document.getElementById('registration_image');
    image.src = `/assets/images/svg-images/registration/${buttonID}.svg`;

    description.textContent = descriptions[buttonID];

    const dots = document.querySelectorAll('[data-id]');
    dots.forEach(dot => {
        dot.classList.add('bg-[#50AEF8]');
        dot.classList.remove('bg-white');
    });

    element.classList.remove('bg-[#50AEF8]');
    element.classList.add('bg-white');
};

const togglePassword = (event) => {
    const passwordInput = document.getElementById('password_input');
    const eyeIcon = document.getElementById('password-input_icon');
    
    event.preventDefault();
    // Toggle the type attribute
    const isPassword = passwordInput.type === 'password';
    passwordInput.type = isPassword ? 'text' : 'password';
    
    // Change the eye icon
    eyeIcon.src = isPassword 
        ? '/assets/images/icons/registration-icons/eye-closed.svg' 
        : '/assets/images/icons/registration-icons/eye-opened.svg';
}

document.getElementById('toggle_button')?.addEventListener('click', togglePassword);

// now the form just redirects to the balance page - there is no registration or authorization logic
const redirectToBalance = (event) => {
    event.preventDefault();
    return window.location.href = '/html/balance.html';
};

document.getElementById('registrationForm')?.addEventListener('submit', redirectToBalance);
document.getElementById('authorizationForm')?.addEventListener('submit', redirectToBalance);
const openFilters = (event) => {
    event.preventDefault();
    document.getElementById('filterOverlay').classList.remove('hidden');
    document.getElementById('filters').classList.add('active');
    filters.style.display = 'flex';
} 

const closeFilters = (event) => {
    event.preventDefault();
    document.getElementById('filterOverlay').classList.add('hidden');
    document.getElementById('filters').classList.remove('active');
};

const openFiltersButton = document.getElementById('openFiltersButton');
const closeFiltersButton = document.getElementById('closeFiltersButton');
const overlayFilter = document.getElementById('filterOverlay')

openFiltersButton?.addEventListener('click', openFilters);
closeFiltersButton?.addEventListener('click', closeFilters);
overlayFilter?.addEventListener('click', closeFilters)

const openModal = (event) => {
    event.preventDefault();
    document.getElementById('createRequestModal').style.display = 'flex';
} 

const closeModal = (event) => {
    event.preventDefault();
    document.getElementById('createRequestModal').style.display = 'none';
};

const openModalButton = document.getElementById('openModalButton');
const closeModalButton = document.getElementById('closeModalButton');

openModalButton?.addEventListener('click', openModal);
closeModalButton?.addEventListener('click', closeModal);

const openDropdownMenu = (list) => {
    // close all dropdowns
    document.querySelectorAll('.dropdownList').forEach(dropdown => {
        dropdown.classList.add('hidden');
    });

    const dropdownMenu = list.querySelector('.dropdownList');
    if (!dropdownMenu) return;

    dropdownMenu.classList.toggle('hidden');

    const handleDropdownItemClick = function(event) {
        event.stopPropagation();

        const selectedText = this.querySelector('span')?.textContent || this.textContent.trim();
        const parentContainer = list.closest('.relative');

        // update state
        const mainText = parentContainer.querySelector('.flex.items-center.gap-1 span, .flex.items-center.gap-2 span');
        const mainImg = parentContainer.querySelector('.flex.items-center.gap-1 img, .flex.items-center.gap-2 img');

        if (mainText) mainText.textContent = selectedText;
        
        const selectedImg = this.querySelector('img');
        if (selectedImg && mainImg) {
            mainImg.src = selectedImg.src;
            mainImg.alt = selectedImg.alt;
        }

        // close the dropdown
        dropdownMenu.classList.add('hidden');

        // inside modal
        const modal = document.getElementById('createRequestModal');
        if (modal && modal.style.display === 'flex') {
            const QR = modal.querySelector('.QR');
            const hint = modal.querySelector('.hint');
            
            if (QR) {
                QR.querySelector('h2').textContent = selectedText + ':';
                QR.style.display = 'flex';
                if (hint) hint.style.display = 'none';
            }
        }
    };

    dropdownMenu.querySelectorAll('div').forEach(item => {
        item.removeEventListener('click', handleDropdownItemClick);
        item.addEventListener('click', handleDropdownItemClick);
    });
};
const userProfile = document.querySelector('.user-profile');
const userProfileList = userProfile.querySelector('.user-profile__list');

const toggleProfile = () => {
    userProfileList.classList.toggle('opened');
};

userProfile?.addEventListener('click', toggleProfile);
const alertInformation = document.querySelectorAll('.info');

alertInformation?.forEach(alert => {
    alert.addEventListener('click', (event) => {
        const bodyAlert = event.currentTarget.querySelector('.body-info');
        const sectionArrow = event.currentTarget.querySelector('.info-toggle-button');

        if (!bodyAlert || !sectionArrow) return;

        // Получаем текущую максимальную высоту
        const currentMaxHeight = window.getComputedStyle(bodyAlert).maxHeight;

        // Если она сейчас равна 0, то увеличиваем, иначе - наоборот
        bodyAlert.style.maxHeight = currentMaxHeight === '0px' 
            ? `${bodyAlert.scrollHeight}px` 
            : '0px';

        // Переключаем класс стрелочки
        sectionArrow.classList.toggle('opened');
    })
})
const slider = document.getElementById('slider');
const prevBtn = document.getElementById('previousBtn');
const nextBtn = document.getElementById('nextBtn');
const slides = document.querySelectorAll('.slide');
const slideCount = slides.length;
let currentIndex = 0;

document.addEventListener('DOMContentLoaded', () => {
    const firstVisibleSlide = document.querySelector('.slide:first-of-type');
    if (firstVisibleSlide) {
        const img = firstVisibleSlide.querySelector('img');
        if (img) {
            img.loading = 'eager';
            img.fetchpriority = 'high';
        }
    }
});


const getSlideWidth = () => {
    return slides[0].offsetWidth + parseFloat(getComputedStyle(slides[0]).marginRight);
};

const getSlidesToShow = () => {
    if (window.innerWidth <= 767) {
        return 1;
    } else if (window.innerWidth <= 1023) {
        return 2;
    } else {
        return Math.floor(slider.offsetWidth / getSlideWidth());
    }
};

const updateButtonsState = () => {
    const maxIndex = slideCount - getSlidesToShow();

    // Disable the "back" button if we are on the first
    prevBtn.disabled = currentIndex === 0;
    // Disable the "forward" button if we are on the last available one
    nextBtn.disabled = currentIndex >= maxIndex;

    prevBtn.disabled ? prevBtn.classList.add('opacity-50', 'cursor-not-allowed') 
    : prevBtn.classList.remove('opacity-50', 'cursor-not-allowed');

    nextBtn.disabled ? nextBtn.classList.add('opacity-50', 'cursor-not-allowed')
        : nextBtn.classList.remove('opacity-50', 'cursor-not-allowed');
};

const updateSlider = () => {
    const slideWidth = getSlideWidth();
    slider.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
    updateButtonsState();
};

const goToPrevious = () => {
    if (currentIndex > 0) {
        currentIndex--;
        updateSlider();
    }
};

const goToNext = () => {
    const maxIndex = slideCount - getSlidesToShow();
    if (currentIndex < maxIndex) {
        currentIndex++;
        updateSlider();
    }
};

if (slider) {
    updateSlider();
    prevBtn?.addEventListener('click', goToPrevious);
    nextBtn?.addEventListener('click', goToNext);

    window.addEventListener('resize', () => {
        updateSlider();
    });
}