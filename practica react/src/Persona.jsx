const miStyle = {
    backgroundColor: "blue",
    borderRadius: 20,
    padding: 20,
    marginTop: 30,
};

export function Person({ nombre = "Andres", apellido }) {
    return (
        <div>
            <h1>{nombre}</h1>
            <h1>{apellido}</h1>
        </div>
    );
}

export function Cliente({ Saldo }) {
    return (
        <div>
            <Person nombre="Antonio" />
            <Person apellido="lopez" />
            <h1>Saldo: {Saldo}</h1>

            <p style={miStyle}>Hola como va mi ritmo</p>
        </div>
    );
}