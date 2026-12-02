<script setup lang="ts">
// /account بلا صفحة خاصة كان يسقط على مسار [username] (ملف مسوّق) ويظهر خطأ؛ نحوّله إلى الملف الشخصي.
definePageMeta({ layout: 'account', middleware: ['auth'] })
await navigateTo('/account/profile', { replace: true })
</script>

<template>
  <div />
</template>
