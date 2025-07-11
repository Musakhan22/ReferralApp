import * as TYPES from '../types';

export const setUserType = params => {
  return {
    type: TYPES.USER_TYPE_REQUEST,
    params,
  };
};
