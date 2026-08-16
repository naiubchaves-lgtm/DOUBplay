// Seleciona o formulário de login na tela
const loginForm = document.getElementById('login-form');
const linkCriarConta = document.getElementById('link-criar-conta');

// Evento ao enviar o formulário (clicar em Entrar)
loginForm.addEventListener('submit', function(event) {
    event.preventDefault(); // Impede a página de recarregar do zero

    const email = document.getElementById('email').value;
    const senha = document.getElementById('senha').value;

    // Validação simples para simular o acesso
    if (email && senha) {
        // Salva o e-mail no navegador simulando a "conta ativa"
        localStorage.setItem('usuarioLogado', email);
        
        alert('Login realizado com sucesso! Bem-vinda ao DOUBplay.');
        
        // Redireciona para a página principal (que criaremos a seguir)
        window.location.href = 'app.html';
    } else {
        alert('Por favor, preencha todos os campos.');
    }
});

// Ação para simular o fluxo de "Criar Conta" do seu diagrama
linkCriarConta.addEventListener('click', function(event) {
    event.preventDefault();
    const novoEmail = prompt('Digite seu e-mail para criar a conta:');
    if (novoEmail) {
        localStorage.setItem('usuarioLogado', novoEmail);
        alert('Conta criada com sucesso! Entrando...');
        window.location.href = 'app.html';
    }
});