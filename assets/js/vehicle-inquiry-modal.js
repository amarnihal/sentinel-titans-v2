// Shared "Submit an Inquiry" popup for individual vehicle pages
(function () {
  document.addEventListener('DOMContentLoaded', function () {
    const inquiryButtons = document.querySelectorAll('.vehicle-inquiry-btn');
    if (!inquiryButtons.length) return;

    let modal;
    let form;

    function buildModal() {
      if (modal) return modal;

      const vehicleTitleEl = document.getElementById('vehicle-title');
      const vehicleName = vehicleTitleEl ? vehicleTitleEl.textContent.trim() : 'this vehicle';

      modal = document.createElement('div');
      modal.id = 'vehicle-inquiry-modal';
      modal.className = 'fixed inset-0 z-[999] hidden items-center justify-center bg-black/70';

      modal.innerHTML = `
        <div class="w-full max-w-lg bg-primary-bg border border-white/10 p-6 md:p-8 relative">
          <button type="button" id="vehicle-inquiry-modal-close" class="absolute top-3 right-3 text-body-text hover:text-white transition-colors">
            ✕
          </button>
          <h2 class="font-blacker text-2xl text-white mb-2">Get in Touch</h2>
          <p class="font-inter text-sm text-body-text mb-6">
            Submit an inquiry about <span class="text-white font-medium">${vehicleName}</span> and our team will contact you shortly.
          </p>
          <form id="vehicle-inquiry-form" class="space-y-4">
            <div>
              <label class="block text-xs font-inter text-body-text mb-1">Name</label>
              <input type="text" id="vehicle-inquiry-name" required
                class="w-full px-3 py-2 bg-white/5 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-white/60 text-sm"
                placeholder="Your Name" />
            </div>
            <div>
              <label class="block text-xs font-inter text-body-text mb-1">Email</label>
              <input type="email" id="vehicle-inquiry-email" required
                class="w-full px-3 py-2 bg-white/5 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-white/60 text-sm"
                placeholder="Your Email" />
            </div>
            <div>
              <label class="block text-xs font-inter text-body-text mb-1">Phone</label>
              <input type="tel" id="vehicle-inquiry-phone"
                class="w-full px-3 py-2 bg-white/5 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-white/60 text-sm"
                placeholder="Phone Number" />
            </div>
            <div>
              <label class="block text-xs font-inter text-body-text mb-1">Message</label>
              <textarea id="vehicle-inquiry-message" rows="3"
                class="w-full px-3 py-2 bg-white/5 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-white/60 text-sm resize-none"
                placeholder="Tell us more about your requirements"></textarea>
            </div>
            <div class="flex justify-end gap-4 pt-4">
              <button type="button" id="vehicle-inquiry-cancel"
                class="px-4 py-2 border border-white/40 text-sm font-inter text-body-text hover:text-white hover:border-white transition-colors">
                Cancel
              </button>
              <button type="submit"
                class="px-5 py-2 bg-white text-primary-bg text-sm font-inter font-medium hover:bg-gray-200 transition-colors">
                Send Inquiry
              </button>
            </div>
            <p id="vehicle-inquiry-confirm" class="text-xs text-body-text mt-3 hidden">
              Thank you. Your inquiry has been noted.
            </p>
          </form>
        </div>
      `;

      document.body.appendChild(modal);
      form = modal.querySelector('#vehicle-inquiry-form');

      const closeBtn = modal.querySelector('#vehicle-inquiry-modal-close');
      const cancelBtn = modal.querySelector('#vehicle-inquiry-cancel');
      const confirmMsg = modal.querySelector('#vehicle-inquiry-confirm');

      function closeModal() {
        modal.classList.add('hidden');
        document.body.style.overflow = '';
      }

      function openModal() {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        document.body.style.overflow = 'hidden';
        if (confirmMsg) confirmMsg.classList.add('hidden');
        const nameInput = modal.querySelector('#vehicle-inquiry-name');
        if (nameInput) nameInput.focus();
      }

      // Expose open/close via dataset on modal element
      modal._openModal = openModal;
      modal._closeModal = closeModal;

      if (closeBtn) {
        closeBtn.addEventListener('click', (e) => {
          e.preventDefault();
          closeModal();
        });
      }
      if (cancelBtn) {
        cancelBtn.addEventListener('click', (e) => {
          e.preventDefault();
          closeModal();
        });
      }

      // Click outside dialog to close
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          closeModal();
        }
      });

      // Close on Escape
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
          closeModal();
        }
      });

      if (form) {
        form.addEventListener('submit', (e) => {
          e.preventDefault();
          const email = (modal.querySelector('#vehicle-inquiry-email') || {}).value || '';
          if (!email.trim()) {
            const emailInput = modal.querySelector('#vehicle-inquiry-email');
            if (emailInput) emailInput.focus();
            return;
          }
          if (confirmMsg) confirmMsg.classList.remove('hidden');
          setTimeout(() => {
            closeModal();
            form.reset();
          }, 1200);
        });
      }

      return modal;
    }

    inquiryButtons.forEach((btn) => {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        const m = buildModal();
        if (m && m._openModal) m._openModal();
      });
    });
  });
})();


