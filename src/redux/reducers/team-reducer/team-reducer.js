import * as TYPES from '../../actions/types';

const initialState = {
  teamMembers: null,
};

const teamReducer = (state = initialState, actions) => {
  switch (actions?.type) {
    case TYPES.GET_TEAM_SUCCESS:
      return {
        ...state,
        teamMembers: actions?.payload,
      };
    case TYPES.GET_TEAM_FAILURE:
      return {
        ...state,
        teamMembers: null,
      };

    case TYPES.SEARCH_TEAM_SUCCESS:
      return {
        ...state,
        teamMembers: actions.payload?.Search_Results,
      };
    case TYPES.SEARCH_TEAM_FAILURE:
      return {
        ...state,
        teamMembers: null,
      };

    case TYPES.SELECT_TEAM_MEMBER:
      return {
        ...state,
        teamMembers: state.teamMembers.map(obj =>
          obj.id === actions?.payload.id
            ? {...obj, selected: !obj.selected}
            : {...obj, selected: false},
        ),
      };

    default:
      return state;
  }
};

export default teamReducer;
