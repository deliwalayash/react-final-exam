import { LOGIN_SUCCESS, LOGIN_FAILURE, LOGOUT } from '../types';
import { v4 as uuidv4 } from 'uuid';

export const login = (username, password) => async (dispatch) => {
  try {
    const res = await fetch(`http://localhost:4001/users?username=${username}&password=${password}`);
    const data = await res.json();
    if (data.length > 0) {
      const user = data[0];
      localStorage.setItem('user', JSON.stringify(user));
      dispatch({ type: LOGIN_SUCCESS, payload: user });
    } else {
      dispatch({ type: LOGIN_FAILURE, payload: 'Invalid credentials' });
    }
  } catch (err) {
    dispatch({ type: LOGIN_FAILURE, payload: err.message });
  }
};

export const logout = () => (dispatch) => {
  localStorage.removeItem('user');
  dispatch({ type: LOGOUT });
};

export const signup = (username, password) => async (dispatch) => {
  try {
    const checkRes = await fetch(`http://localhost:4001/users?username=${username}`);
    const existingUsers = await checkRes.json();
    if (existingUsers.length > 0) {
      dispatch({ type: LOGIN_FAILURE, payload: 'Username already exists' });
      return;
    }

    const newUser = { id: uuidv4(), username, password };
    const res = await fetch('http://localhost:4001/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newUser)
    });
    
    const data = await res.json();
    localStorage.setItem('user', JSON.stringify(data));
    dispatch({ type: LOGIN_SUCCESS, payload: data });
  } catch (err) {
    dispatch({ type: LOGIN_FAILURE, payload: err.message });
  }
};
