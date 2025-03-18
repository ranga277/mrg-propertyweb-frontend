<template>
    <v-dialog v-model="show" max-width="60vw" persistent min-height="50vh">
        <v-card height="80vh" class="pa-3">

            <v-card-title primary-title>
                <v-row>
                    <span>
                        Rich Text Editor
                    </span>
                    <v-spacer></v-spacer>
                    <v-btn variant="flat" density="compact" icon="mdi-close" @click="show = false;">
                        <v-icon>mdi-close</v-icon>
                    </v-btn>
                </v-row>
            </v-card-title>

            <v-card-text>
                <v-container class="pa-0 ma-0">
                    <v-row>
                        <v-col>
                            <p>Content: {{ editor }}</p>
                        </v-col>
                    </v-row>
                    <v-row>
                        <v-col>
                            <quill-editor v-model:content="editor" ref="qeditor" content-type="html"
                                :options="{ placeholder: 'Enter text here' }" @editorChange="onEditorChange"
                                theme="snow"></quill-editor>
                        </v-col>
                    </v-row>
                </v-container>
            </v-card-text>

            <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn color="primary" @click="show = false;">Close</v-btn>
            </v-card-actions>

        </v-card>
    </v-dialog>
</template>

<script>
import { QuillEditor } from '@vueup/vue-quill'
import '@vueup/vue-quill/dist/vue-quill.snow.css';


export default {
    components: {
        QuillEditor
    },
    data() {
        return {
            editor: null,
        }
    },

    props: {
        value: {
            type: Boolean,
            default: false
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

    },

    beforeUnmount() {

    },

    methods: {
        onEditorChange(delta, oldContent, sources) {
            console.log("Editor changed | oldContent : " + JSON.stringify(oldContent))
            console.log("Editor changed | sources : " + JSON.stringify(sources))
            console.log("Editor changed | EVENT : " + JSON.stringify(delta))
            console.log("Editor changed | VAR : " + JSON.stringify(this.editor))
            console.log(this.$refs.qeditor.getContents())
        }
    }
}

</script>
<style scoped></style>
