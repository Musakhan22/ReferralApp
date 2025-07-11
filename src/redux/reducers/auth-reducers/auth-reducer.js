import * as TYPES from '../../actions/types';

const initialState = {
  loading: false,
  walkthrough: false,
  userInfo: null,
  isLogged: false,
  token: null,
  isVerified: null,
  companyInfo: null,
  forgotPassNum: null,
  profile_image: null,
  subscription: null,
  subscriptionPackage: null,
};
const authReducer = (state = initialState, actions) => {
  switch (actions.type) {
    //************Login Company States*************
    case TYPES.LOGIN_COMPANY_SUCCESS:
      return {
        ...state,
        loading: false,
        userInfo: actions?.payload?.company,
        token: actions?.payload?.token,
        //TODO:
        // isLogged: actions?.payload?.subscription_ended ? false : true,
        isLogged: true,
        isVerified: actions?.payload?.company?.verified,
        // isVerified:true,
        profile_image: actions?.payload?.profile_image,
        subscription: actions?.payload?.subscription_ended,
        companyInfo: null,
      };

    case TYPES.LOGIN_COMPANY_FAILURE:
      return {
        ...state,
        loading: false,
        userInfo: null,
        token: null,
        isLogged: false,
        isVerified: null,
        profile_image: null,
      };

    //************Login Rep States*************
    case TYPES.LOGIN_REP_SUCCESS:
      return {
        ...state,
        loading: false,
        userInfo: actions?.payload?.user,
        token: actions?.payload?.token,
        isLogged: true,
        isVerified: actions?.payload?.user?.verified,
        profile_image: actions?.payload?.profile_image,
      };

    case TYPES.LOGIN_REP_FAILURE:
      return {
        ...state,
        loading: false,
        userInfo: null,
        token: null,
        isLogged: false,
        isVerified: null,
        profile_image: null,
      };

    /*********************LOGOUT STATES********************/
    case TYPES.LOGOUT_REP_SUCCESS:
      return {
        ...state,
        userInfo: null,
        isLogged: false,
        token: null,
        isVerified: null,
        profile_image: null,
        companyInfo: null,
      };

    case TYPES.LOGOUT_COMPANY_SUCCESS:
      return {
        ...state,
        userInfo: null,
        isLogged: false,
        token: null,
        isVerified: null,
        profile_image: null,
        companyInfo: null,
      };

    /*********************SignUp STATES********************/
    case TYPES.SIGNUP_REP_SUCCESS:
      return {
        ...state,
        token: actions?.payload?.token,
        userInfo: actions?.payload?.data,
      };
    case TYPES.SIGNUP_REP_FAILURE:
      return {
        ...state,
        token: null,
        userInfo: null,
        isLogged: false,
        companyInfo: null,
      };

    case TYPES.SIGNUP_COMPANY_SUCCESS:
      return {
        ...state,
        token: actions?.payload?.token,
        userInfo: actions?.payload?.data,
      };
    case TYPES.SIGNUP_COMPANY_FAILURE:
      return {
        ...state,
        token: null,
        userInfo: null,
        isLogged: false,
        companyInfo: null,
      };

    /*********************forgotPassword STATES********************/
    case TYPES.FORGOT_PASSWORD_SUCCESS:
      return {
        ...state,
        forgotPassNum: actions.payload,
      };
    case TYPES.FORGOT_PASSWORD_FAILURE:
      return {
        ...state,
        forgotPassNum: null,
      };

    /*********************resetPassword STATES********************/
    case TYPES.RESET_PASSWORD_SUCCESS:
      return {
        ...state,
        forgotPassNum: null,
      };

    /********************* STATES TO SAVE COMPANY INFO********************/
    case TYPES.COMPANY_SIGNUP_INF0:
      return {
        ...state,
        companyInfo: actions?.payload,
      };

    /************Social Login States*************/
    case TYPES.SOCIAL_LOGIN_SUCCESS:
      return {
        ...state,
        userInfo: actions?.payload?.resource,
        token: actions?.payload?.token,
        profile_image: actions?.payload?.profile_image,
        isLogged: true,
        isVerified: actions?.payload?.resource?.verified,
      };
    case TYPES.SOCIAL_LOGIN_FAILURE:
      return {
        ...state,
        userInfo: null,
        token: null,
        profile_image: null,
        isLogged: false,
        companyInfo: null,
      };
    /************ USER DETAILS States*************/
    case TYPES.GET_USER_DETAILS_SUCCESS:
      return {
        ...state,
        userInfo: actions?.payload?.user,
        profile_image: actions?.payload?.profile_image,
        isLogged: true,
        isVerified: actions?.payload?.user?.verified,
      };

    case TYPES.UPDATE_USER_DETAILS_SUCCESS:
      return {
        ...state,
        userInfo: actions?.payload?.user,
        profile_image: actions?.payload?.profile_image,
      };

    case TYPES.GET_COMPANY_DETAILS_SUCCESS:
      return {
        ...state,
        userInfo: actions?.payload?.company,
        profile_image: actions?.payload?.profile_image,
        subscription: actions?.payload?.subscription_ended,
        isLogged: true,
        isVerified: actions?.payload?.company?.verified,
      };

    case TYPES.UPDATE_COMPANY_DETAILS_SUCCESS:
      return {
        ...state,
        userInfo: actions?.payload?.company,
        profile_image: actions?.payload?.profile_image,
      };

    /*********************DELETE STATES********************/
    case TYPES.DELETE_ACCOUNT_SUCCESS:
      return {
        ...state,
        userInfo: null,
        isLogged: false,
        token: null,
        isVerified: null,
        profile_image: null,
      };

    case TYPES.DELETE_ACCOUNT_FAILURE:
      return {
        ...state,
      };

    /*********************subscription STATES********************/
    case TYPES.CURRENT_SUBSCRIPTION_PACKAGE:
      return {
        ...state,
        subscriptionPackage: actions.payload,
      };

    default:
      return state;
  }
};
export default authReducer;
