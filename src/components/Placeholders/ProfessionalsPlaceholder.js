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

export const ProfessionalsPlaceholder = () => {
  return (
    <FlatList
      data={[1, 2, 3, 4, 5, 6]}
      key={(item, index) => item + index.toString()}
      showsVerticalScrollIndicator={false}
      renderItem={({item, index}) => (
        <View style={styles.container}>
          <Placeholder
            Placeholder
            Animation={ShineOverlay}
            Left={props => (
              <Fragment>
                <PlaceholderMedia
                  isRound={true}
                  style={styles.leftMediaStyle}
                />
                <PlaceholderMedia style={styles.imageMediaStyle} />
              </Fragment>
            )}>
            <PlaceholderLine
              width={WP('15')}
              style={[styles.lineStyle, {marginTop: WP('3')}]}
            />
            <PlaceholderLine width={WP('8')} style={styles.lineStyle} />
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
    alignItems: 'center',
  },
  leftMediaStyle: {
    backgroundColor: colors.g13,
    width: WP('3'),
    height: WP('3'),
    alignSelf: 'center',
  },
  lineStyle: {
    marginLeft: WP('3'),
  },
  imageMediaStyle: {
    backgroundColor: colors.g13,
    width: WP('12'),
    height: WP('12'),
    borderRadius: WP('12'),
    alignSelf: 'center',
    marginLeft: WP('2'),
  },
});
