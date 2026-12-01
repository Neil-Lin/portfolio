<template>
  <NuxtLink :href="href" :target="target">
    <!-- lang 只標連結文字：title（如「另開新視窗」）是網頁語言，不能跟著被宣告成外文（WCAG 3.1.2） -->
    <span v-if="lang" :lang="lang">
      <slot />
    </span>
    <slot v-else />
  </NuxtLink>
</template>

<script setup lang="ts">
// 覆寫 Nuxt Content 的連結：文章裡的 [text](url "title"){lang="en"} 會把 lang 放在 <a> 上，
// 連帶把 title 也宣告成外文，所以把 lang 移到包住連結文字的 <span>
defineProps<{ href?: string; target?: string; lang?: string }>();
</script>
