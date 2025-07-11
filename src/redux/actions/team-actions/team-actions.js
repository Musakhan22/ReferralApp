import * as types from '../types';

export const getTeamMembersRequest = (params, cbSuccess, cbFailure) => {
  return {
    type: types.GET_TEAM_REQUEST,
    params,
    cbSuccess,
    cbFailure,
  };
};

export const searchTeamMemberRequest = (
  params,
  token,
  cbSuccess,
  cbFailure,
) => {
  return {
    type: types.SEARCH_TEAM_REQUEST,
    params,
    token,
    cbSuccess,
    cbFailure,
  };
};


export const removeFromTeamRequest = (params, token, cbSuccess, cbFailure) => {
  return {
    type: types.REMOVE_FROM_TEAM_REQUEST,
    params,
    token,
    cbSuccess,
    cbFailure,
  };
};

export const suspendUserRequest = (params, token, cbSuccess, cbFailure) => {
  return {
    type: types.SUSPEND_USER_REQUEST,
    params,
    token,
    cbSuccess,
    cbFailure,
  };
};

