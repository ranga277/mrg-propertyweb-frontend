<template>
    <div>
        <div v-if="newEntryUserType === 'Buyer'">
            <!-- Date and Contact Info -->

            <div class="pa-2 rounded-lg ma-1" style="border: gainsboro solid 1px">
                <!-- Tags -->
                <div class="d-flex flex-wrap mt-4">
                    <v-chip v-for="action of buyerActions" :key="action.action"
                        :color="action.color + ' lighten-3 ma-1'" prepend-icon="mdi-plus"
                        @click="addBuyerItem(action.action, action.color)" :disabled="isBuyerItemSelected">{{
                            action.action }}</v-chip>


                </div>

                <!-- Inputs Section -->

                <div v-if="isBuyerItemSelected" class="d-flex align-center mb-3">
                    <v-chip :color="buyerItem.color" text-color="white" small class="mr-2">
                        {{ buyerItem.type }}
                    </v-chip>

                    <input type="datetime-local" id="datetime" name="datetime" v-model="currentDate" class="mr-3"
                        style="width: 200px; border: none; outline: none" />
                    <v-text-field label="comment" variant="solo" class="ma-2"></v-text-field>

                    <v-icon class="ml-2" @click="removeBuyerItem()">
                        mdi-close</v-icon>
                </div>
            </div>
        </div>

        <div v-if="newEntryUserType == 'Seller'">
            <!-- Date and Contact Info -->

            <div class="pa-2 rounded-lg ma-1" style="border: gainsboro solid 1px">
                <!-- Tags -->

                <div class="d-flex flex-wrap mt-4">
                    <v-chip v-for="action of sellerActions" :key="action.action"
                        :color="action.color + ' lighten-3 ma-1'" prepend-icon="mdi-plus"
                        @click="addSellerItem(action.action, action.color)" :disabled="isSellerItemSelected">{{
                            action.action }}</v-chip>

                </div>

                <!-- Inputs Section -->

                <div v-if="isSellerItemSelected" class="d-flex align-center mb-3">
                    <v-chip :color="sellerItem.color" text-color="white" small class="mr-3">
                        {{ sellerItem.type }}
                    </v-chip>

                    <input type="datetime-local" id="datetime" name="datetime" v-model="currentDate" class="mr-3"
                        style="width: 200px; border: none; outline: none" />
                    <v-text-field label="comment" variant="solo" class="ma-2"></v-text-field>

                    <v-icon class="ml-2" @click="removeSellerItem(index)">
                        mdi-close</v-icon>
                </div>
            </div>
        </div>

        <div v-if="newEntryUserType == 'Self'">
            <!-- Date and Contact Info -->

            <div class="pa-2 rounded-lg ma-1" style="border: gainsboro solid 1px">
                <!-- Tags -->

                <div class="d-flex flex-wrap mt-4">
                    <v-chip v-for="action of selfActions" :key="action.action" :color="action.color + ' lighten-3 ma-1'"
                        prepend-icon="mdi-plus" @click="addSelfItem(action.action, action.color)"
                        :disabled="isSelfItemSelected">{{ action.action }}</v-chip>

                </div>

                <!-- Inputs Section -->

                <div v-if="isSelfItemSelected" class="d-flex align-center mb-3">
                    <v-chip :color="selfItem.color" text-color="white" small class="mr-2">
                        {{ selfItem.type }}
                    </v-chip>

                    <input type="datetime-local" id="datetime" name="datetime" v-model="currentDate" class="mr-3"
                        style="width: 200px; border: none; outline: none" />
                    <v-text-field label="comment" variant="solo" class="ma-2"></v-text-field>

                    <v-icon class="ml-2" @click="removeSelfItem(index)">
                        mdi-close</v-icon>
                </div>
            </div>
        </div>
    </div>
</template>
<script>
export default {
    props: ['newEntryUserType'],
    data() {
        return {
            attachment: null,
            buyerItem: null,
            sellerItem: null,
            selfItem: null,
            buyerActions: [
                { action: "Called", color: "pink" },
                { action: "Link Shared", color: "pink" },
                { action: "Visit", color: "blue" },
                { action: "No interest", color: "pink" },
                { action: "Offer", color: "purple" },
                { action: "Agreed to buy", color: "green" },
                { action: "Declined", color: "orange" },
                { action: "Complained", color: "red" },
            ],
            sellerActions: [
                { action: "Called", color: "pink" },
                { action: "Offer decline", color: "orange" },
                { action: "Close", color: "orange" },
                { action: "Visit", color: "blue" },
                { action: "Non Exclusive Agreed", color: "orange" },
                { action: "Exclusive Agreed", color: "orange" },
                { action: "Terms shared", color: "orange" },
                { action: "Document shared", color: "yellow-darken-2" },
            ],
            selfActions: [
                { action: "Inspection", color: "blue" },
                { action: "Call Seller", color: "blue" },
                { action: "Document Collected", color: "green" },
                { action: "Promo", color: "pink" },
                { action: "Call Buyer", color: "blue" },
                { action: "Document Requested", color: "orange" },
                { action: "Inspection Requested", color: "orange" },
                { action: "Terms shared", color: "orange" },
            ],

            isBuyerItemSelected: false,
            isSellerItemSelected: false,
            isSelfItemSelected: false,
            currentDate: new Date().toISOString().slice(0, 16),

        };

    },

    methods: {

        addBuyerItem(type, color) {
            this.buyerItem = { type, color };
            this.isBuyerItemSelected = true;
        },
        removeBuyerItem() {
            this.buyerItem = null;
            this.isBuyerItemSelected = false;
        },
        addSellerItem(type, color) {
            this.sellerItem = { type, color };
            this.isSellerItemSelected = true;
        },
        removeSellerItem() {
            this.sellerItem = null;
            this.isSellerItemSelected = false;
        },
        addSelfItem(type, color) {
            this.selfItem = { type, color };
            this.isSelfItemSelected = true;
        },
        removeSelfItem() {
            this.selfItem = null;
            this.isSelfItemSelected = false;
        },
    }
}
</script>