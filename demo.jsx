// App.jsx
import React from 'react';
import Sidebar from './Components/Sidebar/Sidebar';
import Main from './Components/Main/Main';
import './App.css'; // Import App.css

const App = () => {
  return (
    <div className="app"> {/* Add a wrapper div with class "app" */}
      <Sidebar />
      <Main />
    </div>
  );
};

export default App;

// App.css
.app {
  display: flex;
}

// Main.jsx
import { useContext, useState, useEffect } from "react";
import "./Main.css";
import { assets } from "../../assets/assets";
import { Context } from "../../context/context";

const Main = () => {
  const {
    onSent,
    recentPrompt,
    showResult,
    loading,
    resultData,
    input,
    setInput,
    prevPrompts,
    isDarkMode, // Access isDarkMode from context
  } = useContext(Context);

  // ... (Rest of your Main component remains the same) ...

  return (
    <div className={`main ${isDarkMode ? "dark-mode" : ""}`}> {/* Apply dark-mode class conditionally */}
      {/* ... (Rest of the Main component remains the same) ... */}
    </div>
  );
};

export default Main;

// Main.css
.main {
  // ... (Existing styles) ...
}

.main.dark-mode {
  background-color: #181818;
  color: #fff;
}

.main.dark-mode .greet span {
  background: -webkit-linear-gradient(16deg, #ff5546, #4b90ff);
}

// Sidebar.jsx
import React, { useContext, useState, useEffect } from "react";
import "./Sidebar.css";
import { assets } from "../../assets/assets";
import { Context } from "../../context/Context";

const Sidebar = () => {
  const [extended, setExtended] = useState(false);
  const { onSent, prevPrompts, newChat, setIsDarkMode, isDarkMode } = useContext(Context);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div className={`sidebar ${extended ? "extended" : ""} ${isDarkMode ? "dark-mode" : ""}`}>
      <div className="top">
        <div className="menu-toggle-wrapper">
          <img
            onClick={() => setExtended((prev) => !prev)}
            className="menu"
            src={assets.menu_icon}
            alt="Menu Icon"
          />
          {extended && (
            <label className="ui-switch">
              <input
                type="checkbox"
                checked={isDarkMode}
                onChange={toggleDarkMode}
              />
              <div className="slider">
                <div className="circle"></div>
              </div>
            </label>
          )}
        </div>

        <div onClick={() => newChat()} className="new-chat">
          <img src={assets.plus_icon} alt="Plus Icon" />
          {extended && <p>New Chat</p>}
        </div>
        {extended && (
          <div className="recent">
            <p className="recent-title">Recent</p>
            {prevPrompts.map((item, index) => (
              <div
                key={index}
                className="recent-entry"
                onClick={() => onSent(item)}
              >
                <img src={assets.message_icon} alt="Message Icon" />
                <p>{item.slice(0, 20)}...</p>
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="bottom">
        <div className="bottom-item recent-entry">
          <img src={assets.question_icon} alt="Question Icon" />
          {extended && <p>Help</p>}
        </div>
        <div className="bottom-item recent-entry">
          <img src={assets.history_icon} alt="History Icon" />
          {extended && <p>Activities</p>}
        </div>
        <div className="bottom-item recent-entry">
          <img src={assets.setting_icon} alt="Setting Icon" />
          {extended && <p>Settings</p>}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;

// Sidebar.css
.sidebar {
  // ... (Existing styles) ...
}

.sidebar.dark-mode {
  background-color: #282828;
}

.sidebar.dark-mode .new-chat {
  background-color: #383838;
}

.sidebar.dark-mode .recent-entry {
  color: #fff;
}

.ui-switch input:checked + .slider .circle {
  left: calc(100% - var(--circle-diameter));
  background-image: url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGhlaWdodD0iMjAiIHdpZHRoPSIyMCIgdmlld0JveD0iMCAwIDIwIDIwIj4KICAgIDxwYXRoIGZpbGw9IiNmZmYiCiAgICAgICAgZD0iTTQuMiAyLjVsLS43IDEuOC0xLjguNyAxLjguNy43IDEuOC42LTEuOEw2LjcgNWwtMS45LS43LS42LTEuOHptMTUgOC4zYTYuNyA2LjcgMCAxMS02LjYtNi42IDUuOCA1LjggMCAwMDYuNiA2LjZ6IiAvPgo8L3N2Zz4=");
  background-color: rgb(0, 56, 146);
}

.ui-switch input:checked + .slider {
  --switch-bg: rgb(100,100,100);
}
.ui-switch input:not(:checked) + .slider {
  --switch-bg: rgb(135, 150, 165);
}

// Context.jsx
import { createContext, useState } from "react";
import runChat from "../config/gemini";

export const Context = createContext();

const ContextProvider = (props) => {
  // ... (Existing state variables) ...
  const [isDarkMode, setIsDarkMode] = useState(false); // Add dark mode state

  // ... (Rest of your ContextProvider logic) ...

  const contextValue = {
    // ... (Other context values) ...
    isDarkMode,
    setIsDarkMode,
  };

  return (
    <Context.Provider value={contextValue}>{props.children}</Context.Provider>
  );
};

export default ContextProvider;