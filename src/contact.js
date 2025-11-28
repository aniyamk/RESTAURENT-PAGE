export function loadContact() {
    const content = document.getElementById('content');
    content.innerHTML = '';

    const contactDiv = document.createElement('div');
    contactDiv.classList.add('contact-page');

    contactDiv.innerHTML = `
        <h1>Contact Us</h1>

        <div class="contact-info">
            <div class="contact-item">
                <span class="icon">📍</span>
                <div>
                    <strong>Address:</strong>
                    <span>123 Italian Street, Gourmet District, City 12345</span>
                </div>
            </div>
            <div class="contact-item">
                <span class="icon">📞</span>
                <div>
                    <strong>Phone:</strong>
                    <span>(555) 123-4567</span>
                </div>
            </div>
            <div class="contact-item">
                <span class="icon">✉️</span>
                <div>
                    <strong>Email:</strong>
                    <span>info@bellavista.com</span>
                </div>
            </div>
        </div>

        <div class="hours">
            <h2>Opening Hours</h2>
            <p><strong>Monday - Thursday:</strong> 11:00 AM - 10:00 PM</p>
            <p><strong>Friday - Saturday:</strong> 11:00 AM - 11:00 PM</p>
            <p><strong>Sunday:</strong> 12:00 PM - 9:00 PM</p>
        </div>
    `;

    content.appendChild(contactDiv);
}
