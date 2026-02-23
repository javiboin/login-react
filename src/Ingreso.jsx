import { useState } from "react"
import { SignIn } from "./SignIn"
import { Register } from "./Register"

export const Ingreso = () => {
    const [login, setLogin] = useState(true)

    const toggleLogin = () => {
        setLogin(!login)
    }

    return (
        <div>
            <h1>Ingreso a la Página</h1>
            {login ?
                    <SignIn onSwitchToRegister={toggleLogin} />
                :
                    <Register onSwitchToSignIn={toggleLogin} />
            }
        </div>
    )
}
