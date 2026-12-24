import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/archivo/wdth.css';
import './demo.css';
import Crm from './Crm';

createRoot(document.getElementById('root')!).render(<StrictMode><Crm /></StrictMode>);
