# Playerhub VLCKit source

Playerhub for Apple TV (tvOS 1.0.1 and later) and for iPhone and iPad (iOS 1.1 and later) plays
video with a VLCKit framework built from the public VLCKit and VLC sources plus the patches in this
folder. Earlier releases (tvOS 1.0) used the unmodified upstream VLCKit 4.0.0-alpha.21 binary.

VLCKit and libVLC are distributed under the
[GNU Lesser General Public License, version 2.1 or later](https://www.gnu.org/licenses/old-licenses/lgpl-2.1.html),
without warranty. Copyright (C) VLC authors and VideoLAN. Playerhub is not affiliated with or
endorsed by VideoLAN. Upstream sources:

- VLCKit: https://code.videolan.org/videolan/VLCKit
- VLC: https://code.videolan.org/videolan/vlc

This folder holds everything needed to rebuild the framework the app ships:

| File | What it is |
|---|---|
| `native-framework-combined.patch` | Subtitle and playback changes: Matroska subtitle replay after a seek (ASS and WebVTT), subtitle timing, and paused-seek and output fixes (46 files) |
| `native-contrib-gsm-cflags.patch` | Keeps the cross-compilation flags when building the GSM codec contrib |
| `native-ass-replay-scan-fix.patch` | ASS replay no longer stops after 4096 Matroska elements |
| `native-ass-replay-cue-index.patch` | ASS replay finds the subtitle blocks of large files (8 MiB or more) through the Cues index |
| `native-vsbd-flush-resume.patch` | Upstream VLC `6c097ec6`, unmodified: the video layer recovers after the system revokes its decoder resources (background, Picture in Picture) |
| `native-framework-sdk.conf` | Build configuration: the official `build.conf` unchanged, minimum OS 18.0, `--disable-branch-protection` |
| `native-framework-source.json` | Source identity: commits, tree hashes and patch checksums |
| `SHA256SUMS` | Checksums of the patches and the configuration |

## Source identity

| Item | Value |
|---|---|
| VLCKit wrapper | `https://code.videolan.org/videolan/VLCKit.git` at `e8ed62f40c87dd5c5ed73812da8fa6a7bc1e58aa`, unmodified |
| VLC | `https://code.videolan.org/videolan/vlc.git` at `c9628afc4b221b171ec2d9e028782b9eb1247426` |
| Base tree | The VLC commit plus the wrapper's 20 `libvlc/patches/*.patch` (`git am`): `9b447757e1a9b00b6ce2078c083b0d83183a3ba2` |
| Final tree | The base tree plus the five patches above, in table order: `49691b9e79a61bf1e7d5bd1118c7ba42676198c5` |
| Slices | arm64 only: `ios-arm64`, `ios-arm64-simulator`, `tvos-arm64`, `tvos-arm64-simulator`, minimum OS 18.0 |

## Prepare the source

Paths must not contain spaces. `WORK` is an empty scratch directory and `DEF` is this folder.

```sh
cd "$DEF" && shasum -a 256 -c SHA256SUMS
git init "$WORK/vlckit" && cd "$WORK/vlckit"
git fetch --depth 1 https://code.videolan.org/videolan/VLCKit.git e8ed62f40c87dd5c5ed73812da8fa6a7bc1e58aa
git checkout FETCH_HEAD
git init libvlc/vlc && cd libvlc/vlc
git fetch --depth 1 https://code.videolan.org/videolan/vlc.git c9628afc4b221b171ec2d9e028782b9eb1247426
git checkout -B localBranch FETCH_HEAD
git am ../patches/*.patch
test "$(git rev-parse 'HEAD^{tree}')" = 9b447757e1a9b00b6ce2078c083b0d83183a3ba2
git apply --index "$DEF/native-framework-combined.patch" "$DEF/native-contrib-gsm-cflags.patch" \
  "$DEF/native-ass-replay-scan-fix.patch" "$DEF/native-ass-replay-cue-index.patch" \
  "$DEF/native-vsbd-flush-resume.patch"
test "$(git write-tree)" = 49691b9e79a61bf1e7d5bd1118c7ba42676198c5
```

`git am` needs a committer identity. Setting `GIT_COMMITTER_NAME` and `GIT_COMMITTER_EMAIL` for that
one command is enough and does not change the tree.

## Build

Toolchain used: Xcode 27.2 (27B52), SDK 27.2, Apple clang 21, CMake 4.1.2 first on `PATH`,
Python 3.13 or later. Build in a clean environment that holds only `HOME`, `USER`, `LOGNAME`,
`SHELL=/bin/bash`, `PATH`, `TMPDIR` and, if `xcode-select` points at the Command Line Tools,
`DEVELOPER_DIR=/Applications/Xcode.app/Contents/Developer`.

| Slice | `SDK` | `DEST` | Wrapper flag | Deployment setting |
|---|---|---|---|---|
| `ios-arm64-simulator` | `iphonesimulator` | `generic/platform=iOS Simulator` | | `IPHONEOS_DEPLOYMENT_TARGET=18.0` |
| `tvos-arm64-simulator` | `appletvsimulator` | `generic/platform=tvOS Simulator` | `-t` | `TVOS_DEPLOYMENT_TARGET=18.0` |
| `ios-arm64` | `iphoneos` | `generic/platform=iOS` | | `IPHONEOS_DEPLOYMENT_TARGET=18.0` |
| `tvos-arm64` | `appletvos` | `generic/platform=tvOS` | `-t` | `TVOS_DEPLOYMENT_TARGET=18.0` |

For each slice, with `V="$WORK/vlckit/libvlc/vlc"`:

```sh
mkdir -p "$V/build-$SDK-arm64" && cd "$V/build-$SDK-arm64"
bash "$V/extras/package/apple/build.sh" --arch=arm64 --sdk=${SDK}27.2 \
  --config="$DEF/native-framework-sdk.conf" --disable-debug -j8
cd "$WORK/vlckit" && bash compileAndBuildVLCKit.sh -r -l -n [-t] -a aarch64 -s -e "$V"
xcodebuild archive -project VLCKit.xcodeproj -scheme VLCKit -configuration Release -sdk ${SDK}27.2 \
  -destination "$DEST" -archivePath "$WORK/archives/VLCKit-$SDK.xcarchive" \
  -derivedDataPath "$WORK/wrapper-dd/$SDK" ARCHS=arm64 ONLY_ACTIVE_ARCH=NO \
  <deployment setting> CODE_SIGNING_ALLOWED=NO SKIP_INSTALL=NO
```

The first slice also builds the build tools and takes about 75 minutes on an M4 Mac mini.

Then combine the four archived frameworks:

```sh
xcodebuild -create-xcframework \
  -framework "$WORK/archives/VLCKit-iphoneos.xcarchive/Products/Library/Frameworks/VLCKit.framework" \
  -framework "$WORK/archives/VLCKit-iphonesimulator.xcarchive/Products/Library/Frameworks/VLCKit.framework" \
  -framework "$WORK/archives/VLCKit-appletvos.xcarchive/Products/Library/Frameworks/VLCKit.framework" \
  -framework "$WORK/archives/VLCKit-appletvsimulator.xcarchive/Products/Library/Frameworks/VLCKit.framework" \
  -output "$WORK/VLCKit.xcframework"
```

## Relinking

Playerhub embeds `VLCKit.framework` as a separate dynamic framework inside the app bundle
(`Frameworks/VLCKit.framework`), so it can be replaced with a modified build of the same library.
Build the framework from this source with your changes, put it in place of
`Frameworks/VLCKit.framework` in the app bundle, and re-sign the bundle with your own signing
identity. On iOS and tvOS a re-signed app installs only on devices your signing identity can deploy to.

Questions about this source: hi@noahyao.me or the
[support page](https://noahyao1024.github.io/playerhub-support/support/).
