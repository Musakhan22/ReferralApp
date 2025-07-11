import * as TYPES from '../types';

export const getAppInvitesRequest = (token, cbSuccess, cbFailure) => {
  return {
    type: TYPES.GET_REP_INVITES_REQUEST,
    token,
    cbSuccess,
    cbFailure,
  };
};

export const acceptCompanyInviteRequest = (
  params,
  token,
  cbSuccess,
  cbFailure,
) => {
  return {
    type: TYPES.ACCEPT_INVITE_REQUEST,
    params,
    token,
    cbSuccess,
    cbFailure,
  };
};

export const declineCompanyInviteRequest = (
  params,
  token,
  cbSuccess,
  cbFailure,
) => {
  return {
    type: TYPES.DECLINE_INVITE_REQUEST,
    params,
    token,
    cbSuccess,
    cbFailure,
  };
};


export const sendInviteRequest = (params, token, cbSuccess, cbFailure) => {
  return {
    type: TYPES.SEND_INVITE_REQUEST,
    params,
    token,
    cbSuccess,
    cbFailure,
  };
};
