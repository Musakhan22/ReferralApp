import 'react-native-gesture-handler';
import React, {useEffect, useState} from 'react';
import {StatusBar, Platform, LogBox, View, Text} from 'react-native';
import MainNavigation from './navigation';
import {Provider, useDispatch} from 'react-redux';
import {PersistGate} from 'redux-persist/lib/integration/react';
import store, {persistor} from './redux/store';
import {
  checkConnected,
  initialConfig,
  OnlineStatusProvider,
} from './shared/exporter';
import {withIAPContext} from 'react-native-iap';
import NotificationsHandler from './shared/utilities/NotificationController';
import firebase from '@react-native-firebase/app';
import messaging from '@react-native-firebase/messaging';
import {FCM_TOKEN_REQUEST} from './redux/actions/types';
import AsyncStorage from '@react-native-async-storage/async-storage';

console.disableYellowBox = true;

const App = ({params}) => {
  const [fcmToken, setFcmToken] = useState('');
  useEffect(() => {
    // do stuff while splash screen is shown
    // After having done stuff (such as async tasks) hide the splash screen
    initialConfig();
  }, []);
  // LogBox.ignoreLogs([
  //   "[react-native-gesture-handler] Seems like you're using an old API with gesture components, check out new Gestures system!",
  // ]);

  useEffect(() => {
    getToken();
  }, []);

  const getToken = () => {
    messaging()
      .getToken(firebase.app().options.messagingSenderId)
      .then(x => {
        if (x) {
          setFcmToken(x);
          AsyncStorage.setItem('fcmToken', x);
        }
      })
      .catch(e => {});
  };

  return (
    <Provider store={store}>
      <StatusBar
        hidden={false}
        barStyle={Platform.OS === 'android' ? 'light-content' : 'dark-content'}
      />
      <PersistGate persistor={persistor}>
        <MainNavigation />
      </PersistGate>
    </Provider>
  );
};

export default withIAPContext(App);
