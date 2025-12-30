// let yosh = 14;
// let result = (yosh >= 18) ? `siz ${yosh} yosh siz siz voyaga yetgansiz`: `siz ${yosh} yosh siz san tinkasdan`
// console.log(result);


// let yosh1 = 60;
// let result1 = (yosh1 >= 18) ? `siz ${yosh1} yosh siz  qarisiz`: `siz ${yosh1} yosh siz san to'nkasan`
// console.log(result1);

// let yosh11 = 60;
// let yosh12 = 50;
// let result11 = (yosh1 <= 18) ? `siz ${yosh11} yosh siz  qarisiz`: `siz ${yosh12} yosh siz hali yoshsiz `
// console.log(result11);

// let yosh1 = 20;
// if(yosh1 >= 20){
//     console.log('sizga ruhsat');
// }

// let yosh2 = 19 
// if (yosh2 >= 20){
//     console.log('sizga kirishga ruhsat');
// }else{
//     console.log('sizga ruhsat yoq');
    
// }
//  let yosh3 = prompt('yosh kiriting')
//     if (yosh3 >= 60){
//         console.log('siz qarisiz');
//     }else if(yosh3 >= 20){
//         console.log('siz orta yoshsiz');
//     }else{
//         console.log('siz hali ancha yoshsiz');
        
//     }
    

// let ask = prompt ('son kiriting')

// if (ask < 0){
//     console.log('manfiy son');
// }


// if (ask < 0){
//     console.log('manfiy son');
// }else {
//     console.log('musbat son');
// }

// if (ask < 0){
//     console.log('manfiy son');
// }else if (ask == 0){
//     console.log( 'siz 0 sinini kirintingiz');
// }else{
//     console.log('musbat son');
    
// }

// let kun = Number(prompt("kun raqamini kiriting"))
// let kunnomi = " "

// if (kun === 1){
//     kunnomi('bugun dushanba');
// }else if( kun === 2){
//     kunnomi('bugun seshanba');
    
// }else if( kun === 3){
//     kunnomi('bugun chorshanba');
    
// }else if( kun === 4){
//     kunnomi('bugun payshanba');
    
// }else if( kun === 5){
//     kunnomi('bugun juma');
    
// }else if( kun === 6){
//     kunnomi('bugun shanba');
    
// }else if( kun === 2){
//     kunnomi('bugun yakshanba');
// }else {
//     kunnomi('siz notogri raqam kirintingiz');

// console.log('kunnomi');
// }

// let kun = Number(prompt("kun raqamini kiriting"))
// let kunnomi = " "

// switch(kun){
//     case 1:
//     kunnomi = "bugun dushanba";
//     break;
//     case 2:
//     kunnomi = "bugun seshanba";
//     break;
//     case 3:
//     kunnomi = "bugun chorshanba";
//     break;
//     case 4:
//     kunnomi = "bugun payshanba";
//     break;
//     case 5:
//     kunnomi = "bugun juma";
//     break;
//     case 6:
//     kunnomi = "bugun shanba";
//     break;
//     case 7:
//     kunnomi = "bugun yakshaban";
//     break;
//     default:{
//    kunnomi = " siz hatyo kirittingiz";
//     }

// }console.log(kunnomi);

let fasl = Number (prompt('fasl raqamini kiriting'))

let faslnomi = " "

switch  (fasl){
    case 3:
    case 4:
    case 5:
  faslnomi = "SIZ BAHOR FASLIDASIZ"
  break
       case 6:
    case 7:
    case 8:
  faslnomi = "SIZ YOZ FASLIDASIZ"
  break
     case 9:
    case 10:
    case 11:
  faslnomi = "SIZ KUZ FASLIDASIZ"
  break
     case 12:
    case 1:
    case 2:
  faslnomi = "SIZ QISH FASLIDASIZ"
  break
}
console.log(faslnomi);
