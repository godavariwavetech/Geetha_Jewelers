import { Alert } from 'react-native';

// Guests can browse freely; account actions (cart, wishlist, schemes, orders)
// ask them to sign in first.
export const promptSignIn = (navigation, message = 'Please sign in to continue.') => {
  Alert.alert('Sign In Required', message, [
    { text: 'Cancel', style: 'cancel' },
    { text: 'Sign In', onPress: () => navigation.navigate('SignIn') },
  ]);
};

// Leave the sign-in flow. Always rebuild the stack with a fresh DrawerNavigation
// so every screen mounts with the logged-in state (goBack() onto an already
// mounted guest Drawer left a blank white screen on iOS).
export const exitSignInFlow = (navigation) => {
  navigation.reset({ index: 0, routes: [{ name: 'DrawerNavigation' }] });
};
