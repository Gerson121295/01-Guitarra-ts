import { useReducer } from "react";
import Guitar from "./components/Guitar"
import { Header } from "./components/Header"
import { useCart } from "./hooks/useCart"
import { cartReducer, initialState } from "./reducers/cart-reducer";

function App() {

  //F1: HOOK -Extrae propiedades y funciones del custom hook useCart
  const {   
          //data,
          cart,
          //addToCart,
          removeFromCart,
          decreaseQuanity,
          increaseQuanity,
          clearCart,
          isEmpty,
          cartTotal
  } = useCart();

  
  //F2: REDUCER -Extrae el state y dispatch del reducer cartReducer
  const [state, dispatch] = useReducer(cartReducer, initialState);


  return (
    <>
    <Header
      cart={cart}
      removeFromCart={removeFromCart}
      increaseQuanity={increaseQuanity}
      decreaseQuanity={decreaseQuanity}
      clearCart={clearCart}

      isEmpty={isEmpty}
      cartTotal={cartTotal}
    />

    <main className="container-xl mt-5">
        <h2 className="text-center">Nuestra Colección</h2>

        <div className="row mt-5">
            {
              //data.map((guitar) => ( //USANDO CUSTOMHOOK
              state?.data.map((guitar) => ( //USANDO REDUCER
                <Guitar
                  key={guitar.id}
                  guitar={guitar} 
                  //cart={cart}
                  //setCart={setCart}
                  //addToCart={addToCart} //USANDO CUSTOMHOOK
                  dispatch={dispatch} //USANDO REDUCER
                />
              ))
            }
        </div>
    </main>

    <footer className="bg-dark mt-5 py-5">
        <div className="container-xl">
            <p className="text-white text-center fs-4 mt-4 m-md-0">GuitarLA - Todos los derechos Reservados</p>
        </div>
    </footer>
    </>
  )
}

export default App
