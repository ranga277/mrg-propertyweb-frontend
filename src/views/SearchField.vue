<!-- SearchField.vue -->
<template>
  <v-text-field 
    :disabled="disabled"
    variant="plain" 
    density="compact" 
    hide-details
    v-model="localSearch"
    @keydown.enter="$emit('search')" 
    @click:append-inner="$emit('search')"
    :placeholder="placeholder"
    append-inner-icon="mdi-magnify">
  </v-text-field>
</template>

<script>
import {

  PropertyTypeEnums,
  
} from "@/commons/enums"
export default {
    data() {
    return {   
      PropertyTypeEnums,
    }},
  props: ['disabled', 'tabValue', 'value'],
  emits: ['update:value', 'search'],
  computed: {
    placeholder() {
      return this.tabValue === PropertyTypeEnums.APARTMENT
        ? 'ID | Seller Name | Seller Mobile | Description | Project Name | Town'
        : 'ID | Seller Name | Seller Mobile | Description | Town';
    },
    localSearch: {
      get() { return this.value; },
      set(value) { this.$emit('update:value', value); }
    }
  }
}
</script>