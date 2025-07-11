import React, {Fragment, useEffect} from 'react';
import {
  Text,
  View,
  StyleSheet,
  Image,
  TouchableOpacity,
  Platform,
} from 'react-native';
import {Input as RNInput, Icon} from 'react-native-elements';
import CountryPicker, {Flag} from 'react-native-country-picker-modal';
import {
  appIcons,
  colors,
  family,
  HP,
  size,
  textSize,
  WP,
} from '../../shared/exporter';

const CountryPickerInput = ({
  placeholder,
  leftIcon,
  rightIcon,
  secureTextEntry,
  renderErrorMessage,
  errorMessage,
  onChangeText,
  disableFullscreenUI,
  autoCapitalize,
  touched,
  blurOnSubmit,
  onBlur,
  value,
  onSubmitEditing,
  editable,
  inputContainerStyle,
  label,
  labelStyle,
  containerStyle,
  inputStyle,
  placeholderTextColor,
  multiline,
  numberOfLines,
  countryKey,
  code,
  keyboardType,
  mainContainerStyle,
}) => {
  const [showPass, setShowPass] = React.useState(secureTextEntry);
  const [countryModalOpen, setCountryModalOpen] = React.useState(false);
  const [countryCode, setCountryCode] = React.useState();
  const [cca2, setcca2] = React.useState('US');

  useEffect(() => {
    if (code) {
      setcca2(code);
    }
  }, [code]);

  const onSelect = country => {
    setcca2(country?.cca2);
    setCountryCode(country?.callingCode[0]);
    countryKey(country?.callingCode[0]);
  };

  return (
    <Fragment>
      <Text style={[styles.labelStyle, labelStyle]}>{label}</Text>
      <View style={[styles.mainContainer, mainContainerStyle]}>
        <TouchableOpacity
          style={styles.subContainer}
          onPress={() => setCountryModalOpen(true)}>
          <CountryPicker
            countryCode={cca2 || 'US'}
            withCallingCode
            withEmoji
            withFlag
            modalProps={{
              visible: countryModalOpen,
            }}
            withCallingCodeButton
            withFlagButton={true}
            onSelect={onSelect}
            onClose={() => {
              setCountryModalOpen(false);
            }}
            withAlphaFilter
            withFilter
            theme={{
              primaryColor: colors.g5,
              onBackgroundTextColor: colors.g5,
              fontFamily: family.Poppins_Medium,
              fontSize: size.xsmall,
              backgroundColor: colors.white,
            }}
            onOpen={() => setCountryModalOpen(true)}
            containerButtonStyle={{
              height: HP('4'),
              alignItems: 'center',
              justifyContent: 'center',
            }}
          />
          <Image source={appIcons.arrowIcon} style={styles.iconStyle} />
        </TouchableOpacity>

        <RNInput
          placeholder={placeholder}
          placeholderTextColor={
            placeholderTextColor ? placeholderTextColor : colors.g1
          }
          secureTextEntry={showPass}
          inputContainerStyle={[
            styles.inputContainerStyle,
            inputContainerStyle,
          ]}
          inputStyle={[styles.inputStyle, inputStyle]}
          leftIcon={leftIcon}
          onChangeText={onChangeText}
          onBlur={onBlur}
          value={value}
          disableFullscreenUI={disableFullscreenUI}
          autoCapitalize={autoCapitalize}
          blurOnSubmit={blurOnSubmit}
          editable={editable}
          containerStyle={[styles.containerStyle, containerStyle]}
          rightIcon={
            secureTextEntry ? (
              <Icon
                onPress={() => {
                  setShowPass(!showPass);
                }}
                name={!showPass ? 'eye-outline' : 'eye-off-outline'}
                type={'material-community'}
                size={22}
                color={colors.g1}
                tvParallaxProperties={undefined}
              />
            ) : (
              rightIcon
            )
          }
          errorMessage={errorMessage}
          renderErrorMessage={false}
          autoCompleteType={undefined}
          onSubmitEditing={onSubmitEditing}
          multiline={multiline}
          numberOfLines={numberOfLines}
          keyboardType={keyboardType}
        />
      </View>
    </Fragment>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    height: WP('12'),
    paddingHorizontal: WP('3'),
    backgroundColor: colors.white,
    borderColor: colors.g13,
    borderRadius: 7,
    borderWidth: 1,
  },
  containerStyle: {
    width: '68%',
    alignSelf: 'center',
  },
  inputStyle: {
    fontFamily: family.Poppins_Medium,
    fontSize: size.xsmall,
    borderBottomWidth: 0,
    color: colors.g5,
    marginTop: Platform.OS === 'android' ? WP('2') : 0,
  },
  inputContainerStyle: {
    borderBottomWidth: 0,
  },
  labelStyle: {
    color: colors.black,
    fontFamily: family.Poppins_Medium,
    fontSize: size.xsmall,
    marginLeft: HP('0.5'),
  },
  subContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '30%',
  },
  iconStyle: {
    width: WP('5'),
    height: WP('5'),
    resizeMode: 'contain',
    tintColor: colors.black,
    marginHorizontal: WP('1.5'),
    marginTop: WP('0.8'),
  },
  countryCodeStyle: {
    color: colors.g5,
    fontFamily: family.Poppins_Medium,
    fontSize: size.xsmall,
    marginHorizontal: WP('1'),
  },
});

export {CountryPickerInput};
