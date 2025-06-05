<template>
  <v-expansion-panels v-model="panel" flat tile>
    <v-expansion-panel elevation="0">
      <v-expansion-panel-text>
        <template v-slot:default>
          <v-card flat class="pa-6 elevation-1 rounded-lg" color="white">
            <v-container fluid>
              <v-row dense class="mb-2">
                <!-- Column 1 -->
                <v-col cols="12" md="4">
                  <v-text-field
                    class="mb-4"
                    variant="outlined"
                    density="compact"
                    persistent-counter
                    placeholder="Ref No"
                    bg-color="white"
                    hide-details
                    v-model="filtersData.refNo"
                    label="Ref No"
                  ></v-text-field>

                  <v-text-field
                    class="mb-4"
                    variant="outlined"
                    density="compact"
                    persistent-counter
                    placeholder="Seller No"
                    bg-color="white"
                    hide-details
                    v-model="filtersData.sellerNo"
                    label="Seller No"
                  ></v-text-field>

                  <v-text-field
                    class="mb-4"
                    variant="outlined"
                    density="compact"
                    persistent-counter
                    placeholder="Seller Name"
                    bg-color="white"
                    hide-details
                    v-model="filtersData.sellerName"
                    label="Seller Name"
                  ></v-text-field>
                </v-col>

                <!-- Column 2 -->
                <v-col cols="12" md="4">
                  <v-select
                    class="mb-4"
                    variant="outlined"
                    density="compact"
                    persistent-counter
                    placeholder="Location"
                    bg-color="white"
                    hide-details
                    v-model="filtersData.location"
                    :items="locationOptions"
                    label="Location"
                  ></v-select>

                  <v-row dense>
                    <v-col cols="6">
                      <v-text-field
                        class="mb-4"
                        variant="outlined"
                        density="compact"
                        placeholder="Land Extent Min"
                        bg-color="white"
                        hide-details
                        v-model="filtersData.landExtentMin"
                        label="Land Extent Min"
                        type="number"
                      ></v-text-field>
                    </v-col>
                    <v-col cols="6">
                      <v-text-field
                        class="mb-4"
                        variant="outlined"
                        density="compact"
                        placeholder="Land Extent Max"
                        bg-color="white"
                        hide-details
                        v-model="filtersData.landExtentMax"
                        label="Land Extent Max"
                        type="number"
                      ></v-text-field>
                    </v-col>
                  </v-row>
                </v-col>

                <!-- Column 3 -->
                <v-col cols="12" md="4">
                  <v-row dense>
                    <v-col cols="6">
                      <v-text-field
                        class="mb-4"
                        variant="outlined"
                        density="compact"
                        placeholder="Price Min"
                        bg-color="white"
                        hide-details
                        v-model="filtersData.priceMin"
                        label="Price Min"
                        type="number"
                      ></v-text-field>
                    </v-col>
                    <v-col cols="6">
                      <v-text-field
                        class="mb-4"
                        variant="outlined"
                        density="compact"
                        placeholder="Price Max"
                        bg-color="white"
                        hide-details
                        v-model="filtersData.priceMax"
                        label="Price Max"
                        type="number"
                      ></v-text-field>
                    </v-col>
                  </v-row>

                  <input
                    type="date"
                    id="startDate"
                    name="startDate"
                    v-model="filtersData.startDate"
                    class="custom-date-input"
                    placeholder="Start Date"
                  />

                  <input
                    type="date"
                    id="endDate"
                    name="endDate"
                    v-model="filtersData.endDate"
                    class="custom-date-input"
                    placeholder="Etart Date"
                  />

                  <!-- <v-text-field
                    class="mb-4"
                    variant="outlined"
                    density="compact"
                    placeholder="Created Date To"
                    bg-color="white"
                    hide-details
                    v-model="filtersData.endDate"
                    label="Created Date To"
                    readonly
                  ></v-text-field> -->
                </v-col>
              </v-row>

              <!-- Buttons -->
              <v-row justify="end" class="mt-4">
                <v-btn
                  color="#ea0234"
                  variant="text"
                  class="mr-3"
                  @click="$emit('reset')"
                >
                  <v-icon left style="color: #ea0234" class="pr-2">mdi-replay</v-icon> Reset
                </v-btn>
                <v-btn
                  color="primary"
                  variant="flat"
                  @click="$emit('apply', filtersData)"
                >
                  <v-icon left>mdi-check</v-icon> Apply
                </v-btn>
              </v-row>
            </v-container>
          </v-card>
        </template>
      </v-expansion-panel-text>
    </v-expansion-panel>
  </v-expansion-panels>
</template>

<script>
export default {
  props: {
    filters: Object,
    locationOptions: Array,
  },
  data() {
    return {
      panel: [0],
      startDateMenu: false,
      endDateMenu: false,
      filtersData: { ...this.filters },
    };
  },
  watch: {
    filters: {
      deep: true,
      handler(newVal) {
        this.filtersData = { ...newVal };
      },
    },
  },
};
</script>
<style scoped>
.custom-date-input {
  border: 1px solid #c0c0c0;
  border-radius: 4px;
  padding: 10px 12px;
  height: 40px;
  font-size: 16px;
  background-color: white;
  color: #000;
  width: 100%;
  box-sizing: border-box;
  transition: border-color 0.2s ease-in-out;
  margin-bottom: 1rem; /* or 1rem */
}

.custom-date-input:focus {
  border-color: #1976d2; /* Vuetify primary color */
  outline: none;
}
</style>
