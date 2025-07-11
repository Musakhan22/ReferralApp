import {
  ADD_TO_PARTNERS_REQUEST,
  GET_PARTNERS_REQUEST,
  POST_INDUSTRY_LIST_REQUEST,
  POST_INDUSTRY_REQUEST,
  PROFESSIONALS_LIST_REQUEST,
  SEARCH_INDUSTRY_REQUEST,
  SELECTED_USER_REFERRALS_REQUEST,
} from '../types';

export const getIndustryListRequest = (params, token, cbSuccess, cbFailure) => {
  return {
    type: POST_INDUSTRY_LIST_REQUEST,
    params,
    token,
    cbSuccess,
    cbFailure,
  };
};

export const selectIndustryRequest = (
  params,
  userType,
  token,
  cbSuccess,
  cbFailure,
) => {
  return {
    type: POST_INDUSTRY_REQUEST,
    params,
    userType,
    token,
    cbSuccess,
    cbFailure,
  };
};

export const getProfessionalList = (
  params,
  userType,
  token,
  cbSuccess,
  cbFailure,
) => {
  return {
    type: PROFESSIONALS_LIST_REQUEST,
    params,
    userType,
    token,
    cbSuccess,
    cbFailure,
  };
};

export const getSelectedUserReferrals = (
  params,
  token,
  userType,
  cbSuccess,
  cbFailure,
) => {
  return {
    type: SELECTED_USER_REFERRALS_REQUEST,
    params,
    token,
    userType,
    cbSuccess,
    cbFailure,
  };
};

export const addToPartnersRequest = (
  params,
  token,
  userType,
  cbSuccess,
  cbFailure,
) => {
  return {
    type: ADD_TO_PARTNERS_REQUEST,
    params,
    token,
    userType,
    cbSuccess,
    cbFailure,
  };
};

export const searchIndustryRequest = (
  params,
  token,
  userType,
  cbSuccess,
  cbFailure,
) => {
  return {
    type: SEARCH_INDUSTRY_REQUEST,
    params,
    token,
    userType,
    cbSuccess,
    cbFailure,
  };
};

export const getPartnersRequest = (token, userType, cbSuccess, cbFailure) => {
  return {
    type: GET_PARTNERS_REQUEST,
    token,
    userType,
    cbSuccess,
    cbFailure,
  };
};