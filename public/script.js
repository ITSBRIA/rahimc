// Handles "Select plan" / "Claim offer" button clicks:
// reads the plan's name and price from its card, then redirects
// to checkout.html with that info passed along in the URL.

document.addEventListener('DOMContentLoaded', () => {
  const selectButtons = document.querySelectorAll('[data-plan-select]');

  selectButtons.forEach((button) => {
    button.addEventListener('click', () => {
      // Find the enclosing plan card (or offer section) to read its details
      const card = button.closest('[data-plan]') || button.closest('.gift-offer');

      const planName = card?.dataset?.plan || 'FREE 30GB';
      const priceEl = card?.querySelector('.price');
      const planPrice = priceEl ? priceEl.textContent.trim() : 'USD 0.00';
      const durationEl = card?.querySelector('.duration');
      const planDuration = durationEl ? durationEl.textContent.trim() : '30 Days';

      const params = new URLSearchParams({
        plan: planName,
        price: planPrice,
        duration: planDuration
      });

      window.location.href = `checkout.html?${params.toString()}`;
    });
  });
});
