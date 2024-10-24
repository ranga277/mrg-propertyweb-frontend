<template>
  <div class="content-wrap">
    <v-row class="rowContainerWrapper" style="flex: 0">
      <v-col cols="12" class="colContainerWrapper px-3 pb-0">
        <div
          style="
            display: flex;
            justify-content: space-between;
            align-items: center;
          "
        >
          <div style="font-size: 30px; font-weight: bold; color: #001d5a">
            Dashboard
          </div>
          <div style="display: flex; gap: 20px">
            <div
              class="py-2 px-4"
              style="
                border: 1px solid #cbcbcb;
                border-radius: 10px;
                display: flex;
                gap: 20px;
                align-items: center;
                color: #001d5a;
                font-weight: bold;
                background-color: white;
              "
            >
              <span width="25" height="25">
                <v-img
                  src="@/assets/shoppingbag.svg"
                  width="25px"
                  height="25px"
                  @click="gotoShoppingCart()"
                ></v-img>
              </span>
              <span> Credits </span>
              <span> {{ globals.CURRENCY }} 5000.00 </span>
              <v-btn rounded color="rgba(228, 238, 255, 1)"> Buy </v-btn>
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
        </div>
      </v-col>
    </v-row>
    <v-row class="rowContainerWrapper content-section">
      <v-col cols="8" class="colContainerWrapper">
        <v-card
          rounded="lg"
          variant="outlined"
          color="#cbcbcb"
          style="
            background-color: white;
            display: flex;
            flex-direction: column;
            flex: 1 0 auto;
          "
        >
          <!-- :is-loading="true" -->
          <div
            style="
              flex: 1 0 auto;
              color: #001d5a;
              height: 100px;
              overflow-y: auto;
            "
            class="pa-2"
          >
            <!-- <div> -->
            <div class="mb-10">
              <Line :data="datacollection" :options="options" />
            </div>
            <div>
              <Bar id="my-chart-id" :options="chartOptions" :data="chartData" />
            </div>
            <!-- </div> -->
          </div>
        </v-card>
      </v-col>
      <v-col cols="4" class="colContainerWrapper px-3" style="">
        <v-card
          rounded="lg"
          variant="outlined"
          color="#cbcbcb"
          style="
            background-color: white;
            display: flex;
            flex-direction: column;
            flex: 1 0 auto;
          "
        >
          <div
            style="
              display: flex;
              flex-direction: column;
              row-gap: 5%;
              flex: 1 0 auto;
              color: #001d5a;
            "
            class="pa-2"
          >
            <!-- <div> -->

            <div style="flex: 1 0 auto; height: 100px; overflow-y: auto">
              <div
                v-for="(item, idx) in summaryList"
                :key="idx"
                style="
                  display: flex;
                  justify-content: space-between;
                  align-items: center;
                  padding: 3%;
                  border: 1px solid #001d5a;
                  border-radius: 10px;
                "
                class="mb-4"
              >
                <div style="font-weight: bold; font-size: 20px">
                  {{ item.name }}
                </div>
                <div style="font-weight: bold; font-size: 20px">
                  {{ item.value }}
                </div>
              </div>
            </div>
            <div>
              <Doughnut :data="doughnutData" :options="doughnutOptions" />
            </div>
            <!-- </div> -->
          </div>
          <!-- {{ value }} -->
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>

<script>
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";
import { Line } from "vue-chartjs";
import { Bar } from "vue-chartjs";
import { Doughnut } from "vue-chartjs";
import globals from "@/globals";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

export default {
  data() {
    return {
      globals,
      summaryList: [
        {
          name: "Running",
          value: 3,
        },
        {
          name: "Paused",
          value: 1,
        },
        {
          name: "Approved",
          value: 1,
        },
        {
          name: "Pending Approval",
          value: 1,
        },
        {
          name: "Draft",
          value: 1,
        },
        {
          name: "Completed",
          value: 1,
        },
      ],
      datacollection: {
        labels: [
          "January",
          "February",
          "March",
          "April",
          "May",
          "June",
          "July",
          "August",
          "September",
          "October",
          "November",
          "December",
        ],
        datasets: [
          {
            label: "Data One",
            borderColor: "#00008B",
            backgroundColor: "#CCCCFF",
            data: [40, 39, 10, 40, 39, 80, 40],
            fill: false,
          },
        ],
      },
      options: {
        responsive: true,
      },
      chartData: {
        labels: [
          "Label 1",
          "Label 2",
          "Label 3",
          "Label 4",
          "Label 5",
          "Label 6",
        ],
        datasets: [
          {
            label: "Sample Data",
            data: [300, 250, 200, 150, 100, 50],
            borderWidth: 2,
            borderColor: "#00008B",
            backgroundColor: "#CCCCFF",
            barThickness: 10,
          },
        ],
      },
      chartOptions: {
        scales: {
          y: {
            beginAtZero: true,
            grid: {
              color: "#E0E0E0",
            },
          },
          x: {
            grid: {
              display: false,
            },
          },
        },
        plugins: {
          legend: {
            display: false,
          },
        },
      },
      doughnutData: {
        labels: ["Label 1", "Label 2", "Label 3", "Label 4"],
        datasets: [
          {
            backgroundColor: ["#41B883", "#E46651", "#00D8FF", "#DD1B16"],
            data: [40, 20, 80, 10],
          },
        ],
      },
      doughnutOptions: {
        responsive: true,
        maintainAspectRatio: false,
      },
      viewAccountDetails: false,
    };
  },
  components: {
    Line,
    Bar,
    Doughnut,
  },
  created() {},
  methods: {
  gotoShoppingCart() {
      // this.$router.push("/client");
  },
  closeAccountDetails() {
      this.viewAccountDetails = false;
    },
  },
};
</script>

<style>
canvas.custom-canvas {
  width: 100% !important;
}
</style>