import { useState } from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';

const LINKS = [
  ['home', 'Home'],
  ['about', 'About'],
  ['experience', 'Experience'],
  ['apps', 'Apps'],
  ['projects', 'Projects'],
  ['education', 'Education'],
  ['contact', 'Contact'],
];

function scrollToSection(id) {
  const navBar = document.querySelector('.navbar');
  const top = document.getElementById(id).getBoundingClientRect().top;
  window.scrollTo(0, top + window.scrollY - navBar.clientHeight);
}

function Header({ theme, onToggleTheme }) {
  const [expanded, setExpanded] = useState(false);
  const dark = theme === 'dark';

  return (
    <Navbar collapseOnSelect expand="md" sticky="top" className="siteNav" expanded={expanded} onToggle={setExpanded}>
      <Container>
        <Navbar.Brand href="/" className="navBrand">r0bertLiu</Navbar.Brand>
        <Navbar.Toggle aria-controls="responsive-navbar-nav">
          <i className="material-icons myIcon">{expanded ? 'close' : 'menu'}</i>
        </Navbar.Toggle>
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="ms-auto" onSelect={scrollToSection}>
            {LINKS.map(([id, label]) => (
              <Nav.Link href="#" eventKey={id} key={id}>{label}</Nav.Link>
            ))}
          </Nav>
          <Nav onSelect={onToggleTheme}>
            <Nav.Link href="#" eventKey="theme" aria-label={`Switch to ${dark ? 'light' : 'dark'} mode`}>
              {dark
                ? <i className="material-icons-outlined">wb_sunny</i>
                : <i className="material-icons myIcon">brightness_2</i>}
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;
