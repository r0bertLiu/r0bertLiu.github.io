import SectionTemplate from '../components/sectionTemplate';

function About() {
  return (
    <SectionTemplate
      left={
        <div id="profile">
          <img src="/img/Avatar.jpg" alt="Avatar" />
          <h2>Yubai/Robert Liu</h2>
          <h3>iOS Developer</h3>
        </div>
      }
    >
      <div id="profileText">
        <h1>About</h1>
        <div>
          I'm Yubai an passionate iOS Developer of hands-on experience delivering cutting-edge iOS solutions across the
          corporate financial sector. Proven track record in enhancing user experience and app functionality with a focus on
          automated testing and implementing data monitoring. Committed to innovative and scalable solutions and pioneering
          next-generation mobile applications through agile, collaborative teamwork across the software development life cycle.
        </div>
      </div>
    </SectionTemplate>
  );
}

export default About;
