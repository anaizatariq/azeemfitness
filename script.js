// ===== SHARED: NAVBAR TOGGLE =====
document.addEventListener('DOMContentLoaded', () => {

  // Mobile nav toggle
  const toggle = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  if (toggle && mobileMenu) {
    toggle.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
      const isOpen = mobileMenu.classList.contains('open');
      toggle.innerHTML = isOpen
        ? `<svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`
        : `<svg viewBox="0 0 24 24"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`;
    });
    // Close on link click
    mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      toggle.innerHTML = `<svg viewBox="0 0 24 24"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`;
    }));
  }

  // Set active nav link
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navbar-links a, .navbar-mobile a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === page || (page === 'index.html' && href === 'index.html') ||
        (page === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });

  // ===== HERO SLIDER =====
  const heroSlides = document.querySelectorAll('.hero-slide');
  const heroDots = document.querySelectorAll('.hero-dot');
  if (heroSlides.length > 0) {
    let current = 0;
    let timer;

    function goTo(i) {
      heroSlides[current].classList.remove('active');
      heroDots[current]?.classList.remove('active');
      current = (i + heroSlides.length) % heroSlides.length;
      heroSlides[current].classList.add('active');
      heroDots[current]?.classList.add('active');
    }

    function next() { goTo(current + 1); }
    function prev() { goTo(current - 1); }
    function startTimer() { timer = setInterval(next, 6000); }
    function resetTimer() { clearInterval(timer); startTimer(); }

    document.getElementById('heroPrev')?.addEventListener('click', () => { prev(); resetTimer(); });
    document.getElementById('heroNext')?.addEventListener('click', () => { next(); resetTimer(); });
    heroDots.forEach((dot, i) => dot.addEventListener('click', () => { goTo(i); resetTimer(); }));

    startTimer();
  }

  // ===== SCROLL REVEAL =====
  const ro = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); ro.unobserve(e.target); }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
  document.querySelectorAll('.reveal').forEach(el => ro.observe(el));

  // ===== SHOP PAGE LOGIC =====
  if (document.getElementById('shopProducts')) {
    initShop();
  }

  // ===== CONTACT FORM =====
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = contactForm.querySelector('.btn-submit');
      btn.textContent = 'MESSAGE SENT!';
      btn.style.background = '#16a34a';
      setTimeout(() => {
        btn.textContent = 'SEND MESSAGE';
        btn.style.background = '';
        contactForm.reset();
      }, 3000);
    });
  }

  // ===== YEAR =====
  document.querySelectorAll('.js-year').forEach(el => el.textContent = new Date().getFullYear());

}); // end DOMContentLoaded


// ===== SHOP PAGE =====
function initShop() {
  // Get initial category from URL
  const params = new URLSearchParams(location.search);
  let activeSlug = params.get('category') || 'all';

  const productsEl = document.getElementById('shopProducts');
  const pageTitle = document.getElementById('shopTitle');
  const pageSubtitle = document.getElementById('shopSubtitle');
  const breadcrumbEl = document.getElementById('shopBreadcrumb');
  const sidebarEl = document.getElementById('desktopSidebar');
  const drawerEl = document.getElementById('sidebarDrawer');
  const overlayEl = document.getElementById('sidebarOverlay');
  const mobileFilterBtn = document.getElementById('mobileFilterBtn');

  // Open/close mobile drawer
  mobileFilterBtn?.addEventListener('click', () => overlayEl.classList.add('open'));
  document.getElementById('sidebarClose')?.addEventListener('click', () => overlayEl.classList.remove('open'));
  overlayEl?.querySelector('.sidebar-backdrop')?.addEventListener('click', () => overlayEl.classList.remove('open'));

  function buildSidebarHtml(container, onSelect) {
    container.innerHTML = '';

    // All products btn
    const allBtn = document.createElement('button');
    allBtn.className = 'sidebar-all-btn' + (activeSlug === 'all' ? ' active' : '');
    allBtn.innerHTML = `ALL PRODUCTS <span class="count">(${allProducts.length})</span>`;
    allBtn.addEventListener('click', () => { onSelect('all'); });
    container.appendChild(allBtn);

    // Category tree
    const treeWrap = document.createElement('div');
    treeWrap.style.marginTop = '0.5rem';
    topLevelCategories.forEach(cat => {
      treeWrap.appendChild(buildTreeItem(cat, 0, onSelect));
    });
    container.appendChild(treeWrap);
  }

  function buildTreeItem(cat, depth, onSelect) {
    const wrapper = document.createElement('div');
    wrapper.className = 'cat-tree-item';

    const row = document.createElement('div');
    row.className = 'cat-tree-row';
    row.style.paddingLeft = (depth * 14) + 'px';

    const btn = document.createElement('button');
    btn.className = `cat-tree-btn depth-${depth}${activeSlug === cat.slug ? ' active' : ''}`;
    const count = getProductsByCategory(cat.slug).length;
    btn.innerHTML = `${cat.name} <span class="count">(${count})</span>`;
    btn.addEventListener('click', () => onSelect(cat.slug));
    row.appendChild(btn);

    const children = cat.children || [];
    let childrenEl = null;

    if (children.length > 0) {
      // Check if active slug is a descendant
      const isExpanded = activeSlug === cat.slug || getDescendantSlugs(cat.slug).includes(activeSlug);
      const toggleBtn = document.createElement('button');
      toggleBtn.className = 'cat-tree-toggle' + (isExpanded ? ' open' : '');
      toggleBtn.innerHTML = `<svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>`;
      row.appendChild(toggleBtn);

      childrenEl = document.createElement('div');
      childrenEl.className = 'cat-tree-children' + (isExpanded ? ' open' : '');
      children.forEach(childSlug => {
        const childCat = getCategoryBySlug(childSlug);
        if (childCat) childrenEl.appendChild(buildTreeItem(childCat, depth + 1, onSelect));
      });

      toggleBtn.addEventListener('click', () => {
        const open = childrenEl.classList.toggle('open');
        toggleBtn.classList.toggle('open', open);
      });

      wrapper.appendChild(row);
      wrapper.appendChild(childrenEl);
    } else {
      wrapper.appendChild(row);
    }

    return wrapper;
  }

  function buildBreadcrumb(slug) {
    if (slug === 'all') return [];
    const trail = [];
    let current = getCategoryBySlug(slug);
    while (current) {
      trail.unshift(current);
      current = current.parent ? getCategoryBySlug(current.parent) : null;
    }
    return trail;
  }

  function productCardHtml(p, idx) {
    return `
      <div class="product-card" onclick="openProductModal(${idx})">
        <div class="product-card-img">
          <img src="${p.image}" alt="${p.name}" loading="lazy">
          <div class="product-card-img-overlay"></div>
          <button class="product-view-btn" onclick="event.stopPropagation();openProductModal(${idx})">QUICK VIEW</button>
        </div>
        <div class="product-card-body">
          <h3>${p.name}</h3>
          <p class="product-price">${p.price}</p>
          <button class="btn-whatsapp" onclick="event.stopPropagation();window.open('https://wa.me/923001234567','_blank')">WHATSAPP US</button>
        </div>
      </div>`;
  }

  function renderShop(slug) {
    activeSlug = slug;

    // Update URL
    const newUrl = slug === 'all' ? location.pathname : `${location.pathname}?category=${slug}`;
    history.pushState({}, '', newUrl);

    // Update title
    const cat = getCategoryBySlug(slug);
    const products = getProductsByCategory(slug);
    if (pageTitle) pageTitle.textContent = slug === 'all' ? 'SHOP' : (cat?.name || 'SHOP');
    if (pageSubtitle) pageSubtitle.textContent = slug === 'all'
      ? 'Browse our complete range of imported fitness equipment'
      : `${products.length} product${products.length !== 1 ? 's' : ''} found`;

    // Breadcrumb
    if (breadcrumbEl) {
      const trail = buildBreadcrumb(slug);
      if (trail.length === 0) {
        breadcrumbEl.closest('.breadcrumb-bar')?.style.setProperty('display', 'none');
      } else {
        breadcrumbEl.closest('.breadcrumb-bar')?.style.removeProperty('display');
        breadcrumbEl.innerHTML = `
          <button onclick="window._shopSelect('all')">All Products</button>
          ${trail.map(bc => `
            <svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>
            <button onclick="window._shopSelect('${bc.slug}')" class="${bc.slug === slug ? 'active' : ''}">${bc.name}</button>
          `).join('')}`;
      }
    }

    // Products
    if (productsEl) {
      if (products.length === 0) {
        productsEl.innerHTML = `<div class="no-products"><p>No products found in this category.</p><a href="#" onclick="window._shopSelect('all')">VIEW ALL PRODUCTS</a></div>`;
      } else {
        productsEl.innerHTML = products.map((product, i) => productCardHtml(product, i)).join('');
      }
    }

    // Rebuild sidebars
    const desktopSidebarContent = document.getElementById('desktopSidebarContent');
    const drawerContent = document.getElementById('drawerContent');
    if (desktopSidebarContent) buildSidebarHtml(desktopSidebarContent, renderShop);
    if (drawerContent) buildSidebarHtml(drawerContent, (slug) => { renderShop(slug); overlayEl.classList.remove('open'); });

    // Expose for modal
    window._setModalProducts(products);

    // Scroll to top of products
    productsEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // Global handler for breadcrumb onclick
  window._shopSelect = renderShop;

  // Initial render
  renderShop(activeSlug);
}

// ===== PRODUCT PREVIEW MODAL =====
let _currentProducts = [];

// Called from shop page to set current filtered products
window._setModalProducts = function(products) {
  _currentProducts = products;
};

window.openProductModal = function(idx) {
  const p = _currentProducts[idx];
  if (!p) return;

  // Format categories nicely
  const cats = (p.categories || [])
    .filter(c => !['exercise-fitness','cardio','strength','accessories'].includes(c))
    .slice(0, 4)
    .map(c => c.replace(/-/g, ' '))
    .map(c => `<span class="pm-cat-tag">${c}</span>`)
    .join('');

  // Detect badge label
  const isCommercial = p.categories.some(c => c.includes('commercial'));
  const badgeText = isCommercial ? 'COMMERCIAL USE' : 'HOME USE';

  document.getElementById('pmImage').src = p.image;
  document.getElementById('pmImage').alt = p.name;
  document.getElementById('pmBadge').textContent = badgeText;
  document.getElementById('pmTitle').textContent = p.name;
  document.getElementById('pmPrice').textContent = p.price;
  document.getElementById('pmCats').innerHTML = cats;
  document.getElementById('pmWaBtn').href = 'https://wa.me/923001234567';
  document.getElementById('pmSiteBtn').href = p.link;

  const modal = new bootstrap.Modal(document.getElementById('productModal'));
  modal.show();
};
