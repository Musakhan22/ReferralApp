import * as TYPES from '../types';

export const loginCompanyRequest = (params, cbSuccess, cbFailure) => {
  return {
    type: TYPES.LOGIN_COMPANY_REQUEST,
    params,
    cbSuccess,
    cbFailure,
  };
};

export const loginRepRequest = (params, cbSuccess, cbFailure) => {
  return {
    type: TYPES.LOGIN_REP_REQUEST,
    params,
    cbSuccess,
    cbFailure,
  };
};

export const signupCompanyRequest = (params, cbSuccess, cbFailure) => {
  return {
    type: TYPES.SIGNUP_COMPANY_REQUEST,
    params,
    cbSuccess,
    cbFailure,
  };
};

export const signupRepRequest = (params, cbSuccess, cbFailure) => {
  return {
    type: TYPES.SIGNUP_REP_REQUEST,
    params,
    cbSuccess,
    cbFailure,
  };
};

export const verifyAccountRequest = (params, user, cbSuccess, cbFailure) => {
  return {
    type: TYPES.VERIFY_ACCOUNT_REQUEST,
    user,
    params,
    cbSuccess,
    cbFailure,
  };
};

export const logoutCompanyRequest = (token, cbSuccess, cbFailure) => {
  return {
    type: TYPES.LOGOUT_COMPANY_REQUEST,
    token,
    cbSuccess,
    cbFailure,
  };
};

export const logoutRepRequest = (token, cbSuccess, cbFailure) => {
  return {
    type: TYPES.LOGOUT_REP_REQUEST,
    token,
    cbSuccess,
    cbFailure,
  };
};

export const resendOtpRequest = (params, user, cbSuccess, cbFailure) => {
  return {
    type: TYPES.RESEND_OTP_REQUEST,
    params,
    user,
    cbSuccess,
    cbFailure,
  };
};

export const forgotPasswordRequest = (params, user, cbSuccess, cbFailure) => {
  return {
    type: TYPES.FORGOT_PASSWORD_REQUEST,
    params,
    user,
    cbSuccess,
    cbFailure,
  };
};

export const verifyPasswordOtpRequest = (
  params,
  user,
  cbSuccess,
  cbFailure,
) => {
  return {
    type: TYPES.VERIFY_PASSWORD_OTP_REQUEST,
    params,
    user,
    cbSuccess,
    cbFailure,
  };
};

export const resetPasswordRequest = (params, user, cbSuccess, cbFailure) => {
  return {
    type: TYPES.RESET_PASSWORD_REQUEST,
    params,
    user,
    cbSuccess,
    cbFailure,
  };
};

export const socialLoginRequest = (params, cbSuccess, cbFailure) => {
  return {
    type: TYPES.SOCIAL_LOGIN_REQUEST,
    params,
    cbSuccess,
    cbFailure,
  };
};

export const getCurrentUserDetails = (params, cbSuccess, cbFailure) => {
  return {
    type: TYPES.GET_USER_DETAILS_REQUEST,
    params,
    cbSuccess,
    cbFailure,
  };
};

export const getCurrentCompanyDetails = (params, cbSuccess, cbFailure) => {
  return {
    type: TYPES.GET_COMPANY_DETAILS_REQUEST,
    params,
    cbSuccess,
    cbFailure,
  };
};

export const updateUserDetailsRequest = (
  params,
  token,
  cbSuccess,
  cbFailure,
) => {
  return {
    type: TYPES.UPDATE_USER_DETAILS_REQUEST,
    params,
    token,
    cbSuccess,
    cbFailure,
  };
};

export const updateCompanyDetailsRequest = (
  params,
  token,
  cbSuccess,
  cbFailure,
) => {
  return {
    type: TYPES.UPDATE_COMPANY_DETAILS_REQUEST,
    params,
    token,
    cbSuccess,
    cbFailure,
  };
};

export const getPrivacyPolicyRequest = (cbSuccess, cbFailure) => {
  return {
    type: TYPES.GET_PRIVACY_POLICY_REQUEST,
    cbSuccess,
    cbFailure,
  };
};

export const getFaqsRequest = (cbSuccess, cbFailure) => {
  return {
    type: TYPES.GET_FAQS_REQUEST,
    cbSuccess,
    cbFailure,
  };
};

export const verifySocialAccountRequest = (
  params,
  token,
  userType,
  cbSuccess,
  cbFailure,
) => {
  return {
    type: TYPES.VERIFY_SOCIAL_ACCOUNT_REQUEST,
    params,
    token,
    userType,
    cbSuccess,
    cbFailure,
  };
};

export const verifySocialOtpRequest = (
  params,
  token,
  userType,
  cbSuccess,
  cbFailure,
) => {
  return {
    type: TYPES.VERIFY_SOCIAL_OTP_REQUEST,
    params,
    token,
    userType,
    cbSuccess,
    cbFailure,
  };
};

export const resendSocialOtpRequest = (
  params,
  token,
  userType,
  cbSuccess,
  cbFailure,
) => {
  return {
    type: TYPES.SOCIAL_RESEND_OTP_REQUEST,
    params,
    token,
    userType,
    cbSuccess,
    cbFailure,
  };
};

export const deleteAccountRequest = (
  params,
  userType,
  cbSuccess,
  cbFailure,
) => {
  return {
    type: TYPES.DELETE_ACCOUNT_REQUEST,
    params,
    userType,
    cbSuccess,
    cbFailure,
  };
}; 

export const companySubscriptionRequest = (
  params,
  token,
  cbSuccess,
  cbFailure,
) => {
  return {
    type: TYPES.COMPANY_SUBSCRIPTION_REQUEST,
    params,
    token,
    cbSuccess,
    cbFailure,
  };
};

export const currentPackage = params => {
  return {
    type: TYPES.CURRENT_SUBSCRIPTION_PACKAGE,
    params,
  };
};
