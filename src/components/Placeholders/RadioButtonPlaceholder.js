import React from 'react';
import {View, Text, StyleSheet, FlatList} from 'react-native';
import {
  Placeholder,
  PlaceholderMedia,
  PlaceholderLine,
  Fade,
  ShineOverlay,
} from 'rn-placeholder';
import {colors, WP} from '../../shared/exporter';
import {PlaceholderCount} from '../../shared/utilities/constant';

export const RadioButtonPlaceholder = () => {
  return (
    <FlatList
      data={PlaceholderCount}
      key={(item, index) => item + index.toString()}
      showsVerticalScrollIndicator={false}
      renderItem={({item, index}) => (
        <View style={styles.container}>
          <Placeholder
            Placeholder
            Animation={ShineOverlay}
            Left={props => (
              <PlaceholderMedia isRound={true} style={styles.leftMediaStyle} />
            )}>
            <PlaceholderLine width={WP('15')} style={styles.lineStyle} />
          </Placeholder>
        </View>
      )}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: WP('8'),
    paddingVertical: WP('3'),
  },
  leftMediaStyle: {
    backgroundColor: colors.g13,
    width: WP('3'),
    height: WP('3'),
  },
  lineStyle: {
    marginLeft: WP('3'),
  },
});
