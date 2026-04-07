const SubscribeButton = () => {
    const handleSubscribe = async () => {
        const res = await fetch('/api/subscribe', { method: 'POST', body: JSON.stringify({ userId: 'tg_user_123' }), headers: { 'Content-Type': 'application/json' } });
        const data = await res.json();
        if (data.success) alert('Подписка оформлена!');
    };

    return <button onClick={handleSubscribe}>Оформить подписку на месяц</button>;
};

export default SubscribeButton;