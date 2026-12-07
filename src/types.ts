import type { ComponentPropsWithoutRef, ReactNode } from "react";

export type ButtonStyle = "primary" | "secondary";

export type ButtonSharedProps = {
  children: ReactNode;
  style?: ButtonStyle;
  className?: string;
  showArrow?: boolean;
};

export type ButtonAsButton = ButtonSharedProps &
  Omit<ComponentPropsWithoutRef<"button">, "style" | "children" | "className"> & {
    href?: undefined;
  };

export type ButtonAsAnchor = ButtonSharedProps &
  Omit<ComponentPropsWithoutRef<"a">, "style" | "children" | "className"> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsAnchor;

export type NavLink = {
  href: string;
  label: string;
};

export type IntroElements = {
  overlay: HTMLDivElement;
  logoWrap: HTMLDivElement;
  underline: HTMLDivElement;
  headerLogo: HTMLElement | null;
};

export type PreviewStageProps = {
  width: number;
  height: number;
  children: ReactNode;
};

export type WorkCardProps = {
  href: string;
  rotate: string;
  height: string;
  radius: string;
  pad: string;
  tag: string;
  meta: string;
  title: string;
  description: string;
  action: string;
  preview: ReactNode;
};

export type SelectedWorkTape = {
  x: number;
  y: number;
  aabbW: number;
  aabbH: number;
  w: number;
  h: number;
  rotate: number;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type KindWord = {
  quote: string;
  name: string;
  role: string;
  background: string;
};

export type WorkFilterId = "all" | "product" | "web" | "email";

export type WorkCategory = Exclude<WorkFilterId, "all">;

export type WorkFilter = {
  id: WorkFilterId;
  label: string;
  count: number;
};
