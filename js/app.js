(() => {
  'use strict';

  const products = [
    {
      id: 'tee-void-black',
      name: 'Tee Void / Black',
      category: 'vestuario',
      categoryLabel: 'Vestuário',
      price: 189,
      tag: 'Drop 01',
      art: 'tee',
      artClass: 'product-art--tee-dark',
      background: '#c9c9c4',
      sizes: ['P', 'M', 'G', 'GG'],
      description: 'Camiseta oversized em malha encorpada, gola de 3 cm e assinatura NOXA em baixo contraste. Estrutura ampla, toque seco e acabamento limpo.'
    },
    {
      id: 'tee-signal-offwhite',
      name: 'Tee Signal / Mineral',
      category: 'vestuario',
      categoryLabel: 'Vestuário',
      price: 189,
      tag: 'Novo',
      art: 'tee',
      artClass: 'product-art--tee',
      background: '#242424',
      sizes: ['P', 'M', 'G', 'GG'],
      description: 'Camiseta oversized em branco mineral com construção pesada e marca central precisa. Uma peça essencial criada para sobreposição.'
    },
    {
      id: 'cap-axis',
      name: 'Cap Axis / Graphite',
      category: 'acessorios',
      categoryLabel: 'Acessórios',
      price: 149,
      tag: 'Limitado',
      art: 'cap',
      artClass: 'product-art--cap',
      background: '#151515',
      sizes: ['Único'],
      description: 'Boné de seis painéis em sarja grafite, aba curva e monograma N bordado. Ajuste posterior metálico e interior monocromático.'
    },
    {
      id: 'eau-noir-01',
      name: 'Eau Noir Nº 01 / 30ml',
      category: 'fragrancias',
      categoryLabel: 'Fragrâncias',
      price: 219,
      tag: 'Exclusivo',
      art: 'fragrance',
      artClass: 'product-art--fragrance',
      background: '#d2d2cc',
      sizes: ['30 ml'],
      description: 'Uma fragrância amadeirada e mineral. Saída fria, coração de incenso e fundo seco. Intensa sem ocupar todo o ambiente.'
    }
  ];

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const money = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

  const refs = {
    header: $('#siteHeader'), menuToggle: $('#menuToggle'), mobileMenu: $('#mobileMenu'),
    backdrop: $('#backdrop'), cartDrawer: $('#cartDrawer'), cartOpen: $('#cartOpen'),
    cartClose: $('#cartClose'), footerCart: $('#footerCart'), cartCount: $('#cartCount'),
    cartTitleCount: $('#cartTitleCount'), cartItems: $('#cartItems'), cartSubtotal: $('#cartSubtotal'),
    cartFooter: $('#cartFooter'), productGrid: $('#productGrid'), productModal: $('#productModal'),
    productClose: $('#productClose'), modalVisual: $('#modalVisual'), modalCategory: $('#modalCategory'),
    modalProductName: $('#modalProductName'), modalPrice: $('#modalPrice'), modalDescription: $('#modalDescription'),
    sizePicker: $('#sizePicker'), modalAdd: $('#modalAdd'), checkoutOpen: $('#checkoutOpen'),
    checkout: $('#checkout'), checkoutClose: $('#checkoutClose'), checkoutForm: $('#checkoutForm'),
    checkoutBack: $('#checkoutBack'), checkoutNext: $('#checkoutNext'), checkoutItems: $('#checkoutItems'),
    checkoutTotal: $('#checkoutTotal'), toast: $('#toast')
  };

  let activeProduct = null;
  let selectedSize = null;
  let checkoutStep = 1;
  let toastTimer;
  let previousScroll = 0;

  const loadCart = () => {
    try {
      const parsed = JSON.parse(localStorage.getItem('noxa-cart') || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch { return []; }
  };

  let cart = loadCart();
  const saveCart = () => {
    try { localStorage.setItem('noxa-cart', JSON.stringify(cart)); } catch { /* private mode */ }
  };

  const art = (product) => `<svg class="product-card__art ${product.artClass}" aria-hidden="true" viewBox="0 0 ${product.art === 'fragrance' ? '200 300' : product.art === 'cap' ? '300 250' : '300 360'}"><use href="#art-${product.art}"></use></svg>`;

  const productCard = (product) => `
    <article class="product-card reveal" data-category="${product.category}">
      <div class="product-card__visual" style="--card-bg:${product.background}" data-product-open="${product.id}" tabindex="0" role="button" aria-label="Ver ${product.name}">
        ${art(product)}<span class="product-card__tag">${product.tag}</span>
        <button class="product-card__quick" type="button" data-product-open="${product.id}">Ver detalhes</button>
      </div>
      <div class="product-card__info"><h3 class="product-card__name">${product.name}</h3><span class="product-card__price">${money.format(product.price)}</span><span class="product-card__category">${product.categoryLabel}</span></div>
    </article>`;

  const renderProducts = () => {
    refs.productGrid.innerHTML = products.map(productCard).join('');
    observeReveals();
  };

  const openLayer = (element) => {
    element.classList.add('is-open');
    element.setAttribute('aria-hidden', 'false');
    refs.backdrop.classList.add('is-visible');
    document.body.classList.add('no-scroll');
  };

  const closeLayers = () => {
    [refs.cartDrawer, refs.productModal].forEach((el) => {
      el.classList.remove('is-open');
      el.setAttribute('aria-hidden', 'true');
    });
    refs.backdrop.classList.remove('is-visible');
    if (!refs.checkout.classList.contains('is-open') && !refs.mobileMenu.classList.contains('is-open')) {
      document.body.classList.remove('no-scroll');
    }
  };

  const openProduct = (id) => {
    activeProduct = products.find((product) => product.id === id);
    if (!activeProduct) return;
    selectedSize = activeProduct.sizes[0];
    refs.modalVisual.innerHTML = art(activeProduct);
    refs.modalCategory.textContent = `${activeProduct.categoryLabel} / ${activeProduct.tag}`;
    refs.modalProductName.textContent = activeProduct.name;
    refs.modalPrice.textContent = money.format(activeProduct.price);
    refs.modalDescription.textContent = activeProduct.description;
    refs.sizePicker.innerHTML = `<span class="size-picker__label">Selecione a opção</span>${activeProduct.sizes.map((size, i) => `<button type="button" class="${i === 0 ? 'is-selected' : ''}" data-size="${size}" aria-pressed="${i === 0}">${size}</button>`).join('')}`;
    openLayer(refs.productModal);
    setTimeout(() => refs.productClose.focus(), 250);
  };

  const cartQuantity = () => cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = () => cart.reduce((sum, item) => {
    const product = products.find((candidate) => candidate.id === item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  const addToCart = (product, size) => {
    const item = cart.find((entry) => entry.id === product.id && entry.size === size);
    if (item) item.quantity += 1;
    else cart.push({ id: product.id, size, quantity: 1 });
    saveCart();
    renderCart();
    closeLayers();
    openLayer(refs.cartDrawer);
    showToast(`${product.name} adicionado ao carrinho.`);
  };

  const compactItem = (item, includeControls = true) => {
    const product = products.find((candidate) => candidate.id === item.id);
    if (!product) return '';
    return `<article class="cart-item">
      <div class="cart-item__image">${art(product)}</div>
      <div><h3 class="cart-item__name">${product.name}</h3><p class="cart-item__meta">${item.size}</p>
      ${includeControls ? `<div class="qty"><button type="button" data-cart-action="decrease" data-id="${item.id}" data-size="${item.size}" aria-label="Diminuir quantidade">−</button><span>${item.quantity}</span><button type="button" data-cart-action="increase" data-id="${item.id}" data-size="${item.size}" aria-label="Aumentar quantidade">+</button></div><button class="cart-item__remove" type="button" data-cart-action="remove" data-id="${item.id}" data-size="${item.size}">Remover</button>` : `<p class="cart-item__meta">Quantidade: ${item.quantity}</p>`}</div>
      <span class="cart-item__price">${money.format(product.price * item.quantity)}</span>
    </article>`;
  };

  const renderCart = () => {
    cart = cart.filter((item) => products.some((product) => product.id === item.id) && item.quantity > 0);
    const quantity = cartQuantity();
    refs.cartCount.textContent = quantity;
    refs.cartTitleCount.textContent = quantity;
    refs.cartSubtotal.textContent = money.format(cartTotal());
    refs.checkoutOpen.disabled = !cart.length;
    refs.cartItems.innerHTML = cart.length
      ? cart.map((item) => compactItem(item)).join('')
      : `<div class="cart-empty"><svg aria-hidden="true"><use href="#icon-bag"></use></svg><strong>Seu carrinho está vazio.</strong><span>O essencial começa no Drop 01.</span></div>`;
  };

  const changeCart = (action, id, size) => {
    const index = cart.findIndex((item) => item.id === id && item.size === size);
    if (index < 0) return;
    if (action === 'increase') cart[index].quantity += 1;
    if (action === 'decrease') cart[index].quantity -= 1;
    if (action === 'remove' || cart[index].quantity <= 0) cart.splice(index, 1);
    saveCart();
    renderCart();
  };

  const toggleMenu = (force) => {
    const shouldOpen = typeof force === 'boolean' ? force : !refs.mobileMenu.classList.contains('is-open');
    refs.mobileMenu.classList.toggle('is-open', shouldOpen);
    refs.mobileMenu.setAttribute('aria-hidden', String(!shouldOpen));
    refs.menuToggle.setAttribute('aria-expanded', String(shouldOpen));
    refs.menuToggle.setAttribute('aria-label', shouldOpen ? 'Fechar menu' : 'Abrir menu');
    $('use', refs.menuToggle).setAttribute('href', shouldOpen ? '#icon-close' : '#icon-menu');
    document.body.classList.toggle('no-scroll', shouldOpen);
  };

  const showToast = (message) => {
    clearTimeout(toastTimer);
    refs.toast.textContent = message;
    refs.toast.classList.add('is-visible');
    toastTimer = setTimeout(() => refs.toast.classList.remove('is-visible'), 3200);
  };

  const filterProducts = (filter) => {
    $$('.filter').forEach((button) => button.classList.toggle('is-active', button.dataset.filter === filter));
    $$('.product-card').forEach((card) => {
      const visible = filter === 'all' || card.dataset.category === filter;
      card.hidden = !visible;
      if (visible) requestAnimationFrame(() => card.classList.add('is-visible'));
    });
  };

  const observeReveals = () => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) {
      $$('.reveal').forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: .12 });
    $$('.reveal:not(.is-visible)').forEach((el) => observer.observe(el));
  };

  const openCheckout = () => {
    if (!cart.length) return;
    closeLayers();
    checkoutStep = 1;
    updateCheckout();
    refs.checkout.classList.add('is-open');
    refs.checkout.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    setTimeout(() => $('#firstName').focus(), 500);
  };

  const closeCheckout = () => {
    refs.checkout.classList.remove('is-open');
    refs.checkout.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  };

  const updateCheckout = () => {
    $$('.checkout__step').forEach((step) => step.classList.toggle('is-active', Number(step.dataset.step) === checkoutStep));
    $$('.step-dot').forEach((dot, index) => {
      dot.classList.toggle('is-active', index + 1 === checkoutStep);
      dot.classList.toggle('is-done', index + 1 < checkoutStep);
    });
    refs.checkoutBack.hidden = checkoutStep === 1;
    $('span', refs.checkoutNext).textContent = checkoutStep === 3 ? 'Simular pedido' : 'Continuar';
    refs.checkoutItems.innerHTML = cart.map((item) => compactItem(item, false)).join('');
    refs.checkoutTotal.textContent = money.format(cartTotal());
  };

  const validateStep = () => {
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
  };

  const submitOrder = () => {
    // Produção: envie somente um identificador seguro de sessão ao backend.
    // O backend deve criar a preferência no gateway e devolver a URL/token do checkout.
    cart = [];
    saveCart();
    renderCart();
    refs.checkoutForm.reset();
    closeCheckout();
    showToast('Pedido demonstrativo concluído. Nenhum pagamento foi processado.');
  };

  document.addEventListener('click', (event) => {
    const productTrigger = event.target.closest('[data-product-open]');
    if (productTrigger) openProduct(productTrigger.dataset.productOpen);

    const size = event.target.closest('[data-size]');
    if (size) {
      selectedSize = size.dataset.size;
      $$('[data-size]', refs.sizePicker).forEach((button) => {
        const active = button === size;
        button.classList.toggle('is-selected', active);
        button.setAttribute('aria-pressed', String(active));
      });
    }

    const cartAction = event.target.closest('[data-cart-action]');
    if (cartAction) changeCart(cartAction.dataset.cartAction, cartAction.dataset.id, cartAction.dataset.size);

    const filter = event.target.closest('[data-filter]');
    if (filter) filterProducts(filter.dataset.filter);
  });

  document.addEventListener('keydown', (event) => {
    const trigger = event.target.closest('[data-product-open]');
    if (trigger && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); openProduct(trigger.dataset.productOpen); }
    if (event.key === 'Escape') { closeLayers(); closeCheckout(); toggleMenu(false); }
  });

  refs.menuToggle.addEventListener('click', () => toggleMenu());
  $$('a', refs.mobileMenu).forEach((link) => link.addEventListener('click', () => toggleMenu(false)));
  refs.cartOpen.addEventListener('click', () => openLayer(refs.cartDrawer));
  refs.footerCart.addEventListener('click', () => openLayer(refs.cartDrawer));
  refs.cartClose.addEventListener('click', closeLayers);
  refs.productClose.addEventListener('click', closeLayers);
  refs.backdrop.addEventListener('click', closeLayers);
  refs.modalAdd.addEventListener('click', () => activeProduct && addToCart(activeProduct, selectedSize));
  refs.checkoutOpen.addEventListener('click', openCheckout);
  refs.checkoutClose.addEventListener('click', closeCheckout);
  refs.checkoutBack.addEventListener('click', () => { checkoutStep = Math.max(1, checkoutStep - 1); updateCheckout(); });
  refs.checkoutNext.addEventListener('click', () => {
    if (!validateStep()) return;
    if (checkoutStep < 3) { checkoutStep += 1; updateCheckout(); }
    else submitOrder();
  });

  $('#newsletterForm').addEventListener('submit', (event) => {
    event.preventDefault();
    showToast('Você entrou na lista NOXA. Demonstração: nenhum dado foi enviado.');
    event.currentTarget.reset();
  });

  window.addEventListener('scroll', () => {
    const current = window.scrollY;
    refs.header.classList.toggle('is-scrolled', current > 16);
    refs.header.classList.toggle('is-hidden', current > previousScroll && current > 250 && !refs.mobileMenu.classList.contains('is-open'));
    previousScroll = current;
  }, { passive: true });

  const cursor = $('.custom-cursor');
  if (cursor) {
    window.addEventListener('pointermove', (event) => { cursor.style.left = `${event.clientX}px`; cursor.style.top = `${event.clientY}px`; });
    document.addEventListener('pointerover', (event) => cursor.classList.toggle('is-hovering', Boolean(event.target.closest('a, button, [role="button"]'))));
  }

  $('#phone').addEventListener('input', (event) => {
    const digits = event.target.value.replace(/\D/g, '').slice(0, 11);
    event.target.value = digits.replace(/^(\d{2})(\d)/, '($1) $2').replace(/(\d{5})(\d)/, '$1-$2');
  });
  $('#zip').addEventListener('input', (event) => {
    const digits = event.target.value.replace(/\D/g, '').slice(0, 8);
    event.target.value = digits.replace(/(\d{5})(\d)/, '$1-$2');
  });

  $('#year').textContent = new Date().getFullYear();
  renderProducts();
  renderCart();
})();
