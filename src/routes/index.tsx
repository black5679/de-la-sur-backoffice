import { Navigate, type RouteObject } from "react-router";
import MainLayout from "@/layouts/MainLayout.tsx";
import { lazy } from "react";
import ProtectedRoute from "./ProtectedRoute";

// Auth
const SignIn = lazy(() => import('@/views/sign-in'));

// Dashboards
const Dashboard = lazy(() => import("@/views/dashboard"));

// Error
const NotFound = lazy(() => import('@/views/error/404'));
const InternalServerError = lazy(() => import('@/views/error/500'));

// Users
const Users = lazy(() => import('@/views/users'));

// Inventory
const Vaults = lazy(() => import('@/views/inventory/vaults'));

const authRoutes: RouteObject[] = [{ path: "/sign-in", element: <SignIn /> }];

const errorRoutes: RouteObject[] = [
    { path: '/not-found', element: <NotFound /> },
    { path: '/internal-server-error', element: <InternalServerError /> }
]

const dashboardRoutes: RouteObject[] = [
  { path: "/dashboard", element: <Dashboard /> },
];

const userRoutes: RouteObject[] = [
    { path: "users", element: <Users />}
]

const inventoryRoutes: RouteObject[] = [
  
    { path: "vaults", children: [
      { path: "vaults", element: <Vaults/> }
    ]}
]

const allRoutes: RouteObject[] = [
  {
    element: (
      <ProtectedRoute>
        <MainLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: "/",
        element: <Navigate to="/dashboard" replace />,
      },
      ...dashboardRoutes,
      ...userRoutes,
      ...inventoryRoutes
    ],
  },
];

const otherRoutes: RouteObject[] = [...authRoutes, ...errorRoutes];

export const routes: RouteObject[] = [...allRoutes, ...otherRoutes, { path: '*', element: <NotFound /> }];
