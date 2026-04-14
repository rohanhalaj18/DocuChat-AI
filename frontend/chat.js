document.addEventListener('DOMContentLoaded', () => {
    const fileInput = document.getElementById('pdf-upload');
    const fileNameDisplay = document.getElementById('file-name');
    const processBtn = document.getElementById('process-btn');
    const statusMsg = document.getElementById('upload-status');
    const chatInput = document.getElementById('chat-input');
    const sendBtn = document.getElementById('send-btn');
    const chatWindow = document.getElementById('chat-window');

    let isFileProcessed = false;

    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            fileNameDisplay.textContent = e.target.files[0].name;
            processBtn.disabled = false;
        } else {
            fileNameDisplay.textContent = 'No file chosen';
            processBtn.disabled = true;
        }
    });

    processBtn.addEventListener('click', async () => {
        const file = fileInput.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('file', file);

        processBtn.disabled = true;
        statusMsg.textContent = 'Uploading and processing Document... (This may take a moment)';
        statusMsg.className = 'status-msg';

        try {
            const response = await fetch('/api/upload', {
                method: 'POST',
                body: formData
            });

            const data = await response.json();

            if (response.ok) {
                statusMsg.textContent = 'Document successfully processed! You can now chat.';
                isFileProcessed = true;
                chatInput.disabled = false;
                sendBtn.disabled = false;
                addMessage('Document embedded and ready! What would you like to know?', 'ai');
            } else {
                statusMsg.textContent = data.error || 'An error occurred during processing.';
                statusMsg.className = 'status-msg error';
                processBtn.disabled = false;
            }
        } catch (error) {
            statusMsg.textContent = 'Network error occurred.';
            statusMsg.className = 'status-msg error';
            processBtn.disabled = false;
        }
    });

    const sendMessage = async () => {
        const text = chatInput.value.trim();
        if (!text || !isFileProcessed) return;

        addMessage(text, 'user');
        chatInput.value = '';
        
        chatInput.disabled = true;
        sendBtn.disabled = true;

        // Add loading indicator
        const loadingId = addMessage('...', 'ai', true);

        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ query: text })
            });

            const data = await response.json();
            
            // Remove loading
            document.getElementById(loadingId).remove();

            if (response.ok) {
                addMessage(data.answer, 'ai');
            } else {
                addMessage('Error: ' + (data.error || 'Failed to get response.'), 'system');
            }
        } catch (error) {
            document.getElementById(loadingId).remove();
            addMessage('Network Error occurred while sending message.', 'system');
        } finally {
            chatInput.disabled = false;
            sendBtn.disabled = false;
            chatInput.focus();
        }
    };

    sendBtn.addEventListener('click', sendMessage);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });

    function addMessage(text, sender, isLoading = false) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${sender}`;
        
        const id = 'msg-' + Date.now();
        if (isLoading) msgDiv.id = id;

        const bubble = document.createElement('div');
        bubble.className = 'msg-bubble';
        bubble.textContent = text;
        
        msgDiv.appendChild(bubble);
        chatWindow.appendChild(msgDiv);
        
        // Use timeout to ensure it scrolls to the very bottom
        setTimeout(() => {
            chatWindow.scrollTop = chatWindow.scrollHeight;
        }, 10);
        return id;
    }
});
