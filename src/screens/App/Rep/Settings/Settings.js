import {useFocusEffect} from '@react-navigation/native';
import React, {useCallback, useEffect, useState} from 'react';
import {Image, SafeAreaView, Text, View} from 'react-native';
import {Divider} from 'react-native-elements';
import {useDispatch, useSelector} from 'react-redux';
import {
  AppHeader,
  Input,
  RepSettingsPlaceholder,
  SettingsCard,
} from '../../../../components';
import {getCurrentUserDetails} from '../../../../redux/actions';
import {appIcons, appImages, HP} from '../../../../shared/exporter';
import {App_Name, default_img} from '../../../../shared/utilities/constant';
import styles from './styles';

const Settings = ({navigation}) => {
  const [loading, setLoading] = useState(false);

  const {userInfo, profile_image, token} = useSelector(state => state.auth);
  const dispatch = useDispatch();

  useFocusEffect(
    useCallback(() => {
      getUserDetails();
    }, [navigation]),
  );

  // useEffect(() => {
  //   getUserDetails();
  // }, [navigation]);

  const getUserDetails = () => {
    setLoading(true);
    const cbSuccess = res => {
      setTimeout(() => {
        setLoading(false);
      }, 2000);
    };

    const cbFailure = mes => {
      setTimeout(() => {
        setLoading(false);
      }, 2000);
    };

    dispatch(getCurrentUserDetails(token, cbSuccess, cbFailure));
  };

  return (
    <SafeAreaView style={styles.mainContaianer}>
      <AppHeader
        title={'Settings'}
        rightIcon={appIcons.menuIcon}
        containerStyle={styles.contentContainerStyle}
        onPressMenu={() => navigation.openDrawer()}
      />
      {loading ? (
        <RepSettingsPlaceholder />
      ) : (
        <View style={styles.subContainer}>
          <Image
            source={{
              uri: !!profile_image ? profile_image : default_img,
            }}
            style={styles.imageStyle}
          />
          <View style={styles.userInfoView}>
            <Text style={styles.titleStyle}>Name</Text>
            <Text style={styles.subTitleStyle}>{userInfo?.name || 'User'}</Text>
            <Divider width={1} style={styles.dividerStyle} />
            <Text style={[styles.titleStyle, {paddingTop: HP('1')}]}>
              Industry
            </Text>
            {userInfo?.industry?.name && (
              <Text style={styles.subTitleStyle}>
                {userInfo?.industry?.name || ''}
              </Text>
            )}
            <Divider width={1} style={styles.dividerStyle} />
          </View>
        </View>
      )}

      <SettingsCard
        title={'Account Info'}
        icon={appIcons.informationIcon}
        onPress={() => navigation.navigate('Profile')}
      />
      <SettingsCard
        title={'My Partners'}
        icon={appIcons.partnerIcon}
        onPress={() => navigation.navigate('MyPartners')}
      />
      <SettingsCard
        title={'Alert/Notification'}
        icon={appIcons.bellIcon}
        onPress={() => navigation.navigate('MyNotifications')}
      />
      <SettingsCard
        title={'Edit App Invitation'}
        icon={appIcons.editInvitationIcon}
        onPress={() => navigation.navigate('Invitations')}
      />
      <Image source={appImages.appName} style={styles.appName} />
    </SafeAreaView>
  );
};

export default Settings;
