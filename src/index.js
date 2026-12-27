import './index.css';
import React, { lazy, Suspense } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import PortFolio from './PortFolio';
import { ThemeProvider } from './context/ThemeContext';

const Game = lazy(() => import('./App'));
const Todo = lazy(() => import('./Todo'));

function Demo({ children }) {
  return (
    <Suspense fallback={<p>Loading…</p>}>
      <Link to="/">← Portfolio</Link>
      {children}
    </Suspense>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider>
      <BrowserRouter basename={process.env.PUBLIC_URL || '/'}>
        <Routes>
          <Route path="/Todo" element={<Demo><Todo /></Demo>} />
          <Route path="/Game" element={<Demo><Game /></Demo>} />
          <Route path="*" element={<PortFolio />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  </React.StrictMode>
);
