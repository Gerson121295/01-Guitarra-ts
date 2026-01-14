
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


//inicializa el cart desde el localStorage
  const initialCart = () :CartItem[] => {
    const localStorageCart = localStorage.getItem('cart') //obtiene data del localStorage mediante 'cart' que es la clave
    return localStorageCart ? JSON.parse(localStorageCart) : [] //si hay data en el localStorage la convierte en JSON, si no hay se inicializa como un arreglo vacio
  }


//Initial-State
export const initialState : CartState = {
    data: db,
    cart: initialCart() //inicializa el cart desde el localStorage o como un arreglo vacio
}

    const MAX_ITEMS = 5;
    const MIN_ITEMS = 1;

//Funcion del Reducer
export const cartReducer = (
    state: CartState = initialState, //state es de tipo CartState y se inicializa o es igual a initialState
    action: CartActions
) => {

    //Ejecutar la accion se puede hacer con un Switch Case o if
    if(action.type === 'add-to-cart'){

        //Cuando un producto aun no ha sido agregado al carro retorna -1
        const itemExists = state.cart.find(guitar => guitar.id === action.payload.item.id)
        
        let updatedCart: CartItem[] = [];
        if(itemExists){
            updatedCart = state.cart.map(item => {
                if(item.id === action.payload.item.id){
                    //Si el producto del cart es = a MAX_ITEMS return salga
                    if(item.quantity < MAX_ITEMS ) {
                        return{
                            ...item, //hace una copia de la data del item seleccionado
                            quantity: item.quantity + 1  //modifica solo la cantidad
                        }
                    }else{
                        return item; //retorna el item sin modificar
                    }
                }else{
                    return item; //retorna los items no seleccionados
                }
                })
                
    }else{ //si producto no existe se establece quantity en 1
      const newItem : CartItem = {...action.payload.item, quantity : 1 }
         updatedCart = [...state.cart, newItem]
    }
        return{
            ...state, //copia del state
            cart: updatedCart //actualiza el cart con el nuevo valor
        }
    }

    if(action.type === 'remove-from-cart'){
        //const updatedCart = state.cart.filter(item => item.id !== action.payload.id);
        const cart = state.cart.filter(item => item.id !== action.payload.id);
        
        return{
            ...state, //copia del state
            //cart: updatedCart //actualiza el cart con el nuevo valor
            cart //actualiza el cart con el nuevo valor
        }
    }

    if(action.type === 'decrease-quantity'){
        const cart = state.cart.map(item => {
            if(item.id === action.payload.id && item.quantity > MIN_ITEMS ){ //&& item.quantity< MAX_ITEMS user solo puede pedir 5
              return{
                ...item, //hace una copia de la data del item seleccionado
                quantity: item.quantity - 1  //modifica solo la cantidad
              }
            }
            return item; //retorna los items no seleccionados
        })
        return{
            ...state,
            cart  //cart:cart 
        }
    }

    if(action.type === 'increase-quantity'){
        const cart = state.cart.map(item => {
            if(item.id === action.payload.id && item.quantity < MAX_ITEMS ){ //&& item.quantity< MAX_ITEMS user solo puede pedir 5
              return{
                ...item, //hace una copia de la data del item seleccionado
                quantity: item.quantity + 1  //modifica solo la cantidad
              }
            }
            return item; //retorna los items no seleccionados
        })
        return{
            ...state,
            cart  //cart:cart 
        }
    }

    if(action.type === 'clear-cart'){
        
        return{
            ...state,
            cart: []
        }
    }

    
    //Siempre retornar el state
    return state;
}




