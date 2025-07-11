// import * as RNIap from 'react-native-iap';
import { Platform } from 'react-native';
import { getAvailablePurchases, getReceiptIOS, validateReceiptIos } from 'react-native-iap';

export async function isSubscriptionActive() {
  try {
    if (Platform.OS === 'ios') {
      const availablePurchases = await getAvailablePurchases();

      const sortedAvailablePurchases = availablePurchases.sort(
        (a, b) => b.transactionDate - a.transactionDate,
      );

      const latestAvailableReceipt =
        sortedAvailablePurchases[0]?.transactionReceipt;

      const latestReceipt = await getReceiptIOS({ forceRefresh: false });

      const isTestEnvironment = __DEV__;

      const decodedReceipt = await validateReceiptIos({
        receiptBody: {
          'receipt-data': latestReceipt,
          password: '5b4dfce2e69a4c3ba38d8811c6c66dca',
        }, isTest: true });

      // password: 'b35f624895394305a7e7611ccef672d7',
      // 0ceb94e48c724355952cd984464afee0

      const { latest_receipt_info } = decodedReceipt;

      const isSubValid = !!latest_receipt_info?.find(receipt => {
        const expirationInMilliseconds = Number(receipt?.expires_date_ms);
        const nowInMilliseconds = Date?.now();
        return expirationInMilliseconds > nowInMilliseconds;
      });

      const check = {
        validation: isSubValid,
        receipt: availablePurchases[0],
      };
      return check;
    }

    if (Platform.OS === 'android') {
      const availablePurchases = await getAvailablePurchases();

      let check;
      for (let i = 0; i < availablePurchases.length; i++) {
        if (
          availablePurchases[i].productId &&
          availablePurchases[i].autoRenewingAndroid
        ) {
          check = {
            validation: true,
            receipt: availablePurchases[i],
          };
        }
      }
      return check;
    }
  } catch (error) {
    return false;
  }
}
