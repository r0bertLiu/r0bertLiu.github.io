import SectionTemplate from '../components/sectionTemplate';

function Contact() {
  return (
    <SectionTemplate left={<h1>Contact</h1>}>
      <ul className="contact-ul">
        <li>
          <i className="fa fa-phone large-icon" aria-hidden="true"></i>
          <span> +61 0422016123 </span>
        </li>
        <li>
          <i className="fa fa-envelope large-icon" aria-hidden="true"></i>
          <span>
            <a href="mailto:RobertLiu0313@gmail.com">RobertLiu0313@gmail.com</a>
          </span>
        </li>
        <li>
          <i className="fa fa-github large-icon" aria-hidden="true"></i>
          <span>
            <a href="https://github.com/r0bertLiu">https://github.com/r0bertLiu</a>
          </span>
        </li>
        <li>
          <i className="fa fa-linkedin large-icon" aria-hidden="true"></i>
          <span>
            <a href="https://www.linkedin.com/in/yubai-liu-b703a2182/">https://www.linkedin.com/in/yubai-liu-b703a2182/</a>
          </span>
        </li>
      </ul>
    </SectionTemplate>
  );
}

export default Contact;
