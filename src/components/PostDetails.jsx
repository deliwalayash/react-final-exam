import React, { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPosts, deletePost, updatePost } from '../redux/actions/postActions';
import { Button, Card, Container, Spinner } from 'react-bootstrap';

const PostDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const { items, loading } = useSelector(state => state.posts);
  const { user, isAuthenticated } = useSelector(state => state.auth);
  const post = items.find(p => String(p.id) === String(id));

  useEffect(() => {
    if (items.length === 0) {
      dispatch(fetchPosts());
    } else if (post && post.views !== undefined) {
      const updatedPost = { ...post, views: post.views + 1 };
      dispatch(updatePost(post.id, updatedPost));
    }
    // eslint-disable-next-line
  }, [dispatch, items.length, post?.id]);

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      dispatch(deletePost(id));
      navigate('/');
    }
  };

  if (loading || !post) return <Spinner animation="border" className="d-block mx-auto mt-5" />;

  const isAuthor = isAuthenticated && user && String(user.id) === String(post.authorId);

  return (
    <Container className="my-5">
      <Card className="shadow-lg border-0">
        {post.image && <Card.Img variant="top" src={post.image} style={{ height: '400px', objectFit: 'cover' }} />}
        <Card.Body className="p-5">
          <h1 className="display-4 fw-bold">{post.title}</h1>
          <div className="d-flex justify-content-between align-items-center mb-4 text-muted">
            <span>Posted on: {new Date(post.date).toLocaleDateString()}</span>
            <span>Category: {post.category}</span>
          </div>
          <Card.Text style={{ fontSize: '1.2rem', lineHeight: '1.8' }}>
            {post.content}
          </Card.Text>
          <hr />
          <div className="d-flex justify-content-between mt-4">
            <Button variant="secondary" onClick={() => navigate(-1)}>Back</Button>
            {isAuthor && (
              <div>
                <Button variant="warning" as={Link} to={`/edit-post/${post.id}`} className="me-2">Edit</Button>
                <Button variant="danger" onClick={handleDelete}>Delete</Button>
              </div>
            )}
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default PostDetails;
