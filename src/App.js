import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ChatRoom from './components/Chatroom';
import Login from './components/login';
import {auth} from'./firebaseconfig/firebase' // Import your Firebase authentication setup
import ProtectedRoute from './protectedRoute';

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Set up a Firebase Auth listener to track the user's authentication state
    const unsubscribe = auth.onAuthStateChanged((authUser) => {
      if (authUser) {
        // User is signed in.
        setUser(authUser);
      } else {
        // User is signed out.
        setUser(null);
      }
    });

    return () => {
      // Unsubscribe from the Firebase Auth listener when the component unmounts
      unsubscribe();
    };
  }, []);

  return (
    <Router>
      <Routes>
        <Route
          exact
          path="/"
          element={<Login user={user} />}
        />
        <Route
          exact
          path="/chat"
          element={<ProtectedRoute>
              <ChatRoom user={user} />
            </ProtectedRoute>} 
        />
      </Routes>
    </Router>
  );
}

export default App;
