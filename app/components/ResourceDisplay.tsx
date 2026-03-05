"use client";

import { useResourceStore } from "../stores/ResourceStore";

const ResourceDisplay = () => {
  const resources = useResourceStore((state) => state.resources);
  return (
    <div className="absolute text-nowrap p-3 py-2">
      {Object.entries(resources).map(([key, resource]) => (
        <div key={key}>
          {resource.name}: {resource.amount}
        </div>
      ))}
    </div>
  );
};

export default ResourceDisplay;
