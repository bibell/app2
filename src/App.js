import React from 'react';
import ReactDOM from 'react-dom';

import LetsPlayBingo from './LetsPlayBingo';
import { HashRouter, Route, Routes, useNavigate } from 'react-router-dom';
import Login from './pages/login'


//import './data/style.css'

const App = () => {

   
   
  return (
    <>
      <HashRouter>
          <Routes>
             <Route path="/" element={<Login />}/>
             <Route path="/home/gameboard" element={<LetsPlayBingo />}/>
         </Routes>
  

    </HashRouter>
    </>
  )
}

export default App