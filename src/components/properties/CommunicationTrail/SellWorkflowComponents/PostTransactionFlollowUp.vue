<template>
  <div>
    <v-row no-gutters class="rowContainerWrapper">
      <v-col cols="12" class="d-flex flex-column ma-0 pa-0">
        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <div style="font-weight: bold">Review request description</div>
        </v-row>
        <v-row align="center" justify="start" no-gutters>
          <div>
            <v-img
              class="my-3 mx-0"
              style=""
              width="100"
              height="100"
              lazy-src="@/assets/img/documentthumbnail.png"
              src="@/assets/img/documentthumbnail.png"
            />
          </div>

          <v-btn class="ml-2" @click="showRichTextEditorPopup = true">
            View
          </v-btn>
        </v-row>
        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <div>Reviews Posted</div>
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
            v-model="dataObj.googleReviews"
            class="ma-0 pa-0"
          ></v-checkbox>
          <div>1. Google Reviews</div>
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
            v-model="dataObj.facebookReviews"
            class="ma-0 pa-0"
          ></v-checkbox>
          <div>2. Facebook Reviews</div>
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
            v-model="dataObj.videoTestimonials"
            class="ma-0 pa-0"
          ></v-checkbox>
          <div>3. Video Testimonials</div>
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
              documentWorkflow?.updatedAt !== 0
                ? documentWorkflow?.updatedAt
                : documentWorkflow?.createdAt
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
      :items="postTransactionEmail"
    />
  </div>
</template>

<script>
import Service from "@/services/api.service";
import EventBus from "@/commons/EventBus";
import {RichTextEditorEnums, CommonEnums} from "@/commons/enums";
import { mapActions } from "vuex";
import RichTextEditorPopup from "../popups/RichTextEditorPopup.vue";
export default {
  data() {
    return {
      RichTextEditorEnums,
      documentWorkflow: {},
      dataObj: {},
      listId: null,
      postTransactionEmail: null,
      showRichTextEditorPopup: false,
    };
  },
  props: {
    pid: String,
    buyerId: String,
    sellerId: String,
    pClass: String,
  },
  created() {
    this.getCommon(CommonEnums.SELL_POST_TRANSACTION_FOLLOW_UP_EMAIL_TEMPLATE);
    this.getDetailLists();
  },
  components: {
    RichTextEditorPopup,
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
          name: "documentWorkflow",
        },
      };

      Service.getBuyerAppointments(
        options,
        (response) => {
          if (response.data.length > 0) {
            this.documentWorkflow = response.data[0];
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
            const postTransactionEmailPicked = res.data.find(
              (item) => item.name === CommonEnums.EMAIL_TEMPLATE
            );
            // this.landlordEmail = [
            //   landlordEmailPicked.value.content,
            // ];
            // this.tenantEmail = [tenantEmailPicked.value.content];
            // const seller = this.sellerSalutation + this.sellerName;
            const buyer = this.buyerSalutation + this.buyerName;
            this.postTransactionEmail = [
              postTransactionEmailPicked.value.content.replace(
                "buyerName",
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
    resetData() {
      this.dataObj = {
        sellerAppointLowyer: false,
        willUseServices: false,
        buyerAppointLowyer: false,
      };
      this.listId = null;
    },

    saveDetails() {
      const options = {
        data: {
          pid: this.pid,
          buyerId: this.buyerId,
          sellerId: this.sellerId,
          name: "documentWorkflow",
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
    updateDetails(id) {
      const options = {
        data: {
          id: id,
          pid: this.pid,
          buyerId: this.buyerId,
          sellerId: this.sellerId,
          name: "documentWorkflow",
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
