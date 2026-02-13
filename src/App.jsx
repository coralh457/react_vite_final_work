import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import EmployeeDetail from './pages/EmployeeDetail';
import Favorites from './pages/Favorites';

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/employee/:uuid" element={<EmployeeDetail />} />
          <Route path="/favs" element={<Favorites />} />
          <Route path="*" element={
            <div className="text-center py-16">
              <h2 className="text-2xl font-bold text-gray-700 mb-2">404</h2>
              <p className="text-gray-500">Page not found</p>
            </div>
          } />
        </Routes>
      </AppProvider>
    </BrowserRouter>
  );
}
