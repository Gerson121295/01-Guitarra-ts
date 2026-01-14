import { useEffect, useMemo, useState } from "react";
import {db} from '../data/db'
import type { Guitar, CartItem } from '../types'

export const useCart = () => {

  //inicializa el cart desde el localStorage
  const initialCart = () :CartItem[] => {
    const localStorageCart = localStorage.getItem('cart') //obtiene data del localStorage mediante 'cart' que es la clave
    return localStorageCart ? JSON.parse(localStorageCart) : [] //si hay data en el localStorage la convierte en JSON, si no hay se inicializa como un arreglo vacio
  }

  const [data] = useState(db);
  const [cart, setCart] = useState(initialCart);  //useState([]);

  const MAX_ITEMS = 5;
  const MIN_ITEMS = 1;

  //Guardar el cart en el localStorage cada vez que cambie el cart
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart)); //'cart' es la calve para acceder a la data del cart guardada
  }, [cart])

  function addToCart (item :Guitar){

    //Cuando un producto aun no ha sido agregado al carro retorna -1
    const itemExists = cart.findIndex(guitar => guitar.id === item.id)
    //console.log(itemExists);
    if(itemExists >= 0) { //Si Producto ya existe en el carrito, aumenta la cantidad 
      //console.log('Ya existe ...')

      //Si el producto del cart es = a MAX_ITEMS return salga
      if(cart[itemExists].quantity >= MAX_ITEMS ) return;

      const updatedCart = [...cart] //crea copia de datos del cart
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
  }

  function removeFromCart(id : Guitar['id']){
    //filter crea un nuevo array con todos los items menos el que no sea igual al id recibido por lo tanto se eliminaria ese item
    setCart(prevCart => prevCart.filter(guitar => guitar.id !== id));
  }

  function increaseQuanity(id : Guitar['id']){
    const updateCart = cart.map(item => {
      if(item.id === id && item.quantity< MAX_ITEMS ){ //&& item.quantity< MAX_ITEMS user solo puede pedir 5
        return{
          ...item, //hace una copia de la data del item seleccionado
          quantity: item.quantity + 1  //modifica solo la cantidad
        }
      }
      return item; //retorna los items no seleccionados
    })
    setCart(updateCart); //actualiza el carrito con un nuevo dato
  }

    function decreaseQuanity(id : Guitar['id']){
    const updateCart = cart.map(item => {
      if(item.id === id && item.quantity > MIN_ITEMS){ 
        return{
          ...item, //hace una copia de la data del item seleccionado
          quantity: item.quantity - 1  //modifica solo la cantidad
        }
      }
      return item; //retorna los items no seleccionados
    })
    setCart(updateCart); //actualiza el carrito con un nuevo dato
  }
  
  //Vaciar carrito
  function clearCart() {
    setCart([]) //se establece el cart en vacio []
  }


  
    //state derivado
    //const isEmpty = () => cart.length === 0; //retorna true o false
    /*const cartTotal = () => cart.reduce(
        (total, item) => //total es el acumulado, item es el elemento actual 
            total + (item.quantity * item.price), //sumar el acumulado + (cantidad*price del elemento actual)
             0); //0=valor inicial
*/
    //UseMemo para mas performance al codigo, isEmpty se ejecuta cuando cambie cart
    const isEmpty = useMemo(() => cart.length === 0, [cart]) //agregando useMemo isEmpty ya no es una funcion por lo tanto ya no se llama con ()

    //agregando useMemo el total se calculará cuando el carrito cambie, al agregar useMemo ya no se llama como funcion, no necesita parentesis ()
    const cartTotal = useMemo(() => cart.reduce(
        (total, item) => //total es el acumulado, item es el elemento actual 
            total + (item.quantity * item.price), //sumar el acumulado + (cantidad*price del elemento actual)
             0), [cart]); //0=valor inicial   - cart es la condicion de useMemo



    //Retorna propiedades y funciones
    return {
        data,
        cart,
        addToCart,
        removeFromCart,
        decreaseQuanity,
        increaseQuanity,
        clearCart,

        isEmpty,
        cartTotal
    }
}