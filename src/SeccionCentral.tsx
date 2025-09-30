import FormularioLogin from "./FormularioLogin"
import Titulo from "./Titulo"
import "./SeccionCentral.css"

const SeccionCentral = () => {
    return <div>
              { /* Esto es un comentario*/ }
              <Titulo />
              <div style={{textAlign: "center"}}>
                <img className="Logo"
              src="/img/Universidad_de_Lima_logo.svg.png" alt=""/>
              </div>
              
              <FormularioLogin />
            </div>
}

export default SeccionCentral