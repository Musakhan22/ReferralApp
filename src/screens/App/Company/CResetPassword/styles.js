import {Platform, StatusBar, StyleSheet} from 'react-native';
import {colors, family, HP, size, WP} from '../../../../shared/exporter';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  headerStyle: {
    paddingTop: HP('3'),
  },
  headerTitle: {
    alignSelf: 'center',
    fontFamily: family.Poppins_SemiBold,
    fontSize: size.xxlarge,
    color: colors.b2,
  },
  contentContainerStyle: {
    width: '92%',
  },
  containerStyle: {
    paddingVertical: WP('1'),
    marginBottom: WP('4'),
  },
  labelStyle: {
    color: colors.b2,
    fontSize: size.xsmall,
    fontFamily: family.Poppins_Thin,
  },
  scrollViewStyle: {
    alignItems: 'center',
    flex: 1,
    padding: WP('3'),
  },
  inputContainerStyle: {
    width: '95%',
  },

  btnStyle: {
    width: '90%',
    marginTop: HP('6'),
  },

  appBtnTitle: {
    fontSize: size.normal,
    fontFamily: family.Poppins_Medium,
  },

  bottomTxt: {
    bottom: HP('2'),
    alignSelf: 'center',
    fontSize: size.xxlarge,
    fontFamily: family.Montserrat_Bold,
    color: colors.b2,
  },
  scrollStyle: {
    width: '100%',
    paddingTop: HP('2'),
  },
  iconStyle: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
  },
  description: {
    alignSelf: 'flex-start',
    paddingHorizontal: WP('3'),
    fontFamily: family.Poppins_Regular,
    fontSize: size.normal,
    color: colors.g18,
    marginBottom: WP('3'),
  },
});

export default styles;
