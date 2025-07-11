import * as React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {useSelector} from 'react-redux';
import Referrals from '../../screens/App/Referrals';
import AssignReferral from '../../screens/App/Referrals/AssignReferral';
import SearchReferral from '../../screens/App/Referrals/SearchReferral';

const Stack = createNativeStackNavigator();

function CReferralsStack(props) {
  const {userType} = useSelector(state => state.userType);
  return (
    <Stack.Navigator
      initialRouteName="Referrals"
      screenOptions={{headerShown: false}}>
      <Stack.Screen name="Referrals" component={Referrals} />
      <Stack.Screen name="AssignReferral" component={AssignReferral} />
      <Stack.Screen name="SearchReferral" component={SearchReferral} />
    </Stack.Navigator>
  );
}

export default CReferralsStack;
