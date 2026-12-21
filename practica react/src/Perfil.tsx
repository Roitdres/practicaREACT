import { useState, useEffect, useContext } from 'react';
import { TemaContext } from './TemaContext';


interface Pokemon {
  name: string;
  sprites: { front_default: string };
}


function Perfil (){
const [age, setAge] = useState(20);
const [name,setname] =useState("CARLOS");
const [otronombre ,setOtronombre] =useState("");
const [pokemon, setPokemon] = useState<Pokemon | null>(null);
const [id, setId] = useState("1");
const tema = useContext(TemaContext);

useEffect(() => {
  let cancelado = false;

  const obtenerPokemon = async () => {
    setPokemon(null);
    if (!id) return;
    const respuesta = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    if (!respuesta.ok) return;
    const data: Pokemon = await respuesta.json();
    if (!cancelado) setPokemon(data);
  };

  obtenerPokemon();
  return () => { cancelado = true; };
}, [id]);


return(
    
    <>
    <h2>Nombre: {name}</h2>
    <p>Edad: {age}</p>
     {age >= 45 && <p>No puede más</p>}
     <input  
     type="text"
    onChange={(e) => setId(e.target.value)}
    placeholder="ID del Pokémon..."
     />

     {pokemon && (
        <div>
          <p>Pokémon #{id}: {pokemon.name}</p>
          <img src={pokemon.sprites.front_default} alt={pokemon.name} />
        </div>
      )}


    <input 
    
    type ="text"
    value={otronombre}
    onChange={(e) => setOtronombre(e.target.value)}
  placeholder="Nuevo nombre..."
    />
    <button onClick={() => {setAge(age+1)}}  > cumplir años</button>
    <button onClick={() => {setname(otronombre)}}> Cambiar nombre </button>
    
    </>
);


}

export default Perfil ;