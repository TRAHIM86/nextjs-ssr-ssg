export interface ChildProps {
  children?: React.ReactNode;
}

// кнопка
export interface BtnProps extends ChildProps {
  btnText?: string;
  onClickFunc?: () => void;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
}
