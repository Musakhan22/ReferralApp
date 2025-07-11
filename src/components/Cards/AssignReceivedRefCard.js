import moment from 'moment';
import React, { Fragment, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  Linking,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import DashedLine from 'react-native-dashed-line';
import { CheckBox, Divider } from 'react-native-elements';
import { useSelector } from 'react-redux';
import { appIcons, colorArray, colors, family, HP, removeSpecialChar, size, WP } from '../../shared/exporter';
import { default_img } from '../../shared/utilities/constant';
import { IconButton } from '../Button/IconButton';
import { Input } from '../Input/Input';

const CardTopView = ({ item, onPress }) => {
  return (
    <TouchableOpacity style={styles.topCardView} onPress={onPress} disabled={true}>
      <View style={styles.userView}>
        <Image
          source={{ uri: item?.image ? item?.image : default_img }}
          style={styles.imgStyle}
        />
        <View style={styles.txtView}>
          <Text style={styles.topNameTxt}>
            {removeSpecialChar(item?.referrable_person?.name ||
              item?.referral_assign_person?.name) ||
              'User'}
          </Text>
          <Text style={styles.topTypeTxt}>
            {item?.referrable_person?.industry?.name ||
              item?.referral_assign_person?.industry?.name ||
              ''}
          </Text>
        </View>
      </View>
      {/* <IconButton
        icon={appIcons.arrowIcon}
        buttonStyle={styles.iconButton}
        iconStyle={styles.forwardIconStyle}
        onPress={onPress}
      /> */}
    </TouchableOpacity>
  );
};


const ReferredView = ({ item, colorIndex }) => {
  return (
    <View style={{ flexDirection: 'column', marginVertical: WP('2') }}>
      <Text style={styles.ReferContact}>
        {/* {item?.referrable_person?.name || item?.name || 'User'} */}
        {removeSpecialChar(item?.referrable_person?.name ||
          item?.referral_assign_person?.name) ||
          'User'}
        <Text style={styles.referBlackStyle}> has </Text>
        <Text style={styles.referStyle}>referred </Text>
        {removeSpecialChar(item?.contact_name) || 'User'}<Text style={styles.referBlackStyle}> to you.</Text>
      </Text>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          paddingTop: WP('2'),
          alignItems: 'center',
        }}>
        <View style={styles.referredPersonMainContainer}>
          <Image
            source={{ uri: !!item?.image ? item?.image : default_img }}
            style={styles.referredPersonImage}
          />
          <View style={styles.referredPersonContainer}>
            <Text style={styles.referredPersonName}>
              {/* {item?.referrable_person?.name || item?.name || 'User'} */}
              {removeSpecialChar(item?.referrable_person?.name ||
                item?.referral_assign_person?.name) ||
                'User'}
            </Text>
          </View>
        </View>
        <View style={styles.textView}>
          <Text style={styles.dateTxt}>
            {moment(item?.created_at).format('MM/DD/YYYY')}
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
      <View
        style={
          {
            flexDirection: 'row',
            alignItems: 'center',
          }
        }>
        <View
          style={[
            styles.initialsView,
            { backgroundColor: colorArray[colorIndex], flexDirection: 'row' },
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
      </View>
    </View>
  );
}


const CheckBoxView = ({ optionals, onStatusPress }) => {
  return (
    <FlatList
      data={optionals}
      numColumns={2}
      style={{ paddingTop: WP('2') }}
      keyExtractor={(item, index) => item + index.toString()}
      renderItem={({ item, index }) => (
        <TouchableOpacity
          style={styles.checkBoxViewStyle}
          onPress={() => onStatusPress(item)}>
          <CheckBox
            checked={item?.selected}
            checkedIcon={
              <Image
                source={appIcons.squareChecked}
                style={styles.iconStyle}
              />
            }
            uncheckedIcon={
              <Image
                source={appIcons.squareUnchecked}
                style={styles.iconStyle}
              />
            }
            containerStyle={styles.checkBoxStyle}
            style={styles.checkBoxStyle}
            onPress={() => onStatusPress(item)}
          />

          <Text style={styles.checkBoxText}>{item?.title}</Text>
        </TouchableOpacity>
      )}
    />
  );
};

export const AssignReceivedRefCard = ({
  item,
  onPressIcon,
  onPressSend,
  onStatusPress,
  loading,
  note,
  setNote,
  loadingNote,
  onPress,
  index,
}) => {
  const { status } = useSelector(state => state.referrals);
  // const { userInfo } = useSelector(state => state.auth);
  // const { selectedProfessional } = useSelector(state => state.refer);
  const [optionals, setOptionals] = useState(status);
  let colorIndex = index % 10;

  useEffect(() => {
    setOptionals(
      optionals.map((obj, index) => ({
        ...obj,
        selected: item?.status?.includes(obj.value),
      })),
    );
  }, []);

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
    <View style={styles.main}>
      <CardTopView item={item} onPress={onPress} />
      <View
        style={
          item?.expanded ? styles.mainContainer : styles.unExpandedContainer
        }>
        <View
          style={item?.expanded ? styles.expandedContainer : styles.container}>
          <View style={styles.innerView}>
            <View style={{ width: '70%' }}>
              <Text style={styles.typeText}>
                {item?.referred_person?.industry?.name ||
                  item?.referral_assigned_company?.industry?.name ||
                  ''}{' '}
                :{' '}
                {item?.referral_assigned_company ? (
                  <Text style={[styles.nameTxt, { textDecorationLine: 'underline' }]} onPress={onPress}>Select</Text>
                ) : (
                  <Text style={styles.nameTxt}>
                    {removeSpecialChar(item?.referred_person?.name) || 'User'}
                  </Text>
                )}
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
              <Text style={styles.dateTxt}>
                {moment(item?.updated_at).format('MM/DD/YYYY')}
              </Text>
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
            {item?.expanded && (
              <View>
                <Divider width={1.5} color={colors.g13} />
                <ReferredView item={item} colorIndex={colorIndex} />
                <Divider width={1.5} color={colors.g13} />
                <CheckBoxView optionals={optionals} onStatusPress={onStatusPress} />
              </View>
            )}
          </View>
        </View>

        {/* {item?.expanded && (
          <View style={styles.expandedView}>
            <Text style={styles.titleStyle}>Notes:</Text>
            <View style={styles.msgView}>
              <Input
                value={note}
                onChangeText={setNote}
                placeholder={'Enter a note Here...'}
                inputContainerStyle={styles.inputContainerStyle}
                containerStyle={styles.containerStyle}
                inputStyle={styles.inputStyle}
                placeholderTextColor={colors.white}
              />
              {loadingNote ? (
                <ActivityIndicator size={'small'} color={colors.white} />
              ) : (
                <IconButton
                  icon={appIcons.sendMsgIcon}
                  style={styles.imageStyle}
                  buttonStyle={styles.sendButtonStyle}
                  onPress={onPressSend}
                />
              )}
            </View>
          </View>
        )} */}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  main: {
    marginVertical: WP('2'),
    marginHorizontal: WP('5'),
  },
  mainContainer: {
    // backgroundColor: 'black',
    borderRadius: 9,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
  },
  unExpandedContainer: {
    backgroundColor: colors.white,
  },
  container: {
    backgroundColor: colors.g3,
    borderBottomLeftRadius: 13,
    borderBottomRightRadius: 13,
    paddingLeft: WP('4'),
    paddingVertical: WP('2'),
    flexDirection: 'column',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  expandedContainer: {
    backgroundColor: colors.g3,
    // borderRadius: 13,
    paddingLeft: WP('4'),
    paddingVertical: WP('2'),
    flexDirection: 'column',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomLeftRadius: 13,
    borderBottomRightRadius: 13,
  },
  topContainer: {
    backgroundColor: 'green',
  },
  subContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: WP('3'),
    height: WP('3'),
    backgroundColor: 'purple',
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
    shadowColor: Platform.OS === 'ios' ? '#00000080' : '#000000',
    shadowOpacity: 0.5,
    shadowOffset: {
      width: 1,
      height: 1,
    },
    shadowRadius: Platform.OS === 'ios' ? 8 : 24,
    elevation: Platform.OS === 'ios' ? 0 : 12,
  },
  sendButtonStyle: {
    backgroundColor: colors.blue,
    width: WP('8'),
    height: WP('8'),
    paddingRight: WP('3'),
    borderRadius: WP('8'),
  },
  dateTxt: {
    fontFamily: family.Poppins_Medium,
    fontSize: size.xxtiny,
    color: colors.g12,
    paddingVertical: WP('1'),
    textAlign: 'center',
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
  },
  expandedCheckBoxView: {
    paddingRight: WP('5'),
    width: '100%',
    paddingTop: WP('1.5'),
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
  imgStyle: {
    width: WP('9'),
    height: WP('9'),
    borderRadius: WP('9'),
    backgroundColor: colors.g10,
  },
  iconButton: {
    backgroundColor: colors.g2,
  },
  forwardIconStyle: {
    transform: [{ rotate: '-90deg' }],
  },
  topCardView: {
    flexDirection: 'row',
    backgroundColor: colors.g2,
    justifyContent: 'space-between',
    paddingVertical: WP('1'),
    alignItems: 'center',
    paddingHorizontal: WP('3'),
    borderTopLeftRadius: 34,
    borderTopRightRadius: 34,
  },
  userView: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  txtView: {
    marginLeft: WP('2'),
  },
  topNameTxt: {
    fontSize: size.tiny,
    fontFamily: family.Poppins_Medium,
    color: colors.b2,
  },
  topTypeTxt: {
    fontSize: size.xxtiny,
    fontFamily: family.Poppins_Regular,
    color: colors.b2,
  },

  //referred view styling
  ReferContact: {
    fontFamily: family.Poppins_Regular,
    fontSize: size.xsmall,
    color: colors.g5,
  },
  referStyle: {
    fontFamily: family.Poppins_Medium,
    color: colors.blue,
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
  contactMainContainer: {
    width: '62%',
    // backgroundColor: 'green',
    justifyContent: 'center',
    paddingHorizontal: WP('2.5'),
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
  referredPersonIndustryTxt: {
    fontFamily: family.Poppins_Regular,
    fontSize: size.tiny,
    color: colors.black,
  },
  referredPersonName: {
    fontSize: size.normal,
    // fontFamily: family.Poppins_Regular,
    // color: colors.b1,
    fontFamily: family.Poppins_SemiBold,
    color: colors.blue,
    textDecorationLine: 'underline',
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
  referBlackStyle: {
    fontFamily: family.Poppins_Regular,
    color: colors.black,
  },
});
