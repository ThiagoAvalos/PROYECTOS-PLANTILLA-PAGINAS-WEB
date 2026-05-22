// Manejo de Formularios y Notificaciones Toast
document.addEventListener('DOMContentLoaded', () => {
    
    const toast = document.getElementById('toast');
    const toastMsg = toast.querySelector('.toast-message');
    let toastTimeout;

    // Función para mostrar Toast
    const showToast = (message) => {
        toastMsg.textContent = message;
        toast.classList.add('show');
        
        clearTimeout(toastTimeout);
        toastTimeout = setTimeout(() => {
            toast.classList.remove('show');
        }, 4000);
    };

    // Handler genérico de submit
    const handleFormSubmit = (e, successMessage) => {
        e.preventDefault();
        const form = e.target;
        const input = form.querySelector('input');
        
        if (input && input.value.trim() !== '') {
            // Simulamos petición de red
            const btn = form.querySelector('button');
            const originalText = btn.textContent;
            btn.textContent = 'Enviando...';
            btn.disabled = true;

            setTimeout(() => {
                showToast(successMessage);
                form.reset();
                btn.textContent = originalText;
                btn.disabled = false;
            }, 800);
        }
    };

    // Registrar formularios
    const heroForm = document.getElementById('hero-form');
    if (heroForm) {
        heroForm.addEventListener('submit', (e) => 
            handleFormSubmit(e, 'Solicitud recibida. Te contactaremos en breve.'));
    }

    const magnetForm = document.getElementById('magnet-form');
    if (magnetForm) {
        magnetForm.addEventListener('submit', (e) => 
            handleFormSubmit(e, '¡Revisa tu bandeja! Guía de seguridad enviada.'));
    }

    const ctaForm = document.getElementById('cta-form');
    if (ctaForm) {
        ctaForm.addEventListener('submit', (e) => 
            handleFormSubmit(e, 'Número registrado. Un especialista te llamará ahora.'));
    }
});