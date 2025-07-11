import {
  CLEAR_FILTER,
  REFERRAL_FILTERS,
  REMOVE_SELECTED_TAG,
} from '../../actions/types';

const initialState = {
  filter: [
    {
      id: 1,
      title: 'New',
      selected: false,
      value: 'created',
    },
    {
      id: 2,
      title: 'Contact Initiated',
      selected: false,
      value: 'contact_initiated',
    },
    {
      id: 3,
      title: 'In Progress',
      selected: false,
      value: 'in_progress',
    },
    {
      id: 4,
      title: 'Scheduled',
      selected: false,
      value: 'scheduled',
    },
    {
      id: 5,
      title: 'Sold',
      selected: false,
      value: 'sold',
    },
    {
      id: 6,
      title: 'No Opportunity',
      selected: false,
      value: 'no_opportunity',
    },
  ],
};

const filterReducer = (state = initialState, actions) => {
  switch (actions.type) {
    case REFERRAL_FILTERS:
      return {
        ...state,
        filter: actions?.payload,
      };
    case CLEAR_FILTER:
      return {
        ...state,
        filter: state.filter.map(obj => ({ ...obj, selected: false })),
      };
    case REMOVE_SELECTED_TAG:
      return {
        ...state,
        filter: state.filter.map(obj =>
          obj.id === actions.payload?.id ? { ...obj, selected: false } : { ...obj },
        ),
      };
    default:
      return state;
  }
};

export default filterReducer;
