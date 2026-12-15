import { createContext,useState } from "react";


const CartContext = createContext(null);

function CartProvider({children}){
    const[cartNumber, setCartNumber] = useState(0)


function clickHandler(){
    setCartNumber(prev => prev + 1)
}

    return (
        <CartContext.Provider value={{cartNumber, clickHandler}}>
            {children}
        </CartContext.Provider>
    )
}



export {CartContext, CartProvider};