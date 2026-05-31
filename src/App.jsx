import React, {useEffect, useState} from 'react'; //import React Component
import { Routes, Route, Navigate } from "react-router";

import Navbar from "./components/Navbar";
import Footer from './components/Footer';
import GamePage from './components/GamePage';
import ContactUsPage from './components/ContactUs';
import HomePage from './components/HomePage';
import GameDiscovery from './components/GameDiscovery';
import ProfilePage from './components/Profile';

import gameData from "./data/10games.json";

import { getDatabase, ref, onValue } from 'firebase/database';

function App(props) {
  // '*' path is our index/home page
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path='/' element={<HomePage />}></Route>
        <Route path='*' element={<Navigate to='/'/>}></Route>
        <Route path='contactus' element={<ContactUsPage></ContactUsPage>}></Route>
        <Route path='games/:gameId' element={<GamePage/>}></Route>
        <Route path='profile' element={<ProfilePage games={gameData.games}></ProfilePage>}></Route>
        <Route path='gamediscovery' element={<GameDiscovery></GameDiscovery>}></Route>
      </Routes>

      <Footer/>
    </div>
  );
}

export default App;