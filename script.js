// ...existing code...

// Data for sweets
const sweets = [
  { name: 'Ladoo', price: 400 },
  { name: 'Kaju Katli', price: 900 },
  { name: 'Rasgulla', price: 350 }
];

function order(item) {
  const phone = '917717427571'; // country code + number (no '+' or spaces)
  const msg = 'Hello, I want to order ' + item;
  const url = 'https://wa.me/' + phone + '?text=' + encodeURIComponent(msg);
  window.open(url, '_blank');
}

function renderSweets() {
  const grid = document.getElementById('sweets-grid');
  if (!grid) return; // guard in case element is missing
  grid.innerHTML = '';

  sweets.forEach(function (sweet) {
    const card = document.createElement('div');
    card.className = 'card';

    const title = document.createElement('h3');
    title.textContent = sweet.name;

    const price = document.createElement('p');
    price.className = 'price';
    price.textContent = '₹' + sweet.price + ' / kg';

    const btn = document.createElement('button');
    btn.textContent = 'Order Now';
    btn.addEventListener('click', function () {
      order(sweet.name);
    });

    card.appendChild(title);
    card.appendChild(price);
    card.appendChild(btn);

    grid.appendChild(card);
  });
}

renderSweets();

// ...existing code...