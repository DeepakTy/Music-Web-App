import {
  USER_CHECK,
  USER_CHECK_FAILURE,
  USER_CHECK_SUCCESS,
} from './action';

const initialState = {
  loading: false,
  data: [],
  error: '',
};

const userCheckReducer = (state = initialState, action) => {
  switch (action.type) {
    case USER_CHECK:
      return { ...state, loading: true };
    case USER_CHECK_SUCCESS:
      return { ...state, loading: false, data: action.payload, error: '' };
    case USER_CHECK_FAILURE:
      return { ...state, loading: false, data: [], error: action.payload };
    default:
      return state;
  }
};

export default userCheckReducer;
