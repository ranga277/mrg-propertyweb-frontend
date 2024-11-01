<template>
  <div class="content-wrap">
    <v-row class="rowContainerWrapper" style="flex: 0">
      <v-col cols="12" class="colContainerWrapper px-3 pb-0">
        <div style="
            display: flex;
            justify-content: space-between;
            align-items: center;
          ">
          <div style="font-size: 30px; font-weight: bold;" class="main-txt-color-class">
            Dashboard
          </div>

        </div>
      </v-col>
    </v-row>

    <v-row class="rowContainerWrapper content-section">
      <v-col cols="8" class="colContainerWrapper">
        <v-card rounded="lg" variant="outlined"  style="
            background-color: white;
            display: flex;
            flex-direction: column;
            flex: 1 0 auto;
            border-color: #cbcbcb;
          ">

          <div class="d-flex align-center justify-space-between pa-3">
            <div >Performance</div>
            <div class="d-flex align-center" style="gap: 5px;">
              <div class="pa-1" style="background-color: gainsboro; border-radius: 5px;" >June, 25,20204</div>
              <span>To</span>
              <div class="pa-1" style="background-color: gainsboro; border-radius: 5px;" >September, 25,20204</div>
              <v-icon>mdi-calendar-range</v-icon>
            </div>
          </div>

          <!-- :is-loading="true" -->
          <div style="
              flex: 1 0 auto;
              height: 100px;
              overflow-y: auto;
            " class="pa-2 main-txt-color-class">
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
        <v-card rounded="lg" variant="outlined" color="#cbcbcb" style="
            background-color: white;
            display: flex;
            flex-direction: column;
            flex: 1 0 auto;
          ">
          <div style="
              display: flex;
              flex-direction: column;
              row-gap: 5%;
              flex: 1 0 auto;
            " class="pa-2 main-txt-color-class">
            <!-- <div> -->

            <div style="flex: 1 0 auto; height: 100px; overflow-y: auto">
              <div v-for="(item, idx) in summaryList" :key="idx" style="
                  display: flex;
                  justify-content: space-between;
                  align-items: center;
                  padding: 3%;
                  border-radius: 10px;
                " class="mb-4 main-border-color-class">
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
          name: "Sellers Registered",
          value: 3,
        },
        {
          name: "Properties(Pending)",
          value: 1,
        },
        {
          name: "Agent(franchises/L1)",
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
            borderColor: "grey",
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
            borderColor: "grey",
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
      date1:'',
      date2:'',
    };
  },
  components: {
    Line,
    Bar,
    Doughnut,
  },
  created() { },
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