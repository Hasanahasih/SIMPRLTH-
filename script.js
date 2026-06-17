// ================= DATA AWAL =================


let data = JSON.parse(localStorage.getItem("rtlh")) || [


{
id:1,
nama:"Ahmad Fauzi",
nik:"18010101",
alamat:"Bandar Lampung",
penghasilan:1500000,
tanggungan:4,
kondisi:10,
survey:"Selesai",
status:"Diterima",
nilai:85
},



{
id:2,
nama:"Siti Rahma",
nik:"18010102",
alamat:"Metro",
penghasilan:1000000,
tanggungan:3,
kondisi:10,
survey:"Belum",
status:"Menunggu",
nilai:75
},



{
id:3,
nama:"Budi Santoso",
nik:"18010103",
alamat:"Lampung Selatan",
penghasilan:3000000,
tanggungan:1,
kondisi:3,
survey:"Selesai",
status:"Ditolak",
nilai:40
}


];




let role="";









// ================= LOGIN =================



function login(){



let user =
document.getElementById("username").value;



let pass =
document.getElementById("password").value;



role =
document.getElementById("roleLogin").value;





if(
role=="admin" &&
user=="admin" &&
pass=="12345"
){



masuk();



userLogin.innerHTML="Admin";



}



else if(

role=="petugas" &&
user=="petugas" &&
pass=="12345"

){



masuk();


userLogin.innerHTML="Petugas Survey";



menuAdmin.style.display="none";

menuSaw.style.display="none";

menuLaporan.style.display="none";



}




else{


alert("Username atau password salah");


}




}







function masuk(){



loginPage.style.display="none";


app.style.display="block";



loadAll();



}







function logout(){



location.reload();



}










// ================= NAVIGASI =================



function showPage(id){



document

.querySelectorAll(".page")

.forEach(x=>{


x.classList.add("hidden");


});





document

.getElementById(id)

.classList.remove("hidden");






let judul={


dashboard:"Dashboard",

pemohon:"Data Pemohon",

survey:"Survey Lapangan",

saw:"Penilaian SAW",

bantuan:"Realisasi Bantuan",

laporan:"Laporan"



};





judulHalaman.innerHTML=judul[id];





if(id=="survey")

renderSurvey();





if(id=="saw")

renderSAW();





if(id=="bantuan")

renderBantuan();





if(id=="laporan")

renderLaporan();





}









// ================= LOAD =================



function loadAll(){



renderData();


updateDashboard();


loadChart();



}









// ================= DASHBOARD =================



function updateDashboard(){



jumlahPemohon.innerHTML=data.length;




jumlahMenunggu.innerHTML=

data.filter(x=>x.status=="Menunggu").length;





jumlahDiterima.innerHTML=

data.filter(x=>x.status=="Diterima").length;





jumlahDitolak.innerHTML=

data.filter(x=>x.status=="Ditolak").length;






let terbaik=[...data]

.sort((a,b)=>

b.nilai-a.nilai

)[0];




if(terbaik){



topPenerima.innerHTML=


`

<b>${terbaik.nama}</b>

<br>

Skor SAW :
${terbaik.nilai}

`;



}




laporanTotal.innerHTML=data.length;



laporanTerima.innerHTML=

data.filter(x=>x.status=="Diterima").length;




laporanPending.innerHTML=

data.filter(x=>x.status=="Menunggu").length;



simpan();



}









// ================= CHART =================



function loadChart(){



new Chart(statusChart,{



type:"doughnut",


data:{


labels:[

"Menunggu",

"Diterima",

"Ditolak"


],


datasets:[{


data:[


data.filter(x=>x.status=="Menunggu").length,


data.filter(x=>x.status=="Diterima").length,


data.filter(x=>x.status=="Ditolak").length


]


}]


}




});






new Chart(lineChart,{


type:"line",


data:{


labels:[

"Jan",

"Feb",

"Mar",

"Apr"

],



datasets:[{


label:"Jumlah Pemohon",

data:[

5,

10,

15,

data.length

]

}]

}



});




}









// ================= CRUD =================




function openModal(){



modal.style.display="flex";


}





function closeModal(){



modal.style.display="none";


clearForm();


}






function saveData(){





let nilai=0;





if(penghasilan.value<=2000000)

nilai+=40;


else

nilai+=20;





if(tanggungan.value>=3)

nilai+=30;


else

nilai+=10;




nilai+=Number(kondisi.value);








let obj={


id:

editId.value || Date.now(),


nama:nama.value,


nik:nik.value,


alamat:alamat.value,


penghasilan:Number(penghasilan.value),


tanggungan:Number(tanggungan.value),


kondisi:Number(kondisi.value),


survey:surveyStatus.value,


status:statusBantuan.value,


nilai:nilai



};







if(editId.value){



let index=data.findIndex(

x=>x.id==editId.value

);



data[index]=obj;



}

else{


data.push(obj);


}




simpan();


renderData();


updateDashboard();


closeModal();



}









function renderData(){



let html="";



let keyword=

search.value.toLowerCase();






data

.filter(x=>

x.nama.toLowerCase()
.includes(keyword)

)

.forEach((x,i)=>{





html+=`



<tr>


<td>${i+1}</td>


<td>${x.nama}</td>


<td>${x.nik}</td>


<td>${x.alamat}</td>


<td>${x.penghasilan}</td>


<td>${x.nilai}</td>


<td>${x.status}</td>



<td>



<button onclick="editData(${x.id})">

Edit

</button>




<button onclick="hapus(${x.id})">

Hapus

</button>



</td>



</tr>


`;



});





dataTable.innerHTML=html;



}








function editData(id){



let x=data.find(

d=>d.id==id

);




editId.value=x.id;

nama.value=x.nama;

nik.value=x.nik;

alamat.value=x.alamat;

penghasilan.value=x.penghasilan;

tanggungan.value=x.tanggungan;

kondisi.value=x.kondisi;

surveyStatus.value=x.survey;

statusBantuan.value=x.status;




openModal();



}







function hapus(id){



if(confirm("Hapus data ini?")){



data=data.filter(

x=>x.id!=id

);



simpan();


renderData();


updateDashboard();



}



}







function clearForm(){


editId.value="";

nama.value="";

nik.value="";

alamat.value="";

penghasilan.value="";

tanggungan.value="";



}







function simpan(){



localStorage.setItem(

"rtlh",

JSON.stringify(data)

);


}









// ================= SURVEY =================


function renderSurvey(){


let html="";


data.forEach((x,i)=>{


html+=`


<tr>


<td>${i+1}</td>


<td>${x.nama}</td>


<td>${x.alamat}</td>


<td>

${

x.kondisi==10?

"Rusak Berat":

x.kondisi==7?

"Rusak Sedang":

"Baik"

}

</td>



<td>

Petugas Survey

</td>




<td>


<span class="status">


${x.survey}

</span>


</td>



<td>



<button onclick="ubahSurvey(${x.id})">


Selesai


</button>



</td>



</tr>



`;



});



surveyContainer.innerHTML=html;



}

// ================= BANTUAN =================


function renderBantuan(){


let html="";


let penerima=data.filter(

x=>x.status=="Diterima"

);



totalPenerima.innerHTML=penerima.length;


totalProses.innerHTML=

data.filter(x=>x.status=="Menunggu").length;


totalSelesai.innerHTML=

penerima.length;



penerima.forEach(x=>{


html+=`


<div class="bantuan-card">


<div class="bantuan-header">


<i class="fa fa-house-circle-check"></i>


<h3>

${x.nama}

</h3>


</div>





<p>

📍 ${x.alamat}

</p>



<p>

Jenis Bantuan:

<br>

Renovasi Rumah

</p>



<p>

Nilai SAW:

<b>${x.nilai}</b>

</p>





<div class="progress">


<div style="width:80%">

</div>


</div>




<p>

Status:

<span class="status-success">

Selesai

</span>


</p>



<button>

Lihat Detail

</button>



</div>



`;



});



bantuanContainer.innerHTML=html;


}

// ================= NOTIF =================




function openNotification(){



notifBox.style.display=

notifBox.style.display=="block"

?

"none"

:

"block";


}




function goNotif(page){



showPage(page);



notifJumlah.style.display="none";


bellIcon.style.color="gray";


notifBox.style.display="none";



}










// ================= LAPORAN =================




function renderLaporan(){



laporanTotal.innerHTML=data.length;



laporanTerima.innerHTML=

data.filter(x=>x.status=="Diterima").length;



laporanPending.innerHTML=

data.filter(x=>x.status=="Menunggu").length;



}









// ================= EXPORT EXCEL =================




function exportExcel(){



let sheet=

XLSX.utils.json_to_sheet(data);



let book=

XLSX.utils.book_new();



XLSX.utils.book_append_sheet(

book,

sheet,

"Data RTLH"

);



XLSX.writeFile(

book,

"Laporan_RTLH.xlsx"

);



}