import React, {useRef, useState} from 'react';
import {
  View,
  Text,
  SafeAreaView,
  FlatList,
  Image,
  Touchable,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import {AppButton, AuthHeader, TypeCard} from '../../../components';
import {appIcons, appImages, colors, WP} from '../../../shared/exporter';
import styles from './styles';
import Video from 'react-native-video';
import {useDispatch, useSelector} from 'react-redux';
import {setUserType} from '../../../redux/actions';
import {USER_TYPE_LIST} from '../../../redux/actions/types';

const ContinueAs = ({navigation}) => {
  const video = useRef(null);
  const [pause, setPause] = useState(false);
  const {userType, userTypeList} = useSelector(state => state.userType);
  const dispatch = useDispatch();

  const itemPressed = item => {
    dispatch(setUserType(item?.value));
    dispatch({
      type: USER_TYPE_LIST,
      payload: item,
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <AuthHeader
        title={'Continue As'}
        containerStyle={styles.headerStyle}
        onPressClose={() => navigation.goBack()}
      />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View>
          <FlatList
            data={userTypeList}
            horizontal
            keyExtractor={(item, index) => item + index.toString()}
            contentContainerStyle={styles.contentContainerStyle}
            renderItem={({item, index}) => (
              <TypeCard item={item} onPress={() => itemPressed(item)} />
            )}
          />

          <View style={styles.descriptionView}>
            <Text style={styles.titleTxt}>Explanation: </Text>
            <Text style={styles.subTitleTxt}>
              "Solo User - Can Refer Companies To{'\n'}Their Friends And
              Neighbors"
            </Text>
            <Text style={styles.subTitleTxt}>
              "Company - Can Send And Receive{'\n'}Referrals Using Referral Pro"
            </Text>
          </View>
        </View>
        <AppButton
          title={'Continue'}
          buttonStyle={styles.buttonStyle}
          onPress={() => {
            if (userType !== null) {
              navigation.navigate('Login');
            } else {
              alert('Please select who you want to be.');
            }
          }}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export default ContinueAs;
