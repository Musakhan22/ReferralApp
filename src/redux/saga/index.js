import {fork} from 'redux-saga/effects';

import {
  deleteAccountRequest,
  forgotPasswordRequest,
  getCompanyDetailsRequest,
  getFaqsRequest,
  getPrivacyPolicyRequest,
  getUserDetailsRequest,
  loginCompanyRequest,
  loginRepRequest,
  logotCompanyRequest,
  logotRepRequest,
  resendSocialOTPRequest,
  resentOTPRequest,
  resetPasswordRequest,
  signupCompanyRequest,
  signupRepRequest,
  socialLoginRequest,
  subscibeRequest,
  updateCompanyDetailsRequest,
  updateUserDetailsRequest,
  verifyAccountRequest,
  verifyPasswordOtpRequest,
  verifySocialAccountRequest,
  verifySocialOTPRequest,
} from './auth-saga/auth-sega';
import {
  acceptInvitesRequest,
  declineInvitesRequest,
  getInvitesRequest,
  sendInvitesRequest,
} from './invite-saga/invite-saga';
import {
  deleteNotificationsRequest,
  destoryFcmTokenRequest,
  getNotificationsRequest,
  sendFcmTokenRequest,
} from './notification-saga/notification-saga';
import {
  addToPartnersRequest,
  getPartnersRequest,
  getProfessionalListRequest,
  getSelectedUserReferralRequest,
  industryListRequest,
  industrySelectionRequest,
  searchIndustryRequest,
} from './refer-saga/refer-saga';
import {
  assignReferralRequest,
  createUserReferralRequest,
  filterReferralRequest,
  getCompanyReferralRequest,
  getReceivedReferralRequest,
  getSentReferralRequest,
  searchReceivedReferralRequest,
  sortReferralRequest,
  updateReferralStatusRequest,
} from './referral-saga/referral-saga';
import {
  getTeamMembersRequest,
  removeFromTeamRequest,
  searchTeamMembersRequest,
  suspendUserRequest,
} from './team-saga/team-saga';

export function* rootSaga() {
  /*************Auth***************** */
  yield fork(loginCompanyRequest);
  yield fork(loginRepRequest);
  yield fork(signupCompanyRequest);
  yield fork(signupRepRequest);
  yield fork(verifyAccountRequest);
  yield fork(logotCompanyRequest);
  yield fork(logotRepRequest);
  yield fork(resentOTPRequest);
  yield fork(forgotPasswordRequest);
  yield fork(verifyPasswordOtpRequest);
  yield fork(resetPasswordRequest);
  yield fork(socialLoginRequest);

  yield fork(getUserDetailsRequest);
  yield fork(updateUserDetailsRequest);

  yield fork(resendSocialOTPRequest);
  yield fork(verifySocialAccountRequest);
  yield fork(verifySocialOTPRequest);

  yield fork(updateCompanyDetailsRequest);
  yield fork(getCompanyDetailsRequest);

  yield fork(deleteAccountRequest);

  /*************Refer***************** */
  yield fork(industryListRequest);
  yield fork(industrySelectionRequest);
  yield fork(getProfessionalListRequest);
  yield fork(getSelectedUserReferralRequest);
  yield fork(addToPartnersRequest);
  yield fork(searchIndustryRequest);
  yield fork(getPartnersRequest);

  /*************Referrals***************** */
  yield fork(createUserReferralRequest);
  yield fork(getSentReferralRequest);
  yield fork(getReceivedReferralRequest);
  yield fork(filterReferralRequest);
  yield fork(sortReferralRequest);
  yield fork(updateReferralStatusRequest);
  yield fork(searchReceivedReferralRequest);
  yield fork(assignReferralRequest);
  yield fork(getCompanyReferralRequest)

  /*************Invites***************** */
  yield fork(getInvitesRequest);
  yield fork(acceptInvitesRequest);
  yield fork(declineInvitesRequest);
  yield fork(sendInvitesRequest);

  /****************TEAM******************/
  yield fork(getTeamMembersRequest);
  yield fork(searchTeamMembersRequest);
  yield fork(removeFromTeamRequest);
  yield fork(suspendUserRequest);

  /*************Privacy Policy***************** */
  yield fork(getPrivacyPolicyRequest);

  /*************FAQS***************** */
  yield fork(getFaqsRequest);

  /*************Subscriptions***************** */
  yield fork(subscibeRequest);

  /*************Notifications***************** */
  yield fork(getNotificationsRequest);
  yield fork(deleteNotificationsRequest);
  yield fork(sendFcmTokenRequest);
  yield fork(destoryFcmTokenRequest);
}
