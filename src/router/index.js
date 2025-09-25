import { createRouter, createWebHashHistory } from 'vue-router';
import DashBoardPage from '@/views/DashBoardPage.vue';
import LoginPage from "@/views/LoginPage.vue";
import store from "@/store";
import PageNotFoundPage from "@/views/PageNotFoundPage.vue";
import SellersPage from "@/views/SellersPage.vue";
import BuyersPage from "@/views/BuyersPage.vue";
import PropertiesPage from "@/views/PropertiesPage.vue";
import AgentsPage from "@/views/AgentsPage.vue";
import StaffPage from "@/views/StaffPage.vue";
import UserManagementPage from "@/views/UserManagementPage.vue";
import ModifySellersPage from "@/components/sellers/ModifySellersPage.vue"
import SellerDetailsPage from '@/views/SellerDetailsPage.vue';
import ModifyAgentPage from '@/components/agents/ModifyAgentPage.vue';
import ModifyBuyerPage from '@/components/buyers/ModifyBuyerPage.vue';
import BuyersDetailsPage from '@/views/BuyerDetailsPage.vue'
import ModifyProjectPage from '@/components/projectComponents/ModifyProjectPage.vue'
import ModifyPropertyPage from '@/components/propertyComponents/ModifyPropertyPage.vue';
import ProjectsPage from "@/views/ProjectsPage.vue";
import ComponentTestPage from "@/views/ComponentTestPage.vue";
import ModifyStaffPage from '@/components/staff/ModifyStaffPage.vue';
import AgentDetailsPage from '@/views/AgentDetailsPage.vue';
import StaffDetailsPage from "@/views/StaffDetailsPage.vue";
import PublicURLPage from '@/views/PublicURLPage.vue';
import PropertiesDetailsPage from '@/views/PropertiesDetailsPage.vue';
import PopupTestPage from "@/views/PopupTestPage.vue";
import PromotionsPage from '@/views/PromotionsPage.vue';
import CalendarPage from '@/views/CalendarPage.vue';
import ProjectDetailsPage from '@/views/ProjectDetailsPage.vue'
import CallListPage from '@/views/CallListPage.vue';
import DocumentsPage from '@/views/DocumentsPage.vue';
import TaskPage from '@/views/TaskPage.vue';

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
    name: "SellersPage",
    component: SellersPage
  },
  {
    path: "/sellers/modify/:id",
    name: "ModifySellersPage",
    component: ModifySellersPage
  },
  {
    path: "/sellers/:id",
    name: "SellerDetailsPage",
    component: SellerDetailsPage
  },
  {
    path: "/buyers",
    name: "Buyers",
    component: BuyersPage
  },
  {
    path: "/buyers/modify/:id",
    name: "ModifyBuyerPage",
    component: ModifyBuyerPage
  },
  {
    path: "/buyers/:id",
    name: "BuyersDetailsPage",
    component: BuyersDetailsPage
  },
  {
    path: "/properties",
    name: "PropertiesPage",
    component: PropertiesPage
  },
  {
    path: "/agents",
    name: "AgentsPage",
    component: AgentsPage
  },
  {
    path: "/agents/modify/:id",
    name: "ModifyAgentPage",
    component: ModifyAgentPage
  },
  {
    path: "/agents/:id",
    name: "AgentDetailsPage",
    component: AgentDetailsPage
  },
  {
    path: "/user_management",
    name: "UserManagementPage",
    component: UserManagementPage
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'PageNotFoundPage',
    component: PageNotFoundPage
  },
  {
    path: "/properties/projects/modify/:id",
    name: "ModifyProjectPage",
    component: ModifyProjectPage
  },
  {
    path: "/properties/projects/:id/:class",
    name: "ProjectDetailsPage",
    component: ProjectDetailsPage
  },
  {
    path: "/properties/modify/:id",
    name: "ModifyPropertyPage",
    component: ModifyPropertyPage
  },
  {
    path: "/properties/:id/:class",
    name: "PropertiesDetailsPage",
    component: PropertiesDetailsPage
  },
  {
    path: "/properties/projects",
    name: "ProjectsPage",
    component: ProjectsPage
  },
  {
    path: "/staff",
    name: "StaffPage",
    component: StaffPage
  },
  {
    path: "/staff/modify/:id",
    name: "ModifyStaffPage",
    component: ModifyStaffPage
  },

  {
    path: "/staff/:id",
    name: "StaffDetailsPage",
    component: StaffDetailsPage
  },

  {
    path: '/public/:id',
    name: 'PublicURLPage',
    component: PublicURLPage
  },
  {
    path: "/test",
    name: "ComponentTestPage",
    component: ComponentTestPage
  },
  {
    path: "/popup_test",
    name: "PopupTestPage",
    component: PopupTestPage
  },
  {
    path: "/calendar",
    name: "CalendarPage",
    component: CalendarPage
  },
  {
    path: "/promotions",
    name: "PromotionsPage",
    component: PromotionsPage
  },
  {
    path: "/call_list",
    name: "CallListPage",
    component: CallListPage
  },

  {
    path: "/documents",
    name: "Documents",
    component: DocumentsPage
  },
    {
    path: "/tasks",
    name: "Tasks",
    component: TaskPage 
  },

];

const router = createRouter({
  history: createWebHashHistory(process.env.BASE_URL),
  routes
});

export default router;

// router.beforeEach(async (to) => {
//   // redirect to login page if not logged in and trying to access a restricted page
//   const publicPages = ['/login', '/public/:id'];
//   const authRequired = !publicPages.includes(to.path);

//   if (authRequired && store.getters.getUser == null) {
//     if(to.name != "PublicURLPage") return '/login';
//   }
// });

router.beforeEach(async (to) => {
  // List of public page names
  const publicPages = ['LoginPage', 'PublicURLPage'];

  // Check if authentication is required
  const authRequired = !publicPages.includes(to.name);

  if (authRequired && store.getters.getUser == null) {
    // Redirect to login unless navigating to PublicURLPage
    return { name: 'LoginPage' };
  }
});