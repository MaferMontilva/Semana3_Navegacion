import { Product } from "../types/Product";

export type RootStackParamList = {
  Home: undefined;
  Detail: {
    product: Product;
  };
};

export type RootTabParamList = {
  Catalog: undefined;
  About: undefined;
};