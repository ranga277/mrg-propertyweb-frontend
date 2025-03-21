<template>
    <v-dialog v-model="show" max-width="55vw" persistent min-height="80vh" min-width="55vw">
        <v-card height="80vh">
            <v-card-title class="pt-5 pl-5 pr-5 pb-3">
                <v-row>
                    <div>
                        Leese Agreement
                    </div>
                    <v-spacer></v-spacer>
                    <v-btn variant="flat" density="compact" icon="mdi-close" @click="close()">
                        <v-icon>mdi-close</v-icon>
                    </v-btn>
                </v-row>

                <v-row>
                    <div class="text-caption"
                        style="font-size: 16px; display: flex; align-items: center; flex-wrap: wrap; text-wrap: auto;">
                        This agreement consist of three sections. Each section contains a set of clauses. They can
                        be customized to generate the final agreement. Please change/customise all the sections to
                        generate the final lease agreement
                    </div>
                </v-row>
            </v-card-title>
            <v-card-text class="pa-3">
                <v-container>
                    <v-col>
                        <v-row v-if="sectionFirstClauses.length > 0" class="pt-4">
                            <v-col>
                                <v-row>
                                    <h3>{{ sectionFirstClauses[0].value.sectionTitle }}</h3>
                                </v-row>
                                <v-row v-for="(clause, index) in sectionFirstClauses" :key="index">
                                    <v-col md="1" class="mr-0 pr-0">
                                        <v-row class="d-flex align-center justify-center mr-0 pr-0">
                                            <v-checkbox v-model="sectionFirstSelectedClause" :value="clause"
                                                hide-details density="compact"></v-checkbox>
                                        </v-row>
                                        <v-row class="d-flex align-center justify-center mr-0 pr-0" v-if="sectionFirstSelectedClause.length > 0 && sectionFirstSelectedClause.find(c => c.value.id === clause.value.id)">
                                            <v-btn v-if="checkUserPermissions([UserRoleEnums.SUPER_ADMIN])" 
                                            icon flat density="compact" small @click="selectCommon(clause, 'edit')">
                                                <v-icon>mdi-pencil</v-icon>
                                            </v-btn>
                                            <!-- <v-btn icon flat density="compact" small
                                                @click="selectCommon(clause, 'delete')">
                                                <v-icon>mdi-delete</v-icon>
                                            </v-btn> -->
                                        </v-row>
                                    </v-col>
                                    <v-col class="ml-0 pl-0">
                                        <div style="text-align: justify;" >
                                            {{ clause.value.contentText }}
                                        </div>
                                    </v-col>

                                </v-row>

                            </v-col>
                        </v-row>
                        <v-row v-if="sectionSecondClauses.length > 0" class="pt-4">
                            <v-col>
                                <v-row>
                                    <h3>{{ sectionSecondClauses[0].value.sectionTitle }}</h3>
                                </v-row>
                                <v-row v-for="(clause, index) in sectionSecondClauses" :key="index">
                                    <v-col md="1">
                                        <v-row class="d-flex align-center justify-center mr-0 pr-0">
                                            <v-checkbox v-model="sectionSecondSelectedClause" :value="clause"
                                                hide-details density="compact"></v-checkbox>
                                        </v-row>
                                        <v-row class="d-flex align-center justify-center mr-0 pr-0"
                                            v-if="sectionSecondSelectedClause.length > 0 && sectionSecondSelectedClause.find(c => c.name === clause.name) !== undefined">
                                            <v-btn v-if="checkUserPermissions([UserRoleEnums.SUPER_ADMIN])"
                                            icon flat density="compact" small
                                                @click="selectCommon(clause, 'edit')">
                                                <v-icon>mdi-pencil</v-icon>
                                            </v-btn>
                                            <!-- <v-btn icon flat density="compact" small
                                                @click="selectCommon(clause, 'delete')">
                                                <v-icon>mdi-delete</v-icon>
                                            </v-btn> -->
                                        </v-row>
                                    </v-col>
                                    <v-col class="ml-0 pl-0">
                                        <div style="text-align: justify;" >
                                            {{ clause.value.contentText }}
                                        </div>
                                    </v-col>

                                </v-row>
                            </v-col>
                        </v-row>
                        <v-row v-if="sectionThirdClauses.length > 0" class="pt-4">
                            <v-col>
                                <v-row>
                                    <h3>{{ sectionThirdClauses[0].value.sectionTitle }}</h3>
                                </v-row>
                                <v-row v-for="(clause, index) in sectionThirdClauses" :key="index">
                                    <v-col md="1">
                                        <v-row class="d-flex align-center justify-center mr-0 pr-0">
                                            <v-checkbox v-model="sectionThirdSelectedClause" :value="clause"
                                                hide-details density="compact"></v-checkbox>
                                        </v-row>
                                        <v-row class="d-flex align-center justify-center mr-0 pr-0"
                                            v-if="sectionThirdSelectedClause.length > 0 && sectionThirdSelectedClause.find(c => c.name === clause.name) !== undefined">
                                            <v-btn v-if="checkUserPermissions([UserRoleEnums.SUPER_ADMIN])"
                                            icon flat density="compact" small
                                                @click="selectCommon(clause, 'edit');">
                                                <v-icon>mdi-pencil</v-icon>
                                            </v-btn>
                                            <!-- <v-btn icon flat density="compact" small
                                                @click="selectCommon(clause, 'delete');">
                                                <v-icon>mdi-delete</v-icon>
                                            </v-btn> -->
                                        </v-row>
                                    </v-col>
                                    <v-col class="ml-0 pl-0">
                                        <div style="text-align: justify;" >
                                            {{ clause.value.contentText }}
                                        </div>
                                    </v-col> 
                                </v-row>
                            </v-col>
                        </v-row>
                    </v-col>
                </v-container>
            </v-card-text>
            <v-card-actions>
                <v-row class="d-flex align-center justify-center">
                    <v-btn variant="outlined" class="mr-2">
                        Add Clause
                    </v-btn>
                    <v-btn variant="outlined" @click="openAgreementClauseEditor()">Create Agreement Template </v-btn>
                </v-row>
            </v-card-actions>
        </v-card>

        <RichTextEditorPopup v-model="showRichTextEditorPopup" :items="clauses" @save="saveAgreementClause" />


        <v-dialog v-model="removeCommonDialog" max-width="50vw">
            <v-card>
                <v-card-title>
                    <span class="headline">Delete Common</span>
                </v-card-title>
                <v-card-text>
                    <div style="color: red;">
                        Are you sure you want to delete this common?

                    </div>
                    <div>
                        {{ selectedCommon.value.contentText }}
                    </div>
                </v-card-text>
                <v-card-actions>
                    <v-spacer></v-spacer>
                    <v-btn color="blue darken-1" text @click="removeCommonDialog = false">Cancel</v-btn>
                    <v-btn color="blue darken-1" text
                        @click="deleteCommon(selectedCommon.name, selectedCommon.value.sectionId, null)">OK</v-btn>
                </v-card-actions>
            </v-card>

        </v-dialog>

        <v-dialog v-model="editCommonDialog" max-width="50vw">

            <v-card>
                <v-card-title>
                    <span class="headline">Edit Common</span>
                </v-card-title>
                <v-card-text>
                    <!-- <div style="font-weight: bold; font-size: 16px; padding-bottom: 10px;">
                        Section : {{ selectedCommon.value.sectionTitle }}
                    </div> -->
                    <v-textarea v-model="selectedCommon.value.contentText" variant="outlined" density="compact"
                        hide-details rows="5"></v-textarea>
                </v-card-text>
                <v-card-actions>
                    <v-spacer></v-spacer>
                    <v-btn color="blue darken-1" text @click="editCommonDialog = false">Cancel</v-btn>
                    <v-btn color="blue darken-1" text @click="editCommonProcess(selectedCommon)">OK</v-btn>
                </v-card-actions>
            </v-card>

        </v-dialog>


    </v-dialog>

</template>

<script>

import RichTextEditorPopup from "../popups/RichTextEditorPopup.vue";
import { WorkFlowEnums } from "@/commons/enums";
import Service from "@/services/api.service";
import { CommonEnums,UserRoleEnums } from "@/commons/enums";
import { mapActions, mapGetters } from "vuex";
import CommonFunctions from "@/commons/CommonFunctions";


export default {

    components: {
        RichTextEditorPopup,
    },

    data() {
        return {
            UserRoleEnums,

            sectionFirstSelectedClause: [],
            sectionSecondSelectedClause: [],
            sectionThirdSelectedClause: [],

            sectionFirstClauses: [],
            sectionSecondClauses: [],
            sectionThirdClauses: [],

            showRichTextEditorPopup: false,
            clauses: [],

            removeCommonDialog: false,
            editCommonDialog: false,
            selectedCommon: null,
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
    },

    watch: {
        show: {
            handler: function (val) {
                if (val) {
                    this.loadData();
                }
            },
            deep: true,
        },

    },

    computed: {
        ...mapGetters(["getUser", "getUserDetails"]),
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
        this.loadData();
    },

    methods: {

        ...mapActions(["setProcessing"]),

        close() {
            this.sectionFirstSelectedClause = [];
            this.sectionSecondSelectedClause = [];
            this.sectionThirdSelectedClause = [];
            this.clauses = [];
            this.$emit("closed");
            this.show = false;
        },

        openAgreementClauseEditor() {

            this.clauses = [];

            if (this.sectionFirstSelectedClause.length > 0) {
                this.clauses = [
                    ...this.clauses, {
                        title: this.sectionFirstSelectedClause[0].value.sectionTitle,
                        clauses: [
                            `<p></p><ol type='a'>`,
                            ...this.sectionFirstSelectedClause.map(clause => clause.value.contentTags),
                            `</ol>`,
                            `<br />`

                        ]
                    }
                ];
            }
            if (this.sectionSecondSelectedClause.length > 0) {

                this.clauses = [
                    ...this.clauses, {
                        title: this.sectionSecondSelectedClause[0].value.sectionTitle,
                        clauses: [
                            `<p></p><ol type='a'>`,
                            ...this.sectionSecondSelectedClause.map(clause => clause.value.contentTags),
                            `</ol>`,
                            `<br />`
                        ]
                    }
                ];
            }
            if (this.sectionThirdSelectedClause.length > 0) {
                this.clauses = [
                    ...this.clauses, {
                        title: this.sectionThirdSelectedClause[0].value.sectionTitle,
                        clauses: [
                            `<p></p><ol type='a'>`,
                            ...this.sectionThirdSelectedClause.map(clause => clause.value.contentTags),
                            '</ol>',
                            `<br />`
                        ]
                    }
                ];
            }

            console.log(this.clauses);

            this.showRichTextEditorPopup = true;
        },

        saveAgreementClause(editor, text) {
            console.log(editor);
            console.log(text);

            this.saveAgreement(editor, text);
        },

        loadData() {

            this.getCommon();
        },


        getCommon() {
            this.setProcessing(true);
            const options = {
                data: {
                    type: CommonEnums.AGREEMENT_CLAUSE,
                },
            };
            Service.getCommonWithGated(
                options,
                (res) => {
                    // console.log("Common AGREEMENT_CLAUSE", res.data);

                    if (res.data && res.data.length > 0) {
                        this.sectionFirstClauses = res.data.filter(clause => clause.value.sectionId === 1);
                        this.sectionSecondClauses = res.data.filter(clause => clause.value.sectionId === 2);
                        this.sectionThirdClauses = res.data.filter(clause => clause.value.sectionId === 3);
                    }

                    this.setProcessing(false);
                },
                (err) => {
                    console.log(err);
                    this.setProcessing(false);
                }
            );
        },

        deleteCommon(name, sectionId, next) {
            this.setProcessing(true);
            const options = {
                data: {
                    name: name,
                    type: CommonEnums.AGREEMENT_CLAUSE,
                },
            };
            Service.deleteCommon(
                options,
                (res) => {
                    res;
                    this.setProcessing(false);

                    if (next) {
                        next();
                    } else {
                        this.getCommon();
                        this.removeCommonFromSelected(sectionId, name);
                        this.removeCommonDialog = false;
                    }
                },
                (err) => {
                    console.log(err);
                    this.setProcessing(false);
                }
            );
        },

        editCommonProcess(data) {
            this.setProcessing(true);
            this.deleteCommon(data.name, data.value.sectionId, () => {

                const createData = {
                    name: data.name,
                    type: CommonEnums.AGREEMENT_CLAUSE,
                    value: {
                        sectionId: data.value.sectionId,
                        clauseId: data.value.clauseId,
                        sectionTitle: data.value.sectionTitle,
                        contentText: data.value.contentText,
                        contentTags: `<li>${data.value.contentText}</li>`,
                    }
                }
                console.log("Before", this.sectionFirstSelectedClause, this.sectionSecondSelectedClause, this.sectionThirdSelectedClause);
                this.removeCommonFromSelected(data.value.sectionId, data.name);
                console.log("After", this.sectionFirstSelectedClause, this.sectionSecondSelectedClause, this.sectionThirdSelectedClause);
                this.createCommon(createData);
                this.editCommonDialog = false;

            });
        },

        createCommon(data) {
            const options = {
                data: data,
            }

            Service.createCommonWithGated(
                options,
                (res) => {
                    console.log("createCommon", res.data);
                    this.setProcessing(false);
                    this.getCommon();
                },
                (err) => {
                    console.log(err);
                    this.setProcessing(false);
                }
            )
        },

        selectCommon(data, action) {
            this.selectedCommon = JSON.parse(JSON.stringify(data));
            if (action === 'edit') {
                this.editCommonDialog = true;
            } else if (action === 'delete') {
                this.removeCommonDialog = true;
            }
        },

        removeCommonFromSelected(sectionId, name) {
            let index = 0;
            if (sectionId === 1) {
                index = this.sectionFirstSelectedClause.findIndex(c => c.name === name);
                if (index !== -1) {
                    // this.sectionFirstSelectedClause[index] = createData;
                    this.sectionFirstSelectedClause.splice(index, 1);
                }
            } else if (sectionId === 2) {
                index = this.sectionSecondSelectedClause.findIndex(c => c.name === name);
                if (index !== -1) {
                    // this.sectionSecondSelectedClause[index] = createData;
                    this.sectionSecondSelectedClause.splice(index, 1);
                }
            } else if (sectionId === 3) {
                index = this.sectionThirdSelectedClause.findIndex(c => c.name === name);
                if (index !== -1) {
                    // this.sectionThirdSelectedClause[index] = createData;
                    this.sectionThirdSelectedClause.splice(index, 1);
                }
            }
        },

        saveAgreement(agreementWithTags, agreementText) {
            this.setProcessing(true);
            if (this.selectedProperty && this.selectedBuyer) {
                const options = {
                    data: {
                        pid: this.selectedProperty.pid,
                        buyerId: this.selectedBuyer.buyerId,
                        sellerId: this.selectedProperty.sellerId,
                        name: WorkFlowEnums.LEGAL_AGREEMENT,
                        data: {
                            agreementWithTags: agreementWithTags,
                            agreementText: agreementText
                        }
                    }
                };
                Service.saveBuyerAppointmentDetails(
                    options,
                    (res) => {
                        this.setProcessing(false);
                        this.close();
                        console.log("saveInventory", res.data);
                    },
                    (err) => {
                        this.setProcessing(false);
                        console.log(err);
                    }
                )
            }
        },

        checkUserPermissions(permission) {
            return CommonFunctions.checkUserPermissions(this.getUser, permission);
        },

    }
}

</script>

<style scoped>
/* .ql-editor ol > li::before {
    list-style: none;
    content: counter(list-0, lower-alpha) '. ';
} */

/* .ql-editor ol > li, .ql-editor ul > li{
    list-style: lower-alpha;
} */
</style>