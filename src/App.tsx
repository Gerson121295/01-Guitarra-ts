import { useEffect, useReducer } from "react";
import Guitar from "./components/Guitar"
import { Header } from "./components/Header"
import { cartReducer, initialState } from "./reducers/cart-reducer";

function App() {
  
  //F2: REDUCER -Extrae el state y dispatch del reducer cartReducer
  const [state, dispatch] = useReducer(cartReducer, initialState);

 //Guardar el cart en el localStorage cada vez que cambie el cart
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(state.cart)); //'cart' es la calve para acceder a la data del cart guardada
  }, [state.cart])

  return (
    <>
    <Header
      cart={state.cart}
      dispatch={dispatch}
    />

    <main className="container-xl mt-5">
        <h2 className="text-center">Nuestra Colección</h2>

        <div className="row mt-5">
            {
              state?.data.map((guitar) => ( 
                <Guitar
                  key={guitar.id}
                  guitar={guitar} 
                  //cart={cart}
                  //setCart={setCart}                
                  dispatch={dispatch} 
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
