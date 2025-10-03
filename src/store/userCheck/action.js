import React from 'react';
import { getMethod, postMethod } from '../../utils/services/apiServices';
import url from "../../utils/services/urls.json";

export const USER_CHECK = 'USER_CHECK';
export const USER_CHECK_SUCCESS = 'USER_CHECK_SUCCESS';
export const USER_CHECK_FAILURE = 'USER_CHECK_FAILURE';

export const userCheckRequest = () => ({
  type: USER_CHECK,
});

export const userCheckSuccess = (data) => ({
  type: USER_CHECK_SUCCESS,
  payload: data,
});

export const userCheckFailure = (error) => ({
  type: USER_CHECK_FAILURE,
  payload: error,
});

export const userCheckCallAPI = (data, external = {}) => {
  return async (dispatch) => {
    dispatch(userCheckRequest(data, external));
    try {
      const response = await getMethod(url.signUp, data);
      if (response.status === 200 || response.status === 201) {
        dispatch(userCheckSuccess(response.data));
        if (external && external.run === true) {
          external.handleFunction(response);
        }
      } else {
        dispatch(userCheckFailure('Error'));
         if (external && external.error === true) {
          external.handleError(response);
        }
      }
    } catch (error) {
      dispatch(userCheckFailure(error.message));
    }
  };
};
