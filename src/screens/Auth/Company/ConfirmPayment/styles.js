import {StyleSheet} from 'react-native';
import {colors, family, HP, size, WP} from '../../../../shared/exporter';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  headerStyle: {
    paddingTop: HP('3'),
  },
  main: {
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: WP('20'),
  },
  imageStyle: {
    width: WP('35'),
    height: WP('35'),
    resizeMode: 'contain',
    alignItems: 'center',
    justifyContent: 'center',
  },
  priceText: {
    color: colors.white,
    fontFamily: family.Montserrat_SemiBold,
    fontSize: size.xxtitle,
  },
  buttonStyle: {
    alignSelf: 'center',
    width: '80%',
    marginTop: WP('10'),
  },
  paymentCardView: {
    width: '90%',
    backgroundColor: colors.g17,
    alignSelf: 'center',
    marginVertical: WP('15'),
    borderRadius: 11,
    padding: WP('4'),
  },
  titleStyle: {
    fontFamily: family.Poppins_SemiBold,
    fontSize: size.normal,
    color: colors.g5,
    marginBottom: WP('2'),
  },
  subContainer: {
    flexDirection: 'row',
    paddingVertical: WP('2'),
  },
  title: {
    fontFamily: family.Poppins_Medium,
    fontSize: size.normal,
    color: colors.b2,
  },
  subTitle: {
    fontFamily: family.Poppins_SemiBold,
    fontSize: size.normal,
    color: colors.blue,
  },
});

export default styles;
