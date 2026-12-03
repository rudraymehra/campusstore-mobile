import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import ProductCard from '@/components/ProductCard';
import { categories } from '@/data/categories';
import { products, type Product } from '@/data/products';

// One dynamic screen for every category: /category/1, /category/2, ...
export default function CategoryScreen() {
  const router = useRouter();

  // Read the [id] part of the URL. It is always a string, e.g. '1'
  const { id } = useLocalSearchParams<{ id: string }>();

  // find returns the first matching category, or undefined if no id matches
  const category = categories.find((item) => item.id === id);

  // filter returns EVERY product whose categoryId matches (an array, possibly empty)
  const categoryProducts = products.filter((product) => product.categoryId === id);

  // Placeholder only — there is no cart state in this project
  const handleAdd = (product: Product) => {
    Alert.alert('Cart coming soon', `${product.name} can't be added yet. The cart is coming soon!`);
  };

  const goBackHome = () => {
    // If the user opened this link directly there is no screen to go back to
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  // CASE 1: invalid id (e.g. /category/999) — a completely separate view, no FlatList
  if (!category) {
    return (
      <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
        <Stack.Screen options={{ title: 'Category' }} />
        <View style={styles.notFound}>
          <Text style={styles.notFoundEmoji}>🧭</Text>
          <Text style={styles.notFoundTitle}>Category not found</Text>
          <Text style={styles.notFoundText}>
            There is no CampusStore category with ID &quot;{id}&quot;. The link may be wrong or
            the category may have been removed.
          </Text>
          <Pressable
            onPress={goBackHome}
            style={({ pressed }) => [styles.homeButton, pressed && styles.pressed]}
            accessibilityRole="button"
            accessibilityLabel="Back to Home">
            <Text style={styles.homeButtonText}>Back to Home</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  // CASE 2 (valid, has products) and CASE 3 (valid, zero products) are both handled by FlatList
  return (
    <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
      {/* ?. and ?? keep the title safe even if category were missing */}
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      <FlatList
        data={categoryProducts}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <View style={styles.productWrapper}>
            <ProductCard product={item} onAdd={handleAdd} />
          </View>
        )}
        ListHeaderComponent={
          <View style={styles.hero}>
            <Image
              source={{ uri: category.image }}
              style={styles.heroImage}
              resizeMode="cover"
              accessibilityLabel={`${category.name} category image`}
            />
            <View style={styles.heroText}>
              <Text style={styles.heroLabel}>CATEGORY #{category.id}</Text>
              <Text style={styles.heroTitle}>{category.name}</Text>
              <Text style={styles.heroCount}>
                {categoryProducts.length} {categoryProducts.length === 1 ? 'product' : 'products'}{' '}
                available
              </Text>
            </View>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyCard}>
            <Text style={styles.emptyEmoji}>📦</Text>
            <Text style={styles.emptyTitle}>No products here yet</Text>
            <Text style={styles.emptyText}>
              {category.name} is a real category, but its shelf is empty right now. New stock is
              on the way — check back soon.
            </Text>
            <Pressable
              onPress={goBackHome}
              style={({ pressed }) => [styles.outlineButton, pressed && styles.pressed]}
              accessibilityRole="button"
              accessibilityLabel="Browse other categories">
              <Text style={styles.outlineButtonText}>Browse other categories</Text>
            </Pressable>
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

  // FLATLIST
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 32,
  },
  row: {
    gap: 12,
    marginBottom: 12,
  },
  productWrapper: {
    flex: 1, // two equal columns
  },

  // HEADER (ListHeaderComponent)
  hero: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E3DED3',
    padding: 12,
    marginBottom: 16,
  },
  heroImage: {
    width: 72,
    height: 72,
    borderRadius: 12,
    backgroundColor: '#EFEAE0',
  },
  heroText: {
    flex: 1,
    marginLeft: 14,
  },
  heroLabel: {
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1,
    color: '#A06A00',
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1B1B1F',
    marginTop: 2,
  },
  heroCount: {
    fontSize: 13,
    color: '#5B6270',
    marginTop: 2,
  },

  // VALID BUT EMPTY (ListEmptyComponent)
  emptyCard: {
    alignItems: 'center',
    backgroundColor: '#FFF4DC',
    borderRadius: 16,
    padding: 24,
  },
  emptyEmoji: {
    fontSize: 36,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F3A5F',
    marginTop: 8,
  },
  emptyText: {
    fontSize: 14,
    lineHeight: 21,
    color: '#5B6270',
    textAlign: 'center',
    marginTop: 6,
  },
  outlineButton: {
    borderWidth: 1.5,
    borderColor: '#1F3A5F',
    borderRadius: 12,
    paddingHorizontal: 18,
    paddingVertical: 10,
    marginTop: 16,
  },
  outlineButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1F3A5F',
  },

  // INVALID ID (separate view)
  notFound: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  notFoundEmoji: {
    fontSize: 48,
  },
  notFoundTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1B1B1F',
    marginTop: 12,
  },
  notFoundText: {
    fontSize: 15,
    lineHeight: 22,
    color: '#5B6270',
    textAlign: 'center',
    marginTop: 8,
  },
  homeButton: {
    backgroundColor: '#1F3A5F',
    borderRadius: 12,
    paddingHorizontal: 24,
    paddingVertical: 12,
    marginTop: 24,
  },
  homeButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  pressed: {
    opacity: 0.7,
  },
});
