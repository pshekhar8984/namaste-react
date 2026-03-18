import React from "react";
import {useDispatch, useSelector} from "react-redux"
import ItemList from "../components/ItemList"
import { clearCart } from "../utils/cartSlice";

const Cart = () => {

    const cartItems = useSelector((store) => store.cart.items)
    const dispatch = useDispatch()
    const handleClearCart = () => {
       dispatch(clearCart())
    }
    
    return(<div>
         <h1 className="name">Cart</h1>
         <button className="btn-cart" onClick={handleClearCart} >Clear Cart</button>
         <div className="cart-item">
            {cartItems.length === 0 && <h3>Your Cart is empty. Please add items to your cart !!</h3>}
            <ItemList items = {cartItems} />
         </div>
    </div>)
}

export default Cart;