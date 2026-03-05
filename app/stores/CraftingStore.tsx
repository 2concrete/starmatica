import { create } from "zustand";
import { Resources, useResourceStore } from "./ResourceStore";

type Ingredient = {
  resource: keyof Resources;
  amount: number;
};

type Item = {
  name: string;
  description: string;
  ingredients: Ingredient[];
};

type Items = {
  extractor: Item;
  furnace: Item;
};

type InventoryItem = {
  amount: number;
};

type CraftingStore = {
  items: Items;
  inventory: Partial<Record<keyof Items, InventoryItem>>;
  craftItem: (itemKey: keyof Items) => boolean;
  changeInventory: (item: keyof Items, amount: number) => void;
};

export const useCraftingStore = create<CraftingStore>((set) => ({
  items: {
    extractor: {
      name: "extractor",
      description: "mines raw resources",
      ingredients: [
        { resource: "rawIron", amount: 50 },
        { resource: "siliconDust", amount: 30 },
      ],
    },
    furnace: {
      name: "furnace",
      description: "smelts raw resources",
      ingredients: [
        { resource: "rawIron", amount: 30 },
        { resource: "coal", amount: 50 },
      ],
    },
  },
  craftItem: (itemKey) => {
    const { resources, changeResource } = useResourceStore.getState();
    const { changeInventory } = useCraftingStore.getState();
    const item = useCraftingStore.getState().items[itemKey];

    const canCraft = item.ingredients.every(
      (ingredient) =>
        resources[ingredient.resource].amount >= ingredient.amount,
    );

    if (!canCraft) return false;

    item.ingredients.forEach((ingredient) => {
      changeResource(ingredient.resource, -ingredient.amount);
    });
    changeInventory(itemKey, 1);
    return true;
  },
  inventory: {},
  changeInventory: (item, amount) =>
    set((state) => ({
      inventory: {
        ...state.inventory,
        [item]: {
          amount: (state.inventory[item]?.amount ?? 0) + amount,
        },
      },
    })),
}));
