import React from 'react';
import {TouchableOpacity, View, Text, Image, StyleSheet} from 'react-native';
import {appIcons, colors, family, HP, size, WP} from '../../shared/exporter';

export const MyPartnerCard = ({
  user,
  icon,
  iconStyle,
  typeStyle,
  nameStyle,
  onPress,
  containerStyle,
}) => {
  return (
    <TouchableOpacity
      style={[styles.container, {...containerStyle}]}
      onPress={onPress}>
      <View style={styles.txtContainer}>
        <Text style={[styles.typeStyle, typeStyle]}>
          {user.partner_industry?.name || user.type}:{' '}
        </Text>
        <Text style={[styles.nameStyle, nameStyle]}>
          {user?.partner_name || user.name}
        </Text>
      </View>
      <TouchableOpacity onPress={onPress} style={styles.btnStyle}>
        <Image
          source={icon ? icon : appIcons.shareWithPerson}
          style={[styles.iconStyle, iconStyle]}
        />
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  iconStyle: {
    width: WP('8'),
    height: WP('8'),
    resizeMode: 'contain',
  },
  typeStyle: {
    fontSize: size.xsmall,
    fontFamily: family.Poppins_Medium,
    color: colors.g5,
  },
  nameStyle: {
    fontSize: size.normal,
    fontFamily: family.Poppins_SemiBold,
    color: colors.dark_blue,
  },
  txtContainer: {
    flexDirection: 'row',
  },
  container: {
    borderWidth: 1,
    borderColor: colors.g2,
    borderRadius: 9,
    paddingHorizontal: WP('2'),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  btnStyle: {
    padding: HP('1'),
  },
});
