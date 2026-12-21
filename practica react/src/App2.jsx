import { useState } from 'react';
import Perfil from './Perfil';
import UserList from './listar';
import { TemaContext } from './TemaContext';
import BuscarPokemon from './EjemploPokemon/BuscadorPokemon';
import {PokemonContext} from './EjemploPokemon/PokemonContext';



function App2() {

  //const [tema, setTema] = useState('oscuro');
 const [favorito, setFavorito] = useState('');
  

return(
  <>
  
   {/* <Perfil />
   <UserList /> */}
   <PokemonContext.Provider value={{ favorito, setFavorito }}> 
    <h2>Favorito actual: {favorito || 'Ninguno'}</h2>
    <BuscarPokemon />
   </PokemonContext.Provider>


  

  </>

  
    
  
);
}
export default App2;


/*  export default function TodoList() {
  const name = 'Lazy Y. Aslan';
  return (
    <h1>Lista de tareas pendientes de {name}</h1>
  );
}*/

/*const today = new Date();

function formatDate(date) {
  return new Intl.DateTimeFormat(
    'es-ES',
    { weekday: 'long' }
  ).format(date);
}

export default function TodoList() {
  return (
    <h1>Lista de tareas pendientes del {formatDate(today)}</h1>
  );
}*/

/*export default function TodoList() {
  return (
    <ul style={{
      backgroundColor: '#ffae00cc',
      color: '#ffffff'
    }}>
      <li>Mejorar el videoteléfono</li>
      <li>Preparar clases de aeronáutica</li>
      <li>Trabajar en el motor de alcohol</li>
    </ul>
  );
}*/
/*const baseUrl = 'https://i.imgur.com/';
const person = {
  name: 'Gregorio Y. Zara',
  imageId: '7vQD0fP',
  imageSize: 's',
  theme: {
    backgroundColor: 'black',
    color: 'pink'
  }
};

export default function TodoList() {
  return (
    <div style={person.theme}>
      <h1>Tareas pendientes de {person.name}</h1>
      <img
        className="avatar"
        src="{baseUrl}{person.imageId}{person.imageSize}.jpg"
        alt={person.name}
      />
      <ul>
      <li>Mejorar el videoteléfono</li>
      <li>Preparar clases de aeronáutica</li>
      <li>Trabajar en el motor de alcohol</li>
      </ul>
    </div>
  );
}*/

// const people = [
//   'Creola Katherine Johnson: matemática',
//   'Mario José Molina-Pasquel Henríquez: químico',
//   'Mohammad Abdus Salam: físico',
//   'Percy Lavon Julian: químico',
//   'Subrahmanyan Chandrasekhar: astrofísico'
// ];

// export default function List() {
//   const listItems = people.map(person =>
//     <li>{person}</li>
//   );
//   return <ul>{listItems}</ul>;
// }

