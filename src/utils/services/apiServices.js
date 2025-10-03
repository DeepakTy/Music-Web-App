import axios from 'axios';

///////////token/////////////////////////////////
const getToken = () => {
  const token = 0;
  return token;
};
///////////token/////////////////////////////////

const baseUrl = "rr";

export const getMethod = async (url) => {
  try {
    let data = await axios({
      method: 'GET',
      url: url,
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return data;
  } catch (error) {
    return error.response;
  }
};

export const postMethod = async (url, body) => {
  try {
    let data = await axios({
      method: 'POST',
      url: url,
      headers: {
        "Content-Type": "application/json"
      },
      data: body,
    });
    return data;
  } catch (error) {
    return error.response;
  }
};

export const putMethod = async (url, body) => {
  try {
    let data = await axios({
      method: 'PUT',
      url: baseUrl + url,
      headers: {
        'Content-Type': 'application/json',
      },
      data: body,
    });
    return data;
  } catch (error) {
    return error.response;
  }
};

export const patchMethod = async (url, body) => {
  try {
    let data = await axios({
      method: 'PATCH',
      url: baseUrl + url,
      headers: {
        'Content-Type': 'application/json',
      },
      data: body,
    });
    return data;
  } catch (error) {
    return error.response;
  }
};

export const deleteMethod = async (url, body) => {
  const queryString = new URLSearchParams(body).toString();
  try {
    let data = await axios({
      method: 'DELETE',
      url: baseUrl + url + '?' + queryString,
      headers: {
        'Content-Type': 'application/json',
      },
      data: body,
    });
    return data;
  } catch (error) {
    return error.response;
  }
};

export const getMethodWithToken = async (url) => {
  try {
    let data = await axios({
      method: 'GET',
      url: baseUrl + url,
      headers: {
        accept: 'application/json',
        'content-type': 'application/json',
        Authorization: 'token' + ' ' + getToken(),
      },
    });
    return data;
  } catch (error) {
    return error.response;
  }
};

export const getMethodWithParamWithToken = async (url, body) => {
  const queryString = new URLSearchParams(body).toString();
  try {
    let data = await axios({
      method: 'GET',
      url: baseUrl + url + '?' + queryString,
      headers: {
        accept: 'application/json',
        'content-type': 'application/json',
        Authorization: 'token' + ' ' + getToken(),
      },
    });
    return data;
  } catch (error) {
    return error.response;
  }
};

export const postMethodWithToken = async (url, body) => {
  try {
    let data = await axios({
      method: 'POST',
      url: baseUrl + url,
      headers: {
        accept: 'application/json',
        'content-type': 'application/json',
        Authorization: 'token' + ' ' + getToken(),
      },
      data: body,
    });
    return data;
  } catch (error) {
    return error.response;
  }
};

export const putMethodWithToken = async (url, body) => {
  try {
    let data = await axios({
      method: 'PUT',
      url: baseUrl + url,
      headers: {
        accept: 'application/json',
        'content-type': 'application/json',
        Authorization: 'token' + ' ' + getToken(),
      },
      data: body,
    });
    return data;
  } catch (error) {
    return error.response;
  }
};

export const deleteMethodWithToken = async (url) => {
  try {
    let data = await axios({
      method: 'DELETE',
      url: baseUrl + url,
      headers: {
        accept: 'application/json',
        'content-type': 'application/json',
        Authorization: 'token' + ' ' + getToken(),
      },
    });
    return data;
  } catch (error) {
    return error.response;
  }
};
