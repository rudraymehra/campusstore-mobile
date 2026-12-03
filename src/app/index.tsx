import { ScrollView, StatusBar, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <StatusBar barStyle="light-content" />

      {/* HEADER: app identity + campus location */}
      <View style={styles.header}>
        <View style={styles.topRow}>
          <View style={styles.brandBlock}>
            <Text style={styles.brand}>CAMPUSSTORE</Text>
            <Text style={styles.tagline}>Ready for your next class</Text>
          </View>

          <View style={styles.badge}>
            <Text style={styles.badgeEmoji}>🎒</Text>
          </View>
        </View>

        <View style={styles.locationRow}>
          <Text style={styles.locationIcon}>📍</Text>
          <View style={styles.locationDetails}>
            <Text style={styles.locationTitle}>North Campus</Text>
            <Text style={styles.locationSubtitle}>Pick-up at Hostel Block C, Gate 2</Text>
          </View>
          <View style={styles.openPill}>
            <Text style={styles.openPillText}>Open till 10 PM</Text>
          </View>
        </View>
      </View>

      {/* BODY: search + scrollable content */}
      <View style={styles.body}>
        <View style={styles.searchSection}>
          <View style={styles.searchBox}>
            <Text style={styles.searchIcon}>🔍</Text>
            {/* Uncontrolled for Assignment 1 — state comes in Assignment 2 */}
            <TextInput
              style={styles.searchInput}
              placeholder="Search notebooks, snacks, bottles..."
              placeholderTextColor="#8A8F98"
              accessibilityLabel="Search campus essentials"
              returnKeyType="search"
            />
          </View>
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled">
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Shop by Category</Text>
            <Text style={styles.sectionIntro}>
              Everything a student needs between lectures, labs and late-night study sessions —
              stationery, snacks, study gear, bottles and room essentials, all in one place on
              campus.
            </Text>
          </View>

          <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>How CampusStore works</Text>
            <Text style={styles.infoText}>1. Browse a category to see what is in stock.</Text>
            <Text style={styles.infoText}>2. Check the pack size and price.</Text>
            <Text style={styles.infoText}>3. Walk over to the pick-up counter between classes.</Text>
          </View>

          <View style={styles.tipCard}>
            <Text style={styles.tipLabel}>CAMPUS TIP</Text>
            <Text style={styles.tipText}>
              Exam week is coming — stock up on highlighters and sticky notes early.
            </Text>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#1F3A5F',
  },

  // HEADER
  header: {
    backgroundColor: '#1F3A5F',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 20,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brandBlock: {
    flex: 1,
  },
  brand: {
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 2,
    color: '#F2B33D',
  },
  tagline: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
    marginTop: 4,
  },
  badge: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F2B33D',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
  },
  badgeEmoji: {
    fontSize: 24,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
  },
  locationIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  locationDetails: {
    flex: 1,
  },
  locationTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  locationSubtitle: {
    fontSize: 13,
    color: '#C9D3E0',
    marginTop: 2,
  },
  openPill: {
    backgroundColor: '#2C4D78',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginLeft: 8,
  },
  openPillText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },

  // BODY
  body: {
    flex: 1,
    backgroundColor: '#F7F5F0',
  },

  // SEARCH
  searchSection: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E3DED3',
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 52,
  },
  searchIcon: {
    fontSize: 18,
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#1B1B1F',
    paddingVertical: 0,
  },

  // SCROLL CONTENT
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 120,
  },
  section: {
    paddingTop: 16,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1B1B1F',
  },
  sectionIntro: {
    fontSize: 15,
    lineHeight: 22,
    color: '#5B6270',
    marginTop: 8,
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#E3DED3',
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F3A5F',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    lineHeight: 22,
    color: '#3D4350',
  },
  tipCard: {
    backgroundColor: '#FFF4DC',
    borderRadius: 16,
    padding: 16,
    marginTop: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#F2B33D',
  },
  tipLabel: {
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1,
    color: '#A06A00',
  },
  tipText: {
    fontSize: 14,
    lineHeight: 21,
    color: '#3D4350',
    marginTop: 4,
  },
});
