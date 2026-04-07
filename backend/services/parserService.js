import SubscribeButton from '../components/SubscribeButton';
import ParserUI from '../components/ParserUI';

export default function HomePage() {
  return (
    <div className="app">
      <h1>Парсер с защитами + Telegram Mini App</h1>
      <ParserUI />
      <SubscribeButton />
    </div>
  );
}