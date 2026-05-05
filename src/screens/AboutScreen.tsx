import React from "react";
import { Text, View } from "react-native";
import { aboutStyles } from "../styles/appStyles";

export const AboutScreen = () => {
  return (
    <View style={aboutStyles.container}>
      <Text style={aboutStyles.title}>Acerca de</Text>

      <View style={aboutStyles.card}>
        <Text style={aboutStyles.appName}>Catálogo Tech</Text>

        <Text style={aboutStyles.description}>
          Aplicación móvil desarrollada con React Native, Expo y React Navigation.
          Integra navegación por pestañas, navegación por pila y paso de datos entre
          pantallas mediante parámetros de ruta.
        </Text>

        <InfoAbout label="Integrante 1" value="María Fernanda Montilva" />
        <InfoAbout label="Integrante 2" value="Marío Molina" />
        <InfoAbout label="Carrera" value="Ingeniería Informática" />
        <InfoAbout label="Materia" value="Aplicaciones Móviles" />
      </View>
    </View>
  );
};

interface Props {
  label: string;
  value: string;
}

export const InfoAbout = ({ label, value }: Props) => {
  return (
    <View style={aboutStyles.row}>
      <Text style={aboutStyles.rowLabel}>{label}</Text>
      <Text style={aboutStyles.rowValue}>{value}</Text>
    </View>
  );
};