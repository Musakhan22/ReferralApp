import React, {useEffect, useState} from 'react';
import {
  Image,
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {
  AppButton,
  AppHeader,
  AuthHeader,
  HomeCard,
  IconButton,
  Input,
  MyPartnerCard,
  MyTeamCard,
} from '../../../components';
import {resetPasswordRequest} from '../../../redux/actions';
import {appIcons, appImages, HP} from '../../../shared/exporter';
import {App_Name} from '../../../shared/utilities/constant';
import {resetPasswordValidation} from '../../../shared/utilities/validations';
import styles from './styles';

const ResetPassword = ({navigation}) => {
  const [password, setPassword] = useState(null);
  const [cpassword, setCPassword] = useState(null);
  const [loading, setLoading] = useState(false);

  const {userType} = useSelector(state => state.userType);
  const {forgotPassNum} = useSelector(state => state.auth);
  const dispatch = useDispatch();

  const changePassword = () => {
    const isValid = resetPasswordValidation(password, cpassword);

    if (isValid?.success) {
      setLoading(true);

      const data = new FormData();
      data.append('password', password);
      data.append('password_confirmation', cpassword);
      data.append('phone_number', forgotPassNum);

      const cbSuccess = res => {
        setTimeout(() => {
          setLoading(false);
          setPassword(null);
          setCPassword(null);
          navigation.navigate('Login');
        }, 2000);
      };

      const cbFailure = mes => {
        setLoading(false);
        alert('Failed to reset password. Please try again ...');
      };

      dispatch(resetPasswordRequest(data, userType, cbSuccess, cbFailure));
    } else {
      alert(isValid?.message);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <AuthHeader
        title={'Setup Password'}
        withRightIcon
        containerStyle={styles.headerStyle}
        onPressClose={() => navigation.goBack()}
      />
      <ScrollView
        contentContainerStyle={styles.scrollViewStyle}
        style={styles.scrollStyle}
        horizontal={false}>
        <Text style={styles.description}>
          Enter your new password and confirm password
        </Text>
        <Input
          value={password}
          onChangeText={txt => setPassword(txt)}
          label={'Password'}
          labelStyle={styles.labelStyle}
          placeholder={'Create your password'}
          inputContainerStyle={styles.inputContainerStyle}
          secureTextEntry
          leftIcon={
            <Image source={appIcons.passwordIcon} style={styles.iconStyle} />
          }
          editable={!loading}
        />

        <Input
          value={cpassword}
          onChangeText={txt => setCPassword(txt)}
          label={'Confirm Password'}
          labelStyle={styles.labelStyle}
          placeholder={'Confirm your password'}
          inputContainerStyle={styles.inputContainerStyle}
          secureTextEntry
          leftIcon={
            <Image source={appIcons.passwordIcon} style={styles.iconStyle} />
          }
          editable={!loading}
        />

        <AppButton
          title={'Done'}
          buttonStyle={styles.btnStyle}
          titleStyle={styles.appBtnTitle}
          onPress={() => changePassword()}
          loading={loading}
          disabled={loading}
        />
      </ScrollView>
      <Image source={appImages.appName} style={styles.appName} />
    </SafeAreaView>
  );
};

export default ResetPassword;
