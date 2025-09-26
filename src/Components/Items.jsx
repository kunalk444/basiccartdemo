import React, { useContext } from 'react'
import cartContext from '../ContextApi/cart'
function Items(props) {
  let [product,setProduct]=useContext(cartContext);
  return (
    <div className="itemcss">
        <h1>{props.item}</h1>
        <h2>{props.price}</h2>
        <button onClick={
          ()=>{
              setProduct(()=>({
                items:[...product.items,props.item],
                price:[...product.price,props.price]
            }));
            console.log(product);
          }}>Add To Cart!
            </button>
    </div>
  )
}

export default Items