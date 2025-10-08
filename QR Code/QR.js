const qrText = document.getElementById("QR-text");
const sizes = document.getElementById("size");
const gbtn = document.getElementById("GBtn");
const dbtn = document.getElementById("DBtn");

const qrcontainer = document.querySelector(".Qr-body");

let size = sizes.value;
gbtn.addEventListener("click", (e)=>{
    e.preventDefault();
    isEmpty();
    
});

sizes.addEventListener("change",(e)=>{
    size = e.target.value;
    isEmpty();
});

dbtn.addEventListener("click" ,()=>{
    let img = document.querySelector(".Qr-body img");

    if(img !== null){
        let imgAtrr = img.getAttribute('src');
        dbtn.setAttribute("href", imgAtrr);
    }
    else{
        dbtn.setAttribute("href", `${document.querySelector('canvas').toDataURL()}`);
    }
});


function isEmpty(){
       if(qrText.value.length > 0){
           generateQRcode();
        }
        else{
          alert("Enter the text or URL");
     }

        //qrText.value.length > 0 ? generateQRcode() : alert("Enter the text or URL");
}

function generateQRcode(){
    qrcontainer.innerHTML = "";
    new QRCode(qrcontainer,{
        text:qrText.value,
        height:size,
        width:size,
        colorligit:"#fff",
        colordark:"#000",


    });
}
