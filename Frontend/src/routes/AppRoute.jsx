import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import UserRegister from '../pages/auth/UserRegister'
import UserLogin from '../pages/auth/UserLogin'
import SellerRegister from '../pages/auth/SellerRegister'
import SellerLogin from '../pages/auth/SellerLogin'
import Home from '../pages/general/Home'
import StoreProfile from '../pages/general/StoreProfile'
import Create from '../pages/auth/private/create'
import Saved from '../pages/general/Saved'

const AppRoute = () => {
  return (
    <Router>
        <Routes>
          {/* Default to Login */}
          <Route path="/" element={<UserLogin />} />
          
          {/* Main Feed */}
          <Route path='/feed' element={<Home />} />
          
          <Route path="/storeProfile/:id" element={<StoreProfile />} />
          <Route path="/saved" element={<Saved />} />
          <Route path="/create" element={<Create />} />

          {/* User auth */}
          <Route path='/user/register' element={<UserRegister />} />
          <Route path='/user/login' element={<UserLogin />} />

          {/* Seller auth */}
          <Route path='/seller/register' element={<SellerRegister />} />
          <Route path='/seller/login' element={<SellerLogin />} />
        </Routes>
    </Router>
  )
}

export default AppRoute