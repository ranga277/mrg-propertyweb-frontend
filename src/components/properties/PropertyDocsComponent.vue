<template>
  <div v-if="activeTab === tabType.PROPERTY_DOCS">
    <div class="mt-5 font-weight-black">Property Documents</div>
    
            <div>
              <v-data-table
                style="flex: 1 0 auto; overflow-y: auto"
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
                <template v-slot:[`item.docLink`]="props">
                  <div v-for="(item, index) in props.item.docLink" :key="index">
                    <a :href="props.item.docLink">{{ item }}</a>
                  </div>
                </template>
                <template v-slot:[`item.upload`]="props">
                  <v-btn @click="uploadDocument(props)">Upload</v-btn>
                </template>
                <template v-slot:[`item.accepted`]="props">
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
                </template>
              </v-data-table>
            </div>
  </div>
</template>

<script>
export default {
    data(){
        return{
            itemsPerPage: 10,
    
          loading: false,
          items: [],
          propertyDocsTableHeaders: [
            {
              title: "Doc Name",
              key: "docName",
            },
            {
              title: "Recieved",
              key: "recieved",
            },
            {
              title: "Accepted",
              key: "accepted",
            },
            {
              title: "Remarks",
              key: "remarks",
            },
            {
              title: "Document Link",
              key: "docLink",
            },
            {
              title: "Upload",
              key: "upload",
            },
            {
              title: "Description",
              key: "description",
            },
          ],
        }
    },
    created() {
        this.getDocumentItems();
    },
    props: {
        activeTab: String,
        tabType: Object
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
                docName: "Doc 1",
                recieved: true,
                accepted: true,
                remarks: "Remarks",
                docLink: ["Link 1", "Link 2"],
                upload: "Upload",
                description: "Description",
              },
              {
                docName: "Doc 2",
                recieved: true,
                accepted: false,
                remarks: "Remarks",
                docLink: ["Link"],
                upload: "Upload",
                description: "Description",
              },
              {
                docName: "Doc 3",
                recieved: false,
                accepted: false,
                remarks: "Remarks",
                docLink: ["Link"],
                upload: "Upload",
                description: "Description",
              },
            ];
    
            this.loading = false;
          }, 1000);
        },
    }

}
</script>

<style>

</style>