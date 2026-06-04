import React from 'react';
import { initializeApp } from "firebase/app";
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import './index.css'
import App from './App.jsx'

import "bootstrap/dist/css/bootstrap.min.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./css/style.css";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyChvj5H5IXiwzRbUosyxmrcEu7w9O8xwxY",
  authDomain: "gamevault-b171e.firebaseapp.com",
  projectId: "gamevault-b171e",
  storageBucket: "gamevault-b171e.firebasestorage.app",
  messagingSenderId: "148056023890",
  appId: "1:148056023890:web:93f2385c4f36ced578108b"
};

// Initialize Firebase
initializeApp(firebaseConfig);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<BrowserRouter><App /></BrowserRouter>);