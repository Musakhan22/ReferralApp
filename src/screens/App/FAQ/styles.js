import {StyleSheet} from 'react-native';
import {colors, family, size, WP} from '../../../shared/exporter';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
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

  titleStyle: {
    fontSize: size.xsmall,
    color: colors.black,
    fontFamily: family.Poppins_Medium,
  },
  imageStyle: {
    height: 12,
    width: 12,
    resizeMode: 'contain',
    tintColor: colors.b1,
    marginRight: 10,
  },
  cardContainer: {
    width: '100%',
    flexDirection: 'row',
  },
  subtitleContainer: {
    marginTop: WP('3'),
  },
  subtitleStyle: {
    color: colors.g12,
    fontSize: size.xsmall,
    fontFamily: family.Poppins_Medium,
  },
  subContainer: {
    marginVertical: WP('2'),
    width: '90%',
    borderColor: colors.blue,
    borderWidth: 1,
    borderRadius: 5,
    padding: WP('3'),
  },
  iconStyle: {
    width: WP('6'),
    height: WP('6'),
    resizeMode: 'contain',
    tintColor: colors.blue,
  },
  accordContainer: {
    padding: 0,
  },
});

export default styles;
