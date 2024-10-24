<template>
  <v-row class="rowContainerWrapper content-section">
    <v-col cols="12" class="colContainerWrapper px-3">
      <div
        style="
          display: flex;
          justify-content: space-between;
          align-items: center;
        "
      >
        <div style="font-size: 30px; font-weight: bold; color: #001d5a">
          Admin Reports
        </div>
        <div
          style="
            background-color: rgba(228, 238, 255, 1);
            border-radius: 8px;
            display: flex;
            gap: 20px;
            align-items: center;
          "
          class="px-4 py-2"
        >
          <v-img
            style="background-color: white; border-radius: 50px"
            src="@/assets/img/lightModeIcon.svg"
            width="30px"
            height="30px"
          ></v-img>
          <v-img
            style="background-color: white; border-radius: 50px"
            src="@/assets/img/darkModeIcon.svg"
            width="30px"
            height="30px"
          ></v-img>
        </div>
      </div>

      <v-row
        class="rowContainerWrapper mt-4"
        style="flex: 0; font-weight: bold"
      >
        Report Type
      </v-row>

      <v-row class="rowContainerWrapper" style="flex: 0">
        <v-col cols="4" class="px-0">
          <v-select
            :items="itemsReport"
            bg-color="white"
            v-model="reportType"
            variant="outlined"
            hide-details
            readonly
            density="compact"
          ></v-select>
        </v-col>
      </v-row>

      <v-row class="rowContainerWrapper" style="flex: 0">
        <v-col cols="6" class="px-0">
          <div
            class="d-flex align-center justify-space-between"
            style="font-weight: bold"
          >
            <div>Date</div>

            <div>From</div>

            <div
              class="pa-1"
              style="
                width: 30%;
                background-color: rgba(119, 135, 218, 1);
                border-radius: 5px;
                border: 1px;
              "
            >
              <v-date-input
                v-model="campaignFromDate"
                density="compact"
                @update:model-value="dateInputChanged"
                placeholder="Select a date"
                hide-details
                :hide-actions="true"
                prepend-icon=""
                variant="solo"
                color="rgba(119, 135, 218, 1)"
                style="
                  font-weight: bold;
                "
                append-inner-icon="$calendar"
              ></v-date-input>
            </div>

            <div>To</div>

            <div
              class="pa-1"
              style="
                width: 30%;
                background-color: rgba(119, 135, 218, 1);
                border-radius: 5px;
                border: 1px;
              "
            >
              <v-date-input
                v-model="campaignEndDate"
                density="compact"
                hide-details
                @update:model-value="dateInputChanged"
                placeholder="Select a date"
                :hide-actions="true"
                prepend-icon=""
                variant="solo"
                color="rgba(119, 135, 218, 1)"
                style="
                  font-weight: bold;
                "
                append-inner-icon="$calendar"
              ></v-date-input>
            </div>
          </div>
        </v-col>
      </v-row>

      <v-row
        class="rowContainerWrapper d-flex align-center justify-center"
        style="flex: 0; background-color: rgb(236 183 237)"
      >
        <span style="font-size: 25px"> Revenue Report</span>
      </v-row>

      <v-row
        class="rowContainerWrapper"
        style="display: flex; flex-direction: column; flex: 1 0 auto"
      >
        <div
          style="
            display: flex;
            flex-direction: column;
            flex: 1 0 auto;
            width: 100%;
          "
        >
          <v-card
            variant="flat"
            style="
              display: flex;
              flex-direction: column;
              flex: 1 0 auto;
              border: 1px solid #cbcbcb;
            "
          >
            <div style="display: flex; flex-direction: column; flex: 1 0 auto">
              <v-data-table
                style="flex: 1 0 auto; height: 100px; overflow-y: auto"
                :headers="reportHeaders"
                :loading="loading"
                :items="reportItems"
                hover
                return-object
                :fixed-header="true"
                item-value="userId"
                :items-per-page="itemsPerPage"
                @click:row="openSelectedRowDialog"
                class="elevation-1 custom-table"
                hide-default-footer
              >
                <template v-slot:[`item.advertiser`]="props">
                  {{
                    props.item.advertiser ? props.item.advertiser : "Advertiser"
                  }}
                </template>
                <template v-slot:[`item.totalRevenue`]="props">
                  {{
                    globals.CURRENCY +
                    ". " +
                    (Math.round(props.item.totalRevenue * 100) / 100).toFixed(2)
                  }}
                </template>
              </v-data-table>
            </div>
          </v-card>
        </div>
      </v-row>
    </v-col>
  </v-row>
</template>

<script>
import ApiService from "@/services/api.service";
import { mapActions } from "vuex";
import globals from "@/globals";

export default {
  data() {
    return {
      globals,
      reportType: "Revenue Report",
      campaignFromDate: null,
      campaignEndDate: null,
      campaignToDate: null,
      itemsReport: ["Revenue Report", "Campaign Report", "Ad Group Report"],
      reportHeaders: [
        { title: "Advertiser", key: "advertiser" },
        { title: "No. of Campaign", key: "campaignCount" },
        { title: "No. of Masks", key: "maskCount" },
        { title: "Total Impressions", key: "impressionCount" },
        { title: "Total Reach", key: "reachCount" },
        { title: "Total Revenue", key: "totalRevenue" },
      ],
      itemsPerPage: 10,
      loading: false,
      reportItems: [],
    };
  },

  created() {
    this.getRevenueReport();
  },

  methods: {
    ...mapActions(["setProcessing"]),
    openSelectedRowDialog() {
      console.log("openSelectedRowDialog");
    },

    dateInputChanged() {
      this.getRevenueReport();
    },

    getRevenueReport() {
      this.loading = true;

      const fromDateEpoch = this.campaignFromDate
        ? new Date(this.campaignFromDate).getTime() / 1000
        : 0;

      const toDateEpoch = this.campaignEndDate
        ? new Date(this.campaignEndDate).getTime() / 1000
        : 0;

      var options = {
        data: {
          filterData: [],
          orderField: "last_updated_at desc",
        },
      };

      if (fromDateEpoch && toDateEpoch) {
        options.data.filterData.push({
          property: "last_updated_at",
          value: fromDateEpoch,
          operator: "GREATER_THAN",
        });

        options.data.filterData.push({
          property: "last_updated_at",
          value: toDateEpoch,
          operator: "LESS_THAN",
          groupingOperator: "AND",
        });
      } else if (fromDateEpoch) {
        options.data.filterData.push({
          property: "last_updated_at",
          value: fromDateEpoch,
          operator: "GREATER_THAN",
        });
      } else if (toDateEpoch) {
        options.data.filterData.push({
          property: "last_updated_at",
          value: toDateEpoch,
          operator: "LESS_THAN",
        });
      }

      ApiService.getRevenueReport(
        options,
        (response) => {
          console.log(response);
          this.reportItems = response.data;
          this.loading = false;
        },
        (error) => {
          console.log(error);
          this.loading = false;
          // this.Alert.error(error.response.data.fault.description,true);
        }
      );
    },
  },
};
</script>

<style></style>