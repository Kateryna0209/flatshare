import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { ActionButton, Avatar, Card, IconCircle, SectionTitle } from '../components/UI';
import { profileActions } from '../data/mockData';
import { colors, fonts } from '../theme';

export default function ProfileScreen({ navigation }) {
  const handleLogout = () => {
    navigation.getParent()?.reset({
      index: 0,
      routes: [{ name: 'Login' }],
    });
  };

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.heading}>Profile</Text>
        <TouchableOpacity style={styles.settings}>
          <Ionicons name="settings-outline" color={colors.white} size={20} />
        </TouchableOpacity>
      </View>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={styles.identity}>
          <Avatar size={110} />
          <Text style={styles.name}>Alex</Text>
          <Text style={styles.email}>alex@example.com</Text>
        </View>
        <View style={styles.tabs}>
          <View style={styles.selectedTab}><Text style={styles.selectedText}>Account</Text></View>
          <Text style={styles.tabText}>Active Groups</Text>
        </View>
        <Card style={styles.actions}>
          {profileActions.map((action, index) => (
            <View key={action.id} style={[styles.action, index < profileActions.length - 1 && styles.border]}>
              <IconCircle icon={action.icon} size={40} />
              <Text style={styles.actionText}>{action.label}</Text>
              <Ionicons name="chevron-forward-outline" size={19} color={colors.muted} />
            </View>
          ))}
        </Card>
        <Card style={styles.groups}>
          <SectionTitle title="Active Groups" />
          <View style={styles.group}>
            <IconCircle icon="home-outline" size={44} />
            <View style={styles.flex}>
              <Text style={styles.groupName}>Apartment</Text>
              <Text style={styles.small}>4 members</Text>
            </View>
            <View>
              <Text style={styles.owed}>120 zł</Text>
              <Text style={styles.small}>You owe</Text>
            </View>
            <Ionicons name="chevron-forward-outline" size={19} color={colors.muted} />
          </View>
        </Card>
        <ActionButton danger icon="log-out-outline" style={styles.logout} onPress={handleLogout}>Log Out</ActionButton>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.page },
  header: {
    height: 67,
    backgroundColor: colors.primary,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 14,
  },
  heading: { fontFamily: fonts.bold, color: colors.white, fontSize: 25 },
  settings: {
    height: 40,
    width: 44,
    borderColor: '#80A49D',
    borderWidth: 1,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: { paddingBottom: 18 },
  identity: {
    height: 196,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    backgroundColor: colors.white,
    borderTopLeftRadius: 21,
    borderTopRightRadius: 21,
  },
  name: { fontFamily: fonts.bold, color: colors.text, fontSize: 27, marginTop: 7 },
  email: { fontFamily: fonts.regular, color: colors.muted, fontSize: 13 },
  tabs: {
    marginHorizontal: 17,
    marginTop: 17,
    height: 47,
    borderRadius: 13,
    backgroundColor: '#F0F1F3',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 3,
  },
  selectedTab: {
    flex: 1,
    height: 41,
    borderRadius: 11,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedText: { fontFamily: fonts.semibold, color: colors.primaryBright, fontSize: 13 },
  tabText: { flex: 1, textAlign: 'center', fontFamily: fonts.medium, color: colors.muted, fontSize: 13 },
  actions: { margin: 17, paddingVertical: 7 },
  action: { flexDirection: 'row', alignItems: 'center', height: 61, gap: 15 },
  border: { borderBottomColor: colors.line, borderBottomWidth: 1 },
  actionText: { flex: 1, fontFamily: fonts.medium, color: colors.text, fontSize: 13 },
  groups: { marginHorizontal: 17, marginTop: 0 },
  group: { flexDirection: 'row', gap: 13, alignItems: 'center' },
  logout: {
    minHeight: 42,
    marginHorizontal: 17,
    marginTop: 14,
  },
  flex: { flex: 1 },
  groupName: { fontFamily: fonts.medium, fontSize: 13, color: colors.text },
  small: { fontFamily: fonts.regular, fontSize: 10, color: colors.muted, marginTop: 4 },
  owed: { fontFamily: fonts.semibold, color: colors.text, fontSize: 12, textAlign: 'right' },
});
