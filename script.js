const WHATSAPP_NUMBER = '5527992325642';

const products = [
  {
    id: 1,
    brand: 'Koma',
    category: 'Camisetas',
    name: 'Camiseta Heavyweight Essential',
    price: 'R$ 139,90',
    desc: 'Algodão 100% penteado 240g com modelagem regular e gola reforçada.',
    img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=80',
    colors: [
      { name: 'Branco', hex: '#F4F4F2' },
      { name: 'Preto', hex: '#181818' },
      { name: 'Verde Militar', hex: '#4B5340' }
    ],
    sizes: ['P', 'M', 'G', 'GG']
  },
  {
    id: 2,
    brand: 'Vectr',
    category: 'Camisas',
    name: 'Camisa Linho Slim Manga Longa',
    price: 'R$ 269,90',
    desc: 'Mistura leve de linho e algodão respirável, ideal para ocasiões casuais ou alinhadas.',
    img: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=700&q=80',
    colors: [
      { name: 'Areia', hex: '#D8CDBF' },
      { name: 'Branco', hex: '#F8F8F6' },
      { name: 'Azul Marinho', hex: '#1D2939' }
    ],
    sizes: ['P', 'M', 'G', 'GG']
  },
  {
    id: 3,
    brand: 'Obscura',
    category: 'Jaquetas',
    name: 'Jaqueta Bomber Urban Matte',
    price: 'R$ 389,90',
    desc: 'Acabamento fosco corta-vento com forro interno leve e bolsos laterais com zíper.',
    img: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=700&q=80',
    colors: [
      { name: 'Preto', hex: '#151515' },
      { name: 'Grafite', hex: '#3E4144' }
    ],
    sizes: ['P', 'M', 'G', 'GG']
  },
  {
    id: 4,
    brand: 'Nórdica',
    category: 'Calças',
    name: 'Calça Chino Alfaiataria Stretch',
    price: 'R$ 249,90',
    desc: 'Tecido com elastano para máximo conforto e corte reto levemente afunilado.',
    img: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=700&q=80',
    colors: [
      { name: 'Cáqui', hex: '#B9A383' },
      { name: 'Preto', hex: '#191919' },
      { name: 'Cinza Chumbo', hex: '#4A4E52' }
    ],
    sizes: ['38', '40', '42', '44', '46']
  },
  {
    id: 5,
    brand: 'Koma',
    category: 'Bermudas',
    name: 'Bermuda Sarja Minimal',
    price: 'R$ 159,90',
    desc: 'Comprimento acima do joelho em sarja leve de toque macio.',
    img: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=700&q=80',
    colors: [
      { name: 'Bege Claro', hex: '#DDD4C6' },
      { name: 'Azul Marinho', hex: '#1E2A3A' },
      { name: 'Preto', hex: '#1A1A1A' }
    ],
    sizes: ['38', '40', '42', '44']
  },
  {
    id: 6,
    brand: 'Vectr',
    category: 'Camisetas',
    name: 'Camiseta Pima Piqué Premium',
    price: 'R$ 169,90',
    desc: 'Toque sedoso em algodão pima com caimento impecável no ombro e peitoral.',
    img: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=700&q=80',
    colors: [
      { name: 'Preto', hex: '#141414' },
      { name: 'Off-White', hex: '#EFEEEA' },
      { name: 'Vinho', hex: '#5A2229' }
    ],
    sizes: ['P', 'M', 'G', 'GG']
  },
  {
    id: 7,
    brand: 'Obscura',
    category: 'Calçados',
    name: 'Tênis Leather Low Minimal',
    price: 'R$ 349,90',
    desc: 'Couro legítimo liso com solado caixa costurado e palmilha anatômica.',
    img: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=700&q=80',
    colors: [
      { name: 'Branco', hex: '#F4F4F2' },
      { name: 'Preto', hex: '#181818' }
    ],
    sizes: ['39', '40', '41', '42', '43', '44']
  },
  {
    id: 8,
    brand: 'Nórdica',
    category: 'Camisas',
    name: 'Camisa Oxford Classic',
    price: 'R$ 239,90',
    desc: 'Clássica em tecido Oxford encorpado com colarinho estruturado.',
    img: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=700&q=80',
    colors: [
      { name: 'Azul Celeste', hex: '#A9C2D9' },
      { name: 'Branco', hex: '#F7F7F5' }
    ],
    sizes: ['P', 'M', 'G', 'GG']
  }
];

const categories = ['Todas', ...new Set(products.map(p => p.category))];
const brands = ['Todas', ...new Set(products.map(p => p.brand))];

let activeCategory = 'Todas';
let activeBrand = 'Todas';
let searchTerm = '';

let currentProduct = null;
let selectedColor = '';
let selectedSize = '';

const categoryFilters = document.getElementById('categoryFilters');
const brandFilters = document.getElementById('brandFilters');
const searchInput = document.getElementById('searchInput');
const productGrid = document.getElementById('productGrid');
const resultsCount = document.getElementById('resultsCount');

const modalBackdrop = document.getElementById('modalBackdrop');
const modalClose = document.getElementById('modalClose');
const modalImg = document.getElementById('modalImg');
const modalBrand = document.getElementById('modalBrand');
const modalTitle = document.getElementById('modalTitle');
const modalPrice = document.getElementById('modalPrice');
const modalDesc = document.getElementById('modalDesc');
const colorOptions = document.getElementById('colorOptions');
const sizeOptions = document.getElementById('sizeOptions');
const selectedColorLabel = document.getElementById('selectedColorLabel');
const selectedSizeLabel = document.getElementById('selectedSizeLabel');
const waLink = document.getElementById('waLink');

function renderFilters() {
  categories.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = 'chip' + (cat === activeCategory ? ' active' : '');
    btn.textContent = cat;
    btn.onclick = () => {
      activeCategory = cat;
      updateFilterChips(categoryFilters, cat);
      renderProducts();
    };
    categoryFilters.appendChild(btn);
  });

  brands.forEach(brand => {
    const btn = document.createElement('button');
    btn.className = 'chip' + (brand === activeBrand ? ' active' : '');
    btn.textContent = brand;
    btn.onclick = () => {
      activeBrand = brand;
      updateFilterChips(brandFilters, brand);
      renderProducts();
    };
    brandFilters.appendChild(btn);
  });
}

function updateFilterChips(container, value) {
  container.querySelectorAll('.chip').forEach(btn => {
    btn.classList.toggle('active', btn.textContent === value);
  });
}

function renderProducts() {
  const filtered = products.filter(p => {
    const matchCat = activeCategory === 'Todas' || p.category === activeCategory;
    const matchBrand = activeBrand === 'Todas' || p.brand === activeBrand;
    const term = searchTerm.toLowerCase();
    const matchSearch = !term || p.name.toLowerCase().includes(term) || p.brand.toLowerCase().includes(term) || p.category.toLowerCase().includes(term);
    return matchCat && matchBrand && matchSearch;
  });

  resultsCount.textContent = `${filtered.length} ${filtered.length === 1 ? 'peça encontrada' : 'peças encontradas'}`;

  if (filtered.length === 0) {
    productGrid.innerHTML = `<div class="empty-state">Nenhuma peça encontrada com esses filtros.</div>`;
    return;
  }

  productGrid.innerHTML = filtered.map(p => `
    <article class="card" data-id="${p.id}">
      <div class="card-img-wrap">
        <img src="${p.img}" alt="${p.name}" loading="lazy" />
      </div>
      <div class="card-body">
        <span class="card-brand">${p.brand}</span>
        <h3 class="card-title">${p.name}</h3>
        <span class="card-price">${p.price}</span>
      </div>
    </article>
  `).join('');

  productGrid.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', () => {
      const prod = products.find(p => p.id === Number(card.dataset.id));
      if (prod) openModal(prod);
    });
  });
}

function updateWhatsAppLink() {
  if (!currentProduct) return;
  const msg = `Olá! Tenho interesse na peça: ${currentProduct.brand} - ${currentProduct.name} | Tamanho: ${selectedSize} | Cor: ${selectedColor} | Valor: ${currentProduct.price}. Ainda está disponível?`;
  waLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}

function openModal(product) {
  currentProduct = product;
  selectedColor = product.colors[0].name;
  selectedSize = product.sizes[0];

  modalImg.src = product.img;
  modalImg.alt = product.name;
  modalBrand.textContent = product.brand;
  modalTitle.textContent = product.name;
  modalPrice.textContent = product.price;
  modalDesc.textContent = product.desc;

  selectedColorLabel.textContent = `• ${selectedColor}`;
  selectedSizeLabel.textContent = `• ${selectedSize}`;

  colorOptions.innerHTML = product.colors.map((c, idx) => `
    <button class="color-btn ${idx === 0 ? 'active' : ''}" title="${c.name}" aria-label="Cor ${c.name}" data-color="${c.name}">
      <span style="background:${c.hex}"></span>
    </button>
  `).join('');

  colorOptions.querySelectorAll('.color-btn').forEach(btn => {
    btn.onclick = () => {
      selectedColor = btn.dataset.color;
      selectedColorLabel.textContent = `• ${selectedColor}`;
      colorOptions.querySelectorAll('.color-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      updateWhatsAppLink();
    };
  });

  sizeOptions.innerHTML = product.sizes.map((s, idx) => `
    <button class="size-btn ${idx === 0 ? 'active' : ''}" data-size="${s}">${s}</button>
  `).join('');

  sizeOptions.querySelectorAll('.size-btn').forEach(btn => {
    btn.onclick = () => {
      selectedSize = btn.dataset.size;
      selectedSizeLabel.textContent = `• ${selectedSize}`;
      sizeOptions.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      updateWhatsAppLink();
    };
  });

  updateWhatsAppLink();
  modalBackdrop.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modalBackdrop.classList.remove('open');
  document.body.style.overflow = '';
}

searchInput.addEventListener('input', e => {
  searchTerm = e.target.value;
  renderProducts();
});

modalClose.addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', e => {
  if (e.target === modalBackdrop) closeModal();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

renderFilters();
renderProducts();
