import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Home } from './components/Home';
import { Main } from './components/Main';
import './App.css';

export default function App() {
  return (
    <div className='App'>
      <Routes>
        <Route path='/' component={<Home />} />
        <Route path='/main/*' component={<Main />} />
      </Routes>
    </div>
  );
}
