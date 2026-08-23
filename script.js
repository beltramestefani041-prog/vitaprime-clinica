// Opções dinâmicas para Especialidades e Exames
const tipoAtendimentoSelect = document.getElementById('tipoAtendimento');
const especialidadeOuExameSelect = document.getElementById('especialidadeOuExame');
const formAgendamento = document.getElementById('formAgendamento');
const listaAgendamentos = document.getElementById('listaAgendamentos');

const especialidades = [
    "Pediatria",
    "Neurologia",
    "Cardiologia",
    "Ortopedia",
    "Dermatologia",
    "Clínica Geral"
];

const exames = [
    "Exames Laboratoriais (Sangue/Urina)",
    "Raio-X e Ultrassonografia",
    "Ressonância Magnética e Tomografia"
];

// Atualizar o select dependendo se escolheu Consulta ou Exame
tipoAtendimentoSelect.addEventListener('change', function() {
    const tipo = this.value;
    especialidadeOuExameSelect.innerHTML = '<option value="">Selecione...</option>';

    let opcoes = [];
    if (tipo === 'Consulta') {
        opcoes = especialidades;
    } else if (tipo === 'Exame') {
        opcoes = exames;
    }

    opcoes.forEach(item => {
        const option = document.createElement('option');
        option.value = item;
        option.textContent = item;
        especialidadeOuExameSelect.appendChild(option);
    });
});

// Salvar e exibir agendamentos
let meusAgendamentos = JSON.parse(localStorage.getItem('agendamentos_vitaprime')) || [];

function renderizarAgendamentos() {
    if (meusAgendamentos.length === 0) {
        listaAgendamentos.innerHTML = '<p class="lista-vazia">Nenhum agendamento realizado ainda.</p>';
        return;
    }

    listaAgendamentos.innerHTML = '';
    meusAgendamentos.forEach((agendamento, index) => {
        const card = document.createElement('div');
        card.classList.add('agendamento-card');
        card.innerHTML = `
            <h4>${agendamento.tipo}: ${agendamento.item}</h4>
            <p><b>Paciente:</b> ${agendamento.nome}</p>
            <p><b>Data:</b> ${agendamento.data} às ${agendamento.horario}</p>
            <button class="btn-cancelar" onclick="cancelarAgendamento(${index})">Cancelar</button>
        `;
        listaAgendamentos.appendChild(card);
    });
}

formAgendamento.addEventListener('submit', function(e) {
    e.preventDefault();

    const novoAgendamento = {
        nome: document.getElementById('nome').value,
        tipo: document.getElementById('tipoAtendimento').value,
        item: document.getElementById('especialidadeOuExame').value,
        data: document.getElementById('data').value,
        horario: document.getElementById('horario').value
    };

    meusAgendamentos.push(novoAgendamento);
    localStorage.setItem('agendamentos_vitaprime', JSON.stringify(meusAgendamentos));

    renderizarAgendamentos();
    formAgendamento.reset();
    especialidadeOuExameSelect.innerHTML = '<option value="">Selecione o tipo primeiro</option>';
    
    alert('Agendamento realizado com sucesso!');
});

function cancelarAgendamento(index) {
    if (confirm('Deseja realmente cancelar este agendamento?')) {
        meusAgendamentos.splice(index, 1);
        localStorage.setItem('agendamentos_vitaprime', JSON.stringify(meusAgendamentos));
        renderizarAgendamentos();
    }
}

// Carregar agendamentos salvos ao iniciar a página
renderizarAgendamentos();