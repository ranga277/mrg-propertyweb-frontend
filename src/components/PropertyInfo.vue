<template>
    <v-card class="pa-2" style="flex: 1; border: 1px solid #86868D;">

        <div class="d-flex align-center justify-space-between">
            <div>
                <span class="font-weight-black">
                    City/State
                </span>
                <span>
                    Kandy
                </span>
            </div>
            <div>
                <span class="font-weight-black">
                    Location/map
                </span>
                <span>
                    Link
                </span>
            </div>
            <div>
                <span class="font-weight-black">
                    State
                </span>
                <span>
                    Register
                </span>
            </div>
        </div>

        <div class="d-flex align-center justify-center mt-3">
            <div>
                <v-tabs style="
                    background-color: rgba(228, 238, 255, 1);
                    border: solid 1px rgba(170, 191, 255, 1);
                    border-radius: 10px;
                    " v-model="activeTab" :items="tabs" selectedClass="selectedTab">
                    <template v-slot:tab="{ item }">
                        <v-tab :value="item.value" @click="changeTab(item.value)" style="
                        background-color: rgba(228, 238, 255, 1);
                        border: solid 1px rgba(228, 238, 255, 1);
                        border-radius: 10px;
                        " selectedClass="selectedTab">
                            <div class="d-flex flex-column">
                                <span>{{ item.name }}</span>
                            </div>
                        </v-tab>
                    </template>
                </v-tabs>

            </div>
        </div>

        <div style="border: gainsboro solid 1px;" class="mt-3 pa-3 ">
            <div class="d-flex align-center justify-space-between">
                <span class="font-weight-black">
                    Property Type
                </span>
                <span>
                    House
                </span>
                <span class="font-weight-black">
                    Transaction Type
                </span>
                <span>
                    Rent
                </span>
                <span class="font-weight-black">
                    Price
                </span>
                <span>
                    100k/month
                </span>
                <span class="font-weight-black">
                    Primary Agent
                </span>
                <span>
                    Yes
                </span>
                <span></span><span></span><span></span>
            </div>

            <div v-if="activeTab === tabType.PROPERTY_DOCS">

                <div class="mt-5 font-weight-black">
                    Property Documents
                </div>

                <div>
                    <v-data-table style="flex: 1 0 auto;  overflow-y: auto" :headers="propertyDocsTableHeaders"
                        :loading="loading" :items="items" :fixed-header="true" item-value="adGroupID"
                        :items-per-page="itemsPerPage" class="elevation-1 custom-table" @click:row="selectedRow"
                        hide-default-footer>
                        <template v-slot:[`item.docLink`]="props">
                            <div v-for="(item, index) in props.item.docLink" :key="index">
                                <a :href="props.item.docLink">{{ item }}</a>
                            </div>
                        </template>
                        <template v-slot:[`item.upload`]="props">
                            <v-btn @click="uploadDocument(props)">Upload</v-btn>
                        </template>
                        <template v-slot:[`item.accepted`]="props">
                            <v-checkbox :hide-details="true" v-model="props.item.accepted"></v-checkbox>
                        </template>
                        <template v-slot:[`item.recieved`]="props">
                            <v-checkbox :hide-details="true" v-model="props.item.recieved"></v-checkbox>
                        </template>

                    </v-data-table>
                </div>

            </div>
            <div v-if="activeTab === tabType.PROPERTY_INFO">

            </div>
            <div v-if="activeTab === tabType.COMMUNICATION_TRAIL" class="mt-3">

                <div style="display: grid; grid-template-columns: 0.5fr 1fr; gap: 2px;">
                    <div class="pa-3" style="border: gainsboro solid 1px;">
                        <div class="d-flex align-center justify-space-between">
                            <div>
                                <v-icon>mdi-text-box-outline</v-icon>
                                <span>Communication Trail</span>
                            </div>
                            <div><v-btn variant="flat"
                                    @click="addNewCommunicationTrailEntry"><v-icon>mdi-plus</v-icon></v-btn>
                            </div>
                        </div>
                        <div v-for="(item, index) in communicationTrailData" :key="index">
                            <div @click="selectedCommunicationTrailEntry = item; newCommunicationTrailEntry = null;">
                                <div class="pa-3">
                                    <span>{{ item.date }}</span> ->
                                    <span>{{ item.message }}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="pa-3" style="border: gainsboro solid 1px;">
                        <div v-if="selectedCommunicationTrailEntry != null && newCommunicationTrailEntry == null">

                            <span class="font-weight-black">
                                Preview
                            </span>

                            <div>
                                <span>{{ selectedCommunicationTrailEntry.date }}</span> ->
                                <span>{{ selectedCommunicationTrailEntry.message }}</span>
                            </div>

                            <div class="d-flex align-center">
                                    <div>
                                        <v-icon class="mr-1" size="25">mdi-headphones</v-icon>
                                    </div>
                                    <v-icon class="mr-1" size="25">mdi-image-multiple-outline</v-icon>
                                    <div class="pa-3 mr-1" style="border: gainsboro solid 1px;">
                                        Attachment will be uploaded here. Upload status can be seen in this area.
                                    </div>
                                </div>

                        </div>

                        <div v-else-if="selectedCommunicationTrailEntry == null && newCommunicationTrailEntry != null">

                            <div class="font-weight-black">New Entry</div>

                            <div class="d-flex align-center justify-center">
                                <v-btn @click="newEntryUserType = CommunicationTrailStateEnums.SELLER">Seller</v-btn>
                                <v-btn @click="newEntryUserType = CommunicationTrailStateEnums.BUYER">Buyer</v-btn>
                                <v-btn @click="newEntryUserType = 'State Change'">State Change</v-btn>
                            </div>

                            <div v-if="newEntryUserType != 'State Change'">
                                <div><span class="font-weight-black">Action Keywords</span>(Select Key words)</div>
                                <div class="d-flex align-center pa-2" style="border: gainsboro solid 1px;">
                                    <v-btn>{{ CommunicationTrailStateEnums.CLOSE }}</v-btn>
                                    <v-btn>{{ CommunicationTrailStateEnums.VISIT }}</v-btn>
                                    <v-btn>{{ CommunicationTrailStateEnums.OFFER_DECLINE }}</v-btn>
                                    <v-btn>{{ CommunicationTrailStateEnums.PROMO }}</v-btn>
                                </div>
                                <div>
                                    {{ Date() }} {{ newEntryUserType }} John
                                </div>
                                <div>
                                    <v-textarea variant="outlined"></v-textarea>
                                </div>

                                <div class="d-flex align-center">
                                    <div>
                                        <v-icon class="mr-1" size="25">mdi-headphones</v-icon>
                                    </div>
                                    <v-icon class="mr-1" size="25">mdi-image-multiple-outline</v-icon>
                                    <div class="pa-3 mr-1" style="border: gainsboro solid 1px;">
                                        Attachment will be uploaded here. Upload status can be seen in this area.
                                    </div>
                                </div>

                                <div class="d-flex align-center justify-end">
                                    <v-btn>Add</v-btn>
                                </div>
                            </div>

                            <div v-else>
                                <div>
                                    <span class="font-weight-black" >
                                        States
                                    </span>
                                    <span>
                                        Select one state update
                                    </span>
                                </div>
                            </div>


                        </div>
                        <div v-else>
                            <div>
                                Press <v-icon>mdi-plus</v-icon> to add new entry
                                or
                                Click an entry to view its full details
                                
                            </div>
                            <div>
                                Example of an Entry : <div  style="border: gainsboro solid 1px;" class="pa-2">
                                    <div class="d-flex align-center justify-space-between">
                                        <div>
                                            <span>2021-09-01</span> ->
                                            <span>{{ CommunicationTrailStateEnums.PROMO }} - 1</span>
                                        </div>
                                        </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>


    </v-card>
</template>

<script>

import { CommunicationTrailStateEnums } from '@/commons/enums';

export default {
    data() {
        return {
            CommunicationTrailStateEnums,
            activeTab: 'COMMUNICATION_TRAIL',
            tabType: {
                PROPERTY_DOCS: 'PROPERTY_DOCS',
                PROPERTY_INFO: 'PROPERTY_INFO',
                COMMUNICATION_TRAIL: 'COMMUNICATION_TRAIL'
            },
            tabs: [
                {
                    name: 'Property Docs',
                    value: 'PROPERTY_DOCS'
                },
                {
                    name: 'Property Info',
                    value: 'PROPERTY_INFO'
                },
                {
                    name: 'Communication Trail',
                    value: 'COMMUNICATION_TRAIL'
                }
            ],

            itemsPerPage: 10,

            loading: false,
            items: [],
            propertyDocsTableHeaders: [
                {
                    title: "Doc Name",
                    key: "docName"
                },
                {
                    title: "Recieved",
                    key: "recieved"
                },
                {
                    title: "Accepted",
                    key: "accepted"
                },
                {
                    title: "Remarks",
                    key: "remarks"
                },
                {
                    title: "Document Link",
                    key: "docLink"
                },
                {
                    title: "Upload",
                    key: "upload"
                },
                {
                    title: "Description",
                    key: "description"
                }
            ],

            communicationTrailData: [
                {
                    date: '2021-09-01',
                    message: `${CommunicationTrailStateEnums.PROMO} - 1`,
                },
                {
                    date: '2021-09-01',
                    message: `${CommunicationTrailStateEnums.SELLER} - 1`,
                },
                {
                    date: '2021-09-01',
                    message: `${CommunicationTrailStateEnums.OFFER_ACCEPT} - 1`,
                },
            ],

            selectedCommunicationTrailEntry: null,
            newCommunicationTrailEntry: null,
            newEntryUserType: null,

        }
    },

    created() {
        this.getDocumentItems();
    },

    methods: {
        changeTab(type) {
            console.log('type', type);
            this.activeTab = type;
        },
        selectedRow() {
            console.log('selectedRow');
        },
        uploadDocument(documentType) {
            console.log('uploadDocument', documentType);
        },
        getDocumentItems() {
            this.loading = true;
            setTimeout(() => {
                this.items = [
                    {
                        docName: 'Doc 1',
                        recieved: true,
                        accepted: true,
                        remarks: 'Remarks',
                        docLink: [
                            'Link 1',
                            'Link 2'
                        ],
                        upload: 'Upload',
                        description: 'Description'
                    },
                    {
                        docName: 'Doc 2',
                        recieved: true,
                        accepted: false,
                        remarks: 'Remarks',
                        docLink: ['Link'],
                        upload: 'Upload',
                        description: 'Description'
                    },
                    {
                        docName: 'Doc 3',
                        recieved: false,
                        accepted: false,
                        remarks: 'Remarks',
                        docLink: ['Link'],
                        upload: 'Upload',
                        description: 'Description'
                    },
                ];

                this.loading = false;
            }, 1000);

        },
        addNewCommunicationTrailEntry() {
            this.selectedCommunicationTrailEntry = null;
            this.newCommunicationTrailEntry = {
                date: new Date(),
                message: `${CommunicationTrailStateEnums.PROMO} - 1`,
            }
        }
    }
}
</script>

<style scoped>
.selectedTab {
    background-color: white !important;
    /* border: 1px solid #0b2f74 !important; */
    border-radius: 10px !important;
    color: black;
}
</style>