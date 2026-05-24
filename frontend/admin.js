document.addEventListener('DOMContentLoaded', () => {
    // Authentication Check
    const token = localStorage.getItem('adminToken');
    if (!token) {
        window.location.href = 'login.html';
        return;
    }

    fetchMessages();

    // Refresh every 30 seconds
    setInterval(fetchMessages, 30000);
});

async function fetchMessages() {
    try {
        const response = await fetch('/api/messages');
        const messages = await response.json();
        
        displayMessages(messages);
        updateStats(messages);
    } catch (error) {
        console.error('Error fetching messages:', error);
    }
}

function displayMessages(messages) {
    const tableBody = document.getElementById('messages-body');
    tableBody.innerHTML = '';

    if (messages.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="4" style="text-align:center;">No messages received yet.</td></tr>';
        return;
    }

    messages.forEach(msg => {
        const row = document.createElement('tr');
        const date = new Date(msg.date).toLocaleString();
        
        row.innerHTML = `
            <td>${date}</td>
            <td>${msg.name}</td>
            <td><a href="mailto:${msg.email}">${msg.email}</a></td>
            <td class="message-col">${msg.message}</td>
        `;
        tableBody.appendChild(row);
    });
}

function updateStats(messages) {
    document.getElementById('total-messages').textContent = messages.length;
}
