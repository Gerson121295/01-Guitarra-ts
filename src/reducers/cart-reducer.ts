
import { db } from '../data/db';
import type { CartItem, Guitar } from '../types';

//Acciones del reducer
export type CartActions = 
        { type: 'add-to-cart', payload: { item: Guitar } }
    |   { type: 'remove-from-cart', payload: { id : Guitar['id'] } }
    |   { type: 'increase-quantity', payload: { id : Guitar['id'] } }
    |   { type: 'decrease-quantity', payload: { id : Guitar['id'] } }
    |   { type: 'clear-cart' }

//State
export type CartState = {
    data: Guitar[]
    cart: CartItem[]
}

//Initial-State
export const initialState : CartState = {
    data: db,
    cart: []
}

//Funcion del Reducer
export const cartReducer = (
    state: CartState = initialState, //state es de tipo CartState y se inicializa o es igual a initialState
    action: CartActions
) => {

     const MAX_ITEMS = 5;
     const MIN_ITEMS = 1;

    //Ejecutar la accion se puede hacer con un Switch Case o if
    if(action.type === 'add-to-cart'){

        //Cuando un producto aun no ha sido agregado al carro retorna -1
        const itemExists = state.cart.findIndex(guitar => guitar.id === item.id)
        //console.log(itemExists);
        if(itemExists >= 0) { //Si Producto ya existe en el carrito, aumenta la cantidad 
        //console.log('Ya existe ...')

        //Si el producto del cart es = a MAX_ITEMS return salga
        if(state.cart[itemExists].quantity >= MAX_ITEMS ) return;

        const updatedCart = [...state.cart] //crea copia de datos del cart
        updatedCart[itemExists].quantity++ //aumenta en 1 la cantidad del item(product)
        setCart(updatedCart) //actualiza el nuevo valor del Cart

    }else{ //si producto no existe se establece quantity en 1
      //console.log('No existe... Agregando...')
      //item.quantity = 1;
      // setCart([...cart, item])
      //newItem es tipo CartItem el cual se le pasa los datos de item y se le agrega quantity:1
       const newItem : CartItem = {...item, quantity : 1 }
       setCart([...cart, newItem])
      //setCart(prevCart => [...prevCart, item]) //prevCart es el state del cart anterior
      
    }


        return{

        }
    }

    if(action.type === 'remove-from-cart'){

        return{
            ...state
        }
    }

    if(action.type === 'decrease-quantity'){

        return{
            ...state
        }
    }

    if(action.type === 'increase-quantity'){

        return{
            ...state
        }
    }

    if(action.type === 'clear-cart'){

        return{
            ...state
        }
    }

    
    //Siempre retornar el state
    return state;
}




