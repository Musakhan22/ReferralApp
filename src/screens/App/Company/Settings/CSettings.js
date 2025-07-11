import {useFocusEffect} from '@react-navigation/native';
import moment from 'moment';
import React, {useCallback, useEffect, useState} from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  Platform,
  SafeAreaView,
  ScrollView,
  Text,
  View,
} from 'react-native';
import {
  clearTransactionIOS,
  endConnection,
  finishTransaction,
  flushFailedPurchasesCachedAsPendingAndroid,
  initConnection,
  purchaseErrorListener,
  purchaseUpdatedListener,
} from 'react-native-iap';
import {useDispatch, useSelector} from 'react-redux';
import {AppHeader, SettingsCard} from '../../../../components';
import {getCurrentCompanyDetails} from '../../../../redux/actions';
import {CURRENT_SUBSCRIPTION_PACKAGE} from '../../../../redux/actions/types';
import {
  appIcons,
  colors,
  isSubscriptionActive,
} from '../../../../shared/exporter';
import {default_img, perks} from '../../../../shared/utilities/constant';
import styles from './styles';

const CSettings = ({navigation}) => {
  let purchaseUpdateSubscription;
  let purchaseErrorSubscription;

  const [loading, setLoading] = useState(false);
  const [subscriptionStatus, setSubscriptionStatus] = useState('');
  const {userType} = useSelector(state => state.userType);
  const {userInfo, profile_image, token, subscriptionPackage} = useSelector(
    state => state.auth,
  );
  const dispatch = useDispatch();

  useFocusEffect(
    useCallback(() => {
      getCompanyDetails();
    }, [navigation]),
  );

  useEffect(() => {
    checkSubscriptions();
  }, [navigation]);

  useEffect(() => {
    iapInitializer();
  }, []);

  useEffect(() => {
    componentMount();
    return () => {
      closeIapConnection();
    };
  }, []);

  useEffect(() => {}, [subscriptionPackage]);

  const checkSubscriptions = async () => {
    try {
      setLoading(true);
      const status = await isSubscriptionActive();

      if (status?.validation) {
        setSubscriptionStatus(status?.validation);
        dispatch({
          type: CURRENT_SUBSCRIPTION_PACKAGE,
          payload: status?.receipt,
        });
        setTimeout(() => {
          setLoading(false);
        }, 1500);
      } else {
        dispatch({
          type: CURRENT_SUBSCRIPTION_PACKAGE,
          payload: null,
        });
        setTimeout(() => {
          setLoading(false);
        }, 1500);
      }
      //update your subscription status here
    } catch (error) {
      setLoading(false);
    }
  };

  const iapInitializer = async () => {
    try {
      const status = await initConnection();
      if (Platform.OS === 'android') {
        await flushFailedPurchasesCachedAsPendingAndroid();
      } else {
        await clearTransactionIOS();
      }
    } catch (error) {}
  };

  const componentMount = async () => {
    try {
      purchaseUpdateSubscription = purchaseUpdatedListener(async purchase => {
        const receipt = purchase.transactionReceipt
          ? purchase.transactionReceipt
          : purchase?.originalJson;
        if (receipt) {
          const finishPurchase = await finishTransaction(purchase);
        } else {
        }
      });

      purchaseErrorSubscription = purchaseErrorListener(error => {
        alert(error);
      });
    } catch (error) {}
  };

  const closeIapConnection = () => {
    if (purchaseUpdateSubscription) {
      purchaseUpdateSubscription.remove();
      purchaseUpdateSubscription = null;
    }

    if (purchaseErrorSubscription) {
      purchaseErrorSubscription.remove();
      purchaseErrorSubscription = null;
    }

    endConnection();
  };

  const getCompanyDetails = () => {
    const cbSuccess = res => {};

    const cbFailure = mes => {};

    dispatch(getCurrentCompanyDetails(token, cbSuccess, cbFailure));
  };

  const getSubscriptionType = id => {
    switch (id) {
      case 'com.referralpro.monthly':
        return 'Monthly';
      case 'com.referralpro.monthlypackage':
        return 'Monthly';
      case 'com.referralpro.yearlypackage':
        return 'Yearly';
      default:
        return 'Monthly';
    }
  };

  const getPrice = id => {
    switch (id) {
      case 'com.referralpro.monthly':
        return '99.99';
      case 'com.referralpro.monthlypackage':
        return '199';
      case 'com.referralpro.yearlypackage':
        return '1788';
      default:
        return '99.99';
    }
  };

  const BulletView = ({item}) => {
    return (
      <View style={styles.bulletStyle}>
        <View style={styles.dotStyle} />
        <Text style={styles.textStyle}>{item.title}</Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.mainContaianer}>
      <AppHeader
        isAppName
        rightIcon={appIcons.menuIcon}
        containerStyle={styles.contentContainerStyle}
        onPressMenu={() => {
          userType === 'Company' ? navigation.openDrawer() : null;
        }}
      />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.subContainer}>
          <Image
            source={{
              uri: !!profile_image ? profile_image : default_img,
            }}
            style={styles.imageStyle}
          />
          <Text style={styles.titleStyle}>{userInfo?.name}</Text>
          {userInfo?.industry?.name && (
            <Text style={styles.subtitleStyle}>
              {userInfo?.industry?.name || ''}
            </Text>
          )}
        </View>

        <View style={styles.subscriptionView}>
          <Text style={styles.header}>Current Subscription</Text>
          {subscriptionStatus ? (
            <>
              <View style={styles.subscriptionInfoView}>
                <View style={styles.innerView}>
                  <Text style={styles.subHeader}>
                    {getSubscriptionType(subscriptionPackage?.productId)}
                  </Text>
                  <Text style={styles.textStyle}>Auto Renewable</Text>
                  <Text style={styles.textStyle}>
                    Started Date:{' '}
                    {moment(
                      Math.floor(
                        subscriptionPackage?.transactionDate ||
                          subscriptionPackage?.purchaseTime,
                      ),
                    ).format('MMMM DD, YYYY')}
                    {/* {moment(
                      Math.floor(
                        subscriptionPackage?.transactionDate ||
                          subscriptionPackage?.purchaseTime,
                      ),
                    ).format('DD MMMM, YYYY')} */}
                  </Text>
                </View>
                <Text style={styles.priceTxt}>
                  ${getPrice(subscriptionPackage?.productId)}
                </Text>
              </View>
              <FlatList
                data={perks}
                showsVerticalScrollIndicator={false}
                bounces={false}
                ListHeaderComponent={
                  <Text style={styles.subHeader}>Features</Text>
                }
                keyExtractor={(item, index) => item + index.toString()}
                renderItem={({item, index}) => <BulletView item={item} />}
              />
            </>
          ) : loading ? (
            <ActivityIndicator color={colors.blue} animating={loading} />
          ) : (
            <Text style={styles.header}>No Subscription Found</Text>
          )}
        </View>

        <SettingsCard
          title={'Company Profile'}
          icon={appIcons.userIcon}
          iconStyle={styles.cardIconStyle}
          containerStyle={styles.settingsContainer}
          titleStyle={styles.cardTitle}
          onPress={() => navigation.navigate('Profile')}
        />

        <SettingsCard
          title={'Notifications'}
          icon={appIcons.bellIcon}
          iconStyle={styles.cardIconStyle}
          containerStyle={styles.settingsContainer}
          onPress={() => navigation.navigate('MyNotifications')}
        />
        <SettingsCard
          title={'Reset Password'}
          icon={appIcons.resetIcon}
          iconStyle={styles.cardIconStyle}
          containerStyle={styles.settingsContainer}
          onPress={() => navigation.navigate('CResetPassword')}
        />

        <SettingsCard
          title={'Privacy Policy'}
          icon={appIcons.questionIcon}
          iconStyle={styles.cardIconStyle}
          containerStyle={styles.settingsContainer}
          onPress={() => navigation.navigate('PrivacyPolicy')}
        />

        <SettingsCard
          title={`FAQ'S`}
          icon={appIcons.informationIcon}
          iconStyle={styles.cardIconStyle}
          containerStyle={styles.settingsContainer}
          onPress={() => navigation.navigate('FAQ')}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export default CSettings;
