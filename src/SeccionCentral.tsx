import FormularioLogin from "./FormularioLogin"
import Titulo from "./Titulo"
import "./SeccionCentral.css"

const SeccionCentral = () => {
    return <div>
              { /* Esto es un comentario*/ }
              <Titulo />
              <img className="Logo"
              src="/img/Universidad_de_Lima_logo.svg.png" alt=""/>
              <FormularioLogin />
            </div>
}

export default SeccionCentral