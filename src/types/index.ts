

 //Interface o type define el tipo de dato de propiedad del objeto
export type Guitar = {  // interface Guitar {    //usando interface
    id:number
    name: string
    image: string
    description: string
    price: number
}

//Herencia de types o interfaces
//Agregar Guitar & en el type CartItem define que se heereda los campos que Guitar a CartItem
//export type CartItem = Guitar & {   
export interface CartItem extends Guitar {  
    quantity: number
}

//Utility Types: Pick(agrega), Omit(quita)
//Pick permite seleccionar atributos de un type y agregarlo a un nuevo
/* export type CartItem = Pick<Guitar, 'id' | 'name' | 'price'>  & { //Guitar(El type), 'id'|'name'(atributos a agregar al type)
    quantity: number
} */
//Extraer el campo id del type Guitar
//export type GuitarID = Pick<Guitar, 'id'>  //F1
//export type GuitarID = Guitar['id']  //F2 //solo toma 1 dato
