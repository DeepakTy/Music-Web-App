import {
  SIGNUP,
  SIGNUP_FAILURE,
  SIGNUP_SUCCESS,
} from './action';

const initialState = {
  loading: false,
  data: [],
  error: '',
};

const signUpReducer = (state = initialState, action) => {
  switch (action.type) {
    case SIGNUP:
      return { ...state, loading: true };
    case SIGNUP_SUCCESS:
      return { ...state, loading: false, data: action.payload, error: '' };
    case SIGNUP_FAILURE:
      return { ...state, loading: false, data: [], error: action.payload };
    default:
      return state;
  }
};

export default signUpReducer;
