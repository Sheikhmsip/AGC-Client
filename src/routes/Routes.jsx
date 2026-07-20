import { Routes, Route } from 'react-router-dom';
import Main from '../components/layout/Main.jsx';
import Home from '../pages/Home.jsx';

export default function Routers() {
  return (
    <Routes>
      <Route element={<Main />}>
        <Route path="/" element={<Home />} />
      </Route>
    </Routes>
  );
}
