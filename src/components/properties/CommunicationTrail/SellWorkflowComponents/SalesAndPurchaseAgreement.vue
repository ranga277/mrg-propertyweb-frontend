<template>
  <div>
    <v-row no-gutters>
      <v-col cols="12" class="d-flex flex-column ma-0 pa-0">
        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <div style="display: flex; flex-direction: column">
            Sale and Purchase Agreement prepared by:
          </div>
        </v-row>
        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-radio-group
            color="red-darken-3"
            v-model="dataObj.preparedBy"
            inline
            density="compact"
            hide-details
          >
            <v-radio
              label="Seller Notary"
              value="Seller Notary"
              class="ma-0 pa-0"
            ></v-radio>
            <v-radio
              label="Buyer Notary"
              value="Buyer Notary"
              class="ma-0 pa-0"
            ></v-radio>
          </v-radio-group>
        </v-row>
        <v-row
          no-gutters
          v-if="
            salesAndPurchasesWorkflow &&
            salesAndPurchasesAgreement &&
            salesAndPurchasesAgreement.length > 0
          "
        >
          <!--   -->
          <v-col cols="8">
            <v-row align="center" justify="center" no-gutters>
              <v-img
                class="my-3 mx-0"
                style="position: relative; overflow: hidden"
                width="100"
                height="100"
                lazy-src="@/assets/img/documentthumbnail.png"
                src="@/assets/img/documentthumbnail.png"
              />
            </v-row>
            <v-row align="center" justify="center" no-gutters>
              <!-- <v-btn>
                                                    Copy Agreement
                                                </v-btn> -->
              <v-btn
                class="ml-2"
                @click="showRichTextEditorPopup = true"
                v-if="
                  checkUserPermissions([
                    UserRoleEnums.BDE,
                    UserRoleEnums.CEO,
                    UserRoleEnums.SUPER_ADMIN,
                    UserRoleEnums.FRANCHISEE,
                    UserRoleEnums.MANAGER,
                    UserRoleEnums.STAFF,
                    UserRoleEnums.TC,
                  ])
                "
              >
                View
              </v-btn>
              <v-btn
                class="ml-2"
                @click="showRichTextEditorPopupEdit = true"
                v-if="
                  checkUserPermissions([
                    UserRoleEnums.BDE,
                    UserRoleEnums.CEO,
                    UserRoleEnums.SUPER_ADMIN,
                    UserRoleEnums.FRANCHISEE,
                    UserRoleEnums.MANAGER,
                    UserRoleEnums.STAFF,
                    UserRoleEnums.TC,
                  ])
                "
              >
                Edit
              </v-btn>
              <v-btn
                disabled
                class="ml-2"
                @click="downloadPDF"
                v-if="
                  checkUserPermissions([
                    UserRoleEnums.BDE,
                    UserRoleEnums.CEO,
                    UserRoleEnums.SUPER_ADMIN,
                    UserRoleEnums.FRANCHISEE,
                    UserRoleEnums.MANAGER,
                    UserRoleEnums.STAFF,
                    UserRoleEnums.TC,
                  ])
                "
              >
                Download
              </v-btn>
            </v-row>
          </v-col>
        </v-row>
        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-checkbox
            label=""
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="dataObj.sharedWithSeller"
            class="ma-0 pa-0"
          ></v-checkbox>
          <div style="display: flex; flex-direction: column">
            Shared with Seller
          </div>
        </v-row>
        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-checkbox
            label=""
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="dataObj.sellerAgreed"
            class="ma-0 pa-0"
          ></v-checkbox>
          <div style="display: flex; flex-direction: column">Seller Agreed</div>
        </v-row>
        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-checkbox
            label=""
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="dataObj.sharedWithBuyer"
            class="ma-0 pa-0"
          ></v-checkbox>
          <div style="display: flex; flex-direction: column">
            Shared with Buyer
          </div>
        </v-row>
        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-checkbox
            label=""
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="dataObj.buyerAgreed"
            class="ma-0 pa-0"
          ></v-checkbox>
          <div style="display: flex; flex-direction: column">Buyer Agreed</div>
        </v-row>

        <v-expansion-panels>
          <v-expansion-panel class="ma-0">
            <v-expansion-panel-title> Exit Clauses </v-expansion-panel-title>
            <v-expansion-panel-text>
              <div style="margin-left: 20px">
                <ul>
                  <li>
                    If the buyer defaults - forgo 50% of the advance payment
                    given and sign a cancellation accepting the balance 50%
                  </li>
                  <li>
                    If the seller refuses to sell - Return 100% of the advance
                    received + 50% of the advance received as liquidated damages
                    and both parties sign a cancellation OR
                  </li>
                  <li>
                    the buyer to have the right to execute specific performance.
                  </li>
                </ul>
              </div>
            </v-expansion-panel-text>
          </v-expansion-panel>
        </v-expansion-panels>

        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-checkbox
            label=""
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="dataObj.deedSignedBySellerInFrontOfNotary"
            class="ma-0 pa-0"
          ></v-checkbox>
          <div style="display: flex; flex-direction: column">
            Deed is signed by seller in front of a notary
          </div>
        </v-row>
        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-checkbox
            label=""
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="dataObj.buyerSignsAsGrantee"
            class="ma-0 pa-0"
          ></v-checkbox>
          <div style="display: flex; flex-direction: column">
            Buyer signs as grantee; witnesses are present
          </div>
        </v-row>
        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-checkbox
            label=""
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="dataObj.ppSizePhotoAvailable"
            class="ma-0 pa-0"
          ></v-checkbox>
          <div style="display: flex; flex-direction: column">
            PP size photographs available
          </div>
        </v-row>
        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-checkbox
            label=""
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="dataObj.sellerToReceiveCopyOfSignedDeed"
            class="ma-0 pa-0"
          ></v-checkbox>
          <div style="display: flex; flex-direction: column">
            Seller to receive a copy of the signed deed as proof for deposit of
            sale proceeds
          </div>
        </v-row>
        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-checkbox
            label=""
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="dataObj.capitalGainsTax"
            class="ma-0 pa-0"
          ></v-checkbox>
          <div style="display: flex; flex-direction: column">
            Capital Gains Tax (Seller to receive a copy of the registered deed)
          </div>
        </v-row>

        <v-row
          class="rowContainerWrapper pa-3"
          style="
            display: flex;
            align-items: center;
            justify-content: flex-end;
            flex: 0;
          "
        >
          {{
            "Last Updated: " +
            formatDate(
              salesAndPurchasesWorkflow?.updatedAt !== 0
                ? salesAndPurchasesWorkflow?.updatedAt
                : salesAndPurchasesWorkflow?.createdAt
            )
          }}
          <v-col cols="12" class="d-flex justify-center">
            <v-btn @click="actionClicked()">
              {{ this.listId ? "Update Changes" : "Save Changes" }}
            </v-btn>
          </v-col>
        </v-row>
      </v-col>
    </v-row>
    <RichTextEditorPopup v-model="showRichTextEditorPopup" :documentType="RichTextEditorEnums.DOCUMENT_VIEW"
      :items="salesAndPurchasesAgreement" :readOnlyEditor="true" />
    <RichTextEditorPopup v-model="showRichTextEditorPopupEdit" :documentType="RichTextEditorEnums.DOCUMENT_VIEW"
      :items="salesAndPurchasesAgreement" @save="handleSaveAgreement" />
  </div>
</template>

<script>
import Service from "@/services/api.service";
import EventBus from "@/commons/EventBus";
import {RichTextEditorEnums, UserRoleEnums} from "@/commons/enums";
import CommonFunctions from "@/commons/CommonFunctions";
import RichTextEditorPopup from "../popups/RichTextEditorPopup.vue";
import { mapGetters } from "vuex";
export default {
  data() {
    return {
      RichTextEditorEnums,
      UserRoleEnums,
      salesAndPurchasesWorkflow: {},
      salesAndPurchasesAgreement: null,
      dataObj: {},
      listId: null,
      showRichTextEditorPopup: false,
      showRichTextEditorPopupEdit: false,
    };
  },
  props: {
    pid: String,
    buyerId: String,
    sellerId: String,
  },
  computed: {
    ...mapGetters(["getUser", "getUserDetails"]),
  },
  components: { RichTextEditorPopup },
  created() {
    this.getDetailLists();
  },
  watch: {
    buyerId: {
      handler(newValue, oldValue) {
        if (newValue !== oldValue && (oldValue != null || newValue != null)) {
          this.getDetailLists();
        }
      },
      deep: true,
    },
  },
  methods: {
    checkUserPermissions(permission) {
      return CommonFunctions.checkUserPermissions(this.getUser, permission);
    },
    actionClicked() {
      if (this.listId) {
        this.updateDetails(this.listId);
      } else {
        this.saveDetails();
      }
    },
    getDetailLists() {
      const options = {
        data: {
          pid: this.pid,
          buyerId: this.buyerId,
          sellerId: this.sellerId,
          name: "salesAndPurchasesWorkflow",
        },
      };

      Service.getBuyerAppointments(
        options,
        (response) => {
          if (response.data.length > 0) {
            this.salesAndPurchasesWorkflow = response.data[0];
            this.salesAndPurchasesAgreement = [response.data[0].data.agreementWithTags];
            this.listId = response.data[0].id;
            this.dataObj = response.data[0].data;
          } else {
            this.resetData();
          }
          this.$emit("data-loaded", this.dataObj);
        },
        (error) => {
          console.log(error);
        }
      );
    },
    resetData() {
      this.dataObj = {};
      this.listId = null;
    },

    saveDetails() {
      const options = {
        data: {
          pid: this.pid,
          buyerId: this.buyerId,
          sellerId: this.sellerId,
          name: "salesAndPurchasesWorkflow",
          data: this.dataObj,
        },
      };
      console.log(options);

      Service.AddAppointmentEvent(
        options,
        (response) => {
          console.log(response.data);
          EventBus.emit("showToast", {
            type: "success",
            message: `Saved Changes`,
            toastId: "00001",
          });
          this.getDetailLists();
          // this.$emit("appointment-create-clicked");
          this.$emit("close-panel");
        },
        (error) => {
          console.log(error);
        }
      );
    },
    handleSaveAgreement(agreementWithTags, agreementText) {
      console.log("saveAgreementBody", agreementWithTags, agreementText);
      this.setProcessing(true);
      if (
        this.salesAndPurchasesWorkflow
      ) {
        const options = {
          data: {
            id: this.listId,
            pid: this.pid,
            buyerId: this.buyerId,
            sellerId: this.sellerId,
            name: "salesAndPurchasesWorkflow",
            data: {
              agreementWithTags: agreementWithTags,
              agreementText: agreementText,
            },
          },
        };
        Service.AddAppointmentEvent(
          options,
          (res) => {
            res;
            this.setProcessing(false);
            this.getDetailLists();
          },
          (err) => {
            this.setProcessing(false);
            console.log(err);
          }
        );
      }
    },
    updateDetails(id) {
      const options = {
        data: {
          id: id,
          pid: this.pid,
          buyerId: this.buyerId,
          sellerId: this.sellerId,
          name: "salesAndPurchasesWorkflow",
          data: this.dataObj,
        },
      };

      Service.AddAppointmentEvent(
        options,
        (response) => {
          console.log(response.data);
          EventBus.emit("showToast", {
            type: "success",
            message: `Updated Changes`,
            toastId: "00001",
          });
          this.getDetailLists();
          // this.$emit("appointment-create-clicked");
          this.$emit("close-panel");
        },
        (error) => {
          console.log(error);
        }
      );
    },
    onInput(event, propertyKey) {
      let input = event.target.value.replace(/[^0-9.]/g, "");
      if (input.length > 1 && input.startsWith("0")) {
        input = input.slice(1);
      }

      let [integer, decimal] = input.split(".");

      if (integer) {
        integer = integer.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
      }

      if (decimal) {
        decimal = decimal.substring(0, 2);
      }
      this[`${propertyKey}Formatted`] = decimal
        ? `${integer}.${decimal}`
        : integer;
      this.dataObj[propertyKey] = parseFloat(input) || 0;
    },
    blockFirstZero(event, propertyKey) {
      if (this[`${propertyKey}Formatted`].length === 0 && event.key === "0") {
        event.preventDefault();
      }
    },
    formatProperties(value) {
      if (value == 0) return "";
      else return Math.round(value).toLocaleString("en-US");
    },
    formatDate(epoch) {
      if (!epoch) return "-";
      const date = new Date(epoch * 1000); // multiply by 1000 here
      return new Intl.DateTimeFormat("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }).format(date);
    },
  },
};
</script>

<style></style>
