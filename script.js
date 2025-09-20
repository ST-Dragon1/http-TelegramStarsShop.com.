document.getElementById('buyForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const amount = document.getElementById('amount').value;
    const message = document.getElementById('message');
    message.textContent = Вы успешно купили ${amount} валюты Telegram!;
    message.style.color = '#00ff00'; // зеленый цвет сообщения
});