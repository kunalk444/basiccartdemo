import React from 'react'
import { useContext } from 'react'
import cartContext from '../ContextApi/cart';

function Cart() {
  let [product,setProduct]=useContext(cartContext);
  return (
    <div>
        <h1>Items in cart are:</h1>
        <ul>
          {
            product.items && product.items.map((item)=>{
                return(<li>{item}</li>)
            })
          }
        </ul>
        <h1>Total amt is:</h1>
        {product.price && product.price.reduce((a,b) => a+b,0)}
    </div>
    
)}

export default Cart