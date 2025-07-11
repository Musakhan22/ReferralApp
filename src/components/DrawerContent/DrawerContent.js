import React, { useState } from 'react';
import {
  Alert,
  FlatList,
  Image,
  SafeAreaView,
  StyleSheet,
} from 'react-native';
import { ListItem } from 'react-native-elements';
import { useDispatch, useSelector } from 'react-redux';
import {
  deleteAccountRequest,
  destoryFcmTokenRequest,
  logoutCompanyRequest,
  logoutRepRequest,
} from '../../redux/actions';
import {
  appIcons,
  appImages,
  colors,
  family,
  HP,
  size,
  WP,
} from '../../shared/exporter';
import { DrawerHeader } from '../Header/DrawerHeader';
import { Loader } from '../Loader/Loader';

const DrawerContent = props => {
  const { navigation } = props;
  const { userType } = useSelector(state => state.userType);
  const { token } = useSelector(state => state.auth);
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(false);

  const [options, setOptions] = useState([
    {
      id: 0,
      title: 'Privacy & Policy',
      icon: appIcons.questionIcon,
    },
    {
      id: 1,
      title: 'FAQ\'S',
      icon: appIcons.informationIcon,
    },
    {
      id: 2,
      title: 'Delete Account',
      icon: appIcons.deleteUser,
    },
    {
      id: 3,
      title: 'Logout',
      icon: appIcons.logoutIcon,
    },
  ]);

  const itemPressed = item => {
    switch (item.id) {
      case 0:
        navigation.navigate('PrivacyPolicy');
        break;
      case 1:
        navigation.navigate('FAQ');
        break;
      case 2:
        deleteAccount();
        break;
      case 3:
        logout();
        break;
      default:
        return;
    }
  };

  const renderItem = ({ item, index }) => {
    return (
      <ListItem
        onPress={() => itemPressed(item)}
        underlayColor={'transparent'}
        key={index}
        containerStyle={styles.renderStyle}>
        <Image
          source={item.icon}
          style={item?.id !== 3 ? styles.coloredImgStyle : styles.imgStyle}
          resizeMode="contain"
        />
        <ListItem.Content>
          <ListItem.Title style={styles.titleStyl}>{item.title}</ListItem.Title>
        </ListItem.Content>
      </ListItem>
    );
  };

  const logout = () => {
    try {
      setLoading(true);
      navigation.closeDrawer();

      const cbSuccess = res => {
        if (userType === 'Company') {
          dispatch({
            type: 'LOGOUT_COMPANY_SUCCESS',
          });
         } else{
        dispatch({
          type: 'LOGOUT_REP_SUCCESS',
        });
        }
        setTimeout(() => {
          destoryFcmToken();
        }, 1000);
      };

      const cbFailure = mes => {
        setLoading(false);
        alert('Failed to Logout. Please Try Again!');
      };
      if (userType === 'Company') {
        dispatch(logoutCompanyRequest(token, cbSuccess, cbFailure));
      } else {
        dispatch(logoutRepRequest(token, cbSuccess, cbFailure));
      }
    } catch (error) {
      setLoading(false);
      alert('Failed to Logout. Please Try Again!');
    }
  };

  const deleteAccount = () => {
    navigation.closeDrawer();
    setTimeout(() => {
      Alert.alert(
        'Delete Account',
        'Are you sure you want to delete the account?',
        [
          {
            text: 'Ok',
            onPress: () => deleteAccountConfirmed(),
          },
          {
            text: 'Cancel',
            onPress: () => { },
          },
        ],
      );
    }, 1500);
  };

  const deleteAccountConfirmed = () => {
    try {
      setLoading(true);

      const cbSuccess = res => {
        setTimeout(() => {
          setLoading(false);
          navigation.replace('Auth');
        }, 1500);
      };

      const cbFailure = mes => {
        setTimeout(() => {
          setLoading(false);
          alert('Failed to Delete Account. Please Try Again!');
        }, 1500);
      };

      dispatch(deleteAccountRequest(token, userType, cbSuccess, cbFailure));
    } catch (e) {
      setLoading(false);
    }
  };

  const destoryFcmToken = () => {
    try {
      const cbSuccess = res => {
        setTimeout(() => {
          setLoading(false);
          navigation.replace('Auth');
        }, 1500);
      };

      const cbFailure = mes => {
        setTimeout(() => {
          setLoading(false);
          navigation.replace('Auth');
        }, 1500);
      };

      dispatch(destoryFcmTokenRequest(token, userType, cbSuccess, cbFailure));
    } catch (e) {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.main}>
      <DrawerHeader onPressClose={() => navigation.closeDrawer()} />

      <FlatList
        data={options}
        keyExtractor={(item, index) => item + index.toString()}
        renderItem={renderItem}
      />

      <Image source={appImages.appName} style={styles.appName} />

      <Loader loading={loading} tagline={'Please wait ...'} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: colors.white,
    justifyContent: 'space-between',
    flexDirection: 'column',
  },
  imgStyle: {
    width: WP('6'),
    height: WP('6'),
    resizeMode: 'contain',
    tintColor: colors.g5,
  },
  coloredImgStyle: {
    width: WP('6'),
    height: WP('6'),
    resizeMode: 'contain',
    tintColor: colors.blue,
  },
  renderStyle: {
    paddingHorizontal: WP('5'),
    paddingVertical: WP('1'),
    margin: 0,
    backgroundColor: colors.white,
  },
  titleStyl: {
    fontFamily: family.Poppins_Medium,
    color: colors.g5,
    fontSize: size.normal,
    marginVertical: HP('1'),
  },
  appTxtStyle: {
    position: 'absolute',
    bottom: HP('5'),
    alignSelf: 'center',
    fontFamily: family.Montserrat_SemiBold,
    fontSize: size.xxlarge,
    color: colors.b1,
  },
  appName: {
    width: WP('40'),
    height: WP('12'),
    resizeMode: 'contain',
    alignSelf: 'center',
  },
});

export { DrawerContent };
