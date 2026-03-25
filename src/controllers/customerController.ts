import { Request,Response,NextFunction } from "express";
import Customer from "../models/customer";
import customerRepository from "../repositories/customerRepository"

async function getCustomers(req:Request<{id:number}>,res:Response,next:NextFunction) {
    const id  = (req.params.id);
    const result  = customerRepository.getCustomers(id);
    if(result)
        res.json(result);
    else
        res.sendStatus(404);

}

async function getAllCustomers(req:Request,res:Response,next:NextFunction) {
        const customers = await customerRepository.getAllCustomers();
        res.send(customers);
}

async function postCustomers(req:Request,res:Response,next:NextFunction) {
    const customer = req.body as Customer;
    const result = await customerRepository.addCustomer(customer);

    res.send(201).json(result);
}

async function patchCustomers(req:Request<{id:number}>,res:Response,next:NextFunction){
    const id = req.params.id;
    const customerData = req.body as Customer;
    const result = await customerRepository.updateCustomer(id,customerData);
    res.json(result);
}
async function deleteCustomers(req:Request<{id:number}>,res:Response,next:NextFunction) {
        const id = req.params.id;
        const result = await customerRepository.deleteCustomer(id);
        if(result)
            res.sendStatus(204);
        else
            res.sendStatus(404);

}
export default {
getAllCustomers,
getCustomers,
postCustomers,
patchCustomers,
deleteCustomers
}