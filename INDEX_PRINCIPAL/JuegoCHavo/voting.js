// Simulador de votación con gráficos - VERSION CORREGIDA
document.addEventListener('DOMContentLoaded', function() {
    const voteBtn = document.getElementById('vote-btn');
    let chart = null;
    
    // Inicializar resultados si no existen - SOLO LENGUAJES DE PROGRAMACIÓN
    if (!localStorage.getItem('pollResults')) {
        const initialResults = {
            'JavaScript': 0,
            'Python': 0,
            'Java': 0,
            'C#': 0,
            'PHP': 0,
            'C++': 0,
            'Ruby': 0,
            'Go': 0
        };
        localStorage.setItem('pollResults', JSON.stringify(initialResults));
    }
    
    // Función para obtener resultados
    function getResults() {
        return JSON.parse(localStorage.getItem('pollResults'));
    }
    
    // Función para guardar resultados
    function saveResults(results) {
        localStorage.setItem('pollResults', JSON.stringify(results));
    }
    
    // Función para actualizar gráfico
    function updateChart() {
        const results = getResults();
        const labels = Object.keys(results);
        const data = Object.values(results);
        const totalVotes = data.reduce((sum, value) => sum + value, 0);
        
        const ctx = document.getElementById('results-chart');
        
        if (!ctx) {
            console.error('No se encontró el elemento canvas para el gráfico');
            return;
        }
        
        // Destruir gráfico anterior si existe
        if (chart) {
            chart.destroy();
        }
        
        // Crear nuevo gráfico con configuración mejorada
        chart = new Chart(ctx.getContext('2d'), {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Número de Votos',
                    data: data,
                    backgroundColor: [
                        'rgba(255, 99, 132, 0.8)',
                        'rgba(54, 162, 235, 0.8)',
                        'rgba(255, 206, 86, 0.8)',
                        'rgba(75, 192, 192, 0.8)',
                        'rgba(153, 102, 255, 0.8)',
                        'rgba(255, 159, 64, 0.8)',
                        'rgba(199, 199, 199, 0.8)',
                        'rgba(83, 102, 255, 0.8)'
                    ],
                    borderColor: [
                        'rgba(255, 99, 132, 1)',
                        'rgba(54, 162, 235, 1)',
                        'rgba(255, 206, 86, 1)',
                        'rgba(75, 192, 192, 1)',
                        'rgba(153, 102, 255, 1)',
                        'rgba(255, 159, 64, 1)',
                        'rgba(199, 199, 199, 1)',
                        'rgba(83, 102, 255, 1)'
                    ],
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            precision: 0,
                            callback: function(value) {
                                if (value % 1 === 0) {
                                    return value;
                                }
                            }
                        },
                        title: {
                            display: true,
                            text: 'Número de Votos'
                        }
                    },
                    x: {
                        title: {
                            display: true,
                            text: 'Lenguajes de Programación'
                        }
                    }
                },
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                const value = context.raw;
                                const percentage = totalVotes > 0 ? ((value / totalVotes) * 100).toFixed(1) : 0;
                                return `Votos: ${value} (${percentage}%)`;
                            }
                        }
                    },
                    title: {
                        display: true,
                        text: `Resultados de la Encuesta - Total de Votos: ${totalVotes}`,
                        font: {
                            size: 16,
                            weight: 'bold'
                        },
                        padding: 20
                    }
                },
                animation: {
                    duration: 1000,
                    easing: 'easeOutQuart'
                }
            }
        });
    }
    
    // Función para votar - PERMITE MÚLTIPLES VOTOS
    function vote() {
        const selectedOption = document.querySelector('input[name="poll"]:checked');
        
        if (!selectedOption) {
            alert('Por favor, selecciona una opción antes de votar.');
            return;
        }
        
        const optionValue = selectedOption.value;
        const results = getResults();
        
        // Incrementar el voto
        results[optionValue]++;
        saveResults(results);
        
        // Mostrar mensaje de confirmación
        const totalVotes = Object.values(results).reduce((sum, value) => sum + value, 0);
        alert(`¡Voto registrado para ${optionValue}!\nTotal de votos: ${totalVotes}`);
        
        // Actualizar el gráfico inmediatamente
        updateChart();
        
        // NO deseleccionar la opción - permitir votar otra vez con la misma selección
    }
    
    // Función para limpiar votos
    function clearVotes() {
        if (confirm('¿Estás seguro de que quieres borrar todos los votos?')) {
            const initialResults = {
                'JavaScript': 0,
                'Python': 0,
                'Java': 0,
                'C#': 0,
                'PHP': 0,
                'C++': 0,
                'Ruby': 0,
                'Go': 0
            };
            saveResults(initialResults);
            updateChart();
            alert('Todos los votos han sido eliminados.');
        }
    }
    
    // Event listener para el botón de votar
    voteBtn.addEventListener('click', vote);
    
    // Agregar botón para limpiar votos
    const clearBtn = document.createElement('button');
    clearBtn.textContent = 'Limpiar Todos los Votos';
    clearBtn.id = 'clear-votes-btn';
    clearBtn.style.cssText = `
        display: block;
        margin: 10px auto;
        background: linear-gradient(to right, #e74c3c, #c0392b);
        color: white;
        border: none;
        padding: 0.8rem 1.5rem;
        border-radius: 30px;
        cursor: pointer;
        font-weight: bold;
        transition: all 0.3s;
    `;
    clearBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-2px)';
        this.style.boxShadow = '0 4px 8px rgba(0,0,0,0.2)';
    });
    clearBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = 'none';
    });
    clearBtn.addEventListener('click', clearVotes);
    
    // Insertar el botón después del botón de votar
    voteBtn.parentNode.insertBefore(clearBtn, voteBtn.nextSibling);
    
    // Asegurarse de que el canvas esté listo antes de crear el gráfico
    function initializeChart() {
        const canvas = document.getElementById('results-chart');
        if (canvas) {
            updateChart();
        } else {
            console.error('Canvas no encontrado, reintentando...');
            setTimeout(initializeChart, 100);
        }
    }
    
    // Inicializar el gráfico cuando la página cargue
    window.addEventListener('load', initializeChart);
    
    // También actualizar el gráfico cuando se cambie a la pestaña de votación
    document.getElementById('tab-voting').addEventListener('click', function() {
        setTimeout(updateChart, 300);
    });
    
    // Actualizar el gráfico periódicamente por si hay cambios desde otra pestaña
    setInterval(updateChart, 2000);
});