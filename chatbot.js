// Open chatbot when button is clicked
document.getElementById('chatbot-btn').addEventListener('click', function() {
    const sidebar = document.getElementById('chatbot-sidebar');
    const overlay = document.getElementById('chatbot-overlay');
    const video = document.getElementById('chatbot-video');
    
    // Show dark overlay
    overlay.classList.add('show');
    
    // Play chatbot animation video
    video.style.display = 'block';
    video.play();
    
    // When video ends, hide it and show chat
    video.addEventListener('ended', function() {
        video.style.display = 'none';
        sidebar.classList.add('open');
    }, { once: true });
    
    // Backup: if video doesn't play, show chat after 2 seconds
    setTimeout(function() {
        if (!sidebar.classList.contains('open')) {
            video.style.display = 'none';
            sidebar.classList.add('open');
        }
    }, 2000);
});

// Close chatbot
function closeChatbot() {
    const sidebar = document.getElementById('chatbot-sidebar');
    const overlay = document.getElementById('chatbot-overlay');
    
    sidebar.classList.remove('open');
    overlay.classList.remove('show');
}

// Send message
function sendMessage() {
    const input = document.getElementById('chat-input');
    const message = input.value.trim();
    
    if (!message) return;
    
    // Display user message
    addMessage(message, 'user');
    
    // Clear input
    input.value = '';
    
    // Show typing indicator
    showTypingIndicator();
    
    // Get bot response after 1 second
    setTimeout(function() {
        const response = getBotResponse(message);
        hideTypingIndicator();
        addMessage(response, 'bot');
    }, 1000);
}

// Add message to chat
function addMessage(text, type) {
    const messagesContainer = document.getElementById('chat-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = type === 'user' ? 'user-message' : 'bot-message';
    messageDiv.textContent = text;
    messagesContainer.appendChild(messageDiv);
    
    // Scroll to bottom
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Show typing indicator
function showTypingIndicator() {
    const messagesContainer = document.getElementById('chat-messages');
    const typingDiv = document.createElement('div');
    typingDiv.id = 'typing-indicator';
    typingDiv.className = 'bot-message typing-indicator';
    typingDiv.innerHTML = '<span></span><span></span><span></span>';
    messagesContainer.appendChild(typingDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Hide typing indicator
function hideTypingIndicator() {
    const indicator = document.getElementById('typing-indicator');
    if (indicator) {
        indicator.remove();
    }
}

// Get bot response based on keywords
function getBotResponse(message) {
    const lowerMessage = message.toLowerCase();
    
    // Check for keywords and respond
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
        return "Hello! How can I assist you today?";
    }
    
    if (lowerMessage.includes('profile') || lowerMessage.includes('update')) {
        return "To update your profile, go to 'My Profile' section and click 'Save Profile' after making changes. You should update your health metrics monthly.";
    }
    
    if (lowerMessage.includes('bmi')) {
        return "BMI (Body Mass Index) is calculated using your height and weight. It helps assess if you're at a healthy weight. The formula is: weight(kg) ÷ height(m)².";
    }
    
    if (lowerMessage.includes('bpm') || lowerMessage.includes('heart rate')) {
        return "To measure your heart rate (BPM): Place two fingers on your wrist or neck, count beats for 30 seconds, then multiply by 2. Normal resting heart rate is 60-100 BPM.";
    }
    
    if (lowerMessage.includes('routine') || lowerMessage.includes('schedule')) {
        return "Your daily routine is personalized based on your age, BMI, and fitness level. You can view it in the 'Your Daily Routine' section.";
    }
    
    if (lowerMessage.includes('help')) {
        return "I can help you with: updating your profile, understanding BMI and BPM, creating routines, and general health questions. What would you like to know?";
    }
    
    if (lowerMessage.includes('exercise') || lowerMessage.includes('workout')) {
        return "Your exercise recommendations are tailored to your BMI. Check your daily routine for specific activities. Always consult a doctor before starting a new exercise program.";
    }
    
    // Default response
    return "I'm here to help with health monitoring questions! You can ask me about profiles, BMI, BPM, routines, or general health topics.";
}
