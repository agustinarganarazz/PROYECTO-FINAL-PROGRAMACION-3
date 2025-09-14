import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

import {
  MDBBtn,
  MDBContainer,
  MDBCard,
  MDBCardBody,
  MDBCardImage,
  MDBRow,
  MDBCol,
  MDBIcon,
  MDBInput,
} from "mdb-react-ui-kit";

const MainLogin = () => {
  const noti = withReactContent(Swal);
  let navigate = useNavigate();

  const [nombreUsuario, setnombreUsuario] = useState("");
  const [claveUsuario, setclaveUsuario] = useState("");

  const handleSubmitN = (e) => {
    setnombreUsuario(e.target.value);
  };
  const handleSubmitC = (e) => {
    setclaveUsuario(e.target.value);
  };

  const validarUsuario = () => {
    axios
      .post("http://localhost:3001/login", {
        nombreUsuario: nombreUsuario,
        claveUsuario: claveUsuario,
      })
      .then(() => {
        navigate("/main");
        Swal.fire({
          title: " <strong>Bienvenido a Puma</strong>",
          icon: "success",
          timer: 3000,
        });
      })
      .catch(() => {
        noti.fire({
          icon: "error",
          title: "Oops...",
          text: "¡No se encontró el usuario!",
          footer: "Intente nuevamente, o contáctese con un administrador.",
        });
      });
  };

  return (
    <MDBContainer className="my-5">
      <MDBCard>
        <MDBRow className="g-0">
          <MDBCol md="6">
            <MDBCardImage
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSs_K1YY5Kz5k1Qw3EXEkaaENHTrrpJrtmCzw&usqp=CAU"
              alt="login form"
              className="rounded-start w-100"
            />
          </MDBCol>

          <MDBCol md="6">
            <MDBCardBody className="d-flex flex-column">
              <div className="d-flex flex-row mt-2">
                <MDBIcon
                  fas
                  icon="cubes fa-3x me-3"
                  style={{ color: "#ff6219" }}
                />
                <span className="h1 fw-bold mb-0">BIENVENIDO</span>
              </div>

              <h5
                className="fw-normal my-4 pb-3"
                style={{ letterSpacing: "1px" }}
              >
                Iniciar sesión en su cuenta
              </h5>

              <MDBInput
                wrapperClass="mb-4"
                label="Usuario"
                id="formControlLg"
                type="email"
                size="lg"
                onChange={handleSubmitN}
              />
              <MDBInput
                wrapperClass="mb-4"
                label="Contraseña"
                id="formControlLg"
                type="password"
                size="lg"
                onChange={handleSubmitC}
              />

              <MDBBtn
                className="mb-4 px-5"
                color="dark"
                size="lg"
                type="submit"
                onClick={validarUsuario}
              >
                Login
              </MDBBtn>
              <MDBBtn
                className="mb-4 px-5"
                color="dark"
                size="m"
                type="submit"
                onClick={() => navigate("/registrar")}
              >
                Registrarse
              </MDBBtn>
              <MDBBtn
                className="mb-4 px-5"
                color="dark"
                size="m"
                type="submit"
                onClick={() => navigate("/")}
              >
                Volver
              </MDBBtn>

              <div className="d-flex flex-row justify-content-start">
                <a href="#!" className="small text-muted me-1">
                  Condiciones de uso.
                </a>
                <a href="#!" className="small text-muted">
                  Política de privacidad
                </a>
              </div>
            </MDBCardBody>
          </MDBCol>
        </MDBRow>
      </MDBCard>
    </MDBContainer>
  );
};

export default MainLogin;
