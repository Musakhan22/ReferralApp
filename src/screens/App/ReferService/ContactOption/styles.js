import {StyleSheet} from 'react-native';
import {colors, family, HP, size} from '../../../../shared/exporter';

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
  coloredTxt: {
    color: colors.blue,
    fontFamily: family.Poppins_Medium,
    fontSize: size.xsmall,
  },
  whiteBtn: {
    borderWidth: 1,
    borderColor: colors.blue,
    borderRadius: 10,
    marginTop: HP('15'),
  },
  txtStyle: {
    fontFamily: family.Poppins_Medium,
    fontSize: size.xsmall,
  },
  btnStyle: {
    borderRadius: 10,
    marginTop: HP('3'),
  },
});

export default styles;
