<template>
  <div class="min-h-screen bg-slate-50">
    <!-- Header -->
    <header class="bg-white border-b">
      <div class="container mx-auto px-6 py-4 flex justify-between">
        <div>
          <h1 class="text-2xl font-semibold">{{ course.title }}</h1>
          <p class="text-sm text-slate-500">{{ course.description }}</p>
        </div>

        <div class="flex gap-2">
          <button :class="btn(viewMode==='canvas')" @click="viewMode='canvas'">Canvas</button>
          <button :class="btn(viewMode==='list')" @click="viewMode='list'">Список</button>
        </div>
      </div>
    </header>

    <!-- CONTENT -->
    <main class="container mx-auto px-6 py-8">
      <!-- CANVAS -->
      <div
        v-if="viewMode==='canvas'"
        ref="viewport"
        class="relative h-[720px] bg-white rounded-xl border overflow-hidden"
        @mousedown.self="startPan"
        @mousemove="pan"
        @mouseup="stopPan"
        @mouseleave="stopPan"
        @wheel="onWheel"
      >
        <!-- PAN + ZOOM LAYER -->
        <div
          class="absolute inset-0 origin-top-left"
          :style="transformStyle"
        >
          <svg width="1000" height="2000">
            <defs>
              <marker
                id="arrow"
                markerWidth="10"
                markerHeight="10"
                refX="5"
                refY="5"
                orient="auto"
              >
                <path d="M0 0 L10 5 L0 10Z" fill="#94a3b8"/>
              </marker>
            </defs>

            <!-- CONNECTIONS -->
            <path
              v-for="(c, i) in connections"
              :key="i"
              :d="c"
              stroke="#cbd5e1"
              stroke-width="2"
              fill="none"
              marker-end="url(#arrow)"
            />

            <!-- BLOCKS -->
            <foreignObject
              v-for="block in blocks"
              :key="block.id"
              :x="block.x"
              :y="block.y"
              width="300"
              height="88"
            >
              <div
                class="block"
                @click.stop="selectBlock(block)"
              >
                <div class="title">{{ block.title }}</div>
                <div class="type">{{ label(block.type) }}</div>
              </div>
            </foreignObject>
          </svg>
        </div>

        <!-- CONTROLS -->
        <div class="absolute top-4 right-4 bg-white border rounded-lg shadow p-2 flex flex-col gap-1">
          <button @click="zoomIn">+</button>
          <button @click="zoomOut">−</button>
          <button @click="reset">⟳</button>
        </div>
      </div>

      <!-- LIST -->
      <div v-else class="space-y-4">
        <div
          v-for="b in course.informationBlocks"
          :key="b.id"
          class="bg-white border rounded-lg p-5 hover:shadow cursor-pointer"
          @click="selectBlock(b)"
        >
          <h3 class="font-semibold">{{ b.title }}</h3>
          <p class="text-sm text-slate-600 mt-1">{{ b.content }}</p>
        </div>
      </div>
    </main>

    <InformationSidebar
      v-if="selectedBlock"
      :block="selectedBlock"
      :is-open="true"
      @close="selectedBlock=null"
    />
  </div>
</template>

<script setup lang="ts">
import type { Roadmap, InformationBlock } from '~/types/info'
import InformationSidebar from '~/components/roadmap/InformationSidebar.vue'

const route = useRoute()

const viewMode = ref<'canvas'|'list'>('canvas')
const selectedBlock = ref<InformationBlock|null>(null)

const course = ref<Roadmap>({
  id: 0,
  title: '',
  description: '',
  informationBlocks: []
})

/* ===== PAN / ZOOM ===== */
const scale = ref(1)
const offset = ref({ x: 0, y: 0 })
const panning = ref(false)
const start = ref({ x: 0, y: 0 })

const transformStyle = computed(() => ({
  transform: `translate(${offset.value.x}px, ${offset.value.y}px) scale(${scale.value})`
}))

const startPan = (e: MouseEvent) => {
  panning.value = true
  start.value = {
    x: e.clientX - offset.value.x,
    y: e.clientY - offset.value.y
  }
}

const pan = (e: MouseEvent) => {
  if (!panning.value) return
  offset.value = {
    x: e.clientX - start.value.x,
    y: e.clientY - start.value.y
  }
}

const stopPan = () => (panning.value = false)

const onWheel = (e: WheelEvent) => {
  e.preventDefault()
  const factor = e.deltaY > 0 ? 0.9 : 1.1
  scale.value = Math.min(2.5, Math.max(0.5, scale.value * factor))
}

const zoomIn = () => (scale.value *= 1.1)
const zoomOut = () => (scale.value *= 0.9)
const reset = () => {
  scale.value = 1
  offset.value = { x: 0, y: 0 }
}

/* ===== DATA ===== */
const blocks = ref<any[]>([])
const connections = ref<string[]>([])

const label = (t: string) =>
  ({ mandatory:'Обязательный', recommended:'Рекомендуемый', optional:'Доп.', for_reference:'Справка' }[t] || t)

const selectBlock = (b: InformationBlock) => selectedBlock.value = b

const layout = () => {
  const x = 350
  const startY = 80
  const gap = 140
  const h = 88

  blocks.value = course.value.informationBlocks.map((b, i) => ({
    ...b,
    x,
    y: startY + i * gap
  }))

  connections.value = blocks.value.slice(0, -1).map((b, i) => {
    const next = blocks.value[i + 1]
    return `
      M ${b.x + 150} ${b.y + h}
      L ${next.x + 150} ${next.y}
    `
  })
}

onMounted(async () => {
  const res = await $fetch(`/api/roadmap/get?id=${route.params.id}`)
  course.value = res[0]
  layout()
})

const btn = (a: boolean) =>
  a ? 'px-4 py-2 bg-lime-600 text-white rounded' : 'px-4 py-2 bg-slate-200 rounded'
</script>

<style scoped>
.block {
  height: 88px;
  background: white;
  border-radius: 14px;
  border: 1px solid #e5e7eb;
  padding: 14px 16px;
  box-shadow: 0 4px 10px rgba(0,0,0,.04);
  transition: all .2s ease;
}

.block:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 20px rgba(0,0,0,.08);
}

.title {
  font-size: 14px;
  font-weight: 600;
  color: #0f172a;
}

.type {
  margin-top: 4px;
  font-size: 12px;
  color: #64748b;
}
</style>
