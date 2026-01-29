import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Apiservice } from '../apiservice';

@Component({
  selector: 'app-singleview',
  imports: [],
  templateUrl: './singleview.html',
  styleUrl: './singleview.css',
})
export class Singleview implements OnInit {
  singleProducts:any;
  constructor(private route:ActivatedRoute,private apiservice:Apiservice){}
    ngOnInit()
    {
      const productid=this.route.snapshot.paramMap.get('titleid');
      if(productid)
      {
        this.apiservice.getsingleProducts(productid).subscribe((data: any)=>{
          this.singleProducts=data;
            //console.log(data);
          });
        }
    }
  }
