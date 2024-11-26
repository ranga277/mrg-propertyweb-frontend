<template>
  <div
    v-if="activeTab === tabType.ADDITIONAL"
    style="display: flex; flex-direction: column; flex: 1 0 auto"
  >
    <v-row
      class="rowContainerWrapper mb-2"
      style="display: flex; justify-content: flex-end; flex: 0"
    >
      <v-btn @click="openDrawer">
        <v-icon class="mr-2">mdi-upload</v-icon>
        Upload new document
      </v-btn>
    </v-row>
    <div style="display: flex; flex-direction: column; flex: 1 0 auto">
      <v-data-table
        style="flex: 1 0 auto; overflow-y: auto; height: 200px"
        :headers="propertyDocsTableHeaders"
        :loading="loading"
        :items="items"
        :fixed-header="true"
        item-value="adGroupID"
        :items-per-page="itemsPerPage"
        class="elevation-1 custom-table"
        @click:row="selectedRow"
        hide-default-footer
      >
        <!-- <template v-slot:[`item.docLink`]="props">
          <div v-for="(item, index) in props.item.docLink" :key="index">
            <a :href="props.item.docLink">{{ item }}</a>
          </div>
        </template> -->
        <template v-slot:[`item.docIcon`]="props">
          <div>
            {{ props.item.docIcon }}
          </div>
        </template>
        <template v-slot:[`item.action`]="props">
          <v-btn @click="uploadDocument(props)">Upload</v-btn>
        </template>
        <!-- <template v-slot:[`item.accepted`]="props">
          <v-checkbox
            :hide-details="true"
            v-model="props.item.accepted"
          ></v-checkbox>
        </template>
        <template v-slot:[`item.recieved`]="props">
          <v-checkbox
            :hide-details="true"
            v-model="props.item.recieved"
          ></v-checkbox>
        </template> -->
      </v-data-table>
    </div>
    <v-navigation-drawer
      class="customNavigationDrawer"
      v-model="drawer"
      scrim="false"
      location="right"
      width="500"
      style="display: flex;flex-direction: column;"
      elevation="2"
    >
      
        <v-row
          class="rowContainerWrapper"
          style="
            display: flex;
            gap: 10px;
            flex: 0;
            align-items: center;
            font-weight: bold;
          "
        >
          <v-icon @click="closeNaviationDrawer"> mdi-close </v-icon>
          <div class="font-weight-black" style="font-size: 18px">
            Upload New Documents
          </div>
        </v-row>
        <v-row class="rowContainerWrapper" style="flex: 0;">
          <v-col style="display: flex; flex-direction: column; gap: 10px">
            <div>Document Type</div>
            <v-text-field
              placeholder="Document Type"
              density="compact"
              variant="outlined"
              hide-details
            ></v-text-field>
            <div>Document Description</div>
            <v-text-field
              placeholder="Document Description"
              density="compact"
              variant="outlined"
              hide-details
            ></v-text-field>
          </v-col>
        </v-row>
        <v-row class="rowContainerWrapper" style="flex: 0;">
          <v-col>
            <div class="py-0 text-center upload-area">
              <div
                class="file-drop-area"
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
                  v-else
                  class="drop-message"
                  style="
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                  "
                >
                  <v-icon size="60"> mdi-upload </v-icon>
                  <p>Drag and drop files here</p>
                  <v-btn @click="selectFiles">Browse</v-btn>
                  <input
                    ref="fileInput"
                    type="file"
                    style="display: none"
                    multiple
                    @change="onFileChange"
                  />
                </div>
              </div>
            </div>
          </v-col>
        </v-row>
        <v-spacer></v-spacer>
        <v-row
          class="rowContainerWrapper px-3"
          style="display: flex; align-items: center; justify-content: center; flex: 1;"
        >
          <v-btn> Add Document </v-btn>
        </v-row>
    </v-navigation-drawer>
  </div>
</template>

<script>
export default {
  data() {
    return {
      itemsPerPage: -1,

      loading: false,
      items: [],
      propertyDocsTableHeaders: [
        {
          title: "",
          key: "docIcon",
        },
        {
          title: "Type",
          key: "type",
        },
        {
          title: "State",
          key: "state",
        },
        {
          title: "Remarks",
          key: "remarks",
        },
        {
          title: "Action",
          key: "action",
        },
        {
          title: "Description",
          key: "description",
        },
      ],
      drawer: false,
      dragging: false,
    };
  },
  created() {
    this.getDocumentItems();
  },
  props: {
    activeTab: String,
    tabType: Object,
  },

  methods: {
    selectedRow() {
      console.log("selectedRow");
    },
    uploadDocument(documentType) {
      console.log("uploadDocument", documentType);
    },
    getDocumentItems() {
      this.loading = true;
      setTimeout(() => {
        this.items = [
          {
            type: "Doc 1",
            state: "state",
            remarks: "Remarks",
            docLink: ["Link 1", "Link 2"],
            upload: "Upload",
            description: "Description",
          },
          {
            type: "Doc 1",
            state: "state",
            remarks: "Remarks",
            docLink: ["Link"],
            upload: "Upload",
            description: "Description",
          },
          {
            type: "Doc 1",
            state: "state",
            remarks: "Remarks",
            docLink: ["Link"],
            upload: "Upload",
            description: "Description",
          },
          {
            type: "Doc 1",
            state: "state",
            remarks: "Remarks",
            docLink: ["Link 1", "Link 2"],
            upload: "Upload",
            description: "Description",
          },
          {
            type: "Doc 1",
            state: "state",
            remarks: "Remarks",
            docLink: ["Link"],
            upload: "Upload",
            description: "Description",
          },
          {
            type: "Doc 1",
            state: "state",
            remarks: "Remarks",
            docLink: ["Link"],
            upload: "Upload",
            description: "Description",
          },
          {
            type: "Doc 1",
            state: "state",
            remarks: "Remarks",
            docLink: ["Link 1", "Link 2"],
            upload: "Upload",
            description: "Description",
          },
          {
            type: "Doc 1",
            state: "state",
            remarks: "Remarks",
            docLink: ["Link"],
            upload: "Upload",
            description: "Description",
          },
          {
            type: "Doc 1",
            state: "state",
            remarks: "Remarks",
            docLink: ["Link"],
            upload: "Upload",
            description: "Description",
          },
          {
            type: "Doc 1",
            state: "state",
            remarks: "Remarks",
            docLink: ["Link 1", "Link 2"],
            upload: "Upload",
            description: "Description",
          },
          {
            type: "Doc 1",
            state: "state",
            remarks: "Remarks",
            docLink: ["Link"],
            upload: "Upload",
            description: "Description",
          },
          {
            type: "Doc 1",
            state: "state",
            remarks: "Remarks",
            docLink: ["Link"],
            upload: "Upload",
            description: "Description",
          },
          {
            type: "Doc 1",
            state: "state",
            remarks: "Remarks",
            docLink: ["Link 1", "Link 2"],
            upload: "Upload",
            description: "Description",
          },
          {
            type: "Doc 1",
            state: "state",
            remarks: "Remarks",
            docLink: ["Link"],
            upload: "Upload",
            description: "Description",
          },
          {
            type: "Doc 1",
            state: "state",
            remarks: "Remarks",
            docLink: ["Link"],
            upload: "Upload",
            description: "Description",
          },
          {
            type: "Doc 1",
            state: "state",
            remarks: "Remarks",
            docLink: ["Link 1", "Link 2"],
            upload: "Upload",
            description: "Description",
          },
          {
            type: "Doc 1",
            state: "state",
            remarks: "Remarks",
            docLink: ["Link"],
            upload: "Upload",
            description: "Description",
          },
          {
            type: "Doc 1",
            state: "state",
            remarks: "Remarks",
            docLink: ["Link"],
            upload: "Upload",
            description: "Description",
          },
        ];

        this.loading = false;
      }, 1000);
    },
    closeNaviationDrawer() {
      this.drawer = false;
    },
    openDrawer() {
      this.drawer = true;
    },
    onDragOver() {
      this.dragging = true;
    },
    onDragLeave() {
      this.dragging = false;
    },
    onDrop(event) {
      this.dragging = false;
      const droppedFiles = Array.from(event.dataTransfer.files);
      var files = [];
      files = [...files, ...droppedFiles];
      this.handleFileUpload(files);
    },
    selectFiles() {
      // console.log("Select file");
      this.$refs.fileInput.click();
    },
    async onFileChange(event) {
      const selectedFiles = Array.from(event.target.files);
      var files = [];
      files = [...files, ...selectedFiles];

      // const file = event.target.files[0];
      // this.convertToBlob(file);

      // this.base64Image = await this.convertToBase64(file);

      //this.getCropHints();
      this.handleFileUpload(files);
    },
    handleFileUpload(files) {
      var lastImgIndex = 0;
      if (this.images.length > 0) {
        lastImgIndex = this.images.length;
      }
      this.loading = true;
      for (let index = 0; index < files.length; index++) {
        this.validateImageToBatch(
          files[index],
          index,
          files.length,
          lastImgIndex
        );
      }
      // const files = event.target.files;
      // this.readFiles(this.files)
      //   .then((dataUrls) => {
      //     this.images = dataUrls;
      //     this.showUploadPopup = false;
      //   })
      //   .catch((error) => {
      //     console.error("Error reading files:", error);
      //   });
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
.customNavigationDrawer .v-navigation-drawer__content{
  display: flex !important;
  flex-direction: column !important;
  flex: 1 !important;
}
</style>