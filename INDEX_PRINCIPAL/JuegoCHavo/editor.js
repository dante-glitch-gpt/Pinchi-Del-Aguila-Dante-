// Editor de texto
document.addEventListener('DOMContentLoaded', function() {
    const editor = document.getElementById('editor');
    const saveBtn = document.getElementById('save-btn');
    const clearBtn = document.getElementById('clear-btn');
    const loadBtn = document.getElementById('load-btn');
    const status = document.getElementById('editor-status');

    // Función para mostrar estado
    function showStatus(message, isError = false) {
        status.textContent = message;
        status.className = 'status';
        status.classList.add(isError ? 'error' : 'success');
        
        setTimeout(() => {
            status.textContent = '';
            status.className = 'status';
        }, 3000);
    }

    // Guardar contenido
    saveBtn.addEventListener('click', function() {
        const content = editor.value;
        
        if (content.trim() === '') {
            showStatus('No hay contenido para guardar', true);
            return;
        }
        
        try {
            localStorage.setItem('editorContent', content);
            showStatus('Contenido guardado correctamente');
        } catch (e) {
            showStatus('Error al guardar el contenido', true);
            console.error(e);
        }
    });

    // Cargar contenido
    loadBtn.addEventListener('click', function() {
        try {
            const savedContent = localStorage.getItem('editorContent');
            
            if (savedContent) {
                editor.value = savedContent;
                showStatus('Contenido cargado correctamente');
            } else {
                showStatus('No hay contenido guardado', true);
            }
        } catch (e) {
            showStatus('Error al cargar el contenido', true);
            console.error(e);
        }
    });

    // Limpiar editor
    clearBtn.addEventListener('click', function() {
        if (editor.value.trim() !== '') {
            if (confirm('¿Estás seguro de que quieres borrar el contenido?')) {
                editor.value = '';
                showStatus('Contenido borrado');
            }
        } else {
            showStatus('El editor ya está vacío', true);
        }
    });

    // Cargar contenido automáticamente al iniciar (si existe)
    window.addEventListener('load', function() {
        try {
            const savedContent = localStorage.getItem('editorContent');
            if (savedContent) {
                editor.value = savedContent;
            }
        } catch (e) {
            console.error('Error al cargar contenido guardado:', e);
        }
    });
});