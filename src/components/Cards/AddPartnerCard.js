import React from 'react';
import {View, Text, StyleSheet, ActivityIndicator} from 'react-native';
import {colors, family, HP, size, WP} from '../../shared/exporter';
import {Switch} from 'react-native-switch';

export const AddPartnerCard = ({toggleValue, onValueChange, loading}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.txtStyle}>Add To My Partners</Text>
      {loading ? (
        <ActivityIndicator size={'small'} color={colors.blue} />
      ) : (
        <Switch
          value={toggleValue}
          onValueChange={onValueChange}
          circleSize={10}
          barHeight={20}
          circleBorderWidth={0}
          backgroundActive={colors.blue}
          backgroundInactive={colors.g11}
          circleActiveColor={colors.white}
          circleInActiveColor={colors.white}
          changeValueImmediately={true}
          innerCircleStyle={{
            alignItems: 'center',
            justifyContent: 'center',
          }}
          renderActiveText={false}
          renderInActiveText={false}
          switchLeftPx={1.5}
          switchRightPx={1.5}
          switchWidthMultiplier={3.2}
          switchBorderRadius={30}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: colors.g3,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: HP('1.5'),
    paddingHorizontal: WP('3'),
    marginHorizontal: WP('5'),
    marginVertical: HP('1'),
    borderRadius: 15,
  },
  toggleStyle: {
    width: WP('10'),
    height: WP('1'),
  },
  txtStyle: {
    fontSize: size.xsmall,
    fontFamily: family.Poppins_Medium,
    color: colors.g5,
  },
});
