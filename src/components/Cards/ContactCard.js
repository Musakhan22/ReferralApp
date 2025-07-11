import React, {Fragment} from 'react';
import {View, Text, StyleSheet, Image, TouchableOpacity} from 'react-native';
import {CheckBox} from 'react-native-elements';
import {
  appIcons,
  colors,
  family,
  size,
  WP,
  HP,
  colorArray,
} from '../../shared/exporter';

export const ContactCard = ({item, onPress, index}) => {
  let colorIndex = index % 10;
  return (
    <Fragment>
      <TouchableOpacity style={styles.mainContainer} onPress={onPress}>
        <View style={styles.subContainer}>
          <CheckBox
            checked={item?.selected}
            checkedIcon={
              <Image source={appIcons.toggleChecked} style={styles.iconStyle} />
            }
            uncheckedIcon={
              <Image
                source={appIcons.toggleUnchecked}
                style={styles.iconStyle}
              />
            }
            containerStyle={styles.checkBoxStyle}
            onPress={onPress}
            style={styles.checkBoxStyle}
          />
          {item?.image !== '' || null ? (
            <Image source={{uri: item?.image}} style={styles.imageStyle} />
          ) : (
            <View
              style={[
                styles.initialsView,
                {backgroundColor: colorArray[colorIndex]},
              ]}>
              <Text style={styles.initialTxt}>{item?.initials}</Text>
            </View>
          )}
          <View style={styles.txtView}>
            <Text style={styles.titleStyle}>{item?.name}</Text>
            <Text style={styles.subTitleStyle}>{item?.phoneNumber}</Text>
          </View>
        </View>
      </TouchableOpacity>
    </Fragment>
  );
};

const styles = StyleSheet.create({
  containerStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: WP('5'),
    paddingVertical: WP('3'),
  },
  iconStyle: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
  },
  checkBoxStyle: {
    padding: 0,
  },
  txtStyle: {
    color: colors.b2,
    fontFamily: family.Poppins_Regular,
    fontSize: size.normal,
  },
  titleStyle: {
    color: colors.b1,
    fontFamily: family.Poppins_Medium,
    fontSize: size.normal,
  },
  subTitleStyle: {
    color: colors.black,
    fontFamily: family.Poppins_Regular,
    fontSize: size.tiny,
  },
  imageStyle: {
    width: WP('12'),
    height: WP('12'),
    resizeMode: 'contain',
    borderRadius: 50,
    backgroundColor: colors.g2,
  },
  txtView: {
    flexDirection: 'column',
    marginLeft: WP('2'),
    width: '70%',
  },
  mainContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    justifyContent: 'space-between',
    paddingHorizontal: WP('3'),
    paddingVertical: HP('1'),
  },
  subContainer: {
    flexDirection: 'row',
    width: '75%',
    alignItems: 'center',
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
});
