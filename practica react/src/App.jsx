
import Saludo from './Saludo';
import { TarjetaUsuario, Video } from './Componentes';
import MyButton from './otracosa';
import { Person,Cliente } from './Persona';
import './App.css';


function App() {
    return (

       <>
       
       <div id ="center">
            <h1>Mi primera aplicación React</h1>
            <h1>Bienvenido a mi aplicación</h1>

            <Saludo />

            <TarjetaUsuario
                nombre="Roitman"
                profesion="Desarrollo"
                descripcion="Backend"
            />

            <TarjetaUsuario
                nombre="Andres"
                profesion="Data"
                descripcion="SQL"
            />
                     <Video video={{
                url: "https://www.youtube.com/",
                title: "Aprendiendo React",
                description: "Mi primer video en React"
            }} />
            <MyButton/>
            <Cliente/>
            <>
            <h1>     </h1>
            </>


        </div>
                <div className="ticks">
                  Hola
                </div>
        <section id="spacer"> Lazy</section>
       
       
       </>

        
    );
}

function Profile() {
  return (
    <img
      src="https://i.imgur.com/MK3eW3As.jpg"
      alt="Katherine Johnson"
    />
  );
}

export default App;
