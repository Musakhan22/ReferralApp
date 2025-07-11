import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import {CheckBox, Divider} from 'react-native-elements';
import {appIcons, colors, family, size, WP} from '../../shared/exporter';
import {addCard, cardList, default_img} from '../../shared/utilities/constant';

export const PaymentCard = () => {
  const [cardsList, setCardList] = useState(cardList);
  const [addCards, setAddCard] = useState(addCard);

  const CardListView = ({item, onPress}) => {
    return (
      <TouchableOpacity style={styles.cardView} onPress={onPress}>
        <CheckBox
          checked={item?.selected}
          checkedIcon={
            <Image source={appIcons.toggleChecked} style={styles.iconStyle} />
          }
          uncheckedIcon={
            <Image source={appIcons.toggleUnchecked} style={styles.iconStyle} />
          }
          containerStyle={styles.checkBoxStyle}
          onPress={onPress}
          style={styles.checkBoxStyle}
        />
        <Text style={styles.cardNumberStyle}>
          {item?.cardNumber || item?.title}
        </Text>
      </TouchableOpacity>
    );
  };

  const itemPressed = item => {
    setCardList(
      cardsList.map(obj =>
        obj.id === item?.id
          ? {...obj, selected: !obj.selected}
          : {...obj, selected: false},
      ),
    );
    setAddCard({...addCards, selected: false});
  };

  const addCardPressed = () => {
    setAddCard(
      addCards.selected === true
        ? {...addCards, selected: false}
        : {...addCards, selected: true},
    );
    setCardList(
      cardsList.map(obj => ({
        ...obj,
        selected: false,
      })),
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.userContainer}>
        <View style={styles.userView}>
          <Image source={{uri: default_img}} style={styles.imageStyle} />
          <View style={styles.userDetailsView}>
            <Text style={styles.nameTxt}>Muhammad Ali</Text>
            <Text style={styles.emailTxt}>MuhammadAli@icloud.com</Text>
          </View>
        </View>
        <Divider width={1} color={colors.g16} style={styles.dividerStyle} />
      </View>
      <Text style={styles.paymentTxt}>Payment Method</Text>
      <FlatList
        data={cardsList}
        key={(item, index) => item + index.toString()}
        contentContainerStyle={styles.contentContainerStyle}
        renderItem={({item, index}) => (
          <CardListView item={item} onPress={() => itemPressed(item)} />
        )}
        ListFooterComponent={
          <CardListView item={addCards} onPress={addCardPressed} />
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.white,
    marginTop: WP('4'),
  },
  imageStyle: {
    width: WP('12'),
    height: WP('12'),
    borderRadius: WP('12'),
  },
  userDetailsView: {
    flexDirection: 'column',
    marginLeft: WP('2'),
  },
  userView: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userContainer: {
    flexDirection: 'column',
    justifyContent: 'center',
    paddingHorizontal: WP('6'),
  },
  dividerStyle: {
    marginVertical: WP('4'),
  },
  nameTxt: {
    fontFamily: family.Poppins_SemiBold,
    fontSize: size.small,
    color: colors.g5,
  },
  emailTxt: {
    fontFamily: family.Montserrat_Medium,
    fontSize: size.tiny,
    color: colors.g1,
  },
  iconStyle: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
  },
  cardView: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: WP('6'),
    marginTop: WP('3'),
  },
  checkBoxStyle: {
    padding: 0,
  },
  contentContainerStyle: {
    marginTop: WP('5'),
  },
  cardNumberStyle: {
    fontFamily: family.Poppins_Medium,
    fontSize: size.xsmall,
    color: colors.g5,
  },
  paymentTxt: {
    fontFamily: family.Montserrat_SemiBold,
    fontSize: size.normal,
    color: colors.g5,
    paddingHorizontal: WP('6'),
    marginVertical: WP('2'),
  },
});
