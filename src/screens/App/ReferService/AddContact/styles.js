import {StyleSheet} from 'react-native';
import {colors, family, HP, size, WP} from '../../../../shared/exporter';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
    alignItems: 'center',
  },
  contentContainerStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '90%',
  },
  appHeaderTitle: {
    fontSize: size.h5,
    fontFamily: family.Montserrat_Medium,
    color: colors.g5,
  },
  headerContainerStyle: {
    paddingVertical: HP('1'),
  },
  inputContainerStyle: {
    marginHorizontal: WP('2'),
    backgroundColor: colors.white,
    borderWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.g6,
    height: WP('12'),
  },
  containerStyle: {
    marginHorizontal: WP('2'),
    marginTop: HP('3'),
  },
  buttonStyle: {
    marginTop: HP('15'),
  },
  labelStyle: {
    fontWeight: '400',
    fontFamily: family.Poppins_Regular,
    fontSize: size.xsmall,
    color: colors.g1,
    marginLeft: 0,
    marginVertical: WP('2'),
  },
  countryCodeCountry: {
    borderColor: colors.g6,
    borderWidth: 1,
    width: '91%',
  },
});

export default styles;
