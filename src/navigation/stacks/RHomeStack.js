import * as React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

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

const Stack = createNativeStackNavigator();

function RHomeStack(props) {
  return (
    <Stack.Navigator
      initialRouteName="SelectProfession"
      screenOptions={{headerShown: false}}>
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

export default RHomeStack;
