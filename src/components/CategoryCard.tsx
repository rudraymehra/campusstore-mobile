import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import type { Category } from '@/data/categories';

type CategoryCardProps = {
  category: Category;
  onPress: (category: Category) => void;
};

export default function CategoryCard({ category, onPress }: CategoryCardProps) {
  // If the remote image cannot load, show the category's first letter instead
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <Pressable
      // Pass a function, so onPress runs only when the card is tapped (not during render)
      onPress={() => onPress(category)}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      accessibilityRole="button"
      accessibilityLabel={`Browse ${category.name}`}>
      <View style={styles.imageWrapper}>
        {imageFailed ? (
          <View style={styles.fallback}>
            <Text style={styles.fallbackLetter}>{category.name.charAt(0)}</Text>
          </View>
        ) : (
          <Image
            source={{ uri: category.image }}
            style={styles.image}
            resizeMode="cover"
            accessibilityLabel={`${category.name} category image`}
            onError={() => setImageFailed(true)}
          />
        )}
      </View>

      <Text style={styles.name} numberOfLines={2}>
        {category.name}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E3DED3',
    padding: 8,
    alignItems: 'center',
  },
  cardPressed: {
    opacity: 0.7,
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
    backgroundColor: '#1F3A5F',
  },
  fallbackLetter: {
    fontSize: 28,
    fontWeight: '800',
    color: '#F2B33D',
  },
  name: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1B1B1F',
    textAlign: 'center',
    marginTop: 8,
    minHeight: 34,
  },
});
