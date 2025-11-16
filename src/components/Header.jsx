// src/components/Header.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

function Header(){
  const items = useSelector(s => s.cart.items);
  const totalCount = Object.values(items).reduce((s, it) => s + it.qty, 0);

  return (
    <header style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'12px 20px',background:'#fff',boxShadow:'0 1px 4px rgba(0,0,0,0.06)'}}>
      <div>
        <Link to="/" style={{fontSize:22,fontWeight:700}}>Greenhouse Co.</Link>
      </div>
      <nav style={{display:'flex',gap:12,alignItems:'center'}}>
        <Link to="/products">Products</Link>
        <Link to="/cart" style={{display:'flex',alignItems:'center',gap:6}}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M3 3h2l.4 2M7 13h10l4-8H5.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          <span>Cart</span>
          <span style={{marginLeft:6,background:'#e6ffed',padding:'2px 8px',borderRadius:999,fontWeight:600}}>{totalCount}</span>
        </Link>
      </nav>
    </header>
  );
}
export default Header;
