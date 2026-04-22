import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { FavouritesProvider } from './context/FavouritesContext';
import Navbar         from './components/Navbar';
import Footer         from './components/Footer';
import Home           from './pages/Home';
import ExercisePage   from './pages/ExercisePage';
import FavouritesPage from './pages/FavouritesPage';
import './index.css';

export default function App() {
  return (
    <FavouritesProvider>
      <BrowserRouter>
        <Toaster position="top-right" />
        <Navbar />
        <Routes>
          <Route path="/"               element={<Home />} />
          <Route path="/exercise/:id"   element={<ExercisePage />} />
          <Route path="/favourites"     element={<FavouritesPage />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </FavouritesProvider>
  );
}
