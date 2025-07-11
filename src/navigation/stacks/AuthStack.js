import * as React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import ApplePay from '../../screens/Auth/Company/ApplePay';
import CardDetails from '../../screens/Auth/Company/CardDetails';
import ConfirmPayment from '../../screens/Auth/Company/ConfirmPayment';
import GooglePay from '../../screens/Auth/Company/GooglePay';
import SetupAccount from '../../screens/Auth/Company/SetupAccount';
import CSignUp from '../../screens/Auth/Company/SignUp/CSignUp';
import Subscription from '../../screens/Auth/Company/Subscription';
import ContinueAs from '../../screens/Auth/ContinueAs';
import ForgotPassword from '../../screens/Auth/ForgotPassword';
import Login from '../../screens/Auth/Login';
import IndustrySelection from '../../screens/Auth/Rep/IndustrySelection';
import RSignUp from '../../screens/Auth/Rep/SignUp/RSignUp';
import ResetPassword from '../../screens/Auth/ResetPassword';
import SignUpAs from '../../screens/Auth/SignUpAs';
import SocialIndustrySelection from '../../screens/Auth/SocialAccountVerification/SocialIndustrySelection';
import VerifySocialAccount from '../../screens/Auth/SocialAccountVerification/VerifySocialAccount';
import VerifySocialOtp from '../../screens/Auth/SocialAccountVerification/VerifySocialOtp';
import VerifyAccount from '../../screens/Auth/VerifyAccount';
import VerifyPassword from '../../screens/Auth/VerifyPassword';

const Stack = createNativeStackNavigator();

function AuthStack(props) {
  return (
    <Stack.Navigator
      initialRouteName="ContinueAs"
      screenOptions={{headerShown: false}}>
      <Stack.Screen name="ContinueAs" component={ContinueAs} />
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="SignUpAs" component={SignUpAs} />
      <Stack.Screen name="RSignUp" component={RSignUp} />
      <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
      <Stack.Screen name="VerifyAccount" component={VerifyAccount} />
      <Stack.Screen name="VerifyPassword" component={VerifyPassword} />
      <Stack.Screen name="ResetPassword" component={ResetPassword} />
      <Stack.Screen name="IndustrySelection" component={IndustrySelection} />
      <Stack.Screen name="CSignUp" component={CSignUp} />
      <Stack.Screen name="SetupAccount" component={SetupAccount} />
      <Stack.Screen name="Subscription" component={Subscription} />
      <Stack.Screen name="CardDetails" component={CardDetails} />
      <Stack.Screen name="ApplePay" component={ApplePay} />
      <Stack.Screen name="GooglePay" component={GooglePay} />
      <Stack.Screen name="ConfirmPayment" component={ConfirmPayment} />
      <Stack.Screen
        name="VerifySocialAccount"
        component={VerifySocialAccount}
      />
      <Stack.Screen name="VerifySocialOtp" component={VerifySocialOtp} />
      <Stack.Screen
        name="SocialIndustrySelection"
        component={SocialIndustrySelection}
      />
    </Stack.Navigator>
  );
}

export default AuthStack;
