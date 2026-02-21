import { useState, useEffect, useRef } from "react";
import "./App.css";
import logo from "./assets/logo.png";
import axios from "axios";

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [subject, setSubject] = useState("");

  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

   // 👇 PASTE NEW handleSend HERE
  const handleSend = async () => {
    if (!input.trim()) return;
    if (!subject) {
      alert("Please select a subject first");
      return;
    }

    const userMessage = { type: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);

    try {
      const response = await axios.post(
        "http://localhost:5000/ask",
        {
          question: input,
          subject: subject,
        }
      );

      const botMessage = {
        type: "bot",
        text: response.data.answer,
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { type: "bot", text: "Server error. Please try again." },
      ]);
    }

    setInput("");
  };

  return (
    <div className="app-container">
      <div className="chat-card">

        
        <div className="navbar">
          <img src={logo} alt="AI Tutor Logo" className="logo-img" />

          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="subject-select"
          >
            <option value="" hidden>
              Subjects
            </option>
            <option value="Java">Java</option>
            <option value="Python">Python</option>
            <option value="DSA">DSA</option>
            <option value="DBMS">DBMS</option>
            <option value="AI Concepts">AI Concepts</option>
            <option value="Aptitude">Aptitude</option>
            <option value="Technical MCQ">Technical MCQ</option>
          </select>
        </div>

        
        <div className="chat-window">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`message ${msg.type === "user" ? "user" : "bot"}`}
            >
              {msg.text}
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>

        {/* Input Area */}
        <div className="input-area">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask your question..."
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
          />
          <button onClick={handleSend}>Send</button>
        </div>

      </div>
    </div>
  );
}

export default App;
