import { Routes, Route } from 'react-router-dom'

import Footer from "./components/footer/footer";
import Header from "./components/header/header";
import Homepage from './pages/homepage';
import AboutPage from './pages/aboutpage';
import TeamPage from './pages/teamPage';
import ProcessPage from './pages/processPage';
import PricingPage from './pages/pricingPage';
import BlogPage from './pages/blogPage';
import ContactPage from './pages/contactPage';

export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path='/' element={<Homepage />} />
        <Route path='/about' element={<AboutPage />} />
        <Route path='/team' element={<TeamPage />} />
        <Route path='/process' element={<ProcessPage />} />
        <Route path='/pricing' element={<PricingPage />} />
        <Route path='/blog' element={<BlogPage />} />
        <Route path='/contact' element={<ContactPage />} />
      </Routes>
      <Footer />
    </>
  )
}