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
          <span class="headline">Lease Invoice</span>
          <v-icon class="cursor-pointer" @click="closeDialog">mdi-close</v-icon>
        </v-card-title>

        <!-- Scrollable Content -->
        <v-card-text style="max-height: 500px; overflow-y: auto">
          <!-- <p class="text-sm text-muted mb-4">
            Property: <strong>{{ selectedProperty?.propertyId }}</strong> |
            Buyer: <strong>{{ selectedBuyer?.displayText }}</strong>
            {{ this.id ? "ID: " + this.id : "" }}
          </p> -->

          <v-row no-gutters>
            This agreement consist of three sections. Each section contains a
            set of clauses. They can be customized to generate the final
            agreement. Please change/customise all the sections to generate the
            final lease agreement
          </v-row>
          <v-row
            class="pt-2"
            no-gutters
            style="
              font-size: 20px;
              font-weight: bold;
              text-decoration: underline;
            "
          >
            LEASE OF PROPERTY
          </v-row>
          <v-col>
            <v-row
              no-gutters
              style="font-weight: bold; display: flex; align-items: center"
            >
              Section 02 - Additional Clauses
              <v-btn class="ml-2" @click="addItem('clause')">Add New</v-btn>
            </v-row>
            <v-row class="rowContainerWrapper">
              <v-col class="pa-0" cols="12" md="12">
                <v-card
                  v-if="invoiceObject.additionalClauses.length > 0"
                  class="main-v-card-border-color-class pa-2 list-wrapper-background-color"
                  variant="outlined"
                >
                  <v-data-table
                    density="compact"
                    :headers="additionalClausesHeaders"
                    :items="invoiceObject.additionalClauses"
                    :fixed-header="true"
                    class="custom-table"
                    hide-default-footer
                    hide-default-header
                  >
                    <template v-slot:[`item.actions`]="{ item }">
                      <v-btn
                        icon
                        color="red"
                        size="30"
                        @click="deleteItem(item, 'clause')"
                      >
                        <v-icon size="20">mdi-delete</v-icon>
                      </v-btn>
                    </template>
                    <template v-slot:[`item.name`]="{ item }">
                      <v-text-field
                        v-model="item.name"
                        label="Edit Clause"
                        variant="underlined"
                        density="compact"
                        hide-details
                        single-line
                        dense
                      ></v-text-field>
                    </template>
                  </v-data-table>
                </v-card>

                <!-- <div v-else>No Landmarks Added</div> -->
              </v-col>
            </v-row>
          </v-col>
          <v-col>
            <v-row
              no-gutters
              style="font-weight: bold; display: flex; align-items: center"
            >
              Section 03 - Total
            </v-row>
            <v-row
              no-gutters
              class="py-2"
              style="display: flex; align-items: center"
            >
              <v-col class="pa-0" cols="12" md="3">
                <v-row no-gutters style="display: flex; align-items: center">
                  Start Date
                  <v-date-input
                    class="pl-2"
                    v-model="invoiceObject.total.startDate"
                    label="Select starting date"
                    prepend-icon=""
                    variant="outlined"
                    density="compact"
                    append-inner-icon="$calendar"
                    hide-details
                    :hide-actions="true"
                    style="border-radius: 5px"
                  ></v-date-input>
                </v-row>
              </v-col>
              <v-col class="pa-0" cols="12" md="3">
                <v-btn
                  v-if="invoiceObject.total.startDate"
                  class="ml-2"
                  @click="addItem('total')"
                  >Add New</v-btn
                >
              </v-col>
            </v-row>
            <div v-if="invoiceObject.total.startDate">
              <v-row
                class="rowContainerWrapper pb-2"
                style="display: flex; align-items: center"
                v-for="(item, idx) in invoiceObject.total.yearRange"
                :key="idx"
              >
                <v-col class="pa-0" cols="12" md="3">
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <div style="padding-right: 5px">Rent per month</div>
                    <v-text-field
                      v-model.number="invoiceObject.total.rent"
                      variant="solo-filled"
                      density="compact"
                      readonly
                      hide-details
                      single-line
                      dense
                    ></v-text-field>
                  </v-row>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" md="3">
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <div style="padding-right: 5px">
                      Number of Months (Total Rental Period)
                    </div>
                    <v-text-field
                      v-model.number="item.noOfMonths"
                      variant="solo"
                      density="compact"
                      hide-details
                      single-line
                      dense
                    ></v-text-field>
                  </v-row>
                </v-col>
                <v-col class="pa-0 pr-2" cols="12" md="3">
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <div style="padding-right: 5px">Calculate Ratio (%)</div>
                    <v-text-field
                      :disabled="idx == 0"
                      v-model.number="item.ratio"
                      variant="solo"
                      density="compact"
                      hide-details
                      single-line
                      dense
                    ></v-text-field>
                  </v-row>
                </v-col>
                <v-col class="pa-0" cols="12" md="3">
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <v-btn
                      :disabled="item.noOfMonths <= 0"
                      @click="calculateTotal(item)"
                      density="compact"
                      >Calculate</v-btn
                    >
                  </v-row>
                </v-col>
                <v-col class="pa-0" cols="12" v-if="item.text">
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    {{ item.text }}
                  </v-row>
                </v-col>
              </v-row>
              <v-row no-gutters>
                <v-col class="px-0 pt-2" cols="12" md="4">
                  <!-- <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <div style="padding-right: 5px">Total</div>
                    <v-text-field
                      v-model.number="invoiceObject.total.totalVal"
                      variant="solo-filled"
                      density="compact"
                      readonly
                      hide-details
                      single-line
                      dense
                    ></v-text-field>
                  </v-row> -->
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                    v-if="invoiceObject.total.totalText"
                  >
                    {{ invoiceObject.total.totalText }}
                  </v-row>
                </v-col>
              </v-row>
            </div>
          </v-col>
          <v-col>
            <v-row
              no-gutters
              style="font-weight: bold; display: flex; align-items: center"
            >
              Section 04 - Additional Expenses
              <v-btn class="ml-2" @click="addItem('expense')">Add New</v-btn>
            </v-row>
            <v-row class="rowContainerWrapper">
              <v-col class="pa-0" cols="12" md="12">
                <v-card
                  v-if="invoiceObject.additionalExpenses.length > 0"
                  class="main-v-card-border-color-class pa-2 list-wrapper-background-color"
                  variant="outlined"
                >
                  <v-data-table
                    density="compact"
                    :headers="additionalExpensesHeaders"
                    :items="invoiceObject.additionalExpenses"
                    :fixed-header="true"
                    class="custom-table"
                    hide-default-footer
                  >
                    <template v-slot:[`item.actions`]="{ item }">
                      <v-btn
                        icon
                        color="red"
                        size="30"
                        @click="deleteItem(item, 'expense')"
                      >
                        <v-icon size="20">mdi-delete</v-icon>
                      </v-btn>
                    </template>
                    <template v-slot:[`item.name`]="{ item }">
                      <v-text-field
                        v-model="item.name"
                        label="Edit Item"
                        variant="underlined"
                        density="compact"
                        hide-details
                        single-line
                        dense
                      ></v-text-field>
                    </template>
                    <template v-slot:[`item.value`]="{ item }">
                      <v-text-field
                        v-model="item.value"
                        label="Edit Value"
                        variant="underlined"
                        density="compact"
                        hide-details
                        single-line
                        dense
                        v-on:keypress="isFloatNumberDistance($event)"
                      ></v-text-field>
                    </template>
                  </v-data-table>
                </v-card>

                <!-- <div v-else>No Landmarks Added</div> -->
              </v-col>
            </v-row>
          </v-col>
        </v-card-text>

        <!-- Actions (Sticky Footer) -->
        <v-divider />
        <v-card-actions
          style="display: flex; align-items: center; justify-content: center"
        >
          <v-btn
            variant="outlined"
            :disabled="checkDisabled()"
            @click="handleViewDocument"
            >{{ this.id ? "Update" : "Save" }}</v-btn
          >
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
import RichTextEditorPopup from "./RichTextEditorPopup.vue";
import {
  // CommonEnums,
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
  },
  data() {
    return {
      RichTextEditorEnums,
      internalDialog: this.modelValue,
      selectedItem: "",
      showRichTextEditorPopupEdit: false,
      invoiceObject: {
        additionalClauses: [{ name: "Item" }],
        additionalExpenses: [{ name: "Item", value: 2000 }],
        total: {
          totalText: null,
          rent: this.selectedProperty?.rentInformation?.rentFee || 0,
          startDate: null,
          yearRange: [
            {
              id: 1,
              totalVal: 0,
              noOfMonths: 24,
              ratio: 0,
              text: null,
            },
          ],
        },
      },
      additionalClausesHeaders: [
        { title: "", key: "actions", sortable: false, width: "100px" },
        { title: "", key: "name" },
      ],
      additionalExpensesHeaders: [
        { title: "", key: "actions", sortable: false, width: "100px" },
        { title: "Item", key: "name" },
        { title: "Expense", key: "value", width: "200px" },
      ],
    };
  },
  computed: {},

  watch: {
    modelValue(val) {
      this.internalDialog = val;
    },
    internalDialog(val) {
      this.$emit("update:modelValue", val);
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
    addItem(type) {
      if (type == "clause") {
        this.invoiceObject.additionalClauses.push({ name: "" });
      } else if (type == "expense") {
        this.invoiceObject.additionalExpenses.push({ name: "", value: 0 });
      } else if (type == "total") {
        this.invoiceObject.total.yearRange.push({
          id: this.invoiceObject.total.yearRange.length + 1,
          totalVal: 0,
          noOfMonths: 0,
          ratio: 0,
          text: null,
        });
      }
    },
    deleteItem(item, type) {
      switch (type) {
        case "clause": {
          const index = this.invoiceObject.additionalClauses.indexOf(item);
          if (index > -1) {
            this.invoiceObject.additionalClauses.splice(index, 1);
          }
          break;
        }
        case "expense": {
          const index = this.invoiceObject.additionalExpenses.indexOf(item);
          if (index > -1) {
            this.invoiceObject.additionalExpenses.splice(index, 1);
          }
          break;
        }

        default:
          break;
      }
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
    handleViewDocument() {
      const address = this.selectedProperty?.address || "[Property Address]";
      const buyerName = this.selectedBuyer?.displayText.split("-")[0].trim() || "[Buyer]";

      // Process Additional Clauses (Ensure proper grammar: "X, Y, and Z")
      const clauseNames = this.invoiceObject.additionalClauses
        .map((c) => c.name.trim())
        .filter(Boolean);

      let clauseTexts = "";
      if (clauseNames.length === 1) {
        clauseTexts = clauseNames[0];
      } else if (clauseNames.length === 2) {
        clauseTexts = `${clauseNames[0]} and ${clauseNames[1]}`;
      } else if (clauseNames.length > 2) {
        clauseTexts =
          clauseNames.slice(0, -1).join(", ") +
          ", and " +
          clauseNames[clauseNames.length - 1];
      }

      // Process Additional Expenses
      const expenses = this.invoiceObject.additionalExpenses || [];
      const formattedExpenses = expenses
        .map((exp) => {
          const name = exp.name || "";
          const value = parseFloat(exp.value) || 0;
          return `<p style="margin-left: 2em;">${name} - Rs. ${value.toFixed(
            2
          )}</p>`;
        })
        .join("");

      const expensesHTML = `
  <p>Reimbursement of other expenses incurred on behalf of the seller</p>
  ${formattedExpenses}
`;

      // Generate Agency Fee Breakdown
      const breakdownLines = this.invoiceObject.total.yearRange
        .map((i) => i.text)
        .filter(Boolean)
        .map((line) => `<p>${line}</p>`)
        .join("");

      const feeBreakdownHTML = `
  <p>Agreed method of Agency Fees: Payment of 5% of the lease contract value</p>
  <p>Breakdown:</p>
  ${breakdownLines}
  <p>${this.invoiceObject.total.totalText}</p>
`;

      // Generate Document Content
      const documentHTML = `
    <h2 style="text-decoration: underline; text-align: center;">LEASE OF PROPERTY</h2>
    <p>Agency fees for providing real estate agency services in connection with the lease of the property at <strong>${address}</strong>.</p>
    <p style="text-decoration: underline;">Services Offered:</p>
    <p>Conducting advertising and publicity campaigns across multiple media platforms to generate awareness, arranging property inspections for prospective tenants${
      clauseTexts
        ? clauseNames.length === 1
          ? ` and <strong>${clauseTexts}</strong>`
          : `, <strong>${clauseTexts}</strong>`
        : ""
    } up to the signing of the 'Agreement to Lease,' thereby successfully facilitating the completion of the lease of the property to <strong>${buyerName}</strong>.
    </p>
    ${feeBreakdownHTML}
    ${expensesHTML}
  `;

      // Store & Display
      this.selectedItem = [documentHTML];
      this.showRichTextEditorPopupEdit = true;
    },
    handleSaveAgreement(agreementWithTags, agreementText) {
      console.log("saveAgreementBody", agreementWithTags, agreementText);
      this.setProcessing(true);
      if (this.selectedProperty && this.selectedBuyer) {
        var options = {};
        if (this.id) {
          options = {
            data: {
              id: this.id,
              pid: this.selectedProperty.pid,
              buyerId: this.selectedBuyer.buyerId,
              sellerId: this.selectedProperty.sellerId,
              name: WorkFlowEnums.INVOICE_DOCUMENT,
              data: {
                invoiceObject: this.invoiceObject,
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
              name: WorkFlowEnums.INVOICE_DOCUMENT,
              data: {
                invoiceObject: this.invoiceObject,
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
    isFloatNumberDistance(e) {
      let char = String.fromCharCode(e.keyCode);
      let inputValue = e.target.value;
      if (/^[0-9]$/.test(char)) {
        // if (inputValue.length === 0 && char === "0") {
        //   e.preventDefault();
        // }
        return true;
      }
      if (char === "." && inputValue.length > 0 && !inputValue.includes(".")) {
        return true;
      }
      e.preventDefault();
    },
    calculateTotal(item) {
      const rent = this.invoiceObject.total.rent || 0;
      const rawRatio = parseFloat(item.ratio);
      const ratio = isNaN(rawRatio) || rawRatio === 0 ? null : rawRatio / 100;
      const months = Number(item.noOfMonths) || 0;

      // Calculate item total
      const amount = ratio === null ? rent : rent * months * ratio;
      item.totalVal = amount;

      // Format amount
      const formattedAmount = new Intl.NumberFormat("en-LK", {
        style: "currency",
        currency: "LKR",
        minimumFractionDigits: 2,
      }).format(amount);

      // Calculate months offset
      const yearRange = this.invoiceObject.total.yearRange;
      const index = yearRange.indexOf(item);
      const totalMonths = yearRange
        .slice(0, index + 1)
        .reduce((sum, i) => sum + (Number(i.noOfMonths) || 0), 0);

      // Compute invoice date
      const baseDate = new Date(this.invoiceObject.total.startDate);
      if (isNaN(baseDate)) {
        item.text = "Invalid start date";
        return;
      }

      const finalMonth = baseDate.getMonth() + totalMonths;
      const finalYear = baseDate.getFullYear() + Math.floor(finalMonth / 12);
      const monthIndex = finalMonth % 12;
      const invoiceDate = new Date(finalYear, monthIndex, baseDate.getDate());

      let bracketText;
      if (index === 0) {
        bracketText = "at the execution of the lease agreement";
      } else {
        bracketText = `to be invoiced on ${invoiceDate.toLocaleDateString(
          "en-GB",
          {
            day: "2-digit",
            month: "long",
            year: "numeric",
          }
        )}`;
      }

      item.text = `${formattedAmount} (${bracketText})`;

      // Update totalVal across all items
      const totalAmount = yearRange.reduce(
        (sum, i) => sum + (i.totalVal || 0),
        0
      );
      this.invoiceObject.total.totalVal = totalAmount;

      const formattedTotal = new Intl.NumberFormat("en-LK", {
        style: "currency",
        currency: "LKR",
        minimumFractionDigits: 2,
      }).format(totalAmount);

      this.invoiceObject.total.totalText = `TOTAL = ${formattedTotal}`;
    },
    checkDisabled() {
      const invoice = this.invoiceObject;

      // Check if additionalClauses has at least one valid name
      if (
        !Array.isArray(invoice.additionalClauses) ||
        invoice.additionalClauses.length === 0
      ) {
        return true;
      }

      // Check if additionalExpenses has at least one item with name and value
      if (
        !Array.isArray(invoice.additionalExpenses) ||
        invoice.additionalExpenses.length === 0 ||
        invoice.additionalExpenses.some(
          (e) => !e.name || isNaN(parseFloat(e.value))
        )
      ) {
        return true;
      }

      // Check if startDate exists and is a valid date
      if (
        !invoice.total.startDate ||
        isNaN(new Date(invoice.total.startDate).getTime())
      ) {
        return true;
      }

      // Check if yearRange is valid and all items have a 'text'
      if (
        !Array.isArray(invoice.total.yearRange) ||
        invoice.total.yearRange.length === 0 ||
        invoice.total.yearRange.some(
          (item) => !item.text || item.text.trim() === ""
        )
      ) {
        return true;
      }

      // Check if totalText exists and is not empty
      if (!invoice.total.totalText || invoice.total.totalText.trim() === "") {
        return true;
      }

      // If all checks pass, button can be enabled
      return false;
    },
  },
};
</script>
  