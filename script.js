let imgBox = document.getElementById("imgBox");
let qrImage = document.getElementById("qrImage");
let qrText = document.getElementById("qrText");


function generateQR(){            /* if has value */
     if(qrText.value.length > 0){
 qrImage.src = "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=" + qrText.value;

 imgBox.classList.add("show-img");
} else {                             /* if has no value will apply error classname and error classname will use the animation */
    qrText.classList.add('error');
    setTimeout(()=>{
        qrText.classList.remove('error')
    },1000);
}

}


