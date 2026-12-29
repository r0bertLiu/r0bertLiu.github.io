import React from 'react';
import SectionTemplate from '../components/sectionTemplate';
import { Row, Col, Card } from 'react-bootstrap';

class Apps extends React.Component {
  renderLeftSection() {
    return <h1>Apps</h1>;
  }

  renderightSection() {
    return (
      <Row xs={1}>
        <Col className="cardCol">
          <Card className="myCard appCard">
            <Row className="no-gutters">
              <Col md={7}>
                <Card.Body className="appCardBody">
                  <div className="appHeader">
                    <img src="/riceey/assets/icon.svg" alt="Riceey app icon" className="appIcon" />
                    <div>
                      <Card.Title className="appName">Riceey</Card.Title>
                      <span className="appBadge">Coming soon · iPhone</span>
                    </div>
                  </div>
                  <p className="appTagline">Share your secret recipes with the ones you love.</p>
                  <ul className="appFeatures">
                    <li>Write down family recipes with photos, step timers and notes</li>
                    <li>Share a recipe with one QR code</li>
                    <li>Stays on your device and in your own iCloud. No account, no tracking</li>
                  </ul>
                  <div className="appLinks">
                    <a href="/riceey/" className="appButton">Website &amp; support</a>
                    <a href="/riceey/privacy/">Privacy policy</a>
                  </div>
                </Card.Body>
              </Col>
              <Col md={5} className="appShots">
                <img src="/riceey/assets/screens/1-recipe-list.jpg" alt="Riceey recipe list" />
                <img src="/riceey/assets/screens/4-share-qr.jpg" alt="Sharing a recipe with a QR code" />
              </Col>
            </Row>
          </Card>
        </Col>
      </Row>
    );
  }

  render() {
    return (
      <SectionTemplate leftsection={this.renderLeftSection()} rightsection={this.renderightSection()} />
    );
  }
}

export default Apps;
