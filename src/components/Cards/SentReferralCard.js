import React, { Fragment, memo, useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, Platform, Linking } from 'react-native';
import {
  appIcons,
  colorArray,
  colors,
  family,
  HP,
  removeSpecialChar,
  size,
  WP,
} from '../../shared/exporter';
import { IconButton } from '../Button/IconButton';
import { useDispatch, useSelector } from 'react-redux';
import moment from 'moment';
import { default_img } from '../../shared/utilities/constant';
import DashedLine from 'react-native-dashed-line';

const CheckBoxView = ({ item, colorIndex }) => {
  return (
    <View style={{ flexDirection: 'column' }}>
      <Text style={styles.ReferContact}>
        {removeSpecialChar(item?.referred_person?.name ||
          item?.referral_assigned_company?.name) ||
          'User'}{' '}
        <Text style={styles.referStyle}>was referred to</Text>{' '}
        {/* <Text style={styles.referStyle}>Refers to</Text>{' '} */}
        {removeSpecialChar(item?.contact_name) || 'User'}
      </Text>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          paddingTop: WP('2'),
          alignItems: 'center',
        }}>
        <View
          style={[
            styles.initialsView,
            { backgroundColor: colorArray[colorIndex] },
          ]}>
          <Text style={styles.initialTxt}>
            {removeSpecialChar(item?.contact_name)?.charAt(0).toUpperCase() || 'U'}
          </Text>
        </View>
        <View style={styles.contactMainContainer}>
          <Text style={styles.contactNameStyle}>
            {removeSpecialChar(item?.contact_name) || 'User'}
          </Text>
          <Text style={styles.contactNumberStyle} onPress={() => { Linking.openURL(`tel:${item?.contact_number || item?.phone_number}`) }}>
            {item?.contact_number || item?.phone_number}
          </Text>
        </View>
        <View style={styles.textView}>
          <Text style={styles.dateTxt}>
            {moment(item?.created_at).format('MM/DD/YYYY')}
            {/* {moment(item?.created_at).format('DD/MM/YYYY')} */}
          </Text>
        </View>
      </View>
      <DashedLine
        axis={'vertical'}
        dashLength={5}
        dashColor={colors.blue}
        dashThickness={2}
        style={{ height: 30, left: WP('6') }}
      />
      <View style={styles.referredPersonMainContainer}>
        <Image
          source={{ uri: item?.image ? item?.image : default_img }}
          style={styles.referredPersonImage}
        />
        <View style={styles.referredPersonContainer}>
          <Text style={styles.referredPersonName}>
            {removeSpecialChar(item?.referred_person?.name ||
              item?.referral_assigned_company?.name) ||
              'User'}
          </Text>
          <Text style={styles.referredPersonIndustryTxt}>
            {item?.referred_person?.industry?.name ||
              item?.referral_assigned_company?.industry?.name ||
              'User'}
          </Text>
        </View>
      </View>
    </View>
  );
};

const SentReferral = ({ item, onPressIcon, index }) => {
  let colorIndex = index % 10;
  const { status } = useSelector(state => state.referrals);

  const getColor = item => {
    switch (item) {
      case ('New', 'created'):
        return colors.light_green;
      case ('Contact Initiated', 'contact_initiated'):
        return colors.blue2;
      case ('In Progress', 'in_progress'):
        return colors.light_pink;
      case ('Scheduled', 'scheduled'):
        return colors.turquoise;
      case ('Sold', 'sold'):
        return colors.purple;
      case ('No Opportunity', 'no_opportunity'):
        return colors.dark_red;
      default:
        return;
    }
  };

  return (
    <View style={styles.unExpandedContainer}>
      <View style={styles.container}>
        <View style={styles.innerView}>
          <View>
            <Text style={styles.typeText}>
              {item?.referrable_person?.industry?.name ||
                item?.referral_assigned_company?.industry?.name ||
                item?.type ||
                ''}{' '}
              :{' '}
              <Text style={styles.nameTxt}>
                {removeSpecialChar(item?.referrable_person?.name ||
                  item?.name ||
                  item?.referral_assigned_company?.name) ||
                  'User'}
              </Text>
            </Text>
            <View style={styles.subContainer}>
              <Fragment>
                <Text style={styles.statusHeading}>Status : </Text>
                <View
                  style={[
                    styles.dot,
                    {
                      backgroundColor: getColor(item.status),
                    },
                  ]}
                />
                <Text style={styles.statusTxt}>{item?.status?.toLowerCase() === 'created' ? 'New' : removeSpecialChar(item?.status)}</Text>
              </Fragment>
            </View>
          </View>
          <View style={styles.btnView}>
            <IconButton
              icon={
                item?.expanded === true
                  ? appIcons.upArrowIcon
                  : appIcons.arrowIcon
              }
              style={styles.imageStyle}
              buttonStyle={styles.buttonStyle}
              onPress={onPressIcon}
            />
          </View>
        </View>
        <View style={styles.expandedCheckBoxView}>
          {item?.expanded && <CheckBoxView colorIndex={colorIndex} item={item} />}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: 'black',
    marginHorizontal: WP('5'),
    marginVertical: WP('2'),
    borderRadius: 9,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    shadowColor: Platform.OS === 'ios' ? '#00000080' : '#000000',
    shadowOpacity: 0.8,
    shadowOffset: {
      width: 1,
      height: 6,
    },
    shadowRadius: Platform.OS === 'ios' ? 4 : 24,
    elevation: Platform.OS === 'ios' ? 0 : 12,
  },
  unExpandedContainer: {
    backgroundColor: colors.white,
    marginHorizontal: WP('5'),
    marginVertical: WP('2'),
    borderRadius: 9,
  },
  container: {
    backgroundColor: colors.g3,
    borderRadius: 15,
    paddingVertical: WP('2'),
    flexDirection: 'column',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  subContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: WP('3'),
    height: WP('3'),
    // backgroundColor: 'purple',
    borderRadius: WP('3'),
    marginHorizontal: WP('1'),
  },
  imageStyle: {
    width: WP('6'),
    height: WP('6'),
  },
  btnView: {
    paddingHorizontal: WP('4'),
    alignItems: 'flex-end',
  },
  typeText: {
    fontFamily: family.Poppins_Medium,
    fontSize: size.xsmall,
    color: colors.g5,
    paddingVertical: WP('1'),
  },
  nameTxt: {
    fontFamily: family.Poppins_SemiBold,
    fontSize: size.normal,
    color: colors.dark_blue,
  },
  statusHeading: {
    fontFamily: family.Poppins_Medium,
    fontSize: size.xxsmall,
    color: colors.g5,
  },
  statusTxt: {
    fontFamily: family.Poppins_Medium,
    fontSize: size.tiny,
    color: colors.g1,
    paddingVertical: WP('1'),
    textTransform: 'capitalize',
  },
  buttonStyle: {
    backgroundColor: colors.white,
    width: WP('8'),
    height: WP('8'),
    padding: 0,
  },
  sendButtonStyle: {
    backgroundColor: colors.blue,
    width: WP('8'),
    height: WP('8'),
    paddingRight: WP('3'),
    borderRadius: WP('8'),
  },
  textView: {
    paddingHorizontal: WP('1'),
    paddingVertical: WP('1'),
    alignSelf: 'flex-start',
    // backgroundColor: 'lightblue',
  },
  dateTxt: {
    fontFamily: family.Poppins_Medium,
    fontSize: size.xxtiny,
    color: colors.g12,
    textAlign: 'right',
  },
  titleStyle: {
    color: colors.white,
    fontFamily: family.Poppins_Medium,
    fontSize: size.xsmall,
    textDecorationLine: 'underline',
  },
  expandedView: {
    paddingHorizontal: WP('4'),
    paddingVertical: WP('2'),
  },
  inputContainerStyle: {
    backgroundColor: 'black',
    paddingHorizontal: WP('2'),
    borderRadius: 27,
    borderWidth: 1,
    borderColor: colors.g4,
    borderBottomWidth: 1,
    height: HP('4'),
  },
  containerStyle: {
    paddingHorizontal: 0,
    width: '88%',
    paddingVertical: 0,
    borderRadius: 27,
  },
  inputStyle: {
    color: colors.white,
    fontFamily: family.Poppins_Regular,
    fontSize: size.tiny,
  },
  innerView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    alignItems: 'center',
    paddingLeft: WP('4'),
  },
  expandedCheckBoxView: {
    width: '95%',
    paddingTop: WP('1.5'),
    // backgroundColor: 'lightgreen',
    paddingHorizontal: WP('2'),
  },
  msgView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: WP('2'),
  },
  subView: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  innerSubCont: {
    alignItems: 'flex-start',
    flexDirection: 'row',
  },
  iconStyle: {
    width: WP('4'),
    height: WP('4'),
    resizeMode: 'contain',
  },
  checkBoxStyle: {
    padding: 0,
  },
  checkBoxText: {
    fontFamily: family.Poppins_Medium,
    fontSize: size.tiny,
    color: colors.g1,
  },
  checkBoxViewStyle: {
    flexDirection: 'row',
    width: '50%',
    alignItems: 'center',
    paddingVertical: WP('1'),
  },
  initialsView: {
    backgroundColor: 'purple',
    width: WP('12'),
    height: WP('12'),
    borderRadius: WP('12'),
    alignItems: 'center',
    justifyContent: 'center',
  },
  initialTxt: {
    fontSize: size.xsmall,
    fontFamily: family.Poppins_SemiBold,
    color: colors.black,
  },
  referredPersonIndustryTxt: {
    fontFamily: family.Poppins_Regular,
    fontSize: size.tiny,
    color: colors.black,
  },
  referredPersonName: {
    fontSize: size.normal,
    fontFamily: family.Poppins_Regular,
    color: colors.b1,
  },
  referredPersonContainer: {
    width: WP('50'),
    paddingHorizontal: WP('2.5'),
    justifyContent: 'center',
  },
  referredPersonImage: {
    width: WP('12'),
    height: WP('12'),
    borderRadius: WP('12'),
    backgroundColor: colors.g7,
  },
  referredPersonMainContainer: {
    flexDirection: 'row',
    // backgroundColor: 'orange',
  },
  dashedStyle: {
    // padding: WP('2.5'),
    // marginHorizontal: WP('5.5'),
    borderLeftWidth: 1,
    borderStyle: 'dashed',
    borderLeftColor: colors.blue,
    // backgroundColor: 'yellow',
    width: 2,
    height: 30,
    left: WP('6'),
  },
  contactMainContainer: {
    width: '62%',
    // backgroundColor: 'green',
    justifyContent: 'center',
    paddingHorizontal: WP('2'),
  },
  contactNameStyle: {
    fontSize: size.normal,
    fontFamily: family.Poppins_Regular,
    color: colors.b1,
  },
  contactNumberStyle: {
    fontFamily: family.Poppins_SemiBold,
    fontSize: size.tiny,
    color: colors.black,
    textDecorationLine: 'underline',
  },
  ReferContact: {
    fontFamily: family.Poppins_Regular,
    fontSize: size.xsmall,
    color: colors.g5,
    // backgroundColor: 'red',
  },
  referStyle: {
    fontFamily: family.Poppins_Medium,
    color: colors.blue,
  },
});

let SentReferralCard = memo(SentReferral);

export { SentReferralCard };
