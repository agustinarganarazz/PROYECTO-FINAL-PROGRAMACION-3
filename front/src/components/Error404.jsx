import { Link } from "react-router-dom";

const Error404 = () => {
  return (
    <div className="container d-flex justify-content-center -100 ">
      <div>
        <br />
        <br />
        <br />
        <img
          src="https://api.cxl8rgz-articulos1-p1-public.model-t.cc.commerce.ondemand.com/medias/Antihuman-1400x401-ErrorPage-ES-CL-1400W.png?context=bWFzdGVyfGltYWdlc3wyNTM5Nzh8aW1hZ2UvcG5nfGhiNy9oMGMvOTAzNDM1OTYwMzIzMC9BbnRpaHVtYW5fMTQwMHg0MDFfRXJyb3JQYWdlX0VTX0NMXzE0MDBXLnBuZ3w0Mzg0MzFjZWQ4NTZlOGE0NDY1YzkzMzRkN2U1NzFlMjgzYTA2YjRjMmJjNmViYzFmNWMzMjRlNmZhMzk3ZTlj"
          alt="Error404Puma"
        />
        <br />
        <br />
        <br />
        <div className="container">
          <Link to="/main" className="btn btn-info mx-auto d-block">
            VOLVER
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Error404;
