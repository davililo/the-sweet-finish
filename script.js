const WHATSAPP_NUMBER = '254142913506';
const PROVIDERS = [
  { name: 'First Available Therapist', specialty: 'We’ll match you with a therapist for your preferred treatment.', photo: 'assets/provider-placeholder.svg' },
  { name: 'Sophia', specialty: 'Swedish & Deep Tissue Massage Therapist', photo: 'assets/providers/sophia.jpg' },
  { name: 'Amelia', specialty: 'Deep Tissue Massage Therapist', photo: 'assets/providers/amelia.jpg' },
  { name: 'Isla', specialty: 'Reflexology & Relaxation Therapist', photo: 'assets/providers/isla.jpg' },
  { name: 'Charlotte', specialty: 'Swedish Massage Therapist', photo: 'assets/providers/charlotte.jpg' },
  { name: 'Nora', specialty: 'Sports & Recovery Massage Therapist', photo: 'assets/providers/nora.jpg' },
  { name: 'Maya', specialty: 'Thai Massage & Assisted Stretching Therapist', photo: 'assets/providers/maya.jpg' },
  { name: 'Aria', specialty: 'Swedish Massage Therapist', photo: 'assets/providers/aria.jpg' },
  { name: 'Violet', specialty: 'Reflexology & Wellness Therapist', photo: 'assets/providers/violet.jpg' },
  { name: 'Elena', specialty: 'Deep Tissue & Sports Massage Therapist', photo: 'assets/providers/elena.jpg' }
];
const modal = document.querySelector('#bookingModal');
const providerStep = document.querySelector('#providerStep');
const bookingForm = document.querySelector('#bookingForm');
const providerGrid = document.querySelector('#providerGrid');
const continueBooking = document.querySelector('#continueBooking');
const selectedProvider = document.querySelector('#selectedProvider');
const selectedServiceDisplay = document.querySelector('#selectedServiceDisplay');
let provider = 'First Available Therapist';

const serviceSelect = bookingForm.querySelector('select[name="service"]');
if (![...serviceSelect.options].some((option) => option.value === 'Thai Massage')) {
  serviceSelect.add(new Option('Thai Massage', 'Thai Massage'));
}
if (![...serviceSelect.options].some((option) => option.value === 'Complete Reset Package - KES 10,000')) {
  serviceSelect.add(new Option('Complete Reset Package - KES 10,000', 'Complete Reset Package - KES 10,000'));
}

function whatsappUrl(message = '') {
  return `https://wa.me/${WHATSAPP_NUMBER}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
}
function openWhatsApp(message) { window.open(whatsappUrl(message), '_blank', 'noopener,noreferrer'); }
function syncSelectedService(serviceName = '') {
  if (!serviceSelect) return;

  if (serviceName) {
    serviceSelect.value = serviceName;
    serviceSelect.disabled = true;
    serviceSelect.setAttribute('aria-readonly', 'true');
    if (selectedServiceDisplay) {
      selectedServiceDisplay.hidden = false;
      selectedServiceDisplay.textContent = `Selected service: ${serviceName}`;
    }
    return;
  }

  serviceSelect.disabled = false;
  serviceSelect.removeAttribute('aria-readonly');
  if (selectedServiceDisplay) {
    selectedServiceDisplay.hidden = true;
    selectedServiceDisplay.textContent = '';
  }
}
function openBooking(serviceName = '') {
  syncSelectedService(serviceName);
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function closeBooking() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

document.querySelectorAll('[data-book]').forEach((button) => {
  const serviceName = button.dataset.service || '';
  button.addEventListener('click', () => openBooking(serviceName));
});
document.querySelectorAll('[data-close-modal]').forEach((button) => button.addEventListener('click', closeBooking));
document.querySelectorAll('[data-whatsapp]').forEach((button) => button.addEventListener('click', (event) => {
  event.preventDefault();
  openWhatsApp('Hello THE SWEET FINISH, I would like to ask about your treatments.');
}));
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeBooking(); });

toggleProviders();
function toggleProviders() {
  providerGrid.innerHTML = PROVIDERS.map((item) => `<button type="button" class="provider-card${item.name === 'First Available Therapist' ? ' selected' : ''}" data-provider="${item.name}"><img src="${item.photo}" alt=""><span class="provider-info"><span class="provider-name">${item.name}</span><small>${item.specialty}</small></span></button>`).join('');
  providerGrid.querySelectorAll('[data-provider]').forEach((button) => button.addEventListener('click', () => {
    provider = button.dataset.provider;
    providerGrid.querySelectorAll('.provider-card').forEach((card) => card.classList.toggle('selected', card === button));
  }));
}
continueBooking.addEventListener('click', () => {
  if (!provider) return;
  providerStep.hidden = true;
  bookingForm.hidden = false;
  selectedProvider.textContent = `Service provider: ${provider}`;
});
bookingForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const values = new FormData(bookingForm);
  const message = `Hello, I would like to make a booking.\n\nName: ${values.get('name')}\nPhone: ${values.get('phone')}\nEmail: ${values.get('email') || 'Not provided'}\nService: ${values.get('service')}\nService Provider: ${provider}\nDate: ${values.get('date')}\nTime: ${values.get('time')}\n\nPlease confirm my booking.`;
  openWhatsApp(message);
});

document.querySelector('.menu-toggle').addEventListener('click', (event) => {
  const nav = document.querySelector('.mobile-nav');
  const open = nav.classList.toggle('open');
  event.currentTarget.setAttribute('aria-expanded', String(open));
});
document.querySelectorAll('.mobile-nav a').forEach((link) => link.addEventListener('click', () => document.querySelector('.mobile-nav').classList.remove('open')));
