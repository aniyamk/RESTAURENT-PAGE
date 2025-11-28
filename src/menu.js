export function loadMenu() {
    const content = document.getElementById('content');
    content.innerHTML = '';

    const menuDiv = document.createElement('div');
    menuDiv.classList.add('menu-page');

    menuDiv.innerHTML = `
        <h1>Our Menu</h1>

        <div class="menu-section">
            <h2>Appetizers</h2>
            <ul class="menu-items">
                <li class="menu-item">
                    <div class="menu-item-info">
                        <h3>Bruschetta Classica</h3>
                        <p>Toasted bread topped with fresh tomatoes, basil, garlic, and olive oil</p>
                    </div>
                    <span class="menu-item-price">$8</span>
                </li>
                <li class="menu-item">
                    <div class="menu-item-info">
                        <h3>Caprese Salad</h3>
                        <p>Fresh mozzarella, tomatoes, and basil drizzled with balsamic glaze</p>
                    </div>
                    <span class="menu-item-price">$12</span>
                </li>
                <li class="menu-item">
                    <div class="menu-item-info">
                        <h3>Arancini</h3>
                        <p>Crispy fried rice balls filled with mozzarella and ragù sauce</p>
                    </div>
                    <span class="menu-item-price">$10</span>
                </li>
            </ul>
        </div>

        <div class="menu-section">
            <h2>Main Courses</h2>
            <ul class="menu-items">
                <li class="menu-item">
                    <div class="menu-item-info">
                        <h3>Spaghetti Carbonara</h3>
                        <p>Classic Roman pasta with eggs, pecorino cheese, and guanciale</p>
                    </div>
                    <span class="menu-item-price">$18</span>
                </li>
                <li class="menu-item">
                    <div class="menu-item-info">
                        <h3>Margherita Pizza</h3>
                        <p>Traditional Neapolitan pizza with tomato, mozzarella, and fresh basil</p>
                    </div>
                    <span class="menu-item-price">$16</span>
                </li>
                <li class="menu-item">
                    <div class="menu-item-info">
                        <h3>Osso Buco</h3>
                        <p>Braised veal shanks in white wine, vegetables, and broth</p>
                    </div>
                    <span class="menu-item-price">$28</span>
                </li>
                <li class="menu-item">
                    <div class="menu-item-info">
                        <h3>Risotto ai Funghi</h3>
                        <p>Creamy mushroom risotto with porcini and Parmigiano-Reggiano</p>
                    </div>
                    <span class="menu-item-price">$22</span>
                </li>
            </ul>
        </div>

        <div class="menu-section">
            <h2>Desserts</h2>
            <ul class="menu-items">
                <li class="menu-item">
                    <div class="menu-item-info">
                        <h3>Tiramisu</h3>
                        <p>Classic Italian dessert with coffee-soaked ladyfingers and mascarpone</p>
                    </div>
                    <span class="menu-item-price">$9</span>
                </li>
                <li class="menu-item">
                    <div class="menu-item-info">
                        <h3>Panna Cotta</h3>
                        <p>Silky vanilla custard topped with berry compote</p>
                    </div>
                    <span class="menu-item-price">$8</span>
                </li>
                <li class="menu-item">
                    <div class="menu-item-info">
                        <h3>Gelato</h3>
                        <p>Authentic Italian ice cream - ask about today's flavors</p>
                    </div>
                    <span class="menu-item-price">$7</span>
                </li>
            </ul>
        </div>
    `;

    content.appendChild(menuDiv);
}

