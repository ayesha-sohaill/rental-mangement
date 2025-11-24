
function qs(key){ const p = new URLSearchParams(location.search); return p.get(key); }

function propertyCardHtml(p){
  return `
  <div class="col-md-6 col-lg-4">
    <div class="card property-card h-100">
      <img src="${p.image}" class="card-img-top" alt="${escapeHtml(p.title)}">
      <div class="card-body d-flex flex-column">
        <h5 class="card-title">${escapeHtml(p.title)}</h5>
        <p class="mb-1 text-muted small">${escapeHtml(p.location)} • ${escapeHtml(p.type)}</p>
        <p class="mb-2 fw-bold">PKR ${numberWithCommas(p.price)}</p>
        <p class="mb-3 text-truncate">${escapeHtml(p.description || '').slice(0,100)}</p>
        <div class="mt-auto d-flex justify-content-between align-items-center">
          <a href="property-details.html?id=${p.id}" class="btn btn-outline-primary btn-sm">View</a>
          <span class="small text-muted">${p.bedrooms} bd</span>
        </div>
      </div>
    </div>
  </div>`;
}
function escapeHtml(s){ return (s+'').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":"&#39;"}[c])); }
function numberWithCommas(x){ return x?.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") || x; }

function renderFeatured(targetId){
  const arr = loadProperties();
  const top = arr.slice(0,4);
  const el = document.getElementById(targetId);
  if(!el) return;
  el.innerHTML = top.map(p => `
    <div class="col-md-6 col-lg-3">
      <div class="card h-100">
        <img src="${p.image}" class="card-img-top" alt="${escapeHtml(p.title)}">
        <div class="card-body">
          <h6 class="card-title">${escapeHtml(p.title)}</h6>
          <p class="small text-muted mb-1">${escapeHtml(p.location)}</p>
          <p class="fw-bold mb-0">PKR ${numberWithCommas(p.price)}</p>
        </div>
      </div>
    </div>
  `).join('');
}

function setupListingPage(){
  const props = loadProperties();
  const listingsEl = document.getElementById('listings');
  const searchInput = document.getElementById('globalSearch');
  const filterLoc = document.getElementById('filter-location');
  const filterType = document.getElementById('filter-type');
  const filterBeds = document.getElementById('filter-bedrooms');
  const filterPrice = document.getElementById('filter-price');
  const clearBtn = document.getElementById('clearFilters');
  const gridBtn = document.getElementById('gridViewBtn');
  const listBtn = document.getElementById('listViewBtn');

  const qLoc = qs('location'); const qType = qs('type');
  if(qLoc) filterLoc.value = qLoc;
  if(qType) filterType.value = qType;

  function render(filtered){
    if(!listingsEl) return;
    listingsEl.innerHTML = filtered.map(p => propertyCardHtml(p)).join('') || '<p class="text-muted">No properties found.</p>';
  }

  function applyFilters(){
    const term = searchInput.value.trim().toLowerCase();
    const loc = filterLoc.value.trim().toLowerCase();
    const type = filterType.value;
    const beds = filterBeds.value;
    const price = parseFloat(filterPrice.value) || Infinity;

    let out = props.filter(p=>{
      if(term){
        const t = (p.title + ' ' + p.location + ' ' + (p.description||'')).toLowerCase();
        if(!t.includes(term)) return false;
      }
      if(loc && !p.location.toLowerCase().includes(loc)) return false;
      if(type && p.type !== type) return false;
      if(beds){
        if(beds === '3' && p.bedrooms < 3) return false;
        if(beds !== '3' && p.bedrooms != parseInt(beds)) return false;
      }
      if(p.price > price) return false;
      return true;
    });
    render(out);
  }

  [searchInput, filterLoc, filterType, filterBeds, filterPrice].forEach(el=> el?.addEventListener('input', applyFilters));
  clearBtn?.addEventListener('click', ()=>{
    searchInput.value=''; filterLoc.value=''; filterType.value=''; filterBeds.value=''; filterPrice.value='';
    applyFilters();
  });

  gridBtn?.addEventListener('click', ()=> { listingsEl.classList.remove('list-view'); });
  listBtn?.addEventListener('click', ()=> { listingsEl.classList.add('list-view'); });

  applyFilters();
}

function renderPropertyDetails(){
  const id = parseInt(qs('id'));
  if(!id) {
    document.getElementById('propertyDetails').innerHTML = '<p class="text-danger">Property ID missing.</p>';
    return;
  }
  const props = loadProperties();
  const p = props.find(x=>x.id === id);
  if(!p){
    document.getElementById('propertyDetails').innerHTML = '<p class="text-muted">Property not found.</p>';
    return;
  }

  const images = Array.isArray(p.images) && p.images.length ? p.images : [p.image];
  const carouselId = 'propCarousel';
  const html = `
  <div class="row g-4">
    <div class="col-lg-7">
      <div id="${carouselId}" class="carousel slide" data-bs-ride="carousel">
        <div class="carousel-inner">
          ${images.map((img,i)=>`<div class="carousel-item ${i===0?'active':''}"><img src="${img}" class="d-block w-100" alt=""></div>`).join('')}
        </div>
        <button class="carousel-control-prev" type="button" data-bs-target="#${carouselId}" data-bs-slide="prev">
          <span class="carousel-control-prev-icon"></span>
        </button>
        <button class="carousel-control-next" type="button" data-bs-target="#${carouselId}" data-bs-slide="next">
          <span class="carousel-control-next-icon"></span>
        </button>
      </div>
    </div>
    <div class="col-lg-5">
      <h3>${escapeHtml(p.title)}</h3>
      <p class="text-muted">${escapeHtml(p.location)} • ${escapeHtml(p.type)}</p>
      <h4 class="text-primary">PKR ${numberWithCommas(p.price)}</h4>
      <p><strong>Bedrooms:</strong> ${p.bedrooms}</p>
      <p>${escapeHtml(p.description || '')}</p>
      <p><strong>Amenities:</strong> ${p.amenities && p.amenities.length ? escapeHtml(p.amenities.join(', ')) : 'None'}</p>
      <div class="mt-3">
        <a href="mailto:${p.ownerEmail}" class="btn btn-success">Contact Owner</a>
        <a href="../pages/add-property.html" class="btn btn-outline-secondary">Book Visit</a>
      </div>
    </div>
  </div>`;
  document.getElementById('propertyDetails').innerHTML = html;
}

function initAddPropertyForm(){
  const form = document.getElementById('addPropertyForm');
  if(!form) return;
  form.addEventListener('submit', function(e){
    e.preventDefault();
    if(!form.checkValidity()){
      form.classList.add('was-validated'); return;
    }
    const title = document.getElementById('prop-title').value.trim();
    const type = document.getElementById('prop-type').value;
    const bedrooms = parseInt(document.getElementById('prop-bedrooms').value) || 0;
    const price = parseFloat(document.getElementById('prop-price').value) || 0;
    const location = document.getElementById('prop-location').value.trim();
    const image = document.getElementById('prop-image').value.trim() || '../img/property1.jpg';
    const desc = document.getElementById('prop-desc').value.trim();
    const amenities = (document.getElementById('prop-amenities').value||'').split(',').map(s=>s.trim()).filter(Boolean);


    const user = JSON.parse(localStorage.getItem('rentease_user') || 'null');
    const ownerEmail = user?.email || 'anonymous@example.com';

    const props = loadProperties();
    const newId = props.length ? Math.max(...props.map(p=>p.id)) + 1 : 1;
    const newProp = { id: newId, ownerEmail, title, type, bedrooms, price, location, image, description: desc, amenities };
    props.unshift(newProp);
    saveProperties(props);

  
    form.reset();
    form.classList.remove('was-validated');
    const modal = new bootstrap.Modal(document.getElementById('successModal'));
    modal.show();
  });
}

function initAuthForms(){
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');

  loginForm?.addEventListener('submit', e=>{
    e.preventDefault();
    const email = document.getElementById('login-email').value.trim();
    const name = document.getElementById('login-name').value.trim();
    if(!email || !name || !validateEmail(email)) { alert('Provide valid name and email'); return; }
    const user = { email, name };
    localStorage.setItem('rentease_user', JSON.stringify(user));
    alert('Logged in as ' + name);
    location.href = 'dashboard.html';
  });

  registerForm?.addEventListener('submit', e=>{
    e.preventDefault();
    const email = document.getElementById('reg-email').value.trim();
    const name = document.getElementById('reg-name').value.trim();
    if(!email || !name || !validateEmail(email)) { alert('Provide valid name and email'); return; }
    const user = { email, name };
    localStorage.setItem('rentease_user', JSON.stringify(user));
    alert('Registered and logged in as ' + name);
    location.href = 'dashboard.html';
  });
}

function validateEmail(e){ return /\S+@\S+\.\S+/.test(e); }

function initDashboard(){
  const user = JSON.parse(localStorage.getItem('rentease_user') || 'null');
  if(!user) { alert('Please login first'); location.href = 'login.html'; return; }
  document.getElementById('ownerName').innerText = user.name;

  document.getElementById('logoutBtn').addEventListener('click', ()=>{
    localStorage.removeItem('rentease_user');
    location.href = 'login.html';
  });

  const props = loadProperties();
  const mine = props.filter(p => p.ownerEmail === user.email);
  const container = document.getElementById('ownerProperties');
  if(mine.length === 0){
    container.innerHTML = '<p class="text-muted">You have not added any properties yet. <a href="add-property.html">Add one</a>.</p>';
    return;
  }
  container.innerHTML = mine.map(p => `
    <div class="col-md-6">
      <div class="card">
        <img src="${p.image}" class="card-img-top" alt="${escapeHtml(p.title)}">
        <div class="card-body">
          <h5>${escapeHtml(p.title)}</h5>
          <p class="small text-muted">${escapeHtml(p.location)} • ${escapeHtml(p.type)}</p>
          <p class="fw-bold">PKR ${numberWithCommas(p.price)}</p>
          <div class="d-flex gap-2">
            <a href="property-details.html?id=${p.id}" class="btn btn-sm btn-outline-primary">View</a>
            <button data-id="${p.id}" class="btn btn-sm btn-danger delete-btn">Delete</button>
          </div>
        </div>
      </div>
    </div>
  `).join('');

  container.querySelectorAll('.delete-btn').forEach(b=>{
    b.addEventListener('click', ()=>{
      const id = parseInt(b.dataset.id);
      if(!confirm('Delete property?')) return;
      const remaining = props.filter(x=>x.id !== id);
      saveProperties(remaining);
      initDashboard();
    });
  });
}

(function attachCommon(){
  window.renderFeatured = renderFeatured;
  window.setupListingPage = setupListingPage;
  window.renderPropertyDetails = renderPropertyDetails;
  window.initAddPropertyForm = initAddPropertyForm;
  window.initAuthForms = initAuthForms;
  window.initDashboard = initDashboard;
})();
