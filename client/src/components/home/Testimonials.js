import React, { useState } from "react";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Card from "react-bootstrap/Card";
import Tab from "react-bootstrap/Tab";
import Tabs from "react-bootstrap/Tabs";
import Carousel from "react-bootstrap/Carousel";
import 'bootstrap/dist/css/bootstrap.min.css';
import './testimonial.css'

// Testimonial data
const TESTIMONIAL_CATEGORIES = [
  { id: 'students', label: 'Students' },
  { id: 'immigrants', label: 'Immigrants' },
  { id: 'professionals', label: 'Professionals' },
  { id: 'lawFirms', label: 'Law Firms' },
  { id: 'hrFirms', label: 'HR Firms' }
];

const TESTIMONIALS = {
  students: [
    [
      {
        name: "Emily Johnson",
        role: "Student",
        quote: "Amendas made my recommendation process so simple. I just shared my experiences, and tone preference, re result was perfect",
        rating: 3
      },
      {
        name: "Michael Smith",
        role: "Student",
        quote: "I uploaded my details, including what I achieved in school, and got a professional letter within hours. It felt tailored just for me",
        rating: 5
      },
      {
        name: "Ava Martinez",
        role: "Student",
        quote: "All I had to do was list my accomplishments and why I needed the letter. Recommendas handled the rest so quickly and easily",
        rating: 5
      }
    ],
    [
      {
        name: "Ethan Brown",
        role: "Student",
        quote: "From entering my academic to choosing the style, the way it was smooth. The letter turns amazing",
        rating: 5
      }
    ]
  ],
  // Other categories would be populated similarly
  immigrants: [[]],
  professionals: [[]],
  lawFirms: [[]],
  hrFirms: [[]]
};

// Star rating component
const StarRating = ({ rating }) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    stars.push(
      <span key={i} className={i <= rating ? "text-warning" : "text-muted"}>
        ★
      </span>
    );
  }
  return <div>{stars}</div>;
};

// Testimonial card component
const TestimonialCard = ({ name, role, quote, rating }) => {
  return (
    <Card className="h-100 border-0 shadow-sm">
      <Card.Body className="p-4">
        <StarRating rating={rating} />
        <p className="my-3">"{quote}"</p>
        <h6 className="fw-bold mb-1">{name}</h6>
        <p className="text-muted small mb-0">{role}</p>
      </Card.Body>
    </Card>
  );
};

// Main testimonials component
const Testimonials = () => {
  const [key, setKey] = useState(TESTIMONIAL_CATEGORIES[0].id);

  return (
    <section className="py-5 bg-light">
      <Container>
        <h2 className="text-center mb-5 fw-bold">Trusted By People Like You</h2>

        <Tabs
          id="testimonial-tabs"
          activeKey={key}
          onSelect={(k) => setKey(k)}
          className="mb-5 justify-content-center"
        >
          {TESTIMONIAL_CATEGORIES.map((category) => (
            <Tab
              key={category.id}
              eventKey={category.id}
              title={category.label}
              tabClassName="cursor-pointer"
            />
          ))}
        </Tabs>

        <div className="mt-4">
          <Carousel indicators={false} interval={null}>
            {TESTIMONIALS[key]?.map((testimonialGroup, groupIndex) => (
              <Carousel.Item key={groupIndex}>
                <Row className="g-4">
                  {testimonialGroup.map((testimonial, testimonialIndex) => (
                    <Col md={4} key={testimonialIndex}>
                      <TestimonialCard
                        name={testimonial.name}
                        role={testimonial.role}
                        quote={testimonial.quote}
                        rating={testimonial.rating}
                      />
                    </Col>
                  ))}
                </Row>
              </Carousel.Item>
            ))}
          </Carousel>
        </div>
      </Container>
    </section>
  );
};

export default Testimonials;