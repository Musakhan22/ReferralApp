import React from 'react';
import {View, Text, SafeAreaView, Image} from 'react-native';
import {AppButton, AuthHeader, PaymentCard} from '../../../../components';
import {appIcons} from '../../../../shared/exporter';
import styles from './styles';

const GooglePay = ({navigation}) => {
  return (
    <SafeAreaView style={styles.container}>
      <AuthHeader
        title={'Payment'}
        withRightIcon
        containerStyle={styles.headerStyle}
        onPressClose={() => navigation.goBack()}
      />
      <View style={styles.iconView}>
        <Image source={appIcons.googleIcon} style={styles.iconStyle} />
        <Text style={styles.payTxt}>Pay</Text>
      </View>
      <PaymentCard />
      <View style={styles.bottomView}>
        <View>
          <Text style={styles.titleStyle}>Pay Referral</Text>
          <Text style={styles.titleStyle}>$53</Text>
        </View>
        <AppButton
          title={'Pay'}
          buttonStyle={styles.buttonStyle}
          onPress={() => navigation.navigate('ConfirmPayment')}
        />
      </View>
    </SafeAreaView>
  );
};

export default GooglePay;
