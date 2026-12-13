// =============================================
// DATOS DE MÉTODOS DE PAGO / COLABORACIÓN
// =============================================
// Edita estos valores con tus datos reales de pago.

const paymentMethodsData = [
    {
        id: 'binance-pay',
        name: 'Binance Pay',
        subtitle: 'Transferencia instantánea sin comisiones',
        category: 'crypto',
        badge: 'Recomendado',
        badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
        icon: 'fa-brands fa-bitcoin',
        bgGradient: 'from-amber-500 to-yellow-500',
        fields: [
            { label: 'Binance Pay ID', value: '123456789' },
            { label: 'Usuario / Alias', value: 'XecimalLabs' },
            { label: 'Monedas aceptadas', value: 'USDT, USDC, BNB, BTC', copyable: false }
        ],
        note: 'Envía desde tu app de Binance usando Pay ID sin pagar comisiones de red.'
    },
    {
        id: 'paypal',
        name: 'PayPal',
        subtitle: 'Pago internacional con tarjeta o saldo',
        category: 'digital',
        badge: 'Internacional',
        badgeColor: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
        icon: 'fa-brands fa-paypal',
        bgGradient: 'from-blue-600 to-sky-500',
        fields: [
            { label: 'Correo PayPal', value: 'pagos@xecimallabs.com' },
            { label: 'Enlace directo', value: 'https://paypal.me/xecimallabs' }
        ],
        actionUrl: 'https://paypal.me/xecimallabs',
        actionLabel: 'Abrir PayPal.me',
        note: 'Puedes enviar el monto que desees como apoyo al desarrollo.'
    },
    {
        id: 'usdt-bep20',
        name: 'USDT (Red BEP20)',
        subtitle: 'BNB Smart Chain (BSC)',
        category: 'crypto',
        badge: 'BEP20',
        badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
        icon: 'fa-solid fa-coins',
        bgGradient: 'from-emerald-600 to-teal-500',
        fields: [
            { label: 'Dirección de Billetera', value: '0x0000000000000000000000000000000000000000' },
            { label: 'Red', value: 'BNB Smart Chain (BEP20)', copyable: false }
        ],
        note: 'Verifica que la red seleccionada sea BEP20 antes de confirmar.'
    },
    {
        id: 'usdt-trc20',
        name: 'USDT (Red TRC20)',
        subtitle: 'Red Tron',
        category: 'crypto',
        badge: 'TRC20',
        badgeColor: 'bg-teal-500/20 text-teal-300 border-teal-500/30',
        icon: 'fa-solid fa-wallet',
        bgGradient: 'from-teal-600 to-cyan-600',
        fields: [
            { label: 'Dirección de Billetera', value: 'T000000000000000000000000000000000' },
            { label: 'Red', value: 'Tron (TRC20)', copyable: false }
        ],
        note: 'Asegúrate de usar la red TRC20 para evitar pérdida de fondos.'
    },
    {
        id: 'github-sponsors',
        name: 'GitHub Sponsors',
        subtitle: 'Patrocinio mensual o único',
        category: 'sponsors',
        badge: 'Open Source',
        badgeColor: 'bg-pink-500/20 text-pink-300 border-pink-500/30',
        icon: 'fa-brands fa-github',
        bgGradient: 'from-slate-700 to-slate-900',
        fields: [
            { label: 'Perfil GitHub', value: 'https://github.com/sponsors/xecimallabs' }
        ],
        actionUrl: 'https://github.com/sponsors/xecimallabs',
        actionLabel: 'Ir a GitHub Sponsors',
        note: 'Ideal para colaboradores recurrentes y empresas que usan nuestras herramientas.'
    },
    {
        id: 'kofi',
        name: 'Ko-fi / Cafecito',
        subtitle: 'Invítanos un café simbólico',
        category: 'sponsors',
        badge: 'Rápido',
        badgeColor: 'bg-rose-500/20 text-rose-300 border-rose-500/30',
        icon: 'fa-solid fa-mug-hot',
        bgGradient: 'from-rose-600 to-pink-500',
        fields: [
            { label: 'Enlace Ko-fi', value: 'https://ko-fi.com/xecimallabs' }
        ],
        actionUrl: 'https://ko-fi.com/xecimallabs',
        actionLabel: 'Apoyar en Ko-fi',
        note: 'Aportes pequeños sin necesidad de registro obligatorio.'
    }
];

let toastTimeout = null;

// =============================================
// INICIALIZACIÓN
// =============================================

document.addEventListener('DOMContentLoaded', () => {
    renderPaymentMethods('all');
});

// =============================================
// RENDERIZADO DE MÉTODOS DE PAGO
// =============================================

function renderPaymentMethods(category = 'all') {
    const grid = document.getElementById('paymentMethodsGrid');
    if (!grid) return;

    const filtered = category === 'all'
        ? paymentMethodsData
        : paymentMethodsData.filter(item => item.category === category);

    grid.innerHTML = filtered.map(method => createPaymentCardHTML(method)).join('');
}

function createPaymentCardHTML(method) {
    const fieldsHTML = method.fields.map((field, index) => {
        const isCopyable = field.copyable !== false;
        const safeValue = escapeHtml(field.value);
        const btnId = `copy-${method.id}-${index}`;

        return `
            <div class="rounded-xl bg-slate-900/60 border border-slate-800/90 p-3 flex items-center justify-between gap-3">
                <div class="min-w-0 flex-1">
                    <span class="text-[11px] font-medium text-slate-400 block">${escapeHtml(field.label)}</span>
                    <span class="text-xs sm:text-sm font-mono text-slate-100 block truncate select-all" title="${safeValue}">${safeValue}</span>
                </div>
                ${isCopyable ? `
                    <button id="${btnId}" onclick="copyValue('${escapeJs(field.value)}', '${btnId}')"
                        class="flex-shrink-0 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-blue-600 text-slate-300 hover:text-white border border-slate-700 hover:border-blue-500 text-xs font-medium transition-all flex items-center gap-1.5"
                        title="Copiar ${escapeHtml(field.label)}">
                        <i class="fa-regular fa-copy"></i>
                        <span>Copiar</span>
                    </button>
                ` : ''}
            </div>
        `;
    }).join('');

    const actionHTML = method.actionUrl ? `
        <a href="${escapeHtml(method.actionUrl)}" target="_blank" rel="noopener noreferrer"
            class="mt-2 w-full py-2.5 px-4 rounded-xl bg-blue-600/90 hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20">
            <span>${escapeHtml(method.actionLabel || 'Abrir enlace')}</span>
            <i class="fa-solid fa-arrow-up-right-from-square text-xs"></i>
        </a>
    ` : '';

    return `
        <article class="fluent-card rounded-2xl p-5 flex flex-col justify-between gap-4">
            <div class="space-y-4">
                <!-- Cabecera de tarjeta -->
                <div class="flex items-start justify-between gap-3">
                    <div class="flex items-center gap-3 min-w-0">
                        <div class="w-12 h-12 rounded-xl bg-gradient-to-tr ${method.bgGradient} flex items-center justify-center text-xl text-white shadow-lg flex-shrink-0">
                            <i class="${method.icon}"></i>
                        </div>
                        <div class="min-w-0">
                            <h3 class="font-bold text-white text-base truncate">${escapeHtml(method.name)}</h3>
                            <p class="text-xs text-slate-400 truncate">${escapeHtml(method.subtitle)}</p>
                        </div>
                    </div>
                    <span class="flex-shrink-0 text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${method.badgeColor}">
                        ${escapeHtml(method.badge)}
                    </span>
                </div>

                <!-- Campos de pago -->
                <div class="space-y-2.5">
                    ${fieldsHTML}
                </div>
            </div>

            <div class="pt-3 border-t border-slate-800/60 space-y-2">
                ${method.note ? `<p class="text-xs text-slate-400 leading-relaxed"><i class="fa-solid fa-circle-info text-slate-500 mr-1.5"></i>${escapeHtml(method.note)}</p>` : ''}
                ${actionHTML}
            </div>
        </article>
    `;
}

// =============================================
// FILTROS DE CATEGORÍA
// =============================================

function filterPaymentCategory(category, clickedBtn) {
    const buttons = document.querySelectorAll('.pay-filter-btn');
    buttons.forEach(btn => {
        btn.classList.remove('active', 'bg-blue-600', 'text-white');
        btn.classList.add('bg-slate-800/80', 'text-slate-300');
    });

    if (clickedBtn) {
        clickedBtn.classList.add('active', 'bg-blue-600', 'text-white');
        clickedBtn.classList.remove('bg-slate-800/80', 'text-slate-300');
    }

    renderPaymentMethods(category);
}

// =============================================
// COPIADO AL PORTAPAPELES Y TOAST
// =============================================

async function copyValue(value, btnId) {
    try {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(value);
        } else {
            fallbackCopy(value);
        }

        const btn = document.getElementById(btnId);
        if (btn) {
            const originalHTML = btn.innerHTML;
            btn.innerHTML = `<i class="fa-solid fa-check text-emerald-400"></i><span>Copiado</span>`;
            btn.classList.add('border-emerald-500/50', 'bg-emerald-500/10', 'text-emerald-300');
            setTimeout(() => {
                btn.innerHTML = originalHTML;
                btn.classList.remove('border-emerald-500/50', 'bg-emerald-500/10', 'text-emerald-300');
            }, 1800);
        }

        showToast('¡Dato copiado al portapapeles!');
    } catch {
        showToast('No se pudo copiar automáticamente. Selecciónalo manualmente.');
    }
}

function fallbackCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
}

function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toastMsg');
    if (!toast || !toastMsg) return;

    toastMsg.textContent = message;
    toast.classList.remove('hidden');

    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toast.classList.add('hidden');
    }, 3000);
}

// =============================================
// UTILIDADES DE SEGURIDAD
// =============================================

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function escapeJs(str) {
    return String(str)
        .replace(/\\/g, '\\\\')
        .replace(/'/g, "\\'");
}
