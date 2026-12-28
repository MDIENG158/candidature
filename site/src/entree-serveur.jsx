import { renderToString } from 'react-dom/server';
import App from './App.jsx';
export const rendre = () => renderToString(<App />);
