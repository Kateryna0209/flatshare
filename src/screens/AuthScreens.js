import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { FormInput, RoundButton } from '../components/UI';
import { colors, fonts } from '../theme';

export function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <SafeAreaView style={styles.login}>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.loginContent} keyboardShouldPersistTaps="handled">
          <Text style={styles.ellipsis}>•••</Text>
          <Image source={require('../../logo.png')} style={styles.logo} />
          <Text style={styles.brand}>FlatShare</Text>
          <Text style={styles.tagline}>ORGANIZE SHARED LIVING</Text>
          <View style={styles.loginFields}>
            <FormInput inverse icon="person" placeholder="Email or Phone" value={email} onChangeText={setEmail} />
            <FormInput inverse icon="lock-closed" placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} />
          </View>
          <View style={styles.loginPanel}>
            <Text style={styles.forgot}>Forgot Password?</Text>
            <RoundButton onPress={() => navigation.replace('Main')}>Login</RoundButton>
            <Text style={styles.or}>or</Text>
            <RoundButton light onPress={() => navigation.navigate('Register')}>Create an account</RoundButton>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

export function RegisterScreen({ navigation }) {
  const [agreed, setAgreed] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '', repeat: '' });
  const setField = (key) => (value) => setForm((current) => ({ ...current, [key]: value }));

  return (
    <SafeAreaView style={styles.register}>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.registerScroll}>
          <View style={styles.registerHeader}>
            <View style={styles.headerIcons}>
              <Text style={styles.ellipsis}>•••</Text>
              <TouchableOpacity onPress={() => navigation.goBack()}>
                <Ionicons name="close-outline" size={32} color="#D9E3E0" />
              </TouchableOpacity>
            </View>
            <Text style={styles.registerTitle}>Let's</Text>
            <Text style={styles.registerTitleStrong}>Create{'\n'}Your{'\n'}Account</Text>
          </View>
          <View style={styles.form}>
            <FormInput icon="person" placeholder="Full Name" value={form.name} onChangeText={setField('name')} />
            <FormInput icon="mail-outline" placeholder="Email Address" value={form.email} onChangeText={setField('email')} />
            <FormInput icon="lock-closed" placeholder="Password" secureTextEntry value={form.password} onChangeText={setField('password')} />
            <FormInput icon="lock-closed" placeholder="Retype Password" secureTextEntry value={form.repeat} onChangeText={setField('repeat')} />
            <TouchableOpacity style={styles.agreement} onPress={() => setAgreed(!agreed)}>
              <View style={[styles.checkbox, agreed && styles.checkboxActive]}>
                {agreed ? <Ionicons name="checkmark" size={14} color={colors.white} /> : null}
              </View>
              <Text style={styles.agreementText}>
                I agree to the <Text style={styles.bold}>Terms & Privacy</Text>
              </Text>
            </TouchableOpacity>
            <RoundButton onPress={() => navigation.replace('Main')}>Sign Up</RoundButton>
            <Text style={styles.signIn}>
              Have an account?{' '}
              <Text style={styles.bold} onPress={() => navigation.goBack()}>Sign In</Text>
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  login: { flex: 1, backgroundColor: colors.primary },
  loginContent: { flexGrow: 1, paddingTop: 16 },
  ellipsis: {
    color: colors.white,
    fontSize: 25,
    lineHeight: 25,
    letterSpacing: 2,
    marginLeft: 36,
    fontFamily: fonts.bold,
  },
  logo: { width: 212, height: 207, resizeMode: 'contain', alignSelf: 'center', marginTop: 36 },
  brand: {
    color: '#F6DF70',
    textAlign: 'center',
    fontSize: 47,
    fontFamily: fonts.bold,
    marginTop: 12,
  },
  tagline: {
    color: colors.white,
    textAlign: 'center',
    fontSize: 18,
    letterSpacing: 0.8,
    fontFamily: fonts.regular,
    marginBottom: 44,
  },
  loginFields: { paddingHorizontal: 54, gap: 18, marginBottom: 24 },
  loginPanel: {
    flex: 1,
    backgroundColor: colors.white,
    paddingHorizontal: 54,
    paddingTop: 20,
    paddingBottom: 35,
    gap: 12,
    borderTopLeftRadius: 42,
    borderTopRightRadius: 42,
  },
  forgot: {
    textAlign: 'center',
    color: colors.muted,
    fontFamily: fonts.regular,
    fontSize: 12,
    marginBottom: 10,
  },
  or: { fontFamily: fonts.regular, textAlign: 'center', color: colors.muted, fontSize: 14 },
  register: { flex: 1, backgroundColor: colors.white },
  registerScroll: { flexGrow: 1 },
  registerHeader: {
    height: 289,
    backgroundColor: colors.primary,
    borderBottomLeftRadius: 42,
    borderBottomRightRadius: 42,
    paddingTop: 16,
    paddingHorizontal: 35,
  },
  headerIcons: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  registerTitle: {
    marginTop: 18,
    color: colors.white,
    fontFamily: fonts.regular,
    fontSize: 40,
    lineHeight: 44,
  },
  registerTitleStrong: {
    color: colors.white,
    fontFamily: fonts.bold,
    fontSize: 42,
    lineHeight: 43,
  },
  form: { paddingTop: 53, paddingHorizontal: 53, gap: 19 },
  agreement: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 30, marginLeft: 6, marginBottom: 10 },
  checkbox: { width: 16, height: 16, borderRadius: 4, borderColor: colors.muted, borderWidth: 1.4, alignItems: 'center', justifyContent: 'center' },
  checkboxActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  agreementText: { fontFamily: fonts.regular, color: colors.muted, fontSize: 11 },
  bold: { fontFamily: fonts.semibold, color: colors.primary },
  signIn: {
    marginTop: 27,
    marginBottom: 22,
    textAlign: 'center',
    color: colors.muted,
    fontFamily: fonts.regular,
    fontSize: 11,
  },
});
