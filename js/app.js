(() => {
  'use strict';

  const products = [
    { id: 'tee-void-black', name: 'Tee Void / Black', category: 'vestuario', categoryLabel: 'Vestuário', price: 189, tag: 'Drop 01', art: 'tee', color: '#111111', background: '#c9c9c4', sizes: ['P', 'M', 'G', 'GG'], description: 'Camiseta oversized em malha encorpada, gola de 3 cm e assinatura NOXA em baixo contraste. Estrutura ampla, toque seco e acabamento limpo.' },
    { id: 'tee-signal-mineral', name: 'Tee Signal / Mineral', category: 'vestuario', categoryLabel: 'Vestuário', price: 189, tag: 'Novo', art: 'tee', color: '#e6e6df', background: '#242424', sizes: ['P', 'M', 'G', 'GG'], description: 'Camiseta oversized em branco mineral com construção pesada e marca central precisa. Uma peça essencial criada para sobreposição.' },
    { id: 'cap-axis', name: 'Cap Axis / Graphite', category: 'acessorios', categoryLabel: 'Acessórios', price: 149, tag: 'Limitado', art: 'cap', color: '#303030', background: '#b8b8b3', sizes: ['Único'], description: 'Boné de seis painéis em sarja grafite, aba curva e monograma N bordado. Ajuste posterior metálico e interior monocromático.' },
    { id: 'eau-noir-01', name: 'Eau Noir Nº 01 / 30ml', category: 'fragrancias', categoryLabel: 'Fragrâncias', price: 219, tag: 'Exclusivo', art: 'fragrance', color: '#d2d2cc', background: '#161616', sizes: ['30 ml'], description: 'Uma fragrância amadeirada e mineral. Saída fria, coração de incenso e fundo seco. Intensa sem ocupar todo o ambiente.' }
  ];

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const money = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

  const refs = {
    header: $('#siteHeader'), tabTransition: $('#tabTransition'), menuToggle: $('#menuToggle'), menuClose: $('#menuClose'), mobileMenu: $('#mobileMenu'),
    backdrop: $('#backdrop'), cartDrawer: $('#cartDrawer'), cartOpen: $('#cartOpen'), cartClose: $('#cartClose'), footerCart: $('#footerCart'),
    cartCount: $('#cartCount'), cartTitleCount: $('#cartTitleCount'), cartItems: $('#cartItems'), cartSubtotal: $('#cartSubtotal'), checkoutOpen: $('#checkoutOpen'),
    productGrid: $('#productGrid'), productModal: $('#productModal'), productClose: $('#productClose'), modalVisual: $('#modalVisual'), modalCategory: $('#modalCategory'),
    modalProductName: $('#modalProductName'), modalPrice: $('#modalPrice'), modalDescription: $('#modalDescription'), sizePicker: $('#sizePicker'), modalAdd: $('#modalAdd'),
    checkout: $('#checkout'), checkoutClose: $('#checkoutClose'), checkoutForm: $('#checkoutForm'), checkoutBack: $('#checkoutBack'), checkoutNext: $('#checkoutNext'),
    checkoutItems: $('#checkoutItems'), checkoutTotal: $('#checkoutTotal'), toast: $('#toast')
  };

  let activeTab = 'inicio';
  let transitioning = false;
  let queuedTab = null;
  let activeProduct = null;
  let selectedSize = null;
  let checkoutStep = 1;
  let toastTimer;
  let previousScroll = 0;
  let lastTrigger = null;

  const validTab = (name) => Boolean($(`[data-tab="${name}"]`));
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  function updateTabControls(name) {
    $$('.nav__tab[role="tab"]').forEach((tab) => {
      const selected = tab.dataset.tabTarget === name;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
    });
    $$('.mobile-menu__tab').forEach((tab) => tab.classList.toggle('is-current', tab.dataset.tabTarget === name));
  }

  function setInitialTab(name) {
    const target = validTab(name) ? name : 'inicio';
    $$('.tab-panel').forEach((panel) => {
      const selected = panel.dataset.tab === target;
      panel.hidden = !selected;
      panel.classList.toggle('is-active', selected);
    });
    activeTab = target;
    updateTabControls(target);
    document.title = `${target === 'inicio' ? 'NOXA' : target.toUpperCase() + ' — NOXA'} — Dark by design.`;
  }

  async function navigateTo(name, options = {}) {
    const { historyMode = 'push', moveFocus = true } = options;
    if (!validTab(name)) return;
    closeMenu();

    if (name === activeTab) {
      window.scrollTo({ top: 0, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
      return;
    }
    if (transitioning) {
      queuedTab = { name, options };
      return;
    }

    transitioning = true;
    const outgoing = $(`[data-tab="${activeTab}"]`);
    const incoming = $(`[data-tab="${name}"]`);
    const duration = reduceMotion.matches ? 0 : 820;

    if (historyMode === 'push') history.pushState({ tab: name }, '', `#${name}`);
    else if (historyMode === 'replace') history.replaceState({ tab: name }, '', `#${name}`);

    updateTabControls(name);
    refs.tabTransition.classList.remove('is-running');
    void refs.tabTransition.offsetWidth;
    refs.tabTransition.classList.add('is-running');
    outgoing.classList.add('is-leaving');

    await wait(duration ? 370 : 0);
    outgoing.hidden = true;
    outgoing.classList.remove('is-active', 'is-leaving');
    incoming.hidden = false;
    incoming.classList.add('is-active', 'is-entering');
    activeTab = name;
    window.scrollTo(0, 0);
    document.title = `${name === 'inicio' ? 'NOXA' : name.toUpperCase() + ' — NOXA'} — Dark by design.`;

    await wait(duration ? 470 : 0);
    incoming.classList.remove('is-entering');
    refs.tabTransition.classList.remove('is-running');
    transitioning = false;

    if (moveFocus) {
      incoming.tabIndex = -1;
      incoming.focus({ preventScroll: true });
    }

    if (queuedTab) {
      const next = queuedTab;
      queuedTab = null;
      navigateTo(next.name, next.options);
    }
  }

  function openMenu() {
    refs.mobileMenu.classList.add('is-open');
    refs.mobileMenu.setAttribute('aria-hidden', 'false');
    refs.menuToggle.setAttribute('aria-expanded', 'true');
    refs.menuToggle.setAttribute('aria-label', 'Fechar menu');
    $('use', refs.menuToggle).setAttribute('href', '#icon-close');
    document.body.classList.add('no-scroll');
    setTimeout(() => $('.mobile-menu__tab', refs.mobileMenu)?.focus(), reduceMotion.matches ? 0 : 350);
  }

  function closeMenu(restoreFocus = false) {
    const wasOpen = refs.mobileMenu.classList.contains('is-open');
    refs.mobileMenu.classList.remove('is-open');
    refs.mobileMenu.setAttribute('aria-hidden', 'true');
    refs.menuToggle.setAttribute('aria-expanded', 'false');
    refs.menuToggle.setAttribute('aria-label', 'Abrir menu');
    $('use', refs.menuToggle).setAttribute('href', '#icon-menu');
    if (!refs.checkout.classList.contains('is-open') && !refs.cartDrawer.classList.contains('is-open') && !refs.productModal.classList.contains('is-open')) document.body.classList.remove('no-scroll');
    if (restoreFocus && wasOpen) refs.menuToggle.focus();
  }

  function art(product) {
    const viewBox = product.art === 'fragrance' ? '0 0 200 300' : product.art === 'cap' ? '0 0 300 250' : '0 0 300 360';
    return `<svg class="product-art" aria-hidden="true" viewBox="${viewBox}" style="color:${product.color}"><use href="#art-${product.art}"></use></svg>`;
  }

  function productCard(product, index) {
    return `<article class="product-card" data-category="${product.category}" data-animate style="--i:${index}">
      <div class="product-card__visual" style="--card-bg:${product.background}" data-product-open="${product.id}" tabindex="0" role="button" aria-label="Ver ${product.name}">
        ${art(product)}<span class="product-card__tag">${product.tag}</span>
        <button class="product-card__quick" type="button" data-product-open="${product.id}">Ver detalhes</button>
      </div>
      <div class="product-card__info"><h3 class="product-card__name">${product.name}</h3><span class="product-card__price">${money.format(product.price)}</span><span class="product-card__category">${product.categoryLabel}</span></div>
    </article>`;
  }

  function renderProducts() {
    refs.productGrid.innerHTML = products.map(productCard).join('');
  }

  function openLayer(element, trigger = document.activeElement) {
    lastTrigger = trigger;
    closeMenu();
    element.classList.add('is-open');
    element.setAttribute('aria-hidden', 'false');
    refs.backdrop.classList.add('is-visible');
    document.body.classList.add('no-scroll');
  }

  function closeLayers(restoreFocus = true) {
    [refs.cartDrawer, refs.productModal].forEach((element) => {
      element.classList.remove('is-open');
      element.setAttribute('aria-hidden', 'true');
    });
    refs.backdrop.classList.remove('is-visible');
    if (!refs.checkout.classList.contains('is-open') && !refs.mobileMenu.classList.contains('is-open')) document.body.classList.remove('no-scroll');
    if (restoreFocus && lastTrigger instanceof HTMLElement) lastTrigger.focus();
  }

  function openProduct(id, trigger) {
    activeProduct = products.find((product) => product.id === id);
    if (!activeProduct) return;
    selectedSize = activeProduct.sizes[0];
    refs.modalVisual.innerHTML = art(activeProduct);
    refs.modalCategory.textContent = `${activeProduct.categoryLabel} / ${activeProduct.tag}`;
    refs.modalProductName.textContent = activeProduct.name;
    refs.modalPrice.textContent = money.format(activeProduct.price);
    refs.modalDescription.textContent = activeProduct.description;
    refs.sizePicker.innerHTML = `<span class="size-picker__label">Selecione a opção</span>${activeProduct.sizes.map((size, index) => `<button type="button" class="${index === 0 ? 'is-selected' : ''}" data-size="${size}" aria-pressed="${index === 0}">${size}</button>`).join('')}`;
    openLayer(refs.productModal, trigger);
    setTimeout(() => refs.productClose.focus(), reduceMotion.matches ? 0 : 250);
  }

  function loadCart() {
    try {
      const parsed = JSON.parse(localStorage.getItem('noxa-cart') || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch { return []; }
  }

  let cart = loadCart();
  function saveCart() { try { localStorage.setItem('noxa-cart', JSON.stringify(cart)); } catch { /* armazenamento indisponível */ } }
  const cartQuantity = () => cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = () => cart.reduce((sum, item) => { const product = products.find((candidate) => candidate.id === item.id); return sum + (product ? product.price * item.quantity : 0); }, 0);

  function addToCart(product, size) {
    const item = cart.find((entry) => entry.id === product.id && entry.size === size);
    if (item) item.quantity += 1;
    else cart.push({ id: product.id, size, quantity: 1 });
    saveCart();
    renderCart();
    const origin = lastTrigger;
    closeLayers(false);
    openLayer(refs.cartDrawer, origin);
    showToast(`${product.name} adicionado ao carrinho.`);
  }

  function compactItem(item, includeControls = true) {
    const product = products.find((candidate) => candidate.id === item.id);
    if (!product) return '';
    return `<article class="cart-item">
      <div class="cart-item__image">${art(product)}</div>
      <div><h3 class="cart-item__name">${product.name}</h3><p class="cart-item__meta">${item.size}</p>
      ${includeControls ? `<div class="qty"><button type="button" data-cart-action="decrease" data-id="${item.id}" data-size="${item.size}" aria-label="Diminuir quantidade">−</button><span>${item.quantity}</span><button type="button" data-cart-action="increase" data-id="${item.id}" data-size="${item.size}" aria-label="Aumentar quantidade">+</button></div><button class="cart-item__remove" type="button" data-cart-action="remove" data-id="${item.id}" data-size="${item.size}">Remover</button>` : `<p class="cart-item__meta">Quantidade: ${item.quantity}</p>`}</div>
      <span class="cart-item__price">${money.format(product.price * item.quantity)}</span>
    </article>`;
  }

  function renderCart() {
    cart = cart.filter((item) => products.some((product) => product.id === item.id) && item.quantity > 0);
    const quantity = cartQuantity();
    refs.cartCount.textContent = quantity;
    refs.cartTitleCount.textContent = quantity;
    refs.cartSubtotal.textContent = money.format(cartTotal());
    refs.checkoutOpen.disabled = !cart.length;
    refs.cartItems.innerHTML = cart.length ? cart.map((item) => compactItem(item)).join('') : '<div class="cart-empty"><strong>Seu carrinho está vazio.</strong><span>O essencial começa no Drop 01.</span></div>';
  }

  function changeCart(action, id, size) {
    const index = cart.findIndex((item) => item.id === id && item.size === size);
    if (index < 0) return;
    if (action === 'increase') cart[index].quantity += 1;
    if (action === 'decrease') cart[index].quantity -= 1;
    if (action === 'remove' || cart[index].quantity <= 0) cart.splice(index, 1);
    saveCart();
    renderCart();
  }

  function filterProducts(filter) {
    $$('.filter').forEach((button) => button.classList.toggle('is-active', button.dataset.filter === filter));
    $$('.product-card').forEach((card) => {
      const visible = filter === 'all' || card.dataset.category === filter;
      card.hidden = !visible;
      if (visible && !reduceMotion.matches) {
        card.animate([{ opacity: 0, transform: 'translateY(20px)' }, { opacity: 1, transform: 'none' }], { duration: 450, easing: 'cubic-bezier(.16,1,.3,1)' });
      }
    });
  }

  function showToast(message) {
    clearTimeout(toastTimer);
    refs.toast.textContent = message;
    refs.toast.classList.add('is-visible');
    toastTimer = setTimeout(() => refs.toast.classList.remove('is-visible'), 3200);
  }

  function openCheckout() {
    if (!cart.length) return;
    closeLayers(false);
    checkoutStep = 1;
    updateCheckout();
    refs.checkout.classList.add('is-open');
    refs.checkout.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    setTimeout(() => $('#firstName').focus(), reduceMotion.matches ? 0 : 500);
  }

  function closeCheckout() {
    refs.checkout.classList.remove('is-open');
    refs.checkout.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
    refs.cartOpen.focus();
  }

  function updateCheckout() {
    $$('.checkout__step').forEach((step) => step.classList.toggle('is-active', Number(step.dataset.step) === checkoutStep));
    $$('.step-dot').forEach((dot, index) => { dot.classList.toggle('is-active', index + 1 === checkoutStep); dot.classList.toggle('is-done', index + 1 < checkoutStep); });
    refs.checkoutBack.hidden = checkoutStep === 1;
    $('span', refs.checkoutNext).textContent = checkoutStep === 3 ? 'Simular pedido' : 'Continuar';
    refs.checkoutItems.innerHTML = cart.map((item) => compactItem(item, false)).join('');
    refs.checkoutTotal.textContent = money.format(cartTotal());
  }

  function validateStep() {
    const fields = $$(`[data-step="${checkoutStep}"] input[required], [data-step="${checkoutStep}"] select[required]`);
    let valid = true;
    fields.forEach((field) => {
      const error = field.parentElement.querySelector('.field__error');
      const fieldValid = field.checkValidity();
      field.setAttribute('aria-invalid', String(!fieldValid));
      if (error) error.textContent = fieldValid ? '' : field.type === 'email' ? 'Informe um e-mail válido.' : 'Este campo é obrigatório.';
      if (!fieldValid && valid) field.focus();
      valid = valid && fieldValid;
    });
    return valid;
  }

  function submitOrder() {
    // Produção: envie somente um identificador seguro de sessão ao backend.
    // O backend deve criar a preferência no gateway e devolver a URL/token do checkout.
    cart = [];
    saveCart();
    renderCart();
    refs.checkoutForm.reset();
    closeCheckout();
    showToast('Pedido demonstrativo concluído. Nenhum pagamento foi processado.');
  }

  document.addEventListener('click', (event) => {
    const tabTrigger = event.target.closest('[data-tab-target]');
    if (tabTrigger) navigateTo(tabTrigger.dataset.tabTarget);

    const productTrigger = event.target.closest('[data-product-open]');
    if (productTrigger) openProduct(productTrigger.dataset.productOpen, productTrigger);

    const size = event.target.closest('[data-size]');
    if (size) {
      selectedSize = size.dataset.size;
      $$('[data-size]', refs.sizePicker).forEach((button) => { const active = button === size; button.classList.toggle('is-selected', active); button.setAttribute('aria-pressed', String(active)); });
    }

    const cartAction = event.target.closest('[data-cart-action]');
    if (cartAction) changeCart(cartAction.dataset.cartAction, cartAction.dataset.id, cartAction.dataset.size);

    const filter = event.target.closest('[data-filter]');
    if (filter) filterProducts(filter.dataset.filter);
  });

  document.addEventListener('keydown', (event) => {
    const productTrigger = event.target.closest('[data-product-open]');
    if (productTrigger && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); openProduct(productTrigger.dataset.productOpen, productTrigger); }
    if (event.key === 'Escape') {
      if (refs.mobileMenu.classList.contains('is-open')) closeMenu(true);
      else if (refs.checkout.classList.contains('is-open')) closeCheckout();
      else closeLayers();
    }
  });

  $('.nav__tabs').addEventListener('keydown', (event) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const tabs = $$('.nav__tab[role="tab"]');
    const current = tabs.indexOf(document.activeElement);
    let next = current;
    if (event.key === 'ArrowRight') next = (current + 1) % tabs.length;
    if (event.key === 'ArrowLeft') next = (current - 1 + tabs.length) % tabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = tabs.length - 1;
    tabs[next].focus();
    navigateTo(tabs[next].dataset.tabTarget, { moveFocus: false });
  });

  refs.menuToggle.addEventListener('click', () => refs.mobileMenu.classList.contains('is-open') ? closeMenu(true) : openMenu());
  refs.menuClose.addEventListener('click', () => closeMenu(true));
  refs.cartOpen.addEventListener('click', (event) => openLayer(refs.cartDrawer, event.currentTarget));
  refs.footerCart.addEventListener('click', (event) => openLayer(refs.cartDrawer, event.currentTarget));
  refs.cartClose.addEventListener('click', () => closeLayers());
  refs.productClose.addEventListener('click', () => closeLayers());
  refs.backdrop.addEventListener('click', () => closeLayers());
  refs.modalAdd.addEventListener('click', () => activeProduct && addToCart(activeProduct, selectedSize));
  refs.checkoutOpen.addEventListener('click', openCheckout);
  refs.checkoutClose.addEventListener('click', closeCheckout);
  refs.checkoutBack.addEventListener('click', () => { checkoutStep = Math.max(1, checkoutStep - 1); updateCheckout(); });
  refs.checkoutNext.addEventListener('click', () => { if (!validateStep()) return; if (checkoutStep < 3) { checkoutStep += 1; updateCheckout(); } else submitOrder(); });

  $('#newsletterForm').addEventListener('submit', (event) => { event.preventDefault(); showToast('Você entrou na lista NOXA. Demonstração: nenhum dado foi enviado.'); event.currentTarget.reset(); });
  $('#phone').addEventListener('input', (event) => { const digits = event.target.value.replace(/\D/g, '').slice(0, 11); event.target.value = digits.replace(/^(\d{2})(\d)/, '($1) $2').replace(/(\d{5})(\d)/, '$1-$2'); });
  $('#zip').addEventListener('input', (event) => { const digits = event.target.value.replace(/\D/g, '').slice(0, 8); event.target.value = digits.replace(/(\d{5})(\d)/, '$1-$2'); });

  window.addEventListener('popstate', () => navigateTo(location.hash.slice(1) || 'inicio', { historyMode: 'none', moveFocus: false }));
  window.addEventListener('scroll', () => {
    const current = window.scrollY;
    refs.header.classList.toggle('is-scrolled', current > 16);
    refs.header.classList.toggle('is-hidden', current > previousScroll && current > 250 && !refs.mobileMenu.classList.contains('is-open'));
    previousScroll = current;
  }, { passive: true });

  $('#year').textContent = new Date().getFullYear();
  renderProducts();
  renderCart();
  const initial = location.hash.slice(1);
  setInitialTab(validTab(initial) ? initial : 'inicio');
  if (!initial || !validTab(initial)) history.replaceState({ tab: activeTab }, '', `#${activeTab}`);
})();
