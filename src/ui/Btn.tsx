import { btn } from "@/styles/style";
import type { BtnProps } from "../types";

export const Btn = ({ btnText, onClickFunc, disabled, type }: BtnProps) => {
  return (
    <button
      disabled={disabled}
      type={type}
      {...(onClickFunc && { onClick: onClickFunc })}
      className={`${btn}`}
    >
      {btnText}
    </button>
  );
};
