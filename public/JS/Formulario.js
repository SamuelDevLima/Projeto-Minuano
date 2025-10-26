// espera a pagina carregar por completo
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('form-contato');
    const mensagemResposta = document.getElementById('mensagem-resposta');

    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        // Pega os valores dos campos
        const nome = document.getElementById('nome').value;
        const email = document.getElementById('email').value;
        const telefone = document.getElementById('telefone').value;
        const assunto = document.getElementById('assunto').value;
        const mensagem = document.getElementById('mensagem').value;

        mensagemResposta.textContent = '';
        mensagemResposta.className = '';

        try {
            const response = await fetch('/formulario', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ nome, email, telefone, assunto, mensagem }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.mensagem || 'Erro ao enviar formulário');
            }

            mensagemResposta.textContent = data.mensagem;
            mensagemResposta.classList.add('sucesso');
            form.reset();
        } catch (error) {
            mensagemResposta.textContent = error.message;
            mensagemResposta.classList.add('erro');
        }
    });
});
