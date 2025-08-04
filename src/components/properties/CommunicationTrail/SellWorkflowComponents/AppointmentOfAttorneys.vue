<template>
  <div>
    <v-row no-gutters>
      <v-col cols="12" class="d-flex flex-column ma-0 pa-0">
        <v-row no-gutters style="font-weight: bold"> Seller's Interests </v-row>
        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-checkbox
            label=""
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="dataObj.sellerAppointLowyer"
            class="ma-0 pa-0"
          ></v-checkbox>
          Appoints their own lawyer (Notary Public)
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
            v-model="dataObj.willUseServices"
            class="ma-0 pa-0"
          ></v-checkbox>
          Will use the services of Bimsara Real Estate (to protect his interest
          during the transaction process.)
        </v-row>

        <v-row no-gutters style="font-weight: bold"> Buyer's Interests </v-row>
        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-checkbox
            label=""
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="dataObj.buyerAppointLowyer"
            class="ma-0 pa-0"
          ></v-checkbox>
          Buyer appoints their own lawyer (Notary Public)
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
              attorneyAppointmentWorkflow?.updatedAt !== 0
                ? attorneyAppointmentWorkflow?.updatedAt
                : attorneyAppointmentWorkflow?.createdAt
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
  </div>
</template>

<script>
import Service from "@/services/api.service";
import EventBus from "@/commons/EventBus";
export default {
  data() {
    return {
      attorneyAppointmentWorkflow: {},
      dataObj: {
        sellerAppointLowyer: false,
        willUseServices: false,
        buyerAppointLowyer: false,
      },
      listId: null,
    };
  },
  props: {
    pid: String,
    buyerId: String,
    sellerId: String,
  },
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
          name: "attorneyAppointment",
        },
      };

      Service.getBuyerAppointments(
        options,
        (response) => {
          if (response.data.length > 0) {
            this.attorneyAppointmentWorkflow = response.data[0];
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
          name: "attorneyAppointment",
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
          name: "attorneyAppointment",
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
