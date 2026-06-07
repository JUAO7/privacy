// Função para alternar visibilidade de planos
function togglePromotions() {
    const promotions = document.getElementById('promotions');
    const chevron = document.querySelector('.chevron');
    
    promotions.classList.toggle('expanded');
    promotions.classList.toggle('collapsed');
    
    if (promotions.classList.contains('expanded')) {
        chevron.style.transform = 'rotate(0deg)';
    } else {
        chevron.style.transform = 'rotate(180deg)';
    }
}

// Função para alternar entre abas
function switchTab(tabId) {
    // Remove a classe active de todos os botões e conteúdos
    document.querySelectorAll('.tab-button').forEach(btn => {
        btn.classList.remove('active');
    });
    
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    
    // Adiciona a classe active no botão clicado
    event.currentTarget.classList.add('active');
    
    // Mostra o conteúdo correspondente
    document.getElementById(`${tabId}-content`).classList.add('active');
}

// Aceitar cookies
function acceptCookies() {
    document.getElementById('cookieConsent').style.display = 'none';
}

// Inicialização quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', function() {
    // Configurar toggle de promoções
    const togglePromotionsBtn = document.getElementById('togglePromotions');
    if (togglePromotionsBtn) {
        togglePromotionsBtn.addEventListener('click', togglePromotions);
    }
    
    // Configurar botões de tab
    document.querySelectorAll('.tab-button').forEach(button => {
        button.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            if (tabId) {
                switchTab(tabId);
            }
        });
    });
    
    // Configurar botão de cookies
    const acceptCookiesBtn = document.getElementById('acceptCookies');
    if (acceptCookiesBtn) {
        acceptCookiesBtn.addEventListener('click', acceptCookies);
    }
    
    // Fechar cookies após 5 segundos
    setTimeout(() => {
        const cookieConsent = document.getElementById('cookieConsent');
        if (cookieConsent) {
            cookieConsent.style.opacity = '0';
            setTimeout(() => {
                cookieConsent.style.display = 'none';
            }, 500);
        }
    }, 5000);
});