import { createRouter, createWebHashHistory } from 'vue-router';
import DashBoardPage from '../views/DashBoardPage.vue';
import LoginPage from "../views/LoginPage.vue";
import store from "../store";
import PageNotFoundPage from "../views/PageNotFoundPage.vue";
import SellersPage from "../views/SellersPage.vue";
import BuyersPage from "../views/BuyersPage.vue";
import PropertiesPage from "../views/PropertiesPage.vue";
import AgentsPage from "../views/AgentsPage.vue";
import StaffPage from "../views/StaffPage.vue";
import UserManagementPage from "../views/UserManagementPage.vue";
import CreateNewSellerPage from "../views/CreateNewSellersPage.vue"
import SellerDetailsPage from '@/views/SellerDetailsPage.vue';
import AddNewAgentPage from '@/views/AddNewAgentPage.vue';
import AddNewBuyerPage from '@/views/AddNewBuyerPage.vue';
import BuyersDetailsPage from '@/views/BuyerDetailsPage.vue'
import AddProjectPage from '../views/AddProjectPage.vue'
import AddNewPropertyPage from '@/views/AddNewPropertyPage.vue';

const routes = [
  {
    path: '/',
    name: 'DashBoardPage',
    component: DashBoardPage
  },
  {
    path: '/login',
    name: 'LoginPage',
    component: LoginPage
  },
  {
    path: "/sellers",
    name: "Sellers",
    component: SellersPage
  },
  {
    path: "/sellers/create",
    name: "CreateSellers",
    component: CreateNewSellerPage
  },
  {
    path: "/sellers/:id",
    name: "SellerDetails",
    component: SellerDetailsPage
  },
  {
    path: "/buyers",
    name: "Buyers",
    component: BuyersPage
  },
  {
    path: "/buyers/create",
    name: "AddNewBuyer",
    component: AddNewBuyerPage
  },
  {
    path: "/buyers/:id",
    name: "BuyersDetails",
    component: BuyersDetailsPage
  },
  {
    path: "/properties",
    name: "Properties",
    component: PropertiesPage
  },
  {
    path: "/agents",
    name: "Agents",
    component: AgentsPage
  },
  {
    path: "/agents/create",
    name: "AddNewAgent",
    component: AddNewAgentPage
  },
  {
    path: "/staff",
    name: "Staff",
    component: StaffPage
  },
  {
    path: "/user_management",
    name: "User Management",
    component: UserManagementPage
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'PageNotFoundPage',
    component: PageNotFoundPage
  },
  {
    path: "/properties/add_project/:id",
    name: "AddNewProject",
    component: AddProjectPage
  },
  {
    path: "/properties/create_property/:id",
    name: "CreateProperty",
    component: AddNewPropertyPage
  },

];

const router = createRouter({
  history: createWebHashHistory(process.env.BASE_URL),
  routes
});

export default router;

router.beforeEach(async (to) => {
  // redirect to login page if not logged in and trying to access a restricted page
  const publicPages = ['/login'];
  const authRequired = !publicPages.includes(to.path);

  if (authRequired && store.getters.getUser == null) {
    return '/login';
  }
});
