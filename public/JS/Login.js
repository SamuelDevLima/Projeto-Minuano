// Espera o HTML carregar 
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('form-login');
    const mensagemResposta = document.getElementById('mensagem-resposta');

    form.addEventListener('submit', async (event) => {
        event.preventDefault(); // Impede recarregar a página

        // Pega os valores dos campos
        const username = document.getElementById('username').value;
        const senha = document.getElementById('senha').value;

        mensagemResposta.textContent = '';
        mensagemResposta.className = '';

        try {
            // Faz a requisição à rota /login
            const response = await fetch('/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ username, senha }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.mensagem || 'Falha ao fazer login');
            }

            // Login com sucesso
            mensagemResposta.textContent = data.mensagem;
            mensagemResposta.classList.add('sucesso');

            // armazena o token rage
            localStorage.setItem('token', data.token);

            // Redireciona para outra página, se quiser
           

            form.reset();
        } catch (error) {
            mensagemResposta.textContent = error.message;
            mensagemResposta.classList.add('erro');
        }
    });
});
