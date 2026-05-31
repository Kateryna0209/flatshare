import { Ionicons } from '@expo/vector-icons';
import { Text, TextInput, TouchableOpacity, View, StyleSheet } from 'react-native';

import { colors, fonts, shadow } from '../theme';

export function Card({ children, style }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export function SectionTitle({ title, action = 'View All' }) {
  return (
    <View style={styles.sectionRow}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {action ? <Text style={styles.action}>{action}</Text> : null}
    </View>
  );
}

export function IconCircle({ icon, size = 40, style }) {
  return (
    <View style={[styles.iconCircle, { width: size, height: size, borderRadius: size / 2 }, style]}>
      <Ionicons name={icon} size={size * 0.5} color={colors.primaryBright} />
    </View>
  );
}

export function Avatar({ name, size = 38 }) {
  return (
    <View style={[styles.avatar, { width: size, height: size, borderRadius: size / 2 }]}>
      <Ionicons name="person" size={size * 0.6} color={colors.primaryBright} />
    </View>
  );
}

export function RoundButton({ children, light = false, style, onPress }) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8} style={[styles.button, light && styles.lightButton, style]}>
      <Text style={[styles.buttonText, light && styles.lightButtonText]}>{children}</Text>
    </TouchableOpacity>
  );
}

export function ActionButton({ children, icon, light = false, danger = false, style, onPress }) {
  const iconColor = danger ? colors.red : light ? colors.primaryBright : colors.white;

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={[styles.actionButton, light && styles.actionButtonLight, danger && styles.actionButtonDanger, style]}
    >
      {icon ? <Ionicons name={icon} size={20} color={iconColor} /> : null}
      <Text style={[styles.actionButtonText, light && styles.actionButtonTextLight, danger && styles.actionButtonTextDanger]}>
        {children}
      </Text>
    </TouchableOpacity>
  );
}

export function FormInput({ icon, placeholder, secureTextEntry, value, onChangeText, inverse = false }) {
  return (
    <View style={[styles.field, inverse && styles.inverseField]}>
      <Ionicons name={icon} size={17} color={inverse ? '#91A9A4' : '#B6C4C1'} />
      <TextInput
        placeholder={placeholder}
        placeholderTextColor="#9CA8A6"
        secureTextEntry={secureTextEntry}
        value={value}
        onChangeText={onChangeText}
        style={[styles.input, inverse && styles.inverseInput]}
      />
    </View>
  );
}

export function ItemCheck({ checked = false }) {
  return (
    <View style={[styles.check, checked && styles.checked]}>
      {checked ? <Ionicons name="checkmark" color={colors.white} size={15} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: 18,
    padding: 16,
    ...shadow,
  },
  sectionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  sectionTitle: {
    color: colors.text,
    fontFamily: fonts.semibold,
    fontSize: 14,
  },
  action: {
    color: colors.primaryBright,
    fontFamily: fonts.medium,
    fontSize: 11,
  },
  iconCircle: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.mint,
  },
  avatar: {
    backgroundColor: colors.mint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  button: {
    height: 58,
    borderRadius: 30,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: colors.white,
    fontFamily: fonts.medium,
    fontSize: 16,
  },
  lightButton: {
    backgroundColor: '#D6E4E1',
  },
  lightButtonText: {
    color: colors.primary,
  },
  actionButton: {
    minHeight: 42,
    borderRadius: 21,
    backgroundColor: colors.primaryBright,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 16,
  },
  actionButtonLight: {
    backgroundColor: colors.mint,
  },
  actionButtonDanger: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: '#F0D8D4',
  },
  actionButtonText: {
    color: colors.white,
    fontFamily: fonts.semibold,
    fontSize: 12,
  },
  actionButtonTextLight: {
    color: colors.primaryBright,
  },
  actionButtonTextDanger: {
    color: colors.red,
  },
  field: {
    height: 58,
    borderWidth: 2,
    borderColor: colors.primary,
    borderRadius: 30,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 30,
    gap: 14,
  },
  inverseField: {
    borderColor: '#F0F5F3',
  },
  input: {
    flex: 1,
    color: colors.text,
    fontFamily: fonts.regular,
    fontSize: 15,
  },
  inverseInput: {
    color: colors.white,
  },
  check: {
    height: 22,
    width: 22,
    borderRadius: 12,
    borderWidth: 1.6,
    borderColor: '#C3CCCB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checked: {
    borderColor: colors.primaryBright,
    backgroundColor: colors.primaryBright,
  },
});
