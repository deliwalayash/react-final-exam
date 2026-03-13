import {
  FETCH_POSTS_REQUEST,
  FETCH_POSTS_SUCCESS,
  FETCH_POSTS_FAILURE,
  ADD_POST_SUCCESS,
  UPDATE_POST_SUCCESS,
  DELETE_POST_SUCCESS,
  SORT_POSTS,
  FILTER_POSTS
} from '../types';
import { v4 as uuidv4 } from 'uuid';

const API_URL = 'http://localhost:4001/posts';

export const fetchPosts = () => async (dispatch) => {
  dispatch({ type: FETCH_POSTS_REQUEST });
  try {
    const res = await fetch(API_URL);
    const data = await res.json();
    dispatch({ type: FETCH_POSTS_SUCCESS, payload: data });
  } catch (error) {
    dispatch({ type: FETCH_POSTS_FAILURE, payload: error.message });
  }
};

export const addPost = (postData) => async (dispatch) => {
  try {
    const newPost = { ...postData, id: uuidv4(), date: new Date().toISOString(), views: 0 };
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newPost)
    });
    const data = await res.json();
    dispatch({ type: ADD_POST_SUCCESS, payload: data });
  } catch (error) {
    console.error('Error adding post', error);
  }
};

export const updatePost = (id, updatedData) => async (dispatch) => {
  try {
    const res = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedData)
    });
    const data = await res.json();
    dispatch({ type: UPDATE_POST_SUCCESS, payload: data });
  } catch (error) {
    console.error('Error updating post', error);
  }
};

export const deletePost = (id) => async (dispatch) => {
  try {
    await fetch(`${API_URL}/${id}`, {
      method: 'DELETE'
    });
    dispatch({ type: DELETE_POST_SUCCESS, payload: id });
  } catch (error) {
    console.error('Error deleting post', error);
  }
};

export const sortPosts = (sortBy) => {
  return { type: SORT_POSTS, payload: { sortBy } };
};

export const filterPosts = (category, authorId) => {
  return { type: FILTER_POSTS, payload: { category, authorId } };
};
