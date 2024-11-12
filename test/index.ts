import { PrxBrowserPlatform } from "../src";
import { AppModule } from "./app.module";

PrxBrowserPlatform.bootstrap(AppModule, { port: 9201 }).then(() => {
  console.log("Proxtractor server started successfully!");
}).catch(e => console.error(e))
