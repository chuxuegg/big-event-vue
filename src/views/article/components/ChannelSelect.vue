<script setup>
import { ref } from 'vue'
import { artGetChannelsService } from '@/api/article'

defineProps({
  modelValue: {
    type: [Number,String]
  }
})
const emit = defineEmits(['update:modelValue'])
const channelList = ref([])
const getChannelList = async() => {
  const res = await artGetChannelsService()
  channelList.value = res.data.data
}

getChannelList()
</script>
<template>
  <el-select
  :modelValue="modelValue"
  @update:modelValue="emit('update:modelValue', $event)">
    <el-option v-for="item in channelList"
    :key="item.id"
    :value="item.id"
    :label="item.cate_name"
    ></el-option>
  </el-select>
</template>
