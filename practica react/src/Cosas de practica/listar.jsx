const UserList = () => {
 // Lista de usuarios
 const users = [
 { id: 1, name: 'Fernando' },
 { id: 2, name: 'Lazy' },
 { id: 3, name: 'Natalia' },
 ];
 return (
    <div>
        <h2>Usuarios</h2>
        <ul>
        {users.map((user) => (
        <li key={user.id}>
        {/* Siempre se recomienda usar una key
        única, como el ID */}
        👤 {user.name}
        </li>
        ))}
        </ul>
    </div>
   );
};

export default UserList;