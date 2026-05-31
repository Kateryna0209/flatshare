import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

import { ActionButton, Card, IconCircle, ItemCheck, SectionTitle, Avatar } from '../components/UI';
import { recentExpenses, shoppingItems } from '../data/mockData';
import { colors, fonts } from '../theme';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.hero}>
        <Text style={styles.heading}>Home</Text>
        <Ionicons name="notifications-outline" size={26} color={colors.white} />
      </View>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <Card style={styles.chore}>
          <Text style={styles.choreTitle}>Today's Chore</Text>
          <View style={styles.choreLine}>
            <IconCircle icon="brush-outline" size={57} />
            <View style={styles.grow}>
              <Text style={styles.choreText}><Text style={styles.accent}>Alex</Text> is cleaning</Text>
              <Text style={styles.boldText}>Kitchen</Text>
              <Text style={styles.time}><Ionicons name="time-outline" size={12} />  Today</Text>
            </View>
            <ActionButton icon="checkmark-circle-outline" style={styles.done}>Mark as done</ActionButton>
          </View>
        </Card>
        <Card style={styles.block}>
          <SectionTitle title="Recent Expenses" />
          {recentExpenses.map((expense, index) => (
            <View key={expense.id} style={[styles.expense, index !== recentExpenses.length - 1 && styles.border]}>
              <Avatar size={33} />
              <Text style={styles.person}>{expense.user}</Text>
              <Text style={styles.detail}>{expense.title}</Text>
              <Text style={styles.amount}>{expense.amount}</Text>
              <Text style={styles.date}>{expense.date}</Text>
            </View>
          ))}
        </Card>
        <Card style={styles.block}>
          <SectionTitle title="My Shopping List" />
          {shoppingItems.slice(0, 3).map((item) => (
            <View key={item.id} style={styles.shopRow}>
              <IconCircle icon={item.icon} size={34} />
              <Text style={styles.shopName}>{item.name}</Text>
              <ItemCheck />
            </View>
          ))}
          <ActionButton light icon="add" style={styles.add}>Add Item</ActionButton>
        </Card>
        <Card style={styles.block}>
          <SectionTitle title="Upcoming Chores" action="View Schedule" />
          <View style={styles.upcoming}>
            <IconCircle icon="calendar-outline" size={40} />
            <View style={styles.grow}>
              <Text style={styles.accent}>Julia</Text>
              <Text style={styles.small}>Bathroom</Text>
            </View>
            <View>
              <Text style={styles.person}>Tomorrow</Text>
              <Text style={styles.small}>10:00 AM</Text>
            </View>
            <Ionicons name="chevron-forward" size={17} color={colors.muted} />
          </View>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.page },
  hero: {
    height: 67,
    backgroundColor: colors.primaryBright,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingHorizontal: 23,
    paddingTop: 22,
  },
  heading: { color: colors.white, fontFamily: fonts.bold, fontSize: 24 },
  content: { paddingHorizontal: 16, paddingTop: 14, paddingBottom: 18, gap: 11 },
  chore: { padding: 17 },
  choreTitle: { fontFamily: fonts.semibold, fontSize: 14, marginBottom: 12, color: colors.text },
  choreLine: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  grow: { flex: 1 },
  choreText: { fontFamily: fonts.regular, color: colors.text, fontSize: 12 },
  accent: { fontFamily: fonts.semibold, color: colors.primaryBright, fontSize: 12 },
  boldText: { color: colors.text, fontFamily: fonts.semibold, fontSize: 14, marginTop: 3 },
  time: { fontFamily: fonts.regular, color: colors.muted, fontSize: 11, marginTop: 6 },
  done: {
    minHeight: 42,
    paddingHorizontal: 12,
  },
  block: { padding: 16 },
  expense: { height: 44, flexDirection: 'row', alignItems: 'center', gap: 9 },
  border: { borderBottomColor: colors.line, borderBottomWidth: 1 },
  person: { fontFamily: fonts.semibold, color: colors.text, fontSize: 11, minWidth: 44 },
  detail: { flex: 1, fontFamily: fonts.regular, color: colors.muted, fontSize: 10 },
  amount: { fontFamily: fonts.semibold, color: colors.text, fontSize: 11, width: 43 },
  date: { fontFamily: fonts.regular, color: colors.muted, fontSize: 10 },
  shopRow: { flexDirection: 'row', alignItems: 'center', gap: 13, marginBottom: 12 },
  shopName: { flex: 1, fontFamily: fonts.medium, color: colors.text, fontSize: 11 },
  add: {
    minHeight: 42,
    marginTop: 2,
  },
  upcoming: { flexDirection: 'row', gap: 12, alignItems: 'center' },
  small: { fontFamily: fonts.regular, color: colors.muted, fontSize: 10, marginTop: 2 },
});
