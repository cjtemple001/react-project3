import React from 'react';
import Player from './Player.jsx';
import players from '../data/players.js';
import { Container, Row, Col } from 'react-bootstrap';

function PlayersList() {
  
  const containerStyle = {
    padding: '30px',
    backgroundColor: '#f8f9fa',
    minHeight: '100vh'
  };
  
  const titleStyle = {
    textAlign: 'center',
    color: '#2c3e50',
    marginBottom: '40px',
    padding: '20px',
    backgroundColor: 'white',
    borderRadius: '10px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  };

  return (
    <Container fluid style={containerStyle}>
      <h1 style={titleStyle}>⚽ Football Players Gallery 🏆</h1>
      <h3 style={{textAlign: 'center', color: '#495057', marginBottom: '30px'}}>
        Showing {players.length} International Football Stars
      </h3>
      <Row className="justify-content-center">
        {players.map((player) => (
          <Col 
            key={player.id} 
            xs={12} 
            sm={6} 
            md={4} 
            lg={3}
            className="d-flex justify-content-center mb-4"
          >
            <Player {...player} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default PlayersList;