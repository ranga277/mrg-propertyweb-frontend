<template>
    <div class="content-wrap">
        <v-row class="rowContainerWrapper" style="flex: 0">
            <v-col cols="12" class="colContainerWrapper pb-0">

                <v-card style="height: 95vh; overflow-y: scroll;" class="px-3 py-3">
                    <v-container>
                        <v-row>
                            Documents Page
                        </v-row>

                        <v-row class="pt-3">
                            <v-autocomplete label="Select Type" :items="commonTypesList" v-model="selectedType"
                                item-title="text" autocomplete variant="outlined" hide-details
                                density="compact"></v-autocomplete>
                        </v-row>
                        <v-row class="pt-3">
                            <v-autocomplete label="Select Agreement Document" :items="commonNamesList" :disabled="!selectedType"
                                v-model="selectedCommonName" item-title="text" autocomplete variant="outlined"
                                hide-details density="compact"></v-autocomplete>
                        </v-row>

                        <v-row class="pt-3">
                            <v-btn :disabled="!selectedType && !selectedCommonName" variant="outlined" color="primary" @click="saveDocument()">Save</v-btn>
                            <v-spacer></v-spacer>
                            <v-btn variant="outlined" color="primary" @click="createNewDocumentDialog = true">Create
                                New</v-btn>
                        </v-row>

                        <v-row class="pt-3">
                            <v-col>
                                <quill-editor v-model:content="editor" ref="qeditor" :content-type="'html'"
                                    theme="snow" />
                            </v-col>
                        </v-row>


                    </v-container>
                </v-card>
            </v-col>
        </v-row>
    </div>

    <v-dialog v-model="createNewDocumentDialog" scrollable persistent :overlay="false">
        <v-card>
            <v-card-title>
                Create New Document
            </v-card-title>
            <v-card-text>
                <v-row>
                    <v-col cols="12">
                        <v-text-field label="Document Name" v-model="newDocumentName" variant="outlined" hide-details
                            density="compact"></v-text-field>
                    </v-col>
                </v-row>
                <v-row>
                    <v-col cols="12">
                        <quill-editor v-model:content="newDocumentContent" ref="qeditor" :content-type="'html'"
                            theme="snow" />
                    </v-col>
                </v-row>
            </v-card-text>
            <v-card-actions>
                <v-btn @click="createNewDocumentDialog = false" color="primary">Cancel</v-btn>
                <v-btn @click="createNewDocumentDialog = false" color="primary">Save</v-btn>
            </v-card-actions>
        </v-card>
    </v-dialog>

</template>

<script>
import { CommonEnums } from "@/commons/enums";
import { QuillEditor } from '@vueup/vue-quill'
import '@vueup/vue-quill/dist/vue-quill.snow.css';
import Service from "@/services/api.service";

export default {
    components: {
        QuillEditor
    },
    data() {
        return {
            editor: null,

            commonTypesList: [],
            selectedType: null,

            commonNamesList: [],
            selectedCommonName: null,

            createNewDocumentDialog: false,
            newDocumentContent: null,

        }
    },

    mounted() {
        const commonKeys = Object.keys(CommonEnums);

        const documentsObjectList = [];

        for (let i = 0; i < commonKeys.length; i++) {
            let text = commonKeys[i];
            text = text.split('_').join(' ');
            text = text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();

            documentsObjectList.push({
                text: text,
                value: CommonEnums[commonKeys[i]]
            });
        }

        this.commonTypesList = documentsObjectList;

        // this.getCommons(CommonEnums.AGREEMENT_CLAUSE)
    },

    watch: {

        selectedType: function (val) {
            console.log(val);
            if (val) {
                this.editor = null;
                this.getCommons(val);
                this.selectedCommonName = null;
            }
        },

        selectedCommonName: function (val) {
            if (val) {
                console.log(val);
                // this.getCommons(val.name);
                if(this.selectedType === CommonEnums.AGREEMENT_TEMPLATE){
                    this.editor = `${val.body}`;
                } else {
                    this.editor = `${val.value.content}`;
                }
            }
        }
    },

    methods: {

        convertList(data,type) {
            const commonKeys = data;

            const documentsObjectList = [];

            for (let i = 0; i < commonKeys.length; i++) {
                let text = commonKeys[i].name;
                text = text.split('_').join(' ');
                text = text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();

                if(type === CommonEnums.AGREEMENT_TEMPLATE){
                    documentsObjectList.push({
                        text: text,
                        value: commonKeys[i],
                        data: commonKeys[i].body
                    });
                } else {
                    documentsObjectList.push({
                        text: text,
                        value: commonKeys[i],
                        data: commonKeys[i].value
                    });
                }

            }
            
            return documentsObjectList;
        },

        getCommons(type) {
            const options = {
                data: {
                    type: type,
                }
            }
            Service.getCommonWithGated(
                options,
                (res) => {
                    if (res.data.length > 0) {

                        this.commonNamesList = this.convertList(res.data, type);
                    }

                },
                (error) => {
                    console.log(error);
                }
            )
        },

        deleteCommon(type, name, next) {
            const options = {
                data: {
                    type: type,
                    name: name
                }
            }
            Service.deleteCommon(
                options,
                (res) => {
                    console.log(res);
                    if (next) {
                        next();
                    }
                },
                (error) => {
                    console.log(error);
                }
            )
        },

        createCommon(type, name, next) {
            const options = {
                data: {
                    type: type,
                    name: name,
                    value: {
                        content: this.editor,
                        contentText:  this.$refs.qeditor.getText()
                    }
                }
            }

            Service.createCommonWithGated(
                options,
                (res) => {
                    console.log(res);
                    if (next) {
                        next();
                    }
                },
                (error) => {
                    console.log(error);
                }
            )
        },

        updateCommon(type,name,data){
            const options = {
                data: {
                    type: type,
                    name: name,
                    value: data
                }
            }

            Service.updateCommon(
                options,
                (res) => {
                    console.log(res);
                },
                (error) => {
                    console.log(error);
                }
            )
        },

        saveDocument() {

            // this.updateCommon(this.selectedType, this.selectedCommonName.name, {
            //     content: this.editor,
            //     contentText:  this.$refs.qeditor.getText()
            // });

            this.deleteCommon(this.selectedType, this.selectedCommonName.name, () => {
                this.createCommon(this.selectedType, this.selectedCommonName.name, () => {
                    this.getCommons(this.selectedType);
                });
            })

        }

    }
}

</script>

<style></style>