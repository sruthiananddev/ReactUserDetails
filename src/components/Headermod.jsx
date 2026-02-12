import { NavLink } from "react-router-dom";
import { Navbar, Nav, Container } from "react-bootstrap";
import { FaBars } from "react-icons/fa";
 // custom hover styles

function Header() {
  const linkClass = ({ isActive }) =>
    isActive ? "nav-link fw-bold text-warning" : "nav-link text-white";

  return (
    <Navbar
      expand="md"
      sticky="top"
      className="shadow"
      style={{
        background: "linear-gradient(90deg, #2563eb, #7c3aed)", // Blue → Purple
      }}
    >
      <Container>
        {/* Brand */}
        <Navbar.Brand as={NavLink} to="/" className="fw-bold fs-4 text-white">
          ReactPro
        </Navbar.Brand>

        {/* Mobile Toggle */}
       <Navbar.Toggle aria-controls="navbar-nav" className="border-0">
  <FaBars className="text-white text-2xl" />
</Navbar.Toggle>

        <Navbar.Collapse id="navbar-nav">
          <Nav className="ms-auto text-center gap-md-3">
            <Nav.Link
              as={NavLink}
              to="/"
              end
              className={`${linkClass} hover-home text-white`}
            >
              Home
            </Nav.Link>
            <Nav.Link
              as={NavLink}
              to="/about"
              className={`${linkClass} hover-about text-white`}
            >
              About
            </Nav.Link>
            <Nav.Link
              as={NavLink}
              to="/user/1"
              className={`${linkClass} hover-user text-white`}
            >
              User
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;
