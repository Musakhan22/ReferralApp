import {
  ASSIGN_REFERRAL_REQUEST,
  CREATE_USER_REFERRAL_REQUEST,
  FILTER_RECEIVED_REFERRALS_REQUEST,
  GET_COMPANY_REFERRAL_REQUEST,
  GET_RECEIVED_REFERRALS_REQUEST,
  GET_SENT_REFERRALS_REQUEST,
  RECEIVED_REFERRAL_C0MPANY,
  SEARCH_RECEIVED_REFERRALS_REQUEST,
  SORT_RECEIVED_REFERRALS_REQUEST,
  UPDATE_REFERRAL_STATUS_REQUEST,
} from '../types';

export const companyReceivedReferral = params => {
  return {
    type: RECEIVED_REFERRAL_C0MPANY,
    params,
  };
};

export const createUserReferralRequest = (
  params,
  token,
  userType,
  cbSuccess,
  cbFailure,
) => {
  return {
    type: CREATE_USER_REFERRAL_REQUEST,
    params,
    token,
    userType,
    cbSuccess,
    cbFailure,
  };
};

export const getSentReferralsRequest = (
  token,
  userType,
  cbSuccess,
  cbFailure,
) => {
  return {
    type: GET_SENT_REFERRALS_REQUEST,
    token,
    userType,
    cbSuccess,
    cbFailure,
  };
};

export const getReceivedReferralsRequest = (
  token,
  userType,
  cbSuccess,
  cbFailure,
) => {
  return {
    type: GET_RECEIVED_REFERRALS_REQUEST,
    token,
    userType,
    cbSuccess,
    cbFailure,
  };
};

export const getFilterReferralsRequest = (
  params,
  token,
  userType,
  cbSuccess,
  cbFailure,
) => {
  return {
    type: FILTER_RECEIVED_REFERRALS_REQUEST,
    params,
    token,
    userType,
    cbSuccess,
    cbFailure,
  };
};

export const sortReceivedReferralsRequest = (
  params,
  token,
  userType,
  cbSuccess,
  cbFailure,
) => {
  return {
    type: SORT_RECEIVED_REFERRALS_REQUEST,
    params,
    token,
    userType,
    cbSuccess,
    cbFailure,
  };
};

export const updateReferralsStatusRequest = (
  params,
  token,
  userType,
  cbSuccess,
  cbFailure,
) => {
  return {
    type: UPDATE_REFERRAL_STATUS_REQUEST,
    params,
    token,
    userType,
    cbSuccess,
    cbFailure,
  };
};

export const assignReceivedReferral = (params, token, cbSuccess, cbFailure) => {
  return {
    type: ASSIGN_REFERRAL_REQUEST,
    params,
    token,
    cbSuccess,
    cbFailure,
  };
};

export const searchReceivedReferrals = (
  params,
  token,
  cbSuccess,
  cbFailure,
) => {
  return {
    type: SEARCH_RECEIVED_REFERRALS_REQUEST,
    params,
    token,
    cbSuccess,
    cbFailure,
  };
};

export const getCompanyReferralRequest = (
  params,
  token,
  cbSuccess,
  cbFailure,
) => {
  return {
    type: GET_COMPANY_REFERRAL_REQUEST,
    params,
    token,
    cbSuccess,
    cbFailure,
  };
};
