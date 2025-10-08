import { useState } from "react";
import "./index.css";

export default function App() {
  const [tab, setTab] = useState(2);

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      const index = parseInt(e.target.value, 10);
      if ([1, 2, 3].includes(index)) {
        setTab(index);
      } else {
        alert("Faqat 1, 2 yoki 3 kiriting!");
      }
      e.target.value = "";
    }
  };

  return (
    <div className="app">
      <div className="card">
        <input
          type="number"
          placeholder="Enter tab index"
          onKeyDown={handleKeyPress}
          className="tab-input"
        />

        <div className="tabs">
          <span className={tab === 1 ? "active" : ""}>POSITIVE</span>
          <span className={tab === 2 ? "active" : ""}>NEGATIVE</span>
          <span className={tab === 3 ? "active" : ""}>NEUTRAL</span>
        </div>

        <div className="content">
          {tab === 1 && "Positive content"}
          {tab === 2 && "Negative content"}
          {tab === 3 && "Neutral content"}
        </div>
      </div>
    </div>
  );
}
