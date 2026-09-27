import type { ComputedRef, MaybeRef } from 'vue'

type ComponentProps<T> = T extends new(...args: any) => { $props: infer P } ? NonNullable<P>
  : T extends (props: infer P, ...args: any) => any ? P
  : {}

declare module 'nuxt/app' {
  interface NuxtLayouts {
    account: ComponentProps<typeof import("D:/SHBKNY/web/app/layouts/account.vue").default>
    admin: ComponentProps<typeof import("D:/SHBKNY/web/app/layouts/admin.vue").default>
    default: ComponentProps<typeof import("D:/SHBKNY/web/app/layouts/default.vue").default>
    ltr: ComponentProps<typeof import("D:/SHBKNY/web/app/layouts/ltr.vue").default>
    merchant: ComponentProps<typeof import("D:/SHBKNY/web/app/layouts/merchant.vue").default>
    rtl: ComponentProps<typeof import("D:/SHBKNY/web/app/layouts/rtl.vue").default>
  }
  export type LayoutKey = keyof NuxtLayouts extends never ? string : keyof NuxtLayouts
  interface PageMeta {
    layout?: MaybeRef<LayoutKey | false> | ComputedRef<LayoutKey | false> | {
      [K in LayoutKey]: {
        name?: MaybeRef<K | false> | ComputedRef<K | false>
        props?: NuxtLayouts[K]
      }
    }[LayoutKey]
  }
}