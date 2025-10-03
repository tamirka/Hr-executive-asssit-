
import React from 'react';
import ChatWindow from './components/ChatWindow';

const App: React.FC = () => {
  return (
    <div className="flex flex-col h-screen antialiased text-gray-800">
      <header className="bg-white shadow-md p-4 z-10">
        <div className="max-w-4xl mx-auto flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-600 mr-3" viewBox="0 0 20 20" fill="currentColor">
            <path d="M10 9a3 3 0 100-6 3 3 0 000 6zM10 11a6 6 0 016 6H4a6 6 0 016-6z" />
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm0 2a10 10 0 100-20 10 10 0 000 20z" clipRule="evenodd" />
          </svg>
          <h1 className="text-2xl font-bold text-gray-800">AI HR Executive Assistant</h1>
        </div>
      </header>
      <main className="flex-grow flex items-center justify-center p-4 bg-gray-100">
        <ChatWindow />
      </main>
    </div>
  );
};

export default App;
