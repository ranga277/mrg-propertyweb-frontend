<template>
  <div>
    <v-row no-gutters class="rowContainerWrapper">
      <v-col cols="12" class="d-flex flex-column ma-0 pa-0">
        <v-row
          v-for="item in dataObj.documents"
          :key="item.name"
          class="rowContainerWrapper"
          style="display: flex; align-items: center"
        >
          <v-checkbox
            v-model="item.value"
            color="red-darken-3"
            hide-details
            density="compact"
            class="ma-0 pa-0"
          />
          <div>{{ item.name }}</div>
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
  <LoadingComponent
        :loadingText="'Please Wait...'"
        :loading="loading" />
</template>

<script>
import Service from "@/services/api.service";
import EventBus from "@/commons/EventBus";
import LoadingComponent from "@/components/alerts/LoadingComponent.vue";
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
    this.getProperty(this.pid);
  },
  components: {
    LoadingComponent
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
          console.log("INIT____", this.documents);
          if (response.data.length > 0) {
            this.documentWorkflow = response.data[0];
            this.listId = response.data[0].id;

            this.dataObj = response.data[0].data || {};
            this.dataObj.documents = this.dataObj.documents || [];

            if (this.dataObj.documents.length > 0) {
              const existingDocs = this.dataObj.documents;
              const sourceDocs = this.documents;

              const missingNames = [];
              const removedNames = [];
              const urlChangedNames = [];

              const existingMap = new Map(existingDocs.map((d) => [d.name, d]));

              const updatedDocs = [];
              for (const doc of sourceDocs) {
                const existing = existingMap.get(doc.name);

                const newValue = doc.received;

                if (!existing) {
                  // missing → add
                  updatedDocs.push({
                    name: doc.name,
                    documentUrl: doc.documentUrl,
                    value: newValue,
                  });
                  missingNames.push(doc.name);
                } else {
                  const oldValue = existing.value;
                  if (oldValue !== newValue) {
                    urlChangedNames.push(doc.name);
                  }

                  updatedDocs.push({
                    ...existing,
                    documentUrl: doc.documentUrl,
                    value: newValue,
                  });
                }
              }

              // detect removed docs
              for (const oldDoc of existingDocs) {
                const stillExists = sourceDocs.some(
                  (s) => s.name === oldDoc.name
                );
                if (!stillExists) {
                  removedNames.push(oldDoc.name);
                }
              }

              this.dataObj.documents = updatedDocs;
              this.missingDocs = missingNames;
              this.removedDocs = removedNames;
              this.urlChangedDocs = urlChangedNames;

              console.log("MISSING", this.missingDocs);
              console.log("REMOVED", this.removedDocs);
              console.log("URLCHANGED", this.urlChangedDocs);
            } else {
              // initialize from this.documents
              this.dataObj.documents = this.documents.map((doc) => ({
                name: doc.name,
                documentUrl: doc.documentUrl,
                value:
                  doc.documentUrl && doc.documentUrl.trim() !== ""
                    ? true
                    : false,
              }));
            }
          } else {
            this.resetData();
          }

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
      this.dataObj.documents = this.documents.map((doc) => ({
        name: doc.name,
        documentUrl: doc.documentUrl,
        value: doc.documentUrl && doc.documentUrl.trim() !== "" ? true : false,
      }));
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
