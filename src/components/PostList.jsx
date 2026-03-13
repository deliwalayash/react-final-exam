import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPosts, sortPosts, filterPosts } from '../redux/actions/postActions';
import { Link } from 'react-router-dom';
import { Card, Button, Row, Col, Spinner, Form } from 'react-bootstrap';

const PostList = () => {
  const dispatch = useDispatch();
  const { filteredItems, loading, error } = useSelector(state => state.posts);

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  const handleSort = (e) => {
    dispatch(sortPosts(e.target.value));
  };

  const handleFilter = (e) => {
    dispatch(filterPosts(e.target.value, null)); // simple category filter
  };

  if (loading) return <Spinner animation="border" className="d-block mx-auto mt-5" />;
  if (error) return <div className="text-danger text-center mt-5">Error: {error}</div>;

  return (
    <div>
      <Row className="mb-4 d-flex justify-content-between">
        <Col md={4} className="mb-2">
          <Form.Select onChange={handleSort} defaultValue="">
            <option value="" disabled>Sort By...</option>
            <option value="date">Date (Newest First)</option>
            <option value="popularity">Popularity (Views)</option>
          </Form.Select>
        </Col>
        <Col md={4} className="mb-2">
          <Form.Select onChange={handleFilter} defaultValue="">
            <option value="">All Categories</option>
            <option value="Technology">Technology</option>
            <option value="Programming">Programming</option>
            <option value="Lifestyle">Lifestyle</option>
          </Form.Select>
        </Col>
      </Row>

      <Row xs={1} md={2} lg={3} className="g-4">
        {filteredItems.map(post => (
          <Col key={post.id}>
            <Card className="h-100 shadow-sm">
              {post.image && <Card.Img variant="top" src={post.image} alt={post.title} style={{ height: '200px', objectFit: 'cover' }} />}
              <Card.Body className="d-flex flex-column">
                <Card.Title>{post.title}</Card.Title>
                <Card.Subtitle className="mb-2 text-muted">{post.category} - {new Date(post.date).toLocaleDateString()}</Card.Subtitle>
                <Card.Text className="flex-grow-1">
                  {post.content.substring(0, 100)}...
                </Card.Text>
                <div className="d-flex justify-content-between align-items-center mt-3">
                  <small className="text-muted">{post.views || 0} views</small>
                  <Button variant="primary" as={Link} to={`/posts/${post.id}`}>Read More</Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
      {filteredItems.length === 0 && <h5 className="text-center mt-5">No posts found.</h5>}
    </div>
  );
};

export default PostList;
