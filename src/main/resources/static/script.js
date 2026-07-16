const visor = document.getElementById('visor');
const btnIniciar = document.getElementById('btnIniciar');
const btnParar = document.getElementById('btnParar');
const visaoNormal = document.getElementById('visaoNormal');
const visaoAdicionar = document.getElementById('visaoAdicionar');
const selectAssunto = document.getElementById('selectAssunto');
const btnMostrarAdd = document.getElementById('btnMostrarAdd');
const btnCancelarAssunto = document.getElementById('btnCancelarAssunto');
const inputNovoAssunto = document.getElementById('inputNovoAssunto');
const btnSalvarAssunto = document.getElementById('btnSalvarAssunto');
const btnDeletarAssunto = document.getElementById('btnDeletarAssunto');

let tempoSegundos = 0;
let intervalo;
let dataInicio;

function formatarDataParaSpring(data) {
    const pad = (num) => String(num).padStart(2, '0');
    return `${data.getFullYear()}-${pad(data.getMonth() + 1)}-${pad(data.getDate())}T${pad(data.getHours())}:${pad(data.getMinutes())}:${pad(data.getSeconds())}`;
}

function atualizarVisor() {
    const horas = String(Math.floor(tempoSegundos / 3600)).padStart(2, '0');
    const minutos = String(Math.floor((tempoSegundos % 3600) / 60)).padStart(2, '0');
    const segundos = String(tempoSegundos % 60).padStart(2, '0');
    visor.textContent = `${horas}:${minutos}:${segundos}`;
}

async function carregarAssuntos() {
    try {
        const resposta = await fetch('http://localhost:8080/assuntos');
        const assuntos = await resposta.json();

        selectAssunto.innerHTML = '<option value="" disabled selected>Selecionar Assunto</option>';
        assuntos.forEach(assunto => {
            const option = document.createElement('option');
            option.value = assunto.id;
            option.textContent = assunto.nome;
            selectAssunto.appendChild(option);
        });
    } catch (erro) {
        console.error("Erro ao carregar os assuntos", erro);
    }
}

btnIniciar.addEventListener('click', () => {
    if (!selectAssunto.value) {
        alert("Por favor, selecione um assunto antes de iniciar a Sprint!");
        return;
    }

    dataInicio = formatarDataParaSpring(new Date());

    intervalo = setInterval(() => {
        tempoSegundos++;
        atualizarVisor();
    }, 1000);

    btnIniciar.disabled = true;
    btnParar.disabled = false;
    selectAssunto.disabled = true;
    btnMostrarAdd.disabled = true;
    btnDeletarAssunto.disabled = true;
});

btnParar.addEventListener('click', async () => {
    clearInterval(intervalo);

    const dataFim = formatarDataParaSpring(new Date());
    const duracaoMinutos = Math.ceil(tempoSegundos / 60);

    try {
        const pacoteSprint = {
            dataInicio: dataInicio,
            dataFim: dataFim,
            duracaoEsperadaMinutos: duracaoMinutos > 0 ? duracaoMinutos : 1,
            assunto: {
                id: selectAssunto.value
            }
        };

        const respostaSprint = await fetch('http://localhost:8080/sprints', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(pacoteSprint)
        });

        if (respostaSprint.ok) {
            alert('Sprint salva no banco de dados!');

            tempoSegundos = 0;
            atualizarVisor();
            btnIniciar.disabled = false;
            btnParar.disabled = true;

            selectAssunto.disabled = false;
            selectAssunto.value = "";
            btnMostrarAdd.disabled = false;
            btnDeletarAssunto.disabled = false;

        } else {
            alert("Falha ao salvar a Sprint.");
            selectAssunto.disabled = false;
            btnMostrarAdd.disabled = false;
            btnDeletarAssunto.disabled = false;
        }

    } catch (erro) {
        console.error("Erro na comunicação:", erro);
        alert("Erro de conexão com o servidor Java.");
        selectAssunto.disabled = false;
        btnMostrarAdd.disabled = false;
        btnDeletarAssunto.disabled = false;
    }
});

btnMostrarAdd.addEventListener('click', () => {
    visaoNormal.classList.add('d-none');
    visaoAdicionar.classList.remove('d-none');
    inputNovoAssunto.value = '';
    inputNovoAssunto.focus();
});

btnCancelarAssunto.addEventListener('click', () => {
    visaoNormal.classList.remove('d-none');
    visaoAdicionar.classList.add('d-none');
    inputNovoAssunto.value = '';
});

btnSalvarAssunto.addEventListener('click', async () => {
    const nomeDigitado = inputNovoAssunto.value.trim();

    if (!nomeDigitado) {
        alert("Por favor, digite um nome válido para o assunto");
        return;
    }

    try {
        const resposta = await fetch('http://localhost:8080/assuntos', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nome: nomeDigitado })
        });

        if (resposta.ok) {
            visaoAdicionar.classList.add('d-none');
            visaoNormal.classList.remove('d-none');
            inputNovoAssunto.value = '';

            carregarAssuntos();
        } else {
            alert("Erro ao Salvar. Verifique se este assunto já existe no banco");
        }
    } catch (erro) {
        console.error("Erro na comunicação com o servidor: ", erro);
        alert("Falha na conexão com o sistema.");
    }
});

btnDeletarAssunto.addEventListener('click', async () => {
    const idSelecionado = selectAssunto.value;

    if (!idSelecionado) {
        alert("Por favor, selecione um assunto no menu para poder excluí-lo.");
        return;
    }

    const confirmacao = confirm("Tem certeza que deseja excluir este assunto? Essa ação não pode ser desfeita.");
    if (!confirmacao) {
        return;
    }

    try {
        const resposta = await fetch(`http://localhost:8080/assuntos/${idSelecionado}`
        ,{
            method: 'DELETE'
        });

        if (resposta.ok) {
            alert("Assunto excluído com sucesso!");
            carregarAssuntos();
        } else {
            alert("Erro ao excluir. Verifique se existem Sprints vinculadas a este assunto.");
        }
    } catch (erro) {
        console.error("Erro na comunicação:", erro);
        alert("Falha na conexão com o servidor Java.");
    }
});

carregarAssuntos();