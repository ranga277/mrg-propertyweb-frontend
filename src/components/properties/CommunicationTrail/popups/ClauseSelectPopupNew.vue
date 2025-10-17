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
            :items="
              this.docType == 'SELL'
                ? ['Sell Agreement']
                : ['Commercial', 'Residential']
            "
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
                      <div style="border: 1px solid black; border-radius: 10px">
                        <TipTap
                          :modelValue="clause.value.content"
                          :readOnlyEditor="
                            !(
                              sectionSelections[section]?.includes(
                                `${section}:${clause.name}`
                              ) &&
                              selectedEditClause == `${section}:${clause.name}`
                            )
                          "
                          @update:modelValue="
                            (val) => {
                                clause.value.content = val;
                            }
                          "
                          @update:text="
                             clause.value.contentText = $event
                          "
                        />
                      </div>

                      <!-- <v-textarea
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
                      /> -->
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
import TipTap from "@/components/TipTap.vue";
import {
  CommonEnums,
  RichTextEditorEnums,
  WorkFlowEnums,
} from "@/commons/enums";
import Service from "@/services/api.service";
import { mapActions } from "vuex";

export default {
  name: "ClauseSelectorDialog",
  components: { RichTextEditorPopup, TipTap },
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
      editorHtml: "",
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
              this.editedClauses[key] = clause.value;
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
                this.editedClauses[key] = clause.value;
              }
            });

            // console.log("edited_clauses", this.editedClauses);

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
        this.sectionKeys = ["First", "Second"];
        if (type == "Sell Agreement") {
          this.fetchClauses(
            "First",
            CommonEnums.SELL_AGREEMENT_CLAUSE_SECTION_ONE
          );
          this.fetchClauses(
            "Second",
            CommonEnums.SELL_AGREEMENT_CLAUSE_SECTION_TWO
          );
          // this.fetchClauses(
          //   "Third",
          //   CommonEnums.SELL_COMMERCIAL_LEASE_AGREEMENT_CLAUSE_SECTION_THREE
          // );
        }
        // else if (type == "Residential") {
        //   this.fetchClauses(
        //     "First",
        //     CommonEnums.SELL_RESIDENTIAL_LEASE_AGREEMENT_CLAUSE_SECTION_ONE
        //   );
        //   this.fetchClauses(
        //     "Second",
        //     CommonEnums.SELL_RESIDENTIAL_LEASE_AGREEMENT_CLAUSE_SECTION_TWO
        //   );
        //   this.fetchClauses(
        //     "Third",
        //     CommonEnums.SELL_RESIDENTIAL_LEASE_AGREEMENT_CLAUSE_SECTION_THREE
        //   );
        // }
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
      console.log("SELECTED_CLAUSES", this.sectionSelections);
      // console.log("EDITTED_CLAUSE", this.editedClauses);
      const getSelectedClauses = (section) => {
        const selected = this.sectionSelections[section] || [];
        const all = this.clauseList(section);
        return selected.map((fullKey) => {
          const [, name] = fullKey.split(":"); // no warning now
          const clause = all.find((c) => c.name === name);
          const editedText = clause?.value || "";
          return {
            name,
            value: {
              contentText: editedText.contentText,
              content: editedText.content,
            },
          };
        });
      };

      if (this.docType && this.docType == "SELL") {
        const ending =
          '<p><span style="color: rgb(0, 0, 0); font-size: 13pt; font-family: Cambria, serif"><strong>IN WITNESS WHEREOF</strong> the said Vendor and Purchaser have<strong> </strong>set their respective hands and have placed their right thumb impression hereunto and to three others of same tenor and date as these presents at Kohuwala on this ………. day of September Two Thousand and Twenty-Five (2025).&nbsp;&nbsp;&nbsp;</span><br></p><p style="text-align: center"><span style="color: rgb(0, 0, 0); font-size: 13pt; font-family: Cambria, serif"><strong><u>THE FIRST SCHEDULE ABOVE REFERRED TO:</u></strong></span></p><p><br></p><p style="text-align: center"><span style="color: rgb(0, 0, 0); font-size: 13pt; font-family: Cambria, serif"><strong><u>THE SECOND SCHEDULE ABOVE REFERRED TO:</u></strong></span></p><p><br></p><p style="text-align: justify"><span style="color: rgb(0, 0, 0); font-size: 13pt; font-family: Cambria, serif"><strong>W I T N E S S E S;</strong></span><br></p><p style="text-align: left"><span style="color: rgb(0, 0, 0); font-size: 13pt; font-family: Cambria, serif">We do hereby declare that we are well&nbsp;acquainted with the executants and know their proper names occupations and residences.</span></p><p><br></p><p style="text-align: justify"><span style="color: rgb(0, 0, 0); font-size: 13pt; font-family: Cambria, serif">1.</span></p><p><br><br></p><p style="text-align: justify"><span style="color: rgb(0, 0, 0); font-size: 13pt; font-family: Cambria, serif">2.</span></p><p><br></p>';

        this.selectedItem = [
          this.buildSection(
            '<p style="margin-left: 12rem; text-align: center" data-indent="8"></p><p style="text-align: center"><span style="color: rgb(0, 0, 0); font-size: 13pt; font-family: Cambria, serif"><strong>AGREEMENT TO SELL</strong></span><br></p><p style="text-align: center"></p><p style="text-align: center"><span style="color: rgb(0, 0, 0); font-size: 13pt; font-family: Cambria, serif"><strong>NO:&nbsp;</strong></span></p><p style="text-align: center"><br></p><p style="text-align: justify"><span style="color: rgb(0, 0, 0); font-size: 13pt; font-family: Cambria, serif"><strong>THIS AGREEMENT</strong> made and entered into at ………………… in the Democratic Socialist Republic of Sri Lanka on this </span><span style="color: rgb(255, 0, 0); font-size: 13pt; font-family: Cambria, serif">…………(&nbsp; ) day</span><span style="color: rgb(0, 0, 0); font-size: 13pt; font-family: Cambria, serif"> of September Two Thousand and Twenty-Five (2025)</span></p><p style="text-align: justify"></p><h1 style="text-align: center"><span style="color: rgb(0, 0, 0); font-size: 13pt; font-family: Cambria, serif"><strong>B E T W E E N</strong></span></h1><p style="text-align: center"></p><p style="text-align: justify"><span style="color: rgb(34, 34, 34); font-size: 13pt; font-family: Cambria, serif"><strong>…………………………………………………. </strong></span><span style="color: rgb(0, 0, 0); font-size: 13pt; font-family: Cambria, serif">(Holder of National Identity Card No. …………………………….) of ……………………………………….. in the Democratic Socialist Republic of Sri Lanka. (hereinafter called and referred to as <strong>“THE VENDOR”</strong> which term or expression shall where the context so requires or admits be taken to mean and include the said </span><span style="color: rgb(34, 34, 34); font-size: 13pt; font-family: Cambria, serif"><strong>………………………………………………………………………</strong> </span><span style="color: rgb(0, 0, 0); font-size: 13pt; font-family: Cambria, serif">(his heirs<strong> </strong>executors administrators) of the One Part.</span></p><p></p><h1 style="text-align: center"><span style="color: rgb(0, 0, 0); font-size: 13pt; font-family: Cambria, serif"><strong>A N D</strong></span></h1><p style="text-align: center"></p><p style="text-align: justify"><span style="color: rgb(0, 0, 0); font-size: 13pt; font-family: Cambria, serif"><strong>………………………………………………………………….. </strong>(holder of National Identity Card No. …………………………..) of …………………………………………………………in the said Republic of Sri Lanka (hereinafter called and referred to as “<strong>THE PURCHASER</strong>” which term or expression as herein used shall where the context so requires mean and include the said <strong>……………………………….. </strong>and his heirs, executors, administrators and assigns)</span></p><p></p><p style="text-align: justify"><span style="color: rgb(0, 0, 0); font-size: 13pt; font-family: Cambria, serif"><strong>AND WHEREAS</strong> the Vendor is seized and possessed of or otherwise well and sufficiently entitled to all that divided and defined allotment of land marked </span><span style="color: rgb(192, 0, 0); font-size: 13pt; font-family: Cambria, serif">Lot ………… </span><span style="color: rgb(0, 0, 0); font-size: 13pt; font-family: Cambria, serif">depicted in Plan No: …………………. dated ………………………. made by ………………………..Licensed Surveyor bearing Assessment No………………………………… under and by virtue of Deed of Transfer No………….. dated ……………………………. attested by …………………………………. of Colombo Notary Public</span><span style="color: rgb(192, 0, 0); font-size: 13pt; font-family: Cambria, serif"> </span><span style="color: rgb(0, 0, 0); font-size: 13pt; font-family: Cambria, serif">and more particularly described in the <strong>FIRST SCHEDULE </strong>hereto together with the right of way in common&nbsp; over along Lot ………………. depicted in Plan No: …………..&nbsp; dated ……………………………. made by ………………….. Licensed Surveyor and Lot …………. depicted in Plan No ……………….&nbsp; more particularly described in the <strong>FIRST SCHEDULE&nbsp; (1)</strong> hereto&nbsp;</span><br></p><p style="text-align: justify"><span style="color: rgb(0, 0, 0); font-size: 13pt; font-family: Cambria, serif"><strong>AND WHEREAS</strong> the Vendor hereby represents and assures the Purchaser as follows:</span></p><p><br></p>',
            getSelectedClauses("First")
          ) +
            this.buildSection(
              '<p><span style="color: rgb(0, 0, 0); font-size: 13pt; font-family: Cambria, serif">Relying on the aforesaid representations and assurances on the part of the Vendor the Purchaser being fully aware of the nature of the Vendor right title and interest in the said land have agreed to enter into this Agreement for the purchase of the said Land and Premises from the Vendor on the terms and conditions hereinafter appearing.</span><br></p><p style="text-align: justify"><span style="color: rgb(0, 0, 0); font-size: 13pt; font-family: Cambria, serif"><strong>AND WHEREAS</strong> the Vendor agrees to sell and transfer unto the Purchaser and the Purchaser agrees to purchase from the Vendor land marked Lot ………… depicted in Plan No: …………………. dated ………………………. made by ………………………..Licensed Surveyor bearing Assessment No………………………………… under and by virtue of Deed of Transfer No………….. dated ……………………………. attested by …………………………………. of Colombo Notary Public and more particularly described in the FIRST SCHEDULE hereto together with the right of way in common&nbsp; over along Lot ………………. depicted in Plan No: …………..&nbsp; dated ……………………………. made by ………………….. Licensed Surveyor and Lot …………. depicted in Plan No ……………….&nbsp; more particularly described in the FIRST SCHEDULE&nbsp; (1) hereto at or for the price of <strong>RUPEES ……………………………………. MILLION (Rs. ………….,000,000/-) </strong>to be paid and satisfied to the Vendor as is hereinafter provided and upon the terms, conditions and stipulations herein set forth and contained.</span><br></p><p style="text-align: justify"><span style="color: rgb(0, 0, 0); font-size: 13pt; font-family: Cambria, serif"><strong>NOW THIS AGREEMENT WITNESSETH</strong> and it is hereby mutually agreed and declared by and between the parties hereto as follows: -</span></p><p><br><span style="color: rgb(0, 0, 0); font-size: 13pt; font-family: Cambria, serif">The Vendor shall sell free from all encumbrances and the Purchaser shall purchase from the Vendor all that allotments of land marked land marked Lot ………… depicted in Plan No: …………………. dated ………………………. made by ………………………..Licensed Surveyor bearing Assessment No………………………………… under and by virtue of Deed of Transfer No………….. dated ……………………………. attested by …………………………………. of Colombo Notary Public and more particularly described in the FIRST SCHEDULE hereto together with the right of way in common&nbsp; over along Lot ………………. depicted in Plan No: …………..&nbsp; dated ……………………………. made by ………………….. Licensed Surveyor and Lot …………. depicted in Plan No ……………….&nbsp; more particularly described in the FIRST SCHEDULE&nbsp; (1) hereto together with everything standing thereon and with all rights ways privileges easements servitudes and appurtenances whatsoever thereto belonging or in anywise appertaining or held to belong or be appurtenant thereto or used or enjoyed therewith (all of which are hereinafter called and referred to as “the said land and premises”) at or for the consideration of the sum of <strong>RUPEES&nbsp; MILLION (Rs. …,000,000/-) </strong>of lawful money of Sri Lanka.</span></p>',
              getSelectedClauses("Second"),
              true
            ) +
            `${ending}`,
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

    buildSection(title, clauses, numbered = false) {
      if (!clauses.length) return "";
      const itemsHTML = clauses
        .map((c) => `<li>${c.value.content}</li>`)
        .join("");
      if (this.docType == "SELL") {
        if (numbered) {
          return `${title}<ol>${itemsHTML}</ol><p><br></p>`;
        } else {
          return `${title}<ol style="list-style-type: lower-alpha">${itemsHTML}</ol><p><br></p>`;
        }
      }
      return `<h3>${title}</h3><ol style="list-style-type: lower-alpha">${itemsHTML}</ol><p><br></p>`;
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
  