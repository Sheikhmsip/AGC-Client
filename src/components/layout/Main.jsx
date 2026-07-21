import { Outlet } from 'react-router-dom';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';

export default function Main() {
  return (
    <div className="min-h-screen flex flex-col bg-paper">
      <Navbar />
        <Outlet />
        <Footer></Footer>
    </div>
  );
}
