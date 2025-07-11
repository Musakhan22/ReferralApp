import React, {useRef, useState, useEffect} from 'react';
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

const SignUpAs = ({navigation}) => {
  const video = useRef(null);
  const [pause, setPause] = useState(false);
  const {userType, userTypeList} = useSelector(state => state.userType);
  const dispatch = useDispatch();

  const itemPressed = item => {
    dispatch({
      type: USER_TYPE_LIST,
      payload: item,
    });
    dispatch(setUserType(item?.value));
  };

  return (
    <SafeAreaView style={styles.container}>
      <AuthHeader
        title={'Sign Up As'}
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
              userType === 'Company'
                ? navigation.navigate('CSignUp')
                : navigation.navigate('RSignUp');
            } else {
              alert('Please select who you want to be.');
            }
          }}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export default SignUpAs;
