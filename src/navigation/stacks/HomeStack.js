import * as React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {useSelector} from 'react-redux';
import Home from '../../screens/App/Rep/Home';
import CHome from '../../screens/App/Company/Home';
import TeamMemDetails from '../../screens/App/Company/TeamMemDetails';
import Contacts from '../../screens/App/Contacts';
import InviteFriend from '../../screens/App/InviteFriend';
import InviteUser from '../../screens/App/InviteUser';
import ReferPartner from '../../screens/App/ReferPartner/ReferPartner';
import Referrals from '../../screens/App/Referrals';
import AssignReferral from '../../screens/App/Referrals/AssignReferral';
import SearchReferral from '../../screens/App/Referrals/SearchReferral';
import AddContact from '../../screens/App/ReferService/AddContact';
import ConfirmReferral from '../../screens/App/ReferService/ConfirmReferral';
import ContactOption from '../../screens/App/ReferService/ContactOption';
import ProfessionalDetails from '../../screens/App/ReferService/ProfessionalDetails';
import SelectProfession from '../../screens/App/ReferService/SelectProfession';
import SelectProfessional from '../../screens/App/ReferService/SelectProfessional';
import MyPartners from '../../screens/App/Rep/Settings/MyPartners';

const Stack = createNativeStackNavigator();

function HomeStack(props) {
  const {userType} = useSelector(state => state.userType);
  return (
    <Stack.Navigator
      initialRouteName={'Home'}
      screenOptions={{headerShown: false}}>
      <Stack.Screen
        name="Home"
        component={userType === 'Company' ? CHome : Home}
      />
      <Stack.Screen name="MyPartners" component={MyPartners} />
      <Stack.Screen name="SelectProfession" component={SelectProfession} />
      <Stack.Screen name="SelectProfessional" component={SelectProfessional} />
      <Stack.Screen name="ConfirmReferral" component={ConfirmReferral} />
      <Stack.Screen name="ReferPartner" component={ReferPartner} />
      <Stack.Screen
        name="ProfessionalDetails"
        component={ProfessionalDetails}
      />
      <Stack.Screen name="Contacts" component={Contacts} />
      <Stack.Screen name="Referrals" component={Referrals} />
      <Stack.Screen name="TeamMemDetails" component={TeamMemDetails} />
      <Stack.Screen name="ContactOption" component={ContactOption} />
      <Stack.Screen name="AddContact" component={AddContact} />
      <Stack.Screen name="InviteUser" component={InviteUser} />
      <Stack.Screen name="InviteFriend" component={InviteFriend} />
      <Stack.Screen name="AssignReferral" component={AssignReferral} />
      <Stack.Screen name="SearchReferral" component={SearchReferral} />
    </Stack.Navigator>
  );
}

export default HomeStack;
