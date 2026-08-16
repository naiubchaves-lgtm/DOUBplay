const usuarioLogado = localStorage.getItem('usuarioLogado');
const userWelcome = document.getElementById('user-welcome');

if (usuarioLogado) {
    userWelcome.textContent = `Olá, ${usuarioLogado.split('@')[0]}!`;
} else {
    window.location.href = 'index.html';
}

const btnSair = document.getElementById('btn-sair');
if (btnSair) {
    btnSair.addEventListener('click', function(e) {
        e.preventDefault();
        localStorage.removeItem('usuarioLogado');
        window.location.href = 'index.html';
    });
}

const mediaForm = document.getElementById('media-form');
const filmesGrid = document.getElementById('filmes-grid');
const seriesGrid = document.getElementById('series-grid');
const mediaTypeSelect = document.getElementById('media-type');
const camposExtras = document.getElementById('campos-extras');

mediaTypeSelect.addEventListener('change', function() {
    if (this.value === 'filme') {
        camposExtras.innerHTML = `
            <input type="text" id="media-progresso" placeholder="Minuto que parou (ex: 1h 20m)" style="flex: 1;">
        `;
    } else {
        camposExtras.innerHTML = `
            <input type="text" id="media-temp" placeholder="Temporada (ex: T2)" style="flex: 1;">
            <input type="text" id="media-ep" placeholder="Episódio (ex: Ep 5)" style="flex: 1;">
        `;
    }
});

let minhasMaratonas = JSON.parse(localStorage.getItem('minhasMaratonas')) || [];

document.addEventListener('DOMContentLoaded', function() {
    renderizarEstantes();
});

if (mediaForm) {
    mediaForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const titulo = document.getElementById('media-title').value.trim();
        const poster = document.getElementById('media-poster').value.trim();
        const tipo = mediaTypeSelect.value;
        const rating = document.getElementById('media-rating').value;
        
        let progressoInfo = "";

        if (tipo === 'filme') {
            const minuto = document.getElementById('media-progresso').value.trim();
            progressoInfo = minuto ? `Parou em: ${minuto}` : 'Não iniciado';
        } else {
            const temp = document.getElementById('media-temp').value.trim();
            const ep = document.getElementById('media-ep').value.trim();
            progressoInfo = `${temp || 'T1'} • ${ep || 'Ep 1'}`;
        }

        if (titulo !== "" && poster !== "") {
            const novaMidia = { titulo, poster, tipo, progressoInfo, rating };
            minhasMaratonas.push(novaMidia);
            
            salvarNoLocalStorage();
            renderizarEstantes();
            mediaForm.reset();
        }
    });
}

function salvarNoLocalStorage() {
    localStorage.setItem('minhasMaratonas', JSON.stringify(minhasMaratonas));
}

function renderizarEstantes() {
    filmesGrid.innerHTML = '';
    seriesGrid.innerHTML = '';

    minhasMaratonas.forEach((midia, index) => {
        const card = document.createElement('div');
        card.classList.add('media-card');

        card.innerHTML = `
            <div class="poster-container">
                <img src="${midia.poster}" alt="${midia.titulo}" onerror="this.src='https://via.placeholder.com/200x300?text=Erro+na+Imagem'">
                
                <!-- Informações que aparecem ao passar o mouse (Hover) -->
                <div class="card-overlay">
                    <h4>${midia.titulo}</h4>
                    <p class="overlay-progresso">📍 ${midia.progressoInfo}</p>
                    <p class="overlay-rating">${midia.rating}</p>
                    <button onclick="removerMidia(${index})" class="btn-remove">Remover da Estante</button>
                </div>
            </div>
        `;

        if (midia.tipo === 'filme') {
            filmesGrid.appendChild(card);
        } else {
            seriesGrid.appendChild(card);
        }
    });
}

function removerMidia(index) {
    minhasMaratonas.splice(index, 1);
    salvarNoLocalStorage();
    renderizarEstantes();
}