import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Image} from 'react-native';
import {CheckBox} from 'react-native-elements';
import LinearGradient from 'react-native-linear-gradient';
import {appIcons, colors, family, HP, size, WP} from '../../shared/exporter';

export const TypeCard = ({item, onPress, iconStyle}) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <LinearGradient colors={colors.blueGradient2} style={styles.viewStyle}>
        <Image source={item?.icon} style={item?.style} />
        <Text style={styles.titleStyle}>{item?.title}</Text>
      </LinearGradient>
      <CheckBox
        checked={item?.selected}
        checkedIcon={
          <Image source={appIcons.checkTickIcon} style={styles.iconStyle} />
        }
        uncheckedIcon={
          <Image
            source={appIcons.toggleUnchecked}
            style={styles.uncheckedIconStyle}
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
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  viewStyle: {
    width: WP('35'),
    height: WP('35'),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 19,
  },
  iconStyle: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
  },
  checkBoxStyle: {
    padding: 0,
  },
  iconStyle: {
    width: WP('5'),
    height: WP('5'),
    resizeMode: 'contain',
  },
  iconImageStyle: {
    width: WP('10'),
    height: WP('10'),
    resizeMode: 'contain',
  },
  uncheckedIconStyle: {
    width: WP('5'),
    height: WP('5'),
    resizeMode: 'contain',
    tintColor: colors.blue,
  },
  titleStyle: {
    color: colors.white,
    fontFamily: family.Montserrat_SemiBold,
    fontSize: size.normal,
    paddingVertical: HP('1'),
  },
});
