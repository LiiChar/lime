
<script setup lang="ts">
  import type { Info } from '~/types/info';

  const { info } = defineProps<{
    info: Info;
  }>()


 </script>

<template>
  <div class="info-element">
    <div class="info-element__image">
      <img :src="info.image" alt="Image">
    </div>
    <div class="info-element__content">
      <h2>{{ info.name }}</h2>
      <p>{{ info.description }}</p>
      <div class="info-element__tags">
        <span v-for="tag in info.tags" :key="tag" class="info-element__tag">{{ tag }}</span>
      </div>
      <div class="info-element__price">
        <span class="info-element__price-value">${{ info.price }}</span>
        <span class="info-element__price-label">USD</span>
      </div>
    </div>
  </div>
</template>
