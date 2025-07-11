import axios from 'axios';
import { put, takeLatest } from 'redux-saga/effects';
import { BASE_URL, ENDPOINTS, responseValidator } from '../../../shared/exporter';
import * as types from '../../actions/types';

// *************Login Sega**************
export function* loginCompanyRequest() {
  yield takeLatest(types.LOGIN_COMPANY_REQUEST, loginCompany);
}
function* loginCompany(params) {
  try {
    const res = yield axios.post(
      BASE_URL + ENDPOINTS.LOGIN_COMPANY,
      params?.params,
      {
        headers: {
          Accept: 'application/json',
          'Content-Type': 'multipart/form-data',
        },
      },
    );


    if (res?.data) {
      if (res?.data?.message !== 'Company not verified') {
        yield put({
          type: types.LOGIN_COMPANY_SUCCESS,
          payload: res.data,
        });
      }

      params?.cbSuccess(res.data);
    } else {
      yield put({
        type: types.LOGIN_COMPANY_FAILURE,
        payload: res?.data,
      });
      params?.cbFailure(res?.data);
    }
  } catch (error) {
    yield put({
      type: types.LOGIN_COMPANY_FAILURE,
      payload: null,
    });
    let msg = responseValidator(error?.response?.status, error?.response?.data);
    params?.cbFailure(error);
  }
}

export function* loginRepRequest() {
  yield takeLatest(types.LOGIN_REP_REQUEST, loginRep);
}
function* loginRep(params) {
  try {
    const res = yield axios.post(
      BASE_URL + ENDPOINTS.LOGIN_REP,
      params?.params,
      {
        headers: {
          Accept: 'application/json',
          'Content-Type': 'multipart/form-data',
        },
      },
    );

    if (res?.data) {
      if (res?.data?.message !== 'User not verified') {
        yield put({
          type: types.LOGIN_REP_SUCCESS,
          payload: res.data,
        });
      }

      params?.cbSuccess(res.data);
    } else {
      yield put({
        type: types.LOGIN_REP_FAILURE,
        payload: res?.data,
      });
      params?.cbFailure(res?.data);
    }
  } catch (error) {
    yield put({
      type: types.LOGIN_REP_FAILURE,
      payload: null,
    });
    let msg = responseValidator(error?.response?.status, error?.response?.data);
    params?.cbFailure(error);
  }
}

// ****************** SIGN UP SAGA ******************************************
export function* signupRepRequest() {
  yield takeLatest(types.SIGNUP_REP_REQUEST, signupRep);
}
function* signupRep(params) {
  try {
    const res = yield axios.post(
      BASE_URL + ENDPOINTS.SIGNUP_REP,
      params?.params,
      {
        headers: {
          Accept: 'application/json',
          'Content-Type': 'multipart/form-data',
        },
      },
    );

    if (res?.data) {
      yield put({
        type: types.SIGNUP_REP_SUCCESS,
        payload: res.data,
      });

      params?.cbSuccess(res.data);
    } else {
      yield put({
        type: types.SIGNUP_REP_FAILURE,
        payload: res?.data,
      });
      params?.cbFailure(res?.data);
    }
  } catch (error) {
    yield put({
      type: types.SIGNUP_REP_FAILURE,
      payload: null,
    });
    let msg = responseValidator(error?.response?.status, error?.response?.data);
    params?.cbFailure(error);
  }
}

export function* signupCompanyRequest() {
  yield takeLatest(types.SIGNUP_COMPANY_REQUEST, signupCompany);
}
function* signupCompany(params) {
  try {
    const res = yield axios.post(
      BASE_URL + ENDPOINTS.SIGNUP_COMPANY,
      params?.params,
      {
        headers: {
          Accept: 'application/json',
          'Content-Type': 'multipart/form-data',
        },
      },
    );

    if (res?.data) {
      yield put({
        type: types.SIGNUP_COMPANY_SUCCESS,
        payload: res.data,
      });

      params?.cbSuccess(res.data);
    } else {
      yield put({
        type: types.SIGNUP_COMPANY_FAILURE,
        payload: res?.data,
      });
      params?.cbFailure(res?.data);
    }
  } catch (error) {
    yield put({
      type: types.SIGNUP_COMPANY_FAILURE,
      payload: null,
    });
    let msg = responseValidator(error?.response?.status, error?.response?.data);
    params?.cbFailure(error);
  }
}

// ****************** VERIFY ACCOUNT SAGA ******************************************
export function* verifyAccountRequest() {
  yield takeLatest(types.VERIFY_ACCOUNT_REQUEST, verifyAccount);
}
function* verifyAccount(params) {
  try {
    let res;
    if (params?.user === 'Company') {
      res = yield axios.post(
        BASE_URL + 'company' + ENDPOINTS.VERIFY_ACCOUNT,
        params?.params,
        {
          headers: {
            Accept: 'application/json',
            'Content-Type': 'multipart/form-data',
          },
        },
      );
    } else {
      res = yield axios.post(
        BASE_URL + 'user' + ENDPOINTS.VERIFY_ACCOUNT,
        params?.params,
        {
          headers: {
            Accept: 'application/json',
            'Content-Type': 'multipart/form-data',
          },
        },
      );
    }

    if (res?.data) {
      yield put({
        type: types.VERIFY_ACCOUNT_SUCCESS,
        payload: res.data,
      });

      params?.cbSuccess(res.data);
    } else {
      yield put({
        type: types.VERIFY_ACCOUNT_FAILURE,
        payload: res?.data,
      });
      params?.cbFailure(res?.data);
    }
  } catch (error) {
    yield put({
      type: types.VERIFY_ACCOUNT_FAILURE,
      payload: null,
    });
    let msg = responseValidator(error?.response?.status, error?.response?.data);
    params?.cbFailure(error);
  }
}

/*************Logout Saga**************/
export function* logotCompanyRequest() {
  yield takeLatest(types.LOGOUT_COMPANY_REQUEST, logoutCompany);
}
function* logoutCompany(params) {
  try {
    // yield put({
    //   type: types.LOGOUT_COMPANY_SUCCESS,
    //   payload: null,
    // });

    params?.cbSuccess();
  } catch (error) {
    let msg = responseValidator(error?.response?.status, error?.response?.data);
    params?.cbFailure(error);
  }
}

export function* logotRepRequest() {
  yield takeLatest(types.LOGOUT_REP_REQUEST, logoutRep);
}
function* logoutRep(params) {
  try {
    // yield put({
    //   type: types.LOGOUT_REP_SUCCESS,
    //   payload: null,
    // });
    params?.cbSuccess();
  } catch (error) {
    let msg = responseValidator(error?.response?.status, error?.response?.data);
    params?.cbFailure(error);
  }
}

/*************ResendOTP Saga**************/

export function* resentOTPRequest() {
  yield takeLatest(types.RESEND_OTP_REQUEST, resendOTP);
}
function* resendOTP(params) {
  try {
    let res;
    if (params?.user === 'Company') {
      res = yield axios.post(
        BASE_URL + 'company' + ENDPOINTS.FORGOT_PASSWORD,
        params?.params,
        {
          headers: {
            Accept: 'application/json',
            'Content-Type': 'multipart/form-data',
          },
        },
      );
    } else {
      res = yield axios.post(
        BASE_URL + 'user' + ENDPOINTS.FORGOT_PASSWORD,
        params?.params,
        {
          headers: {
            Accept: 'application/json',
            'Content-Type': 'multipart/form-data',
          },
        },
      );
    }

    if (res?.data) {
      params?.cbSuccess(res.data);
    } else {
      params?.cbFailure(res?.data);
    }
  } catch (error) {
    let msg = responseValidator(error?.response?.status, error?.response?.data);
    params?.cbFailure(error);
  }
}

/*************FORGOT PASSWORD Saga**************/

export function* forgotPasswordRequest() {
  yield takeLatest(types.FORGOT_PASSWORD_REQUEST, forgotPass);
}
function* forgotPass(params) {
  try {
    let res;
    if (params?.user === 'Company') {
      res = yield axios.post(
        BASE_URL + 'company' + ENDPOINTS.FORGOT_PASSWORD,
        params?.params,
        {
          headers: {
            Accept: 'application/json',
            'Content-Type': 'multipart/form-data',
          },
        },
      );
    } else {
      res = yield axios.post(
        BASE_URL + 'user' + ENDPOINTS.FORGOT_PASSWORD,
        params?.params,
        {
          headers: {
            Accept: 'application/json',
            'Content-Type': 'multipart/form-data',
          },
        },
      );
    }

    if (res?.data) {
      yield put({
        type: types.FORGOT_PASSWORD_SUCCESS,
        payload: res.data,
      });

      params?.cbSuccess(res.data);
    } else {
      yield put({
        type: types.FORGOT_PASSWORD_FAILURE,
        payload: res?.data,
      });
      params?.cbFailure(res?.data);
    }
  } catch (error) {
    yield put({
      type: types.FORGOT_PASSWORD_FAILURE,
      payload: null,
    });
    let msg = responseValidator(error?.response?.status, error?.response?.data);
    params?.cbFailure(error);
  }
}

/*************Verify FORGOT PASSWORD otp Saga**************/

export function* verifyPasswordOtpRequest() {
  yield takeLatest(types.VERIFY_PASSWORD_OTP_REQUEST, verifyPassOtp);
}
function* verifyPassOtp(params) {
  try {
    let res;
    if (params?.user === 'Company') {
      res = yield axios.post(
        BASE_URL + 'company' + ENDPOINTS.VERIFY_FORGOT_PASS_OTP,
        params?.params,
        {
          headers: {
            Accept: 'application/json',
            'Content-Type': 'multipart/form-data',
          },
        },
      );
    } else {
      res = yield axios.post(
        BASE_URL + 'user' + ENDPOINTS.VERIFY_FORGOT_PASS_OTP,
        params?.params,
        {
          headers: {
            Accept: 'application/json',
            'Content-Type': 'multipart/form-data',
          },
        },
      );
    }
    if (res?.data) {
      yield put({
        type: types.VERIFY_PASSWORD_OTP_SUCCESS,
        payload: res.data,
      });

      params?.cbSuccess(res.data);
    } else {
      yield put({
        type: types.VERIFY_PASSWORD_OTP_FAILURE,
        payload: res?.data,
      });
      params?.cbFailure(res?.data);
    }
  } catch (error) {
    yield put({
      type: types.VERIFY_PASSWORD_OTP_FAILURE,
      payload: null,
    });
    let msg = responseValidator(error?.response?.status, error?.response?.data);
    params?.cbFailure(error);
  }
}

/*************RESET PASSWORD  Saga**************/

export function* resetPasswordRequest() {
  yield takeLatest(types.RESET_PASSWORD_REQUEST, resetPass);
}
function* resetPass(params) {
  try {
    let res;
    if (params?.user === 'Company') {
      res = yield axios.post(
        BASE_URL + 'company' + ENDPOINTS.RESET_PASS,
        params?.params,
        {
          headers: {
            Accept: 'application/json',
            'Content-Type': 'multipart/form-data',
          },
        },
      );
    } else {
      res = yield axios.post(
        BASE_URL + 'user' + ENDPOINTS.RESET_PASS,
        params?.params,
        {
          headers: {
            Accept: 'application/json',
            'Content-Type': 'multipart/form-data',
          },
        },
      );
    }
    if (res?.data) {
      yield put({
        type: types.RESET_PASSWORD_SUCCESS,
        payload: res.data,
      });

      params?.cbSuccess(res.data);
    } else {
      yield put({
        type: types.RESET_PASSWORD_FAILURE,
        payload: res?.data,
      });
      params?.cbFailure(res?.data);
    }
  } catch (error) {
    yield put({
      type: types.RESET_PASSWORD_FAILURE,
      payload: null,
    });
    let msg = responseValidator(error?.response?.status, error?.response?.data);
    params?.cbFailure(error);
  }
}

/*************Social Logins  Saga**************/

export function* socialLoginRequest() {
  yield takeLatest(types.SOCIAL_LOGIN_REQUEST, socialLogin);
}
function* socialLogin(params) {
  try {
    const res = yield axios.post(
      BASE_URL + ENDPOINTS.SOCIAL_LOGIN,
      params?.params,
      {
        headers: {
          Accept: 'application/json',
          'Content-Type': 'multipart/form-data',
        },
      },
    );

    if (!!res?.data?.token) {
      yield put({
        type: types.SOCIAL_LOGIN_SUCCESS,
        payload: res.data,
      });

      params?.cbSuccess(res.data);
    } else {
      yield put({
        type: types.SOCIAL_LOGIN_FAILURE,
        payload: res?.data,
      });
      params?.cbFailure(res?.data);
    }
  } catch (error) {
    yield put({
      type: types.SOCIAL_LOGIN_FAILURE,
      payload: null,
    });
    let msg = responseValidator(error?.response?.status, error?.response?.data);
    params?.cbFailure(error);
  }
}

/*************get current User Saga**************/

export function* getUserDetailsRequest() {
  yield takeLatest(types.GET_USER_DETAILS_REQUEST, getUserDetails);
}
function* getUserDetails(params) {
  try {
    const res = yield axios.get(BASE_URL + ENDPOINTS.GET_USER_DETAILS, {
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${params?.params}`,
      },
    });

    if (!!res?.data) {
      yield put({
        type: types.GET_USER_DETAILS_SUCCESS,
        payload: res.data,
      });

      params?.cbSuccess(res.data);
    } else {
      params?.cbFailure(res?.data);
    }
  } catch (error) {
    let msg = responseValidator(error?.response?.status, error?.response?.data);
    params?.cbFailure(error);
  }
}

/*************update current User Saga**************/

export function* updateUserDetailsRequest() {
  yield takeLatest(types.UPDATE_USER_DETAILS_REQUEST, updateUserDetails);
}
function* updateUserDetails(params) {
  try {
    const res = yield axios.patch(
      BASE_URL + ENDPOINTS.SIGNUP_REP,
      params?.params,
      {
        headers: {
          Accept: 'application/json',
          Authorization: `Bearer ${params?.token}`,
          'Content-Type': 'multipart/form-data',
        },
      },
    );

    if (!!res?.data) {
      yield put({
        type: types.UPDATE_USER_DETAILS_SUCCESS,
        payload: res.data,
      });

      params?.cbSuccess(res.data);
    } else {
      params?.cbFailure(res?.data);
    }
  } catch (error) {
    let msg = responseValidator(error?.response?.status, error?.response?.data);
    params?.cbFailure(error);
  }
}

/*************Privacy Policy Saga**************/

export function* getPrivacyPolicyRequest() {
  yield takeLatest(types.GET_PRIVACY_POLICY_REQUEST, getPrivacyPolicy);
}
function* getPrivacyPolicy(params) {
  try {
    const res = yield axios.get(BASE_URL + ENDPOINTS.PRIVACY_POLICY, {
      headers: {
        Accept: 'application/json',
      },
    });

    if (res?.data) {
      params?.cbSuccess(res.data);
    } else {
      params?.cbFailure(res?.data);
    }
  } catch (error) {
    let msg = responseValidator(error?.response?.status, error?.response?.data);
    params?.cbFailure(error);
  }
}

/*************FAQS Saga**************/

export function* getFaqsRequest() {
  yield takeLatest(types.GET_FAQS_REQUEST, getFaqs);
}
function* getFaqs(params) {
  try {
    const res = yield axios.get(BASE_URL + ENDPOINTS.FAQ, {
      headers: {
        Accept: 'application/json',
      },
    });

    if (res?.data) {
      params?.cbSuccess(res.data);
    } else {
      params?.cbFailure(res?.data);
    }
  } catch (error) {
    let msg = responseValidator(error?.response?.status, error?.response?.data);
    params?.cbFailure(error);
  }
}

/*************Verify Social Account Saga**************/

export function* verifySocialAccountRequest() {
  yield takeLatest(types.VERIFY_SOCIAL_ACCOUNT_REQUEST, verifySocialAccount);
}
function* verifySocialAccount(params) {
  try {
    let res;
    if (params?.userType === 'Company') {
      res = yield axios.post(
        BASE_URL + 'company' + ENDPOINTS.ADD_SOCIAL_PHONE,
        params?.params,
        {
          headers: {
            Accept: 'application/json',
            'Content-Type': 'multipart/form-data',
            Authorization: `Bearer ${params?.token}`,
          },
        },
      );
    } else {
      res = yield axios.post(
        BASE_URL + 'user' + ENDPOINTS.ADD_SOCIAL_PHONE,
        params?.params,
        {
          headers: {
            Accept: 'application/json',
            'Content-Type': 'multipart/form-data',
            Authorization: `Bearer ${params?.token}`,
          },
        },
      );
    }
    if (res?.data) {
      yield put({
        type: types.VERIFY_SOCIAL_ACCOUNT_SUCCESS,
        payload: res.data,
      });

      params?.cbSuccess(res.data);
    } else {
      yield put({
        type: types.VERIFY_SOCIAL_ACCOUNT_FAILURE,
        payload: res?.data,
      });
      params?.cbFailure(res?.data);
    }
  } catch (error) {
    yield put({
      type: types.VERIFY_SOCIAL_ACCOUNT_FAILURE,
      payload: null,
    });
    let msg = responseValidator(error?.response?.status, error?.response?.data);
    params?.cbFailure(error);
  }
}

export function* verifySocialOTPRequest() {
  yield takeLatest(types.VERIFY_SOCIAL_OTP_REQUEST, verifySocialOTP);
}
function* verifySocialOTP(params) {
  try {
    let res;
    if (params?.userType === 'Company') {
      res = yield axios.post(
        BASE_URL + 'company' + ENDPOINTS.VERIFY_SOCIAL_OTP,
        params?.params,
        {
          headers: {
            Accept: 'application/json',
            'Content-Type': 'multipart/form-data',
            Authorization: `Bearer ${params?.token}`,
          },
        },
      );
    } else {
      res = yield axios.post(
        BASE_URL + 'user' + ENDPOINTS.VERIFY_SOCIAL_OTP,
        params?.params,
        {
          headers: {
            Accept: 'application/json',
            'Content-Type': 'multipart/form-data',
            Authorization: `Bearer ${params?.token}`,
          },
        },
      );
    }
    if (res?.data) {
      yield put({
        type: types.VERIFY_SOCIAL_OTP_SUCCESS,
        payload: res.data,
      });

      params?.cbSuccess(res.data);
    } else {
      yield put({
        type: types.VERIFY_SOCIAL_OTP_FAILURE,
        payload: res?.data,
      });
      params?.cbFailure(res?.data);
    }
  } catch (error) {
    yield put({
      type: types.VERIFY_SOCIAL_OTP_FAILURE,
      payload: null,
    });
    let msg = responseValidator(error?.response?.status, error?.response?.data);
    params?.cbFailure(error);
  }
}

export function* resendSocialOTPRequest() {
  yield takeLatest(types.SOCIAL_RESEND_OTP_REQUEST, resendSocialOTP);
}
function* resendSocialOTP(params) {
  try {
    let res;
    if (params?.userType === 'Company') {
      res = yield axios.post(
        BASE_URL + 'company' + ENDPOINTS.RESEND_SOCIAL_OTP,
        params?.params,
        {
          headers: {
            Accept: 'application/json',
            'Content-Type': 'multipart/form-data',
            Authorization: `Bearer ${params?.token}`,
          },
        },
      );
    } else {
      res = yield axios.post(
        BASE_URL + 'user' + ENDPOINTS.RESEND_SOCIAL_OTP,
        params?.params,
        {
          headers: {
            Accept: 'application/json',
            'Content-Type': 'multipart/form-data',
            Authorization: `Bearer ${params?.token}`,
          },
        },
      );
    }
    if (res?.data) {
      yield put({
        type: types.SOCIAL_RESEND_OTP_SUCCESS,
        payload: res.data,
      });

      params?.cbSuccess(res.data);
    } else {
      yield put({
        type: types.SOCIAL_RESEND_OTP_FAILURE,
        payload: res?.data,
      });
      params?.cbFailure(res?.data);
    }
  } catch (error) {
    yield put({
      type: types.SOCIAL_RESEND_OTP_FAILURE,
      payload: null,
    });
    let msg = responseValidator(error?.response?.status, error?.response?.data);
    params?.cbFailure(error);
  }
}

/*************get current company Saga**************/

export function* getCompanyDetailsRequest() {
  yield takeLatest(types.GET_COMPANY_DETAILS_REQUEST, getCompanyDetails);
}
function* getCompanyDetails(params) {
  try {
    const res = yield axios.get(BASE_URL + ENDPOINTS.GET_COMPANY_DETAILS, {
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${params?.params}`,
      },
    });

    if (!!res?.data) {
      yield put({
        type: types.GET_COMPANY_DETAILS_SUCCESS,
        payload: res.data,
      });

      params?.cbSuccess(res.data);
    } else {
      params?.cbFailure(res?.data);
    }
  } catch (error) {
    let msg = responseValidator(error?.response?.status, error?.response?.data);
    params?.cbFailure(error);
  }
}

/*************update current company Saga**************/

export function* updateCompanyDetailsRequest() {
  yield takeLatest(types.UPDATE_COMPANY_DETAILS_REQUEST, updateCompanyDetails);
}
function* updateCompanyDetails(params) {
  try {
    const res = yield axios.patch(
      BASE_URL + ENDPOINTS.SIGNUP_COMPANY,
      params?.params,
      {
        headers: {
          Accept: 'application/json',
          Authorization: `Bearer ${params?.token}`,
          'Content-Type': 'multipart/form-data',
        },
      },
    );

    if (!!res?.data) {
      yield put({
        type: types.UPDATE_COMPANY_DETAILS_SUCCESS,
        payload: res.data,
      });

      params?.cbSuccess(res.data);
    } else {
      params?.cbFailure(res?.data);
    }
  } catch (error) {
    let msg = responseValidator(error?.response?.status, error?.response?.data);
    params?.cbFailure(error);
  }
}

/******************delete account saga*********************** */
export function* deleteAccountRequest() {
  yield takeLatest(types.DELETE_ACCOUNT_REQUEST, deleteAccount);
}
function* deleteAccount(params) {
  try {
    let res;
    if (params?.userType === 'Company') {
      res = yield axios.delete(
        BASE_URL + 'company' + ENDPOINTS.DELETE_COMPANY,
        {
          headers: {
            Accept: 'application/json',
            Authorization: `Bearer ${params?.params}`,
          },
        },
      );
    } else {
      res = yield axios.delete(BASE_URL + 'user' + ENDPOINTS.DELETE_REP, {
        headers: {
          Accept: 'application/json',
          Authorization: `Bearer ${params?.params}`,
        },
      });
    }
    if (res?.data) {
      yield put({
        type: types.DELETE_ACCOUNT_SUCCESS,
        payload: res.data,
      });

      params?.cbSuccess(res.data);
    } else {
      yield put({
        type: types.DELETE_ACCOUNT_FAILURE,
        payload: res?.data,
      });
      params?.cbFailure(res?.data);
    }
  } catch (error) {
    let msg = responseValidator(error?.response?.status, error?.response?.data);
    params?.cbFailure(error);
  }
}



/******************subscribe  saga*********************** */
export function* subscibeRequest() {
  yield takeLatest(types.COMPANY_SUBSCRIPTION_REQUEST, subscriptionRequest);
}
function* subscriptionRequest(params) {
  try {
    let res = yield axios.post(BASE_URL + 'companies' + ENDPOINTS.SUBSCRIPTION,
    params?.params,
      {
        headers: {
          Accept: 'application/json',
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${params?.token}`,
        },
      });
    
    if (res?.data) {
      yield put({
        type: types.COMPANY_SUBSCRIPTION_SUCCESS,
        payload: res.data,
      });

      params?.cbSuccess(res.data);
    } else {
      yield put({
        type: types.COMPANY_SUBSCRIPTION_FAILURE,
        payload: res?.data,
      });
      params?.cbFailure(res?.data);
    }
  } catch (error) {
    yield put({
      type: types.COMPANY_SUBSCRIPTION_FAILURE,
      payload: null,
    });
    let msg = responseValidator(error?.response?.status, error?.response?.data);
    params?.cbFailure(error);
  }
}