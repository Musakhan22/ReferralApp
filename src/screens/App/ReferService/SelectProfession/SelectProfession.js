import React, {useEffect, useState, useCallback} from 'react';
import {useFocusEffect} from '@react-navigation/native';
import {
  FlatList,
  Image,
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {
  AppButton,
  AppHeader,
  Input,
  NothingToDisplay,
  RadioButtonCard,
  RadioButtonPlaceholder,
  TagsCard,
} from '../../../../components';
import {
  SELECTED_PROFESSION,
  SELECT_PROFESSION,
} from '../../../../redux/actions/types';
import {appIcons, HP, WP} from '../../../../shared/exporter';
import styles from './styles';
import {
  getIndustryListRequest,
  searchIndustryRequest,
} from '../../../../redux/actions';

const SelectProfession = ({navigation}) => {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState('');
  const [loader, setLoader] = useState(false);
  const [loading, setLoading] = useState(false);
  const [count, setCount] = useState(10);

  const {token} = useSelector(state => state.auth);
  const {userType} = useSelector(state => state.userType);
  const {industry} = useSelector(state => state.refer);
  const dispatch = useDispatch();

  useFocusEffect(
    useCallback(() => {
      getProfessionsList();
    }, [navigation]),
  );

  useEffect(() => {
    if (search?.length > 0) {
      searchIndustry();
    } else if (search?.length === 0) {
      getProfessionsList();
    }
  }, [search]);

  const getProfessionsList = () => {
    setLoader(true);
    try {
      const cbSuccess = res => {
        setTimeout(() => {
          setLoader(false);
        }, 1000);
      };

      const cbFailure = mes => {
        setLoader(false);
      };

      if (userType) {
        dispatch(getIndustryListRequest(userType, token, cbSuccess, cbFailure));
      }
    } catch (e) {
      alert('catch', e.toString());
      setLoader(false);
    }
  };

  const searchIndustry = () => {
    setLoader(true);
    const cbSuccess = res => {
      setTimeout(() => {
        setLoader(false);
      }, 1000);
    };

    const cbFailure = mes => {
      setTimeout(() => {
        setLoader(false);
      }, 1000);
    };

    dispatch(
      searchIndustryRequest(search, token, userType, cbSuccess, cbFailure),
    );
  };

  const SelectIndustry = item => {
    setSelected(item);
    dispatch({
      type: SELECT_PROFESSION,
      payload: item,
    });
  };

  const onPressNext = () => {
    if (selected) {
      dispatch({
        type: SELECTED_PROFESSION,
        payload: selected,
      });
      setSelected(null);
      navigation.navigate('SelectProfessional');
    } else {
      alert('Select an option to proceed.');
    }
  };

  return (
    <SafeAreaView style={styles.mainContainer}>
      <AppHeader
        title={'Refer A Service'}
        leftIcon
        titleIcon={appIcons.shareWithPerson}
        onPressBack={() => {
          navigation.replace('App');
          setSelected('');
        }}
        contentContainerStyle={styles.contentContainerStyle}
        titleStyle={styles.appHeaderTitle}
        containerStyle={styles.headerContainerStyle}
      />

      <Text style={styles.subTitleTxt}>Choose A Service Professional</Text>
      <Input
        value={search}
        onChangeText={txt => setSearch(txt)}
        placeholder={'Select Industry'}
        inputContainerStyle={styles.inputContainerStyle}
        rightIcon={
          search?.length > 0 ? (
            <TouchableOpacity
              onPress={() => {
                setSearch('');
              }}>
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

      <View style={styles.flatListView}>
        {loader ? (
          <RadioButtonPlaceholder />
        ) : (
          <FlatList
            data={industry?.slice(0, count)}
            // data={industry}
            showsVerticalScrollIndicator={false}
            key={(item, index) => item + index.toString()}
            style={styles.flatlistStyle}
            renderItem={({item, index}) => (
              <RadioButtonCard
                item={item}
                onPress={() => SelectIndustry(item)}
              />
            )}
            ListFooterComponent={
              industry?.length > count ? (
                <TagsCard
                  title={'Load More'}
                  containerStyle={styles.loadMoreBtn}
                  onPress={() => setCount(count + 10)}
                />
              ) : null
            }
            ListEmptyComponent={
              <NothingToDisplay tagLine={'No Result Found'} />
            }
          />
        )}
      </View>

      <AppButton
        title={'Next'}
        onPress={() => onPressNext()}
        buttonStyle={styles.btnStyle}
      />
    </SafeAreaView>
  );
};

export default SelectProfession;
