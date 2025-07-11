import React, {Fragment} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  FlatList,
  ImageBackground,
  TouchableOpacity,
} from 'react-native';
import {appIcons, colors, family, HP, size, WP} from '../../shared/exporter';
import {subscriptionPlanPoints} from '../../shared/utilities/constant';
import {CheckBox} from 'react-native-elements';

const DescriptionTags = ({description}) => {
  return (
    <View style={styles.descriptionView}>
      <Image source={appIcons.doneIcon} style={styles.iconStyle} />
      <Text style={styles.descriptionTxt}>{description}</Text>
    </View>
  );
};
export const SubscriptionPlanCard = ({plans, onPress}) => {
  return (
    <TouchableOpacity style={styles.mainContainer} onPress={onPress}>
      <View style={styles.container}>
        <View style={styles.main}>
          <ImageBackground
            source={appIcons.hexagonIcon}
            style={styles.imageStyle}>
            <Text style={styles.priceHeading}>{plans?.plan}</Text>
            <Text style={styles.priceText}>{plans?.payment}</Text>
          </ImageBackground>
        </View>
        <Text style={styles.headingStyle}>Basic Plan For New Users</Text>
        <FlatList
          data={subscriptionPlanPoints}
          key={(item, index) => item + index.toString()}
          showsVerticalScrollIndicator={false}
          renderItem={({item, index}) => <DescriptionTags description={item} />}
        />
      </View>
      <CheckBox
        checked={plans?.selected}
        checkedIcon={
          <Image
            source={appIcons.toggleChecked}
            style={styles.checkIconStyle}
          />
        }
        uncheckedIcon={
          <Image
            source={appIcons.toggleUnchecked}
            style={[styles.checkIconStyle, {tintColor: colors.blue}]}
          />
        }
        containerStyle={styles.checkBoxStyle}
        onPress={onPress}
        style={styles.checkBoxStyle}
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  main: {
    position: 'absolute',
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    top: -50,
  },
  mainContainer: {
    alignItems: 'center',
  },
  container: {
    backgroundColor: colors.g5,
    paddingHorizontal: WP('10'),
    paddingVertical: HP('5'),
    marginHorizontal: WP('6'),
    width: WP('70'),
    borderRadius: 13,
  },
  descriptionView: {
    flexDirection: 'row',
    paddingVertical: WP('3'),
    alignItems: 'center',
  },
  iconStyle: {
    width: WP('3'),
    height: WP('3'),
    resizeMode: 'contain',
  },
  checkIconStyle: {
    width: WP('10'),
    height: WP('10'),
    resizeMode: 'contain',
  },
  descriptionTxt: {
    color: colors.white,
    fontFamily: family.Poppins_Medium,
    fontSize: size.tiny,
    marginLeft: WP('3'),
  },
  headingStyle: {
    color: colors.white,
    fontFamily: family.Poppins_SemiBold,
    fontSize: size.xsmall,
    paddingTop: WP('5'),
    paddingBottom: WP('2'),
  },
  imageStyle: {
    width: WP('28'),
    height: WP('28'),
    resizeMode: 'contain',
    alignItems: 'center',
    justifyContent: 'center',
  },
  priceHeading: {
    color: colors.white,
    fontFamily: family.Poppins_Medium,
    fontSize: size.xsmall,
  },
  priceText: {
    color: colors.white,
    fontFamily: family.Montserrat_SemiBold,
    fontSize: size.h5,
  },
});
