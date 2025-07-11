import {useFocusEffect} from '@react-navigation/native';
import React, {useCallback, useState} from 'react';
import {
  FlatList,
  Platform,
  SafeAreaView,
  Text,
  TouchableOpacity,
  View,
  Image,
} from 'react-native';
import Contacts from 'react-native-contacts';
import {
  check,
  openSettings,
  PERMISSIONS,
  request,
  RESULTS,
} from 'react-native-permissions';
import {AppHeader, ContactCard, Input, Loader} from '../../../components';
import {appIcons} from '../../../shared/exporter';
import styles from './styles';

const type = Platform.OS;
const isIOS14OrLater =
  Platform.OS === 'ios' && parseInt(Platform.Version, 10) >= 14;

const Contact = props => {
  const [search, setSearch] = useState('');
  const [phones, setPhones] = useState('');
  const [selected, setSelected] = useState('');
  const [loading, setLoading] = useState(false);
  const [searchedPhones, setSearchedPhones] = useState('');
  let isPartner = props?.route?.params?.isPartner;

  useFocusEffect(
    useCallback(() => {
      checkContactPermission();
    }, [props.navigation]),
  );

  const checkContactPermission = () => {
    if (type === 'android') {
      check(PERMISSIONS.ANDROID.READ_CONTACTS).then(result => {
        if (result === RESULTS.GRANTED) {
          getContactList();
        } else {
          requestPermission();
        }
      });
    }
    if (type === 'ios') {
      check(PERMISSIONS.IOS.CONTACTS).then(result => {
        if (result === RESULTS.GRANTED) {
          getContactList();
        } else {
          requestPermission();
        }
      });
    }
  };

  const requestPermission = () => {
    if (type === 'android') {
      request(PERMISSIONS.ANDROID.READ_CONTACTS).then(result => {
        if (result === RESULTS.GRANTED) {
          getContactList();
        } else {
          openSettings().catch(() => {});
        }
      });
    }
    if (type === 'ios') {
      request(PERMISSIONS.IOS.CONTACTS).then(result => {
        if (result === RESULTS.GRANTED) {
          getContactList();
        } else {
          openSettings().catch(() => {});
        }
      });
    }
  };

  const getContactList = () => {
    setLoading(true);
    const data = [];
    let id = 0;
    Contacts.getAll().then(phone => {
      phone.map(num => {
        let user = {
          id: id,
          name:
            type === 'android'
              ? num?.displayName
              : num?.givenName + ' ' + num?.familyName,
          phoneNumber: num?.phoneNumbers[0]?.number,
          image: num?.thumbnailPath,
          selected: false,
          initials:
            type === 'android'
              ? num?.displayName?.charAt(0).toUpperCase()
              : num?.givenName?.charAt(0).toUpperCase(),
        };
        if (num?.phoneNumbers.length > 0) {
          data.push(user);
        }
        id++;
      });
    });

    setTimeout(() => {
      setPhones(data);
      setLoading(false);
    }, 5000);
  };

  const onContactPress = item => {
    setSelected(item);
    if (search?.length > 0) {
      setSearchedPhones(
        searchedPhones.map(obj =>
          obj.id === item?.id
            ? {...obj, selected: true}
            : {...obj, selected: false},
        ),
      );
    }
    setPhones(
      phones.map(obj =>
        obj.id === item?.id
          ? {...obj, selected: true}
          : {...obj, selected: false},
      ),
    );
  };

  const onPressDone = () => {
    if (selected) {
      props.navigation.navigate('ReferPartner', {item: selected});
      setSelected(null);
    } else {
      alert('Select an Option.');
    }
  };

  const handleContactSearch = txt => {
    setSearch(txt);
    if (txt?.length > 0) {
      setSearchedPhones(
        phones?.filter(obj =>
          obj?.name?.toLowerCase().includes(txt?.toLowerCase()),
        ),
      );
    } else {
      setSearchedPhones([]);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <AppHeader
        isAppName
        leftIcon={appIcons.backArrow}
        rightIcon={appIcons.menuIcon}
        containerStyle={styles.containerStyle}
        contentContainerStyle={styles.contentContainerStyle}
        onPressBack={() => props.navigation.goBack()}
        onPressMenu={() => props.navigation.openDrawer()}
      />
      <View style={styles.headingView}>
        <View style={styles.rowStyle}>
          <Text style={styles.contactTxt}>Contact List</Text>
          {Platform.OS === 'ios' && isIOS14OrLater && (
            <TouchableOpacity onPress={() => openSettings().catch(() => {})}>
              <Image source={appIcons.settingsIcon} style={styles.iconStyle} />
            </TouchableOpacity>
          )}
        </View>
        <TouchableOpacity style={styles.doneBtn} onPress={() => onPressDone()}>
          <Text style={styles.doneTxt}>Done</Text>
        </TouchableOpacity>
      </View>
      <Input
        value={search}
        placeholder="Search Contact"
        onChangeText={txt => handleContactSearch(txt)}
        inputContainerStyle={styles.inputContainerStyle}
        rightIcon={
          search?.length > 0 ? (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Image
                source={appIcons.closeIcon}
                style={styles.closeIconStyle}
              />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity>
              <Image source={appIcons.search} style={styles.searchIconStyle} />
            </TouchableOpacity>
          )
        }
      />
      {(
        search?.length > 0 ? searchedPhones?.length > 0 : phones?.length > 0
      ) ? (
        <FlatList
          data={search?.length > 0 ? searchedPhones : phones}
          renderItem={({item, index}) => (
            <ContactCard
              item={item}
              index={index}
              onPress={() => onContactPress(item)}
            />
          )}
        />
      ) : !loading ? (
        <View style={styles.contactView}>
          <Text style={styles.noContactTxt}>No Contacts Found</Text>
        </View>
      ) : null}
      {loading && (
        <Loader
          loading={loading}
          tagline={'Please wait loading contacts ... '}
        />
      )}
    </SafeAreaView>
  );
};

export default Contact;
