import {
  EXPAND_COMPANY_REFERRAL,
  FILTER_RECEIVED_REFERRALS_FAILURE,
  FILTER_RECEIVED_REFERRALS_SUCCESS,
  GET_COMPANY_REFERRAL_FAILURE,
  GET_COMPANY_REFERRAL_SUCCESS,
  GET_RECEIVED_REFERRALS_FAILURE,
  GET_RECEIVED_REFERRALS_REQUEST,
  GET_RECEIVED_REFERRALS_SUCCESS,
  GET_SENT_REFERRALS_FAILURE,
  GET_SENT_REFERRALS_REQUEST,
  GET_SENT_REFERRALS_SUCCESS,
  RECEIVED_REFERRAL_C0MPANY,
  SEARCH_RECEIVED_REFERRALS_FAILURE,
  SEARCH_RECEIVED_REFERRALS_SUCCESS,
  SELECTED_SORT,
  SENT_REFERRAL_C0MPANY,
  SORT_RECEIVED_REFERRALS_FAILURE,
  SORT_RECEIVED_REFERRALS_SUCCESS,
} from '../../actions/types';

const initialState = {
  sentReferrals: null,
  receivedReferrals: null,
  receivedSearch: null,
  companyReferral: null,
  sortList: [
    {
      id: 0,
      key: 'Newest received',
      value: 'newest_received',
      selected: false,
    },
    {
      id: 1,
      key: 'Oldest received',
      value: 'oldest_recieved',
      selected: false,
    },
  ],
  status: [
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

const referralReducer = (state = initialState, actions) => {
  switch (actions.type) {
    case RECEIVED_REFERRAL_C0MPANY:
      return {
        ...state,
        receivedReferrals: state.receivedReferrals.map(obj =>
          obj.id === actions.payload.id
            ? { ...obj, expanded: !actions.payload?.expanded }
            : { ...obj, expanded: false },
        ),
      };
    case SENT_REFERRAL_C0MPANY:
      return {
        ...state,
        sentReferrals: state.sentReferrals.map(obj =>
          obj.id === actions.payload.id
            ? { ...obj, expanded: !actions.payload?.expanded }
            : { ...obj, expanded: false },
        ),
      };
    /****************GET RECEIVED REFERRALS***************** */
    case GET_RECEIVED_REFERRALS_SUCCESS:
      return {
        ...state,
        receivedReferrals: actions?.payload,
      };
    case GET_RECEIVED_REFERRALS_FAILURE:
      return {
        ...state,
        receivedReferrals: null,
      };

    /****************GET COMPANY REFERRALS***************** */
    case GET_COMPANY_REFERRAL_SUCCESS:
      return {
        ...state,
        companyReferral: actions?.payload,
      };
    case GET_COMPANY_REFERRAL_FAILURE:
      return {
        ...state,
        companyReferral: null,
      };

    /****************SEARCH RECEIVED REFERRALS***************** */
    case SEARCH_RECEIVED_REFERRALS_SUCCESS:
      return {
        ...state,
        receivedSearch: actions?.payload,
      };
    case SEARCH_RECEIVED_REFERRALS_FAILURE:
      return {
        ...state,
        receivedSearch: null,
      };
    /****************SORT RECEIVED REFERRALS***************** */
    case SORT_RECEIVED_REFERRALS_SUCCESS:
      return {
        ...state,
        receivedReferrals: actions?.payload,
      };
    case SORT_RECEIVED_REFERRALS_FAILURE:
      return {
        ...state,
        receivedReferrals: null,
      };

    /****************FILTER RECEIVED REFERRALS***************** */
    case FILTER_RECEIVED_REFERRALS_SUCCESS:
      return {
        ...state,
        receivedReferrals: actions?.payload,
      };
    case FILTER_RECEIVED_REFERRALS_FAILURE:
      return {
        ...state,
        receivedReferrals: null,
      };

    /****************GET SENT REFERRALS***************** */
    case GET_SENT_REFERRALS_SUCCESS:
      return {
        ...state,
        sentReferrals: actions?.payload,
      };
    case GET_SENT_REFERRALS_FAILURE:
      return {
        ...state,
        sentReferrals: null,
      };

    case SELECTED_SORT:
      return {
        ...state,
        sortList: state.sortList.map(obj =>
          obj?.id === actions?.payload.id
            ? { ...obj, selected: true }
            : { ...obj, selected: false },
        ),
      };

    case EXPAND_COMPANY_REFERRAL:
      return {
        ...state,
        companyReferral: state.companyReferral.map(obj =>
          obj?.id === actions?.payload?.id
            ? { ...obj, expanded: !obj.expanded }
            : { ...obj, expanded: false },
        ),
      };

    default:
      return state;
  }
};

export default referralReducer;
