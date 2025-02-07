<template>
    <div v-if="activeTab === tabType.SALES_AGREEMENT">

        <v-row class="rowContainerWrapper" style="display: flex; flex: 1 0 auto; margin-bottom: 0px;">
            <!-- <div class="rowContainerWrapper" style="display: flex; flex: 1 0 auto; margin-bottom: 0px;"> -->
            <v-col cols="7">
                <v-row no-gutters>
                    <div class="ma-1">
                        <strong>Name</strong>
                    </div>

                    <div class="ma-1">
                        <p>{{ propertyDetailObj.sellerSalutation }}</p>

                    </div>
                    <div class="ma-1">
                        <p>{{ propertyDetailObj.sellerName }}</p>
                    </div>

                </v-row>
                <v-row no-gutters>
                    <div class="ma-1">
                        <strong> Sender Name</strong>
                    </div>

                    <div class="ma-1">
                        <p>Mr</p>

                    </div>
                    <div class="ma-1">
                        <p> {{ getUser.username }}</p>
                    </div>

                </v-row>
                <v-row no-gutters>

                    <div class="ma-1">
                        <strong> Sender's E signature:</strong>
                    </div>
                    <div class="ma-1">
                        <v-btn @click="selectSignature">signature</v-btn>
                        <input type="file" ref="fileInput" accept="image/*" style="display: none"
                            @change="handleFileUpload">



                    </div>

                </v-row>



            </v-col>
            <v-col cols="3">

                <div>
                    <v-select v-model="selectedEmailType" :items="emailTypes" item-title="name" item-value="id"
                        label="Select Email Type" solo  @update:modelValue="updateText"></v-select>

                </div>


            </v-col>
            <!-- <v-col cols="2">

            </v-col> -->
        </v-row>
        <!-- </div> -->
        <v-row class="rowContainerWrapper mt-0" style="display: flex; flex: 1 0 auto; margin-top: 0;">
            <!-- <div class="rowContainerWrapper mt-0" style="display: flex; flex: 1 0 auto; margin-top: 0;"> -->
            <v-col cols="12">
                <strong>Email Preview</strong>
                <div style="border:1px solid; border-radius: 5px; padding: 10px;">
                   
                    <div class="ma-1 d-flex">
                        <p class="ma-1">Dear</p>
                        <p class="ma-1">{{ propertyDetailObj.sellerSalutation }}</p>
                        <p class="ma-1">{{ propertyDetailObj.sellerName }}</p>

                    </div>
                    
                    <v-textarea v-model="emailTypeDescription " density="compact" variant="non" bg-color="white" readonly>

                    </v-textarea>
                    <v-img v-if="imageUrl" :src="imageUrl" max-width="200"></v-img>
                </div>
                <div  class="d-flex justify-center align-center ma-1" >
                    <v-btn  > Send Email </v-btn>
                </div>
             

            </v-col>

            <!-- </div> -->
            <!-- Textarea below the header -->



        </v-row>
    </div>
</template>
<script>
import { mapActions, mapGetters } from "vuex";
export default {
    data() {
        return {
            emailTypeDescription:'',
            selectedEmailType: null,
            emailTypes: [
                { id: 1, name: "Work", description: "This is the description of work" },
                { id: 2, name: "Personal", description: "This is the Personal email type" },
                { id: 3, name: "Other", description: "This is the Other category" },
            ],
        };
    },
    props: {
        activeTab: String,
        tabType: Object,
        propertyDetailObj: Object,
        // isPublic: Boolean,
        // isBuyerRequirementMode: Boolean
    },
    computed:{
        ...mapGetters(["getUser"]),

    },
    methods: {
        ...mapActions(["setProcessing"]),
        selectSignature() {
            this.$refs.fileInput.click();
        },
        handleFileUpload(event) {
            const file = event.target.files[0];
            if (file) {
                // this.imageUrl = URL.createObjectURL(file); // Show preview
                console.log("Selected File:", file);
            }
        },
        updateText() {
    const selectedItem = this.emailTypes.find(item => item.id === this.selectedEmailType);
    this.emailTypeDescription = selectedItem ? selectedItem.description : "";
    console.log(this.propertyDetailObj)
  },
    }
};
</script>

<style scoped>
.custom-textarea {
    max-height: 600px;
    overflow-y: auto;
}

.rowContainerWrapper {
    margin: 0 !important;
    padding: 0 !important;
}
</style>