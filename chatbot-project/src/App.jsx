import { useState,useEffect } from "react";//named export
import { Chatbot } from "supersimpledev";
import { ChatInput } from "./components/ChatInput";
import ChatMessages  from "./components/ChatMessages";//default export
import "./App.css";

function App() {
  const [chatMessages, setChatMessages] = useState(JSON.parse(localStorage.getItem('messages')) || [
    {
      message: "hello chatbot",
      sender: "user",
      id: "id1",
      time: 1736127385500,
    },
    {
      message: "Hello! How can I help you?",
      sender: "robot",
      id: "id2",
      time: 1736127385507
    },
    {
      message: "can you get me todays date?",
      sender: "user",
      id: "id3",
      time: 1736127385504,
    },
  ]);

  useEffect(() => {
    localStorage.setItem('messages', JSON.stringify(chatMessages))
  },[chatMessages])

  useEffect(() => {
    Chatbot.addResponses({
      'goodbye': 'Goodbye. Have a great day!',
      'give me a unique id': function() {
        return `Sure! Here's a unique ID: ${crypto.randomUUID()}`;
      }
    });
  }, []);

  return (
    <div className="app-container">
      {chatMessages.length === 0 && (
        <p className="welcome-message">
          Welcome to the chatbot project! Send a message using the textbox
          below.
        </p>
      )}
      <ChatMessages chatMessages={chatMessages} />
      <ChatInput
        chatMessages={chatMessages}
        setChatMessages={setChatMessages}
      />
    </div>
  );
}

export default App;
