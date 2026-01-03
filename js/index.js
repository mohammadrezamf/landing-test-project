//menu change icon----------


const toggleMenuItem = document.querySelector('#berger-menu-toggle');
const menuItemIcon = document.querySelector('#berger-menu-icon');

toggleMenuItem.addEventListener('change', function () {
    if (toggleMenuItem.checked) {
        menuItemIcon.src = 'assets/icons/close-icon.svg';
    } else {
        menuItemIcon.src = 'assets/icons/berger-menu-icon.svg';
    }
})

// ---------change tab item --------------------
const tabItems = document.querySelectorAll('.tab-item');

tabItems.forEach(item => {
    item.addEventListener('click', function () {

        tabItems.forEach(tab => tab.classList.remove('active'));

        this.classList.add('active');
    });
});

//--------- change tab item content -------------
const mainIcon = document.getElementById('main-icon');
const mainTitle = document.getElementById('main-title');


const tabContent = {
    1: {
        title: "منو شماره یک",
        icon: "assets/icons/flower-icon.svg"
    },
    2: {
        title: "منوی شماری دوم",
        icon: "assets/icons/football-icon.svg"
    },
    3: {
        title: "منو شماره سوم",
        icon: "assets/icons/flag-icon.svg"
    },
    4: {
        title: "منو شماره چهارم",
        icon: "assets/icons/feather-icon.svg"
    }
};

tabItems.forEach(item => {
    item.addEventListener('click', function () {
        tabItems.forEach(tab => tab.classList.remove('active'));
        this.classList.add('active');

        const tabNumber = this.getAttribute('data-tab');

        mainTitle.textContent = tabContent[tabNumber].title;
        mainIcon.src = tabContent[tabNumber].icon;
        mainIcon.alt = tabContent[tabNumber].title;
    });
});

// -------------- pop up --------------------
const popupBox = document.querySelector('#popup-box');
const overlay = document.querySelector('#overlay');
const playerIcon = document.querySelector('#player-icon');
const closeVideoIcon = document.querySelector('#close-video-icon');


playerIcon.addEventListener('click', function (e) {
    e.stopPropagation();


    popupBox.style.visibility = 'visible';
    overlay.style.visibility = 'visible';
    overlay.style.opacity = '1';
});


document.addEventListener('click', () => {
    popupBox.style.visibility = 'hidden';
    overlay.style.visibility = 'hidden';
    overlay.style.opacity = '0';
});

closeVideoIcon.addEventListener('click', function (e) {
    popupBox.style.visibility = 'hidden';
    overlay.style.visibility = 'hidden';
    overlay.style.opacity = '0';
})

popupBox.addEventListener('click', e => e.stopPropagation());

//--------------------------- fom message------------------
const mainForm = document.querySelector('#main-form');
const successForm = document.querySelector('#success-form');
const unSuccessForm = document.querySelector('#un-success-form');
const registerBtn = document.querySelector('#register-button');
const cancelBtn = document.querySelector('#cancel-button');
const backFormCancelBtn = document.querySelector('.back-form-cancel-button');
const backFormSuccessBtn = document.querySelector('.back-form-success-button');


registerBtn.addEventListener('click', function (e) {
    successForm.style.display = 'flex';
    unSuccessForm.style.display = 'none';
    mainForm.style.display = 'none';
})

cancelBtn.addEventListener('click', function (e) {
    unSuccessForm.style.display = 'flex';
    mainForm.style.display = 'none';
    successForm.style.display = 'none';
})

backFormCancelBtn.addEventListener('click', function (e) {
    mainForm.style.display = 'flex';
    unSuccessForm.style.display = 'none';
    successForm.style.display = 'none';
})

backFormSuccessBtn.addEventListener('click', function (e) {
    mainForm.style.display = 'flex';
    unSuccessForm.style.display = 'none';
    successForm.style.display = 'none';
})