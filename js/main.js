/* ============================================
   IndiaUG - Main JavaScript File
   Shared functionality across all pages
   ============================================ */

/* ============================================
   HELPER FUNCTIONS
   ============================================ */

// Create program card HTML
function createProgramCard(program) {
  const badgeClass = program.badge === 'new-gen' ? 'new-gen' : 'popular';
  const newGenClass = program.newGen ? 'new-gen' : '';

  return `
    <div class="program-card ${newGenClass}" data-stream="${program.stream}" data-name="${program.name.toLowerCase()}">
      <span class="program-badge ${badgeClass}">
        ${program.badge === 'new-gen' ? '🚀 Future-Ready' : '⭐ Popular'}
      </span>
      <h3>${program.name}</h3>
      <p class="duration">⏱ ${program.duration}</p>
      <p class="fees">💰 ${program.fees}</p>
      <p class="leads-to">
        <strong>Leads to:</strong> ${program.leadsTo}
      </p>
      <div class="college-count">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
          <polyline points="9 22 9 12 15 12 15 22"/>
        </svg>
        ${program.colleges}+ colleges offering this
      </div>
    </div>
  `;
}

// Create mini college card for horizontal scroll
function createMiniCollegeCard(college) {
  const typeClass = college.type === 'government' ? 'govt' : 'private';
  const typeLabel = college.type === 'government' ? "GOV'T" : 'PRIVATE';

  return `
    <div class="college-card-mini">
      <img src="${college.image}" alt="${college.name}">
      <div class="college-card-mini-content">
        <h4>${college.name}</h4>
        <p class="location">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
            <circle cx="12" cy="10" r="3"/>
          </svg>
          ${college.city}, ${college.state}
        </p>
        <span class="type-badge ${typeClass}">${typeLabel}</span>
      </div>
    </div>
  `;
}

// Create new-gen card
function createNewGenCard(program) {
  return `
    <div class="new-gen-card">
      <span class="rocket-badge">🚀 Future-Ready</span>
      <h3>${program.name}</h3>
      <p><strong>Duration:</strong> ${program.duration}</p>
      <p><strong>Fees:</strong> ${program.fees}</p>
      <p style="margin-top: 12px; color: var(--text-secondary);">
        <strong>Leads to:</strong> ${program.leadsTo}
      </p>
    </div>
  `;
}

// Create full college card
function createCollegeCard(college) {
  const typeClass = college.type === 'government' ? 'govt' : 'private';
  const typeLabel = college.type === 'government' ? "GOV'T" : 'PRIVATE';

  let rankBadge = '';
  if (college.nirfRank) {
    rankBadge = `<span class="badge rank">#${college.nirfRank} NIRF</span>`;
  }

  const programsHtml = college.programs.slice(0, 3).map(p =>
    `<span class="program-tag">${p}</span>`
  ).join('');

  return `
    <div class="college-card" data-state="${college.state}" data-type="${college.type}">
      <div class="college-card-image">
        <img src="${college.image}" alt="${college.name}">
        <div class="college-card-badges">
          <span class="badge ${typeClass}">${typeLabel}</span>
          ${rankBadge}
        </div>
      </div>
      <div class="college-card-content">
        <h3>${college.name}</h3>
        <p class="location">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
            <circle cx="12" cy="10" r="3"/>
          </svg>
          ${college.city}, ${college.state}
        </p>
        <div class="college-card-top-programs">
          ${programsHtml}
        </div>
        <div class="college-card-meta">
          <span class="fees">${college.fees}</span>
          <a href="college-detail.html?id=${college.id}" class="btn-view">View Details</a>
        </div>
      </div>
    </div>
  `;
}

// Format fees for display
function formatFees(feesNum) {
  if (feesNum >= 100000) {
    return `₹${(feesNum / 100000).toFixed(1)}L`;
  } else if (feesNum >= 1000) {
    return `₹${(feesNum / 1000).toFixed(0)}K`;
  }
  return `₹${feesNum}`;
}

/* ============================================
   SCROLL REVEAL ANIMATION
   ============================================ */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.scroll-reveal');

  const revealOnScroll = () => {
    revealElements.forEach(el => {
      const elementTop = el.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;

      if (elementTop < windowHeight - 100) {
        el.classList.add('revealed');
      }
    });
  };

  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll(); // Trigger on load
}

/* ============================================
   MOBILE NAVBAR TOGGLE
   ============================================ */
function initMobileNav() {
  const toggle = document.getElementById('navbarToggle');
  const nav = document.getElementById('navbarNav');

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      nav.classList.toggle('active');
    });
  }
}

/* ============================================
   SEARCH FUNCTIONALITY
   ============================================ */
function initNavbarSearch() {
  const searchInput = document.getElementById('navbarSearch');

  if (searchInput) {
    searchInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        const query = searchInput.value.trim();
        if (query) {
          window.location.href = `programs.html?search=${encodeURIComponent(query)}`;
        }
      }
    });
  }
}

/* ============================================
   UTILITY: Get URL Parameters
   ============================================ */
function getUrlParam(param) {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(param);
}

/* ============================================
   INITIALIZATION
   ============================================ */
document.addEventListener('DOMContentLoaded', function() {
  // Initialize common functionality
  initScrollReveal();
  initMobileNav();
  initNavbarSearch();

  // Add smooth transition to hero card image
  const heroImage = document.getElementById('heroCollegeImage');
  if (heroImage) {
    heroImage.style.transition = 'opacity 0.3s ease';
  }
});

/* ============================================
   COLLEGE DETAIL PAGE LOADER
   ============================================ */
function loadCollegeDetail(collegeId) {
  const college = collegesData.find(c => c.id === collegeId);

  if (!college) {
    document.body.innerHTML = `
      <div class="container" style="padding: 100px 24px; text-align: center;">
        <h1>College Not Found</h1>
        <p style="margin-top: 16px; color: var(--text-secondary);">
          The college you're looking for doesn't exist.
        </p>
        <a href="colleges.html" class="btn btn-primary" style="margin-top: 24px;">
          Back to Colleges
        </a>
      </div>
    `;
    return;
  }

  const typeClass = college.type === 'government' ? 'govt' : 'private';
  const typeLabel = college.type === 'government' ? "GOV'T" : 'PRIVATE';

  const programsHtml = college.programs.map(program => {
    const programData = programsData.find(p => p.name === program || p.name.includes(program.split(' ')[0]));
    const fees = programData ? programData.fees : 'Contact College';
    return `
      <div class="program-item">
        <span class="name">${program}</span>
        <span class="fees">${fees}</span>
      </div>
    `;
  }).join('');

  document.getElementById('collegeName').textContent = college.name;
  document.getElementById('collegeLocation').textContent = `${college.city}, ${college.state}`;
  document.getElementById('collegeType').textContent = typeLabel;
  document.getElementById('collegeType').className = `badge ${typeClass}`;

  if (college.nirfRank) {
    document.getElementById('collegeRank').textContent = `#${college.nirfRank} NIRF Rank`;
    document.getElementById('collegeRank').style.display = 'inline-block';
  } else {
    document.getElementById('collegeRank').style.display = 'none';
  }

  document.getElementById('collegeDescription').textContent = college.description;
  document.getElementById('collegeImage').src = college.image;

  document.getElementById('acceptanceRate').textContent = college.acceptanceRate;
  document.getElementById('entranceExam').textContent = college.entranceExam;
  document.getElementById('avgFees').textContent = college.fees;

  document.getElementById('programsList').innerHTML = programsHtml;

  // Update page title
  document.title = `${college.name} - IndiaUG`;
}
