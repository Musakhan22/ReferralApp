import {appIcons} from '../../../shared/exporter';
import {
  EXPAND_REFERRAL,
  GET_PARTNERS_FAILURE,
  GET_PARTNERS_SUCCESS,
  POST_INDUSTRY_LIST_FAILURE,
  POST_INDUSTRY_LIST_SUCCESS,
  PROFESSIONALS_LIST_FAILURE,
  PROFESSIONALS_LIST_SUCCESS,
  REFER_DETAILS_TAG,
  SEARCH_INDUSTRY_SUCCESS,
  SELECTED_CONTACT,
  SELECTED_PARTNER,
  SELECTED_PROFESSION,
  SELECTED_PROFESSIONAL,
  SELECTED_USER_REFERRALS_FAILURE,
  SELECTED_USER_REFERRALS_SUCCESS,
  SELECT_PROFESSION,
  SELECT_PROFESSIONAL,
} from '../../actions/types';

const initialState = {
  industry: null,
  professionalsList: null,
  selectedProfession: null,
  selectedProfessional: null,
  selectedContact: null,
  userReferrals: null,
  partners: null,
  selectedPartner: null,
  tags: [
    {
      id: 0,
      title: 'Details',
      selected: true,
      icon: appIcons.informationIcon,
    },
    {
      id: 1,
      title: 'Bio',
      selected: false,
      icon: appIcons.informationIcon,
    },
    {
      id: 2,
      title: 'Referrals',
      selected: false,
      icon: appIcons.shareWithPerson,
    },
  ],
};

const referReducer = (state = initialState, actions) => {
  switch (actions.type) {
    /***************get industry list*******/
    case POST_INDUSTRY_LIST_SUCCESS:
      return {
        ...state,
        industry: actions?.payload,
      };
    case POST_INDUSTRY_LIST_FAILURE:
      return {
        ...state,
        industry: null,
      };

    /***********professional details tag************/
    case REFER_DETAILS_TAG:
      return {
        ...state,
        tags: state.tags.map(obj =>
          obj.id === actions.payload.id
            ? {...obj, selected: !actions.payload?.selected}
            : {...obj, selected: false},
        ),
      };

    /*********** profession***********/
    case SELECT_PROFESSION:
      return {
        ...state,
        industry: state.industry?.map(obj =>
          obj.id === actions.payload.id
            ? {...obj, selected: true}
            : {...obj, selected: false},
        ),
      };
    /*********** professionals***********/
    case SELECT_PROFESSIONAL:
      return {
        ...state,
        professionalsList: state?.professionalsList.map(obj =>
          obj.id === actions.payload.id && obj.type === actions.payload.type
            ? {...obj, selected: !actions.payload?.selected}
            : {...obj, selected: false},
        ),
      };
    /***********selected profession***********/
    case SELECTED_PROFESSION:
      return {
        ...state,
        selectedProfession: actions?.payload,
      };
    /***********selected professionals***********/
    case SELECTED_PROFESSIONAL:
      return {
        ...state,
        selectedProfessional: actions?.payload,
      };

    /***********professionals list***********/
    case PROFESSIONALS_LIST_SUCCESS:
      return {
        ...state,
        professionalsList: actions?.payload,
      };
    case PROFESSIONALS_LIST_FAILURE:
      return {
        ...state,
        professionalsList: null,
      };
    /***************SELECTED USER REFERRALS******* */
    case SELECTED_USER_REFERRALS_SUCCESS:
      return {
        ...state,
        userReferrals: actions?.payload,
      };
    case SELECTED_USER_REFERRALS_FAILURE:
      return {
        ...state,
        userReferrals: null,
      };

    /***************CONTACT STATES********/
    case SELECTED_CONTACT:
      return {
        ...state,
        selectedContact: actions?.payload,
      };

    /***************EXPAND REFERRALS********/
    case EXPAND_REFERRAL:
      return {
        ...state,
        userReferrals: state.userReferrals.map(obj =>
          obj?.id === actions?.payload?.id
            ? {...obj, expanded: !obj.expanded}
            : {...obj, expanded: false},
        ),
      };

    /**************Industry Search********/
    case SEARCH_INDUSTRY_SUCCESS:
      return {
        ...state,
        industry: actions?.payload?.results,
      };
    /***************Get Partners********/
    case GET_PARTNERS_SUCCESS:
      return {
        ...state,
        partners: actions?.payload?.partners.map(item => ({...item, is_partner: true})),
      };

    case GET_PARTNERS_FAILURE:
      return {
        ...state,
        partners: null,
      };

    case SELECTED_PARTNER:
      return {
        ...state,
        selectedPartner: actions?.payload,
      };
    default:
      return state;
  }
};

export default referReducer;
