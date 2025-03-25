<template>

    <v-dialog v-model="show" max-width="100vw" persistent min-height="80vh" max-height="80vh" >

        <v-card height="80vh">

            <v-card-title  style="position: sticky; top: 0; z-index: 1000; background-color: white;" >
                <v-row class="d-flex justify-space-between mt-1">
                    <span class="headline">View Inventory</span>

                    <v-btn variant="flat" density="compact" icon="mdi-close" @click="closeInventoryDialog()">
                        <v-icon>mdi-close</v-icon>
                    </v-btn>
                </v-row>
                <v-row class="mt-3">
                        <v-col cols="6">
                            <v-text-field name="Search" variant="outlined" hide-details label="Search"
                                clearable
                                v-model="search" @update:model-value="onChangeFilter"
                                density="compact"></v-text-field>
                        </v-col>
                        <v-col cols="5">
                            <v-autocomplete class="ml-1" :items="locationItems" v-model="selectedLocation"
                                @update:model-value="onChangeFilter" clearable
                                hide-details label="Location" density="compact"
                                variant="outlined"></v-autocomplete>
                        </v-col>

                        <v-col cols="1">
                            <v-btn @click="loadInventory(); clearFilters()" variant="outlined" >
                                Clear
                            </v-btn>
                        </v-col>

                    </v-row>
            </v-card-title>

            <v-card-text>
                <v-container class="pa-2 ma-0">

                    <v-row v-if="inventoryItems.length > 0">
                        <template v-for="(item, index) in inventoryItems" :key="index">
                            <v-col cols="4" class="ma-0 pa-0">
                                <v-card class="ma-0 pa-0" style="border-radius: 0px; height: 100%;"  >
                                    <v-card-text>
                                        <v-row>
                                            <v-col md="3">
                                                <template v-if="item.image.url && item.image.url.length > 0">
                                                    <v-img class="main-v-card-border-color-class"
                                                        style="border-radius: 15px; position: relative; overflow: hidden"
                                                        :src="item.image.url" lazy-src="@/assets/placeholder.png"
                                                        max-height="100" max-width="100" min-width="100" cover />
                                                </template>
                                                <v-img v-else class="my-3 mx-0 main-v-card-border-color-class"
                                                    style="border-radius: 15px; position: relative; overflow: hidden"
                                                    lazy-src="@/assets/placeholder.png" max-height="100" max-width="100"
                                                    min-width="100" cover />
                                            </v-col>
                                            <v-col class="ml-3">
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
                                                        Desc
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
                                        </v-row>
                                    </v-card-text>
                                </v-card>
                            </v-col>
                        </template>
                    </v-row>
                    <v-row v-else>
                        <v-col cols="12">
                            <v-card>
                                <v-card-text>
                                    <v-row>
                                        <v-col cols="12" class="text-center">
                                            <v-icon color="grey">mdi-information-outline</v-icon>
                                            <span class="grey--text">No Inventory Items Found</span>
                                        </v-col>
                                    </v-row>
                                </v-card-text>
                            </v-card>
                        </v-col>
                    </v-row>
                </v-container>
            </v-card-text>

        </v-card>

    </v-dialog>

</template>


<script>
import { mapActions } from "vuex";
import Service from "@/services/api.service";
import { WorkFlowEnums } from "@/commons/enums";
import { DateTime } from 'luxon';
import { CommonEnums } from '@/commons/enums'
import CommonFunctions from '@/commons/CommonFunctions'


export default {
    components: {

    },
    data() {
        return {
            locationItems: [],
            
            selectedLocation: null,
            search: null,

            rules: {
                required: [value => !!value || "Required."]
            },

            inventoryItems: [],
            inventoryItemsAll: [],
            checkInPerson: '',
            checkOutPerson: '',
            checkInTime: '',
            checkOutTime: '',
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

    computed: {
        show: {
            get() {
                return this.$attrs.modelValue
            },
            set(value) {
                this.$emit('update:modelValue', value)
            }
        },
    },

    mounted() {
        this.loadInventory();
        this.getCommon();
    },

    methods: {
        ...mapActions(["setProcessing"]),

        loadInventory() {
            if (this.selectedProperty && this.selectedBuyer) {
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
                        this.inventoryItemsAll = response.data.data.inventoryItems;
                        this.checkInPerson = response.data.data.checkInPerson ?? '';
                        this.checkOutPerson = response.data.data.checkOutPerson ?? '';
                        if (response.data.data.checkInTime) {
                            this.checkInTime = DateTime.fromSeconds(parseInt(response.data.data.checkInTime)).setZone("Asia/Colombo").toISO({ suppressMilliseconds: true, includeOffset: false }).slice(0, 16) ?? '';
                        }
                        if (response.data.data.checkOutTime) {
                            this.checkOutTime = DateTime.fromSeconds(parseInt(response.data.data.checkOutTime)).setZone("Asia/Colombo").toISO({ suppressMilliseconds: true, includeOffset: false }).slice(0, 16) ?? '';
                        }
                        this.getDocumentItems(this.inventoryItems);
                    },
                    (error) => {
                        console.log(error);
                    }
                )
            }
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

        onChangeFilter() {
            this.inventoryItems = this.inventoryItemsAll;

            if(this.selectedLocation){
                this.inventoryItems = this.inventoryItemsAll.filter((item) => item.location === this.selectedLocation);
            }

            if (this.search) {
                this.inventoryItems = this.inventoryItems.filter((item) => {
                    return item.name.toLowerCase().includes(this.search.toLowerCase()) ||
                        item.location.toLowerCase().includes(this.search.toLowerCase()) ||
                        item.description.toLowerCase().includes(this.search.toLowerCase());
                });
            }
        },

        clearFilters() {
            this.selectedLocation = null;
            this.search = null;
        },


        closeInventoryDialog() {
            this.show = false;
        },

        getWithCommas(data,currencyType = "LKR"){
            return CommonFunctions.numberWithCommas(data, currencyType);
        }
    }

}

</script>

<style></style>