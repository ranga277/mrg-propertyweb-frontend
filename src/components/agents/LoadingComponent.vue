<template>
    <div>
            <v-dialog v-model="loading" persistent   class="top-right-dialog" >
    <v-card color="white" dark width="200">
      <v-card-text>
        Please Wait...
        <v-progress-circular
          indeterminate
          color="blue"
          class="ml-3"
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
   
  },
}
</script>
<style>
</style>