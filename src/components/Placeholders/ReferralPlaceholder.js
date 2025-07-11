import React, {Fragment} from 'react';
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

export const ReferralPlaceholder = ({array}) => {
  return (
    <FlatList
      data={array}
      key={(item, index) => item + index.toString()}
      showsVerticalScrollIndicator={false}
      renderItem={({item, index}) => (
        <View style={styles.container}>
          <Placeholder
            Placeholder
            Animation={ShineOverlay}
            Right={props => (
              <Fragment>
                <PlaceholderMedia style={styles.imageMediaStyle} />
              </Fragment>
            )}>
            <PlaceholderLine
              width={WP('15')}
              style={[styles.lineStyle, {marginTop: WP('3')}]}
            />
            <PlaceholderLine width={WP('15')} style={styles.lineStyle} />
          </Placeholder>
        </View>
      )}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: WP('5'),
    marginVertical: WP('3'),
    padding: WP('2'),
    alignItems: 'center',
    borderRadius: 15,
    backgroundColor: colors.g3,
  },
  lineStyle: {
    marginLeft: WP('3'),
    backgroundColor: colors.g13,
  },
  imageMediaStyle: {
    backgroundColor: colors.g13,
    width: WP('8'),
    height: WP('8'),
    borderRadius: WP('8'),
    alignSelf: 'center',
    marginLeft: WP('2'),
  },
});
