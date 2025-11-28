export function loadHome() {
    const content = document.getElementById('content');
    content.innerHTML = '';

    const homeDiv = document.createElement('div');
    homeDiv.classList.add('home-page');

    homeDiv.innerHTML = `
        <div class="hero">
            <h1>Welcome to Bella Vista</h1>
            <p class="tagline">Experience Authentic Italian Cuisine</p>
        </div>
        
        <p class="description">
            Nestled in the heart of the city, Bella Vista brings the authentic flavors of Italy 
            to your table. Our chefs use only the finest ingredients, sourced locally and imported 
            from Italy, to create dishes that transport you straight to the Mediterranean. Whether 
            you're joining us for a romantic dinner, family celebration, or business lunch, 
            we promise an unforgettable dining experience.
        </p>

        <div class="features">
            <div class="feature">
                <h3>🍝 Authentic Recipes</h3>
                <p>Traditional Italian recipes passed down through generations, prepared with love and expertise.</p>
            </div>
            <div class="feature">
                <h3>🌿 Fresh Ingredients</h3>
                <p>We source the freshest local produce and authentic Italian imports for exceptional quality.</p>
            </div>
            <div class="feature">
                <h3>🍷 Fine Wines</h3>
                <p>Carefully curated wine selection from renowned Italian vineyards to complement your meal.</p>
            </div>
        </div>
    `;

    content.appendChild(homeDiv);
}
