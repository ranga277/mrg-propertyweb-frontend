<template>
  <v-row class="rowContainerWrapper py-2">
    <v-col>
      <v-carousel v-model="selectedImage" show-arrows="hover" hide-delimiters>
        <v-carousel-item
          v-for="(image, img) in item.images"
          :key="img"
          :src="image.src"
          cover
        ></v-carousel-item>
      </v-carousel>
      <div style="display: flex; flex: 0; max-width: 600px">
        <v-slide-group
          v-model="selectedImage"
          selected-class="selectedSlideClass"
          mandatory
          show-arrows
        >
          <v-slide-group-item
            v-for="(image, img) in item.images"
            :key="img"
            v-slot="{ selectedClass }"
          >
            <v-img
              :class="['ma-4', selectedClass]"
              :src="image.src"
              max-height="200"
              width="100"
              @click="selectImage(img)"
            >
            </v-img>
          </v-slide-group-item>
        </v-slide-group>
      </div>
    </v-col>
    <v-col
      style="
        border-right: 1px solid black;
        display: flex;
        flex-direction: column;
        gap: 8px;
      "
    >
      <div>
        <div class="pb-2">Unit number</div>
        <v-text-field
          placeholder="Unit number"
          density="compact"
          variant="outlined"
          bg-color="white"
          hide-details
        ></v-text-field>
      </div>
      <div>
        <div class="pb-2">Tower number</div>
        <v-text-field
          placeholder="Tower number"
          density="compact"
          variant="outlined"
          bg-color="white"
          hide-details
        ></v-text-field>
      </div>
      <div>
        <div class="pb-2">Floor number</div>
        <v-text-field
          placeholder="Floor number"
          density="compact"
          variant="outlined"
          bg-color="white"
          hide-details
        ></v-text-field>
      </div>
      <div>
        <div class="pb-2">Inspection person name</div>
        <v-text-field
          placeholder="Inspection person name"
          density="compact"
          variant="outlined"
          bg-color="white"
          hide-details
        ></v-text-field>
      </div>
      <div>
        <div class="pb-2">Inspection person contact</div>
        <v-text-field
          placeholder="Inspection person contact"
          density="compact"
          variant="outlined"
          bg-color="white"
          hide-details
        ></v-text-field>
      </div>
      <div>
        <div class="pb-2">No.of units on the floor</div>
        <v-text-field
          placeholder="No.of units on the floor"
          density="compact"
          variant="outlined"
          bg-color="white"
          hide-details
        ></v-text-field>
      </div>
      <div>
        <div>Furnished</div>
        <v-row class="rowContainerWrapper">
          <v-col cols="6" class="pa-0">
            <v-checkbox
              density="compact"
              hide-details
              label="Furnished"
            ></v-checkbox>
          </v-col>
          <v-col cols="6" class="pa-0">
            <v-checkbox
              density="compact"
              hide-details
              label="Semi furnished"
            ></v-checkbox>
          </v-col>
        </v-row>
      </div>
      <div>
        <div class="pb-2">No.of units</div>
        <v-text-field
          placeholder="No.of units"
          density="compact"
          variant="outlined"
          bg-color="white"
          hide-details
        ></v-text-field>
      </div>
    </v-col>
    <v-col style="display: flex; flex-direction: column; gap: 8px">
      <v-row class="rowContainerWrapper">
        <v-col class="py-0 pl-0">
          <div class="pb-2">Attached bathrooms</div>
          <v-text-field
            placeholder="Unit number"
            density="compact"
            variant="outlined"
            bg-color="white"
            hide-details
          ></v-text-field>
        </v-col>
        <v-col class="py-0 pr-0">
          <div class="pb-2">Common bathrooms</div>
          <v-text-field
            placeholder="Unit number"
            density="compact"
            variant="outlined"
            bg-color="white"
            hide-details
          ></v-text-field>
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="py-0 pl-0">
          <div class="pb-2">Square feet area</div>
          <v-text-field
            placeholder="Square feet area"
            density="compact"
            variant="outlined"
            bg-color="white"
            hide-details
          ></v-text-field>
        </v-col>
        <v-col class="py-0 pr-0">
          <div class="pb-2">Balconies</div>
          <v-text-field
            placeholder="Balconies"
            density="compact"
            variant="outlined"
            bg-color="white"
            hide-details
          ></v-text-field>
        </v-col>
      </v-row>
      <div>
        <div
          style="
            display: flex;
            justify-content: space-between;
            align-items: center;
          "
        >
          Parking
          <div>
            <v-checkbox
              density="compact"
              hide-details
              label="Uncovered"
            ></v-checkbox>
          </div>
        </div>
        <div
          style="
            display: flex;
            justify-content: space-between;
            align-items: center;
          "
        >
          <v-text-field
            placeholder="Parking"
            density="compact"
            variant="outlined"
            bg-color="white"
            hide-details
          ></v-text-field>
          <v-icon color="primary" style="cursor: pointer">mdi-plus</v-icon>
        </div>
      </div>

      <div
        style="
          display: flex;
          justify-content: space-between;
          align-items: center;
        "
      >
        Layout of unit
        <v-icon color="primary" style="cursor: pointer">mdi-upload</v-icon>
      </div>
      <div>
        <div class="pb-2">No.of A/C</div>
        <v-text-field
          placeholder="No.of A/C"
          density="compact"
          variant="outlined"
          bg-color="white"
          hide-details
        ></v-text-field>
      </div>

      <div
        style="
          display: flex;
          justify-content: space-between;
          align-items: center;
        "
      >
        Foreigners only
        <v-checkbox density="compact" hide-details></v-checkbox>
      </div>
      <v-row
        class="rowContainerWrapper"
        style="
          display: flex;
          justify-content: space-between;
          align-items: center;
        "
      >
        <v-col class="py-0 pl-0">Minimum term</v-col>
        <v-col class="py-0 pr-0">
          <v-text-field
            placeholder="Minimum term"
            density="compact"
            variant="outlined"
            bg-color="white"
            hide-details
          ></v-text-field
        ></v-col>
      </v-row>
      <v-row
        class="rowContainerWrapper"
        style="
          display: flex;
          justify-content: space-between;
          align-items: center;
        "
      >
        <v-col class="py-0 pl-0">Rent in advance</v-col>
        <v-col class="py-0 pr-0"
          ><div style="display: flex; align-items: center">
            <v-text-field
              class="pr-2"
              placeholder="Rent in advance"
              density="compact"
              variant="outlined"
              bg-color="white"
              hide-details
            ></v-text-field>
            Months
          </div></v-col
        >
      </v-row>
      <v-row
        class="rowContainerWrapper"
        style="
          display: flex;
          justify-content: space-between;
          align-items: center;
        "
      >
        <v-col class="py-0 pl-0">Security Deposit</v-col>
        <v-col class="py-0 pr-0"
          ><v-text-field
            placeholder="Security Deposit"
            density="compact"
            variant="outlined"
            bg-color="white"
            hide-details
          ></v-text-field>
        </v-col>
      </v-row>
      <v-row
        class="rowContainerWrapper"
        style="
          display: flex;
          justify-content: space-between;
          align-items: center;
        "
      >
        <v-col class="py-0 pl-0">Rent</v-col>
        <v-col class="py-0 pr-0"
          ><v-text-field
            placeholder="Rent"
            density="compact"
            variant="outlined"
            bg-color="white"
            hide-details
          ></v-text-field>
        </v-col>
      </v-row>
      <div
        style="
          display: flex;
          justify-content: space-between;
          align-items: center;
        "
      >
        Attach photos
        <v-icon color="primary" style="cursor: pointer">mdi-upload</v-icon>
      </div>
    </v-col>
  </v-row>
</template>

<script>
export default {
  data() {
    return {
      selectedImage: 0,
    };
  },
  props: {
    item: Object,
  },
  methods: {
    selectImage(key) {
      this.selectedImage = key;
    },
  },
};
</script>

<style scoped>
.selectedSlideClass {
  border: 2px solid yellow;
}
</style>