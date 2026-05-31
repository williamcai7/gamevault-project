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
  // On page load get all games
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const db = getDatabase();
    const gamesRef = ref(db, 'games');

    const unregisterFunction = onValue(gamesRef, (snapshot) => {
      const data = snapshot.val();

      if (data) {
        setGames(Object.values(data));
      } else {
        setGames([]);
      }

      setLoading(false);
    });

    function cleanup() {
      unregisterFunction();
    }

    return cleanup;
  }, []);

  if (loading) {
    return <p>Loading...</p>;
  }
  // '*' path is our index/home page
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path='/' element={<HomePage />}></Route>
        <Route path='*' element={<Navigate to='/'/>}></Route>
        <Route path='contactus' element={<ContactUsPage></ContactUsPage>}></Route>
        <Route path='games/:gameId' element={<GamePage games={gameData.games}/>}></Route>
        <Route path='profile' element={<ProfilePage games={gameData.games}></ProfilePage>}></Route>
        <Route path='gamediscovery' element={<GameDiscovery></GameDiscovery>}></Route>
      </Routes>

      <Footer/>
    </div>
  );
}

export default App;