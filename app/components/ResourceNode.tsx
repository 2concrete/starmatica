"use client";

import { Resources, useResourceStore } from "../stores/ResourceStore";

type ResourceNodeProps = {
  resource: keyof Resources;
};

const ResourceNode = ({ resource }: ResourceNodeProps) => {
  const resourceInfo = useResourceStore((state) => state.resources[resource]);
  const changeResource = useResourceStore((state) => state.changeResource);
  return (
    <button
      onClick={() => changeResource(resource, 1)}
      className="w-auto h-auto p-2 px-4 border rounded-full flex justify-center active:scale-100 items-center font-light hover:cursor-pointer hover:scale-105 transition-all"
    >
      {resourceInfo.name}
    </button>
  );
};

export default ResourceNode;
