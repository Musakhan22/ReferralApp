import React, { useEffect, useState } from 'react';
import {
  Image,
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import {
  AppButton,
  AppHeader,
  AuthHeader,
  CountryPickerInput,
  HomeCard,
  IconButton,
  Input,
  MyPartnerCard,
  MyTeamCard,
} from '../../../../components';
import { verifySocialAccountRequest } from '../../../../redux/actions/auth-actions/auth-action';
import {
  FORGOT_PASSWORD_SUCCESS,
  SIGNUP_COMPANY_FAILURE,
} from '../../../../redux/actions/types';
import { appIcons, appImages, HP } from '../../../../shared/exporter';
import { App_Name } from '../../../../shared/utilities/constant';
import styles from './styles';

const VerifySocialAccount = props => {
  const { userType } = useSelector(state => state.userType);
  const { token, userInfo } = useSelector(state => state.auth);
  const dispatch = useDispatch();

  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('1');
  const [loading, setLoading] = useState(false);

  const verifyNumber = () => {
    if (phone && code) {
      setLoading(true);
      const data = new FormData();
      data.append('phone_number', '+' + code + phone?.replace(/[^a-zA-Z0-9]/g, ''));

      const cbSuccess = res => {
        if (userType === 'Company') {
          if (
            res?.message !== 'Phone number already belongs to another company'
          ) {
            setLoading(false);
            dispatch({
              type: FORGOT_PASSWORD_SUCCESS,
              payload: '+' + code + phone?.replace(/[^a-zA-Z0-9]/g, ''),
            });
            props?.navigation.navigate('VerifySocialOtp');
          } else {
            setLoading(false);
            alert(res?.message);
          }
        } else {
          if (
            res?.message !== 'phone number is already belongs to another user'
          ) {
            setLoading(false);
            dispatch({
              type: FORGOT_PASSWORD_SUCCESS,
              payload: '+' + code + phone?.replace(/[^a-zA-Z0-9]/g, ''),
            });
            props?.navigation.navigate('VerifySocialOtp');
          } else {
            setLoading(false);
            alert(res?.message);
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

      dispatch(
        verifySocialAccountRequest(data, token, userType, cbSuccess, cbFailure),
      );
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
        title={'Verify Account'}
        withRightIcon
        containerStyle={styles.headerStyle}
        onPressClose={() => {
          dispatch({ type: SIGNUP_COMPANY_FAILURE });
          props.navigation.goBack();
        }}
      />
      <ScrollView
        contentContainerStyle={styles.scrollViewStyle}
        style={styles.scrollStyle}
        horizontal={false}>
        <Text style={styles.description}>
          Please enter your Phone Number so we can help you verify your account.
        </Text>

        <View style={styles.countryPickerView}>
          <CountryPickerInput
            value={phone}
            onChangeText={txt => setPhone(txt)}
            countryKey={code => setCode(code)}
            label={'Phone Number'}
            placeholder={'Enter Your Phone Number'}
            labelStyle={styles.countryLabelStyle}
            keyboardType={'phone-pad'}
            mainContainerStyle={styles.countryPickerStyle}
            inputStyle={styles.inputStyle}
          />
        </View>

        <AppButton
          title={'Send OTP'}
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

export default VerifySocialAccount;
