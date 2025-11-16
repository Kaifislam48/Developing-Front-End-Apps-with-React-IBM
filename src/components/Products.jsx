// src/components/Products.jsx
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import PLANTS from '../data/plants';
import { addToCart } from '../store/slices/cartSlice';

export default function Products(){
  const dispatch = useDispatch();
  const cartItems = useSelector(s => s.cart.items);
  const cartMap = Object.fromEntries(Object.values(cartItems).map(it => [it.id, it]));

  // group by category
  const grouped = PLANTS.reduce((acc,p)=>{
    (acc[p.category] ||= []).push(p);
    return acc;
  },{});

  return (
    <div style={{padding:20}}>
      <h2>Plants for Sale</h2>
      <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:16}}>
        {Object.entries(grouped).map(([cat, plants]) => (
          <div key={cat} style={{background:'#fff',padding:12,borderRadius:8,boxShadow:'0 1px 4px rgba(0,0,0,0.06)'}}>
            <h3>{cat}</h3>
            <div style={{display:'flex',flexDirection:'column',gap:12}}>
              {plants.map(p=>{
                const disabled = !!cartMap[p.id];
                return (
                  <div key={p.id} style={{display:'flex',alignItems:'center',gap:12}}>
                    <img src={p.thumb} alt={p.name} style={{width:80,height:80,objectFit:'cover',borderRadius:8}}/>
                    <div style={{flex:1}}>
                      <div style={{fontWeight:600}}>{p.name}</div>
                      <div style={{color:'#666'}}>${p.price.toFixed(2)}</div>
                    </div>
                    <div>
                      <button
                        onClick={()=>dispatch(addToCart({id:p.id,name:p.name,price:p.price,thumb:p.thumb}))}
                        disabled={disabled}
                        style={{
                          padding:'8px 12px',
                          borderRadius:6,
                          background: disabled? '#ddd' : '#16a34a',
                          color: disabled ? '#666' : '#fff',
                          border:'none',
                          cursor: disabled ? 'not-allowed' : 'pointer'
                        }}>
                        {disabled ? 'Added' : 'Add to Cart'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
