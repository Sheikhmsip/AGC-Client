import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home.jsx';
import Services from '../pages/Services.jsx';
import About from '../pages/About.jsx';
import Contact from '../pages/Contact.jsx';
import NotFound from '../pages/NotFound.jsx';
import Main from '../components/layout/Main.jsx';

export default function Routers() {
  return (
    <Routes>
      <Route element={<Main />}>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
