import React, { useState } from 'react';
import './index.css';
import Hero from './Components/Hero';
import LeadForm from './Components/LeadForm';
import CaseStudies from './Components/CaseStudies';


function App(){
  return (
    <>
      <Hero />
      <LeadForm />
      <CaseStudies />
    </>
  );
}

export default App