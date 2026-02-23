export const Register = ({ onSwitchToSignIn }) => {
    return (
        <div>
            <h3>Formulario de registro</h3>
            <form action="" style={{ display: 'flex', flexDirection: 'column' }}>
                <label htmlFor="email">Correo</label>
                <input type="text" name="email" />
                <label htmlFor="password">Contraseña</label>
                <input type="password" name="password" />
                <label htmlFor="confirmPassword">Contraseña nuevamente</label>
                <input type="password" name="confirmPassword" />
                <label htmlFor="name">Nombre:</label>
                <input type="text" name="name" />
                <label htmlFor="lastName">Apellido:</label>
                <input type="text" name="lastName" />
                <label htmlFor="age">Edad:</label>
                <input type="number" name="age" />
                <label htmlFor="emotions">Caracteristicas:</label>
                <input type="text" name="emotions" />
                <button type="submit">Enviar</button>
                <p><b>¿Tienes Cuenta? <a onClick={onSwitchToSignIn}>Ingresa con tu cuenta</a></b></p>
            </form>
        </div>
    )
}
