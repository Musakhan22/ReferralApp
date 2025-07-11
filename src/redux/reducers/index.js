import {combineReducers} from 'redux';

import authReducer from './auth-reducers/auth-reducer';
import userTypeReducer from './userType-reducers/userType-reducers';
import referralReducer from './referral-reducer/referral-reducer';
import referReducer from './refer-reducer/refer-reducer';
import filterReducer from './filter-reducer/filter-reducer';
import inviteReducer from './invite-reducer/invite-reducer';
import teamReducer from './team-reducer/team-reducer';
import notificationReducer from './notification-reducers/notification-reducers';

const appReducer = combineReducers({
  auth: authReducer,
  userType: userTypeReducer,
  referrals: referralReducer,
  refer: referReducer,
  filter: filterReducer,
  invite: inviteReducer,
  team: teamReducer,
  notification: notificationReducer,
});

const rootReducer = (state, action) => {
  return appReducer(state, action);
};

export default rootReducer;
