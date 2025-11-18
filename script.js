// Seleciona o ícone do menu
const menu = document.querySelector('.menu');
// Seleciona a lista de links de navegação
const NavMenu = document.querySelector('.nav-menu');

// Quando clicar no ícone...
menu.addEventListener('click', () => {
    // Adiciona ou remove a classe 'ativo' no ícone (para virar X)
    menu.classList.toggle('ativo');
    // Adiciona ou remove a classe 'ativo' no menu (para aparecer/sumir)
    NavMenu.classList.toggle('ativo');
});

// (Opcional) Fecha o menu automaticamente ao clicar em um link
document.querySelectorAll('.nav-item a').forEach(link => {
    link.addEventListener('click', () => {
        menu.classList.remove('ativo');
        NavMenu.classList.remove('ativo');
    });
});