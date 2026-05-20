import React from 'react'; //import React Component
import { Routes, Route, Navigate } from "react-router";

import Navbar from "./components/Navbar";
import Footer from './components/Footer';
import GamePage from './components/GamePage';
import ContactUsPage from './components/Contactus';
import HomePage from './components/HomePage';

// page Component imports

function App(props) {
  // '*' path is our index/home page
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path='/' element={<HomePage />}></Route>
        <Route path='*' element={<Navigate to='/contactus'/>}></Route>
        <Route path='contactus' element={<ContactUsPage></ContactUsPage>}></Route>
        <Route path='games/:gameId' element={<GamePage></GamePage>}>
        <Route path=':gameName' element={<GamePage></GamePage>}></Route>
        </Route>
        <Route path='profile' element={<GamePage></GamePage>}></Route>
        <Route path='gamediscovery' element={<GamePage></GamePage>}></Route>
      </Routes>

      <Footer/>
    </div>
  );
}

export default App;