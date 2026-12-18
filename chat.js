document.addEventListener('DOMContentLoaded', () => {
  const panel = document.getElementById('chat-panel');
  const toggle = document.getElementById('chat-toggle');
  const close = document.getElementById('chat-close');
  const status = document.getElementById('chat-status');
  const messages = document.getElementById('chat-messages');
  const form = document.getElementById('chat-form');
  const nameInput = document.getElementById('chat-name');
  const messageInput = document.getElementById('chat-message');

  nameInput.value = localStorage.getItem('brosix_chat_name') || '';

  function setOpen(isOpen) {
    panel.hidden = !isOpen;
    toggle.setAttribute('aria-expanded', String(isOpen));
    document.body.classList.toggle('chat-open', isOpen);
    if (isOpen) {
      messageInput.focus();
      if (window.matchMedia('(max-width: 899px)').matches) {
        panel.scrollIntoView({ block: 'end', behavior: 'smooth' });
      }
    } else {
      toggle.focus();
    }
  }

  function setStatus(text, isError = false) {
    status.textContent = text;
    status.classList.toggle('is-error', isError);
  }

  function renderMessages(items) {
    messages.replaceChildren();
    if (!items.length) {
      const empty = document.createElement('li');
      empty.className = 'chat-empty';
      empty.textContent = 'No messages yet. Say hello!';
      messages.appendChild(empty);
      return;
    }

    items.forEach((item) => {
      const row = document.createElement('li');
      row.className = 'chat-message';
      const author = document.createElement('strong');
      author.textContent = item.name;
      const body = document.createElement('span');
      body.textContent = item.message;
      const time = document.createElement('time');
      const date = new Date(item.createdAt);
      time.dateTime = date.toISOString();
      time.textContent = date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
      row.append(author, body, time);
      messages.appendChild(row);
    });

    messages.scrollTop = messages.scrollHeight;
  }

  toggle.addEventListener('click', () => setOpen(panel.hidden));
  close.addEventListener('click', () => setOpen(false));

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const name = nameInput.value.trim();
    const message = messageInput.value.trim();
    if (!name || !message) return;

    const sendButton = form.querySelector('button[type="submit"]');
    sendButton.disabled = true;
    try {
      const response = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, message })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Unable to send message.');
      localStorage.setItem('brosix_chat_name', name);
      messageInput.value = '';
      setStatus('Connected');
      messageInput.focus();
    } catch (error) {
      setStatus(error.message, true);
    } finally {
      sendButton.disabled = false;
    }
  });

  const events = new EventSource('/api/events');
  events.addEventListener('snapshot', (event) => {
    renderMessages(JSON.parse(event.data));
    setStatus('Connected');
  });
  events.addEventListener('message', (event) => {
    const item = JSON.parse(event.data);
    const current = [...messages.querySelectorAll('.chat-message')].map((row) => ({
      name: row.querySelector('strong').textContent,
      message: row.querySelector('span').textContent,
      createdAt: row.querySelector('time').dateTime
    }));
    current.push(item);
    renderMessages(current.slice(-100));
  });
  events.onerror = () => setStatus('Reconnecting…', true);
});
