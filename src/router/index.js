import {createRouter, createWebHistory} from "vue-router";
import CatalogComponent from "@/components/product/ProductCatalogComponent.vue";
import ShopComponent from "@/components/shop/ShopComponent.vue";
import ProductComponent from "@/components/product/ProductComponent.vue";
import IdeaComponent from "@/components/idea/IdeaComponent.vue";
import ConstructorComponent from "@/components/constructor/ConstructorComponent.vue";
import IdeasCatalogComponent from "@/components/idea/IdeasCatalogComponent.vue";
import ConstructorCatalogComponent from "@/components/constructor/ConstructorCatalogComponent.vue";
import CartComponent from "@/components/order/CartComponent.vue";
import LoginComponent from "@/components/user/LoginComponent.vue";
import OrdersListComponent from "@/components/order/OrdersListComponent.vue";
import ProfileComponent from "@/components/user/ProfileComponent.vue";
import OrderComponent from "@/components/order/OrderComponent.vue";
import BecomeMasterComponent from "@/components/user/BecomeMasterComponent.vue";
import CreateShopComponent from "@/components/shop/CreateShopComponent.vue";
import CreateProductComponent from "@/components/product/CreateProductComponent.vue";
import CreateIdeaComponent from "@/components/idea/CreateIdeaComponent.vue";
import CreateConstructorComponent from "@/components/constructor/CreateConstructorComponent.vue";
import NotificationListComponent from "@/components/notification/NotificationListComponent.vue";
import NotificationComponent from "@/components/notification/NotificationComponent.vue";
import RegisterComponent from "@/components/user/RegisterComponent.vue";
import {useAuthStore} from "@/stores/auth.js";

const routes = [
    {
        path: '/',
        name: 'Catalog',
        component: CatalogComponent
    },
    {
        path: '/shop/:shopId',
        name: 'Shop',
        component: ShopComponent
    },
    {
        path: '/shop/create',
        name: 'MyShop',
        component: CreateShopComponent,
        meta: {
            requiresAuth: true,
            requiresMaster: true
        }
    },
    {
        path: '/product/:productId',
        name: 'Product',
        component: ProductComponent
    },
    {
        path: '/product/create',
        name: 'ProductCreate',
        component: CreateProductComponent,
        meta: {
            requiresAuth: true,
            requiresMaster: true
        }
    },
    {
        path: '/idea',
        name: 'Ideas',
        component: IdeasCatalogComponent
    },
    {
        path: '/idea/:ideaId',
        name: 'Idea',
        component: IdeaComponent
    },
    {
        path: '/idea/create',
        name: 'IdeaCreate',
        component: CreateIdeaComponent,
        meta: {
            requiresAuth: true,
            requiresMaster: true
        }
    },
    {
        path: '/constructor/:constructorId',
        name: 'Constructor',
        component: ConstructorComponent
    },
    {
        path: '/constructor/create',
        name: 'ConstructorCreate',
        component: CreateConstructorComponent,
        meta: {
            requiresAuth: true,
            requiresMaster: true
        }
    },
    {
        path: '/constructor',
        name: 'Constructors',
        component: ConstructorCatalogComponent
    },
    {
        path: '/cart',
        name: 'Cart',
        component: CartComponent
    },
    {
        path: "/login",
        name: "Login",
        component: LoginComponent
    },
    {
        path: "/order",
        name: "Orders",
        component: OrdersListComponent,
        meta: {
            requiresAuth: true
        }
    },
    {
        path: "/shop/order",
        name: "OrdersByShop",
        component: OrdersListComponent,
        meta: {
            requiresAuth: true,
            requiresMaster: true
        }
    },
    {
        path: '/order/:orderId',
        name: 'Order',
        component: OrderComponent,
        meta: {
            requiresAuth: true
        }
    },
    {
        path: '/shop/order/:orderId',
        name: 'OrderForShop',
        component: OrderComponent,
        meta: {
            requiresAuth: true,
            requiresMaster: true
        }
    },
    {
        path: "/profile",
        name: "Profile",
        component: ProfileComponent,
        meta: {
            requiresAuth: true
        }
    },
    {
        path: "/master",
        name: "Master",
        component: BecomeMasterComponent,
        meta: {
            requiresAuth: true
        }
    },
    {
        path: '/notifications',
        name: 'Notifications',
        component: NotificationListComponent,
        meta: {
            requiresAuth: true
        }
    },
    {
        path: '/notification/:notificationId',
        name: 'Notification',
        component: NotificationComponent,
        meta: {
            requiresAuth: true
        }
    },
    {
        path: '/register',
        name: 'Register',
        component: RegisterComponent
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

router.beforeEach(async (to, from, next) => {

    const auth = useAuthStore();

    if (!auth.user) {
        await auth.checkAuth();
    }

    if (to.meta.requiresAuth && !auth.isAuth) {
        next("/login");
        return;
    }

    if (to.meta.requiresMaster && auth.user?.role !== "MASTER") {
        next("/");
        return;
    }

    next();
});

export default router

