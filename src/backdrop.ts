import type { InjectionKey, Ref } from "vue";

export interface Backdrop {
  background: string;
  text: string;
}

export const backdropKey: InjectionKey<Ref<Backdrop>> = Symbol("backdrop");
