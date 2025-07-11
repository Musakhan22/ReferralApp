import {StyleSheet} from 'react-native';
import {colors, HP, WP, size, family} from '../../../../shared/exporter';

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: colors.white,
    paddingBottom: HP('4'),
  },
  headerStyle: {
    paddingTop: HP('3'),
  },
  flatlistStyle: {
    paddingBottom: 20,
    paddingHorizontal: WP('1'),
  },
  scrollStyle: {
    width: '100%',
  },
  btnStyle: {
    marginVertical: HP('2'),
    borderRadius: 4,
    alignSelf: 'center',
  },
  contentContainerStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '90%',
  },
  subTitleTxt: {
    fontSize: size.normal,
    fontFamily: family.Poppins_Medium,
    color: colors.b2,
    paddingHorizontal: WP('6'),
    paddingVertical: HP('1'),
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
