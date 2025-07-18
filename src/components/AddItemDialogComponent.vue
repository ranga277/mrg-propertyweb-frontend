<template>
  <!-- <v-row justify="center"> -->
  <v-dialog
    :key="key"
    :retain-focus="false"
    v-model="dialog"
    persistent
    max-width="500"
  >
    <v-card>
      <v-toolbar color="#0B7A89" density="compact" :flat="true">
        <v-toolbar-title
          >Add {{ addItemObj.title ? ( addItemObj.title=="Promotion" ? "Data" : addItemObj.title ): "" }}</v-toolbar-title
        >
        <v-btn icon="mdi-close" @click="cancel"></v-btn>
        <!-- <v-icon size="25"  @click="cancel">mdi-close</v-icon> -->
      </v-toolbar>
      <v-card-text class="mt-4 pb-0">
        <v-form ref="addItemRef">
          <v-container>
            <div>Name</div>
            <v-text-field
              class="custom-error-field"
              hide-details
              variant="outlined"
              density="compact"
              v-model="inputMsg"
              placeholder="Enter name"
              required
              :rules="[(v) => !!v || '*Required']"
            >
            </v-text-field>
            <div v-if="addItemObj.showDistance">
              <div class="pt-2">Distance (KM)</div>
              <v-text-field
                hide-details
                variant="outlined"
                density="compact"
                v-model.number="distance"
                placeholder="Enter distance"
                v-on:keypress="isFloatNumber($event)"
              >
              </v-text-field>
            </div>
            <div v-if="addItemObj.showDescription">
              <div class="pt-2">Description</div>
              <v-text-field
                hide-details
                variant="outlined"
                density="compact"
                v-model="description"
                placeholder="Enter description"
              >
              </v-text-field>
            </div>
            <div v-if="addItemObj.showGated">
              <div class="pt-2">Gated Community Feature</div>
              <v-checkbox
                v-model="gated"
                hide-details
                density="compact"
                :color="primaryColor"
              >
              </v-checkbox>
            </div>
          </v-container>
        </v-form>
      </v-card-text>

      <v-card-actions class="px-9 pb-4 mt-5">
        <v-btn
          color="#0B7A89"
          width="200px"
          class="px-4"
          variant="outlined"
          rounded
          @click="cancel"
        >
          Cancel
        </v-btn>
        <v-spacer></v-spacer>
        <v-btn
          color="#0B7A89"
          class="px-4"
          width="200px"
          variant="flat"
          rounded
          @click="confirm"
        >
          Add
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
  <!-- </v-row> -->
</template>

<script>
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
export default {
  data() {
    return {
      primaryColor: ColorVariables.mainTxtColor,
      dialog: false,
      key: Math.random(),
      inputMsg: "",
      distance: 0,
      description: "",
      gated: false,
    };
  },
  watch: {
    viewDialog: function (val) {
      if (val) {
        this.key = Math.random();
        this.dialog = true;
      }
    },
  },
  props: {
    addItemObj: Object,
    viewDialog: Boolean,
  },
  methods: {
    cancel() {
      this.dialog = false;
      this.$emit("cancel-clicked");
      this.inputMsg = "";
      this.distance = 0;
      this.description = "";
      this.gated = false;
    },
    confirm() {
      
      this.$refs.addItemRef.validate();
      if (this.inputMsg) {
        this.dialog = false;
        this.$emit(
          "confirm-clicked",
          this.inputMsg,
          this.addItemObj,
          this.distance,
          this.description,
          this.gated
        );
        this.inputMsg = "";
        this.distance = 0;
        this.description = "";
        this.gated = false;
      }
    },
    isFloatNumber(e) {
      let char = String.fromCharCode(e.keyCode);
      let inputValue = e.target.value;
      if (/^[0-9]$/.test(char)) {
        // if (inputValue.length === 0 && char === "0") {
        //   e.preventDefault();
        // }
        return true;
      }
      if (char === "." && inputValue.length > 0 && !inputValue.includes(".")) {
        return true;
      }
      e.preventDefault();
    },
  },
  created() {
    this.key = Math.random();
  },
};
</script>