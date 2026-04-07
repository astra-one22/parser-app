import { useState } from 'react';

const ParserUI = () => {
    const [url, setUrl] = useState('');
    const [result, setResult] = useState('');

    const handleParse = async () => {
        const res = await fetch('/api/parse', {
            method: 'POST',
            body: JSON.stringify({ userId: 'tg_user_123', url }),
            headers: { 'Content-Type': 'application/json' }
        });
        const data = await res.json();
        if (data.success) setResult(data.data);
        else setResult(data.error);
    };

    return (
        <div>
            <input value={url} onChange={e => setUrl(e.target.value)} placeholder="Введите URL" />
            <button onClick={handleParse}>Парсить</button>
            <pre>{result}</pre>
        </div>
    );
};

export default ParserUI;