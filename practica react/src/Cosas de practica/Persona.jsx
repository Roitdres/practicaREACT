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
        <div className="header">
            <Person nombre="Antonio" />
            <Person apellido="lopez" />
            <h1 className="cliente-mensaje" >Saldo: {Saldo}</h1>

            <p style={miStyle}>Oye como va mi ritmo</p>
        </div>
    );
}