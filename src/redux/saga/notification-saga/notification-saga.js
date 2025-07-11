import axios from 'axios';
import { takeLatest, put } from 'redux-saga/effects';
import { BASE_URL, ENDPOINTS, responseValidator } from '../../../shared/exporter';
import * as types from '../../actions/types';

/*************************  notifications*******************************/
export function* getNotificationsRequest() {
  yield takeLatest(types.GET_NOTIFICATIONS_REQUEST, getNotifications);
}

function* getNotifications(params) {
  try {
    let res;
    if (params.userType === 'Company') {
      res = yield axios.get(BASE_URL + 'company' + ENDPOINTS.NOTIFICATIONS, {
        headers: {
          Accept: 'application/json',
          Authorization: `Bearer ${params?.token}`,
        },
      });
    } else {
      res = yield axios.get(BASE_URL + 'user' + ENDPOINTS.NOTIFICATIONS, {
        headers: {
          Accept: 'application/json',
          Authorization: `Bearer ${params?.token}`,
        },
      });
    }

    if (res?.data) {
      yield put({
        type: types.GET_NOTIFICATIONS_SUCCESS,
        payload: res.data,
      });

      params?.cbSuccess(res.data);
    } else {
      yield put({
        type: types.GET_NOTIFICATIONS_FAILURE,
        payload: res?.data,
      });
      params?.cbFailure(res?.data);
    }
  } catch (error) {
    yield put({
      type: types.GET_NOTIFICATIONS_FAILURE,
      payload: null,
    });
    let msg = responseValidator(error?.response?.status, error?.response?.data);
    params?.cbFailure(error);
  }
}

/************************* delete notifications*******************************/
export function* deleteNotificationsRequest() {
  yield takeLatest(types.DELETE_NOTIFICATIONS_REQUEST, deleteNotifications);
}

function* deleteNotifications(params) {
  try {
    let res;
    if (params.userType === 'Company') {
      res = yield axios.post(
        BASE_URL + 'company' + ENDPOINTS.DELETE_NOTIFICATIONS,
        params.params,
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
        BASE_URL + 'user' + ENDPOINTS.DELETE_NOTIFICATIONS,
        params.params,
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
        type: types.DELETE_NOTIFICATIONS_SUCCESS,
        payload: res.data,
      });

      params?.cbSuccess(res.data);
    } else {
      yield put({
        type: types.DELETE_NOTIFICATIONS_FAILURE,
        payload: res?.data,
      });
      params?.cbFailure(res?.data);
    }
  } catch (error) {
    yield put({
      type: types.DELETE_NOTIFICATIONS_FAILURE,
      payload: null,
    });
    let msg = responseValidator(error?.response?.status, error?.response?.data);
    params?.cbFailure(error);
  }
}



/************************* send fcm token for notifications*******************************/
export function* sendFcmTokenRequest() {
  yield takeLatest(types.SEND_FCM_TOKEN_REQUEST, sendFcmToken);
}

function* sendFcmToken(params) {
  try {
    let res;
    if (params?.userType === 'Company') {
      res = yield axios.post(
        BASE_URL + 'company' + ENDPOINTS.UPDATE_FCM_TOKEN,
        params.params,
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
        BASE_URL + 'user' + ENDPOINTS.UPDATE_FCM_TOKEN,
        params.params,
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
        type: types.SEND_FCM_TOKEN_SUCCESS,
        payload: res.data,
      });

      params?.cbSuccess(res.data);
    } else {
      yield put({
        type: types.SEND_FCM_TOKEN_FAILURE,
        payload: res?.data,
      });
      params?.cbFailure(res?.data);
    }
  } catch (error) {
    yield put({
      type: types.SEND_FCM_TOKEN_FAILURE,
      payload: null,
    });
    let msg = responseValidator(error?.response?.status, error?.response?.data);
    params?.cbFailure(error);
  }
}

/************************* DESTORY fcm token for notifications*******************************/
export function* destoryFcmTokenRequest() {
  yield takeLatest(types.DESTORY_FCM_TOKEN_REQUEST, destoryFcmToken);
}

function* destoryFcmToken(params) {
  try {
    let res;
    if (params?.userType === 'Company') {
      res = yield axios.delete(
        BASE_URL + 'company' + ENDPOINTS.DESTORY_TOKENS,
        {
          headers: {
            Accept: 'application/json',
            Authorization: `Bearer ${params?.token}`,
          },
        },
      );
    } else {
      res = yield axios.delete(BASE_URL + 'user' + ENDPOINTS.DESTORY_TOKENS, {
        headers: {
          Accept: 'application/json',
          Authorization: `Bearer ${params?.token}`,
        },
      });
    }


    // if (res?.status === 200) {
    if (params?.userType === 'Company') {
      yield put({
        type: types.LOGOUT_COMPANY_SUCCESS,
        payload: null,
      });
    } else {
      yield put({
        type: types.LOGOUT_REP_SUCCESS,
        payload: null,
      });
    }
    yield put({
      type: types.DESTORY_FCM_TOKEN_SUCCESS,
      payload: res.data || null,
    });

    params?.cbSuccess(res.data);
    // } else {
    //   yield put({
    //     type: types.DESTORY_FCM_TOKEN_FAILURE,
    //     payload: res?.data,
    //   });
    //   params?.cbFailure(res?.data);
    // }
  } catch (error) {
    if (params?.userType === 'Company') {
      yield put({
        type: types.LOGOUT_COMPANY_SUCCESS,
        payload: null,
      });
    } else {
      yield put({
        type: types.LOGOUT_REP_SUCCESS,
        payload: null,
      });
    }
    yield put({
      type: types.DESTORY_FCM_TOKEN_FAILURE,
      payload: null,
    });
    let msg = responseValidator(error?.response?.status, error?.response?.data);
    params?.cbFailure(error);
  }
}
