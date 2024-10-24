<template>
  <div class="pa-6" style="display: flex; flex-direction: column; flex: 1;">
    <v-card
      v-model="rateCard"
      class="pa-2"
      style="border-radius: 5px ;flex: 1 0 auto; height: 100px; overflow-y: auto"
    >
      <v-row style="padding: 20px" class="align-center">
        <v-icon style="color: #0b2f74" @click="closeRateCard"
          >mdi-close-circle-outline</v-icon
        >
        <v-card-title style="font-weight: bold"
          >User Based Rate Card</v-card-title
        >
      </v-row>
      <div style="border-top: 1px solid #cbcbcb"></div>

      <v-card-text>
        <v-row class="rowContainerWrapper">
          <v-col class="colContainerWrapper" cols="9">
            <v-card style="border: 2px solid #0b2f74">
              <!-- <v-row class="rowContainerWrapper">
                  <v-col class="colContainerWrapper"> -->
              <v-row
                class="rowContainerWrapper"
                style="
                  display: flex;
                  font-weight: bold;
                  border-bottom: 2px solid #0b2f74;
                "
              >
                <v-col class="colContainerWrapper cardItems" cols="2"
                  >Criteria</v-col
                >
                <v-col class="colContainerWrapper cardItems" cols="2"
                  >Value</v-col
                >
                <v-col class="colContainerWrapper cardItems" cols="2"
                  >Price</v-col
                >
                <v-col class="colContainerWrapper cardItems" cols="6">
                  <v-row>
                    <v-col class="colContainerWrapper cardItems" cols="12"
                      >Discount</v-col
                    >
                  </v-row>
                  <v-row>
                    <v-col
                      class="colContainerWrapper cardItems"
                      cols="4"
                    ></v-col>
                    <v-col class="colContainerWrapper cardItems" cols="4"
                      >Value Type</v-col
                    >
                    <v-col class="colContainerWrapper cardItems" cols="4"
                      >Value</v-col
                    >
                  </v-row>
                </v-col>
              </v-row>
              <v-row class="rowContainerWrapper cardItems">
                <v-col
                  class="colContainerWrapper"
                  style="font-weight: bold"
                  cols="2"
                  >Channel</v-col
                >
                <v-col cols="10">
                  
                  <v-data-table
                    :headers="channelHeaders"
                    :items="channels"
                    :fixed-header="true"
                    item-value="value"
                    hide-default-footer
                    hide-default-header
                    density="compact"
                    class="fixed-width-table"
                  >
                    <template v-slot:item="{ item }">
                      <tr>
                        <td class="custom-column">
                          <v-row style="justify-content: center;align-items: center;">
                        <div class="custom-column text-overflow">{{ item.value }}</div>
                        <div
                          style="
                            width:50px;
                            height: 25px;
                            justify-content: center;
                            background-color: #ffe974;
                            border-radius: 10px;
                            text-align: center;
                          "
                        >
                          (0.1)
                        </div>
                      </v-row>
                        </td>
                        <td class="custom-column">{{ item.price }}</td>
                        <td class="custom-column">{{ item.type }}</td>
                        <td class="custom-column">{{ item.valueType }}</td>
                        <td class="custom-column">{{ item.discountValue }}</td>
                      </tr>
                    </template>
                    
                  </v-data-table>
                </v-col>
              </v-row>
              <v-row class="rowContainerWrapper cardItems">
                <v-col class="colContainerWrapper" cols="12"></v-col>
              </v-row>
              <v-row class="rowContainerWrapper cardItems">
                <v-col
                  class="colContainerWrapper"
                  style="font-weight: bold"
                  cols="2"
                  >Medium</v-col
                >
                <v-col class="colContainerWrapper" cols="10">
                  <v-data-table
                    :headers="mediumHeaders"
                    :items="mediums"
                    :fixed-header="true"
                    item-value="value"
                    hide-default-footer
                    hide-default-header
                    density="compact"
                    class="fixed-width-table"
                  >
                    <template v-slot:item="{ item }">
                      <tr>
                        <td class="custom-column">
                          <v-row style="justify-content: center;align-items: center;">
                        <div class="custom-column text-overflow">{{ item.value }}</div>
                        <div
                          style="
                            width:50px;
                            height: 25px;
                            justify-content: center;
                            background-color: #ffe974;
                            border-radius: 10px;
                            text-align: center;
                          "
                        >
                          (0.1)
                        </div>
                      </v-row>
                        </td>
                        <td class="custom-column">{{ item.price }}</td>
                        <td class="custom-column">{{ item.type }}</td>
                        <td class="custom-column">{{ item.valueType }}</td>
                        <td class="custom-column">{{ item.discountValue }}</td>
                      </tr>
                    </template>
                   
                  </v-data-table>
                </v-col>
              </v-row>
              <v-row
                class="rowContainerWrapper cardItems"
                style="
                  font-weight: bold;
                  border-top: 2px solid #0b2f74;
                  border-bottom: 2px solid #0b2f74;
                "
              >
                <v-col class="colContainerWrapper" cols="6"></v-col>
                <v-col class="colContainerWrapper" cols="6"
                  >Base Cost Adjustments</v-col
                >
              </v-row>
              <v-row
                class="rowContainerWrapper"
                style="font-weight: bold; border-bottom: 2px solid #0b2f74"
              >
                <v-col class="colContainerWrapper" cols="6"></v-col>
                <v-col class="colContainerWrapper" cols="6">
                  <v-row>
                    <v-col class="colContainerWrapper cardItems" cols="4"
                      >Type</v-col
                    >
                    <v-col class="colContainerWrapper cardItems" cols="4"
                      >Value Type</v-col
                    >
                    <v-col class="colContainerWrapper cardItems" cols="4"
                      >Value</v-col
                    >
                  </v-row>
                </v-col>
              </v-row>
              <v-row class="rowContainerWrapper cardItems">
                <v-col
                  class="colContainerWrapper"
                  style="font-weight: bold"
                  cols="2"
                  >Targeting</v-col
                >
                <v-col class="colContainerWrapper" cols="10">
                  <v-data-table
                    :headers="targetHeaders"
                    :items="targets"
                    :fixed-header="true"
                    item-value="value"
                    hide-default-footer
                    hide-default-header
                    density="compact"
                    class="fixed-width-table"
                  >
                    <template v-slot:item="{ item }">
                      <tr>
                        <td class="custom-column">
                          <v-row style="justify-content: center;align-items: center;">
                        <div class="custom-column text-overflow">{{ item.value }}</div>
                        <div
                          style="
                            width:50px;
                            height: 25px;
                            justify-content: center;
                            background-color: #ffe974;
                            border-radius: 10px;
                            text-align: center;
                          "
                        >
                          (0.1)
                        </div>
                      </v-row>
                        </td>
                        <td class="custom-column">{{ item.price }}</td>
                        <td class="custom-column">{{ item.type }}</td>
                        <td class="custom-column">{{ item.valueType }}</td>
                        <td class="custom-column">{{ item.discountValue }}</td>
                      </tr>
                    </template>
                    
                  </v-data-table>
                </v-col>
              </v-row>
              <v-row class="rowContainerWrapper cardItems">
                <v-col class="colContainerWrapper" cols="12"></v-col>
              </v-row>
              <v-row class="rowContainerWrapper cardItems">
                <v-col
                  class="colContainerWrapper"
                  style="font-weight: bold"
                  cols="2"
                  >Time Slot</v-col
                >
                <v-col class="colContainerWrapper" cols="10">
                  <v-data-table
                    :headers="timeSlotHeaders"
                    :items="timeSlots"
                    :fixed-header="true"
                    item-value="value"
                    hide-default-footer
                    hide-default-header
                    content-wrap= "true"
                    density="compact"
                    class="fixed-width-table"
                  >
                    <template v-slot:item="{ item }">
                      <tr>
                        <td class="custom-column">
                          <v-row style="justify-content: center;align-items: center;">
                        <div class="custom-column text-overflow">{{ item.value }}</div>
                        <div
                          style="
                            width:50px;
                            height: 25px;
                            justify-content: center;
                            background-color: #ffe974;
                            border-radius: 10px;
                            text-align: center;
                          "
                        >
                          (0.1)
                        </div>
                      </v-row>
                        </td>
                        <td class="custom-column">{{ item.price }}</td>
                        <td class="custom-column">{{ item.type }}</td>
                        <td class="custom-column">{{ item.valueType }}</td>
                        <td class="custom-column">{{ item.discountValue }}</td>
                      </tr>
                    </template>
                    
                  </v-data-table>
                </v-col>
              </v-row>
              <v-row class="rowContainerWrapper cardItems">
                <v-col class="colContainerWrapper" cols="12"></v-col>
              </v-row>
              <v-row class="rowContainerWrapper cardItems">
                <v-col
                  class="colContainerWrapper"
                  style="font-weight: bold"
                  cols="2"
                  >Number Prefix</v-col
                >
                <v-col class="colContainerWrapper" cols="10">
                  <v-data-table
                    :headers="numberPrefixHeaders"
                    :items="numberPrefixes"
                    :fixed-header="true"
                    item-value="value"
                    hide-default-footer
                    hide-default-header
                  content-wrap= "true"
                    density="compact"
                    class="fixed-width-table"
                  >
                    
                    <template v-slot:item="{ item }">
                      <tr>
                        <td class="custom-column">
                          <v-row style="justify-content: center;align-items: center;">
                        <div class="custom-column text-overflow">{{ item.value }}</div>
                        <div
                          style="
                            width:50px;
                            height: 25px;
                            justify-content: center;
                            background-color: #ffe974;
                            border-radius: 10px;
                            text-align: center;
                          "
                        >
                          (0.1)
                        </div>
                      </v-row>
                        </td>
                        <td class="custom-column">{{ item.price }}</td>
                        <td class="custom-column">{{ item.type }}</td>
                        <td class="custom-column">{{ item.valueType }}</td>
                        <td class="custom-column">{{ item.discountValue }}</td>
                      </tr>
                    </template>
                  </v-data-table>
                </v-col>
              </v-row>
              <!-- </v-col>
                </v-row> -->
            </v-card>
          </v-col>
          <v-col
            cols="3"
            style="display: flex; flex-direction: column; align-items: start"
          >
            <div style="font-weight: 700">Rate Calculation</div>
            <div>{{rateCalculationEquation}}</div>
          </v-col>
        </v-row>

        <div class="d-flex align-right justify-flex-end pt-2">
          <v-spacer></v-spacer>
          <v-btn
            prepend-icon="mdi-square-edit-outline"
            color="white"
            class="pl-8 pr-8 ma-1"
            >Edit Rate Card</v-btn
          >
        </div>
      </v-card-text>
    </v-card>
  </div>
</template>


<script>
export default {
  data() {
    return {
      rateCard: false,
      channelHeaders: [
        { title: "value", key: "value" },
        { title: "price", key: "price" },
        { title: "type", key: "type" },
        { title: "valueType", key: "valueType" },
        { title: "discountValue", key: "discountValue" },
      ],
      channels: [
        {
          value: "MCA",
          price: "1.00",
          type: "discount",
          valueType: "Static",
          discountValue: "0.1",
        },
        {
          value: "MCA",
          price: "1.00",
          type: "discount",
          valueType: "Static",
          discountValue: "0.1",
        },
      ],
      mediumHeaders: [
        { title: "value", key: "value" },
        { title: "price", key: "price" },
        { title: "type", key: "type" },
        { title: "valueType", key: "valueType" },
        { title: "discountValue", key: "discountValue" },
      ],
      mediums: [
        {
          value: "MCA",
          price: "1.00",
          type: "discount",
          valueType: "Static",
          discountValue: "0.1",
        },
        {
          value: "MCA",
          price: "1.00",
          type: "discount",
          valueType: "Static",
          discountValue: "0.1",
        },
      ],
      targetHeaders: [
        { title: "value", key: "value" },
        { title: "", key: "" },
        { title: "type", key: "type" },
        { title: "valueType", key: "valueType" },
        { title: "discountValue", key: "discountValue" },
      ],
      targets: [
        {
          value: "Level_1 (KYC)",
          type: "discount",
          valueType: "Static",
          discountValue: "0.1",
        },
        {
          value: "Level_2 (KYC)",
          type: "discount",
          valueType: "Static",
          discountValue: "0.1",
        },
      ],
      timeSlotHeaders: [
        { title: "value", key: "value" },
        { title: "", key: "" },
        { title: "type", key: "type" },
        { title: "valueType", key: "valueType" },
        { title: "discountValue", key: "discountValue" },
      ],
      timeSlots: [
        {
          value: "Hour 18 to 20",
          type: "discount",
          valueType: "Static",
          discountValue: "0.1",
        },
        {
          value: "Hour 18 to 20",
          type: "discount",
          valueType: "Static",
          discountValue: "0.1",
        },
      ],
      numberPrefixHeaders: [
        { title: "value", key: "value" },
        { title: "", key: "" },
        { title: "type", key: "type" },
        { title: "valueType", key: "valueType" },
        { title: "discountValue", key: "discountValue" },
      ],
      numberPrefixes: [
        {
          value: "9477",
          type: "discount",
          valueType: "Static",
          discountValue: "0.1",
        },
        {
          value: "9471",
          type: "discount",
          valueType: "Static",
          discountValue: "0.1",
        },
        
      ],
      rateCalculationEquation: "=( Base Cost + {Targeting L_1 + Targeting L_2 + Targeting L_3} +/- Time Slot increment/discount +/-  Number prefix increment/discount)  - Base Discount",
    };
  },
  props: {
    showSelectedUserBasedRateCard: Boolean,
  },
  watch: {
    showSelectedUserBasedRateCard: function (val) {
      if (val) {
        this.rateCard = true;
      }
    },
  },
  methods: {
    closeRateCard() {
      this.rateCard = false;
      this.$emit("close-user-based-rate-card", this.rateCard);
    },
  },
};
</script>

<style scoped>
.cardItems {
  padding: 10px;
  border: 1px solid #e0e0e0;
  text-align: center;
  justify-content: end;
}

.fixed-width-table {
  width: 100%;
  table-layout: fixed;
}

.fixed-width-table .custom-column {
  width: 100px; 
  word-wrap: break-word;
  white-space: normal;
  overflow-wrap: break-word;
  padding: 8px; 
}

.fixed-width-table tr {
}

.fixed-width-table td {
  flex: 1;
  text-align: center;
  padding: 8px;
}
</style>

