<template>
  <div>
    <v-row no-gutters>
      <v-col cols="12" class="d-flex flex-column ma-0 pa-0">
        <v-checkbox
          label="Bank account details shared"
          color="red-darken-3"
          hide-details
          density="compact"
          v-model="dataObj.landlordSharedBankDetail"
          class="ma-0 pa-0"
        ></v-checkbox>
        <v-checkbox
          label="Reservation advanced agreed"
          color="red-darken-3"
          hide-details
          density="compact"
          v-model="dataObj.comittedAdvancePayment"
          class="ma-0 pa-0"
        ></v-checkbox>
        <v-text-field
          :disabled="!dataObj.comittedAdvancePayment"
          class="ma-0 pa-0 pl-2"
          v-model="dataObj.comittedAdvance"
          density="compact"
          placeholder=""
          hide-details
          variant="outlined"
        >
        </v-text-field>
        <v-radio-group
          color="red-darken-3"
          hide-details
          v-model="dataObj.paymentPropertyStatus"
        >
          <v-radio
            label="Payment received and property reserved"
            value="Payment received and property reserved"
          ></v-radio>
          <v-radio
            class="mt-n3"
            label="Tenant requested agreement prior to advance payment"
            value=" Tenant requested agreement prior to advance payment"
          ></v-radio>
        </v-radio-group>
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
              reservationWorkflow?.updatedAt !== 0
                ? reservationWorkflow?.updatedAt
                : reservationWorkflow?.createdAt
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
      reservationWorkflow: {},
      tempEntryObject:null,
      dataObj: {
        landlordSharedBankDetail: false,
        comittedAdvancePayment: false,
        comittedAdvance: "",
        paymentPropertyStatus: null,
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
          name: "propertyReservation",
        },
      };

      Service.getBuyerAppointments(
        options,
        (response) => {
          if (response.data.length > 0) {
            this.reservationWorkflow = response.data[0];
            this.listId = response.data[0].id;
            this.dataObj = response.data[0].data;
            this.tempEntryObject=response.data[0].data;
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
        landlordSharedBankDetail: false,
        comittedAdvancePayment: false,
        comittedAdvance: "",
        paymentPropertyStatus: null,
      };
      this.listId = null;
    },

    saveDetails() {
      const options = {
        data: {
          pid: this.pid,
          buyerId: this.buyerId,
          sellerId: this.sellerId,
          name: "propertyReservation",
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
           this.$emit("create-reservation-update-log",this.dataObj)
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
          name: "propertyReservation",
          data: this.dataObj,
        },
      };

      Service.AddAppointmentEvent(
        options,
        async (response) => {
          console.log(response.data);
          EventBus.emit("showToast", {
            type: "success",
            message: `Updated Changes`,
            toastId: "00001",
          });

          
          this.getDetailLists();
          this.$emit("create-reservation-update-log",this.dataObj)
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
