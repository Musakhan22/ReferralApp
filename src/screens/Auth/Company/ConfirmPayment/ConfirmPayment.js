import React from 'react';
import {
  View,
  Text,
  SafeAreaView,
  ImageBackground,
  ScrollView,
  FlatList,
} from 'react-native';
import {AppButton, AuthHeader} from '../../../../components';
import {appIcons} from '../../../../shared/exporter';
import {paymentDetails} from '../../../../shared/utilities/constant';
import styles from './styles';

const ConfirmPayment = ({navigation}) => {
  const PaymentInfo = ({item}) => {
    return (
      <View style={styles.subContainer}>
        <Text style={styles.title}>{item?.title}: </Text>
        <Text style={styles.subTitle}>{item?.amount}</Text>
      </View>
    );
  };
  return (
    <SafeAreaView style={styles.container}>
      <AuthHeader
        title={'Confirm Payment'}
        withRightIcon
        containerStyle={styles.headerStyle}
        onPressClose={() => navigation.goBack()}
      />
      <ScrollView>
        <View style={styles.main}>
          <ImageBackground
            source={appIcons.hexagonIcon}
            style={styles.imageStyle}>
            <Text style={styles.priceText}>$53</Text>
          </ImageBackground>
        </View>
        <View style={styles.paymentCardView}>
          <Text style={styles.titleStyle}>Payment Details:</Text>
          <FlatList
            data={paymentDetails}
            key={(item, index) => item + index.toString()}
            renderItem={({item, index}) => <PaymentInfo item={item} />}
          />
        </View>
        <AppButton
          title={'Pay Now'}
          buttonStyle={styles.buttonStyle}
          onPress={() => navigation.replace('Auth')}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export default ConfirmPayment;
