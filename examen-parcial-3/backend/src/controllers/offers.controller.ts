import type { Request, Response } from "express";
import { Offers } from "../models/index.ts";


export class OffersController {

  public async postOffers(req: Request, res: Response) {
    try {
      const id_offers= Number(req.params.id_offers);
      const name= String;
      const discountPercentage = Number(req.query.discountPercentage ?? 10);

      const offers = await Offers.findByPk(id_offers);
      if (!offers) {
        return res.status(404).json({ message: "offers not found" });
      }
      res.status(201).json(offers);
    } catch (error) {
      res.status(500).json({ message: "internal server error" });
    }
    
  }

  public async getOffers(req:Request, res: Response) {
    try {
      const id_offers= Number(req.params.id_offers);
      const offers = await Offers.findByPk(id_offers);
      const isUsed = boolean;
       if(!offers){ return res.status(404).json({ message: "" });}
     res.status(200).json(offers);
    order: [["id_offers", "ASC"]];
    }
    
    catch (error) {
      res.status(500).json({ message: "internal server error" });
    }
}
};
   