import { Row, Col, Card } from 'react-bootstrap';
import SectionTemplate from '../components/sectionTemplate';

const PROJECTS = [
  {
    title: 'Seddit',
    image: '/img/link.jpg',
    text:
      'Seddit is a Reddit-like social media discussion website project which is a single page ' +
      'application(SPA) written in JavaScript and Python Flask REST library for API. The Successful ' +
      'implementation of major features including login, registration, write new post, reply comment, ' +
      'Infinite scrolling upvote/downvote and etc..',
    link: 'https://github.com/r0bertLiu/Seddit',
    linkText: 'Page Link',
  },
  {
    title: 'Oculomotor',
    image: '/img/Robotics.jpg',
    text:
      'This project is a useful application for Double the robot with panoramic view. An iOS client ' +
      'side link robot and waitting operation to contol it. A PCServer to send operation from ' +
      'keyboard, receive the panoramic live streamming sent by Insta360 pro camera and use a machine ' +
      'learning module to do object detection. A frontend brower based webpage to show the parnoramic ' +
      'view and data detection result.',
    link: 'https://github.com/r0bertLiu/Oculomotor',
    linkText: 'Page Link',
  },
  {
    title: 'Legit',
    image: '/img/layer.jpg',
    text:
      'Legit realized a subset of the version control system Git based on POSIX-compatible shell and ' +
      'Perl. The working operating system is linux. Major features of Git are implemented including ' +
      'adding file, commit, remove file, show status, switch branch and etc..',
    link: 'https://github.com/r0bertLiu/Legit',
    linkText: 'Page Link',
  },
  {
    title: 'Hangman - little game',
    image: '/img/mini-game.jpg',
    text:
      'A simple Hangman little game write with raw JS. Welcome to have a try~',
    link: 'https://r0bertliu.github.io/HangMan/',
    linkText: 'Play it now!',
  },
  {
    title: 'Calculator via React',
    image: '/img/math.jpg',
    text:
      'A simple Calculator implemented by React. The demo can be found at Codepen from the links ' +
      'below.',
    link: 'https://codepen.io/r0bertliu/pen/dyYYYeG',
    linkText: 'Page Link',
  },
];

function Projects() {
  return (
    <SectionTemplate left={<h1>Projects</h1>}>
      <Row xs={1} md={2}>
        {PROJECTS.map(({ title, image, text, link, linkText }) => (
          <Col className="cardCol" key={title}>
            <Card className="myCard">
              <Card.Img variant="top" src={image} alt="" className="responsiveImg" />
              <Card.Body>
                <Card.Title>{title}</Card.Title>
                <Card.Text>{text}</Card.Text>
              </Card.Body>
              <Card.Footer>
                <small>
                  <a href={link} target="_blank" rel="noopener noreferrer">{linkText}</a>
                </small>
              </Card.Footer>
            </Card>
          </Col>
        ))}
      </Row>
    </SectionTemplate>
  );
}

export default Projects;
