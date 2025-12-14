import React from 'react';
import {Routes, Route, Outlet} from 'react-router-dom';
import { Header } from './Header.jsx'
import { AboutMe } from './AboutMe.jsx';
import { ContactMe } from './ContactMe.jsx';
import { Footer } from './Footer.jsx';
// eslint-disable-next-line

export function Main() {
  return (
    <div>
      <Header />
      <Routes>
        <Route path='/aboutme' element={<AboutMe />} />
        <Route path='/contactme' element={<ContactMe />} />
      </Routes>
      <Footer />
    </div>
  )
};
