const cadastroToggle = document.querySelector('.nav-toggle');
const cadastroSubmenu = document.getElementById('cadastro-submenu');
const currentPath = window.location.pathname.toLowerCase();
const currentHash = window.location.hash.toLowerCase();
const isCadastroPage = currentPath.includes('/dados/');
const isTermoPage = currentPath.includes('/termo/');

if (cadastroToggle && cadastroSubmenu) {
    const showCadastroSubmenu = isCadastroPage;
    cadastroToggle.setAttribute('aria-expanded', String(showCadastroSubmenu));
    cadastroSubmenu.hidden = !showCadastroSubmenu;

    cadastroToggle.addEventListener('click', () => {
        const expanded = cadastroToggle.getAttribute('aria-expanded') === 'true';
        cadastroToggle.setAttribute('aria-expanded', String(!expanded));
        cadastroSubmenu.hidden = expanded;
    });

    if (isCadastroPage) {
        const activeNav = currentHash === '#consulta' ? 'consulta' : 'cadastro';
        document.querySelector(`[data-nav="${activeNav}"]`)?.classList.add('active');
        cadastroToggle.classList.add('active');
    }

    if (isTermoPage) {
        document.querySelector('[data-nav="termo"]')?.classList.add('active');
    }
}

document.querySelector('.sidebar-collapse')?.addEventListener('click', () => {
    document.body.classList.toggle('sidebar-collapsed');
});

const today = document.getElementById('today');
if (today) {
    today.textContent = new Intl.DateTimeFormat('pt-BR', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    }).format(new Date());
}
