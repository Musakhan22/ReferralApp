import React from 'react';
import {Platform, StyleSheet} from 'react-native';
import {createDrawerNavigator} from '@react-navigation/drawer';
import {DrawerContent} from '../../components';
import MainFlow from '../BottomTabs';
import PrivacyPolicy from '../../screens/App/PrivacyPolicy';
import FAQ from '../../screens/App/FAQ';

const Drawer = createDrawerNavigator();

export const DrawerNavigator = ({route}) => {
  return (
    <Drawer.Navigator
      drawerContent={props => <DrawerContent {...props} />}
      drawerStyle={styles.drawer}
      screenOptions={styles.drawer}
      initialRouteName="App">
      <Drawer.Screen name="App" component={MainFlow} />
      <Drawer.Screen name="PrivacyPolicy" component={PrivacyPolicy} />
      <Drawer.Screen name="FAQ" component={FAQ} />
    </Drawer.Navigator>
  );
};

export const styles = StyleSheet.create({
  drawer: {
    headerShown: false,
    drawerStyle: {
      width: '80%',
    },
    drawerPosition: 'right',
  },
});
