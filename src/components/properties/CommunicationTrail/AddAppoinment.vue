<template>
  <div>
    <v-dialog max-width="800px">
      <!-- Activator Button -->
      <template v-slot:activator="{ props: activatorProps }">
        <v-btn class="ma-1" v-bind="activatorProps">
          <v-icon start class="bg-grey rounded-lg">mdi-plus</v-icon>
          Appointment
        </v-btn>
      </template>

      <!-- Dialog Content -->
      <template v-slot:default="{ isActive }">
        <v-card>
          <v-card-title class="headline ma-3 d-flex">
            Add Appointment

            <v-spacer></v-spacer>
            <!-- Pushes the cross icon to the right -->

            <v-icon @click="isActive.value = false">mdi-close</v-icon>
          </v-card-title>

          <v-card-text class="ma-2">
            <!-- Property and Agent IDs -->
            <v-row class="ma-1">
              <h5 class="ma-1">Property ID</h5>
              <h5 class="ma-1">Agent ID</h5>
            </v-row>

            <!-- Date and Time Inputs -->
            <v-row class="align-center justify-left">
              <v-col cols="3">
                <label class="mr-2"><strong>Sat Date</strong></label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  v-model="currentDate"
                  class="mr-3 rounded-lg pa-2"
                  style="
                    width: 180px;
                    height: 40px;
                    border: none;
                    outline: none;
                    box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.2);
                  "
                />
              </v-col>
              <v-col cols="4">
                <div class="ml-8">
                  <label class="mr-2"><strong>Time</strong></label>
                  <input
                    type="time"
                    id="time"
                    name="time"
                    v-model="currentTime"
                    class="mr-3 rounded-lg pa-2"
                    style="
                      width: 130px;
                      height: 40px;
                      border: none;
                      outline: none;
                      box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.2);
                    "
                  />
                </div>
              </v-col>
            </v-row>

            <!-- Invitee and Combobox -->
            <v-row class="d-flex">
              <v-col cols="8" class="d-flex">
                <label class="mr-3"><strong>Invitee</strong></label>

                <v-chip class="mr-2" color="blue">Buyer</v-chip>
                <v-combobox
                  :items="[
                    'California',
                    'Colorado',
                    'Florida',
                    'Georgia',
                    'Texas',
                    'Wyoming',
                  ]"
                  class="mr-2"
                  style="width: 350px"
                ></v-combobox>
              </v-col>
              <v-col cols="4" class="d-flex">
                <label class="mr-2"><strong>Invite Seller too</strong></label>
                <input
                  type="checkbox"
                  id="inviteSeller"
                  name="inviteSeller"
                  value="inviteSeller"
                  style="width: 20px; height: 20px; accent-color: red"
                />
              </v-col>
            </v-row>

            <!-- Location Selection -->
            <v-row class="d-flex ma-1">
              <div class="mr-3 d-flex align-center">
                <label class="mr-r"><strong>Location</strong></label>
              </div>

              <!-- <v-col class="d-flex" cols="9"> -->
              <div class="mr-3 d-flex align-center">
                <input
                  type="radio"
                  id="propertyLocation"
                  name="location"
                  value="propertyLocation"
                  style="accent-color: red; height: 18px; width: 18px"
                  v-model="selectedLocation"
                />
                <label for="propertyLocation" class="ma-1"
                  >Property Location</label
                >
              </div>

              <div class="mr-3 d-flex align-center">
                <input
                  type="radio"
                  id="bimsaraHO"
                  name="location"
                  value="bimsaraHO"
                  style="accent-color: red; height: 18px; width: 18px"
                  v-model="selectedLocation"
                />
                <label for="bimsaraHO" class="ma-1">Bimsara HO</label>
              </div>

              <div class="mr-3 d-flex align-center">
                <input
                  type="radio"
                  id="setLocation"
                  name="location"
                  value="setLocation"
                  style="accent-color: red; height: 18px; width: 18px"
                  v-model="selectedLocation"
                />
                <label for="setLocation" class="ma-1">Set The Location</label>
              </div>
            </v-row>
            <v-row class="ma-1" v-if="selectedLocation === 'setLocation'">
              <input
                type="text"
                placeholder="Google Maps Location Coordinates"
                style="
                  width: 750px;
                  height: 40px;
                  border: none;
                  outline: none;
                  box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.2);
                "
                class="rounded-lg pa-2"
              />
            </v-row>
            <v-row class="ma-1">
              <label class="mb-1 mt-3"><strong> General Note</strong> </label>
              <br />

              <input
                type="text"
                placeholder="Brief Description about appointment"
                style="
                  width: 750px;
                  height: 40px;
                  border: none;
                  outline: none;
                  box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.2);
                "
                class="rounded-lg pa-2"
              />
            </v-row>
          </v-card-text>

          <!-- Card Actions -->
          <v-card-actions class="ma-3">
            <v-spacer></v-spacer>
            <v-btn
              @click="isActive.value = false"
              style="color: red; box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.2)"
              >Cancel</v-btn
            >

            <v-btn
              style="color: gray; box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.2)"
              >Create Appointment</v-btn
            >
          </v-card-actions>
        </v-card>
      </template>
    </v-dialog>
  </div>
</template>

<script>
export default {
  data() {
    return {
      selectedLocation: "",
      currentDate: new Date().toISOString().slice(0, 10),
      currentTime: new Date().toISOString().slice(11, 16),
    };
  },
};
</script>
