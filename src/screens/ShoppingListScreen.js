import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

import { ActionButton, Avatar, Card, IconCircle, ItemCheck, SectionTitle } from '../components/UI';
import { purchased, shoppingItems } from '../data/mockData';
import { colors, fonts } from '../theme';

export default function ShoppingListScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <View style={styles.headingRow}>
          <View>
            <Text style={styles.heading}>List</Text>
            <Text style={styles.subtitle}>Track what we need and{'\n'}who bought what</Text>
          </View>
          <Ionicons name="notifications-outline" size={25} color={colors.white} />
        </View>
        <View style={styles.tabs}>
          <View style={styles.activeTab}><Text style={styles.activeTabText}>Shopping List</Text></View>
          <Text style={styles.tabText}>Purchase History</Text>
        </View>
      </View>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <Card style={styles.card}>
          <SectionTitle title="Shopping Now" />
          <Text style={styles.sectionSupport}>Items we need to buy</Text>
          {shoppingItems.map((item) => (
            <View key={item.id} style={styles.shopRow}>
              <IconCircle icon={item.icon} size={35} />
              <View style={styles.flex}>
                <Text style={styles.item}>{item.name}</Text>
                <Text style={styles.rowSupport}>Added by {item.addedBy}</Text>
              </View>
              <ItemCheck />
            </View>
          ))}
          <ActionButton light icon="add" style={styles.add}>Add Item</ActionButton>
        </Card>
        <Card style={styles.card}>
          <SectionTitle title="Bought This Month" />
          <Text style={styles.sectionSupport}>See who bought what</Text>
          {purchased.map((entry) => (
            <View key={entry.id} style={styles.bought}>
              <Avatar size={35} />
              <View style={styles.flex}>
                <Text style={styles.item}>{entry.user}</Text>
                <Text style={styles.rowSupport}>{entry.items}</Text>
              </View>
              <View style={styles.cost}>
                <Text style={styles.item}>{entry.amount}</Text>
                <Text style={styles.rowSupport}>{entry.date}</Text>
              </View>
            </View>
          ))}
        </Card>
        <Card style={styles.low}>
          <SectionTitle title="Low Stock" />
          <Text style={styles.sectionSupport}>Items running low</Text>
          <View style={styles.lowItems}>
            {shoppingItems.slice(0, 3).map((item) => (
              <View key={item.id} style={styles.lowItem}>
                <Ionicons name={item.icon} size={19} color={colors.primaryBright} />
                <View>
                  <Text style={styles.lowText}>{item.name}</Text>
                  <Text style={styles.lowAlert}>• Low</Text>
                </View>
              </View>
            ))}
          </View>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.page },
  header: {
    height: 158,
    backgroundColor: colors.primaryBright,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    paddingTop: 22,
    paddingHorizontal: 22,
  },
  headingRow: { flexDirection: 'row', justifyContent: 'space-between' },
  heading: { fontFamily: fonts.bold, fontSize: 25, color: colors.white },
  subtitle: { fontFamily: fonts.regular, color: '#D3E2DE', fontSize: 11, lineHeight: 17, marginTop: 6 },
  tabs: {
    height: 36,
    borderRadius: 10,
    backgroundColor: '#E6EFED',
    marginTop: 15,
    flexDirection: 'row',
    alignItems: 'center',
  },
  activeTab: {
    flex: 1,
    height: 31,
    borderRadius: 9,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 3,
  },
  activeTabText: { fontFamily: fonts.semibold, color: colors.primaryBright, fontSize: 10 },
  tabText: { flex: 1, textAlign: 'center', fontFamily: fonts.medium, color: colors.muted, fontSize: 10 },
  content: { padding: 16, gap: 11, paddingBottom: 18 },
  card: { padding: 16 },
  sectionSupport: { fontFamily: fonts.regular, color: colors.muted, fontSize: 9, marginTop: -8, marginBottom: 10 },
  rowSupport: { fontFamily: fonts.regular, color: colors.muted, fontSize: 9, marginTop: 0 },
  shopRow: { height: 43, flexDirection: 'row', alignItems: 'center', gap: 12 },
  flex: { flex: 1 },
  item: { fontFamily: fonts.semibold, fontSize: 10, color: colors.text, marginBottom: 3 },
  add: {
    minHeight: 42,
    marginTop: 8,
  },
  bought: { height: 46, flexDirection: 'row', gap: 11, alignItems: 'center' },
  cost: { alignItems: 'flex-end' },
  low: { padding: 15 },
  lowItems: { flexDirection: 'row', gap: 7, marginTop: 7 },
  lowItem: {
    flex: 1,
    borderRadius: 9,
    backgroundColor: colors.page,
    paddingHorizontal: 8,
    height: 42,
    alignItems: 'center',
    flexDirection: 'row',
    gap: 5,
  },
  lowText: { fontFamily: fonts.semibold, color: colors.text, fontSize: 8 },
  lowAlert: { fontFamily: fonts.medium, color: colors.red, fontSize: 8 },
});
