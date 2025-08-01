<template>

    <v-dialog v-model="show" max-width="60vw" persistent min-height="70vh" max-height="70vh">

        <v-card height="70vh">
            <v-card-title style="position: sticky; top: 0; z-index: 1000; background-color: white;">
                <div class="d-flex justify-space-between">
                    <span class="headline">Create Inventory</span>

                    <v-btn variant="flat" density="compact" icon="mdi-close" @click="closeInventoryDialog()">
                        <v-icon>mdi-close</v-icon>
                    </v-btn>
                </div>
            </v-card-title>

            <v-card-text>

                <v-container>
                    <!-- <v-row>
                        <v-col>
                            <v-row>
                                <h3>Information </h3>
                            </v-row>
                        </v-col>
                    </v-row>
                    <v-row>
                        <v-btn variant="text" density="compact" @click="inventoryAgreementBodyDialog = true">
                            <span style="color: blue; text-decoration: underline;">
                                View
                            </span>
                        </v-btn>

                    </v-row> -->
                    <v-row>
                        <v-col>
                            <v-row align="center">
                                <v-col md="3">
                                    <span>
                                        Check in Person
                                    </span>
                                </v-col>
                                <v-col>
                                    <v-text-field density="compact" variant="outlined" v-model="checkInPerson"
                                        hide-details label="Check in Name" />
                                </v-col>
                                <v-col md="2" class="d-flex align-center"
                                    style="border: 1px solid; border-radius: 5px; border-color: black; padding: 2px 0px 5px 10px;">
                                    <input type="date" name="datetime" v-model="checkInTime"
                                        style="border: 0px transparent;" />
                                    <!-- <v-text-field density="compact" variant="outlined" v-model="checkInTime" hide-details label="Check in Time" /> -->
                                </v-col>
                            </v-row>
                            <v-row align="center">
                                <v-col md="3">
                                    <span>
                                        Check Out Person
                                    </span>
                                </v-col>
                                <v-col>
                                    <v-text-field density="compact" variant="outlined" v-model="checkOutPerson"
                                        hide-details label="Check Out Person" />
                                </v-col>
                                <v-col md="2" class="d-flex align-center"
                                    style="border: 1px solid; border-radius: 5px; border-color: black;padding: 2px 0px 5px 10px;">
                                    <input type="date" name="datetime" v-model="checkOutTime"
                                        style="border: 0px transparent;" />
                                    <!-- <v-text-field density="compact" variant="outlined" v-model="checkOutTime" hide-details label="Check Out Time" /> -->
                                </v-col>
                            </v-row>

                        </v-col>
                        <!-- <v-col>
                            <v-row align="center">
                                <v-col md="5" cols="5">
                                    <span>
                                        Check in Time
                                    </span>
                                </v-col>
                                
                            </v-row>
                            <v-row align="center">
                                <v-col md="5" cols="5">
                                    <span>
                                        Check Out Time
                                    </span>
                                </v-col>
                                
                            </v-row>
                        </v-col> -->
                    </v-row>
                    <v-row>
                        <v-spacer></v-spacer>
                        <v-btn variant="outlined" :color="btnColor" @click="saveInventory()">
                            Save
                        </v-btn>
                        <v-spacer></v-spacer>
                    </v-row>
                    <v-row class="pa-3">
                        <v-divider></v-divider>
                    </v-row>
                    <v-row>
                        <v-col>
                            <v-row>
                                <h3>Inventory Items </h3>
                                <v-btn variant="outlined" color="primary" class="ml-3"
                                    @click="openAddEditInventoryItemDialog(inventoryDialogTypes.ADD)">
                                    <v-icon>mdi-plus</v-icon> Item
                                </v-btn>
                            </v-row>
                        </v-col>
                    </v-row>
                    <v-row>
                        <v-col cols="12">
                            <template v-for="(item, index) in inventoryItems" :key="index">
                                <v-card class="mt-3">
                                    <v-row>
                                        <v-card-text>
                                            <v-row>
                                                <v-col md="2">

                                                    <template v-if="item.image.url && item.image.url.length > 0">

                                                        <v-img class="main-v-card-border-color-class"
                                                            style="border-radius: 15px; position: relative; overflow: hidden"
                                                            :src="item.image.url" lazy-src="@/assets/placeholder.png"
                                                            max-height="100" max-width="100" min-width="100" cover />
                                                    </template>
                                                    <v-img v-else class="my-3 mx-0 main-v-card-border-color-class"
                                                        style="border-radius: 15px; position: relative; overflow: hidden"
                                                        lazy-src="@/assets/placeholder.png" max-height="100"
                                                        max-width="100" min-width="100" cover />
                                                </v-col>
                                                <v-col class="ml-1">
                                                    <v-row no-gutters>
                                                        <v-col md="3" no-gutters>
                                                            Image Id
                                                        </v-col>
                                                        <v-col no-gutters>
                                                            : {{ item.image.imageId }}
                                                        </v-col>
                                                    </v-row>
                                                    <v-row no-gutters>
                                                        <v-col md="3" no-gutters>
                                                            Item
                                                        </v-col>
                                                        <v-col no-gutters>
                                                            
                                                            : {{ item.name }}
                                                        </v-col>
                                                    </v-row>
                                                    <v-row no-gutters>
                                                        <v-col md="3" no-gutters>
                                                            Location
                                                        </v-col>
                                                        <v-col no-gutters>
                                                            : {{ item.location }}
                                                        </v-col>
                                                    </v-row>
                                                    <v-row no-gutters>
                                                        <v-col md="3" no-gutters>
                                                            Description
                                                        </v-col>
                                                        <v-col no-gutters>
                                                            : {{ item.description }}
                                                        </v-col>
                                                    </v-row>
                                                    <v-row no-gutters>
                                                        <v-col md="3" no-gutters>
                                                            Quantity
                                                        </v-col>
                                                        <v-col no-gutters>
                                                            : {{ item.quantity }}
                                                        </v-col>
                                                    </v-row>
                                                    <v-row no-gutters>
                                                        <v-col md="3" no-gutters>
                                                            Value
                                                        </v-col>
                                                        <v-col v-if="item.marketPrice">
                                                            : {{item.value}}
                                                        </v-col>
                                                        <v-col v-else>
                                                            : {{getWithCommas(item.value) }}
                                                        </v-col>
                                                
                                                    </v-row>
                                                </v-col>
                                                <v-col md="3">
                                                    <v-btn variant="outlined" color="primary"
                                                        @click="openAddEditInventoryItemDialog(inventoryDialogTypes.EDIT, item);">
                                                        <v-icon>mdi-pencil</v-icon>
                                                        Edit
                                                    </v-btn>
                                                    <v-btn variant="outlined" color="error" class="mt-3"
                                                        @click="deleteInventoryItem(index)">
                                                        <v-icon>mdi-trash-can</v-icon>
                                                        Remove
                                                    </v-btn>
                                                </v-col>
                                            </v-row>
                                        </v-card-text>
                                    </v-row>
                                </v-card>
                            </template>


                        </v-col>
                    </v-row>
                    <!-- <v-row class="mt-3">
                        <v-spacer></v-spacer>
                        <v-col>
                            <v-btn variant="outlined" color="primary">
                                Create Inventory
                            </v-btn>
                        </v-col>
                        <v-spacer></v-spacer>
                    </v-row> -->
                </v-container>


            </v-card-text>

            <!-- <v-card-actions>
                <v-spacer></v-spacer>
                
                <v-btn color="blue darken-1" text @click="show = false">
                    Close
                </v-btn>
            </v-card-actions> -->
        </v-card>

        <v-dialog v-model="addEditInventoryItemDialog" transition="dialog-transition" max-width="50vw" persistent>

            <v-card class="pa-3">
                <v-card-title>
                    <div class="d-flex justify-space-between">
                        <span class="headline">{{ dialogType === inventoryDialogTypes.ADD ? 'Add' : 'Edit' }} Inventory
                            Item</span>

                        <v-btn density="compact" icon="mdi-close" variant="flat"
                            @click="addEditInventoryItemDialog = false; setEmptyObject();">

                        </v-btn>
                    </div>
                </v-card-title>

                <v-card-text>
                    <v-container>
                        <v-row>
                            <v-col cols="3">
                                <!-- {{ selectedInventoryObject }} -->

                                <template
                                    v-if="selectedInventoryObject.image.url && selectedInventoryObject.image.url.length > 0">
                                    <v-img class="main-v-card-border-color-class"
                                        style="border-radius: 15px; position: relative; overflow: hidden"
                                        :src="selectedInventoryObject.image.url" lazy-src="@/assets/placeholder.png"
                                        max-height="30vh" max-width="30vw" cover />

                                    <v-btn class="mt-3" variant="outlined" @click="selectedInventoryObject.image = {}">
                                        Clear Image
                                    </v-btn>
                                </template>

                                <template v-else>
                                    <v-img class="main-v-card-border-color-class" @click="addImage"
                                        style="border-radius: 15px; position: relative; overflow: hidden"
                                        lazy-src="@/assets/placeholder.png" max-height="40vh" max-width="30vw" cover />

                                    <v-btn class="mt-3" variant="outlined" @click="addImage">
                                        <v-icon>
                                            mdi-upload
                                        </v-icon>
                                        Upload Image
                                    </v-btn>
                                </template>

                                <input style="display: none;" type="file" accept="image/*" @change="handleFileChange"
                                    ref="fileInputImage" class="file-input" />

                            </v-col>
                            <v-col>
                                <v-form ref="form">

                                    <v-row>
                                        <v-text-field density="compact" variant="outlined" :rules="rules.required"
                                            hide-details v-model="selectedInventoryObject.name" label="Item" />
                                    </v-row>
                                    <v-row class="pt-3" align="center">
                                        <v-autocomplete :items="locationItems"
                                            v-model="selectedInventoryObject.location" :rules="rules.required"
                                            hide-details label="Location" density="compact"
                                            variant="outlined"></v-autocomplete>

                                        <v-btn @click="viewAddItemDialog = true" icon="mdi-plus" variant="flat"
                                            density="compact"></v-btn>
                                    </v-row>
                                    <v-row class="pt-3">
                                        <v-text-field density="compact" variant="outlined"
                                            :rules="[...rules.required, ...rules.characterLimit]"
                                            v-model="selectedInventoryObject.description"
                                            :hide-details="selectedInventoryObject.description.length <= 25"
                                            label="Description">
                                            <template v-slot:message>
                                                <span class="text-red">
                                                    {{ selectedInventoryObject.description.length }} / 25
                                                </span>
                                            </template>
                                        </v-text-field>
                                    </v-row>
                                    <v-row class="pt-3">
                                        <v-text-field density="compact" variant="outlined" :rules="rules.required"
                                            hide-details v-model="selectedInventoryObject.quantity" label="Quantity" />
                                    </v-row>
                                    <v-row class="pt-3">
                                        <v-text-field density="compact" variant="outlined" :rules="rules.required"
                                            @input="onInput($event)" hide-details
                                            :disabled="selectedInventoryObject.marketPrice"
                                            v-model="selectedInventoryObject.value" label="Value" />
                                    </v-row>
                                    <v-row class="pt-3 mt-n5 ml-n7">
                                        <v-col cols="12" md="6" >
                                                        <v-checkbox label="Market Value" color="red-darken-3" hide-details density="compact"
                                                            dense v-model="selectedInventoryObject.marketPrice"
                                                            class="ma-0 pa-0"></v-checkbox>
                                                       
                                                        </v-col>                    
                                                                
                                    </v-row>
                                </v-form>

                                <!-- {{ selectedInventoryObject.image }} -->
                            </v-col>
                        </v-row>
                    </v-container>
                </v-card-text>

                <v-card-actions>
                    <v-spacer></v-spacer>
                    <v-btn color="blue darken-1" text @click="addEditInventoryItemDialog = false; setEmptyObject()">
                        Close
                    </v-btn>
                    <v-btn color="blue darken-1" text :disabled="isValidInventoryItem"
                        @click=" dialogType === inventoryDialogTypes.ADD ? addInventoryObject() : updateInventoryObject()">
                        {{ dialogType === inventoryDialogTypes.ADD ? 'Add' : 'Update' }}
                    </v-btn>
                </v-card-actions>
            </v-card>

        </v-dialog>


        <AddItemDialog :addItemObj="addItemObj" :viewDialog="viewAddItemDialog" @cancel-clicked="closeAddItem"
            @confirm-clicked="pushAddItem" />


        <RichTextEditorPopup v-model="inventoryAgreementBodyDialog" :items=[agreementText]
            :documentType="RichTextEditorEnums.DOCUMENT_VIEW" @click="saveAgreementBody" />

    </v-dialog>
    <LoadingComponent
        :loadingText="'Please Wait...'"
        :loading="loading" />

</template>

<script>
import CommonFunctions from '@/commons/CommonFunctions'
import { CommonEnums } from '@/commons/enums'
import Service from "@/services/api.service";
import AddItemDialog from "@/components/AddItemDialogComponent.vue";
import { mapActions } from "vuex";
import { WorkFlowEnums, RichTextEditorEnums } from "@/commons/enums";
import { DateTime } from 'luxon';
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
import RichTextEditorPopup from "../popups/RichTextEditorPopup.vue";
import LoadingComponent from "@/components/alerts/LoadingComponent.vue";

export const inventoryDialogTypes = {
    ADD: 'ADD',
    EDIT: 'EDIT',
};

export default {
    components: {
        AddItemDialog,
        RichTextEditorPopup,
        LoadingComponent
    },
    data() {
        return {
            loading: false,
            inventoryDialogTypes,
            RichTextEditorEnums,

            rules: {
                required: [value => !!value || "Required."],
                characterLimit: [v => v.length <= 25 || "Max 25 characters"],
            },

            name: '',
            inventoryItems: [],

            addEditInventoryItemDialog: false,
            dialogType: null,
            selectedInventoryObject: {
                id: '',
                image: {},
                name: '',
                location: '',
                description: '',
                quantity: '',
                value: '',
                marketPrice:false,
            },
            locationItems: ['Location 01', 'Location 02', 'Location 03'],

            addItemObj: {
                title: "Location",
            },
            viewAddItemDialog: false,

            checkOutPerson: '',
            checkInPerson: '',
            checkOutTime: '',
            checkInTime: '',
            sharedWithlandLord: false,
            landLordApproved: false,
            deliveredToLandlord: false,

            btnColor: ColorVariables.mainBtnColor,

            inventoryAgreementBodyDialog: false,
            agreementText: 
`
<p><strong><u>Safetynet (Private) Limited - Rental Division </u></strong></p><p>
Dear Landlord,</p><p>
Dear Landlord, Please find enclosed the report produced by Safetynet (Private) Limited. Also carefully read the <strong><u>Important Information for the Landlord and Tenant</u></strong>, included in this report. Should you have any questions or queries or require further clarification about any items/ comments noted in the report, please do not hesitate to contact us directly on 0777410444 or email rentals@bimsara.com. </p><p><br></p><p>Yours faithfully, </p><p><strong>SAFETYNET (PRIVATE) LIMITED</strong></p><p>
Sandumini Wanigasinghe,</p><p>Rental Division
</p><p><br></p><h3><span style="color: rgb(0, 102, 204);">Important Information for the Landlord and Tenant  </span>      </h3><p>    </p><p><span style="color: rgba(var(--v-theme-on-surface),var(--v-high-emphasis-opacity));">The enclosed report has been compiled by Safetynet (Private) Limited. Should you have any questions or queries related to the information within this report, please do not hesitate to contact Safetynet (Private) Limited directly on 0777410444 or by emailing rentals@bimsara.com. Reports produced by Safetynet (Private) Limited includes fair and </span>accurate descriptions of the condition and contents of the property at the time of the appointment. 
                    
1. Any disagreement with the contents of this report should be notified, by emailing to rentals@bimsara.com, Safetynet (Private) Limited for review no later than 10 working days from completion of the inspection. After this time, it will be deemed that all parties are in agreement as to the content and accuracy of the report. The signatures provided by the tenants are in agreement with the cleaning summary, inventory, meter readings and hand over or hand back of keys. 
                    
2. Our staff members are submitted to an extensive internal training programme; however, they are not experts in fabrics, woods, materials, antiques, plant life, etc. nor are they qualified surveyors. The terminology used to describe the items herein should be used for identification purposes only. 
                    
3. Items left in the property for use by the tenants - Should a selection of un-matching items be left in the property (for instance, glasses), they will be counted and noted as such, and like for like replacements during the tenancy will not be deemed tenant cost. Should matching sets be left for the tenant's use, any damages made or items missing at the end of the tenancy will be a cost to the tenants, and a contribution made to replace the item and not the whole set. Safetynet (Private) Limited is not aware of any items have been recently purchased and as such we will only
</p><p><br></p><p>4. Items stored in the property - (in bin bags/ boxes/ cupboards/ closets/ drawers etc) will not be inspected and no detailed comments will be made in the report with regard to their contents; however, a comment will be made to identify the bin bag/box, etc. Should the contents be required to be included in the inventory report, arrangements must be made by the managing party to position items within the rooms required for inspection by Safetynet (Private) Limited staff. 
                    
5. Fire safety labels – where they are seen, they will be noted; however, it should not be interpreted to mean that the item complies with current fire safety regulations. 
                    
6. Furniture and soft furnishings - where physically possible (within the staffs' capability) will be moved and the area behind/beneath inspected. Where items cannot be moved it will be noted in the body of the report that the item was not moved and the area behind/beneath not inspected. However, should any damage be caused due to this test, Safetynet (Private) Limited cannot be held responsible in any way, nor will Safetynet (Private) Limited reimburse any persons for any damage caused to the property. The following items, in most cases, will not be moved by Safetynet (Private) Limited in order to avoid damage being caused to the property, and in the safety interests of our staff.

                     Sofas and Armchairs 
                     Chest of Drawers 
                     TV’s and TV units 
                     Desks 
                     Washing machines, Dryers, Fridges, and Freezers 
                     Book cases 
                     Kitchen tables, Dining table 
                     Display cabinets 
                     Any wall mounted item 
                     Wardrobes 
                     Iron or heavy wooden outside furniture 
                     Bedside tables 
                     Rugs or mats will be lifted or rolled out in order to check the condition of the flooring beneath them, providing that no obstructing items have been placed on top of the rug or mat. 

Although the above items have been outlined, whether or not we are able to move furniture it at the discretion of our staff, it depends on the type of furniture and our staff capability to safely move the items, without causing damage to the item, the area around it, or the staff concerned. Linen should be freshly washed and thoroughly dried for both check in and check out and should be left in the relevant rooms for inspection. Please be aware that if beds are made up, the linen for the bed will be stripped and inspected but the bed will not be returned to a made-up state, therefore were commend that the linen is left folded in the relevant room where it will be refolded once inspected. Items deemed by our clerk to be of little or no value will be purposefully excluded from the inventory report, for instance; magazines, books, telephone directories, perishables, house plants, cleaning products, etc.

7. Manuals - It is recommended that copies of operating manuals for appliances are left in the property for tenant use, these will be noted in the body of our reports at both the check in and check out, and photographed at both inspections. 
                    
8. Keys - Any keys left in the property will be noted in the body of our report, but will not form part of the signed declaration. Only keys handed to us by the landlord will form part of the signed declaration. 
                    
9. Outside areas - Refer to your tenancy agreement to determine whether the garden is the responsibility of the tenants or landlord during the tenancy. It is expected that general garden maintenance is carried out by the tenant during the tenancy and should be in, at least, seasonal condition throughout the duration of the tenancy. 
                    
10. Water Supplied Items – Safetynet (Private) Limited will test the flushes of all WC’s, and all taps will be turned on and off to test the water supply. However, should any damage be caused due to any of these tests, Safetynet (Private) Limited cannot be held responsible in any way, nor will Safetynet (Private) Limited reimburse any persons for any damage caused to the property. 
                    
11. Please note that Safetynet (Private) Limited staff members are not responsible for testing the following items. Should any faults be discovered, these should be reported directly to the Landlord, and not to Safetynet (Private) Limited Management. 
                    
                     Testing appliances. 
                     Testing electrical items 
                     Testing alarms and/ or alarm sensors. 
                     Inspecting the loft, attic or cellar and its contents unless requested by the landlord/tenant. To inspect this area, it must be within the physical capability of the nventory staff.

12. Reports - will be emailed to the Landlord 48 hours after the inspection is carried out. Safetynet (Private) Limited will only release to the landlord in duplicate and it is the responsibility of the landlord to share the report with the tenant. 
                    
13. Inventory/Check in - The inventory is compiled to offer a fair and accurate description of the property and its contents at the time of the appointment. It will include any dilapidation issues and the general cleanliness of the property. 
                    
14. Please be aware that any item left not clean at check out, where it was clean at check in will be a cost to the tenants, no cleaning issues at a check out will be apportioned to Fair Wear and Tear. Please note that if the property was professionally cleaned at the check in, it should be professionally cleaned at the checkout. In order for Safetynet (Private) Limited to make note of this, copies of receipts for the professional cleaning must be available at the check in/out
                    
15. If items of furniture have been moved during the tenancy these should be moved back to their original position. Items not found it their correct original place will be chargeable to the tenant as a cost to replace or reposition; it is not the responsibility of the landlord to reposition these items. 

16. Should you wish to discuss any of these points in further detail, a member of our management team will be happy to assist. They can be contacted by telephone on 077410444, by email to rentals@bimsara.com, or in writing to:

<strong>Safetynet (Private) Limited, </strong></p><p><strong>No. 199/58, </strong></p><p><strong>Rajagiriya Road, </strong></p><p><strong>Rajagiriya.</strong>
</p>`,

        }
    },

    props: {
        value: {
            type: Boolean,
            default: false
        },
        selectedBuyer: {
            type: Object,
            default: () => { }
        },
        selectedProperty: {
            type: Object,
            default: () => { }
        },
        inventoryWorkflowId: {
            type: String,
            default: ''
        }
    },

    watch: {

        show: {
            handler: function (val) {
                if (val) {
                    this.loadInventory();
                }
            },
            deep: true,
        },

        'selectedInventoryObject.marketPrice': {
            handler(newValue, oldValue){
                if(newValue!=oldValue ){
                    if(newValue){                  
                    
                    this.selectedInventoryObject.value="Market Value";
                }else{
                    this.selectedInventoryObject.value='';
                }

                }
            } 
        },
    },

    mounted() {
        console.log("-------- InventoryCreatePopup.vue mounted -------- ", this.selectedProperty,);
        this.getCommon();
        this.loadInventory();
        this.inventoryItems = [];
       
    },

    computed: {
        show: {
            get() {
                return this.$attrs.modelValue
            },
            set(value) {
                console.log("-------- InventoryCreatePopup.vue computed -------- ", value);
                this.$emit('update:modelValue', value)
            }
        },

        isValidInventoryItem() {
            return this.selectedInventoryObject.image && this.selectedInventoryObject.image.url &&
                this.selectedInventoryObject.name &&
                this.selectedInventoryObject.location &&
                this.selectedInventoryObject.description && this.selectedInventoryObject.description.length < 100 &&
                this.selectedInventoryObject.quantity &&
                this.selectedInventoryObject.value ? false : true;
        }
    },

    methods: {
        ...mapActions(["setProcessing"]),
        addInventoryObject() {
            this.loading = true;
            //this.setProcessing(true);

            if (this.inventoryItems === undefined) {
                this.inventoryItems = [];
            }
            var id = (this.inventoryItems.length + 1).toString();
            // Get the first character of all location words and remove the space
            id = id + "_" + this.selectedInventoryObject.location.split(' ').map(word => word.charAt(0).toUpperCase()).join('_');
            this.selectedInventoryObject.id = id;

            this.createDocument(
                () => {
                    this.inventoryItems = [...this.inventoryItems, this.selectedInventoryObject];
                    this.setEmptyObject();

                    this.saveInventory();
                    this.loadInventory();
                    this.addEditInventoryItemDialog = false;
                },
                () => {
                    this.Alert.error("Failed to upload image", true);
                    this.addEditInventoryItemDialog = false;
                    //this.setProcessing(false);
                    this.loading = false;
                }
            );

            this.addEditInventoryItemDialog = false;

        },

        updateInventoryObject() {
            // const {errors} = await this.$refs.form.validate();
            // if (errors.length > 0) {
            //     console.log("Validation failed"+ res);
            //     return;
            // }
            const index = this.inventoryItems.findIndex(item => item.id === this.selectedInventoryObject.id);

            this.setProcessing(true);

            if (index !== -1) {
                this.inventoryItems[index] = this.selectedInventoryObject
                this.setEmptyObject();
                this.createDocument(
                    () => {
                        this.saveInventory();
                        this.loadInventory();
                        this.addEditInventoryItemDialog = false;
                    },
                    () => {
                        this.Alert.error("Failed to upload image", true);
                        this.addEditInventoryItemDialog = false;
                        this.setProcessing(false);
                    }
                );
            }

        },

        deleteInventoryItem(index) {
            this.inventoryItems.splice(index, 1);
            this.saveInventory();
            this.loadInventory();
        },

        async addImage() {
            await this.$refs.fileInputImage.click();
        },

        handleFileChange(event) {
            this.loading = true;
            const selectedFiles = Array.from(event.target.files);
            var files = [];
            files = [...files, ...selectedFiles];

            var unsupporttedFormatExist = false;
            for (let index = 0; index < files.length; index++) {
                const element = files[index];
                if (
                    CommonFunctions.isAllowedMediaType(element, "IMAGE_DOCUMENT") == false
                ) {
                    unsupporttedFormatExist = true;
                    break;
                }
            }
            if (unsupporttedFormatExist)
                this.Alert.error(
                    "Only support for ( image/png, image/jpg, image/jpeg, image/webp )",
                    true
                );

            else {
                // this.handleFileUpload(files);
                for (let index = 0; index < files.length; index++) {
                    const element = files[index];
                    const reader = new FileReader();
                    reader.onload = () => {
                        const sortIndex = index;
                        this.selectedInventoryObject.image = this.selectedInventoryObject.image || {};
                        this.selectedInventoryObject.image = {
                            sortIndex: sortIndex,
                            url: URL.createObjectURL(element),
                            file: element,
                            name: element.name,
                            isUploaded: false,
                        };
                    };
                    reader.readAsDataURL(element);
                    this.$refs.fileInputImage.value = null;
                }
            }
            
            this.loading = false;
            
        },

        setEmptyObject() {
            this.selectedInventoryObject = {
                id: '',
                image: {},
                name: '',
                location: '',
                description: '',
                quantity: '',
                value: '',
                marketPrice:false,
            }
        },

        openAddEditInventoryItemDialog(type, item) {
            this.dialogType = type;
            if (type === inventoryDialogTypes.EDIT) {
                this.selectedInventoryObject = JSON.parse(JSON.stringify(item));
                this.onInput({ target: { value: item.value } });
            }
            else {
                this.setEmptyObject()
            }

            this.addEditInventoryItemDialog = true
        },

        getCommon() {
            this.setProcessing(true);
            const options = {
                data: {
                    type: CommonEnums.INVENTORY_LOCATION,
                },
            };
            Service.getCommon(
                options,
                (res) => {
                    // console.log(res.data);
                    this.locationItems = res.data;
                    this.setProcessing(false);
                },
                (err) => {
                    console.log(err);
                    this.setProcessing(false);
                }
            );
        },

        addCommon(name) {
            this.setProcessing(true);
            const options = {
                data: {
                    type: CommonEnums.INVENTORY_LOCATION,
                    name: name,
                },
            };
            Service.createCommon(
                options,
                (res) => {
                    console.log(res.data);
                    this.getCommon();
                    this.setProcessing(false);
                },
                (err) => {
                    console.log(err);
                    this.setProcessing(false);
                }
            );
        },

        closeAddItem() {
            this.viewAddItemDialog = false;
            this.addItemObj = {};
        },

        pushAddItem(val, obj, dst) {
            console.log(val, obj, dst);
            this.locationItems.push(val);
            this.addCommon(val);
            this.closeAddItem();
        },


        closeInventoryDialog() {
            this.show = false;
            this.$emit('closed');
        },

        getMediaType(file) {
            return CommonFunctions.getMediaType(file);
        },

        createDocument(next, errorFunction) {

            this.setProcessing(true);

            if (this.selectedInventoryObject.image.isUploaded && this.selectedInventoryObject.image.isUploaded === true) {
                next();
                return;
            }

            let formData = new FormData();
            formData.append('name', this.selectedInventoryObject.name);
            formData.append('location', this.selectedInventoryObject.location);
            formData.append('refId', this.selectedInventoryObject.id);
            formData.append('type', 'INVENTORY');
            formData.append('pid', this.selectedProperty.pid);
            formData.append('workflowId', this.inventoryWorkflowId);
            formData.append('buyerId', this.selectedBuyer.buyerId);
            formData.append('sellerId', this.selectedProperty.sellerId);

            if (this.selectedInventoryObject.image.file) {
                formData.append('file', this.selectedInventoryObject.image.file);
                formData.append("mediaType", this.getMediaType(this.selectedInventoryObject.image.file));
            }

            const options = {
                data: formData,
            };

            Service.createDocument(
                options,
                (response) => {
                    const options2 = {
                            isThumb: true,
                            id: response.data.documentId,
                        };

                    this.selectedInventoryObject.image = {
                        url: Service.getMedia(options2) + "&random=" + Math.random(),
                        imageId: (this.inventoryItems.length + 1).toString(),
                        documentId: response.data.documentId,
                        name: response.data.name,
                        type: response.data.type,
                        isUploaded: true,
                    }

                    console.log("createDocument", this.selectedInventoryObject.image);
                    this.setProcessing(false);
                    if (next) {

                        next();
                    }
                },
                (error) => {
                    console.log(error);
                    this.setProcessing(false);
                    if (error) {
                        errorFunction();
                    }
                }
            );
        },

        getDocumentItems(items) {
            var tempArr = [];
            if (items && items.length > 0) {
                tempArr = items;
                tempArr.forEach((element) => {

                    if (element.image && element.image.documentId) {
                        const options = {
                            isThumb: true,
                            id: element.image.documentId,
                        };
                        element.image.url = Service.getMedia(options) + "&random=" + Math.random();
                    } else {
                        element.image = {};
                    }


                });
            }
            this.inventoryItems = tempArr;
        },

        loadInventory() {
            console.log("loadInventory", this.selectedProperty, this.selectedBuyer);
            if (this.selectedProperty && this.selectedBuyer && this.inventoryWorkflowId) {
                const options = {
                    id: this.inventoryWorkflowId,
                    data: {
                        pid: this.selectedProperty.pid,
                        buyerId: this.selectedBuyer.buyerId,
                        sellerId: this.selectedProperty.sellerId,
                        name: WorkFlowEnums.INVENTORY,
                    }
                }

                Service.getWorkflow(
                    options,
                    (response) => {
                        this.inventoryItems = response.data.data.inventoryItems;
                        this.checkInPerson = response.data.data.checkInPerson ?? '';
                        this.checkOutPerson = response.data.data.checkOutPerson ?? '';
                        this.sharedWithlandLord = response.data.data.sharedWithlandLord ?? 'false';
                        this.landLordApproved = response.data.data.sharedWithlandLord ?? 'false';
                        this.deliveredToLandlord = response.data.data.sharedWithlandLord ?? 'false';
                        // const now = Math.floor(new Date().getTime() / 1000);

                        console.log("--->>>", response.data.data.checkInTime, response.data.data.checkOutTime);

                        if (response.data.data.checkInTime) {
                            const dateTime = DateTime.fromSeconds(parseInt(response.data.data.checkInTime)).setZone("Asia/Colombo").toISO({ suppressMilliseconds: true, includeOffset: false }).slice(0, 16) ?? '';
                            // Remove after T 
                            this.checkInTime = dateTime.split("T")[0];
                            console.log("checkInTime", this.checkInTime);
                        }

                        if (response.data.data.checkOutTime) {
                            const dateTime = DateTime.fromSeconds(parseInt(response.data.data.checkOutTime)).setZone("Asia/Colombo").toISO({ suppressMilliseconds: true, includeOffset: false }).slice(0, 16) ?? '';
                            this.checkInTime = dateTime.split("T")[0];
                        }

                        this.loading = false;

                        // this.checkInTime = DateTime.fromSeconds(parseInt(response.data.data.checkInTime ? response.data.data.checkInTime : now)).setZone("Asia/Colombo").toISO({ suppressMilliseconds: true, includeOffset: false }).slice(0, 16) ?? '';
                        // this.checkOutTime = DateTime.fromSeconds(parseInt(response.data.data.checkOutTime ?response.data.data.checkOutTime : now)).setZone("Asia/Colombo").toISO({ suppressMilliseconds: true, includeOffset: false }).slice(0, 16) ?? '';
                        this.getDocumentItems(this.inventoryItems);
                    },
                    (error) => {
                        console.log(error);
                        this.loading = false;
                    }
                )

            }
        },

        saveInventory() {
            console.log("saveInventory")
            this.loading = true;
            if (this.selectedProperty && this.selectedBuyer) {

                this.inventoryItems.forEach((e) => {
                    //Remove commas and decimal points from the value
                    e.value = e.value.replace(/,/g, "").replace(/\./g, "");
                });

                const options = {
                    data: {
                        id: this.inventoryWorkflowId,
                        pid: this.selectedProperty.pid,
                        buyerId: this.selectedBuyer.buyerId,
                        sellerId: this.selectedProperty.sellerId,
                        name: WorkFlowEnums.INVENTORY,
                        data: {
                            checkInPerson: this.checkInPerson ? this.checkInPerson : '',
                            checkOutPerson: this.checkOutPerson? this.checkOutPerson: '',
                            checkInTime: this.checkInTime ? new Date(this.checkInTime).getTime() / 1000 : 0,
                            checkOutTime:this.checkOutTime ? new Date(this.checkOutTime).getTime() / 1000 :0,
                            inventoryItems: this.inventoryItems,
                            sharedWithlandLord: this.sharedWithlandLord,
                            landLordApproved: this.landLordApproved,
                            deliveredToLandlord: this.deliveredToLandlord,
                        }
                    }
                };

                Service.AddAppointmentEvent(
                    options,
                    (res) => {
                        this.loading = false;
                        console.log("saveInventory", res.data);
                        this.inventoryItems = res.data.data.inventoryItems;
                        this.$emit('update-inventoryWorkflowId',res.data.id );

                        // this.getDocumentItems(this.inventoryItems);
                    },
                    (err) => {
                        this.loading = false;
                        console.log(err);
                    }
                )

            }

        },

        onInput(event) {
            let input = event.target.value.replace(/[^0-9.]/g, "");
            if (input.length > 1 && input.startsWith("0")) {
                input = input.slice(1);
            }

            let [integer, decimal] = input.split(".");

            if (integer) {
                integer = integer.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
            }

            if (decimal) {
                decimal = decimal.substring(0, 2);
            }

            this.selectedInventoryObject.value = decimal ? `${integer}.${decimal}` : integer;
        },

        getWithCommas(data, currencyType = "LKR") {
            return CommonFunctions.numberWithCommas(data, currencyType);
        },


        saveAgreementBody(agreementWithTags, agreementText) {
            console.log("saveAgreementBody", agreementWithTags, agreementText);
        }

    }
}

</script>


<style scoped>
input:focus {
    outline-width: 0;
}
</style>