import { createRouter, createRoute, createRootRoute } from '@tanstack/react-router';
import { z } from 'zod';
import { CharactersIndex } from './pages/index';
import  CharacterDetail  from './pages/character';
import { Outlet } from '@tanstack/react-router';

const MainLayout=() =>{
    return (
      <div className='min-h-screen bg-gray-50 p-4'>
        <Outlet />
      </div>
    );
  }


const MainRoute = createRootRoute({
  component: MainLayout,
});


const HomeRoute = createRoute({
  getParentRoute: () => MainRoute,
  path: '/',
  validateSearch: z.object({
    page: z.number().optional().default(1),
  }),
  component: CharactersIndex,
});


const DetailRoute = createRoute({
  getParentRoute: () => MainRoute,
  path: '/character/$id',
  component: CharacterDetail,
});


const allRoutes = MainRoute.addChildren([HomeRoute, DetailRoute]);


export const myRouter = createRouter({
  routeTree: allRoutes,
  defaultPreload: 'intent',
});