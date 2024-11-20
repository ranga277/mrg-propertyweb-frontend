<template>
  <div v-if="activeTab === tabType.INFO">
    <v-row class="rowContainerWrapper">
      <v-col cols="6">
        <v-card
          class="pa-2"
          style="border-radius: 5px; background-color: #f7fbff"
        >
          <v-row
            class="rowContainerWrapper content-section"
            style="display: flex; flex-direction: column; flex: 1"
          >
            <v-col
              cols="12"
              class="colContainerWrapper"
              style="flex: 1 0 auto; overflow-y: auto"
            >
              <!-- <v-container class="fill-height"> -->
              <v-row justify="center">
                <v-col class="colContainerWrapper">
                  <v-row>
                    <v-col cols="6">
                      <div
                        style="
                          font-weight: bold;
                          padding-bottom: 5px;
                          display: flex;
                        "
                      >
                        Unit Name
                      </div>
                      <div class="mb-5">
                        <v-row class="rowContainerWrapper">
                          <div class="info-text">A</div>
                        </v-row>
                      </div>
                      <div
                        style="
                          font-weight: bold;
                          padding-bottom: 5px;
                          display: flex;
                        "
                      >
                        Tower Number
                      </div>
                      <div class="mb-5">
                        <v-row class="rowContainerWrapper">
                          <div class="info-text">123</div>
                        </v-row>
                      </div>
                      <div
                        style="
                          font-weight: bold;
                          padding-bottom: 5px;
                          display: flex;
                        "
                      >
                        Floor Number
                      </div>
                      <div class="mb-5">
                        <v-row class="rowContainerWrapper">
                          <div class="info-text">3</div>
                        </v-row>
                      </div>
                      <div
                        style="
                          font-weight: bold;
                          padding-bottom: 5px;
                          display: flex;
                        "
                      >
                        Inspection Person Name
                      </div>
                      <div class="mb-5">
                        <v-row class="rowContainerWrapper">
                          <div class="info-text">Soanso</div>
                        </v-row>
                      </div>
                      <div
                        style="
                          font-weight: bold;
                          padding-bottom: 5px;
                          display: flex;
                        "
                      >
                        Inspection Person Contact
                      </div>
                      <div class="mb-5">
                        <v-row class="rowContainerWrapper">
                          <div class="info-text">+94771234567</div>
                        </v-row>
                      </div>
                      <div
                        style="
                          font-weight: bold;
                          padding-bottom: 5px;
                          display: flex;
                        "
                      >
                        Number of Units on the Floor
                      </div>
                      <div class="mb-5">
                        <v-row class="rowContainerWrapper">
                          <div class="info-text">4</div>
                        </v-row>
                      </div>
                      <div
                        style="
                          font-weight: bold;
                          padding-bottom: 5px;
                          display: flex;
                        "
                      >
                        Furnished
                      </div>
                      <v-row class="mx-0 mb-2">
                        <div class="d-flex align-center">
                          <v-checkbox
                            v-model="furnishingType"
                            value="Furnished"
                            hide-details
                            density="compact"
                          ></v-checkbox>
                          <div>Furnished</div>
                        </div>
                        <div class="d-flex align-center ml-10">
                          <v-checkbox
                            v-model="furnishingType"
                            value="Semi Furnished"
                            hide-details
                            density="compact"
                          ></v-checkbox>
                          <div>Semi Furnished</div>
                        </div>
                      </v-row>
                      <div
                        style="
                          font-weight: bold;
                          padding-bottom: 5px;
                          display: flex;
                        "
                      >
                        Number of Rooms
                      </div>
                      <div class="mb-5">
                        <v-row class="rowContainerWrapper">
                          <div class="info-text">1</div>
                        </v-row>
                      </div>
                    </v-col>
                    <v-col style="border-left: 1px solid #cbcbcb" cols="6">
                      <div
                        style="
                          display: grid;
                          grid-template-columns: 1fr 1fr;
                          row-gap: 5px;
                          column-gap: 5px;
                        "
                      >
                        <div>
                          <div
                            style="
                              font-weight: bold;
                              padding-bottom: 5px;
                              display: flex;
                            "
                          >
                            Attached Bathrooms
                          </div>
                          <div class="mb-5">
                            <v-row class="rowContainerWrapper">
                              <div class="info-text">1</div>
                            </v-row>
                          </div>
                        </div>
                        <div>
                          <div
                            style="
                              font-weight: bold;
                              padding-bottom: 5px;
                              display: flex;
                            "
                          >
                            Common bathrooms
                          </div>
                          <div class="mb-0">
                            <v-row class="rowContainerWrapper">
                              <div class="info-text">1</div>
                            </v-row>
                          </div>
                        </div>
                      </div>
                      <div
                        style="
                          display: grid;
                          grid-template-columns: 1fr 1fr;
                          row-gap: 5px;
                          column-gap: 5px;
                          padding-bottom: 0px;
                        "
                      >
                        <div>
                          <div
                            style="
                              font-weight: bold;
                              padding-bottom: 5px;
                              display: flex;
                            "
                          >
                            Balconies
                          </div>
                          <div class="mb-5">
                            <v-row class="rowContainerWrapper">
                              <div class="info-text">1</div>
                            </v-row>
                          </div>
                        </div>
                        <div>
                          <div
                            style="
                              font-weight: bold;
                              padding-bottom: 5px;
                              display: flex;
                            "
                          >
                            Square Feet Area
                          </div>
                          <div class="mb-5">
                            <v-row class="rowContainerWrapper">
                              <div class="info-text">300</div>
                            </v-row>
                          </div>
                        </div>
                      </div>
                      <div
                        style="
                          display: grid;
                          grid-template-columns: 1fr 1fr 1fr;
                          row-gap: 5px;
                          align-items: center;
                          margin-bottom: 0px;
                        "
                      >
                        <div style="font-weight: bold; display: flex">
                          Parking
                        </div>
                        <v-spacer></v-spacer>
                        <div class="d-flex align-center">
                          <v-checkbox
                            v-model="uncoveredStatus"
                            value="Uncovered"
                            hide-details
                            density="compact"
                          ></v-checkbox>
                          <div>Uncovered</div>
                        </div>
                      </div>
                      <div
                        style="
                          display: flex;
                          justify-content: space-between;
                          align-items: center;
                        "
                        class="mb-5"
                      >
                        <v-row class="rowContainerWrapper">
                          <div class="info-text">A</div>
                        </v-row>
                        <v-icon color="primary" style="cursor: pointer"
                          >mdi-plus</v-icon
                        >
                      </div>
                      <div
                        style="
                          display: grid;
                          grid-template-columns: 1fr 1fr;
                          row-gap: 5px;
                          align-items: center;
                        "
                        class="mb-5"
                      >
                        <div style="font-weight: bold; display: flex">
                          Layout of Unit
                        </div>

                        <div
                          style="
                            display: grid;
                            align-items: right;
                            justify-content: right;
                          "
                        >
                          <v-spacer></v-spacer>
                          <v-icon>mdi-upload</v-icon>
                        </div>
                      </div>
                      <div
                        style="
                          font-weight: bold;
                          padding-bottom: 5px;
                          display: flex;
                        "
                      >
                        Number of A/C
                      </div>
                      <div class="mb-5">
                        <v-row class="rowContainerWrapper">
                          <div class="info-text">4</div>
                        </v-row>
                      </div>
                      <div
                        style="
                          display: grid;
                          grid-template-columns: 1fr 1fr;
                          row-gap: 5px;
                          align-items: center;
                          margin-bottom: 10px;
                        "
                      >
                        <div style="font-weight: bold; display: flex">
                          Foreigners Only
                        </div>

                        <div
                          style="
                            display: grid;
                            align-items: right;
                            justify-content: right;
                          "
                        >
                          <v-spacer></v-spacer>
                          <div class="d-flex align-center">
                            <v-checkbox
                              value="foreignersOnly"
                              hide-details
                              density="compact"
                            ></v-checkbox>
                          </div>
                        </div>
                      </div>
                      <div
                        style="
                          display: grid;
                          grid-template-columns: 1fr 1fr;
                          row-gap: 5px;
                          align-items: center;
                          margin-bottom: 10px;
                        "
                      >
                        <div style="font-weight: bold; display: flex">
                          Minimum Term
                        </div>
                        <div>
                          <v-row class="rowContainerWrapper">
                            <div class="info-text">A</div>
                          </v-row>
                        </div>
                      </div>
                      <div
                        style="
                          display: grid;
                          grid-template-columns: 1fr 1fr;
                          row-gap: 5px;
                          align-items: center;
                          margin-bottom: 10px;
                        "
                      >
                        <div style="font-weight: bold; display: flex">
                          Rent in Advance
                        </div>

                        <div class="d-flex align-center justify-space-between">
                          <v-spacer></v-spacer>
                          <div>
                            <v-row class="rowContainerWrapper">
                              <div class="info-text">6</div>
                            </v-row>
                          </div>
                          <div class="ml-1">Months</div>
                        </div>
                      </div>
                      <div
                        style="
                          display: grid;
                          grid-template-columns: 1fr 1fr;
                          row-gap: 5px;
                          align-items: center;
                          margin-bottom: 10px;
                        "
                      >
                        <div style="font-weight: bold; display: flex">
                          Security Deposit
                        </div>
                        <div>
                          <div>
                            <v-row class="rowContainerWrapper">
                              <div class="info-text">10000000</div>
                            </v-row>
                          </div>
                        </div>
                      </div>
                      <div
                        style="
                          display: grid;
                          grid-template-columns: 1fr 1fr;
                          row-gap: 5px;
                          align-items: center;
                          margin-bottom: 10px;
                        "
                      >
                        <div style="font-weight: bold; display: flex">Rent</div>
                        <div>
                          <div>
                            <v-row class="rowContainerWrapper">
                              <div class="info-text">300000</div>
                            </v-row>
                          </div>
                        </div>
                      </div>
                      <div
                        style="
                          display: grid;
                          grid-template-columns: 1fr 1fr;
                          row-gap: 5px;
                          align-items: center;
                          margin-bottom: 10px;
                        "
                      >
                        <div style="font-weight: bold; display: flex">
                          Attach Photos
                        </div>

                        <div
                          style="
                            display: grid;
                            align-items: right;
                            justify-content: right;
                          "
                        >
                          <v-spacer></v-spacer>
                          <v-icon>mdi-upload</v-icon>
                        </div>
                      </div>
                    </v-col>
                  </v-row>
                </v-col>
              </v-row>
              <!-- </v-container> -->
            </v-col>
          </v-row>
        </v-card>
      </v-col>
      <v-col cols="6">
        <v-carousel show-arrows="hover">
          <v-carousel-item :src="image" cover></v-carousel-item>
        </v-carousel>
      </v-col>
    </v-row>
  </div>
</template>

<script>
export default {
  data() {
    return {
      furnishingType: "Furnished",
      UncoveredStatus: "Covered",
      image:
        "https://www.oppeinhome.com/upload/images/ueditor/20230912/top-kitchen-design-ideas-that-inspire-you-1.webp",
    };
  },
  props: {
    activeTab: String,
    tabType: Object,
  },
};
</script>

<style>
</style>