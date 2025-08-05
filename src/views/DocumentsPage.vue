<template>
  <div class="content-wrap">
    <v-row class="rowContainerWrapper" style="flex: 0">
      <v-col cols="12" class="colContainerWrapper pb-0">
        <v-card style="height: 95vh; overflow-y: scroll" class="px-3 py-3">
          <v-container>
            <v-row>
              <p
                class="main-txt-color-class"
                style="font-size: 23px; font-weight: bold"
              >
                Documents Page
              </p>
            </v-row>

            <v-row class="pt-3">
              <v-autocomplete
                label="Select Type"
                :items="commonTypesList"
                v-model="selectedType"
                item-title="text"
                autocomplete
                variant="outlined"
                hide-details
                clearable
                density="compact"
              ></v-autocomplete>
            </v-row>
            <v-row class="pt-3">
              <v-autocomplete
                label="Select Document"
                :items="commonNamesList"
                :disabled="!selectedType"
                v-model="selectedCommonName"
                item-title="text"
                autocomplete
                variant="outlined"
                clearable
                hide-details
                density="compact"
              ></v-autocomplete>
            </v-row>

            <v-row class="pt-3">
              <v-btn
                v-if="
                  checkUserPermissions([
                    UserRoleEnums.CEO,
                    UserRoleEnums.SUPER_ADMIN,
                  ])
                "
                :disabled="!selectedType && !selectedCommonName"
                variant="outlined"
                color="primary"
                @click="saveDocument()"
                >Save</v-btn
              >
              <v-spacer></v-spacer>
              <v-btn
                v-if="
                  checkUserPermissions([
                    UserRoleEnums.CEO,
                    UserRoleEnums.SUPER_ADMIN,
                  ])
                "
                variant="outlined"
                color="primary"
                @click="createNewDocumentDialog = true"
                :disabled="!selectedType"
              >
                Create New</v-btn
              >
            </v-row>
            <v-row class="pt-3">
              <v-col>
                <TipTap v-model="editorHtml" @update:text="editorText = $event" />
                <!-- <quill-editor
                  v-model:content="editor"
                  ref="qeditor"
                  :content-type="'html'"
                  :read-only="
                    !checkUserPermissions([
                      UserRoleEnums.CEO,
                      UserRoleEnums.SUPER_ADMIN,
                    ])
                  "
                  :options="options"
                  theme="snow"
                /> -->
              </v-col>
            </v-row>
          </v-container>
        </v-card>
      </v-col>
    </v-row>
  </div>

  <v-dialog
    v-model="createNewDocumentDialog"
    scrollable
    persistent
    :overlay="false"
    height="90vh"
    max-width="90vw"
  >
    <v-card height="90vh" max-width="90vw">
      <v-card-title> Create New Document </v-card-title>
      <v-card-text>
        <v-row>
          <v-col cols="12">
            <v-text-field
              label="Document Name"
              v-model="newDocumentName"
              variant="outlined"
              hide-details
              density="compact"
            ></v-text-field>
          </v-col>
        </v-row>
        <v-row>
          <v-col cols="12">
            <TipTap
              v-model="newDocumentContent"
              @update:text="newDocumentContentText = $event"
            />
            <!-- <quill-editor
              v-model:content="newDocumentContent"
              ref="qeditorCreate"
              :content-type="'html'"
              theme="snow"
              :options="options"
            /> -->
          </v-col>
        </v-row>
      </v-card-text>
      <v-card-actions>
        <v-btn @click="createNewDocumentDialog = false" color="primary"
          >Cancel</v-btn
        >
        <v-btn @click="createDocument()" color="primary">Save</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script>
import { CommonEnums, UserRoleEnums } from "@/commons/enums";
// import { QuillEditor } from "@vueup/vue-quill";
import "@vueup/vue-quill/dist/vue-quill.snow.css";
import Service from "@/services/api.service";
import { mapGetters } from "vuex";
import CommonFunctions from "@/commons/CommonFunctions";
import TipTap from "@/components/TipTap.vue";

export default {
  components: {
    // QuillEditor,
    TipTap,
  },
  data() {
    return {
      UserRoleEnums,

      editorHtml: null,
      editorText: null,

      commonTypesList: [],
      selectedType: null,

      commonNamesList: [],
      selectedCommonName: null,

      createNewDocumentDialog: false,
      newDocumentContent: null,
      newDocumentContentText: null,
      newDocumentName: null,
      options: {
        debug: "info",
        modules: {
          toolbar: [
            ["bold", "italic", "underline", "strike"], // Toggle buttons
            ["blockquote", "code-block"], // Block formats
            // ["link", "image", "video", "formula"], // Media
            ["link", "formula"],

            [{ header: 1 }, { header: 2 }], // Headers
            [{ list: "ordered" }, { list: "bullet" }],
            [{ script: "sub" }, { script: "super" }],
            [{ indent: "-1" }, { indent: "+1" }],

            [{ size: ["small", false, "large", "huge"] }],
            [{ header: [1, 2, 3, 4, 5, 6, false] }],

            // Text & background colors
            [
              {
                color: [
                  "#000000",
                  "#e60000",
                  "#ff9900",
                  "#ffff00",
                  "#008a00",
                  "#0066cc",
                  "#9933ff",
                  "#ffffff",
                  "#facccc",
                  "#ffebcc",
                  "#ffffcc",
                  "#cce8cc",
                  "#cce0f5",
                  "#ebd6ff",
                ],
              },
              {
                background: [
                  "#000000",
                  "#e60000",
                  "#ff9900",
                  "#ffff00",
                  "#008a00",
                  "#0066cc",
                  "#9933ff",
                  "#ffffff",
                  "#facccc",
                  "#ffebcc",
                  "#ffffcc",
                  "#cce8cc",
                  "#cce0f5",
                  "#ebd6ff",
                ],
              },
            ],

            // Font family
            [
              {
                font: ["sans-serif", "serif", "monospace"],
              },
            ],

            // Text alignment
            [
              {
                align: ["", "center", "right", "justify"],
              },
            ],

            ["clean"], // Remove formatting
          ],
        },
        placeholder: "",
        theme: "snow",
      },
    };
  },

  mounted() {
    // const commonKeys = Object.keys(CommonEnums);

    const commonKeys = [];

    if (
      this.checkUserPermissions([
        UserRoleEnums.CEO,
        UserRoleEnums.SUPER_ADMIN,
        UserRoleEnums.TC,
      ])
    ) {
      commonKeys.push(CommonEnums.AGREEMENT_CLAUSE);
      commonKeys.push(CommonEnums.RENTAL_CA_OUTSTATION);
      commonKeys.push(CommonEnums.RENTAL_CA_WITHIN_THE_AREA);
      commonKeys.push(CommonEnums.SELL_CA_WITHIN_THE_AREA);
      commonKeys.push(CommonEnums.SELL_CA_OUTSTATION);
      commonKeys.push(CommonEnums.INVENTORY_INFORMATION_DOC);
      commonKeys.push(CommonEnums.USER_GUIDE_DOC);
      commonKeys.push(CommonEnums.LEASE_AGREEMENT_APPOINTMENT_TEMPLATE);
      commonKeys.push(CommonEnums.POST_TRANSACTION_FOLLOW_UP_EMAIL_TEMPLATE);
      commonKeys.push(CommonEnums.OFFER_SHEET_EMAIL_BODY);
      commonKeys.push(CommonEnums.COMMISSION_AGREEMENT_PROTOCOL);
      commonKeys.push(
        CommonEnums.RESIDENTIAL_LEASE_AGREEMENT_CLAUSE_SECTION_ONE
      );
      commonKeys.push(
        CommonEnums.RESIDENTIAL_LEASE_AGREEMENT_CLAUSE_SECTION_TWO
      );
      commonKeys.push(
        CommonEnums.RESIDENTIAL_LEASE_AGREEMENT_CLAUSE_SECTION_THREE
      );
      commonKeys.push(
        CommonEnums.COMMERCIAL_LEASE_AGREEMENT_CLAUSE_SECTION_ONE
      );
      commonKeys.push(
        CommonEnums.COMMERCIAL_LEASE_AGREEMENT_CLAUSE_SECTION_TWO
      );
      commonKeys.push(
        CommonEnums.COMMERCIAL_LEASE_AGREEMENT_CLAUSE_SECTION_THREE
      );
      commonKeys.push(
        CommonEnums.SELL_POST_TRANSACTION_FOLLOW_UP_EMAIL_TEMPLATE
      );
      commonKeys.push(
        CommonEnums.SELL_COMMERCIAL_LEASE_AGREEMENT_CLAUSE_SECTION_ONE
      );
      commonKeys.push(
        CommonEnums.SELL_COMMERCIAL_LEASE_AGREEMENT_CLAUSE_SECTION_TWO
      );
      commonKeys.push(
        CommonEnums.SELL_COMMERCIAL_LEASE_AGREEMENT_CLAUSE_SECTION_THREE
      );
      commonKeys.push(
        CommonEnums.SELL_RESIDENTIAL_LEASE_AGREEMENT_CLAUSE_SECTION_ONE
      );
      commonKeys.push(
        CommonEnums.SELL_RESIDENTIAL_LEASE_AGREEMENT_CLAUSE_SECTION_TWO
      );
      commonKeys.push(
        CommonEnums.SELL_RESIDENTIAL_LEASE_AGREEMENT_CLAUSE_SECTION_THREE
      );
    } else if (
      this.checkUserPermissions([
        UserRoleEnums.FRANCHISEE,
        UserRoleEnums.DATA_ENTRY,
        UserRoleEnums.BDE,
      ])
    ) {
      commonKeys.push(CommonEnums.USER_GUIDE_DOC);
    }

    const documentsObjectList = [];

    for (let i = 0; i < commonKeys.length; i++) {
      let text = commonKeys[i];
      text = text.split("_").join(" ");
      text = text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();

      documentsObjectList.push({
        text: text,
        value: CommonEnums[commonKeys[i]],
      });
    }

    this.commonTypesList = documentsObjectList;

    // this.getCommons(CommonEnums.AGREEMENT_CLAUSE)
  },

  watch: {
    selectedType: function (val) {
      this.editorHtml = null;
      if (val) {
        this.getCommons(val);
        this.selectedCommonName = null;
      }
    },

    selectedCommonName: function (val) {
      if (val) {
        console.log(val);
        // this.getCommons(val.name);
        // if (this.selectedType === CommonEnums.RENTAL_CA_OUTSTATION || this.selectedType === CommonEnums.RENTAL_CA_WITHIN_THE_AREA) {
        //   this.editor = `${val.body}`;
        // } else {
        this.editorHtml = `${val.value.content}`;
        // }
      }
    },
  },

  computed: {
    ...mapGetters(["getUser", "getUserDetails"]),
  },

  methods: {
    checkUserPermissions(permission) {
      return CommonFunctions.checkUserPermissions(this.getUser, permission);
    },

    convertList(data, type) {
      const commonKeys = data;

      const documentsObjectList = [];

      for (let i = 0; i < commonKeys.length; i++) {
        let text = commonKeys[i].name;
        text = text.split("_").join(" ");
        text = text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();

        if (
          type === CommonEnums.RENTAL_CA_OUTSTATION ||
          type === CommonEnums.RENTAL_CA_WITHIN_THE_AREA
        ) {
          let name = commonKeys[i].name;
          name = name.split("_").join(" ");
          if (commonKeys[i].name == "COMBINED_EX_VS_NE") {
            name = "Combined EX Vs NE";
          } else if (commonKeys[i].name == "EXCLUSIVE") {
            name = "Exclusive";
          } else if (commonKeys[i].name == "NON_EXCLUSIVE") {
            name = "Non Exclusive";
          } else if (commonKeys[i].name == "PRIVATE_NE") {
            name = "Private NE";
          }
          // documentsObjectList.push({
          //   text: name,
          //   value: commonKeys[i],
          //   data: commonKeys[i].body,
          // });
          text = name;
        }
        // else {
        documentsObjectList.push({
          text: text,
          value: commonKeys[i],
          data: commonKeys[i].value,
        });
        // }
      }

      return documentsObjectList;
    },

    getCommons(type) {
      const options = {
        data: {
          type: type,
        },
      };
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
      );
    },

    deleteCommon(type, name, next) {
      const options = {
        data: {
          type: type,
          name: name,
        },
      };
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
      );
    },

    createCommon(type, name, value, next) {
      const options = {
        data: {
          type: type,
          name: name,
          value: value,
          // ...(this.selectedType === CommonEnums.RENTAL_CA_OUTSTATION || type === CommonEnums.RENTAL_CA_WITHIN_THE_AREA
          //   ? { body: value }
          //   : { value: value }),
        },
      };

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
      );
    },

    updateCommon(type, name, data) {
      const options = {
        data: {
          type: type,
          name: name,
          value: data,
          // ...(this.selectedType === CommonEnums.RENTAL_CA_OUTSTATION || type === CommonEnums.RENTAL_CA_WITHIN_THE_AREA
          //   ? { body: data }
          //   : { value: data }),
        },
      };

      Service.updateCommonWithGated(
        options,
        (res) => {
          console.log(res);
        },
        (error) => {
          console.log(error);
        }
      );
    },

    saveDocument() {
      // if (this.selectedType == CommonEnums.RENTAL_CA_OUTSTATION || this.selectedType == CommonEnums.RENTAL_CA_WITHIN_THE_AREA) {
      //   this.updateCommon(
      //     this.selectedType,
      //     this.selectedCommonName.name,
      //     this.newDocumentContent
      //   );
      // } else {
      this.updateCommon(this.selectedType, this.selectedCommonName.name, {
        content: this.editorHtml,
        contentText: this.editorText,
      });
      // }
    },

    createDocument() {
      this.createNewDocumentDialog = false;

      const commonName = this.newDocumentName
        .trim() // Remove leading/trailing spaces
        .split(/\s+/) // Split by any number of spaces
        .join("_")
        .toUpperCase();
      // if (this.selectedType == CommonEnums.RENTAL_CA_OUTSTATION || this.selectedType == CommonEnums.RENTAL_CA_WITHIN_THE_AREA) {
      //   this.createCommon(
      //     this.selectedType,
      //     commonName,
      //     this.newDocumentContent
      //   );
      // } else {
      this.createCommon(
        this.selectedType,
        commonName,
        {
          content: this.newDocumentContent,
          contentText: this.newDocumentContentText,
        },
        () => {
          this.newDocumentName = null;
          this.newDocumentContent = null;
          this.getCommons(this.selectedType);
        }
      );
      // }
    },
  },
};
</script>

<style></style>