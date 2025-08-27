document.addEventListener('DOMContentLoaded', function() {
    const buyButtons = document.querySelectorAll('.buy-button');

    buyButtons.forEach(button => {
        button.addEventListener('click', function() {
            alert('Obrigado por comprar nosso livro! Em breve você será redirecionado para a página de pagamento.');
        });
    });
});