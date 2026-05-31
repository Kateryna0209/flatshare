import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, G } from 'react-native-svg';

import { Card, Avatar, SectionTitle } from '../components/UI';
import { members, recentExpenses } from '../data/mockData';
import { colors, fonts } from '../theme';

function DonutChart() {
  const radius = 48;
  const circumference = 2 * Math.PI * radius;
  let start = 0;
  return (
    <View style={styles.donutWrap}>
      <Svg width={120} height={120} viewBox="0 0 120 120">
        <G rotation="-90" origin="60, 60">
          {members.map((member) => {
            const fraction = parseInt(member.percent, 10) / 100;
            const length = fraction * circumference;
            const circle = (
              <Circle
                key={member.id}
                cx="60"
                cy="60"
                r={radius}
                fill="none"
                stroke={member.color}
                strokeWidth="20"
                strokeDasharray={`${length} ${circumference - length}`}
                strokeDashoffset={-start}
              />
            );
            start += length;
            return circle;
          })}
        </G>
      </Svg>
      <View style={styles.donutText}>
        <Text style={styles.donutAmount}>320 zł</Text>
        <Text style={styles.donutLabel}>Total</Text>
      </View>
    </View>
  );
}

function BarChart() {
  const bars = [20, 39, 57, 44, 78, 78, 99];
  const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  return (
    <View style={styles.chart}>
      <View style={styles.bars}>
        {bars.map((height, index) => (
          <View key={labels[index]} style={styles.barColumn}>
            <View style={[styles.bar, { height }]} />
            <Text style={styles.day}>{labels[index]}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

export default function AnalysisScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <Text style={styles.title}>Analysis</Text>
          <Ionicons name="notifications-outline" color={colors.white} size={26} />
        </View>
        <View style={styles.picker}>
          <Ionicons name="calendar-outline" size={16} color={colors.primaryBright} />
          <Text style={styles.pickerText}>April</Text>
          <Ionicons name="chevron-down-outline" size={15} color={colors.muted} />
        </View>
      </View>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Card style={styles.summary}>
          <View style={styles.totalRow}>
            <View>
              <Text style={styles.caption}>Total Expenses</Text>
              <Text style={styles.total}>320 zł</Text>
              <Text style={styles.change}>↓ 12% less than March</Text>
            </View>
            <DonutChart />
          </View>
          {members.map((member) => (
            <View key={member.id} style={styles.member}>
              <View style={[styles.dot, { backgroundColor: member.color }]} />
              <View style={styles.memberName}>
                <Text style={styles.label}>{member.name}</Text>
                <Text style={styles.memberAmount}>{member.amount}</Text>
              </View>
              <Text style={styles.percent}>{member.percent}</Text>
              <View style={styles.progress}>
                <View style={[styles.progressFill, { width: member.percent, backgroundColor: member.color }]} />
              </View>
              <Ionicons name="chevron-forward-outline" size={16} color={colors.muted} />
            </View>
          ))}
        </Card>
        <Card style={styles.overview}>
          <Text style={styles.sectionHeading}>Spending Overview</Text>
          <BarChart />
        </Card>
        <Card>
          <SectionTitle title="Recent Shared Expenses" action="" />
          {recentExpenses.map((expense, index) => (
            <View key={expense.id} style={[styles.expense, index < recentExpenses.length - 1 && styles.border]}>
              <Avatar size={29} />
              <Text style={styles.expenseName}>{expense.user}</Text>
              <Text style={styles.expenseDetail}>{expense.title}</Text>
              <Text style={styles.expenseAmount}>{expense.amount}</Text>
              <Text style={styles.expenseDate}>{expense.date}</Text>
            </View>
          ))}
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.page },
  header: {
    height: 137,
    backgroundColor: colors.primaryBright,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    paddingTop: 22,
    paddingHorizontal: 22,
  },
  content: { padding: 18, gap: 11, paddingBottom: 18 },
  titleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontFamily: fonts.bold, fontSize: 23, color: colors.white },
  picker: {
    width: 106,
    height: 32,
    borderRadius: 8,
    backgroundColor: colors.white,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 9,
    marginTop: 21,
  },
  pickerText: { fontFamily: fonts.medium, fontSize: 12, color: colors.text, flex: 1 },
  summary: { padding: 18 },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  caption: { fontFamily: fonts.regular, fontSize: 11, color: colors.muted },
  total: { fontFamily: fonts.bold, color: colors.primaryBright, fontSize: 34, marginVertical: 9 },
  change: { fontFamily: fonts.regular, fontSize: 10, color: colors.primaryBright },
  donutWrap: { width: 120, height: 120, justifyContent: 'center', alignItems: 'center' },
  donutText: { position: 'absolute', alignItems: 'center' },
  donutAmount: { fontFamily: fonts.semibold, color: colors.text, fontSize: 13 },
  donutLabel: { fontFamily: fonts.medium, color: colors.primaryBright, fontSize: 10 },
  member: { height: 45, flexDirection: 'row', alignItems: 'center', gap: 12 },
  dot: { height: 14, width: 14, borderRadius: 7 },
  memberName: { width: 62 },
  label: { fontFamily: fonts.regular, color: colors.text, fontSize: 10 },
  memberAmount: { fontFamily: fonts.semibold, color: colors.text, fontSize: 11, marginTop: 2 },
  percent: { width: 30, fontFamily: fonts.medium, color: colors.primaryBright, fontSize: 10 },
  progress: { height: 3, backgroundColor: colors.line, flex: 1, borderRadius: 2 },
  progressFill: { height: 3, borderRadius: 2 },
  overview: { padding: 15 },
  sectionHeading: { fontFamily: fonts.semibold, color: colors.text, fontSize: 12, marginBottom: 8 },
  chart: { height: 108 },
  bars: { flexDirection: 'row', height: 108, alignItems: 'flex-end', justifyContent: 'space-around' },
  barColumn: { alignItems: 'center', justifyContent: 'flex-end', height: '100%', gap: 5 },
  bar: { width: 17, borderRadius: 3, backgroundColor: colors.mintDark },
  day: { fontFamily: fonts.regular, color: colors.muted, fontSize: 9 },
  expense: { height: 39, flexDirection: 'row', alignItems: 'center', gap: 7 },
  border: { borderBottomWidth: 1, borderBottomColor: colors.line },
  expenseName: { width: 49, fontFamily: fonts.semibold, fontSize: 10, color: colors.text },
  expenseDetail: { flex: 1, fontFamily: fonts.regular, fontSize: 9, color: colors.muted },
  expenseAmount: { width: 43, fontFamily: fonts.semibold, fontSize: 10, color: colors.text },
  expenseDate: { fontFamily: fonts.regular, color: colors.muted, fontSize: 9 },
});
