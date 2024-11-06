import { CommonModule, PrxModule } from "@proxtractor/common";
@PrxModule({
  decalration: [],
  imports: [CommonModule],
  route:{
    path:'/'
  }
})
export class AppModule {
}
