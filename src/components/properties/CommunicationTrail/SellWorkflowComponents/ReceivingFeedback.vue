<template>
  <div>
    <v-row no-gutters>
      <v-col cols="12" class="d-flex flex-column ma-0 pa-0">
        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-checkbox
            label=""
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="dataObj.noDefectsInTitleChain"
            class="ma-0 pa-0"
          ></v-checkbox>
          <div style="display: flex; flex-direction: column">
            No defects in Title Chain. In case of defective title, add the
            requirements to be fulfilled below. (E.x. List the additional
            documents/ Title insurance etc.)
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
            v-model="dataObj.noUncancelledMortgageBonds"
            class="ma-0 pa-0"
          ></v-checkbox>
          <div style="display: flex; flex-direction: column">
            No uncancelled Mortgage bonds. In case of pending mortgage bonds,
            find the relevant mortgage bond and arrange to cancel/ Call for
            canceled mortgage bonds/ Check with the relevant lending institution
            to issue a deed of release.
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
            v-model="dataObj.noAdditionalClearanceRequired"
            class="ma-0 pa-0"
          ></v-checkbox>
          <div style="display: flex; flex-direction: column">
            No additional clearance required. In case of additional clearances,
            (Land Reclamation Board/ UDA/ RDA/ Parliment) - Add the requirements
            to be fulfilled below.
          </div>
        </v-row>
        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-textarea
            variant="outlined"
            density="compact"
            hide-details
            placeholder="<Requirements>"
            v-model="dataObj.requirements"
            class="ml-2"
            auto-grow
          >
          </v-textarea>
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
            v-model="dataObj.sendClearanceDocumentsToNotary"
            class="ma-0 pa-0"
          ></v-checkbox>
          <div style="display: flex; flex-direction: column">
            Send obtained Clearance Documents to Notary/ Lending Institution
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
              receivingFeedbackWorkflow?.updatedAt !== 0
                ? receivingFeedbackWorkflow?.updatedAt
                : receivingFeedbackWorkflow?.createdAt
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
      receivingFeedbackWorkflow: {},
      dataObj: {},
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
          name: "receivingFeedbackWorkflow",
        },
      };

      Service.getBuyerAppointments(
        options,
        (response) => {
          if (response.data.length > 0) {
            this.receivingFeedbackWorkflow = response.data[0];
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
          name: "receivingFeedbackWorkflow",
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
          name: "receivingFeedbackWorkflow",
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
