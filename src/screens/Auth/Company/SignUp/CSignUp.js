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
  getCurrentCompanyDetails,
  signupCompanyRequest,
  socialLoginRequest,
} from '../../../../redux/actions';
import {COMPANY_SIGNUP_INF0} from '../../../../redux/actions/types';
import {appIcons, appImages} from '../../../../shared/exporter';
import {
  AppleLogin,
  FbSocialLogin,
  GoogleLogin,
} from '../../../../shared/utilities/socialLogin';
import {CSignupValidation_Phase1} from '../../../../shared/utilities/validations';
import styles from './styles';

const CSignUp = ({navigation}) => {
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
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

  const createCompany = () => {
    const isValid = CSignupValidation_Phase1({
      email,
      phone,
      password,
      checked,
      code,
    });

    if (isValid?.success) {
      setLoading(true);
      // const data = {
      //   phone: '+' + code + phone?.replace(/[^a-zA-Z0-9]/g, ''),
      //   email: email,
      //   password: password,
      // };

      const data = new FormData();

      data.append('company[email]', email.toLowerCase());
      data.append('company[password]', password);
      data.append(
        'company[phone_number]',
        '+' + code + phone?.replace(/[^a-zA-Z0-9]/g, ''),
      );

      const cbSuccess = res => {
        setLoading(false);
        if (res?.message === 'Signed up successfully.') {
          dispatch({type: COMPANY_SIGNUP_INF0, payload: res});
          navigation.navigate('SetupAccount');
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

      dispatch(signupCompanyRequest(data, cbSuccess, cbFailure));
    } else {
      alert(isValid?.message);
    }
  };

  useEffect(() => {
    LoginManager.logOut();
  }, []);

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
      setLoader(false);
      alert('Failed to Login using your social account. Please Try Again ...');
    };

    dispatch(socialLoginRequest(data, cbSuccess, cbFailure));
  };

  const getDetails = userToken => {
    const cbSuccess = res => {
      navigation.replace('App');
    };

    const cbFailure = mes => {};

    dispatch(getCurrentCompanyDetails(userToken, cbSuccess, cbFailure));
  };

  return (
    <SafeAreaView style={styles.container}>
      <AuthHeader
        title={'Sign Up'}
        withRightIcon
        containerStyle={styles.headerStyle}
        onPressClose={() => {
          navigation.goBack();
          dispatch({type: COMPANY_SIGNUP_INF0, payload: null});
        }}
      />
      <ScrollView
        contentContainerStyle={styles.scrollViewStyle}
        style={styles.scrollStyle}
        horizontal={false}>
        <Input
          value={email}
          onChangeText={setEmail}
          label={'Email Address'}
          placeholder={'Enter Your Email'}
          labelStyle={styles.labelStyle}
          keyboardType={'email-address'}
          inputContainerStyle={styles.inputContainerStyle}
          leftIcon={
            <Image source={appIcons.emailIcon} style={styles.iconStyle} />
          }
        />

        <View style={styles.countryPickerView}>
          <CountryPickerInput
            value={phone}
            onChangeText={txt => setPhone(txt)}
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
          onPress={() => createCompany()}
          loading={loading}
          disabled={loading}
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

export default CSignUp;
