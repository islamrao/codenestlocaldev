import React, { useState } from 'react';

function CodeNestChatbot() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');

  const handleSendMessage = () => {
    const newMessage = { sender: 'user', text: input };
    setMessages([...messages, newMessage]);

    fetch('http://localhost:5005/webhooks/rest/webhook', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sender: 'user', message: input })
    })
      .then(response => response.json())
      .then(data => {
        const rasaMessages = data.map(res => ({ sender: 'bot', text: res.text }));
        setMessages(prevMessages => [...prevMessages, ...rasaMessages]);
      })
      .catch(error => {
        console.error("Error:", error);
      });

    setInput(''); // Clear input field
  };

  return (
    <div>
      <style>
        {`
          .chatbot-container {
            border: 1px solid #ddd;
            border-radius: 8px;
            padding: 15px;
            width: 300px;
            background-color: #f9f9f9;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
            font-family: Arial, sans-serif;
          }

          .chatbot-messages {
            height: 250px;
            overflow-y: auto;
            margin-bottom: 10px;
            padding: 10px;
            border: 1px solid #ddd;
            border-radius: 8px;
            background-color: #fff;
          }

          .message {
            margin-bottom: 8px;
            padding: 8px;
            border-radius: 5px;
            max-width: 80%;
            word-wrap: break-word;
          }

          .message.user {
            background-color: #daf8e3;
            text-align: right;
            align-self: flex-end;
          }

          .message.bot {
            background-color: #f1f0f0;
            text-align: left;
            align-self: flex-start;
          }

          .chatbot-input-container {
            display: flex;
            align-items: center;
            gap: 5px;
          }

          .chatbot-input {
            flex-grow: 1;
            padding: 8px;
            border: 1px solid #ddd;
            border-radius: 5px;
            outline: none;
          }

          .chatbot-send-button {
            padding: 8px 12px;
            background-color: #4caf50;
            color: #fff;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            transition: background-color 0.2s;
          }

          .chatbot-send-button:hover {
            background-color: #45a049;
          }
        `}
      </style>

      <div className="chatbot-container">
        <div className="chatbot-messages">
          {messages.map((msg, index) => (
            <div key={index} className={`message ${msg.sender}`}>
              <strong>{msg.sender === 'user' ? 'You' : 'Bot'}:</strong> {msg.text}
            </div>
          ))}
        </div>
        <div className="chatbot-input-container">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            className="chatbot-input"
          />
          <button onClick={handleSendMessage} className="chatbot-send-button">Send</button>
        </div>
      </div>
    </div>
  );
}

export default CodeNestChatbot;
