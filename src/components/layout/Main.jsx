import { Outlet } from 'react-router-dom';
import Navbar from './Navbar.jsx';

export default function Main() {
  return (
    <div className="min-h-screen flex flex-col bg-paper">
      <Navbar />
        <Outlet />
    </div>
  );
}
