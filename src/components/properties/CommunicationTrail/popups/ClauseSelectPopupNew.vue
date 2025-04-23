<template>
  <div>
    <v-dialog
      v-model="internalDialog"
      max-width="55vw"
      persistent
      min-height="80vh"
      min-width="55vw"
      @update:model-value="emitDialog"
    >
      <v-card>
        <!-- Title Row with Close Icon -->
        <v-card-title class="d-flex justify-space-between align-center">
          <span class="headline">Select and Edit Clauses</span>
          <v-icon class="cursor-pointer" @click="closeDialog">mdi-close</v-icon>
        </v-card-title>

        <!-- Scrollable Content -->
        <v-card-text style="max-height: 500px; overflow-y: auto">
          <p class="text-sm text-muted mb-4">
            Property: <strong>{{ selectedProperty?.propertyId }}</strong> |
            Buyer: <strong>{{ selectedBuyer?.displayText }}</strong>
          </p>

          <v-expansion-panels multiple>
            <v-expansion-panel
              v-for="(section, index) in sectionKeys"
              :key="section"
            >
              <v-expansion-panel-title>
                Section {{ index + 1 }}
              </v-expansion-panel-title>
              <v-expansion-panel-text>
                <v-container>
                  <v-row
                    dense
                    v-for="clause in sectionClauses[section]"
                    :key="`${section}:${clause.name}`"
                  >
                    <v-col cols="12">
                      <v-checkbox
                        v-model="sectionSelections[section]"
                        :label="getReadableCommonName(clause.name)"
                        :value="`${section}:${clause.name}`"
                        dense
                        hide-details
                      />
                      <v-textarea
                        v-if="
                          sectionSelections[section]?.includes(
                            `${section}:${clause.name}`
                          )
                        "
                        v-model="editedClauses[`${section}:${clause.name}`]"
                        auto-grow
                        rows="3"
                        outlined
                        dense
                      />
                      <v-textarea
                        v-else
                        :model-value="
                          editedClauses[`${section}:${clause.name}`] ||
                          clause.value.contentText
                        "
                        auto-grow
                        rows="3"
                        outlined
                        dense
                        readonly
                      />
                    </v-col>
                  </v-row>
                </v-container>
              </v-expansion-panel-text>
            </v-expansion-panel>
          </v-expansion-panels>
        </v-card-text>

        <!-- Actions (Sticky Footer) -->
        <v-divider />
        <v-card-actions>
          <v-spacer />
          <v-btn color="primary" @click="handleViewDocument"
            >View Document</v-btn
          >
          <v-btn color="success" @click="handleViewDocument('EDIT')"
            >Save Agreement</v-btn
          >
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Rich Text Preview -->
    <RichTextEditorPopup
      v-model="showRichTextEditorPopup"
      :documentType="RichTextEditorEnums.DOCUMENT_VIEW"
      :readOnlyEditor="true"
      :items="selectedItem"
    />
    <RichTextEditorPopup
      v-model="showRichTextEditorPopupEdit"
      :documentType="RichTextEditorEnums.DOCUMENT_VIEW"
      :items="selectedItem"
      @save="handleSaveAgreement"
    />
  </div>
</template>
  
  
  <script>
import RichTextEditorPopup from "../popups/RichTextEditorPopup.vue";
import {
  CommonEnums,
  RichTextEditorEnums,
  WorkFlowEnums,
} from "@/commons/enums";
import Service from "@/services/api.service";
import { mapActions } from "vuex";

export default {
  name: "ClauseSelectorDialog",
  components: { RichTextEditorPopup },
  props: {
    modelValue: Boolean,
    selectedBuyer: Object,
    selectedProperty: Object,
  },
  data() {
    return {
      RichTextEditorEnums,
      internalDialog: this.modelValue,
      sectionFirstClauses: [],
      sectionSecondClauses: [],
      sectionThirdClauses: [],
      sectionSelections: {
        First: [],
        Second: [],
        Third: [],
      },
      editedClauses: {},
      selectedItem: "",
      showRichTextEditorPopup: false,
      showRichTextEditorPopupEdit: false,
      sectionKeys: ["First", "Second", "Third"],
    };
  },
  computed: {
    sectionClauses() {
      return {
        First: this.sectionFirstClauses,
        Second: this.sectionSecondClauses,
        Third: this.sectionThirdClauses,
      };
    },
  },

  watch: {
    modelValue(val) {
      this.internalDialog = val;
      if (val) this.getAllSections();
    },
    internalDialog(val) {
      this.$emit("update:modelValue", val);
    },
    sectionSelections: {
      deep: true,
      handler(newVal) {
        for (const section in newVal) {
          const allClauses = this.sectionClauses[section] || [];
          allClauses.forEach((clause) => {
            const key = `${section}:${clause.name}`;
            if (!this.editedClauses[key]) {
              this.editedClauses[key] = clause.value.contentText;
            }
          });
        }
      },
    },
  },
  methods: {
    ...mapActions(["setProcessing"]),
    emitDialog(val) {
      this.internalDialog = val;
    },
    closeDialog() {
      this.internalDialog = false;
      this.$emit("closed");
    },
    fetchClauses(section, type) {
      console.log(`Fetching clauses for section: ${section}, type: ${type}`);
      const options = { data: { type } };
      Service.getCommonWithGated(
        options,
        (res) => {
          if (res.data?.length) {
            console.log(`Received clauses for ${section}:`, res.data);
            this[`section${section}Clauses`] = JSON.parse(
              JSON.stringify(res.data)
            );
            // Pre-fill editedClauses
            console.log(
              "CLAUSES--------------",
              this[`section${section}Clauses`]
            );
            res.data.forEach((clause) => {
              if (!this.editedClauses[`${section}:${clause.name}`]) {
                this.editedClauses[`${section}:${clause.name}`] =
                  clause.value.contentText;
              }
            });
          }
        },
        (err) => console.error(err)
      );
    },
    getAllSections() {
      this.sectionSelections = { First: [], Second: [], Third: [] };
      this.editedClauses = {};

      this.fetchClauses(
        "First",
        CommonEnums.RESIDENTIAL_LEASE_AGREEMENT_CLAUSE_SECTION_ONE
      );
      this.fetchClauses(
        "Second",
        CommonEnums.RESIDENTIAL_LEASE_AGREEMENT_CLAUSE_SECTION_TWO
      );
      this.fetchClauses(
        "Third",
        CommonEnums.RESIDENTIAL_LEASE_AGREEMENT_CLAUSE_SECTION_THREE
      );
    },

    clauseList(section) {
      switch (section) {
        case "First":
          return this.sectionFirstClauses;
        case "Second":
          return this.sectionSecondClauses;
        case "Third":
          return this.sectionThirdClauses;
        default:
          return [];
      }
    },
    handleViewDocument(mode = "VIEW") {
      const getSelectedClauses = (section) => {
        const selected = this.sectionSelections[section] || [];
        const all = this.clauseList(section);
        return selected.map((fullKey) => {
          const [, name] = fullKey.split(":"); // no warning now
          const clause = all.find((c) => c.name === name);
          const editedText =
            this.editedClauses[fullKey] || clause?.value?.contentText || "";
          return {
            name,
            value: {
              contentText: editedText,
              content: this.generateHTMLFromText(editedText),
            },
          };
        });
      };

      this.selectedItem = [
        this.buildSection(
          "AND THE LESSEE TO THE INTENT THAT THE OBLIGATIONS MAY CONTINUE THROUGHOUT THE SAID TERM HEREBY CREATED COVENANTS WITH THE LESSORS AS FOLLOWS:",
          getSelectedClauses("First")
        ) +
          this.buildSection(
            "AND THE LESSORS DOTH HEREBY COVENANT AND AGREE WITH THE LESSEE AS FOLLOWS;",
            getSelectedClauses("Second")
          ) +
          this.buildSection(
            "PROVIDED ALWAYS and it is hereby agreed by and between the Lessors and the Lessee as follows:",
            getSelectedClauses("Third")
          ),
      ];
      if (mode === "EDIT") {
        this.showRichTextEditorPopupEdit = true;
      } else {
        this.showRichTextEditorPopup = true;
      }
    },

    buildSection(title, clauses) {
      if (!clauses.length) return "";
      const itemsHTML = clauses
        .map((c) => `<li>${c.value.contentText}</li>`)
        .join("");
      return `<h3>${title}</h3><ol type="a">${itemsHTML}</ol><p><br></p>`;
    },
    generateHTMLFromText(text) {
      const lines = text.split("\n").filter(Boolean);
      return lines.map((line) => `<li>${line.trim()}</li>`).join("");
    },
    handleSaveAgreement() {
      console.log("Saving Agreement", this.selectedItem);
      const plainText = new DOMParser().parseFromString(
        this.selectedItem[0],
        "text/html"
      ).body.textContent;
      this.setProcessing(true);
      if (this.selectedProperty && this.selectedBuyer) {
        const options = {
          data: {
            pid: this.selectedProperty.pid,
            buyerId: this.selectedBuyer.buyerId,
            sellerId: this.selectedProperty.sellerId,
            name: WorkFlowEnums.LEGAL_AGREEMENT,
            data: {
              agreementWithTags: this.selectedItem,
              agreementText: plainText,
            },
          },
        };
        Service.AddAppointmentEvent(
          options,
          (res) => {
            this.setProcessing(false);
            this.closeDialog();
            console.log("saveInventory", res.data);
          },
          (err) => {
            this.setProcessing(false);
            console.log(err);
          }
        );
      }
    },
    getReadableCommonName(text) {
      text = text.split("_").join(" ");
      text = text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();

      return text;
    },
  },
};
</script>
  