import React from 'react'; //import React Component
import { Routes, Route, Navigate } from "react-router";

import Navbar from "./components/Navbar";
import Footer from './components/Footer';
import GamePage from './components/GamePage';
import ContactUsPage from './components/Contactus';

// page Component imports

function App(props) {
  // '*' path is supposed to be our index/home page, change when ported
  // Gamepage doesnt actually work so clicking the other links will screw you up
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path='*' element={<Navigate to='/contactus'/>}></Route>
        <Route path='contactus' element={<ContactUsPage></ContactUsPage>}></Route>
        <Route path='games' element={<GamePage></GamePage>}>
          <Route path=':gameName' element={<GamePage></GamePage>}></Route>
        </Route>
        <Route path='profile' element={<GamePage></GamePage>}></Route>
        <Route path='discover' element={<GamePage></GamePage>}></Route>
      </Routes>

      <Footer/>
    </div>
  );
}

export default App;