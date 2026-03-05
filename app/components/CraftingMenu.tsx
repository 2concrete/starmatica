import { GoChevronLeft, GoChevronRight } from "react-icons/go";
import { useCraftingStore } from "../stores/CraftingStore";
import { useResourceStore } from "../stores/ResourceStore";
import { useState } from "react";

const CraftingMenu = () => {
  const { items, craftItem } = useCraftingStore();
  const resources = useResourceStore((s) => s.resources);
  const [toggleMenu, setToggleMenu] = useState<boolean>(false);
  const [failedItem, setFailedItem] = useState<string | null>(null);

  return (
    <div
      className={`md:w-90 pb-3 bg-neutral-900 p-1 px-3 rounded-2xl border-neutral-950 absolute ${toggleMenu && "right-2"} -right-90 top-2`}
    >
      <span className="flex items-center justify-between">
        {!toggleMenu && (
          <button
            onClick={() => setToggleMenu(true)}
            className="hover:opacity-80 hover:cursor-pointer transition-all absolute -left-10"
          >
            <GoChevronLeft size={22} className="stroke-1 absolute -top-2.5" />
          </button>
        )}
        <p className="text-lg font-bold mb-2 ml-0.5">crafting</p>
        <button
          onClick={() => setToggleMenu(false)}
          className="hover:opacity-80 hover:cursor-pointer transition-all"
        >
          <GoChevronRight
            size={22}
            className="stroke-1 absolute right-3 top-2.5"
          />
        </button>
      </span>
      <div className="flex flex-col gap-2">
        {Object.entries(items).map(([key, item]) => (
          <div
            className="border flex justify-between border-neutral-700 rounded-lg pl-1.5 pb-1 pr-1"
            key={key}
          >
            <div>
              <p className="font-medium">{item.name}</p>
              {item.ingredients.map((ingredient) => {
                return (
                  <div className="ml-4 text-sm flex" key={ingredient.resource}>
                    <p>{resources[ingredient.resource].name}</p>
                    <p className="text-xs">{ingredient.amount}</p>
                  </div>
                );
              })}
            </div>
            <button
              onClick={() => {
                if (!craftItem(key as keyof typeof items)) {
                  setFailedItem(key);
                  setTimeout(() => setFailedItem(null), 100);
                }
              }}
              className={`w-20 border ${failedItem === key && "bg-red-500!"} border-neutral-700 mt-1 rounded hover:bg-neutral-800 transition-all hover:cursor-pointer`}
            >
              craft
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CraftingMenu;
