namespace camera {

    let overlay: HTMLDivElement;
    let video: HTMLVideoElement;
    let shutterBtn: HTMLButtonElement;
    let cancelBtn: HTMLButtonElement;
    let stream: MediaStream;

    function ensureOverlay() {
        if (overlay) return;

        overlay = document.createElement("div");
        overlay.id = "camera-overlay";
        overlay.style.position = "absolute";
        overlay.style.top = "0";
        overlay.style.left = "0";
        overlay.style.width = "100%";
        overlay.style.height = "100%";
        overlay.style.background = "rgba(0,0,0,0.85)";
        overlay.style.display = "flex";
        overlay.style.flexDirection = "column";
        overlay.style.alignItems = "center";
        overlay.style.justifyContent = "center";
        overlay.style.zIndex = "9999";
        overlay.style.color = "white";

        video = document.createElement("video");
        video.autoplay = true;
        video.style.maxWidth = "90%";
        video.style.maxHeight = "70%";
        video.style.border = "2px solid white";
        video.style.borderRadius = "8px";

        shutterBtn = document.createElement("button");
        shutterBtn.textContent = "Take Photo";
        shutterBtn.style.marginTop = "20px";
        shutterBtn.style.padding = "10px 20px";
        shutterBtn.style.fontSize = "20px";

        cancelBtn = document.createElement("button");
        cancelBtn.textContent = "Cancel";
        cancelBtn.style.marginTop = "10px";
        cancelBtn.style.padding = "8px 16px";
        cancelBtn.style.fontSize = "16px";

        overlay.appendChild(video);
        overlay.appendChild(shutterBtn);
        overlay.appendChild(cancelBtn);

        document.body.appendChild(overlay);
        overlay.style.display = "none";
    }

    async function startCamera(): Promise<void> {
        stream = await navigator.mediaDevices.getUserMedia({ video: true });
        video.srcObject = stream;
        await video.play();
    }

    function stopCamera() {
        if (stream) {
            stream.getTracks().forEach(t => t.stop());
            stream = null;
        }
    }

    //% shim=camera::takePictureAsync
    export async function takePicture(): Promise<string> {
        // Hardware fallback
        if (!(window && navigator && navigator.mediaDevices)) {
            console.log("Camera not supported on this device.");
            return "";
        }

        ensureOverlay();
        overlay.style.display = "flex";

        await startCamera();

        return new Promise<string>((resolve) => {

            shutterBtn.onclick = () => {
                const canvas = document.createElement("canvas");
                canvas.width = video.videoWidth;
                canvas.height = video.videoHeight;

                const ctx = canvas.getContext("2d");
                ctx.drawImage(video, 0, 0);

                const dataUrl = canvas.toDataURL("image/jpeg", 0.9);

                stopCamera();
                overlay.style.display = "none";

                resolve(dataUrl);
            };

            cancelBtn.onclick = () => {
                stopCamera();
                overlay.style.display = "none";
                resolve("");
            };
        });
    }
}
