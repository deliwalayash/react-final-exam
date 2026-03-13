import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import NavigationBar from './components/Navbar';
import PrivateRoute from './components/PrivateRoute';
import Login from './components/Login';
import Signup from './components/Signup';
import PostList from './components/PostList';
import PostDetails from './components/PostDetails';
import PostForm from './components/PostForm';
import WelcomeModal from './components/WelcomeModal';

function App() {
  return (
    <Router>
      <NavigationBar />
      <WelcomeModal />
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<PostList />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/posts/:id" element={<PostDetails />} />
          <Route 
            path="/add-post" 
            element={
              <PrivateRoute>
                <PostForm />
              </PrivateRoute>
            } 
          />
          <Route 
            path="/edit-post/:id" 
            element={
              <PrivateRoute>
                <PostForm />
              </PrivateRoute>
            } 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
