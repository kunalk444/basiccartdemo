import { useState } from "react";
import cartContext from "../ContextApi/cart";
function CartContextProvider(props){
    let obj={
        items:[],
        price:[]
    }
    let[product,setProduct]=useState(obj);

    return(<cartContext.Provider value={[product,setProduct]}>
        {props.children}
    </cartContext.Provider>
)}
console.log(cartContext);
export default CartContextProvider;