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

export const InvitationsPlaceholder = () => {
  return (
    <FlatList
      data={[1, 3, 2, 4]}
      key={(item, index) => item + index.toString()}
      renderItem={({item, index}) => (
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
            <View style={styles.btnView}>
              <PlaceholderLine width={WP('5')} style={styles.btnLineStyle} />
              <PlaceholderLine width={WP('5')} style={styles.btnLineStyle} />
            </View>
          </Placeholder>
        </View>
      )}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: colors.g17,
    marginHorizontal: WP('6'),
    borderRadius: 5,
    marginVertical: WP('2'),
  },
  lineStyle: {
    margin: HP('2'),
    marginVertical: WP('1.5'),
    backgroundColor: colors.g14,
  },
  btnLineStyle: {
    marginHorizontal: HP('0.5'),
    marginVertical: WP('1.5'),
    backgroundColor: colors.g14,
  },
  imageMediaStyle: {
    backgroundColor: colors.g14,
    width: WP('27'),
    height: '100%',
    alignSelf: 'center',
  },
  btnView: {
    flexDirection: 'row-reverse',
    marginHorizontal: HP('2'),
  },
});
