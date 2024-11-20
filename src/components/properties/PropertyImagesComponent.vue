<template>
  <div v-if="activeTab === tabType.IMAGES">
    images
  </div>
</template>

<script>
export default {
  props: {
    activeTab: String,
    tabType: Object,
  },
};
</script>


<style>
</style>