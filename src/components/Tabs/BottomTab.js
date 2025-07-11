import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  FlatList,
  Dimensions,
  Platform,
} from 'react-native';
import React, {useState} from 'react';
import {appIcons, colors, family, HP, size, WP} from '../../shared/exporter';

export const BottomTab = ({state, descriptors, navigation}) => {
  return (
    <View style={styles.container}>
      <FlatList
        numColumns={4}
        bounces={false}
        data={state?.routes}
        renderItem={({item, index}) => {
          const {options} = descriptors[item?.key];
          const label =
            options.tabBarLabel !== undefined
              ? options.tabBarLabel
              : options.title !== undefined
              ? options.title
              : item.name;

          const isFocused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: item.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              // The `merge: true` option makes sure that the params inside the tab screen are preserved
              navigation.navigate({
                name: item.name,
                merge: true,
              });
            }
          };

          const onLongPress = () => {
            navigation.emit({
              type: 'tabLongPress',
              target: item.key,
            });
          };
          return (
            <View style={styles.tabContainer}>
              <View style={[styles.borderStyle]}>
                <TouchableOpacity onPress={onPress} style={styles.aicenter}>
                  <Image
                    source={
                      index === 0 && isFocused
                        ? appIcons.homeIcon
                        : index === 0 && !isFocused
                        ? appIcons.homeWithFillIcon
                        : index === 1 && isFocused
                        ? appIcons.bellIconWithBorder
                        : index === 1 && !isFocused
                        ? appIcons.bellWithoutFill
                        : index === 2 && isFocused
                        ? appIcons.shareWithPerson
                        : index === 2 && !isFocused
                        ? appIcons.shareWithPerson
                        : index === 3 && isFocused
                        ? appIcons.settingsWithBorder
                        : index === 3 && !isFocused
                        ? appIcons.settingsIcon
                        : null
                    }
                    style={[
                      index === 0
                        ? styles.homeImageStyle
                        : index === 1
                        ? styles.notificationsImageStyle
                        : index === 2
                        ? styles.referralsImageStyle
                        : index === 3
                        ? styles.settingsImageStyle
                        : null,
                      {
                        tintColor: isFocused
                          ? index === 2
                            ? colors.black
                            : null
                          : colors.g6,
                      },
                    ]}
                  />
                  <Text
                    style={[
                      styles.textStyle,
                      {
                        color: isFocused ? colors.black : colors.g6,
                      },
                    ]}>
                    {index === 0
                      ? 'Home'
                      : index === 1
                      ? 'Alerts'
                      : index === 2
                      ? 'Referrals'
                      : index === 3
                      ? 'Settings'
                      : null}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    height: Platform.OS === 'ios' ? HP('11') : HP('9'),
    backgroundColor: colors.g9,
    justifyContent: 'center',
  },
  homeImageStyle: {
    height: WP('7'),
    width: WP('7'),
    resizeMode: 'contain',
  },
  notificationsImageStyle: {
    height: WP('7'),
    width: WP('7'),
    resizeMode: 'contain',
  },
  settingsImageStyle: {
    height: WP('8'),
    width: WP('8'),
    resizeMode: 'contain',
  },
  referralsImageStyle: {
    height: WP('8'),
    width: WP('8'),
    resizeMode: 'contain',
  },
  textStyle: {
    fontSize: size.tiny,
    fontFamily: family.Inter_Regular,
    paddingVertical: WP('1'),
  },
  borderStyle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabContainer: {
    width: Dimensions.get('screen').width / 4,
    justifyContent: 'center',
  },
  aicenter: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: HP('1.2'),
  },
});
