import React from 'react';
import { BotShieldChatbot } from 'botshield-chatbot-library';
import '../src/index.css';

const App: React.FC = () => (
  <div style={{ height: '100vh', width: '100vw' }}>
    <BotShieldChatbot
      botName="My Custom Bot"
      botSubtitle="Powered by BotShield"
    />
  </div>
);

export default App; 