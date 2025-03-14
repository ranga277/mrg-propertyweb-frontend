<template>

    <v-dialog v-model="show" max-width="50vw" persistent min-height="50vh">

        <v-card class="pa-3">
            <v-card-title>
                <div class="d-flex justify-space-between">
                    <span class="headline">Create Inventory</span>

                    <v-btn variant="flat" density="compact" icon="mdi-close" @click="closeInventoryDialog()">
                        <v-icon>mdi-close</v-icon>
                    </v-btn>
                </div>
            </v-card-title>

            <v-card-text>

                <v-container class="pa-0 ma-0">
                    <v-row>
                        <v-col>
                            <v-row>
                                <h3>Section 01 </h3>
                            </v-row>
                        </v-col>
                    </v-row>
                    <v-row>
                        <v-col>
                            <v-row>
                                <h5>Section 01 Content </h5>
                            </v-row>
                        </v-col>
                    </v-row>
                    <v-row>
                        <v-col>
                            <v-row>
                                <h3>Section 02 - Add Image </h3>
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
                                                            : {{ item.value }}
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
                                                        @click="inventoryItems.splice(index, 1)">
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
                    <v-row class="mt-3">
                        <v-spacer></v-spacer>
                        <v-col>
                            <v-btn variant="outlined" color="primary">
                                Create Inventory
                            </v-btn>
                        </v-col>
                        <v-spacer></v-spacer>
                    </v-row>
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
                                </template>

                                <input style="display: none;" type="file" accept="image/*" @change="handleFileChange"
                                    ref="fileInputImage" class="file-input" />

                            </v-col>
                            <v-col>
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
                                    <v-text-field density="compact" variant="outlined" :rules="rules.required"
                                        hide-details v-model="selectedInventoryObject.description"
                                        label="Description" />
                                </v-row>
                                <v-row class="pt-3">
                                    <v-text-field density="compact" variant="outlined" :rules="rules.required"
                                        hide-details v-model="selectedInventoryObject.quantity" label="Quantity" />
                                </v-row>
                                <v-row class="pt-3">
                                    <v-text-field density="compact" variant="outlined" :rules="rules.required"
                                        hide-details v-model="selectedInventoryObject.value" label="Value" />
                                </v-row>
                            </v-col>
                        </v-row>
                    </v-container>
                </v-card-text>

                <v-card-actions>
                    <v-spacer></v-spacer>
                    <v-btn color="blue darken-1" text @click="addEditInventoryItemDialog = false; setEmptyObject()">
                        Close
                    </v-btn>
                    <v-btn color="blue darken-1" text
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
                required: [value => !!value || "Required."]
            },

            name: '',
            inventoryItems: [],

            addEditInventoryItemDialog: false,
            dialogType: null,
            selectedInventoryObject: {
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

        }
    },

    props: {
        value: {
            type: Boolean,
            default: false
        },
        items: {
            type: Array,
            default: () => []
        }
    },

    watch: {

        show: {
            handler: function (val) {
                if(val){
                    this.inventoryItems = JSON.parse(JSON.stringify(this.items));
                }
            },
            deep: true,
        },

    },

    mounted() {

        this.inventoryItems = JSON.parse(JSON.stringify(this.items));
        this.getCommon();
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
        }
    },

    methods: {
        ...mapActions(["setProcessing"]),
        addInventoryObject() {
            this.inventoryItems.push(this.selectedInventoryObject)
            this.setEmptyObject();
            this.addEditInventoryItemDialog = false
        },

        updateInventoryObject() {
            const index = this.inventoryItems.findIndex(item => item.name === this.selectedInventoryObject.name)
            this.inventoryItems[index] = this.selectedInventoryObject
            this.setEmptyObject();
            this.addEditInventoryItemDialog = false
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
                        };
                    };
                    reader.readAsDataURL(element);
                    this.$refs.fileInputImage.value = null;
                }
            }
        },

        setEmptyObject() {
            this.selectedInventoryObject = {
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
                this.selectedInventoryObject = item;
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
        }

    }
}

</script>


<style></style>