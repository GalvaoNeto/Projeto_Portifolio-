// Função para mostrar notificações
function showNotification(message) {
    const toast = document.createElement('div');
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        bottom: 30px;
        left: 50%;
        transform: translateX(-50%);
        background: #0a1928;
        color: #3498db;
        padding: 12px 24px;
        border-radius: 40px;
        font-size: 0.85rem;
        font-family: 'Segoe UI', sans-serif;
        border: 1px solid #3498db;
        z-index: 1000;
        box-shadow: 0 5px 20px rgba(0,0,0,0.3);
        white-space: nowrap;
    `;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transition = 'opacity 0.3s';
        setTimeout(() => toast.remove(), 300);
    }, 2500);
}

// Clique no título
document.querySelector('.hypermedia-title h1').addEventListener('click', () => {
    showNotification('👋 Olá! Obrigado por visitar meu portfólio!');
});

// Clique nos links sociais
document.querySelectorAll('.social-link').forEach(link => {
    link.addEventListener('click', () => {
        showNotification('🔗 Redirecionando...');
    });
});

// Clique nos projetos
document.querySelectorAll('.project-link').forEach(link => {
    link.addEventListener('click', () => {
        showNotification('📁 Abrindo projeto...');
    });
});

// Animação de entrada
document.querySelector('.hypermedia-title').style.opacity = '0';
document.querySelector('.business-card').style.opacity = '0';

setTimeout(() => {
    document.querySelector('.hypermedia-title').style.transition = 'all 0.6s ease';
    document.querySelector('.hypermedia-title').style.opacity = '1';
    document.querySelector('.business-card').style.transition = 'all 0.6s ease 0.2s';
    document.querySelector('.business-card').style.opacity = '1';
}, 100);