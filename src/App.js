import './App.css';
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Navbar from './componets/Navbar';
import Home from './componets/Home';
import About from './componets/About';
import NoteState from './context/notes/NoteState';
import Alert from './componets/Alert';
import Login from './componets/Login';
import Signup from './componets/Signup';  
import { useState } from 'react';
function App() {
  const [alart, setAlert] = useState(null);
  const showAlert = (message,type)=>{
    setAlert({
      msg: message,
      type: type
    })
    setTimeout(() => {
      setAlert(null);
    }, 1500);
  }
  return (
    <NoteState>
      <Router>
        <Navbar />
        <Alert alert={alart}/>
        <div className='container'>
          <Routes>
            <Route exact path="/home" element={<Home showAlert={showAlert}/>} />
            <Route exact path="/about" element={<About showAlert={showAlert} />} />
            <Route exact path="/Login" element={<Login showAlert={showAlert}/>} />
            <Route exact path="/Signup" element={<Signup showAlert={showAlert} />} />
          </Routes>
        </div>
      </Router>
    </NoteState>
  );
}

export default App;
