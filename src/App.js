import{ BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './components/Home';
import Login from './components/Login';
import NotFound from './components/NotFound';
import ReferralDetails from './components/ReferralDetails';
import ProtectedRoute from './components/ProtectedRoute'; 

import './App.css';

const App=() =>{
  console.log("App component rendered");
  return(
    <BrowserRouter>
    <Routes>
        <Route path="/" element={<ProtectedRoute><Home/></ProtectedRoute>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/referral/:id" element={<ProtectedRoute><ReferralDetails/></ProtectedRoute>}/>
        <Route path="*" element={<NotFound/>}/>
    </Routes>
    </BrowserRouter>
  )
}

export default App;
