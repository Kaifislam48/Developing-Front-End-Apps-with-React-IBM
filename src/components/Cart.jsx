// src/components/Cart.jsx
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { increase, decrease, remove } from '../store/slices/cartSlice';
import { Link } from 'react-router-dom';

export default function Cart(){
  const itemsObj = useSelector(s => s.cart.items);
  const items = Object.values(itemsObj);
  const totalCount = items.reduce((s,it)=>s+it.qty,0);
  const totalCost = items.reduce((s,it)=>s + it.qty * it.price, 0);
  const dispatch = useDispatch();

  return (
    <div style={{padding:20}}>
      <h2>Shopping Cart</h2>

      <div style={{background:'#fff',padding:12,borderRadius:8,marginBottom:12}}>
        <div style={{display:'flex',justifyContent:'space-between'}}>
          <div>Total plants: <strong>{totalCount}</strong></div>
          <div>Total cost: <strong>${totalCost.toFixed(2)}</strong></div>
        </div>
      </div>

      <div style={{display:'grid',gap:12}}>
        {items.length === 0 && <div style={{padding:20,background:'#fff',borderRadius:8}}>Your cart is empty. <Link to="/products">Continue shopping</Link></div>}
        {items.map(it => (
          <div key={it.id} style={{display:'flex',alignItems:'center',gap:12,background:'#fff',padding:12,borderRadius:8}}>
            <img src={it.thumb} style={{width:96,height:96,objectFit:'cover',borderRadius:8}} alt={it.name}/>
            <div style={{flex:1}}>
              <div style={{fontWeight:700}}>{it.name}</div>
              <div>Unit price: ${it.price.toFixed(2)}</div>
            </div>
            <div style={{display:'flex',alignItems:'center',gap:8}}>
              <button onClick={()=>dispatch(decrease(it.id))} style={{padding:'6px 10px'}}>-</button>
              <div>{it.qty}</div>
              <button onClick={()=>dispatch(increase(it.id))} style={{padding:'6px 10px'}}>+</button>
            </div>
            <div>
              <button onClick={()=>dispatch(remove(it.id))} style={{padding:'6px 10px'}}>Delete</button>
            </div>
          </div>
        ))}
      </div>

      <div style={{marginTop:16,display:'flex',gap:8}}>
        <button onClick={()=>alert('Coming Soon')} style={{padding:'10px 14px',background:'#16a34a',color:'#fff',borderRadius:6}}>Checkout</button>
        <Link to="/products" style={{padding:'10px 14px',border:'1px solid #ddd',borderRadius:6}}>Continue shopping</Link>
      </div>
    </div>
  );
}
