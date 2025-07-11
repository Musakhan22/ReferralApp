import React, {useEffect, useState} from 'react';
import PushNotification from 'react-native-push-notification';
import firebase from '@react-native-firebase/app';
import {Platform} from 'react-native';
import PushNotificationIOS from '@react-native-community/push-notification-ios';

function NotificationsHandler() {
  useEffect(() => {
    if (Platform.OS === 'ios') {
      PushNotificationIOS.configure({
        senderID: '556152839270',
        permissions: {
          alert: true,
          badge: true,
          sound: true,
        },
        popInitialNotification: true,
        requestPermissions: true,
      });
      firebase.messaging().onMessage(remoteMessage => {
        PushNotificationIOS.localNotification({
          title: remoteMessage?.notification?.title,
          message: remoteMessage?.notification?.body,
          smallIcon: remoteMessage?.notification?.android?.imageUrl,
          channelId: true,
          vibrate: true,
          soundName: 'default',
        });
      });
    } else if (Platform.OS === 'android') {
      firebase.messaging().onMessage(remoteMessage => {
        PushNotification.localNotification({
          title: remoteMessage?.notification?.title,
          message: remoteMessage?.notification?.body,
          smallIcon: remoteMessage?.notification?.android?.imageUrl,
          channelId: true,
          vibrate: true,
          soundName: 'default',
          ignoreInForeground: false,
        });
      });

      firebase
        .messaging()
        .setBackgroundMessageHandler(async remoteMessage => {});
    }
  }, []);

  const onRemoteNotification = notification => {
    const isClicked = notification.getData().userInteraction === 1;

    if (isClicked) {
      // Navigate user to another screen
    } else {
      // Do something else with push notification
    }
  };

  return null;
}

export default NotificationsHandler;
