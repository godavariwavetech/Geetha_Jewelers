import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, StatusBar } from 'react-native';
import { useSelector } from 'react-redux';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';

// Shown in place of account-only screens (cart, wishlist, orders, ...) when
// the user is browsing as a guest.
const SignInPrompt = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#832729" />
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
      </View>
      <View style={styles.body}>
        <Ionicons name="person-circle-outline" size={80} color="#832729" />
        <Text style={styles.title}>Sign in to continue</Text>
        <Text style={styles.subtitle}>
          Sign in to use your cart, wishlist, orders and schemes. You can keep browsing our collections without an account.
        </Text>
        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('SignIn')} activeOpacity={0.8}>
          <Text style={styles.buttonText}>Sign In</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.secondary}>
          <Text style={styles.secondaryText}>Continue Browsing</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const withLoginRequired = (Component) => {
  const Guarded = (props) => {
    const customerId = useSelector((state) => state.Auth?.customerId);
    return customerId ? <Component {...props} /> : <SignInPrompt navigation={props.navigation} />;
  };
  Guarded.displayName = `withLoginRequired(${Component.displayName || Component.name || 'Screen'})`;
  return Guarded;
};

export default withLoginRequired;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    backgroundColor: '#832729',
    paddingHorizontal: 16,
    paddingBottom: 14,
  },
  body: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#000',
    marginTop: 16,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
  },
  button: {
    backgroundColor: '#832729',
    borderRadius: 8,
    paddingVertical: 14,
    alignSelf: 'stretch',
    alignItems: 'center',
    marginTop: 24,
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  secondary: { marginTop: 16, padding: 8 },
  secondaryText: { color: '#832729', fontSize: 14, fontWeight: '600' },
});
