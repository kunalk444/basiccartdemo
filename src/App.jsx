import Items from './Components/Items'
import './App.css'
import { useContext } from 'react'
import cartContext from './ContextApi/cart';
import Cart from './Components/Cart';

function App() {
  let[product,setProduct]=useContext(cartContext);
  return (
    <>
      <Items item="Mobile Phone" price={999}/>
      <Items item="Laptop" price={9999}/>
      <Items item="Laptop" price={9999}/>
      <Items item="AndroidTv" price={99999}/>
      <Cart />
    </>
  )
}

export default App
