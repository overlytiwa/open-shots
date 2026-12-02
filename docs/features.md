# Features and limits

This inventory describes OpenShot 1.2. [The reference review](reference-audit.md) separates direct observations from independent implementations and paid features that could not be compared.

| Area                 | Included                                                                                                     | Limit or difference                                                                                      |
| -------------------- | ------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------- |
| Media                | Import, drop, paste, replace, media picker, independent screens                                              | Decoding depends on browser input codecs; 150 MB per file                                                |
| Devices              | Seven licensed GLBs with screen replacement, real geometry, portrait/landscape                               | Smaller catalog than Shots; live 3D needs WebGL                                                          |
| Compatibility frames | Front-view renders of all seven models, exact alpha opening masks                                            | Tilt is a perspective warp; it cannot reveal new side/back geometry. Monitor fallback has a plain finish |
| Other frames         | Screenshot, browser/application window and Polaroid                                                          | Independently drawn frames                                                                               |
| Styling              | Twelve frame treatments; radius, padding, four shadow modes and 2D light position                            | Glass is a composited treatment, not a physical optical simulation                                       |
| Layout               | One/two/three screens, seven measured poses, position and tilt                                               | Independent camera math; other reference layouts may differ                                              |
| Backgrounds          | Green/teal gradients, custom colors, uploaded images, image-derived Magic gradients, patterns and grain      | Some reference wallpapers and background effects are not bundled                                         |
| Photos               | Optional Unsplash search and download tracking                                                               | Needs the host's server-only API key; offline desktop uses uploads                                       |
| Scenes               | Upload a transparent image behind or in front of the mockup, with opacity control                            | Built-in Shadow and Shapes catalogs are not included                                                     |
| VFX                  | Noise with intensity control                                                                                 | Reference paid visual effects are not reproduced                                                         |
| Portrait             | Basic media blur in advanced adjustments                                                                     | Automatic masking, Stage and Lens Blur are not included                                                  |
| Animation            | Timed layout clips, seven poses, an animated template camera path, scrubbing, looping and editable keyframes | Camera path uses independent interpolation; clip sequencing differs                                      |
| Video                | Trim, speed, looping and optional audio                                                                      | No multitrack audio editor or clip sequencing; audio decoding depends on input format                    |
| Watermark            | Your text or uploaded logo                                                                                   | No forced OpenShot branding; licensed device artwork needs artist attribution                            |
| Images               | PNG/JPG/WebP and PNG clipboard                                                                               | Clipboard needs a secure origin and browser permission                                                   |
| Video export         | Frame-by-frame H.264 MP4 and VP9 WebM, optional AAC/Opus audio                                               | Video encoding needs WebCodecs. AAC has a bundled local fallback. MP4 flattens transparency to black     |
| GIF                  | Animated GIF, alternating centisecond delays                                                                 | Up to 15 fps and 4 megapixels; binary alpha                                                              |
| Sharing              | Embedded project files and compressed fragment links                                                         | No hosted short links, access controls or revocation                                                     |

Exports support up to 8192 pixels per side and 32 megapixels total. Projects support up to 100 layers; undo retains up to 100 snapshots. Large images, videos and high-resolution exports can still exceed a device's available memory.

PNG and WebM alpha exports were checked, including decoding a transparent VP9 file. Player support for transparent video varies. Video encoding uses timeline timestamps rather than screen recording, so rendering slowly does not shorten the output or reduce its requested frame count. A final audio packet may extend the container duration slightly beyond the video timeline.

The browser used for QA disabled WebGL. Model geometry, material names, orientation and screen projection were checked during asset preparation, and all seven front-view compatibility frames were checked in the editor. Live GPU appearance and native platform screen-capture permission flows remain unverified in that browser.

Windows x64, Linux x64, macOS Intel and macOS Apple silicon use the same editor in Electron. The shell enables context isolation and sandboxing, keeps Node.js out of the page, limits navigation and exposes only the screen-capture bridge. Packages are unsigned until platform signing credentials are supplied.
