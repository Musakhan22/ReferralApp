import {useFocusEffect} from '@react-navigation/native';
import React, {Fragment, useCallback, useEffect, useState} from 'react';
import {
  Alert,
  Image,
  Linking,
  Platform,
  SafeAreaView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import RNIap, {
  purchaseErrorListener,
  purchaseUpdatedListener,
} from 'react-native-iap';
import StickyParallaxHeader from 'react-native-sticky-parallax-header';
import VersionCheck from 'react-native-version-check';
import {useDispatch, useSelector} from 'react-redux';
import {
  AppHeader,
  HomeCard,
  IconButton,
  Input,
  MyPartnerCard,
  MyTeamCard,
  NothingToDisplay,
  PartnersPlaceholder,
} from '../../../../components';
import {
  getPartnersRequest,
  getTeamMembersRequest,
  searchTeamMemberRequest,
  sendFcmTokenRequest,
} from '../../../../redux/actions';
import {SELECTED_PROFESSIONAL} from '../../../../redux/actions/types';
import {
  appIcons,
  fcmService,
  isSubscriptionActive,
  localNotificationService,
  WP,
} from '../../../../shared/exporter';
import styles from './styles';
import AsyncStorage from '@react-native-async-storage/async-storage';

const CHome = ({navigation}) => {
  let purchaseUpdateSubscription;
  let purchaseErrorSubscription;
  let FcmToken;

  const [show, setShow] = useState(false);
  const [showIcon, setShowIcon] = useState(false);
  const [searchTeam, setSearchTeam] = useState(null);
  const [showSearch, setShowSearch] = useState(true);
  const [currentTab, setCurrentTab] = useState(0);
  const [loading, setLoading] = useState(false);

  const {teamMembers} = useSelector(state => state.team);
  const {token} = useSelector(state => state.auth);
  const {userType} = useSelector(state => state.userType);
  const {partners} = useSelector(state => state.refer);

  const dispatch = useDispatch();

  useFocusEffect(
    useCallback(() => {
      setupNotifications();
      getTeamMembers();
      getPartners();
    }, [navigation]),
  );

  useEffect(() => {
    getToken();
    setupNotifications();
    // autoUpdate();
  }, [navigation]);

  useEffect(() => {
    searchTeamMember();
  }, [searchTeam]);

  useEffect(() => {
    // checkSubscriptions();
  }, []);

  useEffect(() => {
    // iapInitializer();
  }, []);

  useEffect(() => {
    // componentMount();
    // return () => {
    //   closeIapConnection();
    // };
  }, []);

  const autoUpdate = () => {
    VersionCheck?.needUpdate({depth: 2, ignoreErrors: true})
      .then(async res => {
        if (res?.isNeeded) {
          Alert.alert(
            'App Update',
            'Newer App version is available. Do you want to update version?',
            [
              {
                text: 'Ok',
                onPress: () => {
                  try {
                    Linking.openURL(res?.storeUrl);
                  } catch (error) {}
                },
              },
              {
                text: 'Cancel',
                onPress: () => {},
              },
            ],
          );
        }
      })
      .catch(error => {});
  };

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

  const checkSubscriptions = async () => {
    try {
      const checkStatus = await isSubscriptionActive();
      //update your subscription status here
    } catch (error) {}
  };

  const iapInitializer = async () => {
    try {
      const status = await RNIap.initConnection();
      if (Platform.OS === 'android') {
        await RNIap.flushFailedPurchasesCachedAsPendingAndroid();
      } else {
        await RNIap.clearTransactionIOS();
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
          const finishPurchase = await RNIap.finishTransaction(purchase);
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

    RNIap.endConnection();
  };

  const searchTeamMember = () => {
    if (searchTeam?.length > 0) {
      setLoading(true);
      const cbSuccess = res => {
        setLoading(false);
      };

      const cbFailure = mes => {
        setLoading(false);
      };

      dispatch(
        searchTeamMemberRequest(searchTeam, token, cbSuccess, cbFailure),
      );
    } else {
      getTeamMembers();
    }
  };

  const getTeamMembers = () => {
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

    dispatch(getTeamMembersRequest(token, cbSuccess, cbFailure));
  };

  const getPartners = () => {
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

  const clearText = () => {
    setSearchTeam(null);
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

  const renderForeground = () => {
    return (
      <View>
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
      </View>
    );
  };

  const renderTeam = () => {
    return (
      <Fragment>
        {showIcon && (
          <Input
            placeholder={'Search Here...'}
            value={searchTeam}
            onChangeText={txt => {
              if (txt?.length > -1) {
                setSearchTeam(txt);
                setShowSearch(false);
              }
              if (txt?.length === 0) {
                setSearchTeam(null);
                setShowSearch(true);
              }
            }}
            leftIcon={
              showSearch ? (
                <Image
                  source={appIcons.searchIcon}
                  style={styles.searchIconStyle}
                />
              ) : null
            }
            rightIcon={
              searchTeam?.length > 0 ? (
                <TouchableOpacity onPress={() => clearText()}>
                  <Image
                    source={appIcons.closeIcon}
                    style={styles.searchIconStyle}
                  />
                </TouchableOpacity>
              ) : null
            }
            containerStyle={styles.inputContainer}
            inputContainerStyle={styles.inputContainerStyle}
          />
        )}

        {teamMembers?.length > 0 ? (
          <View>
            {teamMembers?.map((item, index) => {
              return (
                <MyTeamCard
                  user={item}
                  containerStyle={styles.teamContainerStyle}
                  onPress={() => {
                    dispatch({
                      type: SELECTED_PROFESSIONAL,
                      payload: item,
                    });
                    navigation.navigate('ProfessionalDetails', {isTeam: true});
                  }}
                  key={index + item?.toString()}
                />
              );
            })}
          </View>
        ) : loading ? (
          <PartnersPlaceholder array={[1, 2, 3, 4, 5]} />
        ) : (
          <NothingToDisplay
            tagLine={'No Team Members Found.'}
            containerStyle={{height: WP('50')}}
          />
        )}
      </Fragment>
    );
  };

  const renderPartners = () => {
    return (
      <Fragment>
        {partners?.length > 0 ? (
          <Fragment>
            {partners?.map((item, index) => (
              <MyPartnerCard
                user={item}
                containerStyle={styles.partnerContainerStyle}
                onPress={() => {
                  dispatch({
                    type: SELECTED_PROFESSIONAL,
                    payload: item,
                  });
                  navigation.navigate('ProfessionalDetails', {isPartner: true});
                }}
                key={index + item?.toString()}
              />
            ))}
          </Fragment>
        ) : loading ? (
          <PartnersPlaceholder array={[1, 2, 3, 4, 5]} />
        ) : (
          <NothingToDisplay
            tagLine={'No Partners Found.'}
            containerStyle={{height: WP('50')}}
          />
        )}
      </Fragment>
    );
  };

  return (
    <SafeAreaView style={styles.mainContaianer}>
      <AppHeader
        isAppName
        rightIcon={appIcons.menuIcon}
        containerStyle={styles.contentContainerStyle}
        onPressMenu={() => navigation.openDrawer()}
      />

      <StickyParallaxHeader
        parallaxHeight={WP('82')}
        foreground={renderForeground()}
        rememberTabScrollPosition={true}
        decelerationRate={'normal'}
        horizontalScrollBounces={false}
        scrollEvent={event => {
          const offset = event.nativeEvent.contentOffset.y;
          if (offset > 0) {
            setShowIcon(true);
          }
          if (offset === 0) {
            setShowIcon(false);
          }
        }}
        tabTextContainerActiveStyle={styles.activeContainer}
        tabUnderlineColor={false}
        tabTextContainerStyle={
          currentTab === 0 ? styles.textContainer : styles.textContainer2
        }
        tabTextActiveStyle={styles.tabTextStyle}
        tabTextStyle={styles.tabTextStyle}
        tabsContainerStyle={styles.tabContainer}
        tabWrapperStyle={styles.tabWrapperStyle}
        bounces={false}
        onChangeTab={tab => {
          setCurrentTab(tab?.i);
        }}
        tabs={[
          {
            title: 'My Team',
            content: renderTeam(),
          },
          {
            title: 'My Partners',
            content: renderPartners(),
            icon: active =>
              active ? null : (
                <IconButton
                  icon={appIcons.addIcon}
                  buttonStyle={styles.buttonStyle}
                  iconStyle={styles.buttonIconStyle}
                  onPress={() => {
                    navigation.navigate('InviteUser');
                  }}
                />
              ),
          },
        ]}
      />
    </SafeAreaView>
  );
};

export default CHome;
