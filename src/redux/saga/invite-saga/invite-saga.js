import axios from 'axios';
import {takeLatest, put} from 'redux-saga/effects';
import {BASE_URL, ENDPOINTS, responseValidator} from '../../../shared/exporter';
import * as types from '../../actions/types';

export function* getInvitesRequest() {
  yield takeLatest(types.GET_REP_INVITES_REQUEST, getInvites);
}
function* getInvites(params) {
  try {
    const res = yield axios.get(BASE_URL + 'user' + ENDPOINTS.GET_INVITES, {
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${params?.token}`,
      },
    });

    if (res?.data) {
      yield put({
        type: types.GET_REP_INVITES_SUCCESS,
        payload: res.data,
      });

      params?.cbSuccess(res.data);
    } else {
      yield put({
        type: types.GET_REP_INVITES_FAILURE,
        payload: res?.data,
      });
      params?.cbFailure(res?.data);
    }
  } catch (error) {
    yield put({
      type: types.GET_REP_INVITES_FAILURE,
      payload: null,
    });
    let msg = responseValidator(error?.response?.status, error?.response?.data);
    params?.cbFailure(error);
  }
}

export function* acceptInvitesRequest() {
  yield takeLatest(types.ACCEPT_INVITE_REQUEST, acceptInvites);
}
function* acceptInvites(params) {
  try {
    const res = yield axios.post(
      BASE_URL + 'user' + ENDPOINTS.ACCEPT_INVITES,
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
        type: types.ACCEPT_INVITE_SUCCESS,
        payload: res.data,
      });

      params?.cbSuccess(res.data);
    } else {
      yield put({
        type: types.ACCEPT_INVITE_FAILURE,
        payload: res?.data,
      });
      params?.cbFailure(res?.data);
    }
  } catch (error) {
    yield put({
      type: types.ACCEPT_INVITE_FAILURE,
      payload: null,
    });
    let msg = responseValidator(error?.response?.status, error?.response?.data);
    params?.cbFailure(error);
  }
}

export function* declineInvitesRequest() {
  yield takeLatest(types.DECLINE_INVITE_REQUEST, declineInvites);
}
function* declineInvites(params) {
  try {
    const res = yield axios.post(
      BASE_URL + 'user' + ENDPOINTS.DECLINE_INVITES,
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
        type: types.DECLINE_INVITE_SUCCESS,
        payload: res.data,
      });

      params?.cbSuccess(res.data);
    } else {
      yield put({
        type: types.DECLINE_INVITE_FAILURE,
        payload: res?.data,
      });
      params?.cbFailure(res?.data);
    }
  } catch (error) {
    yield put({
      type: types.DECLINE_INVITE_FAILURE,
      payload: null,
    });
    let msg = responseValidator(error?.response?.status, error?.response?.data);
    params?.cbFailure(error);
  }
}


/**********************SEND INVITE REQUEST**************** */
export function* sendInvitesRequest() {
  yield takeLatest(types.SEND_INVITE_REQUEST, sendInvites);
}
function* sendInvites(params) {
  try {
    const res = yield axios.post(
      BASE_URL + 'company' + ENDPOINTS.SEND_INVITE,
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
        type: types.SEND_INVITE_SUCCESS,
        payload: res.data,
      });

      params?.cbSuccess(res.data);
    } else {
      yield put({
        type: types.SEND_INVITE_FAILURE,
        payload: res?.data,
      });
      params?.cbFailure(res?.data);
    }
  } catch (error) {
    yield put({
      type: types.SEND_INVITE_FAILURE,
      payload: null,
    });
    let msg = responseValidator(error?.response?.status, error?.response?.data);
    params?.cbFailure(error);
  }
}
