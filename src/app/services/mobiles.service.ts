import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';


import { Observable } from 'rxjs';

import { Constant } from '../constant/Constant';
import { ApiResponseModel, Mobiles, User } from '../core/classes/Mobiles.model';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class MobilesServices {

  constructor(private http: HttpClient) { }

  registermobile(obj:Mobiles):Observable<ApiResponseModel>{
    return this.http.post<ApiResponseModel>(environment.api_url+Constant.API_END_POINT.ADD_NEW_HOSPITAL,obj)
  }

  login(obj:User):Observable<ApiResponseModel>{
    return this.http.post<ApiResponseModel>(environment.api_url+Constant.API_END_POINT.LOGIN,obj)
  }

 
}
