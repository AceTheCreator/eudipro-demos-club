import type { CSSProperties } from "react";

export type IconName =
  | "lock" | "shield" | "check" | "arrow-right" | "phone" | "close" | "eye-off"
  | "ticket" | "clock" | "pin" | "alert" | "minus" | "plus" | "wallet";

/** Decorative icon from /public/icons, tinted with the surrounding text colour. */
export function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const style = { "--icon": `url(/icons/${name}.svg)`, width: size, height: size } as CSSProperties;
  return <span className="icon" aria-hidden="true" style={style} />;
}
