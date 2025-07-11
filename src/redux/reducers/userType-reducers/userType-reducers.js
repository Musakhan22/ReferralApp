import {appIcons, WP} from '../../../shared/exporter';
import * as TYPES from '../../actions/types';

const initialState = {
  userType: null,
  userTypeList: [
    {
      id: 0,
      title: 'Company',
      value: 'Company',
      selected: false,
      icon: appIcons.companyUsers,
      style: {
        width: WP('25'),
        height: WP('16'),
      },
    },
    {
      id: 1,
      title: 'Solo User',
      value: 'SoloUser',
      selected: false,
      icon: appIcons.userOutlineIcon,
      style: {
        width: WP('15'),
        height: WP('15'),
        resizeMode: 'contain',
      },
    },
  ],
};

const userTypeReducer = (state = initialState, actions) => {
  switch (actions.type) {
    case TYPES.USER_TYPE_REQUEST:
      return {
        ...state,
        userType: actions?.params,
      };
    case TYPES.USER_TYPE_LIST:
      return {
        ...state,
        userTypeList: state.userTypeList.map(obj =>
          obj.id === actions.payload.id
            ? {...obj, selected: true}
            : {...obj, selected: false},
        ),
      };
    default:
      return state;
  }
};

export default userTypeReducer;
