const chatBox = document.getElementById('chat-box');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');

async function sendMessage() {
    const message = userInput.value.trim();
    if (!message) return;

    // 1. Append User Message
    appendMessage(message, 'user-message');
    userInput.value = '';

    // 2. Create the loading bubble with the Bouncing Dots animation
    const loadingId = "msg-" + Date.now() + Math.random();
    const loadingDiv = document.createElement('div');
    loadingDiv.className = 'message bot-message';
    loadingDiv.id = loadingId;
    
    // Inject the typing dots HTML
    loadingDiv.innerHTML = `
        <div class="typing">
            <span></span>
            <span></span>
            <span></span>
        </div>`;
    
    chatBox.appendChild(loadingDiv);
    chatBox.scrollTop = chatBox.scrollHeight;

    try {
        // 3. Fetch data from Spring Boot backend
        const response = await fetch(`http://localhost:8080/api/chat?message=${encodeURIComponent(message)}`);
        const data = await response.text();

        // 4. Find the loading bubble and replace dots with real content
        const botMsgDiv = document.getElementById(loadingId);
        botMsgDiv.innerHTML = marked.parse(data);
        Prism.highlightAllUnder(botMsgDiv);

    } catch (error) {
        // Handle errors by replacing dots with an error message
        const errorDiv = document.getElementById(loadingId);
        if (errorDiv) {
            errorDiv.innerText = "Error: Backend not responding.";
        }
    }
}

function appendMessage(text, className) {
    const id = "msg-" + Date.now() + Math.random(); 
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ${className}`; 
    msgDiv.id = id;
    msgDiv.innerText = text;
    
    chatBox.appendChild(msgDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
    return id;
}

sendBtn.addEventListener('click', sendMessage);
userInput.addEventListener('keypress', (e) => { 
    if (e.key === 'Enter') sendMessage(); 
});