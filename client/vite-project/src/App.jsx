import { Routes, Route, BrowserRouter } from 'react-router-dom';
import Home from './pages/Home';
import Employee from './pages/Employee';
import Category from './pages/Category';
import Navbar from './pages/Navbar';
import List from './pages/Dashboard'
import EmployeeDashboard from './pages/LoginAdmin';
function App() {
  return (

    <Routes>
      <Route path="/" element={<EmployeeDashboard />} />
      <Route path="/navbar" element={<Navbar />} />
      <Route path="/Employee" element={<Home />} />
      <Route path="/employee/:id" element={<Employee />} />
      <Route path="/departments" element={<Category />} />
      <Route path="/Dashboard" element={<List />} />



    </Routes>



  );
}

export default App;

