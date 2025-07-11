import React, {Fragment} from 'react';
import {View, Text, StyleSheet, FlatList} from 'react-native';
import {
  Placeholder,
  PlaceholderMedia,
  PlaceholderLine,
  Fade,
  ShineOverlay,
} from 'rn-placeholder';
import {colors, HP, WP} from '../../shared/exporter';
import {PlaceholderCount} from '../../shared/utilities/constant';

export const PrivacyPlaceholder = () => {
  return (
    <FlatList
      data={[1, 2, 3]}
      key={(item, index) => item + index.toString()}
      renderItem={({item, index}) => (
        <Placeholder Animation={ShineOverlay} style={styles.container}>
          <PlaceholderLine width={WP('150')} style={styles.lineStyle} />
          <PlaceholderLine width={WP('150')} style={styles.lineStyle} />
          <PlaceholderLine width={WP('150')} style={styles.lineStyle} />
          <PlaceholderLine width={WP('150')} style={styles.lineStyle} />
          <PlaceholderLine width={WP('10')} style={styles.lineStyle} />
        </Placeholder>
      )}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: WP('3'),
    alignItems: 'center',
    width: '100%',
  },
  lineStyle: {
    marginVertical: WP('1.5'),
  },
  imageMediaStyle: {
    backgroundColor: colors.g13,
    width: WP('27'),
    height: WP('27'),
    borderRadius: 25,
    alignSelf: 'center',
    marginLeft: WP('2'),
  },
});
