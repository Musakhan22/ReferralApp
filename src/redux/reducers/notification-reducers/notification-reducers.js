import {Switch} from 'react-native-gesture-handler';
import * as TYPES from '../../actions/types';

const initialState = {
  notifications: null,
};

const notificationReducer = (state = initialState, actions) => {
  switch (actions.type) {
    case TYPES.GET_NOTIFICATIONS_SUCCESS:
      return {
        ...state,
        notifications: actions.payload?.notifications,
      };
    default:
      return state;
  }
};

export default notificationReducer;
