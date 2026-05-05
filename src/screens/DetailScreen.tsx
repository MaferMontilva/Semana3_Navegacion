import React from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { detailStyles } from "../styles/appStyles";
import { RootStackParamList } from "../navigation/typesNavigation";
import { StackScreenProps } from "@react-navigation/stack";

type PropsDetail = StackScreenProps<RootStackParamList, "Detail">;

export const DetailScreen = ({ navigation, route }: PropsDetail) => {
  const { product } = route.params;

  if (!product) {
    return (
      <ScrollView style={detailStyles.container}>
        <View style={detailStyles.errorCard}>
          <Text style={detailStyles.errorTitle}>Error</Text>
          <Text style={detailStyles.errorText}>
            No se recibieron los datos del producto seleccionado.
          </Text>
        </View>

        <View style={detailStyles.actions}>
          <TouchableOpacity
            style={[detailStyles.btn, detailStyles.btnSecondary]}
            onPress={() => navigation.goBack()}
          >
            <Text style={detailStyles.btnSecondaryText}>Volver al catálogo</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  }

  return (
    <ScrollView style={detailStyles.container}>
      <View style={detailStyles.hero}>
        <Text style={detailStyles.image}>{product.image}</Text>
        <Text style={detailStyles.name}>{product.name}</Text>
        <Text style={detailStyles.category}>{product.category}</Text>
      </View>

      <View style={detailStyles.card}>
        <InfoRow label="🏷 Categoría" value={product.category} />
        <InfoRow label="💰 Precio" value={product.price} />
        <InfoRow label="🆔 ID" value={product.id} />

        <Text style={detailStyles.description}>{product.description}</Text>
      </View>

      <View style={detailStyles.actions}>
        <TouchableOpacity
          style={[detailStyles.btn, detailStyles.btnSecondary]}
          onPress={() => navigation.goBack()}
        >
          <Text style={detailStyles.btnSecondaryText}>Volver al catálogo</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

interface Props {
  label: string;
  value: string;
}

export const InfoRow = ({ label, value }: Props) => {
  return (
    <View style={detailStyles.row}>
      <Text style={detailStyles.rowLabel}>{label}</Text>
      <Text style={detailStyles.rowValue}>{value}</Text>
    </View>
  );
};