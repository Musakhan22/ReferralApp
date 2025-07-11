import React, {Component, useEffect, useState} from 'react';
import {View, Text, StyleSheet, FlatList, SafeAreaView} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {
  AppHeader,
  Loader,
  MyPartnerCard,
  NothingToDisplay,
  NotificationCard,
} from '../../../../../components';
import {getAllNotificationsRequest} from '../../../../../redux/actions';
import {appIcons} from '../../../../../shared/exporter';
import {notification} from '../../../../../shared/utilities/constant';
import styles from './styles';

const MyNotifications = ({navigation}) => {
  const [loading, setLoading] = useState(false);

  const {userType} = useSelector(state => state.userType);
  const {notifications} = useSelector(state => state.notification);
  const {token} = useSelector(state => state.auth);
  const dispatch = useDispatch();

  useEffect(() => {
    getNotifications();
  }, []);

  const getNotifications = () => {
    try {
      setLoading(true);

      const cbSuccess = res => {
        setTimeout(() => {
          setLoading(false);
        }, 1500);
      };

      const cbFailure = mes => {
        setTimeout(() => {
          setLoading(false);
        }, 1500);
      };

      dispatch(
        getAllNotificationsRequest(token, userType, cbSuccess, cbFailure),
      );
    } catch (error) {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <AppHeader
        title={'Notification'}
        titleIcon={appIcons.bellIcon}
        leftIcon
        contentContainerStyle={styles.headerContentContainer}
        titleIconStyle={styles.headerTitleIcon}
        titleStyle={styles.headerTitle}
        onPressBack={() => navigation.goBack()}
      />

      <FlatList
        data={notifications}
        style={styles.flatlistStyle}
        contentContainerStyle={styles.containerStyle}
        showsVerticalScrollIndicator={false}
        key={(item, index) => item + index.toString()}
        renderItem={({item, index}) => <NotificationCard item={item} />}
        ListEmptyComponent={
          <NothingToDisplay tagLine={'No Notifications Found'} />
        }
      />
      <Loader loading={loading} />
    </SafeAreaView>
  );
};

export default MyNotifications;
