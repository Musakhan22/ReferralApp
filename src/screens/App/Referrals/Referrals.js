import React, { Fragment, useCallback, useEffect, useState } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  Image,
  TouchableOpacity,
  FlatList,
  Alert,
} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import {
  AppButton,
  AppHeader,
  AssignReceivedRefCard,
  FilterModal,
  Loader,
  NothingToDisplay,
  ReceivedReferralCard,
  ReferralPlaceholder,
  SentReferralCard,
  SortReferrals,
  TagsCard,
} from '../../../components';
import { appIcons, appImages, colors, family } from '../../../shared/exporter';
import styles from './styles';
import { Dropdown } from 'react-native-element-dropdown';
import { Icon } from 'react-native-elements';
import { App_Name, dropDownOptions } from '../../../shared/utilities/constant';
import { useDispatch, useSelector } from 'react-redux';
import {
  CLEAR_FILTER,
  RECEIVED_REFERRAL_C0MPANY,
  REMOVE_SELECTED_TAG,
  SENT_REFERRAL_C0MPANY,
} from '../../../redux/actions/types';
import {
  getFilterReferralsRequest,
  getReceivedReferralsRequest,
  getSentReferralsRequest,
  logoutCompanyRequest,
  logoutRepRequest,
  searchReceivedReferrals,
  sortReceivedReferralsRequest,
  updateReferralsStatusRequest,
} from '../../../redux/actions';
import { useFocusEffect } from '@react-navigation/native';
import {
  LOGOUT_COMPANY_SUCCESS,
  LOGOUT_REP_SUCCESS,
} from '../../../redux/actions/types';

const Referrals = props => {
  const [value, setValue] = useState('Sent Referrals');
  const [showFilter, setShowFilter] = useState(false);
  const [selectedItem, setSelectedItem] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loader, setLoader] = useState(false);
  const [loadingStatus, setLoadingStatus] = useState(false);
  const [loadingNote, setLoadingNote] = useState(false);
  const [sort, setSort] = useState(false);
  const [selectedSort, setSelectedSort] = useState(null);
  const [note, setNote] = useState('');
  const [selectedFilter, setSelectedFilter] = useState([]);
  const [onToggole, setOnToggole] = useState(false);

  const { token } = useSelector(state => state.auth);
  const { userType } = useSelector(state => state.userType);
  const { filter } = useSelector(state => state.filter);

  const { sentReferrals, receivedReferrals } = useSelector(
    state => state.referrals,
  );

  const dispatch = useDispatch();
  let params = props?.route?.params?.isScreen;

  useEffect(() => {
    if (value === 'Received Referrals') {
      filterTags();
    }
  }, [filter, showFilter]);

  useEffect(() => {
    if (selectedSort !== null) {
      sortData();
    }
  }, [selectedSort]);

  useFocusEffect(
    useCallback(() => {
      if (value === 'Received Referrals') {
        getReceivedReferrals();
      }
      if (value === 'Sent Referrals') {
        getSentReferrals();
      }
    }, [value, props?.navigation]),
  );
  const filterTags = () => {
    let array = [];
    array = filter?.filter(obj => obj?.selected === true);
    setSelectedFilter(array);

    if (array?.length > 0) {
      setSelectedItem(true);
      setLoading(true);

      const data = new FormData();
      array.map(obj => data?.append('status[]', obj?.value));

      const cbSuccess = res => {
        setTimeout(() => {
          setLoading(false);
        }, 1500);
      };

      const cbFailure = mes => {
        setTimeout(() => {
          setLoading(false);
        }, 1500);
      };

      dispatch(
        getFilterReferralsRequest(data, token, userType, cbSuccess, cbFailure),
      );
    } else {
      setSelectedItem(false);
      getReceivedReferrals();
    }
  };

  const getReceivedReferrals = () => {
    setLoading(true);

    const cbSuccess = res => {
      setTimeout(() => {
        setLoading(false);
      }, 1500);
    };

    const cbFailure = mes => {
      if (
        mes?.message ===
        'For receiving referrals you should belongs to a company'
      ) {
        setValue(null);
      }
      setTimeout(() => {
        setLoading(false);
      }, 1500);
    };

    dispatch(
      getReceivedReferralsRequest(token, userType, cbSuccess, cbFailure),
    );
  };

  const getSentReferrals = () => {
    setLoading(true);

    const cbSuccess = res => {
      setTimeout(() => {
        setLoading(false);
      }, 1500);
    };

    const cbFailure = mes => {
      setTimeout(() => {
        setLoading(false);
      }, 1500);
    };

    dispatch(getSentReferralsRequest(token, userType, cbSuccess, cbFailure));
  };

  const sortData = () => {
    setLoading(true);
    dispatch({
      type: CLEAR_FILTER,
    });

    const cbSuccess = res => {
      setTimeout(() => {
        setLoading(false);
      }, 1500);
    };

    const cbFailure = mes => {
      setTimeout(() => {
        setLoading(false);
      }, 1500);
    };

    setTimeout(() => {
      dispatch(
        sortReceivedReferralsRequest(
          selectedSort?.value,
          token,
          userType,
          cbSuccess,
          cbFailure,
        ),
      );
    }, 2000);
  };

  const renderItem = item => {
    return (
      <View style={styles.itemStyle}>
        <Text style={styles.textItemStyle}>{item.label}</Text>
      </View>
    );
  };

  const onToggleR_referral = item => {
    dispatch({
      type: RECEIVED_REFERRAL_C0MPANY,
      payload: item,
    });
  };
  const onToggleR_Sent_referral = item => {
    dispatch({
      type: SENT_REFERRAL_C0MPANY,
      payload: item,
    });
  };

  const filterPressed = () => {
    setShowFilter(!showFilter);
  };

  const tagPressed = data => {
    dispatch({
      type: REMOVE_SELECTED_TAG,
      payload: data,
    });
    filterTags();
  };

  const sortPressed = () => {
    setSort(true);
  };

  const clearFilters = () => {
    dispatch({
      type: CLEAR_FILTER,
    });
    setShowFilter(false);
    getReceivedReferrals();
  };

  const changeStatus = (option, item) => {
    if (userType === 'Company') {
      if (!item?.referral_assigned_company) {
        setLoadingStatus(true);

        const data = new FormData();
        data.append('id', item?.id);
        data.append('status', option?.value);

        const cbSuccess = res => {
          setLoadingStatus(false);
          getReceivedReferrals();
        };

        const cbFailure = mes => {
          setLoadingStatus(false);
        };

        dispatch(
          updateReferralsStatusRequest(
            data,
            token,
            userType,
            cbSuccess,
            cbFailure,
          ),
        );
      } else {
        alert('Please assign referral first');
      }
    } else {
      setLoadingStatus(true);

      const data = new FormData();
      data.append('id', item?.id);
      data.append('status', option?.value);

      const cbSuccess = res => {
        setLoadingStatus(false);
        getReceivedReferrals();
      };

      const cbFailure = mes => {
        setLoadingStatus(false);
      };

      dispatch(
        updateReferralsStatusRequest(
          data,
          token,
          userType,
          cbSuccess,
          cbFailure,
        ),
      );
    }
  };

  const sendNote = item => {
    if (note) {
      setLoadingNote(true);

      const data = new FormData();
      data.append('id', item?.id);
      data.append('title', note);

      const cbSuccess = res => {
        setTimeout(() => {
          setLoadingNote(false);
          setNote('');
        }, 1500);
      };

      const cbFailure = mes => {
        setLoadingNote(false);
      };

      dispatch(
        updateReferralsStatusRequest(
          data,
          token,
          userType,
          cbSuccess,
          cbFailure,
        ),
      );
    } else {
      alert('Please enter a note you want to send');
    }
  };

  const registerAsCompany = () => {
    Alert.alert(
      'To Register as a Company you will have to Logout. Are you sure you want to Logout?',
      '',
      [
        {
          text: 'Ok',
          onPress: () => logout(),
        },
        {
          text: 'Cancel',
          onPress: () => { },
        },
      ],
    );
  };

  const logout = () => {
    setLoader(true);
    try {
      if (userType === 'Company') {
        const cbSuccess = res => {
          setTimeout(() => {
            props.navigation.replace('Auth');
            setLoader(false);
            dispatch({
              type: LOGOUT_COMPANY_SUCCESS,
              payload: null,
            });
          }, 1000);
        };

        const cbFailure = mes => {
          setLoader(false);
          alert('Failed to Logout. Please Try Again!');
        };

        dispatch(logoutCompanyRequest(token, cbSuccess, cbFailure));
      } else {
        const cbSuccess = res => {
          setTimeout(() => {
            props.navigation.replace('Auth');
            setLoader(false);
            dispatch({
              type: LOGOUT_REP_SUCCESS,
              payload: null,
            });
          }, 1000);
        };

        const cbFailure = mes => {
          setLoader(false);
          alert('Failed to Logout. Please Try Again!');
        };

        dispatch(logoutRepRequest(token, cbSuccess, cbFailure));
      }
    } catch (e) {
      //
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAwareScrollView
        style={{ flex: 1 }}
        enableOnAndroid
        contentContainerStyle={{ flexGrow: 1 }}
        enableAutomaticScroll
        showsVerticalScrollIndicator={false}>
        {params === true ? (
          <AppHeader
            isAppName
            leftIcon={appIcons.backArrow}
            rightIcon={appIcons.menuIcon}
            containerStyle={styles.containerStyle}
            contentContainerStyle={styles.contentContainerStyle}
            onPressBack={() => {
              props.navigation.replace('App');
              props.navigation?.setParams({ isScreen: false });
            }}
            onPressMenu={() => {
              props.navigation.openDrawer();
            }}
          />
        ) : (
          <AppHeader
            isAppName
            rightIcon={appIcons.menuIcon}
            containerStyle={styles.contentContainer}
            onPressMenu={() => {
              props.navigation.openDrawer();
            }}
          />
        )}
        <Dropdown
          data={dropDownOptions}
          placeholder={'Select Referral'}
          placeholderStyle={styles.textItemStyle}
          selectedTextStyle={styles.selectTxt}
          value={value}
          onChange={value => setValue(value?.label)}
          valueField="label"
          labelField="label"
          renderRightIcon={() => (
            <Icon
              type="antdesign"
              name="caretdown"
              size={10}
              color={colors.black}
            />
          )}
          style={styles.dropStyle}
          fontFamily={family.Poppins_Regular}
          renderItem={item => renderItem(item)}
        />
        {value === 'Sent Referrals' && !loading ? (
          <FlatList
            data={sentReferrals}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.flatListContainer}
            keyExtractor={(item, index) => item + index.toString()}
            renderItem={({ item, index }) => (
              <SentReferralCard
                item={item}
                index={index}
                onPressIcon={() => onToggleR_Sent_referral(item)}
              />
            )}
            ListEmptyComponent={
              <NothingToDisplay tagLine={'No Referral Found'} />
            }
          />
        ) : value === 'Received Referrals' && !loading ? (
          <Fragment>
            <View style={styles.referralBtnView}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <TouchableOpacity
                  style={styles.topBtnStyle}
                  onPress={() => sortPressed()}>
                  <Image source={appIcons.sortIcon} style={styles.iconStyle} />
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => filterPressed()}
                  style={styles.topBtnStyle}>
                  <Image
                    source={
                      selectedItem ? appIcons.filterIcon : appIcons.noFilterIcon
                    }
                    style={[
                      styles.iconStyle,
                      { tintColor: selectedItem ? colors.blue : colors.black },
                    ]}
                  />
                </TouchableOpacity>
                {userType === 'Company' && (
                  <TouchableOpacity
                    onPress={() => props.navigation.navigate('SearchReferral')}
                    style={[
                      styles.topBtnStyle,
                      { right: 0, position: 'absolute' },
                    ]}>
                    <Image
                      source={appIcons.searchIcon}
                      style={[styles.iconStyle, { tintColor: colors.black }]}
                    />
                  </TouchableOpacity>
                )}
              </View>
              <View style={styles.tagView}>
                {selectedFilter?.map(item => (
                  <TagsCard
                    title={item?.title}
                    containerStyle={styles.tagContainer}
                    rightIcon={appIcons.closeIcon}
                    rightIconStyle={styles.rightIconStyle}
                    textStyle={styles.tagTxtStyle}
                    onPress={() => tagPressed(item)}
                  />
                ))}
              </View>
            </View>
            <FlatList
              data={receivedReferrals}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.flatListContainer}
              keyExtractor={(item, index) => item + index.toString()}
              renderItem={({ item, index }) =>
                userType === 'Company' ? (
                  <AssignReceivedRefCard
                    item={item}
                    onPress={() => {
                      if (item?.referral_assigned_company) {
                        props.navigation.navigate('AssignReferral', item);
                      }
                    }}
                    onPressIcon={() => onToggleR_referral(item)}
                    onStatusPress={data => changeStatus(data, item)}
                    onPressSend={() => sendNote(item)}
                    setNote={txt => setNote(txt)}
                    loadingNote={loadingNote}
                    loading={loadingStatus}
                    note={note}
                    index={index}
                  />
                ) : (
                  <ReceivedReferralCard
                    item={item}
                    index={index}
                    onPressIcon={() => onToggleR_referral(item)}
                    onStatusPress={data => changeStatus(data, item)}
                    loading={loadingStatus}
                    loadingNote={loadingNote}
                    note={note}
                    setNote={txt => setNote(txt)}
                    onPressSend={() => sendNote(item)}
                  />
                )
              }
              ListEmptyComponent={
                <NothingToDisplay tagLine={'No Referral Found'} />
              }
            />
          </Fragment>
        ) : loading ? (
          <ReferralPlaceholder array={[1, 2, 3, 4, 5, 6]} />
        ) : (
          <View style={styles.noReferralView}>
            <Image
              source={appImages.noReferralPresent}
              style={styles.imageStyle}
            />
            <Fragment>
              <Text style={styles.noReferralTxt}>
                Register as a Company with{'\n'}Referral Pro to start receiving
                {'\n'}referrals!
              </Text>
              <AppButton
                title={'Register Now'}
                buttonStyle={styles.buttonStyle}
                onPress={() => registerAsCompany()}
              />
            </Fragment>
          </View>
        )}
        <FilterModal
          show={showFilter}
          setShow={setShowFilter}
          onPressClrTxt={() => clearFilters()}
        />
        <SortReferrals
          show={sort}
          setShow={setSort}
          setSelectedSort={txt => setSelectedSort(txt)}
        />
        <Loader tagline={'Please wait'} loading={loader} />
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

export default Referrals;
