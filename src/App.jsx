import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import { Cricket, Football, Tennis, HorseRacing, GreyhoundRacing, LiveCasino, Slots, Aviator } from './pages/Pages';
import './index.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './assets/css/style.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="cricket" element={<Cricket />} />
          <Route path="football" element={<Football />} />
          <Route path="tennis" element={<Tennis />} />
          <Route path="horse-racing" element={<HorseRacing />} />
          <Route path="greyhound-racing" element={<GreyhoundRacing />} />
          <Route path="live-casino" element={<LiveCasino />} />
          <Route path="slots" element={<Slots />} />
          <Route path="aviator" element={<Aviator />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
