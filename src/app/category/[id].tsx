import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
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

  return (
    <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
      {/* ?. avoids a crash when category is undefined, ?? gives a fallback title */}
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      {category ? (
        <ScrollView contentContainerStyle={styles.content}>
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
              <Text style={styles.heroCount}>{categoryProducts.length} products available</Text>
            </View>
          </View>

          {categoryProducts.length > 0 ? (
            <View style={styles.productGrid}>
              {categoryProducts.map((product) => (
                <View key={product.id} style={styles.productCell}>
                  <ProductCard product={product} onAdd={handleAdd} />
                </View>
              ))}
            </View>
          ) : (
            <View style={styles.placeholderCard}>
              <Text style={styles.placeholderEmoji}>📦</Text>
              <Text style={styles.placeholderTitle}>No products yet</Text>
              <Text style={styles.placeholderText}>
                The {category.name} shelf is being stocked. Check back soon to browse items.
              </Text>
            </View>
          )}
        </ScrollView>
      ) : (
        <View style={styles.notFound}>
          <Text style={styles.notFoundEmoji}>🔍</Text>
          <Text style={styles.notFoundTitle}>Category not found</Text>
          <Text style={styles.notFoundText}>
            We could not find a category with ID &quot;{id}&quot;. It may have been moved or
            never existed.
          </Text>
          <Pressable
            onPress={goBackHome}
            style={({ pressed }) => [styles.homeButton, pressed && styles.pressed]}
            accessibilityRole="button"
            accessibilityLabel="Back to Home">
            <Text style={styles.homeButtonText}>Back to Home</Text>
          </Pressable>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F5F0',
  },
  content: {
    padding: 20,
  },

  // VALID CATEGORY
  hero: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E3DED3',
    padding: 12,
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
  productGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 16,
    marginHorizontal: -6,
  },
  productCell: {
    width: '50%',
    paddingHorizontal: 6,
    marginBottom: 12,
  },
  placeholderCard: {
    alignItems: 'center',
    backgroundColor: '#FFF4DC',
    borderRadius: 16,
    padding: 24,
    marginTop: 20,
  },
  placeholderEmoji: {
    fontSize: 36,
  },
  placeholderTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F3A5F',
    marginTop: 8,
  },
  placeholderText: {
    fontSize: 14,
    lineHeight: 21,
    color: '#5B6270',
    textAlign: 'center',
    marginTop: 6,
  },

  // INVALID CATEGORY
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
