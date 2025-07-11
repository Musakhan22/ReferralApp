import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect } from 'react';
import { Image, SafeAreaView } from 'react-native';
import { useSelector } from 'react-redux';
import { appImages } from '../../../shared/exporter';
import styles from './styles';

const Splash = ({navigation}) => {
  const {isLogged, isVerified, token} = useSelector(state => state.auth);
  const {userType} = useSelector(state => state.userType);
  useEffect(() => {
    handleAppEntry();
  }, []);

  const handleAppEntry = async () => {
    const walkthrough = await AsyncStorage.getItem('isRemember');
    setTimeout(() => {
      if (walkthrough === 'true') {
        if (isLogged && isVerified && token) {
          navigation.replace('App');
        } else {
          navigation.replace('Auth');
        }
      } else {
        navigation.replace('WalkThrough');
      }
    }, 3000);
  };

  return (
    <SafeAreaView style={styles.mainContainer}>
      <Image source={appImages.appLogo} style={styles.logoStyle} />
    </SafeAreaView>
  );
};

export default Splash;
