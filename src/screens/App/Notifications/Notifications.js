import {useIsFocused} from '@react-navigation/native';
import React, {useEffect, useState} from 'react';
import {View, Text, StyleSheet, FlatList, SafeAreaView} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {
  AppHeader,
  Loader,
  NothingToDisplay,
  NotificationCard,
} from '../../../components';
import {
  deleteNotificationsRequest,
  getAllNotificationsRequest,
} from '../../../redux/actions';
import {appIcons} from '../../../shared/exporter';
import {App_Name} from '../../../shared/utilities/constant';
import styles from './styles';

const Notifications = ({navigation}) => {
  const [loading, setLoading] = useState(false);

  const {userType} = useSelector(state => state.userType);
  const {notifications} = useSelector(state => state.notification);
  const {token} = useSelector(state => state.auth);
  const dispatch = useDispatch();
  const isFocus = useIsFocused();

  useEffect(() => {
    getNotifications();
  }, [isFocus]);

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

  const deletePressed = item => {
    try {
      setLoading(true);

      const data = new FormData();
      data.append('id', item.id);

      const cbSuccess = res => {
        setTimeout(() => {
          getNotifications();
          setLoading(false);
        }, 1500);
      };

      const cbFailure = mes => {
        setTimeout(() => {
          setLoading(false);
        }, 1500);
      };

      dispatch(
        deleteNotificationsRequest(data, token, userType, cbSuccess, cbFailure),
      );
    } catch (error) {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <AppHeader
        isAppName
        rightIcon={appIcons.menuIcon}
        contentContainerStyle={styles.headerContentContainer}
        titleStyle={styles.headerTitle}
        onPressMenu={() => {
          navigation.openDrawer();
        }}
        containerStyle={styles.contentContainerStyle}
      />
      <FlatList
        data={notifications}
        style={styles.flatlistStyle}
        showsVerticalScrollIndicator={false}
        key={(item, index) => item + index.toString()}
        renderItem={({item, index}) => (
          <NotificationCard
            item={item}
            isSwipeable
            onPressDelete={() => deletePressed(item)}
          />
        )}
        ListEmptyComponent={
          <NothingToDisplay tagLine={'No Notifications Found'} />
        }
      />
      <Loader loading={loading} tagline={'Please wait...'} />
    </SafeAreaView>
  );
};

export default Notifications;
