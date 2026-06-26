import {createContext,useReducer} from "react";


export const CartContext=createContext();


function reducer(state,action){

if(action.type==="ADD"){

return [...state,action.payload]

}

return state;

}



export function CartProvider({children}){


const [cart,dispatch]=useReducer(reducer,[]);


return(

<CartContext.Provider value={{cart,dispatch}}>

{children}

</CartContext.Provider>

)

}