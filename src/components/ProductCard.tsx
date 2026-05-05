import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { Product } from "../types/Product";
import { productCardStyles } from "../styles/appStyles";

interface Props {
  product: Product;
  onPress: () => void;
}

export const ProductCard = ({ product, onPress }: Props) => {
  return (
    <TouchableOpacity style={productCardStyles.card} onPress={onPress}>
      <Text style={productCardStyles.image}>{product.image}</Text>

      <View style={productCardStyles.info}>
        <Text style={productCardStyles.name}>{product.name}</Text>
        <Text style={productCardStyles.category}>{product.category}</Text>

        <View style={productCardStyles.badge}>
          <Text style={productCardStyles.badgeText}>{product.price}</Text>
        </View>
      </View>

      <Text style={productCardStyles.arrow}>›</Text>
    </TouchableOpacity>
  );
};