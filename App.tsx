import { useState } from 'react';
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

const prayers = [
  { name: 'الفجر', time: '05:12', icon: '☾' },
  { name: 'الشروق', time: '06:34', icon: '☀' },
  { name: 'الظهر', time: '12:18', icon: '◉' },
  { name: 'العصر', time: '15:38', icon: '◌' },
  { name: 'المغرب', time: '18:02', icon: '◑' },
  { name: 'العشاء', time: '19:20', icon: '✦' },
];

const adhkar = [
  { title: 'أذكار الصباح', count: '24 ذكر', icon: '☀', color: '#F3A83B' },
  { title: 'أذكار المساء', count: '18 ذكر', icon: '☾', color: '#6D7FC5' },
  { title: 'أذكار النوم', count: '12 ذكر', icon: '◒', color: '#8D71B8' },
  { title: 'أذكار بعد الصلاة', count: '10 أذكار', icon: '❖', color: '#5AA47B' },
];

function Home() {
  return (
    <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
      <View style={styles.hero}>
        <View style={styles.heroTop}>
          <View>
            <Text style={styles.location}>الرياض، السعودية</Text>
            <Text style={styles.date}>الأحد، 14 ديسمبر 2026</Text>
          </View>
          <View style={styles.bell}><Text style={styles.bellText}>♢</Text></View>
        </View>
        <View style={styles.nextPrayer}>
          <Text style={styles.nextLabel}>الصلاة القادمة</Text>
          <Text style={styles.nextName}>الظهر</Text>
          <Text style={styles.nextTime}>12:18</Text>
          <Text style={styles.remaining}>متبقي 01:42:20</Text>
        </View>
        <View style={styles.progressTrack}>
          <View style={styles.progressFill} />
        </View>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>مواقيت اليوم</Text>
        <Text style={styles.sectionLink}>التفاصيل ‹</Text>
      </View>
      <View style={styles.prayerCard}>
        {prayers.map((prayer, index) => (
          <View key={prayer.name} style={[styles.prayerRow, index === 2 && styles.activePrayer]}>
            <Text style={[styles.prayerIcon, index === 2 && styles.activeText]}>{prayer.icon}</Text>
            <Text style={[styles.prayerName, index === 2 && styles.activeText]}>{prayer.name}</Text>
            <Text style={[styles.prayerTime, index === 2 && styles.activeText]}>{prayer.time}</Text>
          </View>
        ))}
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>خدماتي</Text>
      </View>
      <View style={styles.services}>
        {adhkar.map((item) => (
          <Pressable key={item.title} style={styles.service}>
            <View style={[styles.serviceIcon, { backgroundColor: item.color }]}>
              <Text style={styles.serviceIconText}>{item.icon}</Text>
            </View>
            <Text style={styles.serviceTitle}>{item.title}</Text>
            <Text style={styles.serviceCount}>{item.count}</Text>
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}

function Quran() {
  const surahs = [
    ['الفاتحة', '7 آيات', 'مكية'],
    ['البقرة', '286 آية', 'مدنية'],
    ['آل عمران', '200 آية', 'مدنية'],
    ['النساء', '176 آية', 'مدنية'],
    ['المائدة', '120 آية', 'مدنية'],
  ];
  return (
    <View style={styles.simplePage}>
      <Text style={styles.pageTitle}>القرآن الكريم</Text>
      <View style={styles.search}>
        <Text style={styles.searchText}>⌕   ابحث عن سورة</Text>
      </View>
      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        {surahs.map(([name, ayahs, place], index) => (
          <Pressable key={name} style={styles.surahRow}>
            <View style={styles.surahNumber}><Text style={styles.surahNumberText}>{index + 1}</Text></View>
            <View style={{ alignItems: 'flex-end', flex: 1 }}>
              <Text style={styles.surahName}>{name}</Text>
              <Text style={styles.surahMeta}>{place} • {ayahs}</Text>
            </View>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

function Dhikr() {
  return (
    <View style={styles.simplePage}>
      <Text style={styles.pageTitle}>الأذكار</Text>
      {adhkar.map((item) => (
        <Pressable key={item.title} style={styles.dhikrRow}>
          <View style={[styles.dhikrIcon, { backgroundColor: item.color }]}><Text style={styles.dhikrIconText}>{item.icon}</Text></View>
          <View style={{ alignItems: 'flex-end', flex: 1 }}>
            <Text style={styles.dhikrTitle}>{item.title}</Text>
            <Text style={styles.dhikrCount}>{item.count}</Text>
          </View>
          <Text style={styles.chevron}>‹</Text>
        </Pressable>
      ))}
    </View>
  );
}

export default function App() {
  const [tab, setTab] = useState<'home' | 'quran' | 'dhikr'>('home');

  return (
    <SafeAreaProvider
      initialMetrics={{
        frame: { x: 0, y: 0, width: 0, height: 0 },
        insets: { top: 0, left: 0, right: 0, bottom: 0 },
      }}
    >
      <View style={styles.safe}>
        {tab === 'home' && <Home />}
        {tab === 'quran' && <Quran />}
        {tab === 'dhikr' && <Dhikr />}
        <View style={styles.nav}>
          {([
            ['home', 'الرئيسية', '⌂'],
            ['quran', 'القرآن', '۞'],
            ['dhikr', 'الأذكار', '☼'],
          ] as const).map(([key, label, icon]) => (
            <Pressable key={key} onPress={() => setTab(key)} style={styles.navItem}>
              <Text style={[styles.navIcon, tab === key && styles.navActive]}>{icon}</Text>
              <Text style={[styles.navLabel, tab === key && styles.navActive]}>{label}</Text>
            </Pressable>
          ))}
        </View>
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F7F8F5' },
  scroll: { padding: 18, paddingBottom: 110 },
  hero: {
    backgroundColor: '#174B40',
    borderRadius: 24,
    padding: 20,
    minHeight: 205,
  },
  heroTop: { flexDirection: 'row-reverse', justifyContent: 'space-between', alignItems: 'flex-start' },
  location: { color: '#FFF', fontSize: 16, fontWeight: '700', textAlign: 'right' },
  date: { color: '#C4D5D0', fontSize: 12, marginTop: 4, textAlign: 'right' },
  bell: { width: 38, height: 38, borderRadius: 19, backgroundColor: '#FFFFFF18', alignItems: 'center', justifyContent: 'center' },
  bellText: { color: '#FFF', fontSize: 18 },
  nextPrayer: { alignItems: 'center', marginTop: 14 },
  nextLabel: { color: '#BFD1CC', fontSize: 12 },
  nextName: { color: '#FFF', fontSize: 20, fontWeight: '800', marginTop: 3 },
  nextTime: { color: '#FFF', fontSize: 38, lineHeight: 44, fontWeight: '800' },
  remaining: { color: '#D7E4E0', fontSize: 11 },
  progressTrack: { height: 4, backgroundColor: '#FFFFFF25', borderRadius: 2, marginTop: 12, overflow: 'hidden' },
  progressFill: { height: 4, width: '62%', backgroundColor: '#E9C46A', borderRadius: 2 },
  sectionHeader: { marginTop: 20, marginBottom: 10, flexDirection: 'row-reverse', justifyContent: 'space-between', alignItems: 'center' },
  sectionTitle: { color: '#20332F', fontSize: 18, fontWeight: '800' },
  sectionLink: { color: '#5E7A72', fontSize: 12 },
  prayerCard: { backgroundColor: '#FFF', borderRadius: 18, paddingHorizontal: 12, ...Platform.select({ web: { boxShadow: '0 6px 24px rgba(27,70,59,0.07)' }, default: { elevation: 2 } }) },
  prayerRow: { height: 47, flexDirection: 'row-reverse', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#EFF1EE', paddingHorizontal: 8, borderRadius: 10 },
  activePrayer: { backgroundColor: '#174B40', borderBottomWidth: 0, marginHorizontal: -4, paddingHorizontal: 12 },
  prayerIcon: { width: 32, color: '#86A098', fontSize: 17, textAlign: 'center' },
  prayerName: { flex: 1, color: '#3D4C48', fontSize: 14, textAlign: 'right', fontWeight: '600' },
  prayerTime: { width: 60, color: '#263B35', fontSize: 14, textAlign: 'left', fontWeight: '700' },
  activeText: { color: '#FFF' },
  services: { flexDirection: 'row-reverse', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 12 },
  service: { width: '48%', height: 96, backgroundColor: '#FFF', borderRadius: 16, alignItems: 'flex-end', justifyContent: 'center', paddingHorizontal: 14 },
  serviceIcon: { position: 'absolute', left: 12, width: 43, height: 43, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  serviceIconText: { color: '#FFF', fontSize: 20 },
  serviceTitle: { color: '#263A35', fontSize: 13, fontWeight: '800', width: '58%', textAlign: 'right' },
  serviceCount: { color: '#96A39F', fontSize: 10, marginTop: 5, width: '58%', textAlign: 'right' },
  simplePage: { flex: 1, padding: 18, paddingBottom: 100 },
  pageTitle: { color: '#20332F', fontSize: 24, fontWeight: '800', textAlign: 'right', marginBottom: 16 },
  search: { height: 48, backgroundColor: '#FFF', borderRadius: 14, justifyContent: 'center', alignItems: 'flex-end', paddingHorizontal: 16, marginBottom: 12 },
  searchText: { color: '#98A49F', fontSize: 14 },
  surahRow: { height: 72, backgroundColor: '#FFF', borderRadius: 15, marginBottom: 8, paddingHorizontal: 12, flexDirection: 'row-reverse', alignItems: 'center' },
  surahNumber: { width: 38, height: 38, borderRadius: 19, backgroundColor: '#EFF5F1', alignItems: 'center', justifyContent: 'center', marginLeft: 12 },
  surahNumberText: { color: '#174B40', fontWeight: '800' },
  surahName: { color: '#263A35', fontSize: 16, fontWeight: '800' },
  surahMeta: { color: '#98A49F', fontSize: 11, marginTop: 4 },
  dhikrRow: { height: 82, backgroundColor: '#FFF', borderRadius: 16, marginBottom: 10, paddingHorizontal: 14, flexDirection: 'row-reverse', alignItems: 'center' },
  dhikrIcon: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center', marginLeft: 12 },
  dhikrIconText: { color: '#FFF', fontSize: 21 },
  dhikrTitle: { color: '#263A35', fontSize: 15, fontWeight: '800' },
  dhikrCount: { color: '#98A49F', fontSize: 11, marginTop: 5 },
  chevron: { color: '#98A49F', fontSize: 22, marginRight: 8 },
  nav: { position: 'absolute', left: 18, right: 18, bottom: 18, height: 68, backgroundColor: '#FFF', borderRadius: 24, flexDirection: 'row-reverse', alignItems: 'center', justifyContent: 'space-around', borderWidth: 1, borderColor: '#EDF0EC', ...Platform.select({ web: { boxShadow: '0 8px 28px rgba(23,75,64,0.12)' }, default: { elevation: 8 } }) },
  navItem: { width: 80, alignItems: 'center' },
  navIcon: { color: '#A2ADA9', fontSize: 20, height: 24 },
  navLabel: { color: '#A2ADA9', fontSize: 11, marginTop: 3 },
  navActive: { color: '#174B40', fontWeight: '800' },
});
