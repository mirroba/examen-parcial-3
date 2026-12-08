import { Router } from "express";
import {ProductRoutes} from "./products.routes.ts";
import {UserRoutes} from "./user.routes.ts";
import { AuthRoutes } from "./auth.router.ts";
import { isAuthMiddleware } from "../middlewares/auth.ts";

export class OffersRoute{
    static get router(): Router {
        const router = Router();
        router.post("/",createProductValidator, validate, productController.createProduct );
        router.get("/patient/:patientId/last", paginationValidator, validate, productController.getProducts);
       return router;
    }
}