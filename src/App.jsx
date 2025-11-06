import { useState } from 'react'
import { Routes, Route } from "react-router";
import Home from './pages/home';
import About from './pages/about';
import { CoinProvider } from './context/coinContext'
import Layout from './components/layout';

function App() {
  return (
    <CoinProvider>
      <Layout />
    </CoinProvider>
  );
}

export default App;
