import React, { useState, useRef, useEffect } from 'react';
import Message from './Message';
import TypingIndicator from './TypingIndicator';
import WelcomeScreen from './WelcomeScreen';
import { sendQuestion } from '../api';

function ChatContainer() {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);
  const messagesContainerRef = useRef(null);

  // Scroll to bottom whenever messages change
  useEffect(() => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };

  const handleSendMessage = async () => {
    const message = inputValue.trim();
    if (!message) return;

    // Clear input
    setInputValue('');
    
    // Hide welcome screen if shown
    if (showWelcome) {
      setShowWelcome(false);
    }

    // Add user message
    setMessages(prev => [...prev, { text: message, type: 'user' }]);

    // Show typing indicator
    setIsTyping(true);

    try {
      // Send message to API
      const response = await sendQuestion(message);
      
      // Remove typing indicator
      setIsTyping(false);

      // Add bot response
      const botReply = response.answer || 'Sorry, no response from bot.';
      setMessages(prev => [...prev, { text: botReply, type: 'bot' }]);
    } catch (error) {
      // Handle error
      setIsTyping(false);
      setMessages(prev => [...prev, { 
        text: 'Error: Could not get response from server.', 
        type: 'bot' 
      }]);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="chat-container">
      <div className="messages-container" ref={messagesContainerRef}>
        {showWelcome ? (
          <WelcomeScreen />
        ) : (
          <>
            {messages.map((msg, index) => (
              <Message key={index} text={msg.text} type={msg.type} />
            ))}
            {isTyping && <TypingIndicator />}
          </>
        )}
      </div>

      <div className="input-container">
        <input
          type="text"
          className="message-input"
          placeholder="Message"
          value={inputValue}
          onChange={handleInputChange}
          onKeyPress={handleKeyPress}
        />
        <button className="send-button" onClick={handleSendMessage}>
          <i className="fas fa-paper-plane"></i>
        </button>
      </div>
    </div>
  );
}

export default ChatContainer;