import {GoogleSignin} from '@react-native-google-signin/google-signin';
import React, {useEffect, useState} from 'react';
import {
  Image,
  Platform,
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {LoginManager} from 'react-native-fbsdk-next';
import {useDispatch, useSelector} from 'react-redux';
import {
  AppButton,
  AuthHeader,
  IconButton,
  Input,
  Loader,
} from '../../../components';
import {
  getCurrentCompanyDetails,
  getCurrentUserDetails,
  loginCompanyRequest,
  loginRepRequest,
  socialLoginRequest,
} from '../../../redux/actions';
import {appIcons, appImages} from '../../../shared/exporter';
import {
  AppleLogin,
  FbSocialLogin,
  GoogleLogin,
} from '../../../shared/utilities/socialLogin';
import {loginValidation} from '../../../shared/utilities/validations';
import styles from './styles';

const Login = ({navigation}) => {
  const [email, setEmail] = useState(null);
  const [password, setPassword] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loader, setLoader] = useState(false);
  const {userType} = useSelector(state => state.userType);
  const dispatch = useDispatch(null);

  useEffect(() => {
    LoginManager.logOut();
    GoogleSignin.signOut();
  }, []);

  const loginPressed = () => {
    try {
      const isValid = loginValidation(email, password);
      if (isValid.success) {
        setLoading(true);

        if (userType === 'Company') {
          const data = new FormData();
          data.append('company[email]', email.toLowerCase());
          data.append('company[password]', password);

          const cbSuccess = resp => {
            setLoading(false);
            setEmail(null);
            setPassword(null);
            if (resp?.company?.verified && !resp?.subscription_ended) {
              navigation.replace('App');
            } else if (userType === 'Company' && resp?.subscription_ended) {
              navigation.navigate('Subscription');
            } else if (!resp?.company?.verified) {
              navigation.navigate('ForgotPassword', {isLogin: true});
            }
            // }else if (resp?.company?.verified) {
            //   navigation.replace('App');
            // } else if (!resp?.company?.verified) {
            //   navigation.navigate('ForgotPassword', {isLogin: true});
            // }
          };

          const cbFailure = mes => {
            setLoading(false);
            if (mes?.request?.status === 401) {
              alert('Invalid Credentials');
            } else if (mes?.response?.status === 500) {
              alert('Unable To process your request. Please try again!');
            } else {
              alert(mes?.message || 'Invalid Credentials');
            }
          };

          dispatch(loginCompanyRequest(data, cbSuccess, cbFailure));
        } else {
          const data = new FormData();
          data.append('user[email]', email.toLowerCase());
          data.append('user[password]', password);

          const cbSuccess = resp => {
            setLoading(false);
            setEmail(null);
            setPassword(null);
            if (resp?.user?.verified) {
              navigation.replace('App');
            } else if (resp?.message === 'User is suspended') {
              alert(resp?.message);
            } else {
              navigation.navigate('ForgotPassword', {isLogin: true});
            }
          };

          const cbFailure = mes => {
            setLoading(false);
            if (mes?.request?.status === 401) {
              alert('Invalid Credentials');
            } else if (mes?.response?.status === 500) {
              alert('Unable To process your request. Please try again!');
            } else {
              alert(mes?.message || 'Invalid Credentials');
            }
          };

          dispatch(loginRepRequest(data, cbSuccess, cbFailure));
        }
      } else {
        alert(isValid?.message);
      }
    } catch (e) {
      setLoading(false);
      alert('Invalid Credentials');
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
            //  && res?.subscription_ended
            navigation.navigate('Subscription');
          } else {
            // navigation.replace('App');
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

    if (userType === 'Company') {
      dispatch(getCurrentCompanyDetails(userToken, cbSuccess, cbFailure));
    } else {
      dispatch(getCurrentUserDetails(userToken, cbSuccess, cbFailure));
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <AuthHeader
        title={'Sign In'}
        withRightIcon
        containerStyle={styles.headerStyle}
        onPressClose={() => navigation.goBack()}
      />
      <ScrollView
        contentContainerStyle={styles.scrollViewStyle}
        style={styles.scrollStyle}
        horizontal={false}>
        <Input
          value={email}
          onChangeText={txt => setEmail(txt)}
          label={'Email Address'}
          placeholder={'Enter Your Email'}
          labelStyle={styles.labelStyle}
          inputContainerStyle={styles.inputContainerStyle}
          leftIcon={
            <Image source={appIcons.emailIcon} style={styles.iconStyle} />
          }
          keyboardType={'email-address'}
        />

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
        <TouchableOpacity
          style={styles.forgotBtnStyle}
          onPress={() => navigation.navigate('ForgotPassword')}>
          <Text style={styles.forgotTextStyle}>Forgot Password?</Text>
        </TouchableOpacity>

        <AppButton
          title={'Login'}
          buttonStyle={styles.btnStyle}
          titleStyle={styles.appBtnTitle}
          onPress={loginPressed}
          loading={loading}
          disabled={loading}
        />

        <View style={styles.txtContainer}>
          <Text style={styles.txtStyle}>Don't have an account yet?</Text>
          <Text
            style={styles.coloredTxtStyle}
            onPress={() => {
              //navigation.navigate('Subscription');
              if (userType !== null) {
                userType === 'Company'
                  ? navigation.navigate('CSignUp')
                  : navigation.navigate('RSignUp');
              }
            }}>
            Sign Up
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

export default Login;
