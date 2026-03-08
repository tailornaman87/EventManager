(function () {
  const citySelect = document.getElementById('cityFilter');
  const sortSelect = document.getElementById('sortSelect');
  const grid = document.getElementById('vendorGrid');
  const emptyState = document.getElementById('emptyState');

  const VENDORS = Array.isArray(window.vendors) ? window.vendors : [];

  function createVendorCard(vendor) {
    const primaryImage = (vendor.images && vendor.images[0]) || '';
    const ratingLabel = vendor.rating.toFixed(1);

    const card = document.createElement('article');
    card.className =
      'group relative card-surface rounded-2xl overflow-hidden border border-gold-soft/70 shadow-[0_18px_50px_rgba(0,0,0,0.6)] flex flex-col';

    card.innerHTML = `
      <div class="relative overflow-hidden">
        <div class="aspect-[4/3] w-full overflow-hidden bg-black/40">
          <img
            src="${primaryImage}"
            alt="${vendor.name}"
            class="h-full w-full object-cover transform transition-transform duration-[900ms] ease-out group-hover:scale-110"
          />
        </div>

        <div
          class="absolute top-3 right-3 rounded-full bg-black/70 px-3 py-1.5 flex items-center gap-1.5 text-xs font-medium text-gold border border-gold-soft/70 shadow-[0_8px_24px_rgba(0,0,0,0.7)]"
        >
          <span class="text-[11px]">★</span>
          <span>${ratingLabel}</span>
        </div>
      </div>

      <div class="flex-1 flex flex-col px-4 pt-4 pb-4 sm:px-4.5 sm:pt-4.5 sm:pb-4.5">
        <div class="flex items-center justify-between gap-2 mb-1.5">
          <h2 class="text-[1.02rem] sm:text-[1.08rem] font-semibold tracking-wide font-display">
            ${vendor.name}
          </h2>
          <span class="text-[0.68rem] sm:text-[0.72rem] uppercase tracking-[0.16em] text-gold">
            ${vendor.city}
          </span>
        </div>

        <p class="text-[0.78rem] sm:text-[0.82rem] uppercase tracking-[0.18em] text-[#fdf8ff]/60 mb-2">
          ${vendor.category}
        </p>

        <p class="text-xs sm:text-[0.78rem] text-[#fdf8ff]/75 mb-2.5 line-clamp-2">
          ${vendor.address}
        </p>

        <div class="mt-auto flex items-center justify-between pt-3 border-t border-white/5">
          <div class="text-[0.78rem] sm:text-[0.8rem] text-[#fdf8ff]/70">
            <span class="block text-[0.7rem] uppercase tracking-[0.2em] text-[#fdf8ff]/50 mb-0.5">
              Phone
            </span>
            <a
              href="tel:${vendor.phone.replace(/[^0-9+]/g, '')}"
              class="hover:text-gold transition-colors"
            >
              ${vendor.phone}
            </a>
          </div>
          <button
            type="button"
            class="inline-flex items-center gap-1 rounded-full border border-gold-soft/80 px-3 py-1.5 text-[0.7rem] sm:text-[0.75rem] tracking-[0.16em] uppercase text-gold bg-black/20 hover:bg-black/35 transition-colors"
          >
            View Profile
          </button>
        </div>
      </div>
    `;

    return card;
  }

  function renderVendors() {
    const city = citySelect ? citySelect.value : 'all';
    const sortBy = sortSelect ? sortSelect.value : 'rating';

    let filtered = VENDORS.slice();

    if (city && city !== 'all') {
      filtered = filtered.filter((v) => v.city === city);
    }

    if (sortBy === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'name') {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    grid.innerHTML = '';

    if (!filtered.length) {
      if (emptyState) emptyState.classList.remove('hidden');
      return;
    }

    if (emptyState) emptyState.classList.add('hidden');

    filtered.forEach((v) => {
      const cardEl = createVendorCard(v);
      grid.appendChild(cardEl);
    });
  }

  function bindFilters() {
    if (citySelect) {
      citySelect.addEventListener('change', renderVendors);
    }
    if (sortSelect) {
      sortSelect.addEventListener('change', renderVendors);
    }
  }

  function initCustomCursor() {
    const dot = document.getElementById('cursor-dot');
    const ring = document.getElementById('cursor-ring');

    if (!dot || !ring) return;

    const finePointer = window.matchMedia
      ? window.matchMedia('(pointer: fine)')
      : { matches: false };

    if (!finePointer.matches) {
      return;
    }

    document.body.classList.add('custom-cursor-enabled');

    let dotX = window.innerWidth / 2;
    let dotY = window.innerHeight / 2;
    let ringX = dotX;
    let ringY = dotY;

    dot.style.transform = `translate3d(${dotX}px, ${dotY}px, 0)`;
    ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;

    window.addEventListener('mousemove', (e) => {
      dotX = e.clientX;
      dotY = e.clientY;
      dot.style.transform = `translate3d(${dotX}px, ${dotY}px, 0)`;
    });

    window.addEventListener('mouseleave', () => {
      dot.style.opacity = '0';
      ring.style.opacity = '0';
    });

    window.addEventListener('mouseenter', () => {
      dot.style.opacity = '';
      ring.style.opacity = '';
    });

    function animate() {
      ringX += (dotX - ringX) * 0.16;
      ringY += (dotY - ringY) * 0.16;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      requestAnimationFrame(animate);
    }

    animate();
  }

  window.addEventListener('DOMContentLoaded', () => {
    bindFilters();
    renderVendors();
    initCustomCursor();
  });
})();

