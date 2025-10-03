import React from 'react';
import { postMethod } from '../../utils/services/apiServices';
import url from "../../utils/services/urls.json";

export const LOGIN = 'LOGIN';
export const LOGIN_SUCCESS = 'LOGIN_SUCCESS';
export const LOGIN_FAILURE = 'LOGIN_FAILURE';

export const loginRequest = () => ({
  type: LOGIN,
});

export const loginSuccess = (data) => ({
  type: LOGIN_SUCCESS,
  payload: data,
});

export const loginFailure = (error) => ({
  type: LOGIN_FAILURE,
  payload: error,
});

export const loginCallAPI = (data, external = {}) => {
  return async (dispatch) => {
    dispatch(loginRequest(data, external));
    try {
      const response = await postMethod(url.login, data);
      if (response.status === 200 || response.status === 201) {
        dispatch(loginSuccess(response.data));

        if (external && external.run === true) {
          external.handleFunction(response);
        }
      } else {
        dispatch(loginFailure('Error'));
        if (external && external.error === true) {
          external.handleError(response);
        }
      }
    } catch (error) {
      dispatch(loginFailure(error.message));
    }
  };
};
