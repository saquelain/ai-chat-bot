import { useState } from 'react';
import styles from './App.module.css';
import Sidebar from './components/Sidebar/Sidebar';
import ChatHeader from './components/ChatHeader/ChatHeader';
import MessageInput from './components/MessageInput/MessageInput';
import DocumentModal from './components/DocumentModal/DocumentModal';

function App() {
  const [chatMode, setChatMode] = useState('direct'); // 'direct' or 'document'
  const [showDocumentModal, setShowDocumentModal] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState(null);
  const [messages, setMessages] = useState([]);
  const [chatHistory, setChatHistory] = useState([]);
  const [activeChatId, setActiveChatId] = useState(null);

  const handleNewChat = () => {
    const newChatId = Date.now().toString();
    setActiveChatId(newChatId);
    setMessages([]);
    setChatHistory(prev => [...prev, { id: newChatId, title: 'New Chat', mode: chatMode }]);
  };

  const handleSendMessage = (message) => {
    const newMessage = {
      id: Date.now(),
      text: message,
      sender: 'user',
      timestamp: new Date().toISOString()
    };
    
    setMessages(prev => [...prev, newMessage]);
    
    // Simulate AI response
    setTimeout(() => {
      const aiResponse = {
        id: Date.now() + 1,
        text: chatMode === 'direct' 
          ? "I'm an AI assistant. How can I help you today?" 
          : `I'm analyzing ${selectedDocument?.name || 'the document'}. Here's what I found...`,
        sender: 'ai',
        timestamp: new Date().toISOString()
      };
      setMessages(prev => [...prev, aiResponse]);
    }, 1000);
  };

  return (
    <div className={styles.app}>
      <Sidebar 
        chatHistory={chatHistory} 
        onNewChat={handleNewChat}
        activeChatId={activeChatId}
        setActiveChatId={setActiveChatId}
      />
      
      <div className={styles.mainContent}>
        <ChatHeader 
          chatMode={chatMode} 
          setChatMode={setChatMode}
          selectedDocument={selectedDocument}
        />
        
        <div className={styles.messagesContainer}>
          {messages.map(message => (
            <div key={message.id} className={`${styles.message} ${message.sender === 'user' ? styles.userMessage : styles.aiMessage}`}>
              <div className={styles.messageContent}>
                <div className={styles.messageSender}>
                  {message.sender === 'user' ? 'You' : 'AI Assistant'}
                </div>
                <div className={styles.messageText}>{message.text}</div>
              </div>
            </div>
          ))}
        </div>
        
        <MessageInput 
          onSendMessage={handleSendMessage}
          chatMode={chatMode}
          selectedDocument={selectedDocument}
          onDocumentSelectClick={() => setShowDocumentModal(true)}
        />
      </div>
      
      {showDocumentModal && (
        <DocumentModal 
          onClose={() => setShowDocumentModal(false)}
          selectedDocument={selectedDocument}
          setSelectedDocument={setSelectedDocument}
        />
      )}
    </div>
  );
}

export default App;