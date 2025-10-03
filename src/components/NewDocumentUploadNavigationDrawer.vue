<template>
  <v-navigation-drawer
    class="customNavigationDrawer navigation-drawer-background-class"
    v-model="drawerNewDocument"
    location="right"
    width="500"
    style="display: flex; flex-direction: column"
    app
    temporary
    persistent
  >
    <v-row
      class="rowContainerWrapper pa-2"
      style="
        display: flex;
        gap: 10px;
        flex: 0;
        align-items: center;
        font-weight: bold;
        border-bottom: 1px solid #cbcbcb;
      "
    >
      <v-icon @click="closeNaviationDrawerNewDocument"> mdi-close </v-icon>
      <div class="main-txt-color-class" style="font-size: 18px">
        Upload New Documents
      </div>
    </v-row>
    <v-row class="rowContainerWrapper" style="flex: 0">
      <v-col style="display: flex; flex-direction: column; gap: 10px">
        <div>Document Type</div>
        <div
          style="
            display: flex;
            flex-direction: row;
            gap: 10px;
            justify-content: center;
            align-items: center;
          "
        >
          <v-select
            v-model="documentType"
            hide-details
            density="compact"
            variant="outlined"
            :items="documentTypeList"
            placeholder="Select Type"
            bg-color="white"
          >
          </v-select>
          <div
            v-if="checkUserPermissions([UserRoleEnums.CEO])"
            @click="addNewItem('Document Type')"
            style="display: flex"
          >
            <v-icon :color="primaryColor" class="mr-2" style="cursor: pointer"
              >mdi-plus</v-icon
            >
          </div>
        </div>
        <div
          v-if="
            documentType === 'Non Transactional Document' ||
            documentType === 'Additional Transactional Document'
          "
        >
          Document Name
        </div>
        <v-text-field
          v-if="
            documentType === 'Non Transactional Document' ||
            documentType === 'Additional Transactional Document'
          "
          placeholder="Document Name"
          density="compact"
          variant="outlined"
          hide-details
          bg-color="white"
          v-model="documentName"
        ></v-text-field>
        <div>Document Description</div>
        <v-text-field
          placeholder="Document Description"
          density="compact"
          variant="outlined"
          hide-details
          bg-color="white"
          v-model="description"
        ></v-text-field>
      </v-col>
    </v-row>
    <v-row
      class="rowContainerWrapper"
      style="flex: 1 0 auto; height: 100px; overflow-y: auto"
    >
      <v-col>
        <div
          class="py-0 text-center upload-area"
          style="
            height: 300px;
            border: 4px dashed black;
            border-radius: 10px;
            background-color: white;
          "
        >
          <div
            class="file-drop-area"
            style="
              display: flex;
              justify-content: center;
              align-items: center;
              height: 100%;
            "
            :class="{ dragging: dragging }"
            @dragover.prevent="onDragOver"
            @dragleave.prevent="onDragLeave"
            @drop.prevent="onDrop"
          >
            <v-progress-circular
              v-if="loading"
              size="60"
              color="#0b7a89"
              indeterminate
            ></v-progress-circular>

            <div
              v-else-if="!loading && url"
              style="
                display: flex;
                flex-direction: column;
                align-items: center;
                flex: 1 0 auto;
              "
            >
              <v-img
                width="100"
                v-if="file && file.type == 'application/pdf'"
                src="@/assets/PdfFileIcon.png"
              >
              </v-img>
              <v-img
                width="100"
                v-else-if="
                  file &&
                  (file.type == 'image/png' ||
                    file.type == 'image/jpg' ||
                    file.type == 'image/jpeg')
                "
                :src="url"
              >
              </v-img>
              <div
                class="mt-2"
                style="
                  display: flex;
                  gap: 3%;
                  align-items: center;
                  justify-content: center;
                  width: 100%;
                "
              >
                {{ file ? file.name : "---" }}
                <div style="background-color: #b12721de; border-radius: 50px">
                  <v-icon @click="removeFile" size="20" :color="'white'"
                    >mdi-close</v-icon
                  >
                </div>
              </div>
            </div>
            <div
              v-if="url == ''"
              class="drop-message"
              style="display: flex; flex-direction: column; align-items: center"
            >
              <v-icon size="60"> mdi-upload </v-icon>
              <p>Drag and drop files here</p>
              <v-btn
                variant="outlined"
                :color="btnColor"
                width="200px"
                style="background-color: white"
                @click="selectFiles"
                >Browse</v-btn
              >
              <input
                ref="fileInputAddDocument"
                type="file"
                style="display: none"
                @change="onFileChange"
              />
            </div>
          </div>
        </div>
      </v-col>
    </v-row>
    <div
      class="pa-3 list-wrapper-background-color"
      style="border-top: 1px solid #cbcbcb"
    >
      <div
        style="
          display: flex;
          align-items: center;
          justify-content: center;
          height: 100%;
        "
      >
        <v-btn
          variant="outlined"
          :color="btnColor"
          width="200px"
          style="background-color: white; font-weight: bold"
          @click="addDocument"
          :disabled="loading2"
          >Add Document</v-btn
        >
      </div>
    </div>
  </v-navigation-drawer>
  <v-dialog v-model="showFeatureExistsConfirmDialog" max-width="500px">
    <v-card class="pa-2" style="border-radius: 5px">
      <v-col
        class="colContainerWrapper d-flex align-center justify-center pt-2"
        style="flex: 0"
      >
        <div
          class="mb-5"
          style="font-size: 18px; display: flex; font-weight: bold"
        >
          Already exsists in {{ ExistingFeature }}!
        </div>
        <div
          class="mb-5"
          style="font-size: 14px; display: flex; text-align: center"
        >
          <!-- This will also create a land property record using the data you entered.  -->
          Would you like to continue?
        </div>
        <v-row
          class="rowContainerWrapper d-flex align-center justify-center"
          style="flex: 0"
        >
          <v-btn
            color="white"
            class="warning-button pl-8 pr-8 mx-2"
            @click="closeFeatureExistsConfirmDialog"
          >
            Cancel
          </v-btn>
          <v-btn
            color="white"
            class="active-button pl-8 pr-8 mx-2"
            @click="confirmFeatureExistsConfirmDialog"
          >
            Confirm
          </v-btn>
        </v-row>
      </v-col>
    </v-card>
  </v-dialog>
  <AddItemDialog
    :addItemObj="addItemObj"
    :viewDialog="viewDialog"
    @cancel-clicked="closeAddItem"
    @confirm-clicked="pushAddItem"
  />
  <LoadingComponent :loadingText="'Please Wait...'" :loading="loading2" />
</template>

<script>
import LoadingComponent from "@/components/alerts/LoadingComponent.vue";
import AddItemDialog from "@/components/AddItemDialogComponent.vue";
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
import CommonFunctions from "@/commons/CommonFunctions";
import { mapGetters } from "vuex";
import { PropertyTypeEnums, UserRoleEnums, CommonEnums } from "@/commons/enums";
import EventBus from "@/commons/EventBus";
import Service from "@/services/api.service";
import { mapActions } from "vuex";

export default {
  data() {
    return {
      primaryColor: ColorVariables.mainTxtColor,
      UserRoleEnums,
      drawerNewDocument: false,
      dragging: false,
      loading: false,
      loading2: false,
      btnColor: ColorVariables.mainBtnColor,
      documentType: "",
      documentName: "",
      description: "",
      file: null,
      url: "",
      detailObj: {},
      viewDialog: false,
      addItemObj: {},
      showFeatureExistsConfirmDialog: false,
      featureExistsData: {},
      ExistingFeature: "",
      documentTypeList: [],
    };
  },
  components: {
    LoadingComponent,
    AddItemDialog,
  },
  computed: {
    ...mapGetters(["getUser", "getUserDetails"]),
  },
  created() {},
  methods: {
    ...mapActions(["setProcessing"]),
    updationDone(items) {
      this.detailObj.attachedPhotos = items;
    },
    updationDoneVideos(items) {
      this.detailObj.attachedVideos = items;
    },
    addDocument() {
      if (this.documentType && this.description) this.createDocument(this.file);
      else this.Alert.error("Document name, description required!", true);
    },
    removeFile() {
      this.file = null;
      this.url = "";
    },
    closeNaviationDrawerNewDocument() {
      this.resetData();
    },
    openDrawer(detailObj) {
      this.detailObj = JSON.parse(JSON.stringify(detailObj));
      this.drawerNewDocument = true;
      console.log("created_DETAILOBJ", this.detailObj);
      if (this.detailObj.propertyClass == PropertyTypeEnums.APARTMENT)
        this.getCommon("ADD", CommonEnums.APARTMENT_ADDITIONAL_DOCUMENTS);
      else if (this.detailObj.propertyClass == PropertyTypeEnums.HOUSE)
        this.getCommon("ADD", CommonEnums.HOUSE_ADDITIONAL_DOCUMENTS);
      else if (this.detailObj.propertyClass == PropertyTypeEnums.LAND)
        this.getCommon("ADD", CommonEnums.LAND_ADDITIONAL_DOCUMENTS);
    },
    onDragOver() {
      this.dragging = true;
    },
    onDragLeave() {
      this.dragging = false;
    },
    onDrop(e) {
      this.dragging = false;
      this.loading = true;
      const droppedFiles = e.target.files || e.dataTransfer.files;
      if (!droppedFiles.length) return;
      const element = droppedFiles[0];
      const reader = new FileReader();
      reader.onload = () => {
        if (CommonFunctions.isAllowedMediaType(element, "PROPERTY_DOCUMENT")) {
          this.file = element;
          this.url = URL.createObjectURL(element);
        } else {
          this.Alert.error(
            "Only support for ( image/png, image/jpg, image/jpeg, image/webp, application/pdf )",
            true
          );
        }
      };
      reader.readAsDataURL(element);
      this.$refs.fileInputAddDocument.value = null;
    },
    selectFiles() {
      // console.log("Select file");
      this.$refs.fileInputAddDocument.click();
    },
    async onFileChange(e) {
      this.loading = true;
      var files = e.target.files || e.dataTransfer.files;

      if (!files.length) return;
      const element = files[0];
      const reader = new FileReader();
      reader.onload = () => {
        if (CommonFunctions.isAllowedMediaType(element, "PROPERTY_DOCUMENT")) {
          this.file = element;
          this.url = URL.createObjectURL(element);
        } else {
          this.Alert.error(
            "Only support for ( image/png, image/jpg, image/jpeg, image/webp, application/pdf )",
            true
          );
        }

        this.loading = false;
      };
      reader.readAsDataURL(element);
      this.$refs.fileInputAddDocument.value = null;
    },
    getMediaType(file) {
      return CommonFunctions.getMediaType(file);
    },
    resetData() {
      this.drawerNewDocument = false;
      this.documentType = "";
      this.documentName = "";
      this.description = "";
      this.file = null;
      this.url = "";
      this.detailObj = {};
    },
    getDocumentType(detailObj) {
      return CommonFunctions.getDocumentType(detailObj);
    },
    createDocument(file) {
      this.loading2 = true;
      this.setProcessing(true);
      let formData = new FormData();
      formData.append("referenceId", this.detailObj.pid);
      if (
        this.documentType === "Non Transactional Document" ||
        this.documentType === "Additional Transactional Document"
      ) {
        formData.append("name", this.documentName);
      } else {
        formData.append("name", this.documentType);
      }
      formData.append("description", this.description);
      if (file) {
        formData.append("file", file);
        formData.append("mediaType", this.getMediaType(file));
      }
      if (
        this.documentType === "Non Transactional Document"
      ) {
        formData.append(
          "type",
          this.getDocumentType(this.detailObj) + "_NON_TRANSACTIONAL"
        );
      } else {
        formData.append("type", this.getDocumentType(this.detailObj));
      }

      const options = {
        data: formData,
      };
      Service.createDocument(
        options,
        (response) => {
          if (response.status === 200) {
            this.Alert.success("Document added successfully!", false);
            if (this.detailObj.propertyClass == PropertyTypeEnums.APARTMENT)
              this.updateApartment(this.detailObj, response.data);
            else if (this.detailObj.propertyClass == PropertyTypeEnums.HOUSE)
              this.updateHouse(this.detailObj, response.data);
            else if (this.detailObj.propertyClass == PropertyTypeEnums.LAND)
              this.updateLand(this.detailObj, response.data);
            //here need to add update requests for types as well
            console.log("event send");
            // EventBus.emit("new-document-upload-data-emitted", response.data);
            this.setProcessing(false);
            this.resetData();
          }
        },
        (error) => {
          this.loading2 = false;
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
    updateApartment(requestObj, newDocument) {
      //   this.setProcessing(true);
      requestObj.documents.push(newDocument);
      const options = {
        data: requestObj,
      };

      Service.updateApartment(
        options,
        () => {
          EventBus.emit("new-document-upload-data-emitted", newDocument);
          this.loading2 = false;
        },
        (err) => {
          this.loading2 = false;
          console.log(err);
          this.Alert.error(
            err.response
              ? err.response.data.fault.description
              : "Something went wrong !",
            true
          );
        }
      );
    },
    updateHouse(requestObj, newDocument) {
      //   this.setProcessing(true);
      requestObj.documents.push(newDocument);
      const options = {
        data: requestObj,
      };

      Service.updateHouse(
        options,
        () => {
          EventBus.emit("new-document-upload-data-emitted", newDocument);
          this.loading2 = false;
        },
        (err) => {
          console.log(err);
          this.loading2 = false;
          this.Alert.error(
            err.response
              ? err.response.data.fault.description
              : "Something went wrong !",
            true
          );
        }
      );
    },
    updateLand(requestObj, newDocument) {
      //   this.setProcessing(true);
      requestObj.documents.push(newDocument);
      const options = {
        data: requestObj,
      };

      Service.updateLand(
        options,
        () => {
          EventBus.emit("new-document-upload-data-emitted", newDocument);
          this.loading2 = false;
        },
        (err) => {
          console.log(err);
          this.loading2 = false;
          this.Alert.error(
            err.response
              ? err.response.data.fault.description
              : "Something went wrong !",
            true
          );
        }
      );
    },
    checkUserPermissions(permission) {
      return CommonFunctions.checkUserPermissions(this.getUser, permission);
    },
    addNewItem(type) {
      this.addItemObj.title = type;
      this.viewDialog = true;
    },
    pushAddItem(val, obj) {
      switch (obj.title) {
        case "Document Type":
          if (this.detailObj.propertyClass == PropertyTypeEnums.APARTMENT)
            this.createCommonValidate(
              val,
              CommonEnums.APARTMENT_ADDITIONAL_DOCUMENTS
            );
          else if (this.detailObj.propertyClass == PropertyTypeEnums.HOUSE)
            this.createCommonValidate(
              val,
              CommonEnums.HOUSE_ADDITIONAL_DOCUMENTS
            );
          else if (this.detailObj.propertyClass == PropertyTypeEnums.LAND)
            this.createCommonValidate(
              val,
              CommonEnums.LAND_ADDITIONAL_DOCUMENTS
            );
          break;

        default:
          break;
      }
      this.closeAddItem();
    },

    closeAddItem() {
      this.viewDialog = false;
      this.addItemObj = {};
    },
    confirmFeatureExistsConfirmDialog() {
      this.setProcessing(true);
      setTimeout(() => {
        this.showFeatureExistsConfirmDialog = false;
        this.createCommon(
          this.featureExistsData.name,
          this.featureExistsData.type
        );
        this.setProcessing(false);
        this.featureExistsData = {};
      }, 500);
    },
    closeFeatureExistsConfirmDialog() {
      this.showFeatureExistsConfirmDialog = false;
    },
    createCommonValidate(name, type) {
      this.setProcessing(true);
      const normalizedFeature = name.trim().toLowerCase().replace(/\s+/g, "");
      var exists = false;
      exists = this.documentTypeList.some(
        (feature) =>
          feature.toLowerCase().replace(/\s+/g, "") === normalizedFeature
      );

      if (exists) {
        this.Alert.error("Already Existing !", true);
        this.setProcessing(false);
      } else {
        this.createCommon(name, type);
      }
    },
    createCommon(name, type) {
      const options = {
        data: {
          type: type,
          name: name,
        },
      };
      Service.createCommon(
        options,
        (res) => {
          console.log("COMMON_CREATED", res.data);
          this.setProcessing(false);
          if (res) {
            this.getCommon("ADD", type);
          }
        },
        (err) => {
          console.log(err);
          this.setProcessing(false);
        }
      );
    },
    getCommon(mode, type) {
      this.setProcessing(true);
      const options = {
        data: {
          type: type,
        },
      };
      Service.getCommon(
        options,
        (res) => {
          this.documentTypeList = [];
          this.documentTypeList = res.data;
          console.log("GET_DOCUMENT_LIST", res.data);
          //var data = res.data;
          //var hType = "additionalDocuments";
          // for (let index = 0; index < data.length; index++) {
          //   const element = data[index];
          //   if (!this.documentTypeList.find((e) => e.name == element)) {
          //     this.documentTypeList.push({
          //       name: element,
          //       selected: false,
          //       // mode == "ADD" ? true : mode == "EDIT" ? false : true,
          //       checkBoxVisible: true,
          //     });
          //   }
          // }
          if (mode != "BOTH") {
            this.documentTypeList.sort((a, b) => {
              // put Non Transactional Document last
              if (a === "Non Transactional Document") return 1;
              if (b === "Non Transactional Document") return -1;

              // put Additional Transactional Document just before last
              if (a === "Additional Transactional Document") return 1;
              if (b === "Additional Transactional Document") return -1;

              // normal alphabetical for the rest
              return a.localeCompare(b);
            });

            console.log("AFTER_SORT", this.documentTypeList);
          }
          this.setProcessing(false);
        },
        (err) => {
          console.log(err);
          this.setProcessing(false);
        }
      );
    },
  },
  mounted() {
    EventBus.on("open-drawer-new-document-upload", this.openDrawer);
    EventBus.on(
      "transfer-images-updation-details-to-other-property-detail-component",
      this.updationDone
    );
    EventBus.on(
      "transfer-videos-updation-details-to-other-property-detail-component",
      this.updationDoneVideos
    );
  },
  beforeUnmount() {
    EventBus.off("open-drawer-new-document-upload", this.openDrawer);
    EventBus.off(
      "transfer-images-updation-details-to-other-property-detail-component",
      this.updationDone
    );
    EventBus.off(
      "transfer-videos-updation-details-to-other-property-detail-component",
      this.updationDoneVideos
    );
  },
};
</script>

<style>
</style>