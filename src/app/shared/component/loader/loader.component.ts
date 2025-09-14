import { Component, OnInit } from '@angular/core';
import { LoaderService } from '../../service/loader.service';

@Component({
  selector: 'app-loader',
  templateUrl: './loader.component.html',
  styleUrls: ['./loader.component.scss']
})
export class LoaderComponent implements OnInit{
  isLoading : boolean = false

  constructor(
    private _loaderService : LoaderService
  ){}

  ngOnInit(): void {
    this._loaderService.isLoadingObs$
      .subscribe(res =>{
        this.isLoading = res
      })
  }
}
 
