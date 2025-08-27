document.addEventListener('DOMContentLoaded', function() {
    const buyButtons = document.querySelectorAll('.buy-button');
    const cartCount = document.getElementById('cart-count');

    // Atualiza contador ao carregar a página
    updateCartCount();

    buyButtons.forEach(button => {
        button.addEventListener('click', function() {
            const title = this.getAttribute('data-title');
            const price = parseFloat(this.getAttribute('data-price'));

            let cart = JSON.parse(localStorage.getItem('cart')) || [];
            cart.push({ title, price });
            localStorage.setItem('cart', JSON.stringify(cart));

            updateCartCount();
            alert(`${title} foi adicionado ao carrinho!`);
        });
    });

    function updateCartCount() {
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        if (cartCount) {
            cartCount.textContent = cart.length;
        }
    }
    // Mostrar/ocultar navbar ao rolar
let lastScrollTop = 0;
const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    let currentScroll = window.scrollY;

    if (currentScroll > lastScrollTop) {
        // descendo → esconde
        header.classList.add("hide");
    } else {
        // subindo → mostra
        header.classList.remove("hide");
    }

    lastScrollTop = currentScroll <= 0 ? 0 : currentScroll; // evita valores negativos
});

});
