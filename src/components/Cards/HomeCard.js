import React, {Fragment} from 'react';
import {View, Text, Image, StyleSheet, Dimensions} from 'react-native';
import {TouchableOpacity} from 'react-native-gesture-handler';
import {
  appIcons,
  appImages,
  colors,
  family,
  HP,
  size,
  WP,
} from '../../shared/exporter';

const dimension = Dimensions.get('screen');

export const HomeCard = ({
  title,
  subTitle,
  icon,
  style,
  withOverlap,
  onPress,
}) => {
  return (
    <Fragment>
      {withOverlap ? (
        <View style={styles.overlapContainer}>
          <View
            style={[
              styles.box,
              {
                transform: [{rotate: '-1.5deg'}],
              },
            ]}></View>
          <View style={styles.mainBox}>
            <View style={styles.txtContainer}>
              <View style={styles.txtView}>
                <Text style={styles.textTitle}>Refer a Service</Text>
                <Text style={styles.textSubTitle}>
                  Recommend a Service Professional
                </Text>
              </View>
              <TouchableOpacity onPress={onPress}>
                <Image
                  source={appIcons.homeForwardIcon}
                  style={styles.forwardIconStyle}
                />
              </TouchableOpacity>
            </View>

            <Image source={appImages.person} style={styles.imageStyle} />
          </View>
        </View>
      ) : (
        <View style={styles.simpleContainer}>
          <Text style={styles.title16}>{title}</Text>
          <TouchableOpacity onPress={onPress}>
            <Image source={icon} style={styles.iconStyle} />
          </TouchableOpacity>
        </View>
      )}
    </Fragment>
  );
};

const styles = StyleSheet.create({
  overlapContainer: {
    flexDirection: 'row',
    paddingVertical: HP('1'),
  },
  box: {
    height: WP('42'),
    width: dimension.width / 1.15,
    borderRadius: 15,
    backgroundColor: colors.light_blue,
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: colors.blue,
    borderWidth: 2,
    marginHorizontal: WP('4'),
    right: WP(-2.5),
  },
  mainBox: {
    height: WP('42'),
    width: dimension.width / 1.11,
    borderRadius: 15,
    backgroundColor: colors.b1,
    left: WP(-90),
    bottom: -8.5,
    borderColor: '#23A3DA',
    borderWidth: 4,
    flexDirection: 'row',
  },
  txtView: {
    width: WP('60'),
  },
  textTitle: {
    fontSize: size.h5,
    fontFamily: family.Karla_Bold,
    color: colors.blue,
  },
  textSubTitle: {
    fontSize: size.xsmall,
    fontFamily: family.Inter_Regular,
    color: colors.blue,
  },
  txtContainer: {
    width: '75%',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    flexDirection: 'column',
    marginLeft: HP('1.5'),
    marginTop: HP('1.5'),
  },
  simpleContainer: {
    backgroundColor: colors.b1,
    height: WP('32'),
    width: WP('42.5'),
    borderRadius: 15,
    borderColor: colors.blue,
    borderWidth: 4,
    flexDirection: 'column',
    padding: HP('1.5'),
    justifyContent: 'space-between',
  },
  title16: {
    fontSize: size.normal,
    color: colors.blue,
    fontFamily: family.Karla_Medium,
  },
  imageStyle: {
    width: WP('26'),
    height: WP('60'),
    right: WP('7'),
    bottom: WP('-13'),
    resizeMode: 'contain',
    alignSelf: 'flex-end',
  },
  iconStyle: {
    width: 50,
    height: 53,
    resizeMode: 'contain',
    alignSelf: 'flex-end',
  },
  forwardIconStyle: {
    width: WP('18'),
    height: WP('18'),
    resizeMode: 'contain',
  },
});
