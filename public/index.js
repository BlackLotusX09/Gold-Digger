const form = document.querySelector('form');

const priceDisplay = document.getElementById('price-display');
const statusDot = document.getElementById('connection-status');
const eventSource = new EventSource('/api/pricefeed');
const dialog = document.querySelector('dialog');
const closeDialogBtn = dialog.querySelector('button');

let LatestPrice = null;

// 🟢 Live price feed
eventSource.onopen = () => {
  console.log("🔗 Connected to price feed");
  statusDot.textContent = 'Live Price 🟢';
};

eventSource.onmessage = (event) => {
  const data = JSON.parse(event.data);
  console.log("📦 Price update:", data.price);
  priceDisplay.textContent = `£${data.price} / Oz*`;
  LatestPrice = data.price;
};

eventSource.onerror = (err) => {
  console.error("⚠️ SSE error:", err);
  statusDot.textContent = 'Connection Lost 🔴';
};

console.log("✅ index.js loaded");

// 🟡 Form submission
form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const amount = document.getElementById('investment-amount').value;

  if (!LatestPrice) {
    alert('Price not yet loaded. Please wait for the live price.');
    return;
  }

  const formData = { amount, price: LatestPrice };
  console.log('💬 Sending:', formData);

  try {
    const res = await fetch('/api', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });

    const data = await res.json();
    console.log('📨 Server Response:', data);

    // ✅ Calculate ounces
    const ounces = (Number(amount) / Number(LatestPrice)).toFixed(3);

    // ✅ Update dialog content
    const summary = document.getElementById('investment-summary');
    summary.innerHTML = `
      You just bought <strong>${ounces}</strong> ounces (ozt) for <strong>£${amount}</strong>.<br>
      You will receive documentation shortly.
    `;

    // ✅ Show dialog
    dialog.showModal();

  } catch (err) {
    console.error('❌ Error submitting:', err);
    alert('Something went wrong while submitting. Please try again.');
  }
});

// 🔴 Close dialog
closeDialogBtn.addEventListener('click', () => {
  dialog.close();
});
