//% color=#ff6699 icon="\uf030" block="camera"
declare namespace camera {
    //% block="take picture"
    //% shim=camera::takePictureAsync
    function takePicture(): Promise<string>;
}
