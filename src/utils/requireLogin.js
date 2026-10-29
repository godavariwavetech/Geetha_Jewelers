import { Alert } from 'react-native';

// Guests can browse freely; account actions (cart, wishlist, schemes, orders)
// ask them to sign in first.
export const promptSignIn = (navigation, message = 'Please sign in to continue.') => {
  Alert.alert('Sign In Required', message, [
    { text: 'Cancel', style: 'cancel' },
    { text: 'Sign In', onPress: () => navigation.navigate('SignIn') },
  ]);
};

// Leave the sign-in flow: return to the screen that asked for login if the
// user came from inside the app, otherwise open the app as a guest.
export const exitSignInFlow = (navigation) => {
  const routes = navigation.getState()?.routes || [];
  if (routes.some((r) => r.name === 'DrawerNavigation')) {
    navigation.goBack();
  } else {
    navigation.reset({ index: 0, routes: [{ name: 'DrawerNavigation' }] });
  }
};
