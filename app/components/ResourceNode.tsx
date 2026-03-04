"use client";

import { Resources, useResourceStore } from "../stores/resourceStore";

type ResourceNodeProps = {
  resource: keyof Resources;
};

const ResourceNode = ({ resource }: ResourceNodeProps) => {
  const resourceInfo = useResourceStore((state) => state.resources[resource]);
  const gatherResource = useResourceStore((state) => state.gatherResource);
  return (
    <button
      onClick={() => gatherResource(resource, 1)}
      className="w-auto h-auto p-2 px-4 border rounded-full flex justify-center active:scale-100 items-center font-light hover:cursor-pointer hover:scale-105 transition-all"
    >
      {resourceInfo.name}
    </button>
  );
};

export default ResourceNode;
