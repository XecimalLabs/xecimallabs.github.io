// Datos de Aplicaciones/Proyectos de Xecimal Labs
const appsData = [
    {
        id: 0,
        title: "Xecimal Code Studio",
        category: "Herramientas",
        type: "herramientas",
        price: "Gratis",
        icon: "fa-code",
        bgGradient: "from-blue-600 to-cyan-500",
        description: "Entorno de desarrollo rápido totalmente funcional cliente-servidor basado en la web para prototipado acelerado de aplicaciones web modernas."
    },
    {
        id: 1,
        title: "X-Matrix Visualizer",
        category: "Proyectos",
        type: "juegos",
        price: "Gratis",
        icon: "fa-network-wired",
        bgGradient: "from-purple-600 to-indigo-600",
        description: "Herramienta de visualización gráfica en 3D para análisis de nodos y procesamiento de estructuras matemáticas complejas."
    },
    {
        id: 2,
        title: "Quantum Terminal",
        category: "Herramientas",
        type: "herramientas",
        price: "Gratis",
        icon: "fa-terminal",
        bgGradient: "from-emerald-600 to-teal-500",
        description: "Consola interactiva ligera embebible para la ejecución simulada de comandos y automatización de tareas en proyectos."
    },
    {
        id: 3,
        title: "CyberRunner 2D",
        category: "Juegos",
        type: "juegos",
        price: "Gratis",
        icon: "fa-gamepad",
        bgGradient: "from-pink-600 to-rose-500",
        description: "Un minijuego de plataformas arcade estilo retro diseñado con Canvas HTML5 directo y efectos de iluminación synthwave."
    },
    {
        id: 4,
        title: "Xecimal Palette FX",
        category: "Herramientas",
        type: "herramientas",
        price: "Gratis",
        icon: "fa-palette",
        bgGradient: "from-amber-500 to-orange-600",
        description: "Generador inteligente de paletas de color compatibles con Fluent Design y Tailwind CSS con previsualización en tiempo real."
    },
    {
        id: 5,
        title: "Lab Audio Synth",
        category: "Juegos",
        type: "juegos",
        price: "Gratis",
        icon: "fa-sliders",
        bgGradient: "from-violet-600 to-purple-800",
        description: "Sintetizador Web Audio interactivo para la creación de efectos de sonido procedurales para videojuegos e interfaces."
    }
];

// =============================================
// SISTEMA DE VOTOS (localStorage)
// =============================================

const VOTES_KEY = 'xecimal_app_votes_v2';
let currentModalAppId = null;

function initVoteSystem() {
    if (!localStorage.getItem(VOTES_KEY)) {
        const initialData = {};
        appsData.forEach(app => {
            initialData[app.id] = {
                votes: [],
                userVote: null
            };
        });
        localStorage.setItem(VOTES_KEY, JSON.stringify(initialData));
    }
}

function getVotesData() {
    return JSON.parse(localStorage.getItem(VOTES_KEY) || '{}');
}

function getAppRating(appId) {
    const data = getVotesData();
    const appData = data[appId];
    if (!appData || appData.votes.length === 0) {
        return { average: 0, totalVotes: 0, userVote: null };
    }
    const sum = appData.votes.reduce((a, b) => a + b, 0);
    return {
        average: Math.round((sum / appData.votes.length) * 10) / 10,
        totalVotes: appData.votes.length,
        userVote: appData.userVote
    };
}

function voteApp(appId, stars) {
    const data = getVotesData();
    if (!data[appId]) {
        data[appId] = { votes: [], userVote: null };
    }

    // Si el usuario ya votó, reemplazar su voto anterior
    if (data[appId].userVote !== null) {
        const oldVoteIndex = data[appId].votes.lastIndexOf(data[appId].userVote);
        if (oldVoteIndex !== -1) {
            data[appId].votes.splice(oldVoteIndex, 1);
        }
    }

    data[appId].votes.push(stars);
    data[appId].userVote = stars;
    localStorage.setItem(VOTES_KEY, JSON.stringify(data));

    // Re-renderizar catálogo con nuevos ratings
    renderCatalog(document.getElementById('searchInput').value || '');

    // Actualizar modal si está abierto
    if (!document.getElementById('appModal').classList.contains('hidden')) {
        updateModalRating(appId);
    }

    showToast(`¡Calificaste con ${stars} estrella${stars > 1 ? 's' : ''}!`);
}

// =============================================
// ESTRELLAS INTERACTIVAS DEL MODAL
// =============================================

function updateModalRating(appId) {
    const { average, totalVotes, userVote } = getAppRating(appId);

    // Actualizar rating en el header del modal
    const modalRating = document.getElementById('modalRating');
    modalRating.innerHTML = Array(5).fill(0).map((_, i) =>
        `<i class="fa-solid fa-star ${i < Math.floor(average) ? 'text-amber-400' : 'text-slate-600'} text-xs"></i>`
    ).join('') + `<span class="ml-1 text-slate-300 font-medium">${average}</span><span class="text-slate-500 text-[10px] ml-1">(${totalVotes})</span>`;

    // Renderizar estrellas interactivas para votar
    const voteStars = document.getElementById('modalVoteStars');
    voteStars.innerHTML = Array(5).fill(0).map((_, i) => {
        const starNum = i + 1;
        const isActive = userVote !== null && i < userVote;
        return `<button onclick="event.stopPropagation(); voteApp(${appId}, ${starNum})"
                    onmouseenter="previewStars(${starNum})"
                    onmouseleave="resetStarPreview()"
                    class="vote-star transition-all duration-150 hover:scale-125 ${isActive ? 'text-amber-400' : 'text-slate-600'}"
                    data-star="${starNum}" title="${starNum} estrella${starNum > 1 ? 's' : ''}">
                    <i class="fa-solid fa-star"></i>
                </button>`;
    }).join('');

    // Texto informativo del voto
    const voteInfo = document.getElementById('modalVoteInfo');
    if (userVote !== null) {
        voteInfo.textContent = `Tu voto: ${userVote} estrella${userVote > 1 ? 's' : ''} · Puedes cambiar tu voto`;
        voteInfo.className = 'text-xs text-blue-400/70 mt-2';
    } else {
        voteInfo.textContent = 'Haz clic en las estrellas para calificar esta aplicación';
        voteInfo.className = 'text-xs text-slate-500 mt-2';
    }
}

function previewStars(upTo) {
    const stars = document.querySelectorAll('.vote-star');
    stars.forEach((star, i) => {
        if (i < upTo) {
            star.classList.add('text-amber-400');
            star.classList.remove('text-slate-600');
        } else {
            star.classList.remove('text-amber-400');
            star.classList.add('text-slate-600');
        }
    });
}

function resetStarPreview() {
    if (currentModalAppId === null) return;
    const { userVote } = getAppRating(currentModalAppId);
    const stars = document.querySelectorAll('.vote-star');
    stars.forEach((star, i) => {
        if (userVote !== null && i < userVote) {
            star.classList.add('text-amber-400');
            star.classList.remove('text-slate-600');
        } else {
            star.classList.remove('text-amber-400');
            star.classList.add('text-slate-600');
        }
    });
}

// =============================================
// INICIALIZACIÓN
// =============================================

document.addEventListener('DOMContentLoaded', () => {
    initVoteSystem();
    renderCatalog();
    setupSearch();
});

// =============================================
// RENDERIZADO DEL CATÁLOGO
// =============================================

function renderCatalog(filterText = '') {
    const gridDestacados = document.getElementById('gridDestacados');
    const gridHerramientas = document.getElementById('gridHerramientas');
    const gridJuegos = document.getElementById('gridJuegos');

    gridDestacados.innerHTML = '';
    gridHerramientas.innerHTML = '';
    gridJuegos.innerHTML = '';

    const filteredApps = appsData.filter(app =>
        app.title.toLowerCase().includes(filterText.toLowerCase()) ||
        app.description.toLowerCase().includes(filterText.toLowerCase())
    );

    // Top 4 mejores calificadas para "Destacados"
    const sortedByRating = [...filteredApps].sort((a, b) => {
        return getAppRating(b.id).average - getAppRating(a.id).average;
    });
    const top4 = sortedByRating.slice(0, 4);

    top4.forEach(app => {
        gridDestacados.innerHTML += createCardHTML(app);
    });

    filteredApps.forEach(app => {
        const cardHTML = createCardHTML(app);
        if (app.type === 'herramientas') gridHerramientas.innerHTML += cardHTML;
        if (app.type === 'juegos') gridJuegos.innerHTML += cardHTML;
    });
}

// Generar HTML para cada tarjeta
function createCardHTML(app) {
    const { average, totalVotes } = getAppRating(app.id);
    const stars = Array(5).fill(0).map((_, i) =>
        `<i class="fa-solid fa-star ${i < Math.floor(average) ? 'text-amber-400' : 'text-slate-600'} text-xs"></i>`
    ).join('');

    return `
        <div onclick="openModal(${app.id})" class="fluent-card rounded-xl p-4 flex flex-col justify-between cursor-pointer group">
            <div class="space-y-3">
                <div class="flex items-center gap-3">
                    <div class="w-12 h-12 rounded-xl bg-gradient-to-tr ${app.bgGradient} flex items-center justify-center text-xl text-white shadow-md group-hover:scale-105 transition-transform duration-200">
                        <i class="fa-solid ${app.icon}"></i>
                    </div>
                    <div class="overflow-hidden">
                        <h3 class="font-semibold text-slate-100 truncate text-sm group-hover:text-blue-400 transition-colors">${app.title}</h3>
                        <span class="text-xs text-slate-400 block">${app.category}</span>
                    </div>
                </div>
                <p class="text-xs text-slate-300 line-clamp-2 leading-relaxed">${app.description}</p>
            </div>

            <div class="mt-4 pt-3 border-t border-slate-800/60 flex items-center justify-between">
                <div class="flex items-center gap-1">
                    ${stars}
                    <span class="text-[10px] text-slate-400 ml-1 font-medium">${average}</span>
                    <span class="text-[10px] text-slate-500">(${totalVotes})</span>
                </div>
                <span class="text-xs font-semibold px-2.5 py-1 rounded-md bg-blue-500/10 text-blue-400 border border-blue-500/20 group-hover:bg-blue-600 group-hover:text-white transition-all">
                    ${app.price}
                </span>
            </div>
        </div>
    `;
}

// =============================================
// FILTROS LATERALES
// =============================================

function filterCategory(category) {
    const sections = document.querySelectorAll('.app-section');
    const buttons = document.querySelectorAll('.sidebar-btn');

    buttons.forEach(btn => {
        btn.classList.remove('active', 'text-blue-400', 'bg-blue-500/10', 'border', 'border-blue-500/20');
        btn.classList.add('text-slate-400');
    });

    // Resaltar botón seleccionado
    event.currentTarget.classList.add('active', 'text-blue-400', 'bg-blue-500/10', 'border', 'border-blue-500/20');

    sections.forEach(sec => {
        if (category === 'all' || sec.dataset.section === category) {
            sec.style.display = 'block';
        } else {
            sec.style.display = 'none';
        }
    });
}

// =============================================
// BUSCADOR
// =============================================

function setupSearch() {
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', (e) => {
        renderCatalog(e.target.value);
    });
}

// =============================================
// CONTROL DEL MODAL
// =============================================

function openModal(appId) {
    const app = appsData.find(a => a.id === appId);
    if (!app) return;

    currentModalAppId = appId;

    document.getElementById('modalTitle').textContent = app.title;
    document.getElementById('modalCategory').textContent = app.category;
    document.getElementById('modalDescription').textContent = app.description;
    document.getElementById('modalPrice').textContent = app.price;

    const modalIcon = document.getElementById('modalIcon');
    modalIcon.className = `w-20 h-20 rounded-2xl bg-gradient-to-tr ${app.bgGradient} flex items-center justify-center text-4xl text-white shadow-xl flex-shrink-0`;
    modalIcon.innerHTML = `<i class="fa-solid ${app.icon}"></i>`;

    // Renderizar rating y estrellas interactivas
    updateModalRating(appId);

    // Resetear botón de instalar
    const btn = document.getElementById('modalActionBtn');
    btn.disabled = false;
    btn.innerHTML = `<i class="fa-solid fa-download"></i> <span>Obtener / Instalar</span>`;
    btn.classList.remove('bg-emerald-600');
    btn.classList.add('bg-blue-600', 'hover:bg-blue-500');

    const modal = document.getElementById('appModal');
    const content = document.getElementById('modalContent');

    modal.classList.remove('hidden');
    setTimeout(() => {
        content.classList.remove('scale-95', 'opacity-0');
        content.classList.add('scale-100', 'opacity-100');
    }, 10);
}

function closeModal() {
    const modal = document.getElementById('appModal');
    const content = document.getElementById('modalContent');

    currentModalAppId = null;

    content.classList.remove('scale-100', 'opacity-100');
    content.classList.add('scale-95', 'opacity-0');
    setTimeout(() => {
        modal.classList.add('hidden');
    }, 200);
}

// =============================================
// SIMULACIÓN DE INSTALACIÓN
// =============================================

function simularInstalacion() {
    const btn = document.getElementById('modalActionBtn');
    btn.disabled = true;
    btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> <span>Obteniendo...</span>`;

    setTimeout(() => {
        btn.disabled = false;
        btn.innerHTML = `<i class="fa-solid fa-check"></i> <span>Instalado</span>`;
        btn.classList.remove('bg-blue-600', 'hover:bg-blue-500');
        btn.classList.add('bg-emerald-600');

        showToast("¡Proyecto/App lista para usarse!");
    }, 1500);
}

// =============================================
// TOAST DE NOTIFICACIÓN
// =============================================

function showToast(message) {
    const toast = document.getElementById('toast');
    document.getElementById('toastMsg').textContent = message;
    toast.classList.remove('hidden');
    setTimeout(() => {
        toast.classList.add('hidden');
    }, 3000);
}
