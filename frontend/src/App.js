import React from 'react';
import './App.css';
import { BrowserRouter } from 'react-router-dom';
import Layout from './components/Layout';
import { ThemeProvider } from './theme';

function App() {
  return (
    <ThemeProvider>
      <div className="App">
        <BrowserRouter>
          <Layout />
        </BrowserRouter>
      </div>
    </ThemeProvider>
  );
}

export default App;
