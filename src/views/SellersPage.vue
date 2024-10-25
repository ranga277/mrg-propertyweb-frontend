<template>
    <div class="content-wrap">
        <v-row class="rowContainerWrapper" style="flex: 0">
            <v-col cols="12" class="colContainerWrapper px-3 pb-0 mx-3">
                <div class="mb-2 py-3" style="display: flex; flex-direction: column; flex: 1 0 auto">
                    <v-row>
                        <h1>Sellers</h1>
                    </v-row>

                    <v-row>
                        <v-btn>
                            <v-img src="@/assets/addIcon.svg" width="25px" height="25px" style="
                        filter: brightness(0) saturate(100%) invert(13%)
                          sepia(38%) saturate(4580%) hue-rotate(212deg)
                          brightness(96%) contrast(99%);
                          margin-right: 2px;
                      "></v-img>
                            Add New Seller
                        </v-btn>
                    </v-row>
                </div>

                <v-row class="mt-2">
                    <h2>Seller List</h2>
                </v-row>

                <v-row>
                    <v-spacer></v-spacer>
                    <div class="mt-2">
                        <div style="
                  display: flex;
                  flex-direction: row;
                  border-radius: 5px;
                  background-color: white;
                  width: fit-content;
                " class="pa-2">
                            <div class="pr-2" style="
                    border-right: 1px solid #cbcbcb;
                    display: flex;
                    align-items: center;
                  ">
                                <div style="display: flex; align-items: center; font-weight: 700" variant="text">
                                    <v-icon style="color: #0b2f74" class="pr-2">mdi-filter-outline</v-icon>Filter by
                                </div>
                            </div>

                            <div class="px-2" style="border-right: 1px solid #cbcbcb">
                                <v-text-field min-width="300" variant="plain" density="compact" hide-details
                                    v-model="searchStr" @keydown.enter="searchEnterClicked"
                                    @click:append-inner="searchEnterClicked" placeholder="Mobile Number | Seller name"
                                    append-inner-icon="mdi-magnify">
                                </v-text-field>
                            </div>
                            <!-- <div class="px-2" style="border-right: 1px solid #cbcbcb">
                                <v-select min-width="130" variant="plain" density="compact" hide-details
                                    label="Type"></v-select>
                            </div> -->
                            <div class="pl-2" style="display: flex; align-items: center">
                                <v-btn style="color: #ea0234; font-weight: 700" variant="text"
                                    @click="resetFilter"><v-icon style="color: #ea0234"
                                        class="pr-2">mdi-replay</v-icon>Reset Filter</v-btn>
                            </div>
                        </div>
                    </div>
                    <v-spacer></v-spacer>
                </v-row>

                <v-row>

                    <v-data-table style="flex: 1 0 auto; height: 200px; overflow-y: auto" :headers="headers"
                        :loading="loading" :items="items" :fixed-header="true" :items-per-page="itemsPerPage"
                        @click:row="openSelectedRowDialog" class="elevation-1 custom-table mt-2" hide-default-footer>
                    </v-data-table>
                </v-row>

                <v-row>
                    <div style="
                display: flex;
                justify-content: space-between;
                align-items: center;
              ">
                        <div>
                            <v-btn density="compact" style="min-width: 0; padding: 0; margin: 5px">
                                <v-icon style="min-width: 0; padding: 0">mdi-tune</v-icon>
                            </v-btn>

                            <v-btn density="compact" style="min-width: 0; padding: 0; margin: 5px" @click="reloadList">
                                <v-icon style="min-width: 0; padding: 0">mdi-refresh</v-icon>
                            </v-btn>
                        </div>

                        <div>
                            <div class="pagination">
                                <v-btn variant="text" @click="firstPage" :disabled="currentPage === 1">
                                    <v-icon>mdi-page-first</v-icon>
                                </v-btn>
                                <v-btn variant="text" @click="prevPage" :disabled="currentPage === 1">
                                    <v-icon>mdi-chevron-left</v-icon>
                                </v-btn>
                                <span> {{ currentPage }} of {{ totalPages }}</span>
                                <v-btn variant="text" @click="nextPage" :disabled="currentPage === totalPages">
                                    <v-icon>mdi-chevron-right</v-icon>
                                </v-btn>
                                <v-btn variant="text" @click="lastPage" :disabled="currentPage === totalPages">
                                    <v-icon>mdi-page-last</v-icon>
                                </v-btn>
                            </div>
                        </div>
                    </div>
                </v-row>


                <v-row>
                    <div class="mt-2">
                        State of Seller
                    </div>
                </v-row>

                <v-row>
                    <div class="mt-2 d-flex align-center justify-space-between" style="width: 450px;">
                        <v-btn>Register</v-btn>
                        <v-btn>Active</v-btn>
                        <v-btn>Active Seller</v-btn>
                        <v-btn>Inactive</v-btn>
                    </div>
                </v-row>

                <v-row>
                    <p class="px-3">
                        Special Note:
                    <ol>
                        <li>Only CEO and managers can see the ALL SELLERs list</li>
                        <li>Agents can see ONLY the sellers ASSIGNED TO THEM by the company/sellers who are introduced
                            to the
                            company by the agent (primary agents)</li>
                        <li>Even for the staff members cant just view the seller details if they don’t have the access
                            to it.</li>
                        <li>Access to the all seller list is very crucial and handled only by the CEO/management.</li>
                        <li>Adding sellers and making them active is possible to the authorised staff members and all
                            agents.</li>
                        <li>Still CEO is notified when a seller’s state is changed to ‘active’.</li>
                        <li>When at least one of the seller’s properties is moved to the state of “sale in progress”
                            then,
                            seller’s state will become ‘ACTIVE SELLER'.</li>
                    </ol>

                    </p>

                </v-row>


            </v-col>
        </v-row>
    </div>
</template>

<script>

export default {
    data() {
        return {
            items: [],
            loading: false,
            itemsPerPage: 10,
            headers: [
                { title: 'Name', key: 'name' },
                { title: 'WhatsApp', key: 'whatsapp' },
                { title: 'Mobile', key: 'mobile' },
                { title: 'City', key: 'city' },
                { title: 'Address', key: 'address' },
                { title: 'Email', key: 'email' },
                { title: 'No Of Properties', key: 'noOfProperties' },
                { title: 'State', key: 'state' },
            ],
            searchStr: '',
            currentPage: 1,
            totalCount: 0

        }

    },
    computed: {
        totalPages() {
        return Math.ceil(this.totalCount / this.itemsPerPage);
        },
    },
    methods: {
        openSelectedRowDialog() {

        },
        searchEnterClicked() {
            console.log('searchStr', this.searchStr)
        },
        resetFilter() {
            this.searchStr = ''
        },
        reloadList() {
            console.log('reloadList')
        },
        firstPage() {
            console.log('firstPage')
        },
        prevPage() {
            console.log('prevPage')
        },
        nextPage() {
            console.log('nextPage')
        },
        lastPage() {
            console.log('lastPage')
        }

    }
}

</script>