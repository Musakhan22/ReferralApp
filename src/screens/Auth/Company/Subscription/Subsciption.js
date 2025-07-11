import React, {useEffect, useState} from 'react';
import {
  Alert,
  FlatList,
  Platform,
  SafeAreaView,
  ScrollView,
  View,
} from 'react-native';
import {
  finishTransaction,
  getSubscriptions,
  initConnection,
  purchaseErrorListener,
  purchaseUpdatedListener,
  requestSubscription,
} from 'react-native-iap';
import {useDispatch, useSelector} from 'react-redux';
import {
  AppButton,
  AuthHeader,
  SubscriptionPlanCard,
} from '../../../../components';
import {companySubscriptionRequest, getCurrentCompanyDetails} from '../../../../redux/actions/auth-actions/auth-action';
import {colors} from '../../../../shared/exporter';
import styles from './styles';

const Subscription = ({navigation}) => {
  let purchaseUpdateSubscription;
  let purchaseErrorSubscription;

  const [selectedPlan, setSelectedPlan] = useState(false);
  const [plan, setPlan] = useState([
    {
      id: 0,
      payment: '$99.99',
      plan: 'Monthly',
      selected: false,
    },
  ]);
  const [loading, setLoading] = useState(false);

  const {token} = useSelector(state => state.auth);
  const dispatch = useDispatch();

  const subMonthly = Platform.select({
    ios: ['com.referralpro.monthly'],
    android: ['com.referralpro.monthly'],
  });

  useEffect(() => {
    componentMount();

    return () => {
      closeIapRequest();
    };
  }, []);

  const componentMount = () => {
    try {
      purchaseUpdateSubscription = purchaseUpdatedListener(async purchase => {

        const receipt = purchase.transactionReceipt
          ? purchase.transactionReceipt
          : purchase?.originalJson;

        if (!receipt) {
          return;
        }

        try {
          setLoading(true);

          const data = {
            receipt: purchase,
            price: 99.99,
          };

          const cbSuccess = async res => {
            try {
              await finishTransaction({purchase});

              getDetails();
              // navigation.replace('App');
            } catch (error) {
              setLoading(false);
            } finally {
              setLoading(false);
            }
          };

          const cbFailure = () => {
            setLoading(false);
          };

          dispatch(
            companySubscriptionRequest(data, token, cbSuccess, cbFailure),
          );
        } catch (error) {
          setLoading(false);
          Alert.alert('Error', 'Failed to process purchase.');
        }
      });

      purchaseErrorSubscription = purchaseErrorListener(error => {
        Alert.alert(
          'Purchase Error',
          error?.message || 'Unknown error occurred',
        );
        setLoading(false);
      });
    } catch (error) {
      setLoading(false);
    }
  };

   const getDetails = () => {
         const cbSuccess = res => {
           navigation.replace('App');
            //  navigation.navigate('App');
            };

            const cbFailure = mes => {};

            dispatch(getCurrentCompanyDetails(token, cbSuccess, cbFailure));
          };

  const closeIapRequest = () => {
    try {
      purchaseUpdateSubscription?.remove();
      purchaseErrorSubscription?.remove();
    } catch (error) {
      //
    }
  };

  const getSubscription = async () => {
    try {
      await initConnection(); // Ensure proper connection initialization
      if (selectedPlan) {
        setLoading(true);

        let product = [];
        if (selectedPlan === 'Monthly') {
          product = await getSubscriptions({skus: subMonthly});
        }

        if (product.length > 0) {
          const offerToken =
            product[0]?.subscriptionOfferDetails?.[0]?.offerToken || null;

          await requestProductSubscription(product[0].productId, offerToken);
        } else {
          Alert.alert('No Subscription Package Found');
        }
      } else {
        Alert.alert('Please choose a plan to proceed with subscription');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to fetch subscription plans.');
    } finally {
      setLoading(false);
    }
  };

  const requestProductSubscription = async (sku, offerToken) => {
    try {
      const subResults = await requestSubscription({
        sku,
        ...(offerToken &&
          Platform.OS === 'android' && {
            subscriptionOffers: [{sku, offerToken}],
          }),
      });

      if (subResults) {
        //TODO: API Hit here
        componentMount();
      }
    } catch (error) {
      Alert.alert('Error', error?.message || 'Subscription request failed.');
    } finally {
      setLoading(false);
    }
  };

  const selectPlan = item => {
    if (!loading) {
      setSelectedPlan(item?.plan);
      setPlan(
        plan.map(obj =>
          obj.id === item.id
            ? {...obj, selected: true}
            : {...obj, selected: false},
        ),
      );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <AuthHeader
        title={'Subscription'}
        withRightIcon
        containerStyle={styles.headerStyle}
        onPressClose={() => {
          Alert.alert('Confirmation', 'Are you sure you want to go back?', [
            {text: 'Ok', onPress: () => navigation.replace('Auth')},
            {text: 'Cancel'},
          ]);
        }}
      />
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}>
        <View>
          <FlatList
            data={plan}
            contentContainerStyle={styles.contentContainerStyle}
            style={styles.flatListStyle}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({item}) => (
              <SubscriptionPlanCard
                plans={item}
                onPress={() => selectPlan(item)}
              />
            )}
          />
        </View>
        <AppButton
          title={'Get This Plan'}
          buttonStyle={styles.buttonStyle}
          titleStyle={styles.buttonTitle}
          onPress={getSubscription}
          loading={loading}
          disabled={loading}
        />
        {/* <AppButton
          title={'Skip'}
          buttonStyle={styles.buttonSkipStyle}
          titleStyle={styles.buttonSkipTitle}
          onPress={() => navigation.replace('Auth')}
          loading={loading}
          disabled={loading}
          backgroundColor={colors.white}
        /> */}
      </ScrollView>
    </SafeAreaView>
  );
};

export default Subscription;
