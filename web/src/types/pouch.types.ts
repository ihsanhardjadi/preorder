import type * as PouchDB from "pouchdb-browser";
export interface PouchDoc extends PouchDB.Core.IdMeta, PouchDB.Core.GetMeta
{
    _type: string;
}
