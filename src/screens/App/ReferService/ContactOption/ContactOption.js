import React, {useEffect} from 'react';
import {SafeAreaView} from 'react-native';
import {AppButton, AppHeader} from '../../../../components';
import {appIcons, colors} from '../../../../shared/exporter';
import styles from './styles';

const ContactOption = props => {
  let checkPartner = props?.route?.params?.isPartner;

  return (
    <SafeAreaView style={styles.container}>
      <AppHeader
        title={'Refer A Service'}
        leftIcon
        titleIcon={appIcons.shareWithPerson}
        onPressBack={() => props.navigation.goBack()}
        contentContainerStyle={styles.contentContainerStyle}
        titleStyle={styles.appHeaderTitle}
        containerStyle={styles.headerContainerStyle}
      />
      <AppButton
        title={'Select from Contacts'}
        titleStyle={styles.coloredTxt}
        buttonStyle={styles.whiteBtn}
        backgroundColor={colors.white}
        onPress={() => {
          checkPartner
            ? props.navigation.navigate('ReferPartner', {isPartner: true})
            : props.navigation.navigate('Contacts');
        }}
      />
      <AppButton
        title={'Manually Send a Referral'}
        titleStyle={styles.txtStyle}
        buttonStyle={styles.btnStyle}
        onPress={() => {
          checkPartner
            ? props.navigation.navigate('AddContact', {isPartner: true})
            : props.navigation.navigate('AddContact', {isPartner: false});
        }}
      />
    </SafeAreaView>
  );
};

export default ContactOption;
