import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {Switch} from 'react-native-switch';
import {colors, family, HP, size, WP} from '../../shared/exporter';

export const ToggleCard = ({
  toggleValue,
  onChangeValue,
  leftTitle,
  rightTitle,
  titleStyle,
}) => {
  return (
    <View style={styles.container}>
      <Text style={[styles.titleStyle, titleStyle]}>{leftTitle}</Text>
      <Switch
        value={toggleValue}
        onValueChange={onChangeValue}
        circleSize={20}
        barHeight={WP('6')}
        circleBorderWidth={0}
        backgroundActive={colors.g11}
        backgroundInactive={colors.blue}
        circleActiveColor={colors.blue}
        circleInActiveColor={colors.white}
        changeValueImmediately={true}
        innerCircleStyle={styles.innerCircleStyle}
        renderActiveText={false}
        renderInActiveText={false}
        switchLeftPx={1.8}
        switchRightPx={1.8}
        switchWidthMultiplier={2.5}
        switchBorderRadius={30}
      />
      <Text style={[styles.titleStyle, titleStyle]}>{rightTitle}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: HP('4'),
  },
  innerCircleStyle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleStyle: {
    fontFamily: family.Poppins_Medium,
    fontSize: size.normal,
    color: colors.black,
    paddingHorizontal: WP('2'),
  },
});
