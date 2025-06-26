import React from 'react';
import { BotShieldChatbot } from 'botshield-chatbot-library';
import '../src/index.css';

const App: React.FC = () => {
  // In a real app, these would point to your actual backend.
  // For this example, they are placeholders.
  const apiBaseUrl = 'http://localhost:5005';

  return (
    <div style={{ height: '100vh', width: '100vw' }}>
      <BotShieldChatbot
        chatApiEndpoint={`${apiBaseUrl}/chat`}
        list_filesApiEndpoint={`${apiBaseUrl}/list_files`}
        upload_filesApiEndpoint={`${apiBaseUrl}/upload`}
        delete_fileApiEndpoint={`${apiBaseUrl}/delete_file`}
        progressApiEndpoint={`${apiBaseUrl}/progress`}
        botName="My Custom Bot"
        botSubtitle="Powered by BotShield"
      />
    </div>
  );
};

export default App; 