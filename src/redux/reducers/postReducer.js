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

const initialState = {
  items: [],
  filteredItems: [],
  loading: false,
  error: null
};

export default function postReducer(state = initialState, action) {
  switch (action.type) {
    case FETCH_POSTS_REQUEST:
      return { ...state, loading: true };
    case FETCH_POSTS_SUCCESS:
      return { ...state, loading: false, items: action.payload, filteredItems: action.payload, error: null };
    case FETCH_POSTS_FAILURE:
      return { ...state, loading: false, error: action.payload, items: [], filteredItems: [] };
    case ADD_POST_SUCCESS:
      return { ...state, items: [...state.items, action.payload], filteredItems: [...state.filteredItems, action.payload] };
    case UPDATE_POST_SUCCESS:
      const updatedItems = state.items.map(post => post.id === action.payload.id ? action.payload : post);
      return { ...state, items: updatedItems, filteredItems: updatedItems };
    case DELETE_POST_SUCCESS:
      const filteredAfterDelete = state.items.filter(post => post.id !== action.payload);
      return { ...state, items: filteredAfterDelete, filteredItems: filteredAfterDelete };
    case SORT_POSTS:
      const { sortBy } = action.payload; // 'date' or 'popularity'
      const sorted = [...state.filteredItems].sort((a, b) => {
        if (sortBy === 'popularity') {
          return (Number(b.views) || 0) - (Number(a.views) || 0);
        } else {
          return new Date(b.date) - new Date(a.date);
        }
      });
      return { ...state, filteredItems: sorted };
    case FILTER_POSTS:
      const { category, authorId } = action.payload;
      let filtered = [...state.items];
      if (category) {
        filtered = filtered.filter(post => post.category === category);
      }
      if (authorId) {
        filtered = filtered.filter(post => String(post.authorId) === String(authorId));
      }
      return { ...state, filteredItems: filtered };
    default:
      return state;
  }
}
