import React, { Component } from 'react'
import logo from '../assets/AF.svg'
import { Link } from 'react-router-dom'

export function Logo () {
  return (
    <div className="logo">
      <Link to='/'>
        <img src={logo}/>
        <p>LOGO</p>
      </Link>
    </div>
  )
}