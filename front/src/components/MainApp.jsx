import Carousel from "react-bootstrap/Carousel";
import Card from "react-bootstrap/Card";
import CardGroup from "react-bootstrap/CardGroup";

const MainApp = (props) => {
  console.log(props.Hola);

  return (
    <>
      <Carousel data-bs-theme="dark">
        <Carousel.Item>
          <img
            className="d-block w-100"
            src="https://ar.puma.com/media/contentmanager/content/23SS_Ecom_Global_Football_Eclipse-Pack_Future_FullBleedHero_Large_Desktop_1440x500px%20(1).jpg"
            alt="First slide"
          />
          <Carousel.Caption>
            <h5>First slide label</h5>
          </Carousel.Caption>
        </Carousel.Item>
        <Carousel.Item>
          <img
            className="d-block w-100"
            src="https://ar.puma.com/media/contentmanager/content/RHUIGI_FullBleedHero1440x500_1.jpg"
            alt="Second slide"
          />
          <Carousel.Caption>
            <h5>Second slide label</h5>
          </Carousel.Caption>
        </Carousel.Item>
        <Carousel.Item>
          <img
            className="d-block w-100"
            src="https://ar.puma.com/media/contentmanager/content/23SS_ECOM_Global_RT_Seasons_Marketing-LP_FullBleedHero_Desktop_1440x500_1.jpg"
            alt="Third slide"
          />
          <Carousel.Caption>
            <h5>Third slide label</h5>
          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>
      {/* ------------------------------------- */}
      <div>
        <br />
        <h1 className="text-center">PRODUCTOS DESTACADOS</h1>
        <br />
      </div>
      {/* ------------------------------------- */}
      <div>
        <CardGroup
          className="container d-flex justify-content-center "
          style={{ width: "100rem" }}
        >
          <Card>
            <Card.Img
              variant="top"
              src="https://img.segmentify.com/s/fit-in/361x361/images.puma.net/images/384301/13/sv01/fnd/ARG/"
            />
            <Card.Body>
              <Card.Title>Zapatillas R78 Voyage</Card.Title>
              <Card.Text>$21299.00</Card.Text>
            </Card.Body>
          </Card>
          <Card>
            <Card.Img
              variant="top"
              src="https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_480,h_480/global/538164/01/mod01/fnd/ARG/fmt/png"
            />
            <Card.Body>
              <Card.Title>
                Buzo con capucha de manga larga Scuderia Ferrari para hombre
              </Card.Title>
              <Card.Text>$44299.00</Card.Text>
            </Card.Body>
          </Card>
          <Card>
            <Card.Img
              variant="top"
              src="https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_480,h_480/global/107441/03/sv01/fnd/ARG/fmt/png"
            />
            <Card.Body>
              <Card.Title>
                Botines de futbol para hombre ULTRA Match TT
              </Card.Title>
              <Card.Text>$47999.00</Card.Text>
            </Card.Body>
          </Card>
        </CardGroup>
      </div>
      <br />
      <br />
      <br />
      {/* ------------------------------------- */}
      <Carousel data-bs-theme="dark">
        <Carousel.Item>
          <img
            className="d-block w-100"
            src="https://ar.puma.com/media/contentmanager/content/PRECIOS%20JUSTOS-Desktop-Home%20Page-1440%20x%20500px.jpg "
            alt="First slide"
          />
          <Carousel.Caption>
            <h5>First slide label</h5>
          </Carousel.Caption>
        </Carousel.Item>
        <Carousel.Item>
          <img
            className="d-block w-100"
            src="https://ar.puma.com/media/contentmanager/content/21SS_ECOM_MF_SP_Prime_RS-Fast-Intro_Q5_FullBleedHero_Desktop_1440x350_1.jpg"
            alt="Second slide"
          />
          <Carousel.Caption>
            <h5>Second slide label</h5>
          </Carousel.Caption>
        </Carousel.Item>
        <Carousel.Item>
          <img
            className="d-block w-100"
            src="https://ar.puma.com/media/contentmanager/content/UNISEX%201440X350.jpg"
            alt="Third slide"
          />
          <Carousel.Caption>
            <h5>Third slide label</h5>
          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>{" "}
      <br />
      {/* ------------------------------------- */}
      <div>
        <br />
        <h1 className="text-center"> HOMBRES MUJERES Y NIÑOS</h1> <hr />
        <br />
      </div>
      {/* ------------------------------------- */}
      <div>
        <CardGroup
          className="container d-flex justify-content-center "
          style={{ width: "100rem" }}
        >
          <Card>
            <Card.Img
              variant="top"
              src="https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_480,h_480/global/107436/02/sv01/fnd/ARG/fmt/png"
            />
            <Card.Body>
              <Card.Title>
                Botines de futbol para juveniles FUTURE Play TT
              </Card.Title>
              <Card.Text>$26999.00</Card.Text>
            </Card.Body>
          </Card>
          <Card>
            <Card.Img
              variant="top"
              src="https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_480,h_480/global/107446/03/sv01/fnd/ARG/fmt/png"
            />
            <Card.Body>
              <Card.Title>Botines de futbol juveniles ULTRA Play TT</Card.Title>
              <Card.Text>$26999.00</Card.Text>
            </Card.Body>
          </Card>
          <Card>
            <Card.Img
              variant="top"
              src="https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_480,h_480/global/041841/01/fnd/ARG/fmt/png"
            />
            <Card.Body>
              <Card.Title>Guantes Future Ultimate</Card.Title>
              <Card.Text>$60499.00</Card.Text>
            </Card.Body>
          </Card>
        </CardGroup>
      </div>
      <div>
        <CardGroup
          className="container d-flex justify-content-center "
          style={{ width: "100rem" }}
        >
          <Card>
            <Card.Img
              variant="top"
              src="https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_480,h_480/global/670559/79/fnd/ARG/fmt/png"
            />
            <Card.Body>
              <Card.Title>Campera juvenil acolchada Essentials</Card.Title>
              <Card.Text>$30799</Card.Text>
            </Card.Body>
          </Card>
          <Card>
            <Card.Img
              variant="top"
              src="https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_480,h_480/global/389428/01/sv01/fnd/ARG/fmt/png"
            />
            <Card.Body>
              <Card.Title>Zapatillas Slipstream Lo Super Comic</Card.Title>
              <Card.Text>$604999.00</Card.Text>
            </Card.Body>
          </Card>
          <Card>
            <Card.Img
              variant="top"
              src="https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_480,h_480/global/307576/01/sv01/fnd/ARG/fmt/png"
            />
            <Card.Body>
              <Card.Title>
                Zapatillas Slipstream Motorsports de la Scuderia Ferrari
              </Card.Title>
              <Card.Text>$60699.00</Card.Text>
            </Card.Body>
          </Card>
        </CardGroup>
      </div>
      <br />
      <br />
      <br />
      <div>
        <br />
        <h1 className="text-center">LO MAS VENDIDO</h1> <hr />
        <br />
      </div>
      <br />
      <br />
      <br />
      <div>
        <CardGroup
          className="container d-flex justify-content-center "
          style={{ width: "100rem" }}
        >
          <Card>
            <Card.Img
              variant="top"
              src="https://img.segmentify.com/s/fit-in/360x360/images.puma.net/images/388258/01/sv01/fnd/ARG/"
            />
            <Card.Body>
              <Card.Title>Zapatillas CA PRO CLASSIC</Card.Title>
              <Card.Text>$38099.00</Card.Text>
            </Card.Body>
          </Card>
          <Card>
            <Card.Img
              variant="top"
              src="https://img.segmentify.com/s/fit-in/360x360/images.puma.net/images/388258/02/sv01/fnd/ARG/"
            />
            <Card.Body>
              <Card.Title>Zapatillas CA PRO CLASSIC</Card.Title>
              <Card.Text>$37099.00</Card.Text>
            </Card.Body>
          </Card>
          <Card>
            <Card.Img
              variant="top"
              src="https://img.segmentify.com/s/fit-in/360x360/images.puma.net/images/378145/01/sv01/fnd/ARG/"
            />
            <Card.Body>
              <Card.Title>
                Zapatillas de Running para mujer retaliate Graphic
              </Card.Title>
              <Card.Text>$32599.00</Card.Text>
            </Card.Body>
          </Card>
        </CardGroup>
      </div>
      <br />
      <br />
      <br />
    </>
  );
};

export default MainApp;
