import "./App.css";
import { useState } from "react";

function App() {
  const [greetingMessage, setGreetingMessage] = useState("Greeting Message");
  const [inputValue, setInputValue] = useState("");

  const handleUpdateText = () => {
    if (inputValue.trim() !== "") {
      setGreetingMessage(inputValue);
      setInputValue("");
    }
  };

  return (
    <div className="App">
      <div className="greeting-container">{greetingMessage}</div>
      <div className="input-container">
        <label htmlFor="greeting-message">New Greeting Message</label>
        <input
          id="greeting-message"
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Enter your greeting message..."
        />
      </div>

      <div className="buttons">
        <button onClick={handleUpdateText}>Update text</button>
      </div>
    </div>
  );
}

export default App;
