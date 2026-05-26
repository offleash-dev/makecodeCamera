# MakeCode Arcade Camera Extension

This extension adds a `camera.takePicture()` function that works in the **browser simulator**.

It opens a webcam overlay, lets the user take a photo, and returns a **base64 JPEG string**.

## Example

```ts
let img = await camera.takePicture()
if (img) {
    console.log("Captured:", img)
}
```

## Notes

- works only in the browser (not on hardware)
- Requires camera permissions
- Returns an empty string if cancelled
