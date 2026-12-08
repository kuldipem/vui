import { ActionButton } from "@/components/sections/accessories/ActionButton";

import type { ActionButtonProps } from "@/components/sections/accessories/ActionButton";

const ActionsBar = ({ actions }: { actions?: ActionButtonProps[] }) => {
  if (!actions || actions?.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-wrap gap-3">
      {actions.map((action) => (
        <ActionButton key={`${action.label}-${action.href ?? "action"}`} {...action} />
      ))}
    </div>
  );
};

export { ActionsBar };
