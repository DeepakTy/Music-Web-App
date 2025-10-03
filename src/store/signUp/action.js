import React from 'react';
import { postMethod } from '../../utils/services/apiServices';
import url from "../../utils/services/urls.json";

export const SIGNUP = 'SIGNUP';
export const SIGNUP_SUCCESS = 'SIGNUP_SUCCESS';
export const SIGNUP_FAILURE = 'SIGNUP_FAILURE';

export const signUpRequest = () => ({
  type: SIGNUP,
});

export const signUpSuccess = (data) => ({
  type: SIGNUP_SUCCESS,
  payload: data,
});

export const signUpFailure = (error) => ({
  type: SIGNUP_FAILURE,
  payload: error,
});

export const signUpCallAPI = (data, external = {}) => {
  return async (dispatch) => {
    dispatch(signUpRequest(data, external));
    try {
      const response = await postMethod(url.signUp, data);
      if (response.status === 200 || response.status === 201) {
        dispatch(signUpSuccess(response.data));
        if (external && external.run === true) {
          external.handleFunction(response);
        }
      } else {
        dispatch(signUpFailure('Error'));
         if (external && external.error === true) {
          external.handleError(response);
        }
      }
    } catch (error) {
      dispatch(signUpFailure(error.message));
    }
  };
};
