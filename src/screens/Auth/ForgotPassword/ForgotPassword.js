import React, { useState } from 'react';
import {
  Image,
  SafeAreaView,
  ScrollView,
  Text,
  View
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import {
  AppButton,
  AuthHeader,
  CountryPickerInput
} from '../../../components';
import { forgotPasswordRequest } from '../../../redux/actions';
import { FORGOT_PASSWORD_SUCCESS } from '../../../redux/actions/types';
import { appImages } from '../../../shared/exporter';
import styles from './styles';

const ForgotPassword = props => {
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('1');
  const [loading, setLoading] = useState(false);

  let verifyAcnt = props?.route?.params?.isLogin;

  const { userType } = useSelector(state => state.userType);
  const dispatch = useDispatch();

  const verifyNumber = () => {
    if (phone && code) {
      setLoading(true);
      const data = new FormData();
      data.append('phone_number', '+' + code + phone?.replace(/[^a-zA-Z0-9]/g, ''));

      const cbSuccess = res => {
        if (res?.message !== 'User not found against given number') {
          setLoading(false);
          setPhone(null);
          dispatch({
            type: FORGOT_PASSWORD_SUCCESS,
            payload: '+' + code + phone?.replace(/[^a-zA-Z0-9]/g, ''),
          });
          verifyAcnt
            ? props.navigation.navigate('VerifyAccount', {
              isLogin: verifyAcnt,
            })
            : props.navigation.navigate('VerifyPassword');
        } else {
          setLoading(false);
          alert(res?.message);
        }
      };

      const cbFailure = mes => {
        setLoading(false);
        if (mes?.response?.status == 422) {
          alert('Invalid Phone Number');
        } else if (mes?.response?.status == 500) {
          alert('Unable to process your request. Please try again!');
        } else {
          alert(mes?.message);
        }
      };

      dispatch(forgotPasswordRequest(data, userType, cbSuccess, cbFailure));
    } else {
      if (!code) {
        alert('Please Select Country Code');
      } else {
        alert('Please Enter Phone Number');
      }
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <AuthHeader
        title={verifyAcnt ? 'Verify Account' : 'Forgot Password'}
        withRightIcon
        containerStyle={styles.headerStyle}
        onPressClose={() => props.navigation.goBack()}
      />
      <ScrollView
        contentContainerStyle={styles.scrollViewStyle}
        style={styles.scrollStyle}
        horizontal={false}>
        <Text style={styles.description}>
          Please enter your Phone Number so we can help you{' '}
          {verifyAcnt ? 'verify your account. ' : 'recover your password. '}
        </Text>

        <View>
          <CountryPickerInput
            value={phone}
            onChangeText={txt => setPhone(txt)}
            countryKey={code => setCode(code)}
            label={'Phone Number'}
            placeholder={'Enter Your Phone Number'}
            labelStyle={styles.labelStyle}
            keyboardType={'phone-pad'}
            mainContainerStyle={styles.countryPickerStyle}
          />
        </View>

        <AppButton
          title={verifyAcnt ? 'Send OTP' : 'Forget Password'}
          buttonStyle={styles.btnStyle}
          titleStyle={styles.appBtnTitle}
          onPress={() => verifyNumber()}
          loading={loading}
          disabled={loading}
        />
      </ScrollView>
      <Image source={appImages.appName} style={styles.appName} />
    </SafeAreaView>
  );
};

export default ForgotPassword;
