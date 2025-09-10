import React from 'react';

function Message({ text, type }) {
  const now = new Date();
  const time = `${now.getHours()}:${now.getMinutes().toString().padStart(2, '0')}`;
  
  return (
    <div className={`message ${type}`}>
      <div className="message-content">
        <p className="message-text">{text}</p>
        <div className="message-time">{time}</div>
      </div>
    </div>
  );
}

export default Message;