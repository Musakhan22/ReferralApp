import {GoogleSignin} from '@react-native-google-signin/google-signin';
import React, {useEffect, useState} from 'react';
import {
  Image,
  Linking,
  Platform,
  SafeAreaView,
  ScrollView,
  Text,
  View,
} from 'react-native';
import {CheckBox} from 'react-native-elements';
import {LoginManager} from 'react-native-fbsdk-next';
import {useDispatch, useSelector} from 'react-redux';
import {
  AppButton,
  AuthHeader,
  CountryPickerInput,
  IconButton,
  Input,
  Loader,
} from '../../../../components';
import {
  getCurrentUserDetails,
  signupRepRequest,
  socialLoginRequest,
} from '../../../../redux/actions';
import {appIcons, appImages} from '../../../../shared/exporter';
import {
  AppleLogin,
  FbSocialLogin,
  GoogleLogin,
} from '../../../../shared/utilities/socialLogin';
import {repSignupValidation} from '../../../../shared/utilities/validations';
import styles from './styles';

const RSignUp = ({navigation}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [code, setCode] = useState('1');
  const [password, setPassword] = useState('');
  const [checked, setChecked] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loader, setLoader] = useState(false);

  const {userType} = useSelector(state => state.userType);

  const dispatch = useDispatch();

  useEffect(() => {
    LoginManager.logOut();
    GoogleSignin.signOut();
  }, []);

  const createRepAccount = () => {
    const isValid = repSignupValidation(
      name,
      email,
      phoneNumber,
      password,
      checked,
      code,
    );

    const clearAll = () => {
      setName('');
      setEmail('');
      setPhoneNumber('');
      setPassword('');
      setCode('1');
      setChecked(false);
    };

    if (isValid?.success) {
      setLoading(true);

      const data = new FormData();
      data.append('user[name]', name);
      data.append('user[email]', email.toLowerCase());
      data.append(
        'user[phone_number]',
        '+' + code + phoneNumber?.replace(/[^a-zA-Z0-9]/g, ''),
      );
      data.append('user[password]', password);

      const cbSuccess = res => {
        setLoading(false);

        if (res?.message === 'Signed up successfully.') {
          clearAll();
          navigation.navigate('IndustrySelection');
        } else {
          if (typeof res === 'object') {
            alert(res?.error ?? res?.message);
          } else if (res?.message?.length === 2) {
            alert(
              res?.message[0] + '.' + res?.message[1] ?? res?.message ?? '',
            );
          }
        }
      };

      const cbFailure = mes => {
        setLoading(false);
        if (mes?.response?.status === 422) {
          alert('Invalid Phone Number');
        } else if (mes?.response?.status === 500) {
          alert('Unable to process your request. Please try again!');
        } else {
          alert(mes?.message);
        }
      };

      dispatch(signupRepRequest(data, cbSuccess, cbFailure));
    } else {
      alert(isValid?.message);
    }
  };

  const handleFbLogin = async () => {
    setLoader(true);
    let result = await FbSocialLogin();

    if (result) {
      handleSocialLogin(result?.accessToken, 'facebook');
    } else {
      setLoader(false);
    }
  };

  const handleAppleLogin = async () => {
    setLoader(true);

    let result = await AppleLogin();

    if (result) {
      handleSocialLogin(result?.identityToken, 'apple');
    } else {
      setLoader(false);
    }
  };

  const handleGoogleLogin = async () => {
    setLoader(true);
    let result = await GoogleLogin();

    if (result) {
      handleSocialLogin(result?.data?.idToken, 'google');
    } else {
      setLoader(false);
    }
  };

  const handleSocialLogin = (token, type) => {
    const data = new FormData();
    data.append('token', token);
    data.append('provider', type);
    if (userType === 'Company') {
      data.append('type', 'company');
    } else {
      data.append('type', 'user');
    }
    // data.append('fcm_token', FcmToken);

    const cbSuccess = res => {
      const useAccessToken = res?.token;
      setTimeout(() => {
        if (res?.resource?.phone_number === null) {
          navigation.navigate('VerifySocialAccount');
        } else if (res?.resource?.verified === false) {
          navigation.navigate('VerifySocialAccount');
        } else if (res?.resource?.industry === null) {
          navigation.navigate('SocialIndustrySelection');
        } else if (
          res?.resource?.phone_number !== null &&
          res?.resource?.verified !== false &&
          res?.resource?.industry !== null
        ) {
          if (userType === 'Company' && res?.subscription_ended) {
            navigation.navigate('Subscription');
          } else {
            getDetails(useAccessToken);
          }
        }
        setLoader(false);
      }, 2000);
    };

    const cbFailure = mes => {
      alert('Failed to Login using your social account. Please Try Again ...');
    };

    dispatch(socialLoginRequest(data, cbSuccess, cbFailure));
  };

  const getDetails = userToken => {
    const cbSuccess = res => {
      navigation.replace('App');
    };

    const cbFailure = mes => {};

    dispatch(getCurrentUserDetails(userToken, cbSuccess, cbFailure));
  };

  return (
    <SafeAreaView style={styles.container}>
      <AuthHeader
        title={'Sign Up'}
        withRightIcon
        containerStyle={styles.headerStyle}
        onPressClose={() => navigation.goBack()}
      />
      <ScrollView
        contentContainerStyle={styles.scrollViewStyle}
        style={styles.scrollStyle}
        horizontal={false}>
        <Input
          value={name}
          onChangeText={txt => setName(txt)}
          label={'Full Name'}
          placeholder={'Enter Your Name'}
          labelStyle={styles.labelStyle}
          inputContainerStyle={styles.inputContainerStyle}
          leftIcon={
            <Image source={appIcons.userIcon} style={styles.iconStyle} />
          }
        />

        <Input
          value={email}
          onChangeText={setEmail}
          label={'Email Address'}
          placeholder={'Enter Your Email'}
          labelStyle={styles.labelStyle}
          inputContainerStyle={styles.inputContainerStyle}
          keyboardType={'email-address'}
          leftIcon={
            <Image source={appIcons.emailIcon} style={styles.iconStyle} />
          }
        />

        <View style={styles.countryPickerView}>
          <CountryPickerInput
            value={phoneNumber}
            onChangeText={txt => setPhoneNumber(txt)}
            countryKey={code => setCode(code)}
            label={'Phone Number'}
            placeholder={'Enter Your Phone Number'}
            labelStyle={styles.countryLabelStyle}
            keyboardType={'number-pad'}
            mainContainerStyle={styles.countryPickerStyle}
            inputStyle={styles.inputStyle}
          />
        </View>

        <Input
          value={password}
          onChangeText={txt => setPassword(txt)}
          label={'Password'}
          labelStyle={styles.labelStyle}
          placeholder={'Enter your password'}
          inputContainerStyle={styles.inputContainerStyle}
          secureTextEntry
          leftIcon={
            <Image source={appIcons.passwordIcon} style={styles.iconStyle} />
          }
        />
        <View style={styles.agreementBox}>
          <CheckBox
            checked={checked}
            checkedIcon={
              <Image source={appIcons.checkIcon} style={styles.iconStyle} />
            }
            uncheckedIcon={
              <Image source={appIcons.uncheckIcon} style={styles.iconStyle} />
            }
            containerStyle={styles.checkBoxStyle}
            onPress={() => setChecked(!checked)}
            style={styles.checkBoxStyle}
          />
          <Text style={styles.agreementTxt}>
            I agree with{' '}
            <Text
              onPress={() =>
                Linking.openURL(
                  'https://pages.flycricket.io/the-referral-pro-ll/terms.html',
                )
              }
              style={styles.agreementTxtBold}>
              Terms
            </Text>{' '}
            and
            <Text
              onPress={() =>
                Linking.openURL(
                  'https://pages.flycricket.io/the-referral-pro-ll/privacy.html',
                )
              }
              style={styles.agreementTxtBold}>
              {' '}
              Privacy
            </Text>
          </Text>
        </View>

        <AppButton
          title={'Sign Up'}
          buttonStyle={styles.btnStyle}
          titleStyle={styles.appBtnTitle}
          onPress={createRepAccount}
          disabled={loading}
          loading={loading}
        />

        <View style={styles.txtContainer}>
          <Text style={styles.txtStyle}>Already have an account?</Text>
          <Text
            style={styles.coloredTxtStyle}
            onPress={() => navigation.navigate('Login')}>
            Log in
          </Text>
        </View>

        <View style={styles.socialIconView}>
          <IconButton
            icon={appIcons.googleIcon}
            iconStyle={{tintColor: 'white'}}
            buttonStyle={styles.socialIconStyle}
            onPress={() => handleGoogleLogin()}
          />
          {Platform.OS === 'ios' && (
            <IconButton
              icon={appIcons.appleIcon}
              buttonStyle={styles.socialIconStyle}
              onPress={() => handleAppleLogin()}
            />
          )}
          <IconButton
            icon={appIcons.facebookIcon}
            buttonStyle={styles.socialIconStyle}
            onPress={() => handleFbLogin()}
          />
        </View>
      </ScrollView>
      <Image source={appImages.appName} style={styles.appName} />
      <Loader loading={loader} />
    </SafeAreaView>
  );
};

export default RSignUp;
