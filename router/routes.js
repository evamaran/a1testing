// views
import Home from "../pages/home.js";
import Test from "../pages/test.js";
import Login, { initLogin } from "../pages/login.js";
import AddPage from "../pages/add-page.js";
import TeacherDashboard from "../pages/teacher-dashboard.js";

const routes = [
	{ path: "/", view: Home },
	{ path: "/test", view: Test },
	{ path: "/login", view: Login, init: initLogin },
	{ path: "/dashboard", view: TeacherDashboard },
	{
		path: "/student",
		view: AddPage,
		properties: {
			item: "results",
			srcMob: "/public/img/add-students-table.png",
			srcDesktop: "/public/img/add-students-table-desktop.png",
		},
	},
	{
		path: "/add-teachers",
		view: AddPage,
		properties: {
			item: "teachers",
			srcMob: "/public/img/add-teachers-table.png",
			srcDesktop: "/public/img/add-teachers-table-desktop.png",
		},
	},
	{
		path: "/add-results",
		view: AddPage,
		properties: {
			item: "results",
			srcMob: "/public/img/add-results-table.png",
			srcDesktop: "/public/img/add-results-table-desktop.png",
		},
	},
	{
		path: "/add-school",
		view: AddPage,
		properties: {
			item: "school",
			srcMob: "/public/img/add-school-table.png",
			srcDesktop: "/public/img/add-school-table-desktop.png",
		},
	},
];

export default routes;
