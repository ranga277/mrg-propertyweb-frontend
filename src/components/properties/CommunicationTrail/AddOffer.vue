<template>
    <v-dialog max-width="500"  v-model="dialog">
        <template v-slot:activator="{ props: activatorProps }">
            <v-btn v-bind="activatorProps" > <v-icon start
                     class="bg-grey rounded-lg">mdi-plus</v-icon> Offer Sheet</v-btn>
        </template>

        <template v-slot:default="{ isActive }">
            <v-container fill-height class="d-flex justify-center align-center">
  <v-card title="Offer Sheet" class="pa-4" width="400" >
    <v-card-text class="text-center">
      <v-row justify="center" no-gutters>
        <v-col cols="12" class="d-flex justify-center align-center">
          <v-img
            :aspect-ratio="1"
            class="bg-white rounded"
            src="@/assets/img/googeForm.svg"
            style="border-radius: 5px; height: 100px; width: 100px; max-width: 100px;"
            cover
          ></v-img>
        </v-col>
      </v-row>
      <v-row justify="center" no-gutters class="ma-1">
        <v-col cols="12" class="d-flex justify-center align-center">
          <v-btn @click="openOfferSheetTamplate">View Sheet Tamplate</v-btn>
        </v-col>
      </v-row>
      <v-row justify="center" no-gutters class="ma-1">
        <v-col cols="12" class="d-flex justify-center align-center">
          <v-btn @click="createGoogleForm ">Create Offer Sheet</v-btn>
        </v-col>
      </v-row>

    
    </v-card-text>

    <v-card-actions>
      <v-spacer></v-spacer>
      <v-btn text="Close" @click="isActive.value = false"></v-btn>
    </v-card-actions>
  </v-card>
</v-container>


        </template>
    </v-dialog>

</template>
<script>
 import Service from "@/services/api.service";


export default {
   
components: {
 

},
data() {
    return {
      dialog: false,
    }
},
props: {
     
        propertyDetailObj: Object,
        
    },
methods:{
    openOfferSheetTamplate(){
        
        Service.getOfferSheetTamplate(this.propertyDetailObj.propertyClass ,  this.propertyDetailObj.rentOrSell);
    },

    createGoogleForm(){
   

      Service.createGoogleForm(
        
        this.propertyDetailObj,
        
        (res) =>{
            console.log("script excecuted>>>>>",res)
           this.dialog=false;
         
        },
        (error)=>{
            console.log(error);
        }

      );
    },
}
    

}

</script>
