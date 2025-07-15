<template>
    <div>
            <v-dialog v-model="localLoading" class="my-centered-dialog" >
    <v-card color="white" dark width="200">
      <v-card-text >
        {{ loadingText }}
        <v-progress-circular
          indeterminate
          color="blue"
        ></v-progress-circular>
      </v-card-text>
    </v-card>
  </v-dialog>
    </div>
</template>
<script>
export default {

data() {
    return {
       
    }
    },
      props: {  
     loading: Boolean,
     loadingText: String,
   
  },
  computed: {
    localLoading: {
      get() {
        return this.loading;
      },
      set(value) {
        this.$emit('update:loading', value);
      },
    },
  },
}
</script>
<style scoped>
.my-centered-dialog >>> .v-overlay__content {
  align-items: center;
  justify-content: center;
}
</style>