import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/common/Header';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import HomePage from './pages/HomePage';
import DollsPage from './pages/DollsPage';
import ClientsPage from './pages/ClientsPage';
import LettersPage from './pages/LettersPage';

const App = () => {
  return (
    <Router>
      <div className="app">
        <Header />
        <Navbar />
        <main className="app-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/dolls/*" element={<DollsPage />} />
            <Route path="/clients/*" element={<ClientsPage />} />
            <Route path="/letters/*" element={<LettersPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;