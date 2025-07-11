import {useFocusEffect} from '@react-navigation/native';
import React, {useCallback, useState} from 'react';
import {View, Text, SafeAreaView, FlatList, Image} from 'react-native';
import {ListItem} from 'react-native-elements';
import {useDispatch} from 'react-redux';
import {
  AppHeader,
  PartnersPlaceholder,
  ReferralPlaceholder,
  NothingToDisplay,
} from '../../../components';
import {getFaqsRequest} from '../../../redux/actions';
import {appIcons} from '../../../shared/exporter';
import {faqs} from '../../../shared/utilities/constant';
import styles from './styles';

const FAQ = ({navigation}) => {
  const [faq, setFaq] = useState(faqs);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  useFocusEffect(
    useCallback(() => {
      getFaqs();
    }, [navigation]),
  );

  const getFaqs = () => {
    setLoading(true);

    const cbSuccess = res => {
      let array = res?.faqs?.map(obj => ({...obj, expanded: false}));
      setFaq(array);
      setTimeout(() => {
        setLoading(false);
      }, 1500);
    };

    const cbFailure = mes => {
      setTimeout(() => {
        setLoading(false);
      }, 1500);
    };

    dispatch(getFaqsRequest(cbSuccess, cbFailure));
  };

  return (
    <SafeAreaView style={styles.container}>
      <AppHeader
        title={`FAQ'S`}
        leftIcon
        onPressBack={() => navigation.goBack()}
        titleStyle={styles.headerTitle}
        contentContainerStyle={styles.contentContainerStyle}
        containerStyle={styles.containerStyle}
      />
      {loading ? (
        <PartnersPlaceholder array={[1, 2, 3, 4, 5, 6]} />
      ) : (
        <FlatList
          showsVerticalScrollIndicator={false}
          data={faq}
          contentContainerStyle={{alignItems: 'center'}}
          ListEmptyComponent={<NothingToDisplay tagLine={`No FAQ's Found`} />}
          renderItem={({item, index}) => {
            return (
              <View style={styles.subContainer}>
                <ListItem.Accordion
                  activeOpacity={1}
                  noIcon={true}
                  content={
                    <View style={styles.cardContainer}>
                      <ListItem.Content>
                        <ListItem.Title style={styles.titleStyle}>
                          {item?.question}
                        </ListItem.Title>
                      </ListItem.Content>
                      <Image
                        source={appIcons.arrowIcon}
                        style={[
                          styles.iconStyle,
                          {
                            transform: [
                              {rotate: item?.expanded ? '180deg' : '0deg'},
                            ],
                          },
                        ]}
                      />
                    </View>
                  }
                  isExpanded={item.expanded}
                  onPress={() => {
                    setFaq(
                      faq.map(obj =>
                        obj.id === item?.id
                          ? {...obj, expanded: !obj.expanded}
                          : {...obj, expanded: false},
                      ),
                    );
                  }}
                  containerStyle={styles.accordContainer}>
                  {item.expanded ? (
                    <View style={styles.subtitleContainer}>
                      <Text style={styles.subtitleStyle}>{item?.answer}</Text>
                    </View>
                  ) : (
                    false
                  )}
                </ListItem.Accordion>
              </View>
            );
          }}
        />
      )}
    </SafeAreaView>
  );
};

export default FAQ;
