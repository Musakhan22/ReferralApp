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

export const RepSettingsPlaceholder = () => {
  return (
    <View style={styles.container}>
      <Placeholder
        Placeholder
        Animation={ShineOverlay}
        Left={props => (
          <Fragment>
            <PlaceholderMedia style={styles.imageMediaStyle} />
          </Fragment>
        )}>
        <PlaceholderLine
          width={WP('10')}
          style={[styles.lineStyle, {marginTop: WP('3.5')}]}
        />
        <PlaceholderLine width={WP('20')} style={styles.lineStyle} />
        <PlaceholderLine width={WP('10')} style={styles.lineStyle} />
        <PlaceholderLine width={WP('20')} style={styles.lineStyle} />
      </Placeholder>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: WP('4'),
    paddingVertical: WP('3'),
    alignItems: 'center',
  },
  lineStyle: {
    marginLeft: HP('3'),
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
