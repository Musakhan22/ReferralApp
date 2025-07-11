import * as React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { useSelector } from 'react-redux';
import CResetPassword from '../../screens/App/Company/CResetPassword';
import CProfile from '../../screens/App/Company/Settings/CProfile';
import EditCProfile from '../../screens/App/Company/Settings/EditCProfile';
import EditProfile from '../../screens/App/Rep/Settings/EditProfile';
import Invitations from '../../screens/App/Rep/Settings/Invitations';
import MyNotifications from '../../screens/App/Rep/Settings/MyNotifications';
import MyPartners from '../../screens/App/Rep/Settings/MyPartners';
import Profile from '../../screens/App/Rep/Settings/Profile';

const Stack = createNativeStackNavigator();

function RSettingsStack(props) {
  const {userType} = useSelector(state => state.userType);
  return (
    <Stack.Navigator
      initialRouteName="Profile"
      screenOptions={{headerShown: false, tabBarVisible: false}}>
      <Stack.Screen
        name="Profile"
        component={userType === 'Company' ? CProfile : Profile}
      />
      <Stack.Screen name="EditProfile" component={EditProfile} />
      <Stack.Screen name="MyPartners" component={MyPartners} />
      <Stack.Screen name="MyNotifications" component={MyNotifications} />
      <Stack.Screen name="Invitations" component={Invitations} />
      <Stack.Screen name="CResetPassword" component={CResetPassword} />
      <Stack.Screen name="EditCProfile" component={EditCProfile} />
    </Stack.Navigator>
  );
}

export default RSettingsStack;
