/**
 * Routing Core
 * 
 * Handles route configuration and auto-discovery
 */

import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ComponentType } from 'react';

export interface RouteConfig {
  path: string;
  component: React.LazyExoticComponent<ComponentType<any>> | ComponentType<any>;
  meta?: {
    title?: string;
    requiresAuth?: boolean;
    roles?: string[];
  };
  children?: RouteConfig[];
}

export function createRouter(routes: RouteConfig[]): React.ReactElement {
  const renderRoutes = (routeList: RouteConfig[]): React.ReactElement[] => {
    return routeList.map((route, index) => {
      const Component = route.component;
      return (
        <Route
          key={index}
          path={route.path}
          element={<Component />}
        />
      );
    });
  };

  return (
    <Routes>
      {renderRoutes(routes)}
      <Route path="*" element={<Navigate to={routes.length > 0 ? routes[0].path : "/" } replace />} />
    </Routes>
  );
}

/**
 * Auto-discover routes from pages directory
 */
export function discoverRoutes(pages: Record<string, ComponentType<any>>): RouteConfig[] {
  return Object.entries(pages).map(([name, component]) => {
    // Convert PascalCase to kebab-case for routes
    const path = name
      .replace(/([A-Z])/g, '-$1')
      .toLowerCase()
      .replace(/^-/, '')
      .replace(/page$/, '');

    return {
      path: `/${path}`,
      component,
      meta: {
        title: name.replace(/Page$/, ''),
      },
    };
  });
}

