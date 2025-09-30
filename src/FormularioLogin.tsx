import "./FormularioLogin.css"
const FormularioLogin = () => {
    return <form action="" className="Caja1">
        <div className="Usuario">
            <label className="form-label"> Usuario: </label>
            <input className="form-control" type="text" />
        </div>
        <div className="Password">
            <label className="form-label">Password: </label>
            <input className="form-control" type="password " />
        </div>
        <button className="btn btn-success"  type='button'>Ingresar</button>
    </form>
}

export default FormularioLogin