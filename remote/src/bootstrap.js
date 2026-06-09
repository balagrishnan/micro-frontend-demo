import React from 'react';
import { createRoot } from 'react-dom/client';
import Button from './Button.jsx';

const container = document.getElementById('root');
const root = createRoot(container);
root.render(<Button />);