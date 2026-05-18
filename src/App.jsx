import React from 'react'; //import React Component
import { Routes, Route, Navigate } from "react-router";

import Navbar from "./components/Navbar";

// page Component imports

function App(props) {
  return (
    <div>
      <Navbar />
    </div>
  );
}

export default App;