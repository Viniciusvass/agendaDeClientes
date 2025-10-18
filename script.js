let contatos = [];
let contatoEditato = -1;

const form = document.getElementById('formAgenda');
const listaContatos = document.getElementById('agendaContatos');

function agendarContato(event) {
    event.preventDefault();

    const nome = document.getElementById('inputNome').value.trim();
    const telefone = document.getElementById('inputTel').value.trim();
    const endereco = document.getElementById('inputEnde').value.trim();

    if (!nome || !telefone || !endereco) {
        alert("Preencha todos os campos!");
        return;
    }

    const contato = { nome, telefone, endereco };
    contatos.push(contato);

    form.reset();
    mostrarContatos();
}

function mostrarContatos() {
    listaContatos.innerHTML = '';

    if (contatos.length === 0) {
        listaContatos.innerHTML = '<p>Nenhum contato adicionado</p>';
    } else {
        const table = document.createElement('table');
        table.classList.add('contato-table');

        table.innerHTML = `
            <thead>
                <tr>
                    <th>Nome</th>
                    <th>Telefone</th>
                    <th>Endereço</th>
                    <th>Ações</th>
                </tr>
            </thead>
            <tbody></tbody>
        `;

        const tbody = table.querySelector('tbody');

        contatos.forEach((contato, index) => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${contato.nome}</td>
                <td>${contato.telefone}</td>
                <td>${contato.endereco}</td>
                <td>
                    <button onclick="editarContato(${index})">Editar</button>
                    <button onclick="excluirContato(${index})">Excluir</button>
                </td>
            `;
            tbody.appendChild(row);
        });

        listaContatos.appendChild(table);
    }
}

function excluirContato(index) {
    contatos.splice(index, 1);
    mostrarContatos();
}

function editarContato(index) {
    contatoEditato = index;
    const contato = contatos[index];
    document.getElementById('inputNome').value = contato.nome;
    document.getElementById('inputTel').value = contato.telefone;
    document.getElementById('inputEnde').value = contato.endereco;
    document.getElementById('butSubmit').innerText = 'Salvar';
}

function salvar(event) {
    event.preventDefault();

    const nome = document.getElementById('inputNome').value.trim();
    const telefone = document.getElementById('inputTel').value.trim();
    const endereco = document.getElementById('inputEnde').value.trim();

    if (!nome || !telefone || !endereco) {
        alert("Preencha todos os campos!");
        return;
    }

    const contato = { nome, telefone, endereco };
    contatos[contatoEditato] = contato;

    form.reset();
    document.getElementById('butSubmit').innerText = 'Adicionar contato';
    contatoEditato = -1;

    mostrarContatos();
}

form.addEventListener('submit', function (event) {
    if (contatoEditato === -1) {
        agendarContato(event);
    } else {
        salvar(event);
    }
});

const telefoneInput = document.getElementById('inputTel');

const phoneMask = (value) => {
    if(value){
        return value
            .replace(/\D/g,'')
            .replace(/(\d{2})(\d)/, '($1) $2')
            .replace(/(\d{5})(\d)/, '$1-$2')
            .replace(/(-\d{4})\d+?$/, '$1');
    }else{
        return '';
    }
}

telefoneInput.addEventListener('input', function(){
   const inputValue = this.value;
   this.value = phoneMask(inputValue); 
});

mostrarContatos();
