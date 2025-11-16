// src/components/Landing.jsx
import React from 'react';
import { Link } from 'react-router-dom';

export default function Landing(){
  const bg = 'https://images.unsplash.com/photo-1523413363574-c51d3d2f7a2f?w=1600&q=80&auto=format&fit=crop';
  return (
    <div style={{minHeight:'60vh',display:'flex',alignItems:'center',justifyContent:'center',backgroundImage:`url(${bg})`,backgroundSize:'cover'}}>
      <div style={{background:'rgba(255,255,255,0.85)',padding:32,borderRadius:12,maxWidth:700,textAlign:'center'}}>
        <h1 style={{fontSize:34,marginBottom:10}}>Greenhouse Co.</h1>
        <p style={{marginBottom:16}}>We curate beautiful, easy-care houseplants to bring life to your home. From resilient snake plants to statement fiddle-leaf figs — find your perfect green companion.</p>
        <Link to="/products" style={{background:'#16a34a',color:'#fff',padding:'10px 18px',borderRadius:8}}>Get Started</Link>
      </div>
    </div>
  );
}
