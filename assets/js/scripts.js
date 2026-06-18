document.addEventListener('DOMContentLoaded', () => {
    applyNavigationMode();
    clearFormCache();
    applyNavLinkActiveState();
    addNavbarScrollState();
});

function clearFormCache() {
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    if (emailInput) emailInput.value = '';
    if (passwordInput) passwordInput.value = '';
}

function applyNavigationMode() {
    const navigation = performance.getEntriesByType('navigation')[0];
    const navType = navigation ? navigation.type : (performance.navigation ? performance.navigation.type : 0);
    const body = document.body;

    if (navType === 'reload' || navType === 1) {
        body.classList.add('reload-mode');
        body.classList.remove('fresh-mode');
    } else {
        body.classList.add('fresh-mode');
        body.classList.remove('reload-mode');
    }
}

function addNavbarScrollState() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) {
        return;
    }

    const updateNavbarState = () => {
        if (window.scrollY > 20) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }
    };

    window.addEventListener('scroll', updateNavbarState);
    updateNavbarState();
}

function applyNavLinkActiveState() {
    const currentHref = window.location.pathname.toLowerCase();
    const currentFile = currentHref.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('#mainNavbar .nav-link');
    const dashboardActive = /\/pages\/(admin|teacher|parent|student|librarian)\//.test(currentHref) || /\/pages\/dashboard\//.test(currentHref);

    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (!href) {
            return;
        }

        const normalizedHref = href.split('/').pop().toLowerCase();
        const altHome = href === './' || href === '../' || href === '../../';

        if (normalizedHref === currentFile || (currentFile === 'index.html' && altHome)) {
            link.classList.add('active');
        }

        if (dashboardActive && link.classList.contains('dropdown-toggle')) {
            link.classList.add('active');
        }
    });
}



function performSearch(searchTerm) {
    const selectors = [
        '.card-custom',
        '.feature-card',
        '.news-card',
        '.stat-card',
        '.dashboard-card',
        '.module-card',
        '.searchable-block',
        '.hero-quick-link'
    ];
    const items = Array.from(document.querySelectorAll(selectors.join(',')));
    const resultContainer = getSearchResultsContainer();
    const statusBadge = document.getElementById('searchStatusBadge');
    const clearButton = document.getElementById('pageSearchClear');

    if (clearButton) {
        clearButton.style.visibility = searchTerm.length === 0 ? 'hidden' : 'visible';
    }

    if (items.length === 0) {
        if (statusBadge) {
            statusBadge.classList.add('visually-hidden');
        }
        resultContainer.innerHTML = searchTerm.length === 0 ? '' : '<span class="search-result-badge">No searchable items are available on this page.</span>';
        return;
    }

    let visibleCount = 0;

    items.forEach(item => {
        const text = item.innerText.toLowerCase();
        const matches = searchTerm.length === 0 || text.includes(searchTerm);
        item.style.display = matches ? '' : 'none';
        if (matches) {
            visibleCount += 1;
        }
    });

    if (searchTerm.length === 0) {
        if (statusBadge) {
            statusBadge.classList.add('visually-hidden');
        }
        resultContainer.innerHTML = '';
        return;
    }

    if (statusBadge) {
        statusBadge.classList.remove('visually-hidden');
        statusBadge.textContent = `Search active — ${visibleCount} match${visibleCount === 1 ? '' : 'es'}`;
    }

    if (visibleCount === 0) {
        resultContainer.innerHTML = `<span class="search-result-badge">No matching items found. Please try another term.</span><button class="search-result-close" type="button" aria-label="Dismiss search results">×</button>`;
    } else {
        resultContainer.innerHTML = `<span class="search-result-badge">Showing ${visibleCount} item${visibleCount === 1 ? '' : 's'}.</span><button class="search-result-close" type="button" aria-label="Dismiss search results">×</button>`;
    }

    const closeButton = resultContainer.querySelector('.search-result-close');
    if (closeButton) {
        closeButton.addEventListener('click', () => {
            resultContainer.innerHTML = '';
        });
    }
}

function getSearchResultsContainer() {
    let container = document.getElementById('searchResultsMessage');
    if (!container) {
        container = document.createElement('div');
        container.id = 'searchResultsMessage';
        container.className = 'text-muted small mt-3';

        const mainArea = document.querySelector('.container-fluid .row .col-lg-9') || document.querySelector('.container .row .col-lg-9') || document.querySelector('main');
        if (mainArea) {
            mainArea.prepend(container);
        } else {
            const body = document.body;
            body.insertBefore(container, body.firstChild);
        }
    }
    return container;
}
