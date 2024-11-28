<template>
  <div v-if="activeTab === tabType.STATE_CHANGE">
    <div style="display: grid; grid-template-columns: 0.5fr 1fr; gap: 2px">
      To be Developed
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
     
    };
  },
  props: {
    activeTab: String,
    tabType: Object,
    propertyDetailObj: Object
  },
  watch: {
    propertyDetailObj: function (val) {
      if (Object.keys(val).length > 0) {
        console.log("propertyDetailObj state change: ", val);
      }
    },
  },
  methods: {
  },
};
</script>

<style>
</style>