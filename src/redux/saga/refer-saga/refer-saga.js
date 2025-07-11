import axios from 'axios';
import {takeLatest, put} from 'redux-saga/effects';
import {BASE_URL, ENDPOINTS, responseValidator} from '../../../shared/exporter';
import {
  getIndustryList,
  selectingIndustry,
} from '../../../shared/service/ReferService';
import {resendSocialOtpRequest} from '../../actions/auth-actions/auth-action';
import * as types from '../../actions/types';

export function* industryListRequest() {
  yield takeLatest(types.POST_INDUSTRY_LIST_REQUEST, industryList);
}
function* industryList(params) {
  try {
    let res;
    if (params?.params === 'Company') {
      res = yield axios.get(BASE_URL + 'company' + ENDPOINTS.INDUSTRY_LIST, {
        headers: {
          Accept: 'application/json',
        },
      });
    } else {
      res = yield axios.post(
        BASE_URL + 'user' + ENDPOINTS.INDUSTRY_LIST,
        null,
        {
          headers: {
            Accept: 'application/json',
            Authorization: `Bearer ${params?.token}`,
          },
        },
      );
    }
    if (res?.data) {
      yield put({
        type: types.POST_INDUSTRY_LIST_SUCCESS,
        payload: res.data?.industries?.map(obj => ({
          ...obj,
          selected: false,
        })),
      });

      params?.cbSuccess(res.data);
    } else {
      yield put({
        type: types.POST_INDUSTRY_LIST_FAILURE,
        payload: res?.data,
      });
      params?.cbFailure(res?.data);
    }
  } catch (error) {
    yield put({
      type: types.POST_INDUSTRY_LIST_FAILURE,
      payload: null,
    });
    let msg = responseValidator(error?.response?.status, error?.response?.data);
    params?.cbFailure(error);
  }
}

export function* industrySelectionRequest() {
  yield takeLatest(types.POST_INDUSTRY_REQUEST, selectIndustry);
}
function* selectIndustry(params) {
  try {
    let res;
    if (params?.userType === 'Company') {
      res = yield axios.post(
        BASE_URL + 'company' + ENDPOINTS.SELECT_INDUSTRY,
        params?.params,
        {
          headers: {
            Accept: 'application/json',
            Authorization: `Bearer ${params?.token}`,
            'Content-Type': 'multipart/form-data',
          },
        },
      );
    } else {
      res = yield axios.post(
        BASE_URL + 'user' + ENDPOINTS.SELECT_INDUSTRY,
        params?.params,
        {
          headers: {
            Accept: 'application/json',
            Authorization: `Bearer ${params?.token}`,
            'Content-Type': 'multipart/form-data',
          },
        },
      );
    }

    if (res?.data) {
      yield put({
        type: types.POST_INDUSTRY_SUCCESS,
        payload: res.data,
      });

      params?.cbSuccess(res.data);
    } else {
      yield put({
        type: types.POST_INDUSTRY_FAILURE,
        payload: res?.data,
      });
      params?.cbFailure(res?.data);
    }
  } catch (error) {
    yield put({
      type: types.POST_INDUSTRY_FAILURE,
      payload: null,
    });
    let msg = responseValidator(error?.response?.status, error?.response?.data);
    params?.cbFailure(error);
  }
}

export function* getProfessionalListRequest() {
  yield takeLatest(types.PROFESSIONALS_LIST_REQUEST, professionalsList);
}
function* professionalsList(params) {
  try {
    let res;
    if (params?.userType === 'Company') {
      res = yield axios.get(
        BASE_URL +
          'company' +
          ENDPOINTS.SELECT_PROFESSIONAL +
          `?industry_id=${params?.params}`,
        {
          headers: {
            Accept: 'application/json',
            Authorization: `Bearer ${params?.token}`,
          },
        },
      );
    } else {
      res = yield axios.get(
        BASE_URL +
          'user' +
          ENDPOINTS.SELECT_PROFESSIONAL +
          `?industry_id=${params?.params}`,
        {
          headers: {
            Accept: 'application/json',
            Authorization: `Bearer ${params?.token}`,
          },
        },
      );
    }

    if (res?.data) {
      const company = res?.data?.companies.map(obj => ({
        ...obj,
        type: 'Company',
        selected: false,
      }));
      const user = res?.data?.users?.map(obj => ({
        ...obj,
        type: 'Rep',
        selected: false,
      }));

      const array = [...company, ...user];

      yield put({
        type: types.PROFESSIONALS_LIST_SUCCESS,
        payload: array,
      });

      params?.cbSuccess(array);
    } else {
      yield put({
        type: types.PROFESSIONALS_LIST_FAILURE,
        payload: res?.data,
      });
      params?.cbFailure(res?.data);
    }
  } catch (error) {
    yield put({
      type: types.PROFESSIONALS_LIST_FAILURE,
      payload: null,
    });
    let msg = responseValidator(error?.response?.status, error?.response?.data);
    params?.cbFailure(error);
  }
}

/**********************SELECTED USER REFERRALS LIST */
export function* getSelectedUserReferralRequest() {
  yield takeLatest(
    types.SELECTED_USER_REFERRALS_REQUEST,
    selectedUserReferrals,
  );
}
function* selectedUserReferrals(params) {
  try {
    let res;
    if (params?.userType === 'Company') {
      res = yield axios.post(
        BASE_URL + 'company' + ENDPOINTS.REFERRALS,
        params?.params,
        {
          headers: {
            Accept: 'application/json',
            Authorization: `Bearer ${params?.token}`,
            'Content-Type': 'multipart/form-data',
          },
        },
      );
    }
    // else {
    //   res = yield axios.post(
    //     BASE_URL + 'user' + ENDPOINTS.REFERRALS,
    //     params?.params,
    //     {
    //       headers: {
    //         Accept: 'application/json',
    //         Authorization: `Bearer ${params?.token}`,
    //         'Content-Type': 'multipart/form-data',
    //       },
    //     },
    //   );
    //   //  yield put({
    //   //   type: types.SELECTED_USER_REFERRALS_SUCCESS,
    //   //   payload: [],
    //   // });
    // }

    if (res?.data) {
      let sentReferral;
      let receivedReferral;
      let array;
      if (res?.data?.sent_referrals?.length > 0) {
        sentReferral = res?.data?.sent_referrals.map(obj => ({
          ...obj,
          expanded: false,
        }));
      } else {
        sentReferral = [];
      }
      if (res?.data?.recieved_referrals?.length > 0) {
        receivedReferral = res?.data?.recieved_referrals?.map(obj => ({
          ...obj,
          expanded: false,
        }));
      } else {
        receivedReferral = [];
      }

      array = [...sentReferral, ...receivedReferral];

      yield put({
        type: types.SELECTED_USER_REFERRALS_SUCCESS,
        payload: array,
      });

      params?.cbSuccess(array);
    } else {
      yield put({
        type: types.SELECTED_USER_REFERRALS_FAILURE,
        payload: res?.data,
      });
      params?.cbFailure(res?.data);
    }
  } catch (error) {
    yield put({
      type: types.SELECTED_USER_REFERRALS_FAILURE,
      payload: null,
    });
    let msg = responseValidator(error?.response?.status, error?.response?.data);
    params?.cbFailure(error);
  }
}

/************ ADD TO MY PARTNERS ***********/
export function* addToPartnersRequest() {
  yield takeLatest(types.ADD_TO_PARTNERS_REQUEST, addToPartners);
}
function* addToPartners(params) {
  try {
    let res;
    if (params?.userType === 'Company') {
      res = yield axios.post(
        BASE_URL + 'company' + ENDPOINTS.ADD_PARTNER,
        params?.params,
        {
          headers: {
            Accept: 'application/json',
            Authorization: `Bearer ${params?.token}`,
            'Content-Type': 'multipart/form-data',
          },
        },
      );
    } else {
      res = yield axios.post(
        BASE_URL + 'user' + ENDPOINTS.ADD_PARTNER,
        params?.params,
        {
          headers: {
            Accept: 'application/json',
            Authorization: `Bearer ${params?.token}`,
            'Content-Type': 'multipart/form-data',
          },
        },
      );
    }

    if (res?.data) {
      yield put({
        type: types.ADD_TO_PARTNERS_SUCCESS,
        payload: res?.data,
      });

      params?.cbSuccess(res?.data);
    } else {
      yield put({
        type: types.ADD_TO_PARTNERS_FAILURE,
        payload: res?.data,
      });
      params?.cbFailure(res?.data);
    }
  } catch (error) {
    yield put({
      type: types.ADD_TO_PARTNERS_FAILURE,
      payload: null,
    });
    let msg = responseValidator(error?.response?.status, error?.response?.data);
    params?.cbFailure(error);
  }
}

/************ SEARCH INDUSTRIES ***********/
export function* searchIndustryRequest() {
  yield takeLatest(types.SEARCH_INDUSTRY_REQUEST, searchIndustry);
}
function* searchIndustry(params) {
  try {
    let res;
    if (params?.userType === 'Company') {
      res = yield axios.get(
        BASE_URL +
          'company' +
          ENDPOINTS.SEARCH_INDUSTRY +
          `?name=${params?.params}`,
        {
          headers: {
            Accept: 'application/json',
            Authorization: `Bearer ${params?.token}`,
            'Content-Type': 'multipart/form-data',
          },
        },
      );
    } else {
      res = yield axios.get(
        BASE_URL +
          'user' +
          ENDPOINTS.SEARCH_INDUSTRY +
          `?name=${params?.params}`,
        {
          headers: {
            Accept: 'application/json',
            Authorization: `Bearer ${params?.token}`,
            'Content-Type': 'multipart/form-data',
          },
        },
      );
    }

    if (res?.data) {
      yield put({
        type: types.SEARCH_INDUSTRY_SUCCESS,
        payload: res?.data,
      });

      params?.cbSuccess(res?.data);
    } else {
      yield put({
        type: types.SEARCH_INDUSTRY_FAILURE,
        payload: res?.data,
      });
      params?.cbFailure(res?.data);
    }
  } catch (error) {
    yield put({
      type: types.SEARCH_INDUSTRY_FAILURE,
      payload: null,
    });
    let msg = responseValidator(error?.response?.status, error?.response?.data);
    params?.cbFailure(error);
  }
}

/************ GET PARTNERS ***********/
export function* getPartnersRequest() {
  yield takeLatest(types.GET_PARTNERS_REQUEST, getPartners);
}
function* getPartners(params) {
  try {
    let res;
    if (params?.userType === 'Company') {
      res = yield axios.get(BASE_URL + 'company' + ENDPOINTS.PARTNERS, {
        headers: {
          Accept: 'application/json',
          Authorization: `Bearer ${params?.token}`,
        },
      });
    } else {
      res = yield axios.get(BASE_URL + 'user' + ENDPOINTS.PARTNERS, {
        headers: {
          Accept: 'application/json',
          Authorization: `Bearer ${params?.token}`,
        },
      });
    }

    if (res?.data) {
      yield put({
        type: types.GET_PARTNERS_SUCCESS,
        payload: res?.data,
      });

      params?.cbSuccess(res?.data);
    } else {
      yield put({
        type: types.GET_PARTNERS_FAILURE,
        payload: res?.data,
      });
      params?.cbFailure(res?.data);
    }
  } catch (error) {
    yield put({
      type: types.GET_PARTNERS_FAILURE,
      payload: null,
    });
    let msg = responseValidator(error?.response?.status, error?.response?.data);
    params?.cbFailure(error);
  }
}
