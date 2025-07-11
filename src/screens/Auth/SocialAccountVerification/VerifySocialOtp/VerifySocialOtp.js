import React, {useRef, useState} from 'react';
import {Image, SafeAreaView, ScrollView, Text, View} from 'react-native';
import {
  CodeField,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';
import CountDown from 'react-native-countdown-component';
import {useDispatch, useSelector} from 'react-redux';
import {AppButton, AuthHeader, Loader} from '../../../../components';
import {
  resendSocialOtpRequest,
  verifySocialOtpRequest,
} from '../../../../redux/actions/auth-actions/auth-action';
import {appImages} from '../../../../shared/exporter';
import styles from './styles';

const VerifySocialOtp = props => {
  const ref = useRef();
  const {userType} = useSelector(state => state.userType);
  const {userInfo, forgotPassNum, token} = useSelector(state => state.auth);
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(false);
  const [loader, setLoader] = useState(false);
  const [value, setValue] = useState();
  const [resendCode, setResendCode] = useState(false);
  const [codeFieldProps, getCellOnLayoutHandler] = useClearByFocusCell({
    value,
    setValue,
  });

  const verifyOtp = () => {
    if (value?.length === 4) {
      setLoading(true);

      const data = new FormData();

      data.append('phone_number', forgotPassNum);

      data.append('otp', value);

      const cbSuccess = res => {
        setValue(null);
        setLoading(false);
        if (
          res?.message === 'otp verified' ||
          res?.message === 'Phone number saved successfully'
        ) {
          props.navigation.navigate('SocialIndustrySelection');
        } else {
          alert(res?.message);
        }
      };

      const cbFailure = mes => {
        setLoading(false);
        alert('Unable to verify your account. Please try again ...');
      };

      dispatch(
        verifySocialOtpRequest(data, token, userType, cbSuccess, cbFailure),
      );
    } else {
      alert('Enter OTP to Verify Account');
    }
  };

  const resendOtp = () => {
    setResendCode(!resendCode);
    setLoader(true);
    const data = new FormData();
    data.append('phone_number', forgotPassNum);

    const cbSuccess = res => {
      setLoader(false);
    };

    const cbFailure = mes => {
      setLoader(false);
      alert('Unable to send request. Please try again ...');
    };

    dispatch(
      resendSocialOtpRequest(data, token, userType, cbSuccess, cbFailure),
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <AuthHeader
        title={'Verify Account'}
        withRightIcon
        containerStyle={styles.headerStyle}
        onPressClose={() => props.navigation.goBack()}
      />
      <ScrollView
        contentContainerStyle={styles.scrollViewStyle}
        style={styles.scrollStyle}
        horizontal={false}>
        <View style={styles.otpView}>
          <CodeField
            ref={ref}
            {...codeFieldProps}
            value={value}
            onChangeText={setValue}
            cellCount={4}
            rootStyle={styles.otpInputBox}
            keyboardType="number-pad"
            textContentType="oneTimeCode"
            renderCell={({index, symbol, isFocused}) => (
              <View
                key={index}
                style={[styles.cell, isFocused]}
                onLayout={getCellOnLayoutHandler(index)}>
                <Text style={styles.txtStyle}>{symbol}</Text>
              </View>
            )}
          />
        </View>
        {!resendCode ? (
          <Text style={styles.coloredTxtStyle} onPress={resendOtp}>
            Resend code
          </Text>
        ) : (
          <View style={styles.aiRow}>
            <Text style={[styles.resendText]}>Resend Code in </Text>
            <CountDown
              size={10}
              until={60}
              digitStyle={styles.digitalStyle}
              digitTxtStyle={styles.resendText}
              timeToShow={['M', 'S']}
              onFinish={() => {
                setResendCode(false);
              }}
              timeLabels={{m: null, s: null}}
              showSeparator
            />
          </View>
        )}
        <AppButton
          title={'Verify'}
          buttonStyle={styles.btnStyle}
          titleStyle={styles.appBtnTitle}
          loading={loading}
          disabled={loading}
          onPress={() => {
            // if (verifyUser) {
            verifyOtp();
            // props.navigation.navigate('Login');
            // } else {
            // : verifyOtp();
            // }
          }}
        />
      </ScrollView>
      <Loader loading={loader} tagline={'Please wait ...'} />
      <Image source={appImages.appName} style={styles.appName} />
    </SafeAreaView>
  );
};

export default VerifySocialOtp;
