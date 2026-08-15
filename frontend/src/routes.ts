import { lazy } from "solid-js";
import type { RouteDefinition } from "@solidjs/router";
import Trackers from "./modules/trackers";
import TrackerData from "./modules/trackers/data";

export const routes: RouteDefinition[] = [
  {
    component: lazy(() => import('./lib/layouts/ProtectedLayout')),
    children: [
      {
        path: "/",
        component: Trackers,
        preload: TrackerData
      },
      {
        path: "/me",
        component: lazy(() => import("./modules/me")),
      },
    ],
  },
  {
    component: lazy(() => import('./lib/layouts/GuestLayout')),
    children: [
      {
        path: "/login",
        component: lazy(() => import("./modules/login")),
      },
      {
        path: "/register",
        component: lazy(() => import("./modules/register")),
      },
    ],
  },
  {
    path: "**",
    component: lazy(() => import("./errors/404")),
  },
];
