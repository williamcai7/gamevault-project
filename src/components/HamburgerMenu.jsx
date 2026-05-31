import Dropdown from "react-bootstrap/Dropdown";
import { Link } from "react-router";

function HamburgerMenu() {
  return (
    <Dropdown>
      <Dropdown.Toggle variant="light" id="hamburger-dropdown">
        <i className="fa fa-bars" aria-hidden="true"></i>
        <span className="visually-hidden">Menu</span>
      </Dropdown.Toggle>

      <Dropdown.Menu>
        <Dropdown.Item as={Link} to="/profile">
          Profile
        </Dropdown.Item>

        <Dropdown.Item as={Link} to="/gamediscovery">
          Discover
        </Dropdown.Item>

        <Dropdown.Item as={Link} to="/contactus">
          Contact Us
        </Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
  );
}

export default HamburgerMenu;