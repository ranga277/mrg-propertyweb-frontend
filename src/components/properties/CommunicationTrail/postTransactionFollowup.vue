<template>
  <div>
    <v-row no-gutters>
      <v-col cols="12" class="d-flex flex-column ma-0 pa-0">
        <v-row no-gutters style="font-weight: bold">
          Template to request Google Review :
        </v-row>
        <v-row no-gutters>
          <v-col cols="4">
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
            <v-row no-gutters align="center" justify="center">
              Landlord's Email
            </v-row>
            <v-row no-gutters align="center" justify="center">
              <v-btn
                class="ml-2"
                @click="openRichTextEditor(CommonEnums.LANDLORD_EMAIL)"
              >
                View Email
              </v-btn>
            </v-row>
          </v-col>
          <v-col cols="4">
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
            <v-row no-gutters align="center" justify="center">
              Tenant's Email
            </v-row>
            <v-row no-gutters align="center" justify="center">
              <v-btn
                class="ml-2"
                @click="openRichTextEditor(CommonEnums.TENANT_EMAIL)"
              >
                View Email
              </v-btn>
            </v-row>
          </v-col>
        </v-row>
        <v-checkbox
          label="Request sent to landload"
          color="red-darken-3"
          hide-details
          density="compact"
          v-model="dataObj.sentFeedbackEmailLandlord"
          class="ma-0 pa-0"
        ></v-checkbox>
        <v-row no-gutters>
          <v-col cols="12" md="4">
            If not, type the reason:
          </v-col>
          <v-col cols="12" md="8">
            <v-text-field
              class="ma-0 pa-0 pl-2"
              v-model="dataObj.landlordEmailNotSendReason"
              density="compact"
              placeholder="Reason for not sending email to landlord"
              hide-details
              variant="outlined"
            >
            </v-text-field>
          </v-col>
        </v-row>
        <v-checkbox
          label="Request sent to tenant"
          color="red-darken-3"
          hide-details
          density="compact"
          v-model="dataObj.sentFeedbackEmailTenant"
          class="ma-0 pa-0"
        ></v-checkbox>
        <v-row no-gutters>
          <v-col cols="12" md="4">
            If not, type the reason:
          </v-col>
          <v-col cols="12" md="8">
            <v-text-field
              class="ma-0 pa-0 pl-2"
              v-model="dataObj.tenantEmailNotSendReason"
              density="compact"
              placeholder="Reason for not sending email to tenant"
              hide-details
              variant="outlined"
            >
            </v-text-field>
          </v-col>
        </v-row>
        <v-checkbox
          label="Remove Advertisements"
          color="red-darken-3"
          hide-details
          density="compact"
          v-model="dataObj.removeAdvertisements"
          class="ma-0 pa-0"
        ></v-checkbox>
        <!-- <v-checkbox
          label="Invoice Handed Over to Landlord"
          color="red-darken-3"
          hide-details
          density="compact"
          v-model="dataObj.invoiceHandedOver"
          class="ma-0 pa-0"
        ></v-checkbox>
        <v-checkbox
          label="Service Fee Required"
          color="red-darken-3"
          hide-details
          density="compact"
          v-model="dataObj.serviceFeeRequired"
          class="ma-0 pa-0"
        ></v-checkbox> -->
        <span class="mt-1">Google Review Received</span>
        <v-checkbox
          label="Landlord"
          color="red-darken-3"
          hide-details
          density="compact"
          v-model="dataObj.googleFeedbackReceivedLandloard"
          class="ma-0 pa-0 ml-4"
        ></v-checkbox>
        <v-checkbox
          label="Tenant"
          color="red-darken-3"
          hide-details
          density="compact"
          v-model="dataObj.googleFeedbackReceivedTenat"
          class="ma-0 pa-0 ml-4"
        ></v-checkbox>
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
              postTransactionWorkflow?.updatedAt !== 0
                ? postTransactionWorkflow?.updatedAt
                : postTransactionWorkflow?.createdAt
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
    <RichTextEditorPopup
      v-model="showRichTextEditorPopup"
      :documentType="RichTextEditorEnums.DOCUMENT_VIEW"
      :readOnlyEditor="true"
      :items="selectedItem"
    />
  </div>
</template>

<script>
import Service from "@/services/api.service";
import EventBus from "@/commons/EventBus";
import RichTextEditorPopup from "./popups/RichTextEditorPopup.vue";
import {
  CommonEnums,
  RichTextEditorEnums,
  // UserRoleEnums,
} from "@/commons/enums";
import { mapActions } from "vuex";

export default {
  data() {
    return {
      CommonEnums,
      RichTextEditorEnums,
      postTransactionWorkflow: {},
      dataObj: {
        sentFeedbackEmailLandlord: false,
        landlordEmailNotSendReason: null,
        sentFeedbackEmailTenant: false,
        tenantEmailNotSendReason: null,
        removeAdvertisements: false,
        invoiceHandedOver: false,
        serviceFeeRequired: false,
        googleFeedbackReceived: false,
        googleFeedbackReceivedLandloard: false,
        googleFeedbackReceivedTenat: false,
      },
      listId: null,
      landlordEmail: null,
      tenantEmail: null,
      selectedItem: null,
      selectedType: null,
      showRichTextEditorPopup: false,
    };
  },
  components: {
    RichTextEditorPopup,
  },
  props: {
    pid: String,
    buyerId: String,
    sellerId: String,
    sellerName: String,
    buyerName: String,
    sellerSalutation: String,
    buyerSalutation: String,
  },
  created() {
    this.getCommon(CommonEnums.POST_TRANSACTION_FOLLOW_UP_EMAIL_TEMPLATE);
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
    ...mapActions(["setProcessing"]),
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
          name: "postTransactionFollowup",
        },
      };

      Service.getBuyerAppointments(
        options,
        (response) => {
          if (response.data.length > 0) {
            this.postTransactionWorkflow = response.data[0];
            this.listId = response.data[0].id;
            this.dataObj = response.data[0].data;
            this.$emit("data-loaded", this.dataObj);
           
          } else {
            this.resetData();
            this.$emit("data-loaded", this.dataObj);
          }
        },
        (error) => {
          console.log(error);
        }
      );
    },
    resetData() {
      this.dataObj = {
        sentFeedbackEmailLandlord: false,
        landlordEmailNotSendReason: null,
        sentFeedbackEmailTenant: false,
        tenantEmailNotSendReason: null,
        removeAdvertisements: false,
        invoiceHandedOver: false,
        serviceFeeRequired: false,
        googleFeedbackReceived: false,
        googleFeedbackReceivedLandloard: false,
        googleFeedbackReceivedTenat: false,
      };
      this.listId = null;
      // this.landlordEmail = null;
      // this.tenantEmail = null;
      this.selectedItem = null;
      this.selectedType = null;
      this.showRichTextEditorPopup = false;
    },

    saveDetails() {
      const options = {
        data: {
          pid: this.pid,
          buyerId: this.buyerId,
          sellerId: this.sellerId,
          name: "postTransactionFollowup",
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
          this.$emit("appointment-create-clicked");
          this.$emit("close-panel");
        },
        (error) => {
          console.log(error);
        }
      );
    },
    updateDetails(id) {
      const options = {
        data: {
          id: id,
          pid: this.pid,
          buyerId: this.buyerId,
          sellerId: this.sellerId,
          name: "postTransactionFollowup",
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
          this.$emit("appointment-create-clicked");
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
    getCommon(type, next) {
      this.setProcessing(true);
      const options = {
        data: {
          type: type,
        },
      };
      Service.getCommonWithGated(
        options,
        (res) => {
          if (res.data && res.data.length > 0) {
            // console.log(res.data);
            const landlordEmailPicked = res.data.find(
              (item) => item.name === CommonEnums.LANDLORD_EMAIL
            );
            const tenantEmailPicked = res.data.find(
              (item) => item.name === CommonEnums.TENANT_EMAIL
            );
            // this.landlordEmail = [
            //   landlordEmailPicked.value.content,
            // ];
            // this.tenantEmail = [tenantEmailPicked.value.content];
            const seller = this.sellerSalutation + this.sellerName;
            const buyer = this.buyerSalutation + this.buyerName;
            this.landlordEmail = [
              landlordEmailPicked.value.content.replace(
                "LandlordName",
                seller
              ),
            ];
            this.tenantEmail = [
              tenantEmailPicked.value.content.replace(
                "TenantName",
                buyer
              ),
            ];

            if (next) {
              next();
            }
          }

          this.setProcessing(false);
        },
        (err) => {
          console.log(err);
          this.setProcessing(false);
        }
      );
    },
    openRichTextEditor(type) {
      this.selectedType = type;
      console.log(
        "TYPE",
        type,
        "landlordEmail",
        this.landlordEmail,
        "tenantEmail",
        this.tenantEmail
      );
      if (type == CommonEnums.LANDLORD_EMAIL) {
        this.selectedItem = this.landlordEmail;
      } else if (type == CommonEnums.TENANT_EMAIL) {
        this.selectedItem = this.tenantEmail;
      }
      this.showRichTextEditorPopup = true;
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

<style>
</style>