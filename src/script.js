document.getElementById('fruteiraForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const nomePopular = document.getElementById('nomePopular').value;
    const nomeCientifico = document.getElementById('nomeCientifico').value;
    const producaoMedia = document.getElementById('producaoMedia').value;
    const dataPlantio = document.getElementById('dataPlantio').value;

    const id = Date.now();
    const fruteira = {
        id,
        nomePopular,
        nomeCientifico,
        producaoMedia,
        dataPlantio,
        idade: calcularIdade(dataPlantio)
    };

    salvarFruteira(fruteira);
    listarFruteiras();
    $('#fruteiraModal').modal('hide');
    this.reset();
});

function calcularIdade(dataPlantio) {
    const [dia, mes, ano] = dataPlantio.split('/').map(Number);
    const dataPlantioDate = new Date(ano, mes - 1, dia);
    const hoje = new Date();
    const idadeEmMeses = Math.floor((hoje - dataPlantioDate) / (1000 * 60 * 60 * 24 * 30));
    return idadeEmMeses;
}

function salvarFruteira(fruteira) {
    const fruteiras = JSON.parse(localStorage.getItem('fruteiras')) || [];
    fruteiras.push(fruteira);
    localStorage.setItem('fruteiras', JSON.stringify(fruteiras));
}

function listarFruteiras() {
    const fruteiras = JSON.parse(localStorage.getItem('fruteiras')) || [];
    const fruteirasList = document.getElementById('fruteirasList');
    fruteirasList.innerHTML = '';

    fruteiras.forEach(fruteira => {
        const card = `
            <div class="card">
                <div class="card-body">
                    <h5 class="card-title">${fruteira.nomePopular}</h5>
                    <p class="card-text">Nome Científico: ${fruteira.nomeCientifico}</p>
                    <p class="card-text">Produção Média: ${fruteira.producaoMedia} Kg</p>
                    <p class="card-text">Data do Plantio: ${fruteira.dataPlantio}</p>
                    <p class="card-text">Idade: ${fruteira.idade} meses</p>
                </div>
            </div>
        `;
        fruteirasList.innerHTML += card;
    });
}

window.onload = listarFruteiras;