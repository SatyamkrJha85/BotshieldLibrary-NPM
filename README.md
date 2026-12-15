# BotShield Chatbot Library

A customizable React chatbot component, packaged as an npm library (`botshield-chatbot-library`), with a local RAG backend built in Python/Flask. It is the embeddable widget version of [BotShield](https://github.com/SatyamkrJha85/BotShield).

## Features

- Drop-in `<BotShieldChatbot />` React component with chat UI and drag-and-drop file upload
- Customizable bot name and subtitle
- Local-first RAG backend: ChromaDB vector store, sentence-transformers embeddings, Ollama LLM
- Reads PDF, DOCX, Excel/CSV and images (OCR with Tesseract)
- Built with React, TypeScript, Vite and Tailwind CSS

## Tech stack

- **Frontend library:** React 18, TypeScript, Vite, Tailwind CSS
- **Backend:** Python, Flask, ChromaDB, sentence-transformers, Ollama
- **File processing:** PyPDF2, pdfplumber, python-docx, pandas, pytesseract

## Usage

```tsx
import { BotShieldChatbot } from 'botshield-chatbot-library';

const App = () => (
  <div style={{ height: '100vh', width: '100vw' }}>
    <BotShieldChatbot botName="My Custom Bot" botSubtitle="Powered by BotShield" />
  </div>
);

export default App;
```

## Run locally

```bash
# install frontend dependencies
npm install

# install backend dependencies
cd backend && pip install -r requirements.txt && cd ..

# start backend + example app together
npm run dev:fullstack

# build the library into dist/
npm run build
```

## Project structure

```
src/        React component library (BotShieldChatbot + types)
example/    Example React app using the library
backend/    Flask RAG backend
dist/       Built library output
```

## Author

Satyam Jha - [GitHub](https://github.com/SatyamkrJha85)
