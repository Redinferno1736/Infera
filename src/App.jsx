import { useState } from "react";
import "./App.css";
import anime from "animejs";

function App() {

  return (
    <div className="flex bg-blue-100 flex-col h-[100vh] gap-5">
      <div id="clock">
        00:15
      </div>
      <div className="body">
        <div id="init-msg">
          Initializing...
        </div>
        <div id="activity-msg">
          Initializing...
        </div>
      </div>
      <div id="status">
        No sessions detected
      </div>
    </div>
  );
}

export default App;
