import { createContext,useState } from "react";


const CartContext = createContext(null);

function CartREcord(){
    const[cartNumber, setCartNumber] = useState(0)
    return cartNumber
}

function clickHandler(){
    setCartNumber(prev => prev + 1)
}

export {CartContext, CartREcord,clickHandler};