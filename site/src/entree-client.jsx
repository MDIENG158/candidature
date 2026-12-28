import { hydrateRoot, createRoot } from 'react-dom/client';
import './style.css';
import App from './App.jsx';

const racine = document.getElementById('racine');
if (racine.firstElementChild) hydrateRoot(racine, <App />);
else createRoot(racine).render(<App />); /* npm run dev : pas de pré-rendu */
