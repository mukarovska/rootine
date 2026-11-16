import type { SVGProps } from "react";

import { ChevronRight } from "./ChevronRight";
import { DropletIcon } from "./DropletIcon";
import { HomeIcon } from "./HomeIcon";
import { LeafIcon } from "./LeafIcon";
import { PlusIcon } from "./PlusIcon";
import { UserIcon } from "./UserIcon";

//TODO: Pořešit velikosti ikon

const variants = {
  water: DropletIcon,
  chevronR: ChevronRight,
  home: HomeIcon,
  leaf: LeafIcon,
  plus: PlusIcon,
  user: UserIcon,
};

const colors = {
  primary: "text-primary",
  secondary: "text-secondary",
};

const sizes = {
  xs: "size-3",
  s: "size-5",
  m: "size-7",
};

type IconVariant = keyof typeof variants;
type IconColor = keyof typeof colors;
type IconSize = keyof typeof sizes;

type IconProps = SVGProps<SVGSVGElement> & {
  variant: IconVariant;
  color?: IconColor;
  size?: IconSize;
  className?: string;
};

export function Icon({
  variant,
  color = "primary",
  size = "s",
  className,
  ...props
}: IconProps) {
  const SvgIcon = variants[variant];
  return (
    <SvgIcon
      aria-hidden="true"
      className={`${sizes[size]} ${colors[color]} ${className ?? ""}`}
      {...props}
    />
  );
}
