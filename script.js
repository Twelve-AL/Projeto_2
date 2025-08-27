const form = document.getElementById('form-contato');
const nomeInput = document.getElementById('nome');
const telInput = document.getElementById('telefone');
const tbody = document.querySelector('#tabela-contatos tbody');

let contatos = [];

// Carrega os contatos salvos no armazenamento local (localStorage) ao iniciar a página.
document.addEventListener('DOMContentLoaded', () => {
    const salvo = localStorage.getItem('contatos');
    if (salvo) {
        contatos = JSON.parse(salvo);
        // Insere cada contato na tabela
        contatos.forEach(c => inserirLinha(c));
    }
});

// Salva a lista de contatos no localStorage.
function salvarContatos() {
    localStorage.setItem('contatos', JSON.stringify(contatos));
}

// Formata o número de telefone.
function formatarTelefone(valor) {
    let digitos = valor.replace(/\D/g, '').slice(0, 11);
    let ddd = digitos.slice(0, 2);
    let parte1 = digitos.slice(2, 7);
    let parte2 = digitos.slice(7, 11);

    let resultado = '';
    if (ddd) resultado += '(' + ddd;
    if (ddd.length === 2) resultado += ') ';
    if (parte1) resultado += parte1;
    if (parte2) resultado += '-' + parte2;

    return resultado;
}

// Aplica a máscara de telefone enquanto o usuário digita.
telInput.addEventListener('input', function () {
    let apenasNumeros = this.value.replace(/\D/g, '').slice(0, 11);
    this.value = formatarTelefone(apenasNumeros);
});

// Verifica se um contato já existe na lista.
function jaExiste(nome, telefone) {
    return contatos.some(c => c.nome.toLowerCase() === nome.toLowerCase() || c.telefone === telefone);
}

// Insere uma nova linha na tabela com os dados do contato.
function inserirLinha(contato) {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${contato.nome}</td><td>${contato.telefone}</td>`;
    tbody.appendChild(tr);
}

// Trata o evento de envio do formulário.
form.addEventListener('submit', function (e) {
    e.preventDefault();

    const nome = nomeInput.value.trim();
    const apenasNumeros = telInput.value.replace(/\D/g, '');
    const telefone = formatarTelefone(apenasNumeros);

    if (!nome || apenasNumeros.length !== 11) {
        alert('Digite um nome e telefone válidos (DDD + 9 dígitos).');
        return;
    }

    if (jaExiste(nome, telefone)) {
        alert('Esse contato já existe.');
        return;
    }

    const contato = { nome, telefone };
    contatos.push(contato);
    salvarContatos();
    inserirLinha(contato); // Chama a função para adicionar o novo contato na tabela.

    // Limpa o formulário e foca no campo nome para o próximo cadastro.
    form.reset();
    nomeInput.focus();
});