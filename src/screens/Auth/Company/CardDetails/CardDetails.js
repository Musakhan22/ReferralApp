import React, {useState} from 'react';
import {
  FlatList,
  SafeAreaView,
  View,
  Image,
  ScrollView,
  Text,
} from 'react-native';
import {CheckBox, Divider} from 'react-native-elements';
import {
  AppButton,
  AuthHeader,
  IconButton,
  Input,
  ToggleCard,
} from '../../../../components';
import {appIcons, colors} from '../../../../shared/exporter';
import styles from './styles';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

const CardDetails = ({navigation}) => {
  const [toggleValue, setToggleValue] = useState(false);
  const [name, setName] = useState(null);
  const [cardNum, setCardNum] = useState(null);
  const [cvc, setCvc] = useState(null);
  const [date, setDate] = useState(null);
  const [checked, setChecked] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <AuthHeader
        title={'Card Details'}
        withRightIcon
        containerStyle={styles.headerStyle}
        onPressClose={() => navigation.goBack()}
      />
      <KeyboardAwareScrollView
        style={{flex: 1}}
        contentContainerStyle={styles.contentContainerStyle}>
        <ToggleCard
          toggleValue={toggleValue}
          onChangeValue={val => setToggleValue(val)}
          leftTitle={'Credit Card'}
          rightTitle={'Debit Card'}
        />

        <Input
          placeholder={'Enter Your Name'}
          label={'Card Holder Name'}
          value={name}
          onChangeText={txt => setName(txt)}
          labelStyle={styles.labelStyle}
          containerStyle={styles.containerStyle}
          inputContainerStyle={styles.inputContainerStyle}
          inputStyle={styles.inputStyle}
        />

        <Input
          placeholder={'5241 6701 2345 6789'}
          label={'Card Number'}
          value={cardNum}
          onChangeText={txt => {
            let formattedText = txt.split(' ').join('');
            if (formattedText.length > 0) {
              formattedText = formattedText
                .match(new RegExp('.{1,4}', 'g'))
                .join(' ');
            }
            setCardNum(formattedText);
          }}
          labelStyle={styles.labelStyle}
          containerStyle={styles.containerStyle}
          inputContainerStyle={styles.inputContainerStyle}
          inputStyle={styles.inputStyle}
          maxLength={19}
          rightIcon={
            <Image source={appIcons.visaIcon} style={styles.rightIconStyle} />
          }
        />

        <View style={styles.cardView}>
          <Input
            placeholder={'CVC Number'}
            label={'CVC'}
            value={cvc}
            onChangeText={txt => setCvc(txt)}
            labelStyle={styles.labelStyle}
            containerStyle={styles.contStyle}
            inputContainerStyle={styles.inputContStyle}
            inputStyle={styles.inputStyl}
            maxLength={3}
          />
          <Input
            placeholder={'MM/YY'}
            label={'Date'}
            value={date}
            onChangeText={txt => {
              let formattedText;
              if (txt.length > 0) {
                formattedText = txt.replace(/^(\d{2})(\d{2})/, '$1/$2');
              }
              setDate(formattedText);
            }}
            labelStyle={styles.labelStyle}
            containerStyle={styles.contStyle}
            inputContainerStyle={styles.inputContStyle}
            inputStyle={styles.inputStyl}
            maxLength={5}
          />
        </View>

        <View style={styles.checkboxView}>
          <CheckBox
            checked={checked}
            checkedIcon={
              <Image
                source={appIcons.checkIcon}
                style={styles.checkIconStyle}
              />
            }
            uncheckedIcon={
              <Image
                source={appIcons.uncheckIcon}
                style={styles.checkIconStyle}
              />
            }
            containerStyle={styles.checkBoxStyle}
            onPress={() => setChecked(!checked)}
            style={styles.checkBoxStyle}
          />
          <Text style={styles.rememberTxt}>Remember For Next Payments</Text>
        </View>
        <Divider width={1} color={colors.g16} style={styles.dividerStyle} />
        <Text style={styles.orTxt}>OR</Text>
        <View style={styles.payButtonStyle}>
          <IconButton
            title={'Pay'}
            icon={appIcons.appleIcon}
            buttonStyle={styles.iconBtnStyle}
            titleStyle={styles.iconTitle}
            iconStyle={styles.appleIconStyle}
            onPress={() => navigation.navigate('ApplePay')}
          />
          <IconButton
            title={'Pay'}
            icon={appIcons.googleIcon}
            buttonStyle={styles.iconBtnStyle}
            titleStyle={styles.iconTitleGray}
            iconStyle={styles.googleIconStyle}
            onPress={() => navigation.navigate('GooglePay')}
          />
        </View>
        <AppButton
          title={'Pay Now'}
          titleStyle={styles.buttonTitle}
          buttonStyle={styles.buttonStyle}
          onPress={() => navigation.navigate('ConfirmPayment')}
        />
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

export default CardDetails;
