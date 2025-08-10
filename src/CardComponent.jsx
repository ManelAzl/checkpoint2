import React from 'react';
import Description from "./description";
import Name from "./name";
import Price from "./price";
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import Image from './image';
export default function CardComponent() {
  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100">
    <Card
    border="info"
    style={{ width: '18rem' }}
    className="mb-2"
  >
    <Image />
    <Card.Body>
      <Card.Title className="text-purple fw-bold fs-4"><Name /></Card.Title>
      <Card.Text><Description /></Card.Text>
    <div>
      <style type="text/css">
        {`
    .btn-flat {
      background-color: #4CAF50;
      color: white;
    }

    .btn-xxl {
      padding: 1rem 1.5rem;
      font-size: 1.5rem;
    }
    `}
      </style>
     <Button variant="flat" size="xxl"><Price /></Button>
    </div>
      </Card.Body>
    </Card>
    </div>
  );
}