<template>
  <div>
    <v-row no-gutters class="rowContainerWrapper">
      <v-col cols="12" class="d-flex flex-column ma-0 pa-0">
        <div v-for="item in dataObj.documents" :key="item.name">
          <v-row
            class="rowContainerWrapper"
            style="display: flex; align-items: center"
          >
            <v-checkbox
              v-model="item.value"
              color="red-darken-3"
              hide-details
              density="compact"
              class="ma-0 pa-0"
              readonly
            />
            <div style="font-weight: bold">{{ item.name }}</div>
          </v-row>
          <v-row
            class="rowContainerWrapper"
            style="display: flex; align-items: center; padding-left: 28px"
          >
            <div>{{ item.description }}</div>
          </v-row>
        </div>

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
    <v-alert
      v-model="showMissingDocs"
      v-if="missingDocs && missingDocs.length > 0"
      type="info"
      border="left"
      colored-border
      closable
      class="mb-2"
    >
      <strong>New Document Types Added After The Last Updated Time:</strong>
      <ul>
        <li v-for="doc in missingDocs" :key="doc">{{ doc }}</li>
      </ul>
    </v-alert>

    <v-alert
      v-model="showRemovedDocs"
      v-if="removedDocs && removedDocs.length > 0"
      type="info"
      border="left"
      colored-border
      closable
      class="mb-2"
    >
      <strong>Removed Document Types After The Last Updated Time:</strong>
      <ul>
        <li v-for="doc in removedDocs" :key="doc">{{ doc }}</li>
      </ul>
    </v-alert>

    <v-alert
      v-model="showUrlChangedDocs"
      v-if="urlChangedDocs && urlChangedDocs.length > 0"
      type="info"
      border="left"
      colored-border
      closable
      class="mb-2"
    >
      <strong
        >Documents Types With Documents Uploaded Or Cleared After The Last
        Updated Time:</strong
      >
      <ul>
        <li v-for="doc in urlChangedDocs" :key="doc">{{ doc }}</li>
      </ul>
    </v-alert>
  </div>
  <LoadingComponent :loadingText="'Please Wait...'" :loading="loading" />
</template>

<script>
import Service from "@/services/api.service";
import EventBus from "@/commons/EventBus";
import LoadingComponent from "@/components/alerts/LoadingComponent.vue";
import { PropertyTypeEnums, CommonEnums } from "@/commons/enums";
export default {
  data() {
    return {
      documentWorkflow: {},
      dataObj: {},
      listId: null,
      missingDocs: [],
      removedDocs: [],
      urlChangedDocs: [],
      showMissingDocs: true,
      showRemovedDocs: true,
      showUrlChangedDocs: true,
      documents: [],
      loading: false,
      documentTypeList: [],
    };
  },
  props: {
    pid: String,
    buyerId: String,
    sellerId: String,
    pClass: String,
    // documents: Array,
  },
  created() {
    if (this.pClass == PropertyTypeEnums.APARTMENT)
      this.getCommon(CommonEnums.APARTMENT_ADDITIONAL_DOCUMENTS);
    else if (this.pClass == PropertyTypeEnums.HOUSE)
      this.getCommon(CommonEnums.HOUSE_ADDITIONAL_DOCUMENTS);
    else if (this.pClass == PropertyTypeEnums.LAND)
      this.getCommon(CommonEnums.LAND_ADDITIONAL_DOCUMENTS);
  },
  components: {
    LoadingComponent,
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
    getCommon(type) {
      this.loading = true;
      const options = {
        data: {
          type: type,
        },
      };
      Service.getCommon(
        options,
        (res) => {
          this.documentTypeList = res.data;

          // Remove "Custom" before sorting
          this.documentTypeList = this.documentTypeList.filter(
            (item) => item !== "Custom"
          );
          this.documentTypeList.sort((a, b) => a.localeCompare(b));
          this.getProperty(this.pid);
          this.loading = false;
        },
        (err) => {
          console.log(err);
          this.loading = false;
        }
      );
    },
    getProperty(id) {
      this.loading = true;
      const options = {
        id: id,
        data: {},
      };

      Service.getProperty(
        options,
        (response) => {
          this.documents = response.data.documents;
          this.loading = false;
          this.getDetailLists();
        },
        (error) => {
          this.loading = false;
          this.Alert.error(
            error.response
              ? error.response.data.fault.description
              : "Something went wrong !",
            true
          );
        }
      );
    },
    getDetailLists() {
      this.loading = true;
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
          console.log("INIT____", this.documents, this.documentTypeList);
          this.documentWorkflow = response.data[0];
          this.listId = response.data[0].id;

          this.dataObj = response.data[0].data || {};
          this.dataObj.documents = this.dataObj.documents || [];

          // ✅ Always rebuild dataObj.documents based on documentTypeList
          this.dataObj.documents = this.documents
            .filter((doc) => !doc.type?.endsWith("_NON_TRANSACTIONAL")) // ✅ exclude non-transactional
            .sort((a, b) => a.name.localeCompare(b.name)) // ✅ alphabetical sort by name
            .map((doc) => ({
              name: doc.name,
              description: doc.description,
              value: !!doc.received, // ✅ true/false from received
            }));

          console.log("FINAL DOCUMENTS", this.dataObj.documents);
          this.$emit("data-loaded", this.dataObj);
          this.loading = false;
        },
        (error) => {
          console.log(error);
          this.loading = false;
        }
      );
    },
    resetData() {
      //this.dataObj.documents = this.documentTypeList;
      this.dataObj.documents = this.documentTypeList.map((typeName) => {
        return {
          name: typeName,
          value: false,
        };
      });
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
