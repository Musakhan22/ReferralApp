import * as React from 'react';
import { StyleSheet } from 'react-native';
import { Icon, Input as RNInput } from 'react-native-elements';
import { colors, family, HP, size, WP } from '../../shared/exporter';

const Input = ({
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
  maxLength,
  keyboardType,
}) => {
  const [showPass, setShowPass] = React.useState(secureTextEntry);

  return (
    <RNInput
      label={label}
      labelStyle={[styles.labelStyle, labelStyle]}
      placeholder={placeholder}
      placeholderTextColor={
        placeholderTextColor ? placeholderTextColor : colors.g1
      }
      secureTextEntry={showPass}
      inputContainerStyle={[styles.inputContainerStyle, inputContainerStyle]}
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
      maxLength={maxLength}
      keyboardType={keyboardType}
    />
  );
};

const styles = StyleSheet.create({
  containerStyle: {
    paddingVertical: HP('1'),
  },
  inputStyle: {
    fontFamily: family.OpenSans_Regular,
    fontSize: size.small,
    borderBottomWidth: 0,
    paddingHorizontal: WP('1.5'),
    color: colors.black,
  },
  inputContainerStyle: {
    borderRadius: 7,
    backgroundColor: colors.g9,
    borderBottomWidth: 0,
    paddingHorizontal: WP('5'),
  },
  labelStyle: {
    color: colors.black,
    fontSize: size.xsmall,
    fontFamily: family.Poppins_Light,
    marginLeft: HP('0.5'),
  },
});

export { Input };

