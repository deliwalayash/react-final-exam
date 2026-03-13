import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addPost, updatePost } from '../redux/actions/postActions';
import { useNavigate, useParams } from 'react-router-dom';
import { Form, Button, Container, Card } from 'react-bootstrap';

const PostForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const { user } = useSelector(state => state.auth);
  const { items } = useSelector(state => state.posts);
  const postToEdit = items.find(post => String(post.id) === String(id));

  const [formData, setFormData] = useState({
    title: '',
    content: '',
    category: '',
    image: '',
  });
  
  const [validated, setValidated] = useState(false);

  useEffect(() => {
    if (id && postToEdit) {
      if (String(postToEdit.authorId) !== String(user.id)) {
         navigate('/'); // prevent editing another's post
      }
      setFormData({
        title: postToEdit.title,
        content: postToEdit.content,
        category: postToEdit.category,
        image: postToEdit.image || '',
      });
    }
  }, [id, postToEdit, navigate, user]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    const form = e.currentTarget;
    if (form.checkValidity() === false) {
      e.preventDefault();
      e.stopPropagation();
      setValidated(true);
    } else {
      e.preventDefault();
      if (id && postToEdit) {
        dispatch(updatePost(id, { ...postToEdit, ...formData }));
      } else {
        dispatch(addPost({ ...formData, authorId: user.id }));
      }
      navigate('/');
    }
  };

  return (
    <Container className="d-flex justify-content-center my-5">
      <Card style={{ width: '800px' }} className="shadow-sm border-0">
        <Card.Body className="p-5">
          <h2 className="mb-4 text-center fw-bold">{id ? 'Edit Post' : 'Create New Post'}</h2>
          <Form noValidate validated={validated} onSubmit={handleSubmit}>
            <Form.Group className="mb-4">
              <Form.Label className="fw-semibold">Title</Form.Label>
              <Form.Control
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter an engaging title"
                required
              />
              <Form.Control.Feedback type="invalid">Please provide a title.</Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label className="fw-semibold">Content</Form.Label>
              <Form.Control
                as="textarea"
                rows={8}
                name="content"
                value={formData.content}
                onChange={handleChange}
                placeholder="Write your post content here..."
                required
              />
              <Form.Control.Feedback type="invalid">Content cannot be empty.</Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label className="fw-semibold">Category</Form.Label>
              <Form.Select name="category" value={formData.category} onChange={handleChange} required>
                <option value="">Select Category</option>
                <option value="Technology">Technology</option>
                <option value="Programming">Programming</option>
                <option value="Lifestyle">Lifestyle</option>
              </Form.Select>
              <Form.Control.Feedback type="invalid">Please select a category.</Form.Control.Feedback>
            </Form.Group>
            
            <Form.Group className="mb-5">
              <Form.Label className="fw-semibold">Image URL (Optional)</Form.Label>
              <Form.Control
                type="url"
                name="image"
                value={formData.image}
                onChange={handleChange}
                placeholder="https://example.com/image.jpg"
              />
            </Form.Group>

            <div className="d-flex justify-content-between">
              <Button variant="outline-secondary" onClick={() => navigate(-1)} size="lg">Cancel</Button>
              <Button variant="primary" type="submit" size="lg">{id ? 'Update Post' : 'Publish Post'}</Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default PostForm;
