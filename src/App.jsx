import { Routes, Route, Navigate, BrowserRouter } from 'react-router-dom';
import Home from './pages/Home';
import Register from './pages/Register';
import Login from './pages/Login';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='*' element={<Navigate to='/' />} />
        <Route path='/' index element={<Home />} />
        <Route path='/signup' element={<Register />} />
        <Route path='/signin' element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;