import axios from 'axios';
import {takeLatest, put} from 'redux-saga/effects';
import {BASE_URL, ENDPOINTS, responseValidator} from '../../../shared/exporter';
import * as types from '../../actions/types';

/************GET TEAM MEMBERS  ***********/
export function* getTeamMembersRequest() {
  yield takeLatest(types.GET_TEAM_REQUEST, getTeamMembers);
}
function* getTeamMembers(params) {
  try {
    let res = yield axios.get(BASE_URL + 'company' + ENDPOINTS.GET_TEAM, {
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${params?.params}`,
      },
    });

    if (res?.data) {
      let array = res?.data?.Team_members.map(obj => ({
        ...obj,
        selected: false,
      }));
      yield put({
        type: types.GET_TEAM_SUCCESS,
        payload: array,
      });

      params?.cbSuccess(array);
    } else {
      yield put({
        type: types.GET_TEAM_FAILURE,
        payload: res?.data,
      });
      params?.cbFailure(res?.data);
    }
  } catch (error) {
    yield put({
      type: types.GET_TEAM_FAILURE,
      payload: null,
    });
    let msg = responseValidator(error?.response?.status, error?.response?.data);
    params?.cbFailure(error);
  }
}

/************SEARCH TEAM MEMBERS  ***********/
export function* searchTeamMembersRequest() {
  yield takeLatest(types.SEARCH_TEAM_REQUEST, searchTeamMembers);
}
function* searchTeamMembers(params) {
  try {
    let res = yield axios.get(
      BASE_URL + 'company' + ENDPOINTS.SEARCH_TEAM + `?name=${params?.params}`,
      {
        headers: {
          Accept: 'application/json',
          Authorization: `Bearer ${params?.token}`,
        },
      },
    );

    if (res?.data) {
      yield put({
        type: types.SEARCH_TEAM_SUCCESS,
        payload: res?.data,
      });

      params?.cbSuccess(res?.data);
    } else {
      yield put({
        type: types.SEARCH_TEAM_FAILURE,
        payload: res?.data,
      });
      params?.cbFailure(res?.data);
    }
  } catch (error) {
    yield put({
      type: types.SEARCH_TEAM_FAILURE,
      payload: null,
    });
    let msg = responseValidator(error?.response?.status, error?.response?.data);
    params?.cbFailure(error);
  }
}

/*******************REMOVE FROM TEAM************* */
export function* removeFromTeamRequest() {
  yield takeLatest(types.REMOVE_FROM_TEAM_REQUEST, removeFromTeam);
}
function* removeFromTeam(params) {
  try {
    let res = yield axios.delete(
      BASE_URL +
        'company' +
        ENDPOINTS.REMOVE_FROM_TEAM +
        `?id=${params?.params}`,
      {
        headers: {
          Accept: 'application/json',
          Authorization: `Bearer ${params?.token}`,
        },
      },
    );

    if (res?.data) {
      yield put({
        type: types.REMOVE_FROM_TEAM_SUCCESS,
        payload: res?.data,
      });

      params?.cbSuccess(res?.data);
    } else {
      yield put({
        type: types.REMOVE_FROM_TEAM_FAILURE,
        payload: res?.data,
      });
      params?.cbFailure(res?.data);
    }
  } catch (error) {
    yield put({
      type: types.REMOVE_FROM_TEAM_FAILURE,
      payload: null,
    });
    let msg = responseValidator(error?.response?.status, error?.response?.data);
    params?.cbFailure(error);
  }
}

/*******************SUSPEND USER************* */
export function* suspendUserRequest() {
  yield takeLatest(types.SUSPEND_USER_REQUEST, suspendUser);
}
function* suspendUser(params) {
  try {
    let res = yield axios.put(
      BASE_URL +
        'company' +
        ENDPOINTS.SUSPEND_USER ,
        params?.params,
      {
        headers: {
          Accept: 'application/json',
          Authorization: `Bearer ${params?.token}`,
        },
      },
    );

    if (res?.data) {
      yield put({
        type: types.SUSPEND_USER_SUCCESS,
        payload: res?.data,
      });

      params?.cbSuccess(res?.data);
    } else {
      yield put({
        type: types.SUSPEND_USER_FAILURE,
        payload: res?.data,
      });
      params?.cbFailure(res?.data);
    }
  } catch (error) {
    yield put({
      type: types.SUSPEND_USER_FAILURE,
      payload: null,
    });
    let msg = responseValidator(error?.response?.status, error?.response?.data);
    params?.cbFailure(error);
  }
}

