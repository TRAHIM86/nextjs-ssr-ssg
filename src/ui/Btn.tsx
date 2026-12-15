import type { BtnProps } from "../types";

export const Btn = ({ onClickFunc, disabled, btnText, type }: BtnProps) => {
  return (
    <button
      disabled={disabled}
      type={type}
      {...(onClickFunc && { onClick: onClickFunc })}
    >
      {btnText}
    </button>
  );
};
