import axios from "axios";
import { useState, useEffect } from "react";

const MainCrudProductos = () => {
  const [idProducto, setIdProducto] = useState(null);
  const [idCategoria, setIdCategoria] = useState();
  const [nombreProducto, setnombreProducto] = useState("");
  const [talleProducto, settalleProducto] = useState("");
  const [precioProducto, setprecioProducto] = useState("");
  const [editarProducto, seteditarProducto] = useState(false);
  const [verProductos, setverProductos] = useState([]);

  const ver = () => {
    axios.get("http://localhost:3001/productos").then((response) => {
      setverProductos(response.data);
    });
  };

  const crear = () => {
    axios
      .post("http://localhost:3001/productos/post", {
        idProducto: idProducto,
        idCategoria: idCategoria,
        nombreProducto: nombreProducto,
        talleProducto: talleProducto,
        precioProducto: talleProducto,
      })
      .then(() => {
        ver();
        limpiarCampos();
      });
  };

  const editar = (e) => {
    e.preventDefault();
    axios
      .put(`http://localhost:3001/productos/put/${idProducto}`, {
        idProducto: idProducto,
        idCategoria: idCategoria,
        nombreProducto: nombreProducto,
        talleProducto: talleProducto,
        precioProducto: precioProducto,
      })
      .then(() => {
        ver();
        limpiarCampos();
      });
  };

  const eliminar = (val) => {
    axios
      .delete(`http://localhost:3001/productos/delete/${val.idProducto}`, {})
      .then(() => {
        ver();
        limpiarCampos();
      });
  };

  const updateProd = (val) => {
    seteditarProducto(true);
    setIdProducto(val.idProducto);
    setIdCategoria(val.idCategoria);
    setnombreProducto(val.nombreProducto);
    settalleProducto(val.talleProducto);
    setprecioProducto(val.precioProducto);
  };

  const limpiarCampos = () => {
    seteditarProducto(false);
    setIdCategoria("");
    setnombreProducto("");
    settalleProducto("");
    setprecioProducto("");
  };

  useEffect(() => {
    ver();
  }, []);

  return (
    <form action="" onSubmit={editar}>
      <br />
      <div className="text-center">
        <div className="card-header">
          <h1>GESTION DE PRODUCTOS</h1>
        </div>

        <div className="card-body">
          <div className="input-group mb-3">
            <span className="input-group-text">ID CATEGORIA</span>
            <input
              type="num"
              className="form-control"
              value={idCategoria}
              onChange={(e) => setIdCategoria(e.target.value)}
              required
            />
          </div>
        </div>
        <div className="card-body">
          <div className="input-group mb-3">
            <span className="input-group-text">NOMBRE DEL PRODUCTO</span>
            <input
              type="text"
              className="form-control"
              value={nombreProducto}
              onChange={(e) => setnombreProducto(e.target.value)}
            />
          </div>
        </div>
        <div className="card-body">
          <div className="input-group mb-3">
            <span className="input-group-text">TALLE DEL PRODUCTO</span>
            <input
              type="text"
              className="form-control"
              value={talleProducto}
              onChange={(e) => settalleProducto(e.target.value)}
            />
          </div>
        </div>
        <div className="card-body">
          <div className="input-group mb-3">
            <span className="input-group-text">PRECIO DEL PRODUCTO</span>
            <input
              type="num"
              className="form-control"
              value={precioProducto}
              onChange={(e) => setprecioProducto(e.target.value)}
            />
          </div>
        </div>

        <div>
          <div className="card-footer text-muted">
            {editarProducto ? (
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
                className="btn btn-success m-2"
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
            <th scope="col">ID PRODUCTO </th>
            <th scope="col">ID CATEGORIA </th>
            <th scope="col"> NOMBRE DEL PRODUCTO</th>
            <th scope="col"> TALLE DEL PRODUCTO</th>
            <th scope="col"> PRECIO DEL PRODUCTO</th>
          </tr>
        </thead>
        <tbody>
          {verProductos.map((val) => {
            return (
              <tr key={val.idProducto}>
                <td>{val.idProducto}</td>
                <td>{val.idCategoria}</td>
                <td>{val.nombreProducto}</td>
                <td>{val.talleProducto}</td>
                <td>{val.precioProducto}</td>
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

export default MainCrudProductos;
