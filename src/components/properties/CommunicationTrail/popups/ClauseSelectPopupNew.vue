<template>
  <div>
    <v-dialog
      v-model="internalDialog"
      max-width="55vw"
      persistent
      min-height="90vh"
      min-width="90vw"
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
          <!-- <p class="text-sm text-muted mb-4">
            Property: <strong>{{ selectedProperty?.propertyId }}</strong> |
            Buyer: <strong>{{ selectedBuyer?.displayText }}</strong>
            {{ this.id ? "ID: " + this.id : "" }}
          </p> -->
          <v-select
            class="custom-error-field"
            :items="['Commercial', 'Residential']"
            v-model="type"
            placeholder="Select Agreement Type"
            density="compact"
            variant="outlined"
            bg-color="white"
            hide-details
            :rules="[(value) => !!value || 'Required']"
            required
          ></v-select>

          <v-expansion-panels class="pa-0" multiple v-if="type">
            <v-expansion-panel
              class="pa-0"
              v-for="(section, index) in sectionKeys"
              :key="section"
            >
              <v-expansion-panel-title>
                Section {{ index + 1 }}
              </v-expansion-panel-title>
              <v-expansion-panel-text class="pa-0">
                <v-container class="pa-0">
                  <v-row
                    no-gutters
                    dense
                    v-for="clause in sectionClauses[section]"
                    :key="`${section}:${clause.name}`"
                  >
                    <v-col class="pa-0" cols="12">
                      <v-row
                        no-gutters
                        dense
                        style="
                          display: flex;
                          justify-content: space-between;
                          align-items: center;
                        "
                      >
                        <v-checkbox
                          v-model="sectionSelections[section]"
                          :label="getReadableCommonName(clause.name)"
                          :value="`${section}:${clause.name}`"
                          :color="primaryColor"
                          dense
                          hide-details
                        />
                        <v-btn
                          v-if="
                            sectionSelections[section]?.includes(
                              `${section}:${clause.name}`
                            )
                          "
                          density="compact"
                          @click="editClause(`${section}:${clause.name}`)"
                        >
                          {{
                            selectedEditClause == `${section}:${clause.name}`
                              ? "Stop Editting"
                              : "Edit"
                          }}
                        </v-btn>
                      </v-row>

                      <v-textarea
                        v-if="
                          sectionSelections[section]?.includes(
                            `${section}:${clause.name}`
                          ) && selectedEditClause == `${section}:${clause.name}`
                        "
                        v-model="editedClauses[`${section}:${clause.name}`]"
                        auto-grow
                        outlined
                        dense
                        hide-details
                      />
                      <v-textarea
                        v-else
                        :model-value="
                          editedClauses[`${section}:${clause.name}`] ||
                          clause.value.contentText
                        "
                        auto-grow
                        outlined
                        dense
                        hide-details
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
        <v-card-actions
          style="display: flex; align-items: center; justify-content: center"
        >
          <v-btn variant="outlined" @click="handleViewDocument">{{
            this.id ? "Recreate" : "Save"
          }}</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Rich Text Preview -->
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
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
import BuyerLogFunctions from "@/utils/BuyerComunicationTrailLogFunctions.js";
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
    id: String,
    docType: String,
  },
  data() {
    return {
      primaryColor: ColorVariables.mainTxtColor,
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
      showRichTextEditorPopupEdit: false,
      sectionKeys: ["First", "Second", "Third"],
      type: null,
      selectedEditClause: null,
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
    },
    internalDialog(val) {
      this.$emit("update:modelValue", val);
    },
    type(val) {
      if (val) this.getAllSections(val);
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
      this.setProcessing(true);
      console.log(`Fetching clauses for section: ${section}, type: ${type}`);
      const options = { data: { type } };
      Service.getCommonWithGated(
        options,
        (res) => {
          if (res.data?.length) {
            // Sort clauses by clause number extracted from the name
            const sortedData = res.data.sort((a, b) => {
              const getNumber = (name) => parseInt(name.replace(/\D/g, ""), 10);
              return getNumber(a.name) - getNumber(b.name);
            });

            console.log(`Received clauses for ${section}:`, sortedData);
            this[`section${section}Clauses`] = JSON.parse(
              JSON.stringify(sortedData)
            );

            // Pre-fill editedClauses
            console.log(
              "CLAUSES--------------",
              this[`section${section}Clauses`]
            );
            sortedData.forEach((clause) => {
              const key = `${section}:${clause.name}`;
              if (!this.editedClauses[key]) {
                this.editedClauses[key] = clause.value.contentText;
              }
            });

            this.setProcessing(false);
          }
        },
        (err) => {
          this.setProcessing(false);
          console.error(err);
        }
      );
    },

    getAllSections(type) {
      this.sectionSelections = { First: [], Second: [], Third: [] };
      this.sectionFirstClauses = [];
      this.sectionSecondClauses = [];
      this.sectionThirdClauses = [];
      this.selectedItem = "";
      this.showRichTextEditorPopupEdit = false;
      this.editedClauses = {};
      console.log("DOCTYPE", this.docType);
      if (this.docType && this.docType == "SELL") {
        console.log("DOCTYPE = SELL");
        if (type == "Commercial") {
          this.fetchClauses(
            "First",
            CommonEnums.SELL_COMMERCIAL_LEASE_AGREEMENT_CLAUSE_SECTION_ONE
          );
          this.fetchClauses(
            "Second",
            CommonEnums.SELL_COMMERCIAL_LEASE_AGREEMENT_CLAUSE_SECTION_TWO
          );
          this.fetchClauses(
            "Third",
            CommonEnums.SELL_COMMERCIAL_LEASE_AGREEMENT_CLAUSE_SECTION_THREE
          );
        } else if (type == "Residential") {
          this.fetchClauses(
            "First",
            CommonEnums.SELL_RESIDENTIAL_LEASE_AGREEMENT_CLAUSE_SECTION_ONE
          );
          this.fetchClauses(
            "Second",
            CommonEnums.SELL_RESIDENTIAL_LEASE_AGREEMENT_CLAUSE_SECTION_TWO
          );
          this.fetchClauses(
            "Third",
            CommonEnums.SELL_RESIDENTIAL_LEASE_AGREEMENT_CLAUSE_SECTION_THREE
          );
        }
      } else {
         console.log("DOCTYPE = RENT");
        if (type == "Commercial") {
          this.fetchClauses(
            "First",
            CommonEnums.COMMERCIAL_LEASE_AGREEMENT_CLAUSE_SECTION_ONE
          );
          this.fetchClauses(
            "Second",
            CommonEnums.COMMERCIAL_LEASE_AGREEMENT_CLAUSE_SECTION_TWO
          );
          this.fetchClauses(
            "Third",
            CommonEnums.COMMERCIAL_LEASE_AGREEMENT_CLAUSE_SECTION_THREE
          );
        } else if (type == "Residential") {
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
        }
      }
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
    handleViewDocument() {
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

      if (this.docType && this.docType == "SELL") {
        this.selectedItem = [
          this.buildSection("Firt Section", getSelectedClauses("First")) +
            this.buildSection("Second Section", getSelectedClauses("Second")) +
            this.buildSection("Third Section", getSelectedClauses("Third")),
        ];
      } else {
        this.selectedItem = [
          this.buildSection(
            "AND THE TENANT TO THE INTENT THAT THE OBLIGATIONS MAY CONTINUE THROUGHOUT THE SAID TERM HEREBY CREATED COVENANTS WITH THE LANDLORDS AS FOLLOWS:",
            getSelectedClauses("First")
          ) +
            this.buildSection(
              "AND THE LANDLORDS DOTH HEREBY COVENANT AND AGREE WITH THE TENANT AS FOLLOWS:",
              getSelectedClauses("Second")
            ) +
            this.buildSection(
              "PROVIDED ALWAYS and it is hereby agreed by and between the LANDLORDS and the Tenant as follows:",
              getSelectedClauses("Third")
            ),
        ];
      }
      this.showRichTextEditorPopupEdit = true;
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
    handleSaveAgreement(agreementWithTags, agreementText) {
      console.log("saveAgreementBody", agreementWithTags, agreementText);
      this.setProcessing(true);
      var docName = null;
      if (this.docType && this.docType == "SELL") {
        docName = "salesAndPurchasesWorkflow";
      } else {
        docName = WorkFlowEnums.LEGAL_AGREEMENT;
      }
      if (this.selectedProperty && this.selectedBuyer) {
        var options = {};
        if (this.id) {
          options = {
            data: {
              id: this.id,
              pid: this.selectedProperty.pid,
              buyerId: this.selectedBuyer.buyerId,
              sellerId: this.selectedProperty.sellerId,
              name: docName,
              data: {
                agreementWithTags: agreementWithTags,
                agreementText: agreementText,
              },
            },
          };
        } else {
          options = {
            data: {
              pid: this.selectedProperty.pid,
              buyerId: this.selectedBuyer.buyerId,
              sellerId: this.selectedProperty.sellerId,
              name: docName,
              data: {
                agreementWithTags: agreementWithTags,
                agreementText: agreementText,
              },
            },
          };
        }

        Service.AddAppointmentEvent(
          options,
          (res) => {
            res;
            console.log("AddAppointmentEvent");
            if (this.docType && this.docType == "SELL") {
              BuyerLogFunctions.salesAndPurchaseAgreementCreateUpdateLogs(
              this.id,
              this.selectedProperty,
              this.selectedBuyer
            );
            } else {
              BuyerLogFunctions.leaseAgreementCreateUpdateLogs(
                this.id,
                this.selectedProperty,
                this.selectedBuyer
              );
            }

            this.setProcessing(false);
            this.closeDialog();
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
    editClause(name) {
      if (this.selectedEditClause == name) {
        this.selectedEditClause = null;
      } else {
        this.selectedEditClause = name;
      }
    },
  },
};
</script>
  