
<script setup lang="ts">
  import type { InformationBlock } from '~/types/info';

  const { block } = defineProps<{
    block: InformationBlock;
  }>()

  const getTypeLabel = (type: string) => {
    const labels = {
      optional: 'Необязательно',
      recommended: 'Рекомендовано',
      mandatory: 'Обязательно',
      for_reference: 'Принять к сведению'
    };
    return labels[type as keyof typeof labels] || type;
  };

  const getTypeColor = (type: string) => {
    const colors = {
      optional: 'bg-blue-100 text-blue-800',
      recommended: 'bg-green-100 text-green-800',
      mandatory: 'bg-red-100 text-red-800',
      for_reference: 'bg-gray-100 text-gray-800'
    };
    return colors[type as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

 </script>

<template>
  <div class="info-element border rounded-lg p-4 shadow-sm">
    <div class="info-element__content">
      <div class="flex justify-between items-start mb-2">
        <h3 class="text-lg font-semibold">{{ block.title }}</h3>
        <span :class="['px-2 py-1 text-xs rounded-full', getTypeColor(block.type)]">
          {{ getTypeLabel(block.type) }}
        </span>
      </div>
      <p class="text-gray-600 mb-3">{{ block.content }}</p>
      <div class="flex justify-between items-center text-sm text-gray-500">
        <span v-if="block.estimatedTime">Время: {{ block.estimatedTime }} мин</span>
        <span>Порядок: {{ block.order }}</span>
      </div>
      <div v-if="block.resources" class="mt-3">
        <h4 class="text-sm font-medium mb-1">Ресурсы:</h4>
        <div class="text-sm text-blue-600">
          <div v-for="resource in JSON.parse(block.resources)" :key="resource" class="mb-1">
            <a :href="resource.url" target="_blank" class="hover:underline">{{ resource.title }}</a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
