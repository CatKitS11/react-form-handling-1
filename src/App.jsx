import "./App.css";
import { useState } from "react";

function App() {
  const [greeting, setGreeting] = useState("Greeting Message");
  const [newMessage, setNewMessage] = useState("");
  const addMessage = (e) => {
    e.preventDefault();
    setGreeting(newMessage);
  }
  return (
    <form className="App" onSubmit={addMessage}>
      <div className="greeting-container">{greeting}</div>
      <div className="input-container">
        <label htmlFor="greeting-message">New Greeting Message</label>
        <input id="greeting-message" type="text" value={newMessage} onChange={(e) => setNewMessage(e.target.value)} />
      </div>
      <div className="buttons">
        <button type="submit">Update text</button>
      </div>
    </form>
  );
}

export default App;
