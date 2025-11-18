import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Signup from './components/Signup';
import Login from './components/Login';
import UserDashboard from './pages/dashboards/UserDashboard';
import StoreOwnerDash from './pages/dashboards/OwnerDashboard';
import Admindashboard from './pages/dashboards/Admindash';
import UserList from './components/UserList ';
import {StoreList} from './components/StoreList'
import Home from './components/Home';
import ForgotPassword from './components/Forgotpass';
import ResetPassword from './components/ResetPassword';

function App() {

  return (
    <Router>
      <Routes>
        <Route path="/signup" element={<Signup />} />
        <Route path="/" element={<Home />} />
       <Route path="/login" element={<Login />} />
       <Route path="/userDashboard" element={<UserDashboard />} />
       <Route path="/storeownerDashboard" element={<StoreOwnerDash />} />
       <Route path="/forgotpassword" element={<ForgotPassword />} />
       <Route path="/api/auth/reset-password/:token" element={<ResetPassword />} />
        <Route path="/admin" element={<Admindashboard />}>
          <Route index element={<StoreList />} />     
          <Route path="users" element={<UserList />} /> 
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
