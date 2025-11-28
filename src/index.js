import './style.css';
import { loadHome } from './home.js';
import { loadMenu } from './menu.js';
import { loadContact } from './contact.js';

function setActiveButton(activeBtn) {
    const allBtns = document.querySelectorAll('.tab-btn');
    allBtns.forEach(btn => btn.classList.remove('active'));
    activeBtn.classList.add('active');
}

document.addEventListener('DOMContentLoaded', () => {
    loadHome();

    const homeBtn = document.getElementById('home-btn');
    const menuBtn = document.getElementById('menu-btn');
    const contactBtn = document.getElementById('contact-btn');

    homeBtn.addEventListener('click', () => {
        loadHome();
        setActiveButton(homeBtn);
    });

    menuBtn.addEventListener('click', () => {
        loadMenu();
        setActiveButton(menuBtn);
    });

    contactBtn.addEventListener('click', () => {
        loadContact();
        setActiveButton(contactBtn);
    });
});

