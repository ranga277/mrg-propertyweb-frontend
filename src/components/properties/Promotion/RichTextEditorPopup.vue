<template>
    <v-dialog v-model="show" max-width="47vw" persistent min-height="80vh" min-width="47vw">
        <v-card height="80vh" class="pa-3">

            <v-card-title primary-title>
                <v-row>
                    <span>
                        Rich Text Editor
                    </span>
                    <v-spacer></v-spacer>
                    <v-btn variant="flat" density="compact" icon="mdi-close" @click="close()">
                        <v-icon>mdi-close</v-icon>
                    </v-btn>
                </v-row>
            </v-card-title>

            <v-card-text>
                <v-container class="pa-0 ma-0">
                    <!-- <v-row>
                        <v-col>
                            <p>Content: {{ editor }}</p>
                        </v-col>
                    </v-row> -->

                    <v-row v-if="!readOnlyEditor">
                        <v-btn @click="saveEditor()">Save</v-btn>
                    </v-row>
                    <v-row>
                        <v-col>
                            <!-- <quill-editor v-model:content="editor" ref="qeditor" :content-type="editorType"
                                :read-only="readOnlyEditor"
                                :options="options" @editorChange="onEditorChange" theme="snow">
                            </quill-editor> -->
                            <TipTap v-model="editorHtml" :readOnlyEditor="readOnlyEditor" @update:text="editorText = $event" />
                        </v-col>
                    </v-row>
                </v-container>
            </v-card-text>

            <!-- <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn color="primary" @click="show = false;">Close</v-btn>
            </v-card-actions> -->

        </v-card>
    </v-dialog>
</template>

<script>
// import { QuillEditor } from '@vueup/vue-quill'
import '@vueup/vue-quill/dist/vue-quill.snow.css';
import { RichTextEditorEnums } from '@/commons/enums';
import TipTap from "@/components/TipTap.vue";

export default {
    components: {
        // QuillEditor,
        TipTap
    },
    data() {
        return {
            editor: null,
            editorHtml: null,
            editorText: null,
            options: {
                debug: 'info',
                modules: {
                    toolbar: [
                        ['bold', 'italic', 'underline', 'strike'],        // toggled buttons
                        ['blockquote', 'code-block'],
                        ['link', 'image', 'video', 'formula'],

                        // [{ 'header': 1 }, { 'header': 2 }],               // custom button values
                        [{ 'list': 'ordered'}, { 'list': 'bullet' }, { 'list': 'check' }],
                        // [{ 'script': 'sub'}, { 'script': 'super' }],      // superscript/subscript
                        // [{ 'indent': '-1'}, { 'indent': '+1' }],          // outdent/indent
                        // [{ 'direction': 'rtl' }],                         // text direction

                        // [{ 'size': ['small', false, 'large', 'huge'] }],  // custom dropdown
                        [{ 'header': [1, 2, 3, 4, 5, 6, false] }],

                        [{ 'color': [] }, { 'background': [] }],          // dropdown with defaults from theme
                        [{ 'font': [] }],
                        [{ 'align': [] }],

                        ['clean'] 
                    ],
                },
                placeholder: '',
                theme: 'snow'
            },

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
        },

        documentType: {
            type: String,
            default: RichTextEditorEnums.CLAUSE_AGREEMENT
        },

        editorType: {
            type: String,
            default: 'html'
        },

        readOnlyEditor:{
            type: Boolean,
            default: false
        }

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

    setup() {},

    mounted() {
        this.loadData();
    },

    beforeUnmount() {

    },

    methods: {

        loadData() {
            if (this.items) {
                const propItems = JSON.parse(JSON.stringify(this.items));
                if (this.documentType === RichTextEditorEnums.CLAUSE_AGREEMENT) {
                    var clausesTemp = [];
                    for (let i = 0; i < propItems.length; i++) {
                        const clause = propItems[i];
                        clausesTemp.push(
                            `<h3>${clause.title}</h3>`,
                        );
                        var contentArray = clause.clauses
                        clausesTemp = [...clausesTemp, ...contentArray];

                    }
                    // console.log(clausesTemp);
                    this.editor = clausesTemp.join('');
                    this.editorHtml = clausesTemp.join('');
                } else if (this.documentType === RichTextEditorEnums.DOCUMENT_VIEW) {
                    // console.log(propItems);
                    this.editor = propItems.join('\n');
                    this.editorHtml = clausesTemp.join('');
                }
            }

        },

        onEditorChange({ delta, oldContent, sources }) {
            delta, oldContent, sources;
            // console.log(this.editor);
        },

        saveEditor() {
            // console.log(this.editor);
            // console.log(this.$refs.qeditor.getText());
            // this.$emit('save', this.editor, this.$refs.qeditor.getText());
            this.$emit('save', this.editorHtml, this.editorText);
            this.close();
        },

        close() {
            this.editor = null;
            this.editorHtml = null;
            this.editorText = null;
            this.show = false;
        }
    }
}

</script>
<style scoped>

.ql-editor ol > li, .ql-editor ul > li{
    padding-top: 10px;
}

.ql-editor ol li:before{
  content: counter(item, lower-alpha) ") " !important;;
  counter-increment: item !important;;
}

/* .ql-editor ol, .ql-editor ul{
    list-style-type: upper-alpha !important;
} */

</style>
