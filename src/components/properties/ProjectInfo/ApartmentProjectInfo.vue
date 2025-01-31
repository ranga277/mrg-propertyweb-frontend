<template>
  <v-col
    class="pa-0"
    style="
      display: flex;
      flex-direction: column;
      gap: 10px;
      height: 100px;
      flex: 1 0 auto;
    "
  >
    <v-row
      class="rowContainerWrapper"
      style="
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex: 0;
      "
    >
      <div style="font-weight: bold">General Details</div>
    </v-row>
    <div>
      
        <v-row class="rowContainerWrapper" style="align-items: center">
          <v-col class="px-0 pr-3" cols="2">
            <div class="pb-2">Project Id :</div>
          </v-col>
          <v-col class="px-0 pr-3" cols="10">
            {{ dataObj.projectId ? dataObj.projectId : "---" }}
          
          </v-col>

        </v-row>

        <v-row class="rowContainerWrapper" style="align-items: center">
          <v-col class="px-0 pr-3" cols="2">
            <div class="pb-2">Project Name:</div>
          </v-col>
          <v-col class="px-0 pr-3" cols="10">
            {{ dataObj.name ? dataObj.name : "---" }}        
          
          </v-col>

        </v-row>

        <v-row class="rowContainerWrapper" style="align-items: center">
          <v-col class="px-0 pr-3" cols="2">
            <div class="pb-2">Developer:</div>
          </v-col>
          <v-col class="px-0 pr-3" cols="10">
            {{ dataObj.company ? dataObj.company : "---" }}    
          
          </v-col>
        </v-row>

        <v-row class="rowContainerWrapper" style="align-items: center">
          <v-col class="px-0 pr-3" cols="2">
            <div class="pb-2">Project Address:</div>
          </v-col>
          <v-col class="px-0 pr-3" cols="10">
            {{ dataObj.address ? dataObj.address : "---" }}
          
          </v-col>
        </v-row>

        <v-row class="rowContainerWrapper" style="align-items: center">
          <v-col class="px-0 pr-3" cols="2">
            <div class="pb-2">Contractor</div>
          </v-col>
          <v-col class="px-0 pr-3" cols="10">
            {{ dataObj.contractor ? dataObj.address : "---" }}
          
          </v-col>
        </v-row>
        <v-row class="rowContainerWrapper" style="align-items: center">
          <v-col class="px-0 pr-3" cols="2">
            <div class="pb-2">Location Pin</div>
          </v-col>
          <v-col class="px-0 pr-3" cols="10">
            <div style="display: flex;">
              <div style="margin-right: 10px;">
                {{
                  dataObj.province &&
                  dataObj.district &&
                  dataObj.locationCity &&
                  dataObj.dsDivision
                    ? dataObj.province +
                      ", " +
                      dataObj.district +
                      " District, " +
                      dataObj.locationCity +
                      " City, " +
                      dataObj.dsDivision +
                      " District Secretory Division"
                    : "---"
                }}

              </div>
          
                <div>
                  <v-btn
                v-if="
                  isPublic == false || (isPublic && unitRequestObj && unitRequestObj.isLocationCanShare)
                "
                :color="primaryColor"
                style="color: white"
                @click="
                  copyLocation(
                    unitRequestObj.locationLatitude,
                    unitRequestObj.locationLongitude
                  )
                "
                outlined
              >
                <v-icon left>mdi-content-copy</v-icon>
                {{ buttonText }}
              </v-btn>
                </div>

                
                </div>
                
          
          </v-col>
        </v-row>

        <v-row class="rowContainerWrapper" style="align-items: center">
          <v-col class="px-0 pr-3" cols="2">
            <div class="pb-2">Additional Notes</div>
          </v-col>
          <v-col class="px-0 pr-3" cols="10">
            {{ dataObj.additionalNotes ? dataObj.additionalNotes : "---" }}
          
          </v-col>
        </v-row>



        <v-row class="rowContainerWrapper" v-if="dataObj.landmarks.length > 0">
        <v-col class="pa-0 pr-3" cols="6">
          <div class="pb-2">Landmarks</div>
          <v-card            
            class="pa-3 mb-3"
            variant="outlined"
            color="#cbcbcb"
            rounded="lg"
          >
            <v-data-table
              density="compact"
              :headers="landmarksHeaders"
              :items="dataObj.landmarks"
              :fixed-header="true"
              class="custom-table"
              hide-default-footer
            >
              <template v-slot:[`item.name`]="{ item }">
                {{ item.name }}
              </template>
              <template v-slot:[`item.distance`]="{ item }">
                {{ item.distance + " Km" }}
              </template>
            </v-data-table>
          </v-card>
        </v-col>
        </v-row>
        
        <v-row class="rowContainerWrapper" v-if="dataObj.towns.length > 0">
        <v-col class="pa-0 pr-3" cols="6">
          <div class="pb-2">Towns</div>     
          <v-card            
          class="pa-3 mb-3"
            variant="outlined"
            color="#cbcbcb"
            rounded="lg"
          >
          <v-data-table
              density="compact"
              :headers="townsHeaders"
              :items="dataObj.towns"
              :fixed-header="true"
              class="custom-table"
              hide-default-footer
            >
              <template v-slot:[`item.name`]="{ item }">
                {{ item.name }}
              </template>
              <template v-slot:[`item.distance`]="{ item }">
                {{ item.distance + " Km" }}
              </template>
            </v-data-table>
          </v-card>
        </v-col>
        </v-row>

        
      <v-row class="rowContainerWrapper"  v-if="dataObj.busStops.length > 0">
        <v-col class="pa-0 pr-3" cols="6">
          <div class="pb-2">BosStops</div>          

          <v-card
           
            class="pa-3 mb-3"
            variant="outlined"
            color="#cbcbcb"
            rounded="lg"
          >
            <v-data-table
              density="compact"
              :headers="busStopsHeaders"
              :items="dataObj.busStops"
              :fixed-header="true"
              class="custom-table"
              hide-default-footer
            >
              <template v-slot:[`item.name`]="{ item }">
                {{ item.name }}
              </template>
              <template v-slot:[`item.distance`]="{ item }">
                {{ item.distance + " Km" }}
              </template>
            </v-data-table>
          </v-card>
        </v-col>
      </v-row>

      <v-row class="rowContainerWrapper"  v-if="dataObj.railwayStations.length > 0">
        <v-col class="pa-0 pr-3" cols="6">
          <div class="pb-2">Railway Stations</div>           

          <v-card
           
           class="pa-3 mb-3"
           variant="outlined"
           color="#cbcbcb"
           rounded="lg"
         >
           <v-data-table
             density="compact"
             :headers="railwayStationsHeaders"
             :items="dataObj.railwayStations"
             :fixed-header="true"
             class="custom-table"
             hide-default-footer
           >
             <template v-slot:[`item.name`]="{ item }">
               {{ item.name }}
             </template>
             <template v-slot:[`item.distance`]="{ item }">
               {{ item.distance + " Km" }}
             </template>
           </v-data-table>
          </v-card>
        </v-col>
      </v-row>
      
      <v-row class="rowContainerWrapper"  v-if="dataObj.metroStations.length > 0">
        <v-col class="pa-0 pr-3" cols="6">
          <div class="pb-2">Metro Stations</div>    
          <v-card
           
            class="pa-3 mb-3"
            variant="outlined"
            color="#cbcbcb"
            rounded="lg"
          >
            <v-data-table
              density="compact"
              :headers="metroStationsHeaders"
              :items="dataObj.metroStations"
              :fixed-header="true"
              class="custom-table"
              hide-default-footer
            >
              <template v-slot:[`item.name`]="{ item }">
                {{ item.name }}
              </template>
              <template v-slot:[`item.distance`]="{ item }">
                {{ item.distance + " Km" }}
              </template>
            </v-data-table>
          </v-card>
        </v-col>
        <v-col class="pa-0 pl-3"></v-col>
      </v-row>


<!-- 
      <v-row class="rowContainerWrapper"  v-if="dataObj.busStops.length > 0">
        <v-col class="pa-0 pr-3">
          <v-card
           
            class="pa-3 mb-3"
            variant="outlined"
            color="#cbcbcb"
            rounded="lg"
          >
            <v-data-table
              density="compact"
              :headers="busStopsHeaders"
              :items="dataObj.busStops"
              :fixed-header="true"
              class="custom-table"
              hide-default-footer
            >
              <template v-slot:[`item.name`]="{ item }">
                {{ item.name }}
              </template>
              <template v-slot:[`item.distance`]="{ item }">
                {{ item.distance + " Km" }}
              </template>
            </v-data-table>
          </v-card>
        </v-col>
        <v-col class="pa-0 pl-3">
          <v-card
            v-if="dataObj.railwayStations.length > 0"
            class="pa-3 mb-3"
            variant="outlined"
            color="#cbcbcb"
            rounded="lg"
          >
            <v-data-table
              density="compact"
              :headers="railwayStationsHeaders"
              :items="dataObj.railwayStations"
              :fixed-header="true"
              class="custom-table"
              hide-default-footer
            >
              <template v-slot:[`item.name`]="{ item }">
                {{ item.name }}
              </template>
              <template v-slot:[`item.distance`]="{ item }">
                {{ item.distance + " Km" }}
              </template>
            </v-data-table>
          </v-card>
        </v-col>
      </v-row>

      <v-row class="rowContainerWrapper">
        <v-col class="pa-0 pr-3">
          <v-card
            v-if="dataObj.metroStations.length > 0"
            class="pa-3 mb-3"
            variant="outlined"
            color="#cbcbcb"
            rounded="lg"
          >
            <v-data-table
              density="compact"
              :headers="metroStationsHeaders"
              :items="dataObj.metroStations"
              :fixed-header="true"
              class="custom-table"
              hide-default-footer
            >
              <template v-slot:[`item.name`]="{ item }">
                {{ item.name }}
              </template>
              <template v-slot:[`item.distance`]="{ item }">
                {{ item.distance + " Km" }}
              </template>
            </v-data-table>
          </v-card>
        </v-col>
        <v-col class="pa-0 pl-3"></v-col>
      </v-row> -->


      <v-row class="rowContainerWrapper" style="align-items: center">
          <v-col class="px-0 pr-3" cols="2">
            <div>Standby Generator</div>
          </v-col>
          <v-col class="px-0 pr-3" cols="10">
            {{ dataObj.standByGenerator ? dataObj.standByGenerator : "---" }}
          
          </v-col>
        </v-row>

        <v-row class="rowContainerWrapper" style="align-items: center">
          <v-col class="px-0 pr-3" cols="2">
            <div style="display: flex">Parking</div>
          </v-col>
          <v-col class="px-0 pr-3" cols="10">
            <div class="d-flex align-center" style="gap: 5px">
                <div
                  class="d-flex align-center"
                  v-for="(item, idx) in dataObj.parking"
                  :key="idx"
                >
                  <div>{{ item.name }}</div>
                  <v-checkbox
                    v-model="item.selected"
                    hide-details
                    density="compact"
                    readonly
                    :color="primaryColor"
                  ></v-checkbox>
                </div>
              </div>
          
          </v-col>          
        </v-row>


       





        <v-row class="rowContainerWrapper">

        
        <!-- <v-col class="px-0 pr-3" cols="4">
          
          




          <v-row class="rowContainerWrapper" style="align-items: center">
            <v-col class="pa-0">
              <div class="pb-2">Project Id </div>
            </v-col>
            <v-col class="pa-0">
              {{ dataObj.projectId ? dataObj.projectId : "---" }}
            </v-col>
          </v-row>
        </v-col> -->


        <!-- <v-col class="px-0 pl-3" cols="6">
          <v-row class="rowContainerWrapper" style="align-items: center">
            <v-col class="pa-0">
              <div class="pb-2">Project Name</div>
            </v-col>
            <v-col class="pa-0">
              {{ dataObj.name ? dataObj.name : "---" }}
            </v-col>
          </v-row>
        </v-col> -->
      </v-row>
      <v-row class="rowContainerWrapper">
        <!-- <v-col class="px-0 pr-3" cols="6">
          <v-row class="rowContainerWrapper" style="align-items: center">
            <v-col class="pa-0">
              <div class="pb-2">Developer</div>
            </v-col>
            <v-col class="pa-0">
              {{ dataObj.company ? dataObj.company : "---" }}
            </v-col>
          </v-row>
        </v-col> -->
        <!-- <v-col class="px-0 pl-3" cols="6">
          <v-row class="rowContainerWrapper" style="align-items: center">
            <v-col class="pa-0">
              <div class="pb-2">Project Address</div>
            </v-col>
            <v-col class="pa-0">
              {{ dataObj.address ? dataObj.address : "---" }}
            </v-col>
          </v-row>
        </v-col> -->
      </v-row>
      <v-row class="rowContainerWrapper">
        <!-- <v-col class="px-0 pr-3" cols="6">
          <v-row class="rowContainerWrapper" style="align-items: center">
            <v-col class="pa-0">
              <div class="pb-2">Contractor</div>
            </v-col>
            <v-col class="pa-0">
              {{ dataObj.contractor ? dataObj.address : "---" }}
            </v-col>
          </v-row>
        </v-col> -->
        <!-- <v-col class="px-0 pl-3" cols="6">
          <v-row class="rowContainerWrapper" style="align-items: center">
            <v-col class="pa-0">
              <div class="pb-2">Location Pin</div>
            </v-col>
            <v-col
              class="pa-0"
              style="display: flex; gap: 10px; align-items: center"
            >
              <div>
                {{
                  dataObj.province &&
                  dataObj.district &&
                  dataObj.locationCity &&
                  dataObj.dsDivision
                    ? dataObj.province +
                      ", " +
                      dataObj.district +
                      " District, " +
                      dataObj.locationCity +
                      " City, " +
                      dataObj.dsDivision +
                      " District Secretory Division"
                    : "---"
                }}
              </div>
              <v-btn
                v-if="
                  isPublic == false || (isPublic && unitRequestObj && unitRequestObj.isLocationCanShare)
                "
                :color="primaryColor"
                style="color: white"
                @click="
                  copyLocation(
                    dataObj.locationLatitude,
                    dataObj.locationLongitude
                  )
                "
                outlined
              >
                <v-icon left>mdi-content-copy</v-icon>
                {{ buttonText }}
              </v-btn>
            </v-col>
          </v-row>
        </v-col> -->
      </v-row>
      <v-row class="rowContainerWrapper">
        <!-- <v-col class="px-0 pr-3" cols="6">
          <v-row class="rowContainerWrapper" style="align-items: center">
            <v-col class="pa-0">
              <div class="pb-2">Additional Notes</div>
            </v-col>
            <v-col class="pa-0">
              {{ dataObj.additionalNotes ? dataObj.additionalNotes : "---" }}
            </v-col>
          </v-row>
        </v-col> -->
      </v-row>

      <v-row class="rowContainerWrapper">
        <!-- <v-col class="pa-0 pr-3">
          <v-card
            v-if="dataObj.landmarks.length > 0"
            class="pa-3 mb-3"
            variant="outlined"
            color="#cbcbcb"
            rounded="lg"
          >
            <v-data-table
              density="compact"
              :headers="landmarksHeaders"
              :items="dataObj.landmarks"
              :fixed-header="true"
              class="custom-table"
              hide-default-footer
            >
              <template v-slot:[`item.name`]="{ item }">
                {{ item.name }}
              </template>
              <template v-slot:[`item.distance`]="{ item }">
                {{ item.distance + " Km" }}
              </template>
            </v-data-table>
          </v-card>
        </v-col> -->
        <!-- <v-col class="pa-0 pl-3">
          <v-card
            v-if="dataObj.towns.length > 0"
            class="pa-3 mb-3"
            variant="outlined"
            color="#cbcbcb"
            rounded="lg"
          >
            <v-data-table
              density="compact"
              :headers="townsHeaders"
              :items="dataObj.towns"
              :fixed-header="true"
              class="custom-table"
              hide-default-footer
            >
              <template v-slot:[`item.name`]="{ item }">
                {{ item.name }}
              </template>
              <template v-slot:[`item.distance`]="{ item }">
                {{ item.distance + " Km" }}
              </template>
            </v-data-table>
          </v-card>
        </v-col> -->
      </v-row>
      <v-row class="rowContainerWrapper">
        <!-- <v-col class="pa-0 pr-3">
          <v-card
            v-if="dataObj.busStops.length > 0"
            class="pa-3 mb-3"
            variant="outlined"
            color="#cbcbcb"
            rounded="lg"
          >
            <v-data-table
              density="compact"
              :headers="busStopsHeaders"
              :items="dataObj.busStops"
              :fixed-header="true"
              class="custom-table"
              hide-default-footer
            >
              <template v-slot:[`item.name`]="{ item }">
                {{ item.name }}
              </template>
              <template v-slot:[`item.distance`]="{ item }">
                {{ item.distance + " Km" }}
              </template>
            </v-data-table>
          </v-card>
        </v-col> -->
        <!-- <v-col class="pa-0 pl-3">
          <v-card
            v-if="dataObj.railwayStations.length > 0"
            class="pa-3 mb-3"
            variant="outlined"
            color="#cbcbcb"
            rounded="lg"
          >
            <v-data-table
              density="compact"
              :headers="railwayStationsHeaders"
              :items="dataObj.railwayStations"
              :fixed-header="true"
              class="custom-table"
              hide-default-footer
            >
              <template v-slot:[`item.name`]="{ item }">
                {{ item.name }}
              </template>
              <template v-slot:[`item.distance`]="{ item }">
                {{ item.distance + " Km" }}
              </template>
            </v-data-table>
          </v-card>
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0 pr-3">
          <v-card
            v-if="dataObj.metroStations.length > 0"
            class="pa-3 mb-3"
            variant="outlined"
            color="#cbcbcb"
            rounded="lg"
          >
            <v-data-table
              density="compact"
              :headers="metroStationsHeaders"
              :items="dataObj.metroStations"
              :fixed-header="true"
              class="custom-table"
              hide-default-footer
            >
              <template v-slot:[`item.name`]="{ item }">
                {{ item.name }}
              </template>
              <template v-slot:[`item.distance`]="{ item }">
                {{ item.distance + " Km" }}
              </template>
            </v-data-table>
          </v-card>
        </v-col>
        <v-col class="pa-0 pl-3"></v-col> -->
      </v-row>

      <!-- <v-row class="rowContainerWrapper">
        <v-col class="pa-0 pr-3" cols="5">
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0">
              <div class="pb-2">Landmark</div>
            </v-col>
            <v-col
              class="pa-0"
              v-for="(item, idx) in dataObj.landmarks"
              :key="idx"
            >
              <div>
                {{ item.name }}
              </div>
            </v-col>
          </v-row>
        </v-col>
        <v-col class="px-0 py-1 pr-3" cols="2"> </v-col>
        <v-col class="px-0 py-1 pr-3" cols="5">
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0">
              <div class="pb-2">Distance</div>
            </v-col>
            <v-col
              class="pa-0"
              v-for="(item, idx) in dataObj.landmarks"
              :key="idx"
            >
              <div>
                {{ item.distance }}
              </div>
            </v-col>
          </v-row>
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0 pr-3" cols="5">
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0">
              <div class="pb-2">Town</div>
            </v-col>
            <v-col class="pa-0" v-for="(item, idx) in dataObj.towns" :key="idx">
              <div>
                {{ item.name }}
              </div>
            </v-col>
          </v-row>
        </v-col>
        <v-col class="px-0 py-1 pr-3" cols="2"> </v-col>
        <v-col class="px-0 py-1 pr-3" cols="5">
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0">
              <div class="pb-2">Distance</div>
            </v-col>
            <v-col class="pa-0" v-for="(item, idx) in dataObj.towns" :key="idx">
              <div>
                {{ item.distance }}
              </div>
            </v-col>
          </v-row>
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0 pr-3" cols="5">
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0">
              <div class="pb-2">Bus Stop</div>
            </v-col>
            <v-col
              class="pa-0"
              v-for="(item, idx) in dataObj.busStops"
              :key="idx"
            >
              <div>
                {{ item.name }}
              </div>
            </v-col>
          </v-row>
        </v-col>
        <v-col class="px-0 py-1 pr-3" cols="2"> </v-col>
        <v-col class="px-0 py-1 pr-3" cols="5">
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0">
              <div class="pb-2">Distance</div>
            </v-col>
            <v-col
              class="pa-0"
              v-for="(item, idx) in dataObj.busStops"
              :key="idx"
            >
              <div>
                {{ item.distance }}
              </div>
            </v-col>
          </v-row>
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0 pr-3" cols="5">
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0">
              <div class="pb-2">Railway station</div>
            </v-col>
            <v-col
              class="pa-0"
              v-for="(item, idx) in dataObj.railwayStations"
              :key="idx"
            >
              <div>
                {{ item.name }}
              </div>
            </v-col>
          </v-row>
        </v-col>
        <v-col class="px-0 py-1 pr-3" cols="2"> </v-col>
        <v-col class="px-0 py-1 pr-3" cols="5">
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0">
              <div class="pb-2">Distance</div>
            </v-col>
            <v-col
              class="pa-0"
              v-for="(item, idx) in dataObj.railwayStations"
              :key="idx"
            >
              <div>
                {{ item.distance }}
              </div>
            </v-col>
          </v-row>
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0 pr-3" cols="5">
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0">
              <div class="pb-2">Metro station</div>
            </v-col>
            <v-col
              class="pa-0"
              v-for="(item, idx) in dataObj.metroStations"
              :key="idx"
            >
              <div>
                {{ item.name }}
              </div>
            </v-col>
          </v-row>
        </v-col>
        <v-col class="px-0 py-1 pr-3" cols="2"> </v-col>
        <v-col class="px-0 py-1 pr-3" cols="5">
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0">
              <div class="pb-2">Distance</div>
            </v-col>
            <v-col
              class="pa-0"
              v-for="(item, idx) in dataObj.metroStations"
              :key="idx"
            >
              <div>
                {{ item.distance }}
              </div>
            </v-col>
          </v-row>
        </v-col>
      </v-row> -->

      <v-row
        class="rowContainerWrapper"
        style="display: flex; align-items: center"
      >
        <!-- <v-checkbox
          readonly
          hide-details
          density="compact"
          label="Water Sump"
          :color="primaryColor"
        ></v-checkbox>
        <v-checkbox
          readonly
          hide-details
          density="compact"
          label="Pressure Pump"
          :color="primaryColor"
        ></v-checkbox> -->


        <!-- <v-col class="pa-0 pr-3" cols="6">
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0">
              <div>Standby Generator</div>
            </v-col>
            <v-col class="pa-0">
              {{ dataObj.standByGenerator ? dataObj.standByGenerator : "---" }}
            </v-col>
          </v-row>
        </v-col> -->
        <!-- <v-col class="pa-0 pl-3" cols="6">
          <v-row
            class="rowContainerWrapper"
            style="display: flex; align-items: center"
          >
            <v-col class="pa-0">
              <div style="display: flex">Parking</div>
            </v-col>
            <v-col class="pa-0">
              <div class="d-flex align-center" style="gap: 5px">
                <div
                  class="d-flex align-center"
                  v-for="(item, idx) in dataObj.parking"
                  :key="idx"
                >
                  <div>{{ item.name }}</div>
                  <v-checkbox
                    v-model="item.selected"
                    hide-details
                    density="compact"
                    readonly
                    :color="primaryColor"
                  ></v-checkbox>
                </div>
              </div>
            </v-col>
          </v-row>
        </v-col> -->
      </v-row>
    </div>

    <!-- <div
      class="mx-3 px-2 py-3"
      style="border-radius: 10px; border: 1px solid #d3d3d3"
    >
      <div v-if="dataObj.towers.length > 0">
        <v-row class="rowContainerWrapper">
          <div>NO. Towers</div>
        </v-row>
        <v-row
          class="rowContainerWrapper"
          v-for="(item, idx) in dataObj.towers"
          :key="idx"
          style="
            display: flex;
            justify-content: space-between;
            align-items: center;
          "
        >
          <div>Tower {{ item.name }}</div>
          <div class="mr-2" style="display: flex">
            NO. Floors
            <div>
              {{ item.noOfFloors }}
            </div>
          </div>
          <div class="mr-2" style="display: flex">
            Units Per Floor
            <div>
              {{ item.unitsPerFloor }}
            </div>
          </div>
          <div class="mr-2" style="display: flex">
            Elevators
            <div>
              {{ item.noOfElevators }}
            </div>
          </div>
        </v-row>
      </div>
      <div v-else style="text-align: center">No data available</div>
    </div> -->
    <!-- <v-row
      class="rowContainerWrapper"
      style="
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex: 0;
      "
    >
      <div style="font-weight: bold" class="">Deeds</div>
    </v-row> -->

    <!-- <div class="" style="border-radius: 10px; border: 1px solid #d3d3d3">
      <v-radio-group
        v-model="dataObj.deedStatus"
        :color="primaryColor"
        inline
        hide-details
        readonly
        density="compact"
      >
        <div style="display: flex; justify-content: space-between; flex: 1">
          <div v-for="(item, idx) in deedsList" :key="idx">
            <v-radio
              :label="item.name"
              :value="item.name"
              hide-details
            ></v-radio>
          </div>
        </div>
      </v-radio-group>
      <div
        v-if="dataObj.deeds"
        style="
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          row-gap: 5px;
          column-gap: 5px;
        "
      >
        <div
          v-for="(item, idx) in dataObj.deeds"
          :key="idx"
          class="d-flex align-center mr-10"
        >
          <div class="">{{ item.name }}</div>
          <v-spacer></v-spacer>
          <v-checkbox
            readonly
            v-model="item.selected"
            hide-details
            density="compact"
            :color="primaryColor"
          ></v-checkbox>
        </div>
      </div>
      <div v-else style="text-align: center">No data available</div>
    </div> -->
    <v-row
      class="rowContainerWrapper"
      style="
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex: 0;
      "
    >
      <div style="font-weight: bold">Common Facilities</div>
    </v-row>
    <div class="" style="border-radius: 10px; border: 1px solid #d3d3d3">
      <div
        v-if="dataObj.commonFacilities.length > 0"
        style="
          display: grid;
          grid-template-columns: 1fr 1fr 1fr 1fr;
          row-gap: 5px;
          column-gap: 5px;
        "
      >
        <div
          v-for="(item, idx) in dataObj.commonFacilities"
          :key="idx"
          class="d-flex align-center"
        >
          <v-checkbox
            readonly
            v-model="item.selected"
            hide-details
            density="compact"
            :color="primaryColor"
          ></v-checkbox>
          <div>{{ item.name }}</div>
        </div>
      </div>
      <div v-else style="text-align: center">No data available</div>
    </div>
    <v-row
      class="rowContainerWrapper"
      style="
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex: 0;
      "
    >
      <div style="font-weight: bold" class="">Recreational Facilities</div>
    </v-row>
    <div class="" style="border-radius: 10px; border: 1px solid #d3d3d3">
      <div
        v-if="dataObj.additionalFeatures.length > 0"
        style="
          display: grid;
          grid-template-columns: 1fr 1fr 1fr 1fr;
          row-gap: 5px;
          column-gap: 5px;
        "
      >
        <div
          v-for="(item, idx) in dataObj.additionalFeatures"
          :key="idx"
          class="d-flex align-center"
        >
          <v-checkbox
            readonly
            v-model="item.selected"
            hide-details
            density="compact"
            :color="primaryColor"
          ></v-checkbox>
          <div>{{ item.name }}</div>
        </div>
      </div>
      <div v-else style="text-align: center">No data available</div>
    </div>

    <v-row
      class="rowContainerWrapper"
      style="
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex: 0;
      "
    >
      <!-- <div style="font-weight: bold" class="">Tower Details</div> -->
      <v-col class="pa-0">
        <div
          style="display: flex; border-bottom: 1px solid black; font-size: 18px"
        >
          Tower Details
        </div>
      </v-col>
    </v-row>
    <v-row
      class="rowContainerWrapper"
      style="display: flex; align-items: center; gap: 10px"
      v-if="!selectedTower"
    >
      <div>No. of Towers :</div>
      <div>{{ dataObj.towers.length > 0 ? dataObj.towers.length : "---" }}</div>
    </v-row>
    <v-row
      class="rowContainerWrapper pa-0"
      v-for="(item, idx) in filterTowers(dataObj.towers, selectedTower)"
      :key="idx" justify="space-between"
    >
      <v-col
        style="
          border: 1px solid black;
          display: flex;
          flex-direction: column;
          gap: 10px;
          border-radius: 5px;
          
        "
        
      >
      <!-- <
      <div>
        <div>Tower No. Or Name : </div> 
      <div>
        <v-text-field
                  class="custom-error-field"
                  v-model="item.name"
                  label=""
                  variant="outlined"
                  density="compact"
                  placeholder=""
                  bg-color="white"
                  hide-details
                  readonly
                  width="100%"
                ></v-text-field>  
                
      </div>

      </div>

      <div>
        <div>Tower No. Or Name : </div> 
      <div>
        <v-text-field
                  class="custom-error-field"
                  v-model="item.name"
                  label=""
                  variant="outlined"
                  density="compact"
                  placeholder=""
                  bg-color="white"
                  hide-details
                  readonly
                  width="100%"
                ></v-text-field>  
                
      </div>

      </div> -->
      
      
      
          <v-row class="rowContainerWrapper pa-0">

          <v-row class="rowContainerWrapper" style="align-items: center">

            <v-col  >
              <div>Tower No. Or Name : </div> 
            

            </v-col>
            <v-col cols="7">
              <v-text-field
                  class="custom-error-field"
                  v-model="item.name"
                  label=""
                  variant="outlined"
                  density="compact"
                  placeholder=""
                  bg-color="white"
                  hide-details
                  readonly
                  width="100%"
                ></v-text-field>  
                

            </v-col>
           
         
               
        
               
                         
        </v-row>
        <v-row class="rowContainerWrapper" style="align-items: center">
          <v-col >
            <div style="display: flex">No. of Floors :</div>
          </v-col>
          <v-col cols="8">
            <v-text-field
                  v-model.number="item.noOfElevators"
                  type="number"
                  min="0"
                  label=""
                  variant="outlined"
                  density="compact"
                  persistent-counter
                  placeholder=""
                  bg-color="white"
                  hide-details
                  readonly
                ></v-text-field>
          
          </v-col>
        </v-row>


        <v-row class="rowContainerWrapper" style="align-items: center">
          <v-col >
            <div style="display: flex">Elevators :</div>
          </v-col>
          <v-col  cols="8" >
            <v-text-field
                  v-model.number="item.noOfElevators"
                  type="number"
                  min="0"
                  label=""
                  variant="outlined"
                  density="compact"
                  persistent-counter
                  placeholder=""
                  bg-color="white"
                  hide-details
                  readonly
                ></v-text-field>
          
          </v-col>
        </v-row>

       


          
          <!-- <v-col class="pa-0 pr-2" cols="6">
            <v-row
              class="rowContainerWrapper"
              style="display: flex; align-items: center"
            >
              <v-col class="pa-0 pr-2" cols="3">
                <div>Tower No. Or Name</div>
              </v-col>
              <v-col class="pa-0 pl-2" cols="9">
                <v-text-field
                  class="custom-error-field"
                  v-model="item.name"
                  label=""
                  variant="outlined"
                  density="compact"
                  placeholder=""
                  bg-color="white"
                  hide-details
                  readonly
                ></v-text-field>
              </v-col>
            </v-row>
          </v-col> -->
          <!-- <v-col class="pa-0 px-2" cols="3">
            <v-row
              class="rowContainerWrapper"
              style="display: flex; align-items: center"
            >
              <v-col class="pa-0 pr-2" cols="4">
                <div style="display: flex">No. of Floors</div>
              </v-col>
              <v-col class="pa-0 pl-2" cols="8">
                <v-text-field
                  class="custom-error-field"
                  type="number"
                  v-model.number="item.noOfFloors"
                  label=""
                  min="1"
                  variant="outlined"
                  density="compact"
                  persistent-counter
                  placeholder=""
                  bg-color="white"
                  hide-details
                  readonly
                ></v-text-field>
              </v-col>
            </v-row>
          </v-col> -->
          <!-- <v-col class="pa-0 pl-2" cols="3">
            <v-row
              class="rowContainerWrapper"
              style="display: flex; align-items: center"
            >
              <v-col class="pa-0 pr-2" cols="4">
                <div style="display: flex">Elevators</div>
              </v-col>
              <v-col class="pa-0 pl-2" cols="8">
                <v-text-field
                  v-model.number="item.noOfElevators"
                  type="number"
                  min="0"
                  label=""
                  variant="outlined"
                  density="compact"
                  persistent-counter
                  placeholder=""
                  bg-color="white"
                  hide-details
                  readonly
                ></v-text-field>
              </v-col>
            </v-row>
          </v-col> -->
        </v-row>

        <v-row class="rowContainerWrapper" style="align-items: center">
          <v-col cols="2" >
            <div >Deed Status :</div>
          </v-col>
          <v-col cols="10">
            {{ item.deedStatus ? item.deedStatus : "---" }}
          
          </v-col >
        </v-row>
        
        <v-row class="rowContainerWrapper" style="  display: flex; flex-direction: column;" >
         
            <div style=" border-bottom: 1px solid black">
              Tower Based Facilities
            </div>       

       
            <div
             
              v-if="item.features && item.features.length > 0"
            >
              <div
                v-for="(item, idx) in item.features"
                :key="idx"
                class="d-flex align-center"
              >
                <v-checkbox
                  v-model="item.selected"
                  hide-details
                  density="compact"
                  :color="primaryColor"
                  readonly
                ></v-checkbox>
                <div>{{ item.name }}</div>
              </div>
            </div>
            <div v-else style="padding-top: 5px">No tower based facilities</div>
         
        </v-row>

        <v-row class="rowContainerWrapper">
          <!-- <v-col class="px-0 pr-3" cols="6">
            <v-row class="rowContainerWrapper" style="align-items: center">
              <v-col class="pa-0 pr-2" cols="3">
                <div >Deed Status :</div>
              </v-col>
              <v-col class="pa-0 pl-2" cols="9">
                {{ item.deedStatus ? item.deedStatus : "---" }}
              </v-col>
            </v-row>
          </v-col> -->
        </v-row>
        <v-row class="rowContainerWrapper">
          <!-- <v-col class="pa-0">
            <div style="display: flex; border-bottom: 1px solid black">
              Tower Based Facilities
            </div>
            <div
              style="
                display: grid;
                grid-template-columns: 1fr 1fr 1fr 1fr;
                row-gap: 5px;
                column-gap: 5px;
              "
              v-if="item.features && item.features.length > 0"
            >
              <div
                v-for="(item, idx) in item.features"
                :key="idx"
                class="d-flex align-center"
              >
                <v-checkbox
                  v-model="item.selected"
                  hide-details
                  density="compact"
                  :color="primaryColor"
                  readonly
                ></v-checkbox>
                <div>{{ item.name }}</div>
              </div>
            </div>
            <div v-else style="padding-top: 5px">No tower based facilities</div>
          </v-col> -->
        </v-row>
      </v-col>
    </v-row>
  </v-col>
</template>

<script>
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
import { CommonEnums } from "@/commons/enums";
import Service from "@/services/api.service";
import { mapActions } from "vuex";

export default {
  data() {
    return {
      primaryColor: ColorVariables.mainTxtColor,
      primaryBtnColor: ColorVariables.mainTxtColor,
      btnColor: ColorVariables.mainBtnColor,
      dataObj: {},
      landmarksHeaders: [
        { title: "Landmarks", key: "name" },
        { title: "Distance", key: "distance" },
      ],
      townsHeaders: [
        { title: "Towns", key: "name" },
        { title: "Distance", key: "distance" },
      ],
      busStopsHeaders: [
        { title: "BusStops", key: "name" },
        { title: "Distance", key: "distance" },
      ],
      railwayStationsHeaders: [
        { title: "Railway Stations", key: "name" },
        { title: "Distance", key: "distance" },
      ],
      metroStationsHeaders: [
        { title: "Metro Stations", key: "name" },
        { title: "Distance", key: "distance" },
      ],
      towerDetailHeaders: [
        { title: "Tower", key: "name" },
        { title: "Number of Floors", key: "noOfFloors" },
        { title: "Units per Floor", key: "unitsPerFloor" },
        { title: "Number of Elevators", key: "noOfElevators" },
      ],
      deedsList: [
        {
          name: "Deed ready",
          selected: false,
          checkBoxVisible: true,
        },
        {
          name: "COC available",
          selected: false,
          checkBoxVisible: false,
        },
        {
          name: "CMAC available",
          selected: false,
          checkBoxVisible: false,
        },
        {
          name: "CDD available",
          selected: false,
          checkBoxVisible: false,
        },
      ],
      buttonText: "Copy",
    };
  },
  props: {
    projectRequestObj: Object,
    isPublic: Boolean,
    selectedTower: String,
    unitRequestObj: Object
  },
  watch: {
    projectRequestObj: {
      handler: function (val) {
        if (Object.keys(val).length > 0) {
          this.dataObj = val;
        }
      },
      deep: true,
    },
    // selectedTower: {
    //   handler: function (val) {
    //     if (val) {
    //       var selectedTwr = this.projectRequestObj.towers.find(
    //         (e) => e.name == val
    //       );
    //       if (selectedTwr) {
    //         this.dataObj.towers = [];
    //         this.dataObj.towers.push(selectedTwr);
    //       }
    //     }
    //   },
    //   deep: true,
    // },
  },
  methods: {
    ...mapActions(["setProcessing"]),
    copyLocation(locationLatitude, locationLongitude) {
      if (!locationLatitude || !locationLongitude) {
        console.error("Invalid latitude or longitude");
        return;
      }

      // Generate the Google Maps link
      const googleMapsLink = `https://www.google.com/maps?q=${locationLatitude},${locationLongitude}`;

      // Copy the link to the clipboard
      navigator.clipboard
        .writeText(googleMapsLink)
        .then(() => {

          // Update button text to "Copied"
          this.buttonText = "Copied";

          // Reset the button text after 2 seconds
          setTimeout(() => {
            this.buttonText = "Copy";
          }, 2000);
        })
        .catch((error) => {
          console.error("Failed to copy the link to clipboard:", error);
        });
    },
    getCommon(mode, type) {
      this.setProcessing(true);
      const options = {
        data: {
          type: type,
        },
      };
      Service.getCommon(
        options,
        (res) => {
          // console.log(res.data);
          var data = res.data;
          if (type == CommonEnums.APARTMENT_PROJECT_COMMON_FACILITIES) {
            for (let index = 0; index < data.length; index++) {
              const element = data[index];
              if (
                !this.dataObj.commonFacilities.find((e) => e.name == element)
              ) {
                this.dataObj.commonFacilities.push({
                  name: element,
                  selected:
                    mode == "ADD" ? true : mode == "EDIT" ? false : true,
                  checkBoxVisible: true,
                });
              }
            }
            if (mode != "BOTH") {
              this.dataObj.commonFacilities.sort((a, b) =>
                a.name.localeCompare(b.name)
              );
            }
          }
          if (type == CommonEnums.APARTMENT_PROJECT_RECREATIONAL_FACILITIES) {
            for (let index = 0; index < data.length; index++) {
              const element = data[index];
              if (
                !this.dataObj.additionalFeatures.find((e) => e.name == element)
              ) {
                this.dataObj.additionalFeatures.push({
                  name: element,
                  selected:
                    mode == "ADD" ? true : mode == "EDIT" ? false : true,
                  checkBoxVisible: true,
                });
              }
            }
            if (mode != "BOTH") {
              this.dataObj.additionalFeatures.sort((a, b) =>
                a.name.localeCompare(b.name)
              );
            }
          }
          this.setProcessing(false);
        },
        (err) => {
          console.log(err);
          this.setProcessing(false);
        }
      );
    },
    filterTowers(towers, selectedTower) {
      if (selectedTower) {
        var selectedTwr = towers.find((e) => e.name == selectedTower);
        if (selectedTwr) {
          return [selectedTwr];
        }
      } else {
        return towers;
      }
    },
  },
  created() {
    this.dataObj = this.projectRequestObj;
    this.getCommon("EDIT", CommonEnums.APARTMENT_PROJECT_COMMON_FACILITIES);
    this.getCommon(
      "EDIT",
      CommonEnums.APARTMENT_PROJECT_RECREATIONAL_FACILITIES
    );
    // if (this.selectedTower) {
    //   var selectedTwr = this.projectRequestObj.towers.find(
    //     (e) => e.name == this.selectedTower
    //   );
    //   if (selectedTwr) {
    //     this.dataObj.towers = [];
    //     this.dataObj.towers.push(selectedTwr);
    //   }
    // }
    // this.landmarksArray = [];
    // if (this.dataObj.landmarks.length > 0) {
    //   this.dataObj.landmarks.forEach((element) => {
    //     this.landmark = {};
    //     this.landmark.name = element.name;
    //     this.landmark.distance = element.distance;
    //     this.landmarksArray.push(this.landmark);
    //   });
    // }
  },
};
</script>

<style></style>
