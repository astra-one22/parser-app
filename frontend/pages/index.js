import React, { useState } from 'react';
import ReactDOM from 'react-dom';
import SubscribeButton from '../components/SubscribeButton';
import ParserUI from '../components/ParserUI';

const App = () => {
    return (
        <div className="app">
            <h1>Парсер с защитами + Telegram Mini App</h1>
            <ParserUI />
            <SubscribeButton />
        </div>
    );
};

ReactDOM.render(<App />, document.getElementById('root'));