import {useFocusEffect} from '@react-navigation/native';
import React, {useCallback, useEffect, useState} from 'react';
import {
  Alert,
  FlatList,
  Image,
  Linking,
  SafeAreaView,
  Text,
  View,
} from 'react-native';
// import VersionCheck from 'react-native-version-check';
import {useDispatch, useSelector} from 'react-redux';
import {
  AppHeader,
  HomeCard,
  MyPartnerCard,
  PartnersPlaceholder,
  TagsCard,
} from '../../../../components';
import {
  getPartnersRequest,
  sendFcmTokenRequest,
} from '../../../../redux/actions';
import {
  SELECTED_PARTNER,
  SELECTED_PROFESSIONAL,
} from '../../../../redux/actions/types';
import {
  appIcons,
  fcmService,
  localNotificationService,
} from '../../../../shared/exporter';
import {App_Name} from '../../../../shared/utilities/constant';
import AsyncStorage from '@react-native-async-storage/async-storage';
import styles from './styles';
// import RNIap, {
//   purchaseErrorListener,
//   purchaseUpdatedListener,
//   type ProductPurchase,
//   type PurchaseError,
// } from 'react-native-iap';

const Home = ({navigation}) => {
  // let purchaseUpdateSubscription;
  // let purchaseErrorSubscription;
  let FcmToken;

  const {partners} = useSelector(state => state.refer);
  const {token} = useSelector(state => state.auth);
  const {userType} = useSelector(state => state.userType);
  const dispatch = useDispatch();

  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);

  useFocusEffect(
    useCallback(() => {
      getPartnersList();
      setupNotifications();
    }, [navigation]),
  );

  useEffect(() => {
    getToken();
    setupNotifications();
    // autoUpdate();
  }, [navigation]);

  // const autoUpdate = () => {
  //   VersionCheck.needUpdate().then(async res => {
  //     if (res.isNeeded) {
  //       Alert.alert(
  //         'App Update',
  //         'Newer App version is available. Do you want to update version?',
  //         [
  //           {
  //             text: 'Ok',
  //             onPress: () => {
  //               try {
  //                 Linking.openURL(res.storeUrl);
  //               } catch (error) {}
  //             },
  //           },
  //           {
  //             text: 'Cancel',
  //             onPress: () => {},
  //           },
  //         ],
  //       );
  //     }
  //   });
  // };

  const getToken = async () => {
    FcmToken = await AsyncStorage.getItem('fcmToken');
    if (FcmToken) {
      sendFcmToken();
    }
  };

  const sendFcmToken = () => {
    try {
      const data = new FormData();
      data.append('token', FcmToken);

      const cbSuccess = res => {
        setTimeout(() => {
          setLoading(false);
        }, 1000);
      };

      const cbFailure = res => {
        setTimeout(() => {
          setLoading(false);
        }, 1000);
      };

      dispatch(
        sendFcmTokenRequest(data, token, userType, cbSuccess, cbFailure),
      );
    } catch (e) {
      setLoading(false);
    }
  };

  const getPartnersList = () => {
    setLoading(true);
    const cbSuccess = res => {
      setTimeout(() => {
        setLoading(false);
      }, 1000);
    };

    const cbFailure = mes => {
      setTimeout(() => {
        setLoading(false);
      }, 1000);
    };

    dispatch(getPartnersRequest(token, userType, cbSuccess, cbFailure));
  };

  const setupNotifications = () => {
    fcmService.registerAppWithFCM();
    fcmService.register(onRegister, onNotification, onOpenNotification);
    localNotificationService.configure(onOpenNotification);
  };

  const onRegister = () => {};

  const onNotification = async (notifyRes, remoteMessage) => {
    try {
      let notify = {
        ...remoteMessage.data,
        ...remoteMessage.notification,
      };

      const options = {
        soundName: 'default',
        playSound: true,
      };

      localNotificationService.showNotification(
        '0',
        notify.title,
        notify.body,
        notify,
        options,
      );
    } catch (err) {}
  };

  const onOpenNotification = async (notify, remoteMessage) => {
    try {
      navigation.navigate('NotificationsStack', {screen: 'Notifications'});
    } catch (err) {}
  };

  return (
    <SafeAreaView style={styles.mainContaianer}>
      <AppHeader
        rightIcon={appIcons.menuIcon}
        containerStyle={styles.contentContainerStyle}
        onPressMenu={() => navigation.openDrawer()}
        isAppName
      />
      <HomeCard
        withOverlap={true}
        onPress={() => navigation.navigate('SelectProfession')}
      />
      <View style={styles.innerCardView}>
        <HomeCard
          title={'My Overview'}
          icon={appIcons.pieIcon}
          onPress={() => navigation.navigate('Referrals', {isScreen: true})}
        />
        <HomeCard
          title={'Refer a Friend\nTo Referral Pro'}
          icon={appIcons.shareIcon}
          onPress={() => navigation.navigate('InviteFriend')}
        />
      </View>
      <View style={styles.partnerView}>
        <Text style={styles.partnerText}>My Partners</Text>
        <TagsCard
          title={'More'}
          containerStyle={styles.tagContainer}
          textStyle={styles.tagTxt}
          onPress={() => navigation.navigate('MyPartners')}
        />
      </View>

      {loading ? (
        <PartnersPlaceholder array={[1, 2, 3, 4]} />
      ) : (
        <FlatList
          data={partners?.slice(0, 4)}
          showsVerticalScrollIndicator={false}
          key={(item, index) => item + index.toString()}
          contentContainerStyle={{
            flexGrow: 1,
          }}
          renderItem={({item, index}) => (
            <MyPartnerCard
              user={item}
              containerStyle={styles.partnerContainerStyle}
              onPress={() => {
                dispatch({
                  type: SELECTED_PARTNER,
                  payload: item,
                });
                dispatch({
                  type: SELECTED_PROFESSIONAL,
                  payload: item,
                });
                navigation.navigate('ProfessionalDetails');
              }}
            />
          )}
          ListEmptyComponent={
            <View style={styles.nothingView}>
              <Image
                source={appIcons.nothingFoundIcon}
                style={styles.iconStyle}
              />
              <Text style={styles.nothingText}>No Partners Yet</Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
};

export default Home;
