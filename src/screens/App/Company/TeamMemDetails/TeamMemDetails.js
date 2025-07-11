import React, { Fragment, useState } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  Image,
  ScrollView,
  FlatList,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import {
  AppButton,
  AppHeader,
  CReceivedRefCard,
  Input,
  TagsCard,
} from '../../../../components';
import { REFER_DETAILS_TAG } from '../../../../redux/actions/types';
import { appIcons, colors } from '../../../../shared/exporter';
import { default_img } from '../../../../shared/utilities/constant';
import styles from './styles';

const TeamMemDetails = ({ navigation }) => {
  const [name, setName] = useState('Sally James');
  const [phone, setPhone] = useState('(702) 555-0122');
  const [email, setEmail] = useState('tanya.hill@example.com');
  const [industry, setIndustry] = useState('Roofer');
  const [selected, setSelected] = useState('Details');
  const { receivedReferral } = useSelector(state => state.referrals);
  const { tags } = useSelector(state => state.refer);
  const dispatch = useDispatch();

  const tagSelected = item => {
    setSelected(item?.title);
    dispatch({
      type: REFER_DETAILS_TAG,
      payload: item,
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <AppHeader
        onPressBack={() => navigation.goBack()}
        leftIcon={appIcons.backArrow}
        containerStyle={styles.containerStyle}
      />
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Image
          source={{
            uri: default_img,
          }}
          style={styles.imageStyle}
        />
        <Text style={styles.nameText}>Sally James</Text>
        <Text style={styles.professionTxt}>Roofer</Text>
        <FlatList
          data={tags}
          numColumns={3}
          contentContainerStyle={styles.flatListStyle}
          keyExtractor={(item, index) => item + index.toString()}
          renderItem={({ item, index }) => (
            <TagsCard
              item={item}
              isIcon
              containerStyle={
                item?.selected === true
                  ? styles.tagContainerSelected
                  : styles.tagContainer
              }
              textStyle={styles.tagTxt}
              onPress={() => tagSelected(item)}
            />
          )}
        />
        {selected === 'Details' ? (
          <Fragment>
            <Text style={styles.heading}>Details</Text>
            <Input
              label={'Full Name'}
              labelStyle={styles.labelStyle}
              value={name}
              onChangeText={txt => setName(txt)}
              containerStyle={styles.inputContainer}
              inputContainerStyle={styles.inputContainerStyle}
              inputStyle={styles.inputStyle}
              editable={false}
            />

            <Input
              label={'Phone Number'}
              labelStyle={styles.labelStyle}
              value={phone}
              onChangeText={txt => setPhone(txt)}
              containerStyle={styles.inputContainer}
              inputContainerStyle={styles.inputContainerStyle}
              inputStyle={styles.inputStyle}
              editable={false}
            />
            <Input
              label={'Email Address'}
              labelStyle={styles.labelStyle}
              value={email}
              onChangeText={txt => setEmail(txt)}
              containerStyle={styles.inputContainer}
              inputContainerStyle={styles.inputContainerStyle}
              inputStyle={styles.inputStyle}
              editable={false}
            />
            <Input
              label={'Industry'}
              labelStyle={styles.labelStyle}
              value={industry}
              onChangeText={txt => setIndustry(txt)}
              containerStyle={styles.inputContainer}
              inputContainerStyle={styles.inputContainerStyle}
              inputStyle={styles.inputStyle}
              editable={false}
            />
            <AppButton
              title={'Remove From Team'}
              buttonStyle={styles.buttonStyle}
              backgroundColor={colors.red}
              titleStyle={styles.titleStyle}
            />
            <AppButton
              title={'Suspend User'}
              buttonStyle={styles.buttonBorderStyle}
              backgroundColor={colors.white}
              titleStyle={styles.coloredTitle}
            />
          </Fragment>
        ) : selected === 'Referrals' ? (
          <FlatList
            data={receivedReferral}
            keyExtractor={(item, index) => item + index.toString()}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.flatListContainer}
            key={(item, index) => item + index.toString()}
            renderItem={({ item, index }) => (
              <CReceivedRefCard
                item={item}
                index={index}
              //TODO: CHECK FOR FLOW
              // onPressIcon={() => onToggleR_referral(item)}
              />
            )}
          />
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
};
export default TeamMemDetails;
