
import type { CartActions } from '../reducers/cart-reducer';
import type { Guitar } from '../types'


//Types definidas en carpeta types/index.ts 

 //Interface o type define el tipo de dato de propiedad del objeto
/*type Guitar = {  // interface Guitar {    //usando interface
    id:number
    name: string
    image: string
    description: string
    price: number
}
 */
//F definir los types de los props que recibe la function Guitar
type GuitarProps = {
    guitar:Guitar, 
    //addToCart: (item: Guitar) => void  //F1 usando custom hook
    dispatch: React.ActionDispatch<[action: CartActions]> //F2 usando reducer
}

//Define el tipo de dato de las props que se recibe: : {guitar:Guitar, addToCart: (item: Guitar) => void}
//export default function Guitar ({guitar, addToCart} : {guitar:Guitar, addToCart: (item: Guitar) => void}) {  //(props)  //cart  //, setCart
//export default function Guitar ({guitar, addToCart} : GuitarProps){  //(props)  //cart  //, setCart
export default function Guitar ({guitar, dispatch} : GuitarProps){  //(props)  //cart  //, setCart

    const { name, image, description, price} = guitar;

/*     const handleClick = (guitar) => {
        //console.log(`diste clic ${id}`)
        //setCart([...cart, guitar]); //forma cuando se recibe el cart
        setCart(prevCart => [...prevCart, guitar]); //F cuando no se recibe cart solo el setCart se usa state anterior
    } */



    return (
         <div className="col-md-6 col-lg-4 my-4 row align-items-center">
                <div className="col-4">
                    <img className="img-fluid" src={`/img/${image}.jpg`} alt="imagen guitarra" />
                </div>
                <div className="col-8">
                    <h3 className="text-black fs-4 fw-bold text-uppercase">{name}</h3>
                    <p>{description}</p>
                    <p className="fw-black text-primary fs-3">${price}</p>
                    <button 
                        type="button"
                        className="btn btn-dark w-100"
                        onClick={
                            //() => handleClick(guitar) //llama a la funcion
                            //() => setCart(prevCart => [...prevCart, guitar]) //Se ejecuta aqui 
                            //() => addToCart(guitar) //funcion que viene del padre //F1 usando custom hook
                            () => dispatch({ type: 'add-to-cart', payload: { item: guitar } }) //F2 usando reducer
                        }
                    >Agregar al Carrito</button>
                </div>
            </div>
    )
}