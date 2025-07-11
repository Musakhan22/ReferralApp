import React from 'react';
import {Image, View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import {appIcons, colors, WP, HP, family, size} from '../../shared/exporter';
import {default_img} from '../../shared/utilities/constant';

export const MyTeamCard = ({
  user,
  titleStyle,
  subTitleStyle,
  containerStyle,
  onPress,
}) => {
  return (
    <TouchableOpacity
      style={[
        styles.container,
        containerStyle,
        {justifyContent: 'space-between', marginVertical: HP('1')},
      ]}
      onPress={onPress}>
      <View style={styles.container}>
        <Image
          source={{
            uri: !!user.image ? user.image : default_img,
          }}
          style={styles.imageStyle}
        />
        <View style={styles.txtContainer}>
          <Text style={styles.titleStyle}>{user?.name}</Text>
          <Text style={styles.subTitleStyle}>{user?.phone_number}</Text>
        </View>
      </View>
      <TouchableOpacity style={styles.btnStyle} onPress={onPress}>
        <Image source={appIcons.arrowIcon} style={styles.iconStyle} />
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  imageStyle: {
    width: 50,
    height: 50,
    borderRadius: 50,
    backgroundColor: colors.g9,
  },
  iconStyle: {
    width: WP('6'),
    height: WP('6'),
    resizeMode: 'contain',
    transform: [{rotate: '-90deg'}],
    tintColor: colors.g1,
  },
  txtContainer: {
    marginLeft: HP('1'),
  },
  btnStyle: {
    padding: 5,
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
});
