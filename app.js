// 1)
// var date = new Date
// console.log(date);

// // 3)
// var date = new Date
// var days =["sun","monday","tuesday","wednesday","thursday","friday","saturday",]
// var day=date.getDay()
// console.log(days[day]);

// 2)
// var month =new Date
// var months =["january","february","march","april","may","june","july","august","september","october","november","december"]
// var month =month.getMonth()
// console.log(months[month]);

// 4)

// var date = new Date
// var days =["sunday","monday","tuesday","wednesday","thursday","friday","saturday",]
// var day=date.getDay()
// var combine=days[day]

// if(combine==="sunday"|| combine==="saturday"){
//       console.log("fun day");
// }

// else{
//     console.log("not a fun day");
    
// }

// 5)

// var date = new Date
// var dates =date.getDate()

// if(dates>16){
// console.log("last days of the month");

// }
// else{
//   (console.log("first fifteen days of the month")
// )
    
// }

// 6)


    // var todaydate = new Date(2025,8,22).getTime()

    // console.log(todaydate);

    // // ramdan
    // var olddate = new Date(2015,5,18).getTime();
    // console.log(olddate);

    // var diff = todaydate - olddate;
    // console.log(diff);


    // var calc = Math.floor(diff/ (1000))
    // console.log(calc);





// 7)
//     var date =new Date;
//    var hours= date.getHours();
//    console.log(hours);
   

//     if(hours>=12){
// alert("P.M")
//     }

//     else{
//         alert("A.M")
//     }
    

// 8)

// var old = new Date(2020,11,31);
// console.log(old);


// 9)
 
// var todaydate = new Date(2025,8,22)

// console.log(todaydate);

// // ramdan
// var ramdandate = new Date(2015,5,18);
// console.log(ramdandate);

// var diff = todaydate - ramdandate;
// console.log(diff);


// var calc = Math.floor(diff/ (1000*60*60*24))
// console.log(calc);


// 10)

// var start = new Date(2015, 0, 1); 
// var today = new Date(); 

// var diff = today - start;


// var secondsPassed = Math.floor(diff / 1000);

// console.log(secondsPassed);


// 11)

// var now = new Date();
// console.log(now);

// var after = now.getHours();
// console.log(after);

// now.setHours(after + 1);


// console.log( now);

// 12)

// var now = new Date();
// var then = new Date(1915,11,5);
// var final =now - then;

// var last = Math.floor(final / (1000*60*60*24*365))
// console.log(last);

// 13)

// var user= +prompt("enter ur age")
// var today = new Date().getFullYear()
// var calc = today - user ;

// console.log(calc);   

// 14)

// var months =["january","february","march","april","may","june","july","august","september","october","november","december"]

// var date = new Date;

// var month =date.getMonth()
// var finalmonth =months[month]



// var customername = prompt("enter ur name")
// var finalmonth =months[month]

// var units = +prompt("enter units");
// var charges = 16;
// var netamount = units*charges;
// var late = netamount+350;
// var gross =netamount *late

// document.write(customername,"<br>","month:",finalmonth,"<br>","number of units:",units,"<br>","charges per unit:",charges,"<br>","net amount payable wihin due date:",netamount,"<br>","after due date:",late

// )

// chap35

// function atir(){
// var date =new Date();
// console.log(date);


// }
// atir()

// 2)

// function name(){
// var userfirst=prompt("enter ur first name")
// var lastname=prompt("enter ur last name")
// var final =userfirst + lastname;
// console.log("Welcome",final);


// }

// name()



// 3)

// function add(){
// var userfirst= +prompt("enter ur first number")
// var lastname= +prompt("enter second number")
// var final =userfirst + lastname;
// console.log(final);


// }

// add()