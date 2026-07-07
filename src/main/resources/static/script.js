const visor = document.getElementById('visor');
const btnIniciar = document.getElementById('btnIniciar');
const btnParar = document.getElementById('btnParar');
const inputAssunto = document.getElementById('nomeAssunto'); 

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

btnIniciar.addEventListener('click', () => {
    if (!inputAssunto.value.trim()) {
        alert("Por favor, digite o nome do assunto antes de iniciar a Sprint!");
        return;
    }

    dataInicio = formatarDataParaSpring(new Date());

    intervalo = setInterval(() => {
        tempoSegundos++;
        atualizarVisor();
    }, 1000);

    btnIniciar.disabled = true;
    btnParar.disabled = false;
    inputAssunto.disabled = true;
});

btnParar.addEventListener('click', async () => {
    clearInterval(intervalo);

    const dataFim = formatarDataParaSpring(new Date());
    const duracaoMinutos = Math.ceil(tempoSegundos / 60);

    try {
        const respostaAssunto = await fetch('/assuntos', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nome: inputAssunto.value.trim() })
        });

        const assuntoCriado = await respostaAssunto.json();

        const pacoteSprint = {
            dataInicio: dataInicio,
            dataFim: dataFim,
            duracaoEsperadaMinutos: duracaoMinutos > 0 ? duracaoMinutos : 1,
            assunto: {
                id: assuntoCriado.id
            }
        };

        const respostaSprint = await fetch('/sprints', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(pacoteSprint)
        });

        if(respostaSprint.ok) {
            alert(`Sucesso! Assunto '${assuntoCriado.nome}' e Sprint salvos no banco de dados!`);

            tempoSegundos = 0;
            atualizarVisor();
            btnIniciar.disabled = false;
            btnParar.disabled = true;
            inputAssunto.value = '';
            inputAssunto.disabled = false;
        } else {
            alert("Ops! Falha ao salvar a Sprint.");
            inputAssunto.disabled = false;
        }

    } catch (erro) {
        console.error("Erro na comunicação:", erro);
        alert("Erro de conexão com o servidor Java.");
        inputAssunto.disabled = false;
    }
});