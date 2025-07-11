import * as TYPES from '../../actions/types';

const initialState = {
  invitesList: null,
};

const inviteReducer = (state = initialState, actions) => {
  switch (actions.type) {
    case TYPES.GET_REP_INVITES_SUCCESS:
      return {
        ...state,
        invitesList: actions?.payload?.received_invites,
      };
    case TYPES.GET_REP_INVITES_FAILURE:
      return {
        ...state,
        invitesList: null,
      };

    case TYPES.ACCEPT_INVITE_SUCCESS:
      return {
        ...state,
      };

    case TYPES.DECLINE_INVITE_SUCCESS:
      return {
        ...state,
      };
    default:
      return state;
  }
};

export default inviteReducer;
