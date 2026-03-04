import CraftingMenu from "./components/CraftingMenu";
import ResourceDisplay from "./components/ResourceDisplay";
import ResourceNode from "./components/ResourceNode";

export default function Home() {
  return (
    <div className="min-h-screen font-[Inter] relative">
      <ResourceDisplay />
      <div className="min-h-screen flex justify-center items-center font-[Inter] gap-5">
        <ResourceNode resource={"rawIron"} />
        <ResourceNode resource={"coal"} />
        <ResourceNode resource={"siliconDust"} />
      </div>
      <CraftingMenu />
    </div>
  );
}
