import React from 'react';
// import logo from './logo.svg';
import './App.css';
import Header from './sections/header';
import Home from './sections/home';
import About from './sections/about';
import Experience from './sections/experience';
import Apps from './sections/apps';
import Projects from './sections/projects';
import Education from './sections/education';
import Contact from './sections/contact';
import Footer from './sections/footer';

function App() {
  return (
    <>
      <Header/>
      <section id="home" className="mySection bgClass1"><Home/></section>
      <section id="about" className="mySection bgClass2"><About/></section>
      <section id="experience" className="mySection bgClass1"><Experience/></section>
      <section id="apps" className="mySection bgClass2"><Apps/></section>
      <section id="projects" className="mySection bgClass1"><Projects/></section>
      <section id="education" className="mySection bgClass2"><Education/></section>
      <section id="contact" className="mySection bgClass1"><Contact/></section>
      <div className="bgClass2"><Footer/></div> 
    </>
  );
}

export default App;
