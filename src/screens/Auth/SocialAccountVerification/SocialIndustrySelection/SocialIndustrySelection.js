import {useFocusEffect} from '@react-navigation/native';
import React, {useCallback, useState} from 'react';
import {
  FlatList,
  Image,
  SafeAreaView,
  TouchableOpacity,
  View,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {
  AppButton,
  AuthHeader,
  Input,
  RadioButtonCard,
  RadioButtonPlaceholder,
  TagsCard,
} from '../../../../components';
import {
  getCurrentUserDetails,
  getIndustryListRequest,
  selectIndustryRequest,
} from '../../../../redux/actions';
import {
  SELECT_PROFESSION,
  SIGNUP_COMPANY_FAILURE,
} from '../../../../redux/actions/types';
import {appIcons} from '../../../../shared/exporter';
import styles from './styles';

const SocialIndustrySelection = ({navigation}) => {
  const {industry} = useSelector(state => state.refer);
  const {token} = useSelector(state => state.auth);
  const {userType} = useSelector(state => state.userType);
  const dispatch = useDispatch();

  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState('');
  const [loading, setLoading] = useState(false);
  const [loader, setLoader] = useState(false);
  const [count, setCount] = useState(10);

  useFocusEffect(
    useCallback(() => {
      getProfessionsList();
    }, []),
  );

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

      dispatch(getIndustryListRequest(userType, token, cbSuccess, cbFailure));
    } catch (e) {
      alert('catch', e.toString());
      setLoader(false);
    }
  };

  const selectIndustry = item => {
    setSelected(item);
    dispatch({
      type: SELECT_PROFESSION,
      payload: item,
    });
  };

  const donePressed = () => {
    if (selected) {
      setLoading(true);

      const data = new FormData();
      data.append('industry_id', selected?.id);

      const cbSuccess = res => {
        setLoading(false);
        setSelected(null);
        if (userType === 'Company') {
          navigation.navigate('Subscription');
        } else {
          getDetails();
          // navigation.navigate('Login');
          // dispatch({type: SIGNUP_COMPANY_FAILURE});
        }
      };

      const cbFailure = mes => {
        setLoading(false);
        alert('Try Again ...');
      };

      dispatch(
        selectIndustryRequest(data, userType, token, cbSuccess, cbFailure),
      );
    } else {
      alert('Please Select Industry to Proceed');
    }
  };

  const getDetails = () => {
    const cbSuccess = res => {
      navigation.replace('App');
    };

    const cbFailure = mes => {
    };

    dispatch(getCurrentUserDetails(token, cbSuccess, cbFailure));
  };

  return (
    <SafeAreaView style={styles.mainContainer}>
      <AuthHeader
        title={'Select your Industry'}
        containerStyle={styles.headerStyle}
      />

      <Input
        value={search}
        onChangeText={txt => setSearch(txt)}
        placeholder={'Select Industry'}
        inputContainerStyle={styles.inputContainerStyle}
        rightIcon={
          search?.length > 0 ? (
            <TouchableOpacity onPress={() => setSearch(null)}>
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
            showsVerticalScrollIndicator={false}
            key={(item, index) => item + index.toString()}
            style={styles.flatlistStyle}
            renderItem={({item, index}) => (
              <RadioButtonCard
                item={item}
                onPress={() => selectIndustry(item)}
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
          />
        )}
      </View>

      <AppButton
        title={'Done'}
        onPress={donePressed}
        buttonStyle={styles.btnStyle}
        disabled={loading}
        loading={loading}
      />
    </SafeAreaView>
  );
};

export default SocialIndustrySelection;
