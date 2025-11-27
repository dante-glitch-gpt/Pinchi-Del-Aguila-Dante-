// Chat simulado
document.addEventListener('DOMContentLoaded', function() {
    const chatMessages = document.getElementById('chat-messages');
    const userInput = document.getElementById('user-input');
    const sendButton = document.getElementById('send-button');

    // Respuestas automáticas
    const responses = {
        'hola': ['¡Hola! ¿Cómo estás?', '¡Hola! Encantado de verte', '¡Hola! ¿En qué puedo ayudarte?'],
        'como estas': ['Estoy bien, gracias por preguntar', '¡Excelente! ¿Y tú?', 'Todo bien por aquí'],
        'que haces': ['Estoy aquí para chatear contigo', 'Navegando por la web', 'Pensando en respuestas inteligentes'],
        'como te llamas': ['Soy un bot de chat', 'Puedes llamarme ChatBot', 'No tengo nombre, soy solo un programa'],
        'adios': ['¡Hasta luego!', '¡Que tengas un buen día!', '¡Adiós! Fue un gusto hablar contigo'],
        'default': ['No estoy seguro de entender', '¿Podrías reformular eso?', 'Interesante, ¿puedes contarme más?']
    };

    // Función para agregar mensaje al chat
    function addMessage(message, isUser = false) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message');
        messageDiv.classList.add(isUser ? 'user-message' : 'bot-message');
        
        const strong = document.createElement('strong');
        strong.textContent = isUser ? 'Tú: ' : 'Bot: ';
        
        messageDiv.appendChild(strong);
        messageDiv.appendChild(document.createTextNode(message));
        
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Función para obtener respuesta del bot
    function getBotResponse(userMessage) {
        const lowerMessage = userMessage.toLowerCase();
        
        for (const key in responses) {
            if (lowerMessage.includes(key)) {
                const possibleResponses = responses[key];
                return possibleResponses[Math.floor(Math.random() * possibleResponses.length)];
            }
        }
        
        // Respuesta por defecto si no coincide con ninguna clave
        const defaultResponses = responses['default'];
        return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
    }

    // Función para enviar mensaje
    function sendMessage() {
        const message = userInput.value.trim();
        
        if (message) {
            addMessage(message, true);
            userInput.value = '';
            
            // Simular tiempo de respuesta del bot
            setTimeout(() => {
                const botResponse = getBotResponse(message);
                addMessage(botResponse);
            }, 1000);
        }
    }

    // Event listeners
    sendButton.addEventListener('click', sendMessage);
    
    userInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
});