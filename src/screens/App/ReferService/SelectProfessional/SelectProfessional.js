import {useFocusEffect} from '@react-navigation/native';
import React, {useCallback, useState} from 'react';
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
  ProfessionalsPlaceholder,
  RadioButtonCard,
  TagsCard,
} from '../../../../components';
import {getProfessionalList} from '../../../../redux/actions';
import {
  SELECTED_PROFESSIONAL,
  SELECT_PROFESSIONAL,
} from '../../../../redux/actions/types';
import {appIcons, WP} from '../../../../shared/exporter';
import styles from './styles';

const SelectProfessional = ({navigation}) => {
  const [search, setSearch] = useState();
  const [selected, setSelected] = useState();
  const [loading, setLoading] = useState(false);
  const [loader, setLoader] = useState(true);
  const {professionalsList, selectedProfession} = useSelector(
    state => state.refer,
  );
  const {token} = useSelector(state => state.auth);
  const {userType} = useSelector(state => state.userType);
  const dispatch = useDispatch();

  useFocusEffect(
    useCallback(() => {
      getProfessionalsList();
    }, [navigation]),
  );

  const getProfessionalsList = () => {
    setLoader(true);
    const data = new FormData();
    data.append('industry_id', selectedProfession?.id);

    const cbSuccess = res => {
      setTimeout(() => {
        setLoader(false);
      }, 1000);
    };

    const cbFailure = mes => {
      setLoader(false);
    };

    if (userType) {
      dispatch(
        getProfessionalList(
          selectedProfession?.id,
          userType,
          token,
          cbSuccess,
          cbFailure,
        ),
      );
    }
  };

  const SelectIndustry = item => {
    setSelected(item);
    dispatch({
      type: SELECT_PROFESSIONAL,
      payload: item,
    });
  };

  const onPress = () => {
    if (selected) {
      dispatch({
        type: SELECTED_PROFESSIONAL,
        payload: selected,
      });
      setSelected(null);
      navigation.navigate('ProfessionalDetails');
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
        onPressBack={() => navigation.goBack()}
        contentContainerStyle={styles.contentContainerStyle}
        titleStyle={styles.appHeaderTitle}
        containerStyle={styles.headerContainerStyle}
      />

      <Text style={styles.subTitleTxt}>Choose A Service Professional</Text>
      {loader ? (
        <ProfessionalsPlaceholder />
      ) : (
        <FlatList
          data={professionalsList}
          key={(item, index) => item + index.toString()}
          showsVerticalScrollIndicator={false}
          style={styles.flatlistStyle}
          renderItem={({item, index}) => (
            <RadioButtonCard
              item={item}
              isProfessional
              onPress={() => SelectIndustry(item)}
            />
          )}
          ListEmptyComponent={<NothingToDisplay tagLine={'No Result Found'} />}
        />
      )}
      <AppButton
        title={'Start Referral'}
        onPress={() => onPress()}
        buttonStyle={styles.btnStyle}
      />
    </SafeAreaView>
  );
};

export default SelectProfessional;
