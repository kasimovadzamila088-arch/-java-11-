function showYearAndMonth (){
    let htmlYear= document.getElementById("year") ;
    let htmlMonth=document.getElementById("month") ;
    let today =new Date() ;
    let year =today.getFullYear() ;
    if (htmlYear){
        htmlYear.innerHTML=year ;
    }
    let month= [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December" 

    ] ;
    let montIndex = today.getMonth();
    if(htmlMonth){
        htmlMonth.innerHTML=month [montIndex];
    }

}
showYearAndMonth() ;