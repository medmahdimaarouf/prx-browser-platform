import { Component, Input, OnInit } from '@angular/core';
import { WorkersService } from 'src/web/services/workers.service/workers.service';

@Component({
  selector: 'prx-dataset-datatable-view',
  templateUrl: './dataset-datatable-view.component.html',
  styleUrls: ['./dataset-datatable-view.component.scss']
})
export class DatasetDatatableViewComponent implements OnInit {
  constructor(private workersService: WorkersService) { }

  @Input() data: any[] = []

  dynamicHeaders: string[] = [];

  ngOnInit(): void {
    this.setDynamicHeaders();
  }
  isArray(obj: any): boolean {
    return Array.isArray(obj);
  }
  // Function to set headers based on the keys in data (with fusion in case of objects)
  setDynamicHeaders() {
    const allHeaders: Set<string> = new Set();
    this.data.forEach(row => {
      Object.keys(row).forEach(key => {
        if (this.isObject(row[key])) {
          // Add object keys as fused column
          Object.keys(row[key]).forEach(subKey => {
            allHeaders.add(`${key}.${subKey}`);
          });
        } else {
          allHeaders.add(key);
        }
      });
    });
    this.dynamicHeaders = Array.from(allHeaders);
  }

  // Helper function to check if a value is an object
  isObject(value: any): boolean {
    return value && typeof value === 'object' && !Array.isArray(value);
  }

  // Helper function to get keys of an object
  getObjectKeys(obj: any): string[] {
    return Object.keys(obj);
  }

}
