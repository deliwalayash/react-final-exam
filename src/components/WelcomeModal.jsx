import React, { useState, useEffect } from 'react';
import { Modal, Button } from 'react-bootstrap';

const WelcomeModal = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Check if the user has seen the modal before
    const hasSeenModal = localStorage.getItem('hasSeenWelcomeModal');
    if (!hasSeenModal) {
      setShow(true);
    }
  }, []);

  const handleClose = () => {
    localStorage.setItem('hasSeenWelcomeModal', 'true');
    setShow(false);
  };

  return (
    <Modal show={show} onHide={handleClose} size="lg" centered backdrop="static">
      <Modal.Header closeButton>
         <Modal.Title className="fw-bold">Welcome to the React Blog App! 🚀</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <h5>What is this app?</h5>
        <p>
          This is a full-featured Blog application built with <strong>React</strong>, <strong>Redux</strong>, and <strong>Bootstrap</strong>. 
          It supports User Authentication (Sign Up/Log In) and allows verified users to Create, Edit, Delete, Sort, and Filter blog posts dynamically.
        </p>

        <hr />

        <h5>How to Run This Project</h5>
        <p>In order for this application to work correctly, you must run <strong>two separate terminal commands</strong> concurrently:</p>
        
        <div className="bg-light p-3 rounded border mb-3">
          <strong>1. Start the Frontend (React App):</strong>
          <br />
          <code className="text-primary d-block mt-1">npm start</code>
          <small className="text-muted">(Or you can use <code className="text-secondary">npm run dev</code> if configured in your environment.)</small>
        </div>

        <div className="bg-light p-3 rounded border mb-3">
          <strong>2. Start the Backend (Mock JSON Server):</strong>
          <br />
          <code className="text-success d-block mt-1">npm run server</code>
          <small className="text-muted">
            This runs the command: <code className="text-secondary">json-server --watch db.json --port 4001</code>
            <br />
            It hosts a mock database (`db.json`) on port 4001 to store all posts and users.
          </small>
        </div>

        <div className="alert alert-info py-2 mb-0">
          <strong>Note:</strong> If the JSON Server isn't running, you won't be able to log in, sign up, or load posts properly!
        </div>

      </Modal.Body>
      <Modal.Footer>
        <Button variant="primary" onClick={handleClose} size="lg">
          I Understand, Let's Go!
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default WelcomeModal;
