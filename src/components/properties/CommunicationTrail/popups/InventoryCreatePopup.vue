<template>

    <v-dialog v-model="show" max-width="60vw" persistent min-height="70vh" max-height="70vh" >

        <v-card height="70vh">
            <v-card-title style="position: sticky; top: 0; z-index: 1000; background-color: white;" >
                <div class="d-flex justify-space-between">
                    <span class="headline">Create Inventory</span>

                    <v-btn variant="flat" density="compact" icon="mdi-close" @click="closeInventoryDialog()">
                        <v-icon>mdi-close</v-icon>
                    </v-btn>
                </div>
            </v-card-title>

            <v-card-text>

                <v-container>
                    <v-row>
                        <v-col>
                            <v-row>
                                <h3>Information </h3>
                            </v-row>
                        </v-col>
                    </v-row>
                    <v-row>
                        <v-btn variant="text" density="compact">
                            <span style="color: blue; text-decoration: underline;">
                                Inventory Body
                            </span>
                        </v-btn>
                    </v-row>
                    <v-row>
                        <v-col>
                            <v-row align="center">
                                <v-col  md="3">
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
                                    <v-icon>mdi-plus</v-icon> Image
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
                                                            Name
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
                                                        <v-col>
                                                            : {{ getWithCommas(item.value)  }}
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
                                            hide-details v-model="selectedInventoryObject.name" label="Name" />
                                    </v-row>
                                    <v-row class="pt-3" align="center">
                                        <v-autocomplete :items="locationItems" v-model="selectedInventoryObject.location"
                                            :rules="rules.required" hide-details label="Location" density="compact"
                                            variant="outlined"></v-autocomplete>
    
                                        <v-btn @click="viewAddItemDialog = true" icon="mdi-plus" variant="flat"
                                            density="compact"></v-btn>
                                    </v-row>
                                    <v-row class="pt-3">
                                        <v-text-field density="compact" variant="outlined" :rules="[...rules.required, ...rules.characterLimit]"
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
                                            @input="onInput($event)"
                                            hide-details v-model="selectedInventoryObject.value" label="Value" />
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
    </v-dialog>


</template>

<script>
import CommonFunctions from '@/commons/CommonFunctions'
import { CommonEnums } from '@/commons/enums'
import Service from "@/services/api.service";
import AddItemDialog from "@/components/AddItemDialogComponent.vue";
import { mapActions } from "vuex";
import { WorkFlowEnums } from "@/commons/enums";
import { DateTime } from 'luxon';
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";


export const inventoryDialogTypes = {
    ADD: 'ADD',
    EDIT: 'EDIT',
};

export default {
    components: {
        AddItemDialog
    },
    data() {
        return {
            inventoryDialogTypes,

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
                value: ''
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

            btnColor: ColorVariables.mainBtnColor,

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

    },

    mounted() {
        console.log("-------- InventoryCreatePopup.vue mounted -------- ");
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
                    }
                );
            }

        },

        deleteInventoryItem(index) {
            this.inventoryItems.splice(index, 1);
            this.saveInventory();
            this.loadInventory();
        },

        addImage() {
            this.$refs.fileInputImage.click()
        },

        handleFileChange(event) {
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
        },

        setEmptyObject() {
            this.selectedInventoryObject = {
                id: '',
                image: {},
                name: '',
                location: '',
                description: '',
                quantity: '',
                value: ''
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
                    this.selectedInventoryObject.image = {
                        url: "",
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
                        // const now = Math.floor(new Date().getTime() / 1000);

                        console.log("--->>>",response.data.data.checkInTime, response.data.data.checkOutTime);

                        if(response.data.data.checkInTime){
                            const dateTime = DateTime.fromSeconds(parseInt(response.data.data.checkInTime)).setZone("Asia/Colombo").toISO({ suppressMilliseconds: true, includeOffset: false }).slice(0, 16) ?? '';
                            // Remove after T 
                            this.checkInTime = dateTime.split("T")[0];
                            console.log("checkInTime", this.checkInTime);
                        }

                        if(response.data.data.checkOutTime){
                            const dateTime = DateTime.fromSeconds(parseInt(response.data.data.checkOutTime)).setZone("Asia/Colombo").toISO({ suppressMilliseconds: true, includeOffset: false }).slice(0, 16) ?? '';
                            this.checkInTime = dateTime.split("T")[0];
                        }

                        // this.checkInTime = DateTime.fromSeconds(parseInt(response.data.data.checkInTime ? response.data.data.checkInTime : now)).setZone("Asia/Colombo").toISO({ suppressMilliseconds: true, includeOffset: false }).slice(0, 16) ?? '';
                        // this.checkOutTime = DateTime.fromSeconds(parseInt(response.data.data.checkOutTime ?response.data.data.checkOutTime : now)).setZone("Asia/Colombo").toISO({ suppressMilliseconds: true, includeOffset: false }).slice(0, 16) ?? '';
                        this.getDocumentItems(this.inventoryItems);
                    },
                    (error) => {
                        console.log(error);
                    }
                )

            }
        },

        saveInventory() {
            this.setProcessing(true);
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
                            checkInPerson: this.checkInPerson,
                            checkOutPerson: this.checkOutPerson,
                            checkInTime: new Date(this.checkInTime).getTime() / 1000,
                            checkOutTime: new Date(this.checkOutTime).getTime() / 1000,
                            inventoryItems: this.inventoryItems
                        }
                    }
                };

                Service.saveBuyerAppointmentDetails(
                    options,
                    (res) => {
                        this.setProcessing(false);
                        console.log("saveInventory", res.data);
                        this.inventoryItems = res.data.data.inventoryItems;
                    },
                    (err) => {
                        this.setProcessing(false);
                        console.log(err);
                    }
                )

            }

        },

        onInput(event){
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

        getWithCommas(data,currencyType = "LKR"){
            return CommonFunctions.numberWithCommas(data, currencyType);
        }

    }
}

</script>


<style scoped>
input:focus {
    outline-width: 0;
}
</style>