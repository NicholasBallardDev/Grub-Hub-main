import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { Register } from './components/register/register';
import { Dashboard } from './components/dashboard/dashboard';
import { RecipeList } from './components/recipe-list/recipe-list';
import { RecipeAdd } from './components/recipe-add/recipe-add';
import { RecipeEdit } from './components/recipe-edit/recipe-edit';
import { InventoryList } from './components/inventory-list/inventory-list';
import { InventoryAdd } from './components/inventory-add/inventory-add';
import { InventoryEdit } from './components/inventory-edit/inventory-edit';
import { authGuard } from './guards/auth-guard';
import { RecipeFilter } from './components/recipe-filter/recipe-filter';
import { RecipeReccomend } from './components/recipe-reccomend/recipe-reccomend';

export const routes: Routes = [
    { path: 'login', component: Login, canActivate: [authGuard] },
    { path: 'register', component: Register, canActivate: [authGuard] },
    { path: 'dashboard', component: Dashboard, canActivate: [authGuard] },
    { path: 'recipe-list', component: RecipeList, canActivate: [authGuard], data: { roles: ['chef'] } },
    { path: 'recipe-add', component: RecipeAdd, canActivate: [authGuard], data: { roles: ['chef'] } },
    { path: 'recipe-edit', component: RecipeEdit, canActivate: [authGuard], data: { roles: ['chef'] } },
    { path: 'recipe-filter', component: RecipeFilter, canActivate: [authGuard], data: { roles: ['chef'] } },
    { path: 'recipe-recommend', component: RecipeReccomend, canActivate: [authGuard], data: { roles: ['chef'] } },
    { path: 'inventory-list', component: InventoryList, canActivate: [authGuard], data: { roles: ['chef','admin','manager'] } },
    { path: 'inventory-add', component: InventoryAdd, canActivate: [authGuard], data: { roles: ['chef','admin','manager'] } },
    { path: 'inventory-edit', component: InventoryEdit, canActivate: [authGuard], data: { roles: ['chef','admin','manager'] } },
    { path: '**', redirectTo: 'dashboard' } 
];

