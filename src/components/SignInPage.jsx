//import the component
import SFA from 'react-firebaseui/dist/StyledFirebaseAuth';

import React from 'react';
import {GoogleAuthProvider, EmailAuthProvider, getAuth} from 'firebase/auth'
import { useNavigate } from 'react-router';

// SFA.default is a work around due to error:
// react-dom-client.development.js:5021 Uncaught Error: 
// Element type is invalid: expected a string (for built-in components) 
// or a class/function (for composite components) but got: object.
// Check the render method of `SignInPage`.
// -- Idk why I had to do that either, but I had exactly the class code
// and it was not working.
const StyledFirebaseAuth = SFA.default;
export default function SignInPage(props) {
  const currentUser = props.currentUser;
  const loginFunction = props.loginCallback;

  const auth = getAuth(); //the authenticator
  const navigate = useNavigate();
  
  const configObj = {
    signInOptions: [
      { 
        provider: EmailAuthProvider.PROVIDER_ID,
        requireDisplayName: true,
      },
      {
        provider: GoogleAuthProvider.PROVIDER_ID
      }
    ],
    signInFlow: 'popup',
    callbacks: {
      signInSuccessWithAuthResult: () => navigate('/')
    },
    credentialHelper: 'none'
  }
   return (
    <main>
      <div className="card bg-light">
        <div className="container card-body">
          <StyledFirebaseAuth  uiConfig={configObj} firebaseAuth={auth} />
        </div>
      </div>
      
    </main>
  )
}
