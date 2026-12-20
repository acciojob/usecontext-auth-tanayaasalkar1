import React from 'react';
import { useState } from 'react'
import AuthContext from './AuthContext.jsx'
import Auth from './Auth.jsx'
function App() {
  const [isAuth, setIsAuth] = useState(false)
  return (
    <div>
      <AuthContext.Provider value={{ isAuth, setIsAuth }}>
        <Auth />
      </AuthContext.Provider>
    </div>
  )
}

export default App
