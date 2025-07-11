import axios from 'axios';
import {takeLatest, put} from 'redux-saga/effects';
import {BASE_URL, ENDPOINTS, responseValidator} from '../../../shared/exporter';
import * as types from '../../actions/types';

/************ CREATE USER REFERRAL  ***********/
export function* createUserReferralRequest() {
  yield takeLatest(types.CREATE_USER_REFERRAL_REQUEST, createUserReferrals);
}
function* createUserReferrals(params) {
  try {
    let res;
    if (params?.userType === 'Company') {
      res = yield axios.post(
        BASE_URL + 'company' + ENDPOINTS.CREATE_REFERRAL,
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
        BASE_URL + 'user' + ENDPOINTS.CREATE_REFERRAL,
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
        type: types.CREATE_USER_REFERRAL_SUCCESS,
        payload: res?.data,
      });

      params?.cbSuccess(res?.data);
    } else {
      yield put({
        type: types.CREATE_USER_REFERRAL_FAILURE,
        payload: res?.data,
      });
      params?.cbFailure(res?.data);
    }
  } catch (error) {
    yield put({
      type: types.CREATE_USER_REFERRAL_FAILURE,
      payload: null,
    });
    let msg = responseValidator(error?.response?.status, error?.response?.data);
    params?.cbFailure(error);
  }
}

/************ GET SENT REFERRAL  ***********/
export function* getSentReferralRequest() {
  yield takeLatest(types.GET_SENT_REFERRALS_REQUEST, getSentReferral);
}
function* getSentReferral(params) {
  try {
    let res;
    if (params?.userType === 'Company') {
      res = yield axios.post(
        BASE_URL + 'company' + ENDPOINTS.SENT_REFERRALS,
        null,
        {
          headers: {
            Accept: 'application/json',
            Authorization: `Bearer ${params?.token}`,
          },
        },
      );
    } else {
      res = yield axios.post(
        BASE_URL + 'user' + ENDPOINTS.SENT_REFERRALS,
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
      if (params?.userType === 'Company') {
        let array = res?.data?.referrals || [];
        let arrays = res?.data?.referral_assgins || [];
        let joinArray = [...array, ...arrays];
        yield put({
          type: types.GET_SENT_REFERRALS_SUCCESS,
          payload: joinArray,
        });
        params?.cbSuccess(res?.data);
      } else {
        let array = res?.data?.referrals || [];
        let arrays = res?.data?.referral_assgins || [];
        let joinArray = [...array, ...arrays];
        yield put({
          type: types.GET_SENT_REFERRALS_SUCCESS,
          payload: joinArray,
        });
        params?.cbSuccess(res?.data);
      }
    } else {
      yield put({
        type: types.GET_SENT_REFERRALS_FAILURE,
        payload: res?.data,
      });
      params?.cbFailure(res?.data);
    }
  } catch (error) {
    yield put({
      type: types.GET_SENT_REFERRALS_FAILURE,
      payload: null,
    });
    let msg = responseValidator(error?.response?.status, error?.response?.data);
    params?.cbFailure(error);
  }
}

/************ GET RECEIVED REFERRAL  ***********/
export function* getReceivedReferralRequest() {
  yield takeLatest(types.GET_RECEIVED_REFERRALS_REQUEST, getReceivedReferral);
}
function* getReceivedReferral(params) {
  try {
    let res;
    if (params?.userType === 'Company') {
      res = yield axios.post(
        BASE_URL + 'company' + ENDPOINTS.RECEIVED_REFERRALS,
        null,
        {
          headers: {
            Accept: 'application/json',
            Authorization: `Bearer ${params?.token}`,
          },
        },
      );
    } else {
      res = yield axios.post(
        BASE_URL + 'user' + ENDPOINTS.RECEIVED_REFERRALS,
        null,
        {
          headers: {
            Accept: 'application/json',
            Authorization: `Bearer ${params?.token}`,
          },
        },
      );
    }

    if (res?.data?.message) {
      params?.cbFailure(res?.data);
    } else {
      if (res?.data) {
        let array = [];
        if (params?.userType === 'Company') {
          array = res?.data?.referrals?.map(obj => ({...obj, expanded: false}));
          let arrays = res?.data?.referral_assigns?.map(obj => ({
            ...obj,
            expanded: false,
          }));

          let joinArray = [...array, ...arrays];
          yield put({
            type: types.GET_RECEIVED_REFERRALS_SUCCESS,
            payload: joinArray,
          });
        } else {
          array = res?.data?.map(obj => ({...obj, expanded: false}));
          yield put({
            type: types.GET_RECEIVED_REFERRALS_SUCCESS,
            payload: array,
          });
        }

        params?.cbSuccess(array);
      } else {
        yield put({
          type: types.GET_RECEIVED_REFERRALS_FAILURE,
          payload: res?.data,
        });
        params?.cbFailure(res?.data);
      }
    }
  } catch (error) {
    yield put({
      type: types.GET_RECEIVED_REFERRALS_FAILURE,
      payload: null,
    });
    let msg = responseValidator(error?.response?.status, error?.response?.data);
    params?.cbFailure(error);
  }
}

/************ FILTER RECEIVED REFERRAL  ***********/
export function* filterReferralRequest() {
  yield takeLatest(types.FILTER_RECEIVED_REFERRALS_REQUEST, filterReferral);
}
function* filterReferral(params) {
  try {
    let res;
    if (params?.userType === 'Company') {
      res = yield axios.post(
        BASE_URL + 'company' + ENDPOINTS.FILTER_REFERRALS,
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
        BASE_URL + 'user' + ENDPOINTS.FILTER_REFERRALS,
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
      let array = [];
      let arrays = [];
      if (params?.userType === 'Company') {
        array = res?.data?.referrals?.map(obj => ({...obj, expanded: false}));
        if (!!res?.data?.filter_referral_assigns) {
          arrays = res?.data?.filter_referral_assigns?.map(obj => ({
            ...obj,
            expanded: false,
          }));
        }

        let joinArray = [...array, ...arrays];
        yield put({
          type: types.FILTER_RECEIVED_REFERRALS_SUCCESS,
          payload: joinArray,
        });
      } else {
        array = res?.data?.referrals?.map(obj => ({...obj, expanded: false}));
        yield put({
          type: types.FILTER_RECEIVED_REFERRALS_SUCCESS,
          payload: array,
        });
      }

      params?.cbSuccess(array);
    } else {
      yield put({
        type: types.FILTER_RECEIVED_REFERRALS_FAILURE,
        payload: res?.data,
      });
      params?.cbFailure(res?.data);
    }
  } catch (error) {
    yield put({
      type: types.FILTER_RECEIVED_REFERRALS_FAILURE,
      payload: null,
    });
    let msg = responseValidator(error?.response?.status, error?.response?.data);
    params?.cbFailure(error);
  }
}

/************ SORT RECEIVED REFERRAL  ***********/
export function* sortReferralRequest() {
  yield takeLatest(types.SORT_RECEIVED_REFERRALS_REQUEST, sortReferral);
}
function* sortReferral(params) {
  try {
    let res;
    if (params?.userType === 'Company') {
      res = yield axios.get(
        BASE_URL +
          'company' +
          ENDPOINTS.SORT_REFERRALS +
          `?sort_by=${params.params}`,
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
          ENDPOINTS.SORT_REFERRALS +
          `?sort_by=${params.params}`,
        {
          headers: {
            Accept: 'application/json',
            Authorization: `Bearer ${params?.token}`,
          },
        },
      );
    }
    if (res?.data) {
      let array = [];
      if (params?.userType === 'Company') {
        if (res?.data?.referrals) {
          array = res?.data?.referrals?.map(obj => ({
            ...obj,
            expanded: false,
          }));
        } else {
          array = res?.data?.sorted_referrals?.map(obj => ({
            ...obj,
            expanded: false,
          }));
        }
        let arrays = res?.data?.sorted_referral_assigns?.map(obj => ({
          ...obj,
          expanded: false,
        }));

        let joinArray = [...array, ...arrays];
        yield put({
          type: types.SORT_RECEIVED_REFERRALS_SUCCESS,
          payload: joinArray,
        });
      } else {
        array = res?.data?.sorted_referrals?.map(obj => ({
          ...obj,
          expanded: false,
        }));
        yield put({
          type: types.SORT_RECEIVED_REFERRALS_SUCCESS,
          payload: array,
        });
      }

      params?.cbSuccess(array);
    } else {
      yield put({
        type: types.SORT_RECEIVED_REFERRALS_FAILURE,
        payload: res?.data,
      });
      params?.cbFailure(res?.data);
    }
    // }
  } catch (error) {
    yield put({
      type: types.SORT_RECEIVED_REFERRALS_FAILURE,
      payload: null,
    });
    let msg = responseValidator(error?.response?.status, error?.response?.data);
    params?.cbFailure(error);
  }
}

/************ UPDATE RECEIVED REFERRAL STATUS***********/
export function* updateReferralStatusRequest() {
  yield takeLatest(types.UPDATE_REFERRAL_STATUS_REQUEST, updateReferralStatus);
}
function* updateReferralStatus(params) {
  try {
    let res;
    if (params?.userType === 'Company') {
      res = yield axios.put(
        BASE_URL + 'company' + ENDPOINTS.UPDATE_REFERRAL_STATUS,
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
      res = yield axios.put(
        BASE_URL + 'user' + ENDPOINTS.UPDATE_REFERRAL_STATUS,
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
        type: types.UPDATE_REFERRAL_STATUS_SUCCESS,
        payload: res?.data,
      });

      params?.cbSuccess(res?.data);
    } else {
      yield put({
        type: types.UPDATE_REFERRAL_STATUS_FAILURE,
        payload: res?.data,
      });
      params?.cbFailure(res?.data);
    }
  } catch (error) {
    yield put({
      type: types.UPDATE_REFERRAL_STATUS_FAILURE,
      payload: null,
    });
    let msg = responseValidator(error?.response?.status, error?.response?.data);
    params?.cbFailure(error);
  }
}

/************ SORT RECEIVED REFERRAL  ***********/
export function* searchReceivedReferralRequest() {
  yield takeLatest(
    types.SEARCH_RECEIVED_REFERRALS_REQUEST,
    searchReceivedReferral,
  );
}
function* searchReceivedReferral(params) {
  try {
    let res = yield axios.get(
      BASE_URL +
        'company' +
        ENDPOINTS.SEARCH_RECEIVED_REF +
        `?name=${params.params}`,
      {
        headers: {
          Accept: 'application/json',
          Authorization: `Bearer ${params?.token}`,
        },
      },
    );

    if (res?.data) {
      yield put({
        type: types.SEARCH_RECEIVED_REFERRALS_SUCCESS,
        payload: res?.data?.referal_assigns,
      });

      params?.cbSuccess(res?.data);
    } else {
      yield put({
        type: types.SEARCH_RECEIVED_REFERRALS_FAILURE,
        payload: res?.data,
      });
      params?.cbFailure(res?.data);
    }
  } catch (error) {
    yield put({
      type: types.SEARCH_RECEIVED_REFERRALS_FAILURE,
      payload: null,
    });
    let msg = responseValidator(error?.response?.status, error?.response?.data);
    params?.cbFailure(error);
  }
}

/************ ASSIGN RECEIVED REFERRAL  ***********/
export function* assignReferralRequest() {
  yield takeLatest(types.ASSIGN_REFERRAL_REQUEST, assignReferral);
}
function* assignReferral(params) {
  try {
    let res = yield axios.post(
      BASE_URL + 'company' + ENDPOINTS.ASSIGN_REF,
      params?.params,
      {
        headers: {
          Accept: 'application/json',
          Authorization: `Bearer ${params?.token}`,
          'Content-Type': 'multipart/form-data',
        },
      },
    );

    if (res?.data) {
      yield put({
        type: types.ASSIGN_REFERRAL_SUCCESS,
        payload: res?.data,
      });

      params?.cbSuccess(res?.data);
    } else {
      yield put({
        type: types.ASSIGN_REFERRAL_FAILURE,
        payload: res?.data,
      });
      params?.cbFailure(res?.data);
    }
  } catch (error) {
    yield put({
      type: types.ASSIGN_REFERRAL_FAILURE,
      payload: null,
    });
    let msg = responseValidator(error?.response?.status, error?.response?.data);
    params?.cbFailure(error);
  }
}

/************ GET COMPNAY REFERRAL  ***********/
export function* getCompanyReferralRequest() {
  yield takeLatest(types.GET_COMPANY_REFERRAL_REQUEST, getCompanyReferral);
}
function* getCompanyReferral(params) {
  try {
    const res = yield axios.post(
      BASE_URL + 'company' + ENDPOINTS.COMPANY_REFERRAL,
      params?.params,
      {
        headers: {
          Accept: 'application/json',
          Authorization: `Bearer ${params?.token}`,
          'Content-Type': 'multipart/form-data',
        },
      },
    );

    if (res?.data) {
      let array = res?.data?.sent_referrals || [];
      let arrays = res?.data?.recieved_referrals || [];
      let joinArray = [...array, ...arrays];
      yield put({
        type: types.GET_COMPANY_REFERRAL_SUCCESS,
        payload: joinArray,
      });
      params?.cbSuccess(res?.data);
    } else {
      yield put({
        type: types.GET_COMPANY_REFERRAL_FAILURE,
        payload: res.data?.referrals,
      });
      params?.cbSuccess(res?.data);
    }
  } catch (error) {
    yield put({
      type: types.GET_COMPANY_REFERRAL_FAILURE,
      payload: null,
    });
    let msg = responseValidator(error?.response?.status, error?.response?.data);
    params?.cbFailure(error);
  }
}
