import { useState } from 'react';
import { Collapse, Card } from 'react-bootstrap';

function ExperienceCollapse({ title, period, comp, detail, bulletPoints }) {
  const [open, setOpen] = useState(false);

  return (
    <Card className="myCard" style={{ marginBottom: 30 }}>
      <Card.Body>
        <div onClick={() => setOpen(!open)} aria-expanded={open}>
          <div className="flex-container">
            <div className="flex-item"> {title} </div>
            <div className="flex-item-tairlling"> {period} </div>
          </div>
          <div className="flex-container">
            <div className="flex-item"> {comp} </div>
            <i className="material-icons myIcon flex-item-tairlling">{open ? 'expand_less' : 'expand_more'}</i>
          </div>
        </div>
        <Collapse in={open}>
          <Card.Text as="div" style={{ paddingTop: 20 }}>
            <div>{detail}</div>
            <div style={{ paddingTop: 20 }}>
              {bulletPoints.map((point) => (
                <div style={{ paddingTop: 10 }} key={point}>{point}</div>
              ))}
            </div>
          </Card.Text>
        </Collapse>
      </Card.Body>
    </Card>
  );
}

export default ExperienceCollapse;
