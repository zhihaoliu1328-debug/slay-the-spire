export const SELECT_CONTEXT_KEY = Symbol("ui-select");

export type SelectContext = {
  getValue: () => string;
  setValue: (nextValue: string) => void;
};
