<template>
  <div>
    <v-row no-gutters>
      <v-col cols="12" class="d-flex flex-column ma-0 pa-0">
        <v-row no-gutters> Documents despatched for Checking </v-row>
        <v-row
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-checkbox
            label=""
            color="red-darken-3"
            hide-details
            density="compact"
            v-model="dataObj.requirementsInOrder"
            class="ma-0 pa-0"
          ></v-checkbox>
          <div style="display: flex; flex-direction: column">
            <div>⚠️ Are Council Requirements in order?</div>
            <div>1. Ownership registered</div>
            <div>2. Approved survey plan</div>
            <div>3. Approved building plan</div>
            <div>4. COC</div>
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
            v-model="dataObj.isOwnershipRegistered"
            class="ma-0 pa-0"
          ></v-checkbox>
          <span style="font-weight: bold">CR.1</span> Is ownership registered?
          Assessment Notice and the rate paid receipts tally with the name in
          the deed. (If “No”, A fresh AT form to be filled in the council for
          the name change)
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
            v-model="dataObj.surveyPlanApproved"
            class="ma-0 pa-0"
          ></v-checkbox>
          <span style="font-weight: bold">CR. 2</span> Survey Plan is approved. (If “No”, a recent survey plan to be submitted to the council for approval)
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
            v-model="dataObj.buildingPlanApproved"
            class="ma-0 pa-0"
          ></v-checkbox>
          <span style="font-weight: bold">CR. 3</span>  Building Plan is approved. (If “No”, follow instructions in CR. 4)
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
            v-model="dataObj.cocAvailable"
            class="ma-0 pa-0"
          ></v-checkbox>
          <span style="font-weight: bold">CR. 4</span>  CoC available. (If “No”, reapply for certified copies from the council/ if CoC not obtained, you may apply for CoC provided the building plan approval is within 3 years/ if not, A fresh building plan must be submitted for approval to obtain CoC - You may do the needful through an officer in the planning division of the council to fast track the process) 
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
            v-model="dataObj.lastSurveyPlanOlder"
            class="ma-0 pa-0"
          ></v-checkbox>
          ⚠️ Is the last survey Plan entered in the deed older than 10 years? If “yes”, a survey and a Boundary Recertification may be required.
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
            v-model="dataObj.sendAllDocumentsToNotary"
            class="ma-0 pa-0"
          ></v-checkbox>
          Send all available documents to the buyer's appointed Notary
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
            v-model="dataObj.sendAllDocumentsToLend"
            class="ma-0 pa-0"
          ></v-checkbox>
          Send all available documents to the Buyer's Lending Institution (Optional)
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
            v-model="dataObj.gsConfirmation"
            class="ma-0 pa-0"
          ></v-checkbox>
          GS confirmation on assessment number discrepancy is required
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
            v-model="dataObj.allDocumentFullfilled"
            class="ma-0 pa-0"
          ></v-checkbox>
          All documentation requirements fullfilled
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
              titleSearchWorkflow?.updatedAt !== 0
                ? titleSearchWorkflow?.updatedAt
                : titleSearchWorkflow?.createdAt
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
      titleSearchWorkflow: {},
      dataObj: {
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
          name: "titleSearch",
        },
      };

      Service.getBuyerAppointments(
        options,
        (response) => {
          if (response.data.length > 0) {
            this.titleSearchWorkflow = response.data[0];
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
      };
      this.listId = null;
    },

    saveDetails() {
      const options = {
        data: {
          pid: this.pid,
          buyerId: this.buyerId,
          sellerId: this.sellerId,
          name: "titleSearch",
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
          name: "titleSearch",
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
