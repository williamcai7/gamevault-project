import React from 'react'; //import React Component
import { Routes, Route, Navigate } from "react-router";

import Navbar from "./components/Navbar";

// page Component imports

function App(props) {
  // '*' path is our index/home page
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path='*' element={}></Route>
        <Route path='contactus' element={}></Route>
        <Route path='games' element={}>
          <Route path=':gameName' element={}></Route>
        </Route>
        <Route path='profile' element={}></Route>
        <Route path='gamediscovery' element={}></Route>
      </Routes>
    </div>
  );
}

export default App;