
export function TarjetaUsuario({nombre,profesion, descripcion }) {

    return (
        <div>
            <h1>{nombre}</h1>
            <h2>{profesion}</h2>
            <h3>{descripcion}</h3>
        </div>
        
    );
}

export function Video({ video }) {
    return (
        <div>
            <h1>{video.title}</h1>
        </div>
    );
}
