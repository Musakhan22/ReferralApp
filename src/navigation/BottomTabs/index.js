import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import React from 'react';

import {useSelector} from 'react-redux';
import {BottomTab} from '../../components';
import HomeStack from '../stacks/HomeStack';
import NotificationsStack from '../stacks/NotificationsStack';
import ReferralsStack from '../stacks/ReferralsStack';
import SettingsStack from '../stacks/SettingsStack';

const Tab = createBottomTabNavigator();

const MainFlow = () => {
  const {userType} = useSelector(state => state.userType);

  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={{headerShown: false}}
      tabBar={props => <BottomTab {...props} />}>
      <Tab.Screen component={HomeStack} name={'Home'} />
      <Tab.Screen component={NotificationsStack} name={'NotificationsStack'} />
      <Tab.Screen component={ReferralsStack} name={'Referrals'} />
      <Tab.Screen
        component={SettingsStack}
        name={'Settings'}
      />
    </Tab.Navigator>
  );
};

export default MainFlow;
