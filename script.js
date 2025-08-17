// script.js

document.addEventListener('DOMContentLoaded', () => {
    const searchForm = document.getElementById('search-form');
    const searchInput = document.getElementById('search-input');
    const menuGrid = document.getElementById('menu-grid');
    const orderModal = document.getElementById('order-modal');
    const orderTitle = document.getElementById('order-title');
    const orderDescription = document.getElementById('order-description');
    const confirmOrder = document.getElementById('confirm-order');
    const closeModal = document.getElementById('close-modal');

    // Function to display menu items
    function displayMenu(items) {
        menuGrid.innerHTML = '';
        items.forEach(item => {
            const card = document.createElement('div');
            card.classList.add('menu-card');
            card.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <div class="info">
                    <h3>${item.name}</h3>
                    <p>${item.description}</p>
                    <span class="price">$${item.price.toFixed(2)}</span>
                    <button data-id="${item.id}">Order Now</button>
                </div>
            `;
            menuGrid.appendChild(card);
        });

        // Add event listeners to order buttons
        document.querySelectorAll('.menu-card button').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const itemId = e.target.dataset.id;
                // Find the item by id (in real scenario, fetch from server)
                fetch(`/menu/${itemId}`)
                    .then(response => response.json())
                    .then(item => {
                        orderTitle.textContent = `Ordering ${item.name}`;
                        orderDescription.textContent = `Confirm your order for $${item.price.toFixed(2)}.`;
                        confirmOrder.dataset.id = item.id;
                        orderModal.classList.add('active');
                    });
            });
        });
    }

    // Initial load of full menu
    fetch('/menu')
        .then(response => response.json())
        .then(data => displayMenu(data));

    // Search form submit
    searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const query = searchInput.value.trim();
        fetch(`/search?query=${encodeURIComponent(query)}`)
            .then(response => response.json())
            .then(data => displayMenu(data));
    });

    // Close modal
    closeModal.addEventListener('click', (e) => {
        e.preventDefault();
        orderModal.classList.remove('active');
    });

    // Confirm order
    confirmOrder.addEventListener('click', () => {
        const itemId = confirmOrder.dataset.id;
        fetch('/order', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ itemId })
        })
        .then(response => response.json())
        .then(data => {
            alert(data.message); // Simulated order confirmation
            orderModal.classList.remove('active');
        });
    });
});