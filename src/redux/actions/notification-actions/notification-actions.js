import * as types from '../types';

export const getAllNotificationsRequest = (
  token,
  userType,
  cbSuccess,
  cbFailure,
) => {
  return {
    type: types.GET_NOTIFICATIONS_REQUEST,
    token,
    userType,
    cbSuccess,
    cbFailure,
  };
};

export const deleteNotificationsRequest = (
  params,
  token,
  userType,
  cbSuccess,
  cbFailure,
) => {
  return {
    type: types.DELETE_NOTIFICATIONS_REQUEST,
    params,
    token,
    userType,
    cbSuccess,
    cbFailure,
  };
};


export const sendFcmTokenRequest = (
  params,
  token,
  userType,
  cbSuccess,
  cbFailure,
) => {
  return {
    type: types.SEND_FCM_TOKEN_REQUEST,
    params,
    token,
    userType,
    cbSuccess,
    cbFailure,
  };
};

export const destoryFcmTokenRequest = (
  token,
  userType,
  cbSuccess,
  cbFailure,
) => {
  return {
    type: types.DESTORY_FCM_TOKEN_REQUEST,
    token,
    userType,
    cbSuccess,
    cbFailure,
  };
};
