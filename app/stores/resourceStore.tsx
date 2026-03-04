import { create } from "zustand";

type Resource = {
  name: string;
  amount: number;
};

export type Resources = {
  rawIron: Resource;
  coal: Resource;
  siliconDust: Resource;
};

type ResourceStore = {
  resources: Resources;
  gatherResource: (resource: keyof Resources, amount: number) => void;
};

export const useResourceStore = create<ResourceStore>((set) => ({
  resources: {
    rawIron: { name: "raw iron", amount: 0 },
    coal: { name: "coal", amount: 0 },
    siliconDust: { name: "silicon dust", amount: 0 },
  },
  gatherResource: (resource, amount) =>
    set((state) => ({
      resources: {
        ...state.resources,
        [resource]: {
          ...state.resources[resource],
          amount: state.resources[resource].amount + amount,
        },
      },
    })),
}));
