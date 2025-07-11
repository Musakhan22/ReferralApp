// const BASE_URL = 'https://referral-pro.herokuapp.com/';
// const BASE_URL = 'http://52.55.254.156/';

// TODO:
const isProduction = false;

const BASE_URL = isProduction
  ? 'https://80dc-110-39-22-62.ngrok-free.app/'
  : 'https://staging-api.thereferralpro.com/';

const ENDPOINTS = {
  LOGIN_COMPANY: 'companies/sign_in.json',
  LOGIN_REP: 'users/sign_in.json',
  SIGNUP_COMPANY: 'companies.json',
  SIGNUP_REP: 'users.json',

  INDUSTRY_LIST: '/all_industry.json',
  SELECT_INDUSTRY: '/industry_selection.json',
  LOGOUT_COMPANY: 'companies/sign_out.json',
  LOGOUT_REP: 'users/sign_out.json',

  VERIFY_ACCOUNT: '/verify_otp.json',
  FORGOT_PASSWORD: '/forgot_password.json',
  VERIFY_FORGOT_PASS_OTP: '/forgot_password/verify_otp.json',
  RESET_PASS: '/reset_password.json',

  SOCIAL_LOGIN: 'social_login.json',

  SELECT_PROFESSIONAL: '/industry_user',
  REFERRALS: '/referrals',
  ADD_PARTNER: '/create_partner',
  CREATE_REFERRAL: '/create_referral',
  SEARCH_INDUSTRY: '/search_industry',
  PARTNERS: '/my_partners',

  GET_USER_DETAILS: 'user/get_user',
  GET_COMPANY_DETAILS: 'company/get_company',

  ADD_SOCIAL_PHONE: '/add_phone_number',
  VERIFY_SOCIAL_OTP: '/otp_verification',
  RESEND_SOCIAL_OTP: '/resend_otp',

  DELETE_COMPANY: '/delete_company',
  DELETE_REP: '/delete_user',

  /******** Referrals*********/
  SENT_REFERRALS: '/sent_referral',
  RECEIVED_REFERRALS: '/received_referral',
  FILTER_REFERRALS: '/filter_referrals',
  SORT_REFERRALS: '/sort_referrals',
  UPDATE_REFERRAL_STATUS: '/update_status',
  SEARCH_RECEIVED_REF: '/search_recieved_referrals',
  ASSIGN_REF: '/referral_assign',
  COMPANY_REFERRAL: '/show_referrals',

  /*************INVITES************/
  GET_INVITES: '/received_invites',
  ACCEPT_INVITES: '/accept_invites',
  DECLINE_INVITES: '/decline_invites',
  SEND_INVITE: '/invite',

  /**************TEAM ENDPOINTS********* */
  GET_TEAM: '/my_team',
  SEARCH_TEAM: '/search_team_member',

  REMOVE_FROM_TEAM: '/remove_user',
  SUSPEND_USER: '/suspend_user',

  FAQ: 'faq',
  TERMS_CONDITION: '',
  PRIVACY_POLICY: 'privacy_policy',
  SUBSCRIPTION: '/transactions',

  //notifications
  NOTIFICATIONS: '/notifications/user_or_company_notifications',
  DELETE_NOTIFICATIONS: '/notifications/destroy_notification',
  UPDATE_FCM_TOKEN: '/update_fcm_token',
  DESTORY_TOKENS: '/destroy_tokens',
};

export {BASE_URL, ENDPOINTS};
