import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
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

const MainRegistrar = () => {
  const navigate = useNavigate();

  const [nombreUsuario, setnombreUsuario] = useState("");
  const [claveUsuario, setclaveUsuario] = useState("");

  const RegistrarUsuario = () => {
    axios
      .post("http://localhost:3001/login/post", {
        nombreUsuario: nombreUsuario,
        claveUsuario: claveUsuario,
      })
      .then(() => {
        Swal.fire({
          title: " <strong>Registro exsitoso!</strong>",
          html:
            "<i>El producto <strong> " +
            nombreUsuario +
            " </strong> fue registrado con exito</i>",
          icon: "success",
          timer: 3000,
        });
        navigate("/");
      });
  };

  return (
    <>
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
                  <span className="h1 fw-bold mb-0">BIENVENIDO A PUMA </span>
                </div>

                <h5
                  className="fw-normal my-4 pb-3"
                  style={{ letterSpacing: "1px" }}
                >
                  Ingrese los datos para registrarse
                </h5>

                <MDBInput
                  wrapperClass="mb-4"
                  label="Nombre"
                  id="formControlLg"
                  type="email"
                  size="lg"
                  onChange={(e) => setnombreUsuario(e.target.value)}
                  required
                />
                <MDBInput
                  wrapperClass="mb-4"
                  label="Contraseña"
                  id="formControlLg"
                  type="password"
                  size="lg"
                  onChange={(e) => setclaveUsuario(e.target.value)}
                  required
                />

                <MDBBtn
                  className="mb-4 px-5"
                  color="dark"
                  size="lg"
                  type="submit"
                  onClick={RegistrarUsuario}
                >
                  Registrarse
                </MDBBtn>
                <MDBBtn
                  className="mb-4 px-5"
                  color="dark"
                  size="m"
                  type="submit"
                  onClick={() => navigate("/login")}
                >
                  Login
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
    </>
  );
};

export default MainRegistrar;
