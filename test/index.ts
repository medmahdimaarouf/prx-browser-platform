import { PrxBrowserPlatform } from "../src";
import { AppModule } from "./app.module";

PrxBrowserPlatform.bootstrap(AppModule).then(() => {
  console.log("Proxtractor server started successfully!");
}).catch(e => console.error(e))
