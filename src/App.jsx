import React, {useEffect, useState} from 'react'; //import React Component
import { Routes, Route, Navigate } from "react-router";

import Navbar from "./components/Navbar";
import Footer from './components/Footer';
import GamePage from './components/GamePage';
import ContactUsPage from './components/ContactUs';
import HomePage from './components/HomePage';
import GameDiscovery from './components/GameDiscovery';
import ProfilePage from './components/Profile';
import SignInPage from './components/SignInPage';
import DiscussionPage from './components/DiscussionPage';

import gameData from "./data/10games.json";

import { getDatabase, ref, onValue, update } from 'firebase/database';
import { getAuth, onAuthStateChanged } from 'firebase/auth';

function App(props) {
  const [currentUser, setCurrentUser] = useState(null);
  //effect to run when the component first loads
   useEffect(() => {
    const auth = getAuth();
    const unregisterFunction = onAuthStateChanged(auth, (firebaseUser) => {
      if(firebaseUser) {
        console.log("signing in as", firebaseUser.displayName)
        console.log(firebaseUser);
        setCurrentUser(firebaseUser);
        
        //store name and email using UID as key
        const db = getDatabase()
        update(ref(db, `users/${firebaseUser.uid}`), {
          displayName: firebaseUser.displayName,
          email : firebaseUser.email
        })
      }
      else { //no user
        console.log("signed out");
        setCurrentUser(null);
      }
  })
  function cleanup() {
    unregisterFunction();
  }
  return cleanup;
  }, [])

  // '*' path is our index/home page
  return (
    <div className='app-wrapper'>
      <Navbar currentUser={currentUser}/>
      <Routes>
        <Route path='/' element={<HomePage />}></Route>
        <Route path='*' element={<Navigate to='/'/>}></Route>
        <Route path='contactus' element={<ContactUsPage></ContactUsPage>}></Route>
        <Route path='games/:gameId' element={<GamePage/>}></Route>
        <Route path='profile/:uid' element={<ProfilePage currentUser={currentUser} games={gameData.games}></ProfilePage>}></Route>
        <Route path='gamediscovery' element={<GameDiscovery></GameDiscovery>}></Route>
        <Route path='signin' element={<SignInPage></SignInPage>}></Route>

        <Route path="games/:gameId/discussion/:discussionId" element={<DiscussionPage />}></Route>
      </Routes>

      <Footer/>
    </div>
  );
}

export default App;