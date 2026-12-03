import { useRouter } from 'expo-router';
import { FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { categories, type Category } from '@/data/categories';
import { products } from '@/data/products';

export default function ExploreScreen() {
  const router = useRouter();

  const openCategory = (category: Category) => {
    router.push({
      pathname: '/category/[id]',
      params: { id: category.id },
    });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <FlatList
        data={categories}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.title}>Explore</Text>
            <Text style={styles.subtitle}>
              Every CampusStore aisle in one list. Tap an aisle to see what is on the shelf.
            </Text>

            <View style={styles.infoRow}>
              <View style={styles.infoBox}>
                <Text style={styles.infoValue}>{categories.length}</Text>
                <Text style={styles.infoLabel}>Categories</Text>
              </View>
              <View style={styles.infoBox}>
                <Text style={styles.infoValue}>{products.length}</Text>
                <Text style={styles.infoLabel}>Products</Text>
              </View>
              <View style={styles.infoBox}>
                <Text style={styles.infoValue}>10 PM</Text>
                <Text style={styles.infoLabel}>Open till</Text>
              </View>
            </View>
          </View>
        }
        renderItem={({ item }) => {
          const count = products.filter((product) => product.categoryId === item.id).length;
          return (
            <Pressable
              onPress={() => openCategory(item)}
              style={({ pressed }) => [styles.row, pressed && styles.pressed]}
              accessibilityRole="button"
              accessibilityLabel={`Open ${item.name}, ${count} products`}>
              <Image
                source={{ uri: item.image }}
                style={styles.rowImage}
                accessibilityLabel={`${item.name} category image`}
              />
              <View style={styles.rowText}>
                <Text style={styles.rowTitle}>{item.name}</Text>
                <Text style={styles.rowCount}>
                  {count > 0 ? `${count} products` : 'Restocking soon'}
                </Text>
              </View>
              <Text style={styles.chevron}>›</Text>
            </Pressable>
          );
        }}
        ListFooterComponent={
          <View style={styles.footer}>
            <Text style={styles.footerTitle}>📍 Pick-up counter</Text>
            <Text style={styles.footerText}>
              Hostel Block C, Gate 2, North Campus. Bring your student ID when you collect items.
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F5F0',
  },
  listContent: {
    padding: 20,
    paddingBottom: 120,
  },

  // HEADER
  header: {
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1F3A5F',
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 22,
    color: '#5B6270',
    marginTop: 6,
  },
  infoRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 16,
  },
  infoBox: {
    flex: 1,
    backgroundColor: '#1F3A5F',
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: 'center',
  },
  infoValue: {
    fontSize: 18,
    fontWeight: '800',
    color: '#F2B33D',
  },
  infoLabel: {
    fontSize: 12,
    color: '#C9D3E0',
    marginTop: 2,
  },

  // CATEGORY ROWS
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E3DED3',
    padding: 10,
    marginBottom: 10,
  },
  pressed: {
    opacity: 0.7,
  },
  rowImage: {
    width: 56,
    height: 56,
    borderRadius: 12,
    backgroundColor: '#EFEAE0',
  },
  rowText: {
    flex: 1,
    marginLeft: 12,
  },
  rowTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1B1B1F',
  },
  rowCount: {
    fontSize: 13,
    color: '#5B6270',
    marginTop: 2,
  },
  chevron: {
    fontSize: 28,
    color: '#A0A4AB',
    paddingHorizontal: 8,
  },

  // FOOTER
  footer: {
    backgroundColor: '#FFF4DC',
    borderRadius: 16,
    padding: 16,
    marginTop: 6,
  },
  footerTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1F3A5F',
  },
  footerText: {
    fontSize: 14,
    lineHeight: 21,
    color: '#5B6270',
    marginTop: 4,
  },
});
