import PouchDB from "pouchdb-browser";
import PouchDBFind from "pouchdb-find";

PouchDB.plugin(PouchDBFind);

export const db = new PouchDB("app-db");
export const dbCustomer = new PouchDB("app-customer");
