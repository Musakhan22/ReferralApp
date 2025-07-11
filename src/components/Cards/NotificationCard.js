import React, {Component, Fragment} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Image,
} from 'react-native';
import {appIcons, colors, family, HP, size, WP} from '../../shared/exporter';
import {Swipeable} from 'react-native-gesture-handler';

export const NotificationCard = ({
  item,
  titleStyle,
  isSwipeable = false,
  onPressDelete,
}) => {
  const renderRightActions = (progress, dragX) => {
    const scale = dragX.interpolate({
      inputRange: [-10, 0],
      outputRange: [1, 0],
      extrapolate: 'clamp',
    });

    return (
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={onPressDelete}
        style={styles.delContainer}>
        <Animated.Image
          source={appIcons.deleteIcon}
          style={[styles.delImageStyle, {transform: [{scale}]}]}
        />
      </TouchableOpacity>
    );
  };

  return (
    <Fragment>
      {isSwipeable ? (
        <Swipeable
          renderRightActions={renderRightActions}
          containerStyle={styles.swipeContainer}>
          <TouchableOpacity style={styles.containerStyle}>
            <Text style={[styles.swipeTxtStyle, titleStyle]}>{item?.body}</Text>
            <Image source={appIcons.doubleTickIcon} style={styles.imgStyle} />
          </TouchableOpacity>
        </Swipeable>
      ) : (
        <TouchableOpacity style={styles.container}>
          <Text style={[styles.txtStyle, titleStyle]}>{item?.body}</Text>
        </TouchableOpacity>
      )}
    </Fragment>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    paddingVertical: HP('1.5'),
    paddingHorizontal: WP('2'),
    marginHorizontal: WP('6'),
    marginVertical: HP('1'),
    borderColor: colors.g2,
    borderWidth: 1,
    borderRadius: 9,
    backgroundColor: colors.white,
  },
  swipeContainer: {
    justifyContent: 'center',
    marginHorizontal: WP('6'),
    marginVertical: HP('1'),
    borderRadius: 9,
    backgroundColor: colors.dim_red,
  },
  containerStyle: {
    justifyContent: 'space-between',
    paddingVertical: HP('1.3'),
    paddingHorizontal: WP('4'),
    borderColor: colors.g2,
    borderWidth: 1,
    borderRadius: 9,
    backgroundColor: colors.white,
    flexDirection: 'row',
    alignItems: 'center',
  },
  txtStyle: {
    fontFamily: family.Poppins_Regular,
    fontSize: size.xsmall,
    color: colors.b2,
  },
  swipeTxtStyle: {
    fontFamily: family.Poppins_Regular,
    fontSize: size.xsmall,
    color: colors.b2,
    width: '90%',
  },
  delContainer: {
    width: WP('12'),
    alignItems: 'center',
    justifyContent: 'center',
  },
  delImageStyle: {
    width: WP('5'),
    height: WP('5'),
    resizeMode: 'contain',
  },
  imgStyle: {
    width: WP('6'),
    height: WP('6'),
    resizeMode: 'contain',
  },
});
