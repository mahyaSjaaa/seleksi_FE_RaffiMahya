import { Routes, Route } from 'react-router-dom';
import CustPage from './pages/CustPage';
import PembelianPage from './pages/PembelianPage';
import Login from './pages/Login';

function App() {

  return (
    <>
      <Routes>
        <Route path='/customer' element={<CustPage />}/>
        <Route path='/' element={<PembelianPage/>} />
        <Route path='/login' element={<Login/>} />
      </Routes>
    </>
  )
}

export default App
