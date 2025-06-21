export class Mobiles{
    MobileId: number;
    MobileName: string;
    MobileAddress: string;
    MobileCity: string;
    MobileContactNo: string;
    MobileOwnerName: string;
    MobileOwnerContactNo: string;
    MobileEmailId: string;
    userName: string;
    password: string;
    constructor(){
      this.MobileId=0;
      this.MobileAddress='';
      this.MobileCity='';
      this.MobileContactNo='';
      this.MobileEmailId='';
      this.MobileName='';
      this.MobileOwnerContactNo='';
      this.MobileOwnerName='';
      this.password='';
      this.userName='';
    }
  
  }
  
  export interface ApiResponseModel{
      message:string;
      result:boolean;
      data:any;
  }
  
  export class User{
      userName:string;
      password:string;
  
      constructor(){
          this.password='';
          this.userName='';
      }
  }