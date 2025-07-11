import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import AuthStack from '../navigation/stacks/AuthStack';
import Splash from '../screens/Auth/Splash';
import { DrawerNavigator } from './drawer/DrawerNavigator';
import WalkThrough from '../screens/Auth/WalkThrough';

const AppStack = createNativeStackNavigator();

const MainAppNav = () => {
  return (
    <GestureHandlerRootView style={{flex: 1}}>
      <NavigationContainer>
        <AppStack.Navigator
          initialRouteName="Splash"
          screenOptions={{ headerShown: false }}>
          <AppStack.Screen name={'Splash'} component={Splash} />
          <AppStack.Screen name={'WalkThrough'} component={WalkThrough} />
          <AppStack.Screen name={'Auth'} component={AuthStack} />
          <AppStack.Screen name={'App'} component={DrawerNavigator} />
        </AppStack.Navigator>
      </NavigationContainer>
    </GestureHandlerRootView>
  );
};

export default MainAppNav;
