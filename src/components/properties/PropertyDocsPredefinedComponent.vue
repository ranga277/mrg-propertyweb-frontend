<template>
  <div
    v-if="activeTab === tabType.PREDEFINED"
    style="
      display: flex;
      flex-direction: column;
      flex: 1 0 auto;
      border-radius: 10px;
    "
    class="main-v-card-border-color-class mt-2"
  >
    <!-- {{items}} -->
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
                UserRoleEnums.TC
              ]) &&
              ((props.item.status == DocumentStatusEnums.NEW &&
                props.item.received == false) ||
                (props.item.status == DocumentStatusEnums.REJECTED &&
                  props.item.received == true)) && hasEditPropertyAccess(propertyDetailObj)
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
                UserRoleEnums.TC
              ]) &&
              ((props.item.status == DocumentStatusEnums.NEW &&
                props.item.received == true) ||
                (props.item.status == DocumentStatusEnums.REJECTED &&
                  props.item.received == true) ||
                (props.item.status == DocumentStatusEnums.ACCEPTED &&
                  props.item.received == true)) && hasEditPropertyAccess(propertyDetailObj)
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
          > -->
          <!-- <v-btn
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
                UserRoleEnums.TC
              ]) &&
              ((props.item.status == DocumentStatusEnums.NEW &&
                props.item.received == true) ||
                (props.item.status == DocumentStatusEnums.REJECTED &&
                  props.item.received == true) ||
                (props.item.status == DocumentStatusEnums.ACCEPTED &&
                  props.item.received == true)) && hasEditPropertyAccess(propertyDetailObj)
            "
            @click.stop="clearDocument(props.item)"
            >Clear</v-btn
          >
        </div>
      </template>
    </v-data-table>
    <input
      type="file"
      ref="existDocUpload"
      accept="application/pdf,image/jpg,image/jpeg,image/png"
      style="display: none"
      @change="(event) => handleFileUpload(event)"
    />
  </div>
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
</template>

<script>
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
import Service from "@/services/api.service";
import { mapActions } from "vuex";
import EventBus from "@/commons/EventBus";
import { DocumentStatusEnums, UserRoleEnums } from "@/commons/enums";
import CommonFunctions from "@/commons/CommonFunctions";
import PdfViewerDialog from "@/components/mediaViewers/PdfViewerDialog.vue";
import ImageViewerDialog from "@/components/mediaViewers/ImageViewerDialog.vue";
import { mapGetters } from "vuex";

export default {
  data() {
    return {
      UserRoleEnums,
      DocumentStatusEnums,
      primaryColor: ColorVariables.mainTxtColor,
      btnColor: ColorVariables.mainBtnColor,
      itemsPerPage: -1,
      loading: false,
      items: [],
      propertyDocsTableHeaders: [
        {
          title: "",
          key: "docIcon",
          width: "5px",
        },
        {
          title: "Type",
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
      showPdfDialog: false,
      viewItem: {},
      detailObj: {},
      showImageDialog: false,
    };
  },
  created() {},
  watch: {
    propertyDetailObj: function (val) {
      if (Object.keys(val).length > 0) {
        // console.log("propertyDetailObj predefined: ", val);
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
  },
  props: {
    activeTab: String,
    tabType: Object,
    propertyDetailObj: Object,
  },
  computed: {
    ...mapGetters(["getUser", "getUserDetails"]),
  },
  mounted() {
    EventBus.on(
      "close-property-detail-navigation-drawer",
      this.closeNavigationDrawer
    );
    EventBus.on("property-status-change-emitted", this.statusChanged);
  },
  beforeUnmount() {
    EventBus.off(
      "close-property-detail-navigation-drawer",
      this.closeNavigationDrawer
    );
    EventBus.off("property-status-change-emitted", this.statusChanged);
  },

  methods: {
    ...mapActions(["setProcessing"]),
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
    statusChanged(status) {
      this.detailObj.status = status;
    },
    viewDocument(item) {
      this.viewItem = item;
      if (item.mediaType == "image") {
        this.showImageDialog = true;
      } else if (item.mediaType == "pdf") {
        this.showPdfDialog = true;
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
    closeNavigationDrawer() {
      this.items = [];
      this.selectedItem = {};
      this.viewItem = {};
      this.showPdfDialog = false;
      this.detailObj = {};
    },
    clearDocument(document) {
      this.setProcessing(true);
      const options = {
        id: document.documentId,
        data: {},
      };

      Service.clearDocument(
        options,
        (res) => {
          if (res.status == 204) {
            this.Alert.success("Document cleared successfully!", false);
            var index = this.items.findIndex((x) => x.documentId == options.id);
            if (index != -1) {
              this.items[index].accepted = false;
              this.items[index].received = false;
              this.items[index].status = DocumentStatusEnums.NEW;
              this.items[index].remark = "";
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
      this.$refs.existDocUpload.value = null;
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
    selectedRow() {
      console.log("selectedRow");
    },
    uploadDocument(item) {
      this.selectedItem = item;
      this.$refs.existDocUpload.click();
    },
    getDocumentItems(items) {
      this.loading = true;
      var tempArr = [];
      if (items && items.length > 0) {
        tempArr = items.filter((x) => x.predefined == true);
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
  },
};
</script>

<style>
</style>