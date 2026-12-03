import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import type { Product } from '@/data/products';

type ProductCardProps = {
  product: Product;
  // The card does not decide what ADD does — it tells the parent which product was tapped
  onAdd: (product: Product) => void;
};

export default function ProductCard({ product, onAdd }: ProductCardProps) {
  // If the remote image cannot load (e.g. no network), show a text fallback instead
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <View style={styles.card}>
      <View style={styles.imageWrapper}>
        {imageFailed ? (
          <View style={styles.fallback} accessibilityLabel={`${product.name} image unavailable`}>
            <Text style={styles.fallbackEmoji}>🛍️</Text>
            <Text style={styles.fallbackText}>Image unavailable</Text>
          </View>
        ) : (
          <Image
            source={{ uri: product.image }}
            style={styles.image}
            resizeMode="cover"
            accessibilityLabel={product.name}
            onError={() => setImageFailed(true)}
          />
        )}
      </View>

      <Text style={styles.name} numberOfLines={2}>
        {product.name}
      </Text>
      <Text style={styles.quantity}>{product.quantity}</Text>

      <View style={styles.footer}>
        <Text style={styles.price}>₹{product.price}</Text>

        <Pressable
          onPress={() => onAdd(product)}
          style={({ pressed }) => [styles.addButton, pressed && styles.addButtonPressed]}
          accessibilityRole="button"
          accessibilityLabel={`Add ${product.name}`}>
          <Text style={styles.addText}>ADD</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E3DED3',
    padding: 10,
  },
  imageWrapper: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#EFEAE0',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  fallback: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fallbackEmoji: {
    fontSize: 32,
  },
  fallbackText: {
    fontSize: 11,
    color: '#5B6270',
    marginTop: 4,
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1B1B1F',
    marginTop: 10,
    minHeight: 38, // room for 2 lines so cards in a row line up
    lineHeight: 19,
  },
  quantity: {
    fontSize: 12,
    color: '#5B6270',
    marginTop: 2,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  price: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1B1B1F',
  },
  addButton: {
    borderWidth: 1.5,
    borderColor: '#1F3A5F',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 6,
    backgroundColor: '#FFFFFF',
  },
  addButtonPressed: {
    backgroundColor: '#E6ECF4',
  },
  addText: {
    fontSize: 13,
    fontWeight: '800',
    color: '#1F3A5F',
    letterSpacing: 0.5,
  },
});
