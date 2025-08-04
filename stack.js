var keramik = [];
var tambah = function(warna, keramik){
    keramik.push(warna);
    return keramik;
}
var ambil = function (keramik){
    if(keramik.length == 0){
        console.log('tidak ada tumpukan');
    }
    else{
        keramik.pop(keramik);
        return keramik;
    }
}