import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'prx-dataset-objects-view',
  templateUrl: './dataset-objects-view.component.html',
  styleUrls: ['./dataset-objects-view.component.scss']
})
export class DatasetObjectsViewComponent implements OnInit {
  @Input() data: any[] = [];

  constructor() { }

  ngOnInit(): void {
  }

}
