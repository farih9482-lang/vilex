import {page} from './shell.js';
import { DurableObject } from "cloudflare:workers";
import { route, initialize } from "./store.js";
export class Store extends DurableObject {
 constructor(ctx,env){super(ctx,env);this.sql=ctx.storage.sql;initialize(this.sql)}
 fetch(request){return route(request,this.sql)}
}
export default { fetch(request,env){
 if(["/","/toko","/toko.html"].includes(new URL(request.url).pathname))return page();
 if(new URL(request.url).pathname.startsWith("/api/"))return env.STORE.getByName("catalog").fetch(request);
 return env.ASSETS.fetch(request);
}};
