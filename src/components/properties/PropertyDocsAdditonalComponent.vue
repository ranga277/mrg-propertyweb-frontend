<template>
  <div
    v-if="activeTab === tabType.ADDITIONAL"
    style="display: flex; flex-direction: column; flex: 1 0 auto"
  >
    <v-row
      class="rowContainerWrapper mb-2"
      style="display: flex; justify-content: flex-end; flex: 0"
      v-if="
        checkUserPermissions([
          UserRoleEnums.CEO,
          UserRoleEnums.MANAGER,
          UserRoleEnums.BDE,
          UserRoleEnums.STAFF,
          UserRoleEnums.FRANCHISEE,
          UserRoleEnums.TC,
        ]) && hasEditPropertyAccess(propertyDetailObj)
      "
    >
      <v-btn
        @click="openSelectDocument"
        class="main-btn-theme-class mr-2"
        variant="outlined"
        style="font-weight: 600; display: flex; background-color: white"
      >
        <v-icon class="mr-3">mdi-email</v-icon>
        Email Documents
      </v-btn>
      <v-btn
        @click="openDrawerNavigation"
        class="main-btn-theme-class"
        variant="outlined"
        style="font-weight: 600; display: flex; background-color: white"
      >
        <v-icon class="mr-3">mdi-upload</v-icon>
        Upload New Document
      </v-btn>
    </v-row>
    <div
      style="
        display: flex;
        flex-direction: column;
        flex: 1 0 auto;
        border-radius: 10px;
      "
      class="main-v-card-border-color-class mt-2"
    >
      <v-data-table
        style="flex: 1 0 auto; overflow-y: auto; height: 200px"
        :headers="propertyDocsTableHeaders"
        :loading="loading"
        :items="items"
        :fixed-header="true"
        item-value="adGroupID"
        :items-per-page="itemsPerPage"
        class="custom-table"
        @click:row="selectedRow"
        hide-default-footer
      >
        <!-- <template v-slot:[`item.docLink`]="props">
          <div v-for="(item, index) in props.item.docLink" :key="index">
            <a :href="props.item.docLink">{{ item }}</a>
          </div>
        </template> -->
        <template v-slot:[`item.docIcon`]="props">
          <v-img
            width="50"
            v-if="props.item.status == 'NEW' && props.item.received == false"
            src="@/assets/img/emptyDocIcon.svg"
          ></v-img>
          <v-img
            width="50"
            v-else-if="props.item.mediaType == 'pdf'"
            src="@/assets/img/pdfIcon.svg"
          ></v-img>
          <v-img
            width="50"
            v-else-if="props.item.mediaType == 'image'"
            src="@/assets/img/docIcon.svg"
          ></v-img>
        </template>
        <template v-slot:[`item.remark`]="props">
          {{ props.item.remark ? props.item.remark : "---" }}
        </template>
        <template v-slot:[`item.action`]="props">
          <div
            v-if="props"
            style="display: flex; align-items: center; gap: 5%; flex-wrap: wrap"
          >
            <v-btn
              v-if="
                checkUserPermissions([
                  UserRoleEnums.CEO,
                  UserRoleEnums.MANAGER,
                  UserRoleEnums.BDE,
                  UserRoleEnums.FRANCHISEE,
                  UserRoleEnums.TC,
                ]) &&
                ((props.item.status == DocumentStatusEnums.NEW &&
                  props.item.received == false) ||
                  (props.item.status == DocumentStatusEnums.REJECTED &&
                    props.item.received == true)) &&
                hasEditPropertyAccess(propertyDetailObj)
              "
              rounded
              variant="outlined"
              :color="btnColor"
              @click.stop="uploadDocument(props.item)"
              width="100px"
              >Upload</v-btn
            >
            <v-btn
              v-if="
                checkUserPermissions([
                  UserRoleEnums.CEO,
                  UserRoleEnums.MANAGER,
                  UserRoleEnums.BDE,
                  UserRoleEnums.FRANCHISEE,
                  UserRoleEnums.TC,
                  UserRoleEnums.STAFF,
                ]) &&
                ((props.item.status == DocumentStatusEnums.NEW &&
                  props.item.received == true) ||
                  (props.item.status == DocumentStatusEnums.REJECTED &&
                    props.item.received == true) ||
                  (props.item.status == DocumentStatusEnums.ACCEPTED &&
                    props.item.received == true)) &&
                hasEditPropertyAccess(propertyDetailObj)
              "
              rounded
              variant="outlined"
              :color="btnColor"
              width="100px"
              @click.stop="viewDocument(props.item)"
              >View</v-btn
            >
            <!-- <v-btn
              rounded
              variant="outlined"
              :color="btnColor"
              width="100px"
              v-if="
                props.item.status == DocumentStatusEnums.NEW &&
                props.item.received == true
              "
              @click.stop="acceptDocument(props.item)"
              >Verify</v-btn
            >
            <v-btn
              rounded
              variant="outlined"
              :color="primaryColor"
              width="100px"
              v-if="
                props.item.status == DocumentStatusEnums.NEW &&
                props.item.received == true
              "
              @click.stop="rejectDocument(props.item)"
              >Reject</v-btn
            > -->
            <v-btn
              rounded
              variant="outlined"
              :color="primaryColor"
              width="100px"
              v-if="
                checkUserPermissions([
                  UserRoleEnums.CEO,
                  UserRoleEnums.MANAGER,
                  UserRoleEnums.BDE,
                  UserRoleEnums.FRANCHISEE,
                  UserRoleEnums.TC,
                  UserRoleEnums.STAFF,
                ]) &&
                ((props.item.status == DocumentStatusEnums.NEW &&
                  props.item.received == true) ||
                  (props.item.status == DocumentStatusEnums.REJECTED &&
                    props.item.received == true) ||
                  (props.item.status == DocumentStatusEnums.ACCEPTED &&
                    props.item.received == true)) &&
                hasEditPropertyAccess(propertyDetailObj)
              "
              @click.stop="openDeleteConfirmationDialog(props.item)"
              >Delete</v-btn
            >
            <v-btn
              v-if="
                checkUserPermissions([
                  UserRoleEnums.CEO,
                  UserRoleEnums.MANAGER,
                  UserRoleEnums.BDE,
                  UserRoleEnums.FRANCHISEE,
                  UserRoleEnums.TC,
                  UserRoleEnums.STAFF,
                ]) &&
                ((props.item.status == DocumentStatusEnums.NEW &&
                  props.item.received == true) ||
                  (props.item.status == DocumentStatusEnums.REJECTED &&
                    props.item.received == true) ||
                  (props.item.status == DocumentStatusEnums.ACCEPTED &&
                    props.item.received == true)) &&
                hasEditPropertyAccess(propertyDetailObj)
              "
              rounded
              variant="outlined"
              :color="btnColor"
              width="100px"
              @click.stop="downloadDocument(props.item)"
              >Download
            </v-btn>
          </div>
        </template>
      </v-data-table>
    </div>
    <input
      type="file"
      ref="existAdditionalDocUpload"
      accept="application/pdf,image/jpg,image/jpeg,image/png"
      style="display: none"
      @change="(event) => handleFileUpload(event)"
    />
    <PdfViewerDialog
      :title="'View PDF'"
      :viewItem="viewItem"
      :showDialog="showPdfDialog"
      @close-dialog="closePdfDialog"
    />
    <ImageViewerDialog
      :title="'View Image'"
      :viewItem="viewItem"
      :showDialog="showImageDialog"
      @close-dialog="closeImageDialog"
    />
    <v-dialog
      v-model="showDeleteConfirmationDialog"
      persistent
      :overlay="false"
      max-width="500px"
      transition="dialog-transition"
    >
      <v-card>
        <v-card-title class="text-h5">
          <v-col>
            <v-row>
              <span>Delete Document</span>
              <v-spacer></v-spacer>
              <v-btn icon @click="closeDeleteConfirmationDialog">
                <v-icon>mdi-close</v-icon>
              </v-btn>
            </v-row>
          </v-col>
        </v-card-title>
        <v-card-text>
          Are you sure you want to delete this document?
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="primary" @click="closeDeleteConfirmationDialog"
            >Cancel</v-btn
          >
          <v-btn color="error" @click="deleteDocument(selectedDocument)"
            >Yes</v-btn
          >
        </v-card-actions>
      </v-card>
    </v-dialog>
    <v-dialog
      :retain-focus="false"
      v-model="sendEmail"
      persistent
      max-width="500"
    >
      <v-card>
        <v-toolbar color="primaryColor" density="compact" :flat="true">
          <v-toolbar-title>Send Email</v-toolbar-title>
          <v-spacer></v-spacer>
          <v-btn icon="mdi-close" @click="clearDialogBox"></v-btn>
          <!-- <v-icon size="25"  @click="cancel">mdi-close</v-icon> -->
        </v-toolbar>
        <v-card-text class="mt-4 pb-0">
          <v-form ref="addItemRef">
            <v-container>
              <v-checkbox
                color="#B12721"
                v-for="doc in this.items"
                :key="doc.documentId"
                :label="`${doc.name} - ${doc.description}`"
                :value="doc"
                v-model="selectedDocuments"
                hide-details
                density="compact"
              ></v-checkbox>
            </v-container>
          </v-form>
        </v-card-text>

        <v-card-actions class="px-9 pb-4 mt-5">
          <v-btn
            color="#B12721"
            width="200px"
            class="px-4"
            variant="outlined"
            rounded
            @click="clearDialogBox"
          >
            Cancel
          </v-btn>
          <v-spacer></v-spacer>
          <v-btn
            :disabled="!selectedDocuments.length > 0"
            color="#B12721"
            class="px-4"
            width="200px"
            variant="flat"
            rounded
            @click="loadRichText"
          >
            OK
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-dialog
      :retain-focus="false"
      v-model="showRichTextEditorPopupEdit"
      persistent
      max-width="100vw"
      min-height="80vh"
      min-width="52vw"
    >
      <v-card>
        <v-toolbar color="primaryColor" density="compact" :flat="true">
          <v-toolbar-title>Send Email</v-toolbar-title>
          <v-spacer></v-spacer>
          <v-btn icon="mdi-close" @click="clearTextEditorPopupEdit"></v-btn>
          <!-- <v-icon size="25"  @click="cancel">mdi-close</v-icon> -->
        </v-toolbar>
        <v-card-text>
          <v-container
            style="max-height: 450px; overflow-y: auto"
            class="mt-n4 pb-0"
          >
            <v-row class="rowContainerWrapper ma-0 pa-0">
              <v-col>
                <v-row no-gutters class="ma-0 pa-0 mt-0">
                  <v-col cols="12" md="12">
                    <v-row no-gutters>
                      <v-col md="1">
                        <div class="ma-1">
                          <span class="label-text-style"> Primary</span>
                        </div>
                      </v-col>
                      <v-col class="d-flex" md="11">
                        <span class="text-label-style ma-1">:</span>

                        <div style="width: 100%; min-width: 300px">
                          <v-combobox
                            v-model="primaryTo"
                            multiple
                            variant="underlined"
                            chips
                            closable-chips
                            hide-selected
                            hide-details
                            density="compact"
                          >
                          </v-combobox>
                        </div>
                      </v-col>
                    </v-row>

                    <v-row no-gutters class="ma-0 pa-0 mt-1 ml-1">
                      <v-col cols="1" md="1">
                        <div>
                          <span class="label-text-style"> CC</span>
                        </div>
                      </v-col>
                      <v-col class="d-flex" cols="11" md="11">
                        <span class="label-text-style">:</span>
                        <div class="ml-1" style="width: 100%; min-width: 300px">
                          <v-combobox
                            v-model="ccTo"
                            multiple
                            variant="underlined"
                            chips
                            closable-chips
                            hide-selected
                            hide-details
                            density="compact"
                          >
                          </v-combobox>
                        </div>
                      </v-col>
                    </v-row>

                    <v-row no-gutters class="ma-0 pa-0 mt-1 ml-1">
                      <v-col cols="1" md="1">
                        <div>
                          <span class="label-text-style"> Subject</span>
                        </div>
                      </v-col>
                      <v-col class="d-flex align-center" cols="11" md="11">
                        <span class="label-text-style">:</span>
                        <div class="ml-1" style="width: 100%">
                          <!-- {{ this.propertyDetailObj.landAreaPerch }} -->

                          <v-text-field
                            v-model="emailSubject"
                            hide-details
                            variant="underlined"
                            density="compact"
                            class="pa-0"
                          ></v-text-field>
                        </div>
                      </v-col>
                    </v-row>
                    <v-row no-gutters class="ma-0 pa-0 mt-1">
                      <v-col cols="12" md="12">
                        <v-row>
                          <v-col cols="1" md="1">
                            <v-icon left small class="ml-3"
                              >mdi-paperclip</v-icon
                            >
                          </v-col>
                          <v-col class="d-flex align-center" cols="11" md="11">
                            <span class="label-text-style">:</span>
                            <div
                              style="
                                min-height: 40px;
                                padding: 4px;
                                width: 100%;
                              "
                              class="ml-1"
                            >
                              <!-- <v-combobox
  v-model="selectedDocuments"
  :items="selectedDocuments"
  item-title="name"
  item-value="name"
  multiple
  variant="underlined"
  chips
  closable-chips
  hide-selected
  hide-details
  density="compact">
</v-combobox> -->
                              <v-chip
                                v-for="(file, index) in selectedDocuments"
                                :key="index"
                                class="pa-1"
                                color="primary"
                              >
                                {{ file.name }}
                                <v-icon
                                  @click="removeFile(index)"
                                  class="ml-2"
                                  color="blue"
                                  >mdi-close</v-icon
                                >
                              </v-chip>
                            </div>
                          </v-col>
                        </v-row>
                      </v-col>
                    </v-row>
                  </v-col>
                </v-row>

                <v-row style="display: flex; flex: 1 0 auto; margin-top: 0">
                  <v-col cols="12" md="12">
                    <TipTap
                      v-model="editorHtml"
                      :readOnlyEditor="false"
                      @update:text="editorText = $event"
                    />
                  </v-col>
                </v-row>
              </v-col>
            </v-row>
          </v-container>
        </v-card-text>

        <v-card-actions class="px-9 pb-4 mt-0">
          <v-btn
            color="#B12721"
            width="200px"
            class="px-4"
            variant="outlined"
            rounded
            @click="clearTextEditorPopupEdit"
          >
            Cancel
          </v-btn>
          <v-spacer></v-spacer>

          <v-btn
            :disabled="!selectedDocuments.length > 0 || !primaryTo.length > 0"
            color="#B12721"
            class="px-4"
            width="200px"
            variant="flat"
            rounded
            @click="saveChangesEmail"
          >
            Send
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
  <!-- <RichTextEditorPopup
      v-model="showRichTextEditorPopupEdit"
      :documentType="RichTextEditorEnums.DOCUMENT_VIEW"
      :items="selectedItems"
      @save="handleSaveAgreement"
    /> -->

  <LoadingComponent :loadingText="'Please Wait...'" :loading="loading2" />
</template>

<script>
import EventBus from "@/commons/EventBus";
import Service from "@/services/api.service";
import CommonFunctions from "@/commons/CommonFunctions";
import { DocumentStatusEnums } from "@/commons/enums";
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
import { mapActions } from "vuex";
import PdfViewerDialog from "@/components/mediaViewers/PdfViewerDialog.vue";
import ImageViewerDialog from "@/components/mediaViewers/ImageViewerDialog.vue";
import { mapGetters } from "vuex";
import { UserRoleEnums } from "@/commons/enums";
import LoadingComponent from "@/components/alerts/LoadingComponent.vue";
// import RichTextEditorPopup from "@/components/properties/CommunicationTrail/popups/RichTextEditorPopup.vue";
import { RichTextEditorEnums } from "@/commons/enums";
import TipTap from "@/components/TipTap.vue";

export default {
  data() {
    return {
      RichTextEditorEnums,
      UserRoleEnums,
      showImageDialog: false,
      DocumentStatusEnums,
      itemsPerPage: -1,
      primaryColor: ColorVariables.mainTxtColor,
      btnColor: ColorVariables.mainBtnColor,
      loading: false,
      loading2: false,
      sendEmail: false,
      agentEmail: "",
      items: [],
      primaryTo: [],
      ccTo: [],
      selectedDocuments: [],
      emailRules: [
        (v) => !!v || "*Required",
        (v) =>
          /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(v) ||
          "Please enter a valid email",
      ],
      propertyDocsTableHeaders: [
        {
          title: "",
          key: "docIcon",
          width: "5px",
        },
        {
          title: "Name",
          key: "name",
        },
        {
          title: "Description",
          key: "description",
          width: "300px",
        },
        {
          title: "State",
          key: "status",
        },
        {
          title: "Remarks",
          key: "remark",
          minWidth: "300px",
        },
        {
          title: "Action",
          key: "action",
        },
      ],
      selectedItem: {},
      detailObj: {},
      showPdfDialog: false,
      viewItem: {},
      showDeleteConfirmationDialog: false,
      selectedDocument: {},
      selectedItems: "",
      showRichTextEditorPopupEdit: false,
      editorHtml: "",
      editorText: "",
      emailSubject: "",
      signature: "",
    };
  },
  created() {},
  watch: {
    propertyDetailObj: function (val) {
      if (Object.keys(val).length > 0) {
        // console.log("propertyDetailObj additional: ", val);
        this.detailObj = val;
        this.getDocumentItems(val.documents);
      } else {
        this.detailObj = {};
      }
    },
  },
  components: {
    PdfViewerDialog,
    ImageViewerDialog,
    LoadingComponent,
    // RichTextEditorPopup,
    TipTap,
  },
  props: {
    activeTab: String,
    tabType: Object,
    propertyDetailObj: Object,
  },
  mounted() {
    EventBus.on("new-document-upload-data-emitted", this.newDocAdded);
    EventBus.on(
      "close-property-detail-navigation-drawer",
      this.closeNavigationDrawer
    );
    EventBus.on(
      "transfer-images-updation-details-to-other-property-detail-component",
      this.updationDone
    );
    EventBus.on(
      "transfer-videos-updation-details-to-other-property-detail-component",
      this.updationDoneVideos
    );
    EventBus.on("property-status-change-emitted", this.statusChanged);
  },
  beforeUnmount() {
    EventBus.off("new-document-upload-data-emitted", this.newDocAdded);
    EventBus.off(
      "close-property-detail-navigation-drawer",
      this.closeNavigationDrawer
    );
    EventBus.off(
      "transfer-images-updation-details-to-other-property-detail-component",
      this.updationDone
    );
    EventBus.off(
      "transfer-videos-updation-details-to-other-property-detail-component",
      this.updationDoneVideos
    );
    EventBus.off("property-status-change-emitted", this.statusChanged);
  },

  computed: {
    ...mapGetters(["getUser", "getUserDetails"]),
    // show: {
    //   get() {
    //     return this.$attrs.modelValue;
    //   },
    //   set(value) {
    //     this.$emit("update:modelValue", value);
    //   },
    // },
  },

  methods: {
    ...mapActions(["setProcessing"]),
    initializeGapi() {
      console.log("Calling initializeGapi>>>>>>>");
      // Check if the user is already logged in
      if (sessionStorage.getItem("loggedIn") == "true") {
        this.$emit("logged-in", "true");
        console.log("User is already signed in");
        return this.getCalendarsList();
      }

      // If GAPI is already initialized, attempt to sign in
      if (Service.initialized) {
        return Service.signIn(
          () => {
            this.$emit("logged-in", "true"); // Call your method AFTER successful sign-in
            this.getCalendarsList(); // Then call getCalendarsList()
          },
          (error) => console.error("Sign-in error:", error)
        );
      }
    },
    hasEditPropertyAccess(propertyDetailObj) {
      if (
        Object.keys(propertyDetailObj).length > 0 &&
        this.checkUserPermissions([UserRoleEnums.BDE, UserRoleEnums.FRANCHISEE])
      ) {
        if (this.getUserDetails.transactionType == "RENT") {
          if (propertyDetailObj.rentAgentId == this.getUser.id) {
            return true;
          } else {
            return false;
          }
        } else if (this.getUserDetails.transactionType == "SELL") {
          if (propertyDetailObj.sellAgentId == this.getUser.id) {
            return true;
          } else {
            return false;
          }
        }
      } else {
        if (Object.keys(propertyDetailObj).length > 0) {
          return true;
        } else {
          return false;
        }
      }
    },
    checkUserPermissions(permission) {
      return CommonFunctions.checkUserPermissions(this.getUser, permission);
    },
    viewDocument(item) {
      console.log(item);
      this.viewItem = item;
      if (item.mediaType == "image") {
        this.showImageDialog = true;
      } else if (item.mediaType == "pdf") {
        this.showPdfDialog = true;
      }
    },
    async downloadDocument(item) {
      console.log("itemDownload", item);
      try {
        const response = await fetch(item.documentUrlOriginal, {
          mode: "cors",
        });

        if (!response.ok) {
          throw new Error(`Failed to fetch ${item.name}`);
        }

        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `${item.name || "download"}`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
      } catch (error) {
        console.error(`Error downloading ${item.name}:`, error);
      }
    },
    closeImageDialog() {
      this.showImageDialog = false;
      this.viewItem = {};
    },
    closePdfDialog() {
      this.showPdfDialog = false;
      this.viewItem = {};
    },
    statusChanged(status) {
      this.detailObj.status = status;
    },
    updationDoneVideos(items) {
      this.detailObj.attachedVideos = items;
    },
    updationDone(items) {
      this.detailObj.attachedPhotos = items;
    },
    closeNavigationDrawer() {
      this.items = [];
      this.selectedItem = {};
      this.detailObj = {};
    },
    openDeleteConfirmationDialog(item) {
      this.selectedDocument = item;
      this.showDeleteConfirmationDialog = true;
    },
    closeDeleteConfirmationDialog() {
      this.selectedDocument = null;
      this.showDeleteConfirmationDialog = false;
    },
    deleteDocument(document) {
      this.setProcessing(true);
      const options = {
        id: document.documentId,
        data: {},
      };

      Service.deleteDocument(
        options,
        (res) => {
          if (res.status == 204) {
            this.Alert.success("Document deleted successfully!", false);
            this.items = this.items.filter((x) => x.documentId != options.id);
            console.log("items: ", this.items);
            EventBus.emit(
              "transfer-document-updation-details-to-other-property-detail-component",
              this.items
            );
            this.setProcessing(false);
            this.closeDeleteConfirmationDialog();
          }
        },
        (err) => {
          console.log(err);
          this.setProcessing(false);
          this.closeDeleteConfirmationDialog();
          this.Alert.error(
            err.response
              ? err.response.data.fault.description
              : "Something went wrong !",
            true
          );
        }
      );
    },
    rejectDocument(document) {
      this.setProcessing(true);
      const options = {
        id: document.documentId,
        data: {
          remark: "not clear",
        },
      };

      Service.rejectDocument(
        options,
        (res) => {
          if (res.data) {
            this.Alert.success("Document rejected successfully!", false);
            var index = this.items.findIndex((x) => x.documentId == options.id);
            if (index != -1) {
              this.items[index].accepted = false;
              this.items[index].status = DocumentStatusEnums.REJECTED;
              this.items[index].remark = options.data.remark;
              EventBus.emit(
                "transfer-document-updation-details-to-other-property-detail-component",
                this.items
              );
            }
            this.setProcessing(false);
          }
        },
        (err) => {
          console.log(err);
          this.setProcessing(false);
          this.Alert.error(
            err.response
              ? err.response.data.fault.description
              : "Something went wrong !",
            true
          );
        }
      );
    },
    acceptDocument(document) {
      this.setProcessing(true);
      const options = {
        id: document.documentId,
        data: {},
      };

      Service.acceptDocument(
        options,
        (res) => {
          if (res.data) {
            this.Alert.success("Document accepted successfully!", false);
            var index = this.items.findIndex((x) => x.documentId == options.id);
            if (index != -1) {
              this.items[index].accepted = true;
              this.items[index].status = DocumentStatusEnums.ACCEPTED;
              EventBus.emit(
                "transfer-document-updation-details-to-other-property-detail-component",
                this.items
              );
            }
            this.setProcessing(false);
          }
        },
        (err) => {
          console.log(err);
          this.setProcessing(false);
          this.Alert.error(
            err.response
              ? err.response.data.fault.description
              : "Something went wrong !",
            true
          );
        }
      );
    },
    getMediaType(file) {
      return CommonFunctions.getMediaType(file);
    },
    uploadDocument(item) {
      this.selectedItem = item;
      this.$refs.existAdditionalDocUpload.click();
    },

    handleFileUpload(e) {
      var files = e.target.files || e.dataTransfer.files;

      if (!files.length) return;
      const element = files[0];
      const reader = new FileReader();
      reader.onload = () => {
        console.log(element);
        if (CommonFunctions.isAllowedMediaType(element, "PROPERTY_DOCUMENT"))
          this.replaceImage(element, this.selectedItem);
        else
          this.Alert.error(
            "Only support for ( image/png, image/jpg, image/jpeg, image/webp, application/pdf )",
            true
          );
      };
      reader.readAsDataURL(element);
      this.$refs.existAdditionalDocUpload.value = null;
    },
    replaceImage(document, selectedItem) {
      this.setProcessing(true);
      let formData = new FormData();
      if (document) {
        formData.append("file", document);
        formData.append("mediaType", this.getMediaType(document));
      }
      const options = {
        data: formData,
        id: selectedItem.documentId,
      };
      Service.uploadForExistDocument(
        options,
        (response) => {
          if (response.status === 200) {
            this.Alert.success("Document uploaded successfully!", false);
            var obj = response.data;
            const options = {
              isThumb: true,
              id: response.data.documentId,
            };
            const optionsOriginal = {
              isThumb: false,
              id: response.data.documentId,
            };
            obj.documentUrl =
              Service.getMedia(options) + "&random=" + Math.random();
            obj.documentUrlOriginal =
              Service.getMedia(optionsOriginal) + "&random=" + Math.random();

            var index = this.items.findIndex((x) => x.documentId == options.id);
            if (index != -1) {
              this.items[index] = obj;
              EventBus.emit(
                "transfer-document-updation-details-to-other-property-detail-component",
                this.items
              );
            }
            this.selectedItem = {};
            this.setProcessing(false);
            obj = {};
          }
        },
        (error) => {
          this.setProcessing(false);
          this.Alert.error(
            error.response
              ? error.response.data.fault.description
              : "Something went wrong !",
            true
          );
        }
      );
    },
    newDocAdded(item) {
      var element = item;
      const options = {
        isThumb: true,
        id: element.documentId,
      };
      const optionsOriginal = {
        isThumb: false,
        id: element.documentId,
      };
      element.documentUrl = element.received
        ? Service.getMedia(options) + "&random=" + Math.random()
        : "";
      element.documentUrlOriginal = element.received
        ? Service.getMedia(optionsOriginal) + "&random=" + Math.random()
        : "";
      this.items.push(element);
      // var arr = JSON.parse(JSON.stringify(this.items));
      // console.log("Arr: ", arr);
      EventBus.emit(
        "transfer-document-updation-details-to-other-property-detail-component",
        this.items
      );
      this.getDocumentItems(this.items);
      element = {};
    },
    openDrawerNavigation() {
      var obj = JSON.parse(JSON.stringify(this.detailObj));
      EventBus.emit("open-drawer-new-document-upload", obj);
    },
    selectedRow() {
      console.log("selectedRow");
    },
    getDocumentItems(items) {
      this.loading = true;
      var tempArr = [];
      if (items && items.length > 0) {
        tempArr = items.filter((x) => x.predefined == false);
        tempArr.forEach((element) => {
          const options = {
            isThumb: true,
            id: element.documentId,
          };
          const optionsOriginal = {
            isThumb: false,
            id: element.documentId,
          };
          element.documentUrl = element.received
            ? Service.getMedia(options) + "&random=" + Math.random()
            : "";
          element.documentUrlOriginal = element.received
            ? Service.getMedia(optionsOriginal) + "&random=" + Math.random()
            : "";
        });
        tempArr.sort(function (a, b) {
          return b.createdAt - a.createdAt;
        });
      }
      this.items = tempArr;
      this.loading = false;
    },
    loadRichText() {
      const loggedIn = sessionStorage.getItem("loggedIn") === "true";
      if (!loggedIn) {
        EventBus.emit("alert", {
          type: "warning",
          message: "You are not logged into your Gmail account.",
          toastId: "00003",
        });
        this.initializeGapi();
      } else {
        this.showRichTextEditorPopupEdit = true;
        this.sendEmail = false;
      }
    },

    async saveChangesEmail() {
      this.loading2 = true;
      // this.primaryTo.push(this.agentEmail);
      console.log("login user Email", sessionStorage.getItem("userEmail"));

      this.userEmail = sessionStorage.getItem("userEmail")
        ? sessionStorage.getItem("userEmail")
        : null;

      if (this.userEmail) {
        if (!this.signature) {
          await this.fetchSignature();
        }

        this.emailTempalteDetailBody =
          this.editorHtml + `<p>Regards,<br/>${this.signature}</p>`;
        console.log(this.emailTempalteDetailBody);

        const boundary = "boundary_string";
        const email = [
          "To: " + this.primaryTo.join(", "),
          "From:" + this.userEmail,
          "Cc:" + this.ccTo.join(","),
          "Subject:" + this.emailSubject,
          "MIME-Version: 1.0",
          // "Content-Type: text/html; charset=UTF-8",
          "Content-Type: multipart/mixed; boundary=" + boundary,
          "",
          "--" + boundary,
          "Content-Type: text/html; charset=UTF-8",
          "",
          this.emailTempalteDetailBody,
        ];
        console.log(email);
        //ad content attachments attach
        if (this.selectedDocuments.length > 0) {
          for (let i = 0; i < this.selectedDocuments.length; i++) {
            const attachment = this.selectedDocuments[i];
            try {
              const response = await fetch(attachment.documentUrlOriginal);
              const blob = await response.blob();

              // Get extension from MIME type, fallback to 'jpg'
              const ext = blob.type.split("/")[1] || "pdf";
              const filename = `${attachment.name}.${ext}`;

              const base64Content = await this.blobToBase64(blob);

              email.push(
                "--" + boundary,
                `Content-Type: ${blob.type}; name="${filename}"`,
                "Content-Transfer-Encoding: base64",
                `Content-Disposition: attachment; filename="${filename}"`,
                "",
                base64Content
              );
            } catch (error) {
              this.loading2 = false;
              console.error("Error fetching or converting file:", error);
              EventBus.emit("showToast", {
                type: "error",
                message: "Failed to process attachments.",
                toastId: "00004",
              });
              return;
            }
          }
        }

        // Join the email parts into a single string
        email.push("--" + boundary + "--");
        const emailString = email.join("\n");
        console.log(emailString);

        // Encode email in Base64 URL-safe format
        const base64EncodedEmail = btoa(
          unescape(encodeURIComponent(emailString))
        )
          .replace(/\+/g, "-")
          .replace(/\//g, "_")
          .replace(/=+$/, "");

        const options = {
          data: JSON.stringify({
            raw: base64EncodedEmail,
          }),
        };
        // EventBus.emit("showToast", {
        //   type: "loading",
        //   message: "Sending email...",
        //   toastId: "00001",
        // });

        Service.sendEmail(
          options,
          (response) => {
            this.loading2 = false;
            // EventBus.emit("showToast", {
            //   type: "update",
            //   message: "Email sent! " + response.data.labelIds[0],
            //   toastId: "00001",
            //   updateTo: "success",
            //   autoClose: 5000,
            // });
            EventBus.emit("showToast", {
              type: "success",
              message: "Email sent!",
              toastId: response.data.labelIds[0],
            });
            this.emailTempalteDetailBody = "";

            this.sendEmail = false;

            this.clearTextEditorPopupEdit();
          },
          (error) => {
            this.loading2 = false;
            EventBus.emit("showToast", {
              type: "error",
              message: error,
              toastId: "00004",
            });
            // EventBus.emit("showToast", {
            //   type: "update",
            //   message: error,
            //   toastId: "00001",
            //   updateTo: "error",
            //   autoClose: 5000,
            // });
            console.log("Error creating event:", error);
          }
        );
      } else {
        this.loading2 = false;
        EventBus.emit("alertt", {
          type: "warning",
          message: "You are not logged into your Gmail account.",
          toastId: "00003",
        });
      }
    },
    blobToBase64(blob) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
          // remove `data:*/*;base64,` header
          const base64 = reader.result.split(",")[1];
          resolve(base64);
        };
        reader.onerror = reject;
        reader.readAsDataURL(blob);
      });
    },
    clearDialogBox() {
      this.sendEmail = false;
      this.agentEmail = "";
      this.selectedDocuments = [];
    },
    removeFile(index) {
      this.selectedDocuments.splice(index, 1);
    },
    sendEmailtest() {
      console.log(this.editorText);
      console.log(this.editorHtml);
    },
    openSelectDocument() {
      const loggedIn = sessionStorage.getItem("loggedIn") === "true";
      if (!loggedIn) {
        EventBus.emit("alert", {
          type: "warning",
          message: "You are not logged into your Gmail account.",
          toastId: "00003",
        });
        this.initializeGapi();
      }
      this.sendEmail = true;
    },
    clearTextEditorPopupEdit() {
      this.showRichTextEditorPopupEdit = false;
      (this.primaryTo = []),
        (this.ccTo = []),
        (this.editorText = ""),
        (this.editorHtml = "");
      this.selectedDocuments = [];
    },
    async fetchSignature() {
      try {
        const signature = await new Promise((resolve, reject) => {
          Service.fetchSignature(
            {},
            (response) => {
              const signatureText = response.data.sendAs[0].signature;
              this.signature = signatureText;
              resolve(signatureText);
            },
            (error) => {
              EventBus.emit("showToast", {
                type: "error",
                message: "Error fetching signature: " + error,
                toastId: "00003",
              });
              console.error("Error fetching signature:", error);
              reject(error);
            }
          );
        });

        // Optional: do something after it's loaded
        console.log("Signature loaded:", signature);
      } catch (error) {
        console.error("Error fetching signature:", error);
      }
    },
  },
};
</script>

<style scoped>
.upload-area,
.thumbnails {
  height: 400px;
  display: flex;
  justify-content: center;
  flex-direction: column;
  align-items: center;
}

.file-drop-area {
  border: 1px dashed #3a4750;
  background-color: #fbfbfb;
  border-radius: 10px;
  padding: 20px;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
<style>
.customNavigationDrawer .v-navigation-drawer__content {
  display: flex !important;
  flex-direction: column !important;
  flex: 1 !important;
}
.label-text-style {
  font-size: 14px;
  font-weight: bold;
}
</style>
