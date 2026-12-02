# Verification for 1.2.0

The revision was tested with a generated phone image containing seven distinct colors and a generated transparent scene image. Neither is included in the product. The local editor opened empty after Start over.

| Check     | Observed result                                                                                                                                    |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Media     | Image upload, fitting and model screen replacement worked                                                                                          |
| Picker    | All displayed seven model thumbnails using uploaded media; Phones showed only three phone models                                                   |
| Magic     | Five variants appeared; selecting one updated the canvas from sampled colors                                                                       |
| Scene     | A transparent image uploaded and behind/in-front controls appeared                                                                                 |
| Templates | Five rendered previews used the uploaded media; Animated filter isolated the moving Product promotion entry; applying it set a 1920 × 1080 project |
| Animation | Playback advanced the camera path; sampled positions and smooth motion were checked in code tests                                                  |
| Shadow    | Spread rendered a soft monochrome shadow in the editor and a native canvas pixel test with filter support disabled                                 |
| Build     | TypeScript and Vite build succeeded                                                                                                                |

The full Shots catalog, built-in scene shapes, automatic portrait masking and paid visual effects are not implemented. No desktop installers were tested on actual Windows/macOS/Linux hardware in this local pass; CI packages them on those operating systems. Safari/WebGL model shading was not tested in this browser.

---

# Verification for 1.1.0

Checks used a real desktop screenshot, a real phone screenshot and a generated two-second H.264/AAC test clip. The user screenshots remain private test inputs and are not committed. The documentation image shows the empty editor.

| Check            | Result                                                                                                                            |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Fresh project    | Empty drop area, green/teal icon palette, no sample screenshot                                                                    |
| Model files      | Six stock display bitmaps removed; original byte ranges zeroed; body/geometry references retained                                 |
| Legacy project   | Old built-in sample URL removed during parsing                                                                                    |
| Media            | Both user images imported, replaced and fitted; video import enabled trim/audio controls                                          |
| Device fallbacks | All seven models selected and visually inspected with media; rounded openings, notch/camera areas and watch cutout masks retained |
| Styles           | All twelve style controls selected; additional styles exposed by More; corner and light controls checked                          |
| Layout           | Live layout previews, position and tilt, animation target selection; preview seams fixed at thumbnail density                     |
| VFX              | All nine choices selected with the expected active state                                                                          |
| Timed animation  | Add animation created a beat at one second on a two-second timeline; selecting a layout edited its target                         |
| PNG              | 1920 × 1440, decoded successfully                                                                                                 |
| JPG              | 1920 × 1440, decoded successfully                                                                                                 |
| WebP             | 1920 × 1440, decoded successfully                                                                                                 |
| MP4              | 960 × 720, H.264, 60 decoded video frames at 30 fps, 2.000-second video; AAC audio present                                        |
| WebM             | 960 × 720, VP9, 60 decoded video frames at 30 fps; Opus audio present                                                             |
| GIF              | 960 × 720, 30 frames, 2000 ms total; 60/70 ms alternating delays                                                                  |
| Transparent PNG  | Alpha channel spans 0–255 after decoding                                                                                          |
| Transparent WebM | VP9 AlphaMode=1; alpha spans 0–255 when decoded using libvpx-vp9; 60 video frames                                                 |
| Model credits    | Licensed device PNG contains readable iTXt attribution; CRC validated after decoding                                              |
| Project file     | Reopened 292,234-byte project with embedded video, unmuted audio and one timed animation                                          |
| Share link       | Empty project compressed into a 1006-character fragment link and reopened in another tab                                          |
| Tests            | 16 passing geometry, animation, file validation and output-limit tests                                                            |
| Production build | TypeScript and Vite build passed; heavy 3D/encoding modules load separately                                                       |

The browser disables WebGL. Live GPU appearance was therefore not verified there; the image-backed compatibility path was exercised. Native screen-capture permission flows require a real desktop session and were not exercised in the browser. Cross-platform packaging is handled separately by the Desktop workflow.

The first MP4 audio check exposed missing native AAC encoding. A bundled local AAC fallback was added and the export was rerun successfully. Image and video dimensions, frame counts, codecs and alpha were inspected from downloaded files, rather than inferred from success messages.
