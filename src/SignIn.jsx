export const SignIn = ({ onSwitchToRegister }) => {
    return (
        <div>
            <h3>Ingresa con tu cuenta</h3>
            <form style={{display: 'flex', flexDirection: 'column'}}>
                <label htmlFor="email">Correo</label>
                <input type="text" name="email" />
                <label htmlFor="password">Contraseña</label>
                <input type="password" name="password" />
                <button type="submit">Ingresar</button>
                <p><b>¿No tienes Cuenta? <a onClick={onSwitchToRegister}>Registrate</a></b></p>
            </form>
        </div>
    )
}
