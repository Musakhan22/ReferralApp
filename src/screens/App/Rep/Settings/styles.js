import {StyleSheet} from 'react-native';
import {colors, family, HP, size, WP} from '../../../../shared/exporter';

const styles = StyleSheet.create({
  mainContaianer: {
    flex: 1,
    backgroundColor: colors.white,
  },
  imageStyle: {
    width: WP('27'),
    height: WP('27'),
    borderRadius: 25,
    backgroundColor: colors.g13,
  },
  inputContainer: {
    backgroundColor: 'red',
    borderBottomColor: colors.black,
    borderBottomWidth: 1,
    paddingHorizontal: 0,
    margin: 0,
  },
  subContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: WP('6'),
    alignItems: 'center',
    paddingVertical: HP('3'),
  },
  contentContainerStyle: {
    paddingVertical: HP('1'),
  },
  titleStyle: {
    color: colors.g6,
    fontSize: size.xsmall,
    fontFamily: family.Inter_Regular,
  },
  subTitleStyle: {
    color: colors.b2,
    fontSize: size.normal,
    fontFamily: family.Inter_Medium,
    paddingVertical: HP('0.6'),
  },
  dividerStyle: {
    color: colors.g6,
  },
  userInfoView: {
    flexDirection: 'column',
    width: '65%',
    marginLeft: HP('2'),
  },
  bottomTxt: {
    alignSelf: 'center',
    fontSize: size.xxlarge,
    fontFamily: family.Montserrat_Bold,
    color: colors.b2,
    position: 'absolute',
    bottom: 15,
  },
  appName: {
    width: WP('40'),
    height: WP('12'),
    resizeMode: 'contain',
    alignSelf: 'center',
    position: 'absolute',
    bottom: 15,
  },
});

export default styles;
