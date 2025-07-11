import {StyleSheet} from 'react-native';
import {colors, HP, WP, size, family} from '../../../../shared/exporter';

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: colors.white,
  },
  contentContainerStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '90%',
  },
  txtStyle: {
    fontSize: size.normal,
    fontFamily: family.Poppins_Medium,
    color: colors.g5,
    marginHorizontal: WP('6'),
    marginVertical: HP('1'),
  },
  imageStyle: {
    width: WP('50'),
    height: WP('50'),
    borderRadius: 100,
    marginBottom: HP('3'),
    borderColor: colors.g7,
    borderWidth: 1,
    backgroundColor: colors.g2,
  },
  subContainer: {
    alignSelf: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
    marginVertical: HP('5'),
  },
  nameStyle: {
    fontSize: size.xxlarge,
    fontFamily: family.Poppins_Medium,
    color: colors.g5,
    textAlign: 'center',
  },
  typeStyle: {
    fontFamily: family.Poppins_Medium,
    fontSize: size.normal,
    color: colors.b1,
    textAlign: 'center',
  },
  btnStyle: {
    alignSelf: 'center',
    borderRadius: 4,
  },
  btnTxtStyle: {
    fontFamily: family.Poppins_Medium,
    fontSize: size.xsmall,
  },
  appHeaderTitle: {
    fontSize: size.h5,
    fontFamily: family.Montserrat_Medium,
    color: colors.g5,
  },
  headerContainerStyle: {
    paddingVertical: HP('0.5'),
  },
});

export default styles;
