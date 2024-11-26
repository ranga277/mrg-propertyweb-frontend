<template>
  <div v-if="activeTab === tabType.PREDEFINED" style="display: flex; flex-direction: column;flex: 1 0 auto; ">
      <v-data-table
        style="flex: 1 0 auto;overflow-y: auto; height: 200px;"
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
      ],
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
  },
};
</script>

<style>
</style>