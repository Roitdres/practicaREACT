export function Person({nombre ="Andres",apellido}){
   return(<div>
      <h1>{nombre}</h1>
      <h1>{apellido}</h1>
    </div>); 
}

export function Cliente({ Saldo}){
    return(<div>
    <Person nombre="Antonio"/>
    <Person apellido="lopez"/>
    <h1></h1>
    </div>
    );
}