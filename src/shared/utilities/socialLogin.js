import {
  LoginManager,
  AccessToken,
  AuthenticationToken,
} from 'react-native-fbsdk-next';

import {
  GoogleSignin,
  GoogleSigninButton,
  statusCodes,
} from '@react-native-google-signin/google-signin';
import appleAuth from '@invertase/react-native-apple-authentication';
import {useEffect} from 'react';
import {Alert, Platform} from 'react-native';

export const FbSocialLogin = async () => {
  try {
    if (Platform.OS === 'android') {
      LoginManager.setLoginBehavior('web_only');
    }

    const result = await LoginManager.logInWithPermissions([
      'public_profile',
      'email',
    ]);

    const token = await AccessToken.getCurrentAccessToken();

    return token;
  } catch (error) {}
};

GoogleSignin.configure({
  webClientId:
    '556152839270-mhvfrgfkobff6ti0irkaro4pquneqtbi.apps.googleusercontent.com',
  offlineAccess: true,
  forceCodeForRefreshToken: true,
  iosClientId:
    '556152839270-lkh6061ur658m0mvncuugpp4rk1sr95u.apps.googleusercontent.com',
  profileImageSize: 120,
});
export const GoogleLogin = async () => {
  try {
    await GoogleSignin.hasPlayServices();
    const token = await GoogleSignin.signIn();
    return token;
  } catch (error) {
    Alert.alert('Google Login Error', JSON.stringify(error?.message));
  }
};

export const AppleLogin = async () => {
  try {
    if (Platform.OS === 'ios') {
      const appleToken = await appleAuth?.performRequest({
        requestedOperation: appleAuth.Operation.LOGIN,
        requestedScopes: [appleAuth.Scope.EMAIL, appleAuth.Scope.FULL_NAME],
      });
      return appleToken;
    }
  } catch (error) {}
};
