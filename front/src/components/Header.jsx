import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";

const Header = () => {
  return (
    <div>
      <Navbar bg="dark" variant="dark">
        <Container>
          <Navbar.Brand href="/main">
            <img
              src="https://static.vecteezy.com/system/resources/previews/022/100/980/original/puma-logo-transparent-free-png.png"
              width="100"
              height="100"
              alt=""
            />
          </Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link href="/crudProductos">PRODUCTOS</Nav.Link>
            <Nav.Link href="/crudCategoria">CATEGORIAS</Nav.Link>
            <Nav.Link href="/crudUsuarios">USUARIOS</Nav.Link>
          </Nav>
        </Container>
      </Navbar>
    </div>
  );
};

export default Header;
