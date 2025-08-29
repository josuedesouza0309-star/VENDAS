(function(){
    emailjs.init("SEU_USER_ID"); // Coloque seu User ID do EmailJS aqui
})();

document.getElementById("pedidoForm").addEventListener("submit", function(e){
    e.preventDefault();

    const form = e.target;
    const dados = {
        nome: form.nome.value,
        email: form.email.value,
        produto: form.produto.value,
        quantidade: form.quantidade.value
    };

    emailjs.send("SEU_SERVICE_ID","SEU_TEMPLATE_ID", dados)
        .then(() => {
            document.getElementById("status").textContent = "Pedido enviado com sucesso!";
            form.reset();
        }, (err) => {
            document.getElementById("status").textContent = "Erro ao enviar pedido, tente novamente.";
            console.error(err);
        });
});