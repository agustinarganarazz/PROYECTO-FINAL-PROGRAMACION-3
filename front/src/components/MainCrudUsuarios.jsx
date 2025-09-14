import axios from "axios";
import { useState, useEffect } from "react";

const MainCrudUsuarios = () => {
  const [idUsuario, setidUsuario] = useState(null);
  const [nombreUsuario, setnombreUsuario] = useState("");
  const [claveUsuario, setclaveUsuario] = useState("");
  const [editarUsuario, seteditarUsuario] = useState(false);
  const [verUsuario, setverUsuario] = useState([]);

  const ver = () => {
    axios.get("http://localhost:3001/usuarios").then((response) => {
      setverUsuario(response.data);
    });
  };

  const crear = () => {
    axios
      .post("http://localhost:3001/usuarios/post", {
        idUsuario: idUsuario,
        nombreUsuario: nombreUsuario,
        claveUsuario: claveUsuario,
      })
      .then(() => {
        ver();
        limpiarCampos();
      });
  };

  const editar = (e) => {
    e.preventDefault();
    axios
      .put(`http://localhost:3001/usuarios/put/${idUsuario}`, {
        idUsuario: idUsuario,
        nombreUsuario: nombreUsuario,
        claveUsuario: claveUsuario,
      })
      .then(() => {
        ver();
        limpiarCampos();
      });
  };

  const eliminar = (val) => {
    axios
      .delete(`http://localhost:3001/usuarios/delete/${val.idUsuario}`, {})
      .then(() => {
        ver();
        limpiarCampos();
      });
  };

  const updateProd = (val) => {
    seteditarUsuario(true);
    setidUsuario(val.idUsuario);
    setnombreUsuario(val.nombreUsuario);
    setclaveUsuario(val.claveUsuario);
  };

  const limpiarCampos = () => {
    seteditarUsuario(false);
    setnombreUsuario("");
    setclaveUsuario("");
  };

  useEffect(() => {
    ver();
  }, []);

  return (
    <form action="" onSubmit={editar}>
      <br />
      <div className="text-center">
        <div className="card-header">
          <h1>GESTION DE USUARIOS</h1>
        </div>

        <div className="card-body">
          <div className="input-group mb-3">
            <span className="input-group-text">NOMBRE USUARIO</span>
            <input
              type="num"
              className="form-control"
              value={nombreUsuario}
              onChange={(e) => setnombreUsuario(e.target.value)}
            />
          </div>
        </div>
        <div className="card-body">
          <div className="input-group mb-3">
            <span className="input-group-text">CLAVE USUARIO</span>
            <input
              type="text"
              className="form-control"
              value={claveUsuario}
              onChange={(e) => setclaveUsuario(e.target.value)}
            />
          </div>
        </div>

        <div>
          <div className="card-footer text-muted">
            {editarUsuario ? (
              <div>
                <button
                  type="submit"
                  className="btn btn-warning m-2"
                  onClick={editar}
                >
                  {" "}
                  ACTUALIZAR{" "}
                </button>
                <button
                  type="submit"
                  className="btn btn-info m-2"
                  onClick={limpiarCampos}
                >
                  {" "}
                  CANCELAR{" "}
                </button>
              </div>
            ) : (
              <button
                type="submit"
                className="btn btn-sucess m-2"
                onClick={crear}
              >
                {" "}
                REGISTRAR{" "}
              </button>
            )}
          </div>
        </div>
      </div>

      <br />
      <br />

      <table className="table table-striped">
        <thead>
          <tr>
            <th scope="col">ID USUARIO </th>
            <th scope="col">NOMBRE USUARIO </th>
            <th scope="col"> CLAVE USUARIO</th>
          </tr>
        </thead>
        <tbody>
          {verUsuario.map((val) => {
            return (
              <tr key={val.idUsuario}>
                <td>{val.idUsuario}</td>
                <td>{val.nombreUsuario}</td>
                <td>{val.claveUsuario}</td>

                <td>
                  <div
                    className="btn-group"
                    role="group"
                    aria-label="Basic example"
                  >
                    <button
                      type="button"
                      className="btn btn-info m-2"
                      onClick={() => {
                        updateProd(val);
                      }}
                    >
                      {" "}
                      EDITAR{" "}
                    </button>
                    <button
                      type="button"
                      className="btn btn-danger m-2"
                      onClick={() => {
                        eliminar(val);
                      }}
                    >
                      {" "}
                      ELIMINAR{" "}
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </form>
  );
};

export default MainCrudUsuarios;
