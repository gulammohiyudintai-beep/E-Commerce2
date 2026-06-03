import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Form from "react-bootstrap/Form";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import { Link} from "react-router-dom";

function NavScrollExample({ search, setSearch,category,setcategory }) {
  return (
    <Navbar bg="light" expand="lg" fixed="top" className="shadow-sm py-2 navbar-b">
  <Container fluid>
    <Navbar.Brand as={Link} to="/">
     <h3 className="logo">Shopsy</h3>
    </Navbar.Brand>

    <Navbar.Toggle aria-controls="navbarScroll" />

    <Navbar.Collapse id="navbarScroll">
      <Nav className="me-auto align-items-center">
        <Nav.Link as={Link} to="/">
          Home
        </Nav.Link>

        <NavDropdown
          title={category || "All Categories"}
          id="navbarScrollingDropdown"
        >
          <NavDropdown.Item onClick={() => setcategory("")}>
            All Products
          </NavDropdown.Item>

          <NavDropdown.Divider />

          <NavDropdown.Item onClick={() => setcategory("beauty")}>
            Beauty
          </NavDropdown.Item>

          <NavDropdown.Item onClick={() => setcategory("fragrances")}>
            Fragrances
          </NavDropdown.Item>

          <NavDropdown.Item onClick={() => setcategory("furniture")}>
            Furniture
          </NavDropdown.Item>

          <NavDropdown.Item onClick={() => setcategory("groceries")}>
            Groceries
          </NavDropdown.Item>

          <NavDropdown.Item onClick={() => setcategory("smartphones")}>
            Smartphones
          </NavDropdown.Item>
        </NavDropdown>

        <Form className="ms-3">
          <Form.Control
            type="search"
            placeholder="Search Product"
            className="rounded-pill"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </Form>
      </Nav>

      <Nav className="align-items-center gap-2">
        <Nav.Link as={Link} to="/view-cart">
          🛒 Cart
        </Nav.Link>

        <Nav.Link as={Link} to="/wishlist">
          ❤️ Wishlist
        </Nav.Link>

        <Nav.Link href="#">
          👤 Login
        </Nav.Link>
      </Nav>
    </Navbar.Collapse>
  </Container>
</Navbar>
  );
}

export default NavScrollExample;